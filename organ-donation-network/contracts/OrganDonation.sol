// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract OrganDonation {

    /* =====================================================
                        ROLES
    ===================================================== */

    address public admin;   // Hospital / Authority

    constructor() {
        admin = msg.sender; // Deployer is hospital/admin
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only hospital/admin allowed");
        _;
    }

    /* =====================================================
                        ENUMS
    ===================================================== */

    enum Status { Pending, Approved, Rejected }

    /* =====================================================
                        DONOR
    ===================================================== */

    struct Donor {
        string name;
        string bloodGroup;
        string organ;
        string location;
        address donorAddress;
        Status status;
    }

    Donor[] private donors;
    mapping(address => bool) public isDonorRegistered;

    function registerDonor(
        string memory _name,
        string memory _bloodGroup,
        string memory _organ,
        string memory _location
    ) public {
        require(!isDonorRegistered[msg.sender], "Donor already registered");

        donors.push(
            Donor(
                _name,
                _bloodGroup,
                _organ,
                _location,
                msg.sender,
                Status.Pending
            )
        );

        isDonorRegistered[msg.sender] = true;
    }

    function approveDonor(uint256 index) public onlyAdmin {
        donors[index].status = Status.Approved;
    }

    function getAllDonors() public view returns (Donor[] memory) {
        return donors;
    }

    /* =====================================================
                        RECIPIENT
    ===================================================== */

    struct Recipient {
        string name;
        string bloodGroup;
        string requiredOrgan;
        string location;
        address recipientAddress;
        Status status;
    }

    Recipient[] private recipients;
    mapping(address => bool) public isRecipientRegistered;

    function registerRecipient(
        string memory _name,
        string memory _bloodGroup,
        string memory _requiredOrgan,
        string memory _location
    ) public {
        require(!isRecipientRegistered[msg.sender], "Recipient already registered");

        recipients.push(
            Recipient(
                _name,
                _bloodGroup,
                _requiredOrgan,
                _location,
                msg.sender,
                Status.Pending
            )
        );

        isRecipientRegistered[msg.sender] = true;
    }

    function approveRecipient(uint256 index) public onlyAdmin {
        recipients[index].status = Status.Approved;
    }

    function getAllRecipients() public view returns (Recipient[] memory) {
        return recipients;
    }

    /* =====================================================
                BLOOD GROUP NORMALIZATION
    ===================================================== */

    function normalizeBlood(string memory blood)
        internal
        pure
        returns (string memory)
    {
        bytes memory b = bytes(blood);

        if (b.length == 1) return blood;            // O, A, B
        if (b.length == 2) return string(abi.encodePacked(b[0])); // O+, A-
        if (b.length == 3) return "AB";             // AB+, AB-

        return blood;
    }

    function isBloodCompatible(
        string memory donorBlood,
        string memory recipientBlood
    ) internal pure returns (bool) {

        string memory d = normalizeBlood(donorBlood);
        string memory r = normalizeBlood(recipientBlood);

        if (keccak256(bytes(d)) == keccak256(bytes("O"))) return true;

        if (
            keccak256(bytes(d)) == keccak256(bytes("A")) &&
            (keccak256(bytes(r)) == keccak256(bytes("A")) ||
             keccak256(bytes(r)) == keccak256(bytes("AB")))
        ) return true;

        if (
            keccak256(bytes(d)) == keccak256(bytes("B")) &&
            (keccak256(bytes(r)) == keccak256(bytes("B")) ||
             keccak256(bytes(r)) == keccak256(bytes("AB")))
        ) return true;

        if (
            keccak256(bytes(d)) == keccak256(bytes("AB")) &&
            keccak256(bytes(r)) == keccak256(bytes("AB"))
        ) return true;

        return false;
    }

    /* =====================================================
                    MATCHING LOGIC
    ===================================================== */

    function getMatchedDonors(
        uint256 recipientIndex
    ) public view returns (Donor[] memory) {

        Recipient memory r = recipients[recipientIndex];
        require(r.status == Status.Approved, "Recipient not approved");

        uint256 count = 0;

        for (uint256 i = 0; i < donors.length; i++) {
            if (
                donors[i].status == Status.Approved &&
                keccak256(bytes(donors[i].organ)) ==
                keccak256(bytes(r.requiredOrgan)) &&
                isBloodCompatible(donors[i].bloodGroup, r.bloodGroup)
            ) {
                count++;
            }
        }

        Donor[] memory matched = new Donor[](count);
        uint256 index = 0;

        for (uint256 i = 0; i < donors.length; i++) {
            if (
                donors[i].status == Status.Approved &&
                keccak256(bytes(donors[i].organ)) ==
                keccak256(bytes(r.requiredOrgan)) &&
                isBloodCompatible(donors[i].bloodGroup, r.bloodGroup)
            ) {
                matched[index] = donors[i];
                index++;
            }
        }

        return matched;
    }
}
