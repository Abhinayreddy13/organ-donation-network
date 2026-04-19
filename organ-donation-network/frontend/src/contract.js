import { ethers } from "ethers";
import OrganDonationABI from "./OrganDonation.json";

// Update this address after deployment
export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

export const getContract = (signerOrProvider) => {
  return new ethers.Contract(
    CONTRACT_ADDRESS,
    OrganDonationABI.abi,
    signerOrProvider
  );
};
