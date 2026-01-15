import { DEMO_ACCOUNTS, TIER_BENEFITS, TIER_NAMES } from "../contracts/contractConfig";

export default function DemoMode({ onSelectDemo }) {
  return (
    <div className="demo-mode">
      <div className="demo-card">
        <h3>🎬 Demo Scenarios</h3>
        <p className="demo-description">
          Try different user scenarios to see how the access control system works:
        </p>

        <div className="scenarios-grid">
          {DEMO_ACCOUNTS.map((demo, idx) => (
            <div key={demo.address} className="scenario-card">
              <div className="scenario-header">
                <span className="scenario-number">User {idx + 1}</span>
                <span className="tier-badge">{TIER_NAMES[demo.tier]}</span>
              </div>

              <div className="scenario-content">
                <p className="scenario-name">{demo.name}</p>
                <div className="scenario-benefits">
                  <strong>Access includes:</strong>
                  <ul>
                    {TIER_BENEFITS[demo.tier]?.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => onSelectDemo(demo)}
                className="scenario-btn"
              >
                Test This User
              </button>
            </div>
          ))}
        </div>

        <div className="demo-instructions">
          <h4>📖 How to Use</h4>
          <ol>
            <li>
              <strong>Step 1:</strong> Click "Test This User" to see what that user can
              access
            </li>
            <li>
              <strong>Step 2:</strong> View their access level and available features
            </li>
            <li>
              <strong>Step 3:</strong> Use Admin Panel to grant, renew, or revoke access
            </li>
            <li>
              <strong>Step 4:</strong> See real-time updates to the access status
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
