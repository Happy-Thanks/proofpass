import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, DEMO_ACCOUNTS, TIER_NAMES } from "../contracts/contractConfig";
import { ProofPassABI } from "../contracts/ProofPassABI";
import { getProvider } from "../utils/ethersProvider";

export default function AdminPanel({ account }) {
  const [selectedDemo, setSelectedDemo] = useState(null);
  const [grantAddress, setGrantAddress] = useState("");
  const [grantTier, setGrantTier] = useState(1);
  const [duration, setDuration] = useState(30);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleGrantAccess = async () => {
    if (!grantAddress || !ethers.isAddress(grantAddress)) {
      setMessage({ type: "error", text: "Invalid address" });
      return;
    }

    try {
      setLoading(true);
      const provider = getProvider();
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ProofPassABI,
        signer
      );

      const tx = await contract.grantAccess(grantAddress, grantTier, duration);
      await tx.wait();

      setMessage({
        type: "success",
        text: `✅ Access granted to ${grantAddress.substring(0, 6)}... (${TIER_NAMES[grantTier]} for ${duration} days)`,
      });
      setGrantAddress("");
      setGrantTier(1);
      setDuration(30);
    } catch (err) {
      setMessage({
        type: "error",
        text: `Error: ${err.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeAccess = async (address) => {
    try {
      setLoading(true);
      const provider = getProvider();
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ProofPassABI,
        signer
      );

      const tx = await contract.revokeAccess(address);
      await tx.wait();

      setMessage({
        type: "success",
        text: `✅ Access revoked for ${address.substring(0, 6)}...`,
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: `Error: ${err.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-card">
        <h3>🔑 Admin Controls</h3>

        <div className="admin-section">
          <h4>Grant Access to Demo Accounts</h4>
          <div className="demo-accounts">
            {DEMO_ACCOUNTS.map((demo) => (
              <div
                key={demo.address}
                className="demo-account-item"
                onClick={() => setSelectedDemo(demo)}
              >
                <div className="demo-name">{demo.name}</div>
                <div className="demo-address">{demo.address.substring(0, 10)}...</div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleGrantAccess();
                  }}
                  className="demo-grant-btn"
                  disabled={loading}
                >
                  Grant
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-section">
          <h4>Manual Grant Access</h4>
          <div className="form-group">
            <label>Wallet Address</label>
            <input
              type="text"
              placeholder="0x..."
              value={grantAddress}
              onChange={(e) => setGrantAddress(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Tier</label>
              <select
                value={grantTier}
                onChange={(e) => setGrantTier(Number(e.target.value))}
                className="form-input"
              >
                <option value={1}>Basic</option>
                <option value={2}>Premium</option>
                <option value={3}>VIP</option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration (days)</label>
              <input
                type="number"
                min="1"
                max="365"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="form-input"
              />
            </div>
          </div>

          <button
            onClick={handleGrantAccess}
            disabled={loading}
            className="admin-action-btn"
          >
            {loading ? "Processing..." : "Grant Access"}
          </button>
        </div>

        {message && (
          <div
            className="message"
            style={{
              color: message.type === "success" ? "#4CAF50" : "#f44336",
              marginTop: "15px",
              padding: "10px",
              borderRadius: "4px",
              backgroundColor:
                message.type === "success" ? "#e8f5e9" : "#ffebee",
            }}
          >
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
}
