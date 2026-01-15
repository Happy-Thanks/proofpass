import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS } from "../contracts/contractConfig";
import { ProofPassABI } from "../contracts/ProofPassABI";
import { getProvider } from "../utils/ethersProvider";

export default function AccessGate({ account }) {
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkAccess = async () => {
    if (!account) {
      setHasAccess(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const provider = getProvider();
      if (!provider) {
        setError("Provider not available");
        return;
      }

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ProofPassABI,
        provider
      );

      const access = await contract.hasAccess(account);
      setHasAccess(access);
    } catch (err) {
      console.error("Access check error:", err);
      setError(`Error checking access: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAccess();
  }, [account]);

  if (!account) {
    return <p style={{ color: "#ff9800", fontSize: "18px" }}>👇 Connect wallet first</p>;
  }

  if (loading) {
    return <p>Checking access...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return hasAccess ? (
    <div style={{ 
      backgroundColor: "#e8f5e9", 
      padding: "20px", 
      borderRadius: "8px", 
      border: "2px solid #4CAF50",
      marginTop: "20px"
    }}>
      <h2 style={{ color: "#2e7d32" }}>✅ Access Granted</h2>
      <p style={{ color: "#1b5e20", fontSize: "16px" }}>Welcome to the gated content 🎉</p>
    </div>
  ) : (
    <div style={{ 
      backgroundColor: "#ffebee", 
      padding: "20px", 
      borderRadius: "8px", 
      border: "2px solid #f44336",
      marginTop: "20px"
    }}>
      <p style={{ color: "#c62828", fontSize: "16px" }}>❌ No access yet - Mint a pass to gain access</p>
    </div>
  );
}
