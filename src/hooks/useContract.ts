/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { useAccount, useWalletClient } from "wagmi";
import { EventBadgeABI } from "../lib/abi";

// Add TypeScript declarations for window.ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

export const useContract = () => {
  const CONTRACT_ADDRESS = "0xc124c397b22651c9a5f3fa087b52a238cf023a97";
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const { isConnected, address } = useAccount();
  const { data: walletClient } = useWalletClient();

  // Check if wallet is already connected on load
  useEffect(() => {
    checkConnection();
  }, [isConnected, walletClient]);

  const checkConnection = async () => {
    try {
      if (isConnected && walletClient && address) {
        // Convert wagmi wallet client to ethers signer
        const provider = new ethers.BrowserProvider(walletClient.transport);
        const signer = await provider.getSigner(address);

        const contract = new ethers.Contract(
          CONTRACT_ADDRESS,
          EventBadgeABI,
          signer
        );

        console.log(contract);
        setSigner(signer);
        setContract(contract);
      } else {
        // Clear contract and signer if not connected
        setContract(null);
        setSigner(null);
      }
    } catch (error) {
      console.log("Error setting up contract:", error);
      setContract(null);
      setSigner(null);
    }
  };

  // // Connect wallet
  // const connectWallet = async () => {
  //   try {
  //     if (!window.ethereum) {
  //       throw new Error("MetaMask not found. Please install MetaMask.");
  //     }

  //     const provider = new ethers.BrowserProvider(window.ethereum);
  //     await provider.send("eth_requestAccounts", []);
  //     const signer = await provider.getSigner();
  //     const contract = new ethers.Contract(
  //       CONTRACT_ADDRESS,
  //       EventBadgeABI,
  //       signer
  //     );

  //     setSigner(signer);
  //     setContract(contract);

  //     return { success: true, address };
  //   } catch (error: any) {
  //     console.error("Error connecting wallet:", error);
  //     return { success: false, error: error.message };
  //   }
  // };

  // Claim badge function
  const claimBadge = async () => {
    try {
      if (!contract) throw new Error("Contract not connected");

      const tx = await contract.claimBadge();
      const receipt = await tx.wait();

      return { success: true, txHash: receipt.hash };
    } catch (error: any) {
      console.error("Error claiming badge:", error);

      // Handle specific contract errors
      let errorMessage = error.message;
      if (error.message.includes("AlreadyClaimed")) {
        errorMessage = "You have already claimed your badge!";
      } else if (error.message.includes("MaxSupplyReached")) {
        errorMessage = "Sorry, all badges have been claimed!";
      } else if (error.message.includes("insufficient funds")) {
        errorMessage = "Insufficient funds for gas fees.";
      }

      return { success: false, error: errorMessage };
    }
  };

  // Check if user has claimed
  const checkHasClaimed = async (userAddress?: string) => {
    try {
      if (!contract) return false;
      const targetAddress = userAddress || address;
      if (!targetAddress) return false;

      return await contract.hasClaimed(targetAddress);
    } catch (error) {
      console.error("Error checking claim status:", error);
      return false;
    }
  };

  // Get remaining supply
  const getRemainingSupply = async () => {
    try {
      if (!contract) return 0;
      const remaining = await contract.remainingSupply();
      return Number(remaining);
    } catch (error) {
      console.error("Error getting remaining supply:", error);
      return 0;
    }
  };

  // Get total supply
  const getTotalSupply = async () => {
    try {
      if (!contract) return 0;
      const total = await contract.totalSupply();
      return Number(total);
    } catch (error) {
      console.error("Error getting total supply:", error);
      return 0;
    }
  };

  // Get user's badge balance
  const getUserBalance = async (userAddress?: string) => {
    try {
      if (!contract) return 0;
      const targetAddress = userAddress || address;
      if (!targetAddress) return 0;

      const balance = await contract.balanceOf(targetAddress);
      return Number(balance);
    } catch (error) {
      console.error("Error getting balance:", error);
      return 0;
    }
  };

  // Get max supply
  const getMaxSupply = async () => {
    try {
      if (!contract) return 500;
      const maxSupply = await contract.MAX_SUPPLY();
      return Number(maxSupply);
    } catch (error) {
      console.error("Error getting max supply:", error);
      return 500;
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setContract(null);
    setSigner(null);
  };

  return {
    contract,
    signer,
    address,
    isConnected,
    // connectWallet,
    disconnectWallet,
    claimBadge,
    checkHasClaimed,
    getRemainingSupply,
    getTotalSupply,
    getUserBalance,
    getMaxSupply,
  };
};
