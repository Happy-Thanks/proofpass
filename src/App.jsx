import { useState } from "react";
import Navbar from "./components/Navbar";
import WalletConnect from "./components/WalletConnect";
import MintPassButton from "./components/MintPassButton";
import AccessGate from "./components/AccessGate";
import PassDashboard from "./components/PassDashboard";
import AdminPanel from "./components/AdminPanel";
import DemoMode from "./components/DemoMode";
import GatedContent from "./components/GatedContent";
import "./App.css";

export default function App() {
  const [account, setAccount] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState("main");

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleSelectDemo = (demo) => {
    // This would normally switch to that user's account
    // For now, just show the scenario info
    alert(
      `Demo: ${demo.name}\nAddress: ${demo.address}\nTier: ${demo.tier}`
    );
  };

  return (
    <div className="app-wrapper">
      <Navbar account={account} />

      <div className="container">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "main" ? "active" : ""}`}
            onClick={() => setActiveTab("main")}
          >
            🏠 Main
          </button>
          <button
            className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={`tab-btn ${activeTab === "content" ? "active" : ""}`}
            onClick={() => setActiveTab("content")}
          >
            🎁 Content
          </button>
          <button
            className={`tab-btn ${activeTab === "demo" ? "active" : ""}`}
            onClick={() => setActiveTab("demo")}
          >
            🎬 Demo
          </button>
          <button
            className={`tab-btn ${activeTab === "admin" ? "active" : ""}`}
            onClick={() => setActiveTab("admin")}
          >
            🔑 Admin
          </button>
        </div>

        {activeTab === "main" && (
          <div className="card main-card">
            <h2 className="section-title">🚀 Get Started</h2>

            <div className="section">
              <h3>Step 1: Connect Your Wallet</h3>
              <WalletConnect setAccount={setAccount} />
            </div>

            {account && (
              <>
                <div className="section">
                  <h3>Step 2: Mint Your Pass</h3>
                  <MintPassButton refresh={handleRefresh} account={account} />
                </div>
              </>
            )}

            <div className="section">
              <h3>Step 3: Check Your Access</h3>
              <AccessGate account={account} key={refreshKey} />
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="card">
            <h2 className="section-title">📊 Pass Dashboard</h2>
            <PassDashboard account={account} refreshKey={refreshKey} />
          </div>
        )}

        {activeTab === "content" && (
          <div className="card">
            <h2 className="section-title">🎁 Gated Content</h2>
            <GatedContent account={account} refreshKey={refreshKey} />
          </div>
        )}

        {activeTab === "demo" && (
          <div className="card">
            <DemoMode onSelectDemo={handleSelectDemo} />
          </div>
        )}

        {activeTab === "admin" && account && (
          <div className="card">
            <h2 className="section-title">🔑 Admin Panel</h2>
            <AdminPanel account={account} />
          </div>
        )}

        {activeTab === "admin" && !account && (
          <div className="card">
            <p style={{ textAlign: "center", color: "#ff9800" }}>
              ⚠️ Connect wallet to access admin panel
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
