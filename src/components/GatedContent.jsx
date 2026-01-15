import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS } from "../contracts/contractConfig";
import { ProofPassABI } from "../contracts/ProofPassABI";
import { getProvider } from "../utils/ethersProvider";

export default function GatedContent({ account, refreshKey }) {
  const [accessLevel, setAccessLevel] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchAccessLevel = async () => {
    if (!account) return;

    try {
      setLoading(true);
      const provider = getProvider();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ProofPassABI,
        provider
      );

      const tier = await contract.getAccessTier(account);
      setAccessLevel(tier);
    } catch (err) {
      console.error("Error fetching access level:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccessLevel();
  }, [account, refreshKey]);

  const basicContent = [
    "📚 Basic Documentation",
    "🎯 Getting Started Guide",
    "❓ FAQ Section",
  ];

  const premiumContent = [
    ...basicContent,
    "🚀 Advanced Features",
    "📊 Analytics Dashboard",
    "💬 Priority Email Support",
  ];

  const vipContent = [
    ...premiumContent,
    "🎓 Premium Training Videos",
    "🤝 1-on-1 Consulting",
    "⚙️ Custom Integration Support",
    "📞 24/7 Phone Support",
  ];

  const contentMap = {
    0: [],
    1: basicContent,
    2: premiumContent,
    3: vipContent,
  };

  const content = contentMap[accessLevel] || [];

  if (loading) {
    return <div className="gated-content-loading">Loading content...</div>;
  }

  if (!account) {
    return (
      <div className="gated-content-container">
        <div className="gated-locked">
          <p>🔒 Connect your wallet to see available content</p>
        </div>
      </div>
    );
  }

  if (accessLevel === 0) {
    return (
      <div className="gated-content-container">
        <div className="gated-locked">
          <p>🔒 No access - Mint a pass to unlock content</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gated-content-container">
      <div className="gated-content">
        <h3>🎁 Available Content for Your Tier</h3>
        <div className="content-grid">
          {content.map((item, idx) => (
            <div key={idx} className="content-item">
              <p>{item}</p>
              <small>✓ Unlocked</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
