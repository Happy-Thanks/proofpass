export default function Navbar({ account }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">🔐 ProofPass</h1>
        <div className="navbar-info">
          <span className="app-subtitle">Web3 Access Control</span>
          {account && (
            <span className="wallet-badge">
              💼 {account.substring(0, 6)}...{account.substring(38)}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
