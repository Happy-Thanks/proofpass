import { TIER_BENEFITS } from "../contracts/contractConfig";

export default function TierSelector({ selectedTier, onTierChange }) {
  const tiers = [
    { id: 1, name: "Basic", price: "0.1 MNT", color: "#4CAF50" },
    { id: 2, name: "Premium", price: "0.5 MNT", color: "#2196F3" },
    { id: 3, name: "VIP", price: "2.0 MNT", color: "#FF9800" },
  ];

  return (
    <div className="tier-selector">
      <h3>Select Your Tier</h3>
      <div className="tiers-grid">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`tier-card ${selectedTier === tier.id ? "active" : ""}`}
            style={{
              borderColor: selectedTier === tier.id ? tier.color : "#ddd",
              backgroundColor:
                selectedTier === tier.id ? `${tier.color}15` : "#f9f9f9",
            }}
            onClick={() => onTierChange(tier.id)}
          >
            <div className="tier-header" style={{ color: tier.color }}>
              {tier.name}
              <span className="tier-price">{tier.price}</span>
            </div>
            <ul className="tier-benefits">
              {TIER_BENEFITS[tier.id]?.map((benefit, idx) => (
                <li key={idx}>✓ {benefit}</li>
              ))}
            </ul>
            <button
              className="tier-select-btn"
              style={{
                backgroundColor: selectedTier === tier.id ? tier.color : "#ddd",
                color: selectedTier === tier.id ? "white" : "#333",
              }}
            >
              {selectedTier === tier.id ? "Selected" : "Select"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
