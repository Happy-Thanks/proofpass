import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, TIER_NAMES } from "../contracts/contractConfig";
import { ProofPassABI } from "../contracts/ProofPassABI";
import { getProvider } from "../utils/ethersProvider";

export default function PassDashboard({ account, refreshKey }) {
  const [passInfo, setPassInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPassInfo = async () => {
    if (!account) return;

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

      // Fetch pass details
      const tier = await contract.getAccessTier(account);
      const expiry = await contract.getPassExpiry(account);
      const isActive = await contract.isPassActive(account);

      const expiryDate = new Date(Number(expiry) * 1000);
      const daysRemaining = Math.floor(
        (expiryDate - new Date()) / (1000 * 60 * 60 * 24)
      );

      setPassInfo({
        tier: tier,
        tierName: TIER_NAMES[tier],
        expiry: expiryDate,
        daysRemaining: daysRemaining > 0 ? daysRemaining : 0,
        isActive: isActive,
      });
    } catch (err) {
      console.error("Error fetching pass info:", err);
      setError("Could not fetch pass information");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPassInfo();
  }, [account, refreshKey]);

  if (!account) {
    return null;
  }

  if (loading) {
    return <div className="dashboard-loading">Loading pass details...</div>;
  }

  if (!passInfo || passInfo.tier === 0) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-empty">
          <p>📋 No active pass found</p>
          <small>Mint a pass to see your details here</small>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h3>📋 Your Pass Details</h3>
        <div className="dashboard-grid">
          <div className="dashboard-item">
            <span className="label">Tier Level</span>
            <span className="value">{passInfo.tierName}</span>
          </div>
          <div className="dashboard-item">
            <span className="label">Status</span>
            <span
              className="value"
              style={{
                color: passInfo.isActive ? "#4CAF50" : "#f44336",
              }}
            >
              {passInfo.isActive ? "🟢 Active" : "🔴 Expired"}
            </span>
          </div>
          <div className="dashboard-item">
            <span className="label">Days Remaining</span>
            <span className="value">{passInfo.daysRemaining}</span>
          </div>
          <div className="dashboard-item">
            <span className="label">Expiry Date</span>
            <span className="value">{passInfo.expiry.toLocaleDateString()}</span>
          </div>
        </div>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      </div>
    </div>
  );
}
