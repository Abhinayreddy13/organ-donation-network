import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import { getContract, CONTRACT_ADDRESS } from "../contract";

const AppContext = createContext(null);

/* ---------------------------------------------------------------
   Blood-compatibility table (donor → compatible recipient types)
--------------------------------------------------------------- */
const COMPAT = {
  "O-":  ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  "O+":  ["O+", "A+", "B+", "AB+"],
  "A-":  ["A-", "A+", "AB-", "AB+"],
  "A+":  ["A+", "AB+"],
  "B-":  ["B-", "B+", "AB-", "AB+"],
  "B+":  ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

function isCompatible(donorBlood, recipientBlood) {
  const targets = COMPAT[donorBlood] || [];
  return targets.includes(recipientBlood);
}

const STATUS_MAP = ["Pending", "Approved", "Rejected"];

export function AppProvider({ children }) {
  const [donors, setDonors] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBlockchainData = useCallback(async (contract) => {
    try {
      const donorList = await contract.getAllDonors();
      const recipientList = await contract.getAllRecipients();

      const formattedDonors = donorList.map((d, index) => ({
        id: index,
        name: d.name,
        bloodGroup: d.bloodGroup,
        organ: d.organ,
        location: d.location,
        donorAddress: d.donorAddress,
        status: STATUS_MAP[d.status],
        phone: "" // Not in contract, could be added later or kept empty
      }));

      const formattedRecipients = recipientList.map((r, index) => ({
        id: index,
        name: r.name,
        bloodGroup: r.bloodGroup,
        requiredOrgan: r.requiredOrgan,
        location: r.location,
        recipientAddress: r.recipientAddress,
        status: STATUS_MAP[r.status],
        phone: ""
      }));

      setDonors(formattedDonors);
      setRecipients(formattedRecipients);
    } catch (err) {
      console.error("Error fetching blockchain data:", err);
    }
  }, []);

  const connectWallet = async (requestedRole = null) => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = provider.getSigner();
      const address = await signer.getAddress();
      setAccount(address);

      const contract = getContract(signer);
      const adminAddress = await contract.admin();

      let role = "viewer";
      if (address.toLowerCase() === adminAddress.toLowerCase()) {
        role = "hospital";
      } else {
        const isDonor = await contract.isDonorRegistered(address);
        const isRecipient = await contract.isRecipientRegistered(address);
        
        if (isDonor) role = "donor";
        else if (isRecipient) role = "recipient";
        else if (requestedRole) role = requestedRole; // For new registrations
      }

      setCurrentUser({ address, role, name: role === "hospital" ? "Admin Hospital" : "User" });
      await fetchBlockchainData(contract);
      return { address, role };
    } catch (err) {
      console.error("Wallet connection error:", err);
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", () => window.location.reload());
      window.ethereum.on("chainChanged", () => window.location.reload());
    }
  }, []);

  /* ---- DONOR ACTIONS ---- */
  async function registerDonor({ name, bloodGroup, organ, location }) {
    if (!account) return;
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contract = getContract(signer);

    const tx = await contract.registerDonor(name, bloodGroup, organ, location);
    await tx.wait();
    await fetchBlockchainData(contract);
    setCurrentUser(prev => ({ ...prev, role: "donor" }));
  }

  async function approveDonor(index) {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contract = getContract(signer);

    const tx = await contract.approveDonor(index);
    await tx.wait();
    await fetchBlockchainData(contract);
  }

  /* ---- RECIPIENT ACTIONS ---- */
  async function registerRecipient({ name, bloodGroup, requiredOrgan, location }) {
    if (!account) return;
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contract = getContract(signer);

    const tx = await contract.registerRecipient(name, bloodGroup, requiredOrgan, location);
    await tx.wait();
    await fetchBlockchainData(contract);
    setCurrentUser(prev => ({ ...prev, role: "recipient" }));
  }

  async function approveRecipient(index) {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contract = getContract(signer);

    const tx = await contract.approveRecipient(index);
    await tx.wait();
    await fetchBlockchainData(contract);
  }

  /* ---- MATCHING ---- */
  function findMatches(recipientIndex) {
    const r = recipients[recipientIndex];
    if (!r || r.status !== "Approved") return [];
    return donors.filter(d =>
      d.status === "Approved" &&
      d.organ.toLowerCase() === r.requiredOrgan.toLowerCase() &&
      isCompatible(d.bloodGroup, r.bloodGroup)
    );
  }

  function logout() {
    setAccount(null);
    setCurrentUser(null);
  }

  const value = {
    donors, recipients, currentUser, account,
    registerDonor, approveDonor, 
    registerRecipient, approveRecipient,
    findMatches, connectWallet, logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

