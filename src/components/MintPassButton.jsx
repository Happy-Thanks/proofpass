import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, TIER_NAMES } from "../contracts/contractConfig";
import { ProofPassABI } from "../contracts/ProofPassABI";
import { getProvider } from "../utils/ethersProvider";
import TierSelector from "./TierSelector";

export default function MintPassButton({ refresh, account }) {
  const [selectedTier, setSelectedTier] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showTierSelector, setShowTierSelector] = useState(false);

  const mintPass = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!account) {
        setError("Please connect your wallet first");
        return;
      }

      const provider = getProvider();
      if (!provider) {
        setError("Provider not available");
        return;
      }

      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ProofPassABI,
        signer
      );

      const tx = await contract.mintPass(selectedTier);
      await tx.wait();

      setError(null);
      alert(
        `✅ ${TIER_NAMES[selectedTier]} Access Pass Minted Successfully! 🎉`
      );
      setShowTierSelector(false);
      refresh();
    } catch (err) {
      console.error("Mint error:", err);
      const errorMsg =
        err.message || "Failed to mint pass. Please check your balance.";
      setError(`Error: ${errorMsg}`);
      alert(`Failed to mint: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mint-section">
      {!showTierSelector ? (
        <button
          onClick={() => setShowTierSelector(true)}
          className="mint-start-btn"
          disabled={loading || !account}
        >
          {loading ? "Processing..." : "🎫 Mint Access Pass"}
        </button>
      ) : (
        <div className="mint-form">
          <TierSelector
            selectedTier={selectedTier}
            onTierChange={setSelectedTier}
          />
          <div className="mint-actions">
            <button
              onClick={mintPass}
              disabled={loading}
              className="mint-confirm-btn"
            >
              {loading ? "Minting..." : "Confirm Purchase"}
            </button>
            <button
              onClick={() => setShowTierSelector(false)}
              className="mint-cancel-btn"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
