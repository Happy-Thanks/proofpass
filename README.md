# 🔐 ProofPass - Web3 Access Control System

A comprehensive Web3-based access control platform that demonstrates token-gated content with multiple tiers, pass management, and admin controls.

## ✨ Features

### 1. **Multi-Tier Access System**
- **Basic Tier** (0.1 MNT) - Basic content access & community support
- **Premium Tier** (0.5 MNT) - All Basic features + premium content & priority support
- **VIP Tier** (2.0 MNT) - All Premium features + 24/7 support & custom features

### 2. **Wallet Integration**
- Connect MetaMask or any Web3-compatible wallet
- Automatic Mantle Testnet network detection & switching
- Display connected wallet address

### 3. **Pass Management**
- **Mint Passes** - Purchase and mint access passes with chosen tier
- **Dashboard** - View pass details, tier level, and expiration
- **Status Checking** - Real-time access verification
- **Auto-expiry** - Passes expire after specified duration

### 4. **Gated Content**
- Dynamic content access based on pass tier
- View available features for your tier
- Different content for Basic, Premium, and VIP users

### 5. **Admin Controls**
- Grant access to specific wallets
- Set tier levels and duration
- Revoke access from users
- Manage access duration (1-365 days)

### 6. **Demo Scenarios**
Three pre-configured demo accounts to test the system.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173`

## 📋 Tabs Overview

- **🏠 Main** - Connect wallet and mint your first pass
- **📊 Dashboard** - View detailed pass information
- **🎁 Content** - See content available for your tier
- **🎬 Demo** - Explore different user scenarios
- **🔑 Admin** - Grant/revoke access (if connected)

## 💡 How to Demonstrate

### Scenario 1: User Journey
1. Click "Main" tab
2. Connect wallet
3. Select tier and mint pass
4. Check dashboard for pass details
5. View gated content in Content tab

### Scenario 2: Admin Controls
1. Go to Admin tab
2. Grant access to a demo account
3. View dashboard of that user
4. Show gated content unlocking

### Scenario 3: Tier Differences
1. Use Demo tab to see 3 different users
2. Show each tier's benefits
3. Display different content for each tier

## 🏗️ Project Structure

```
src/
├── components/
│   ├── AccessGate.jsx          # Access status verification
│   ├── AdminPanel.jsx          # Admin controls
│   ├── DemoMode.jsx            # Demo scenarios
│   ├── GatedContent.jsx        # Tier-based content
│   ├── MintPassButton.jsx      # Minting with tier selection
│   ├── Navbar.jsx              # Top navigation
│   ├── PassDashboard.jsx       # Pass information display
│   ├── TierSelector.jsx        # Tier selection UI
│   └── WalletConnect.jsx       # Wallet connection
├── contracts/
│   ├── contractConfig.js       # Contract & network config
│   └── ProofPassABI.js         # Smart contract ABI
└── utils/
    ├── constants.js            # App constants
    └── ethersProvider.js       # ethers.js setup
```

## 🔗 Network

- **Chain**: Mantle Testnet (5001)
- **RPC**: https://rpc.testnet.mantle.xyz
- **Block Explorer**: https://explorer.testnet.mantle.xyz

## 📝 Key Features Demonstrated

✅ **Multi-Tier System** - Different access levels and pricing  
✅ **Smart Contract Integration** - Real blockchain interaction  
✅ **Access Control** - Token-gated content  
✅ **Pass Management** - Mint, view, and manage passes  
✅ **Admin Panel** - User management capabilities  
✅ **Dynamic UI** - Content changes based on access level  
✅ **Demo Mode** - Pre-built scenarios for testing  
✅ **Real-time Updates** - Live access status checking  

## 🎯 Use Cases

- Subscription services with tiered features
- Token-gated communities
- SaaS platform feature access
- NFT-based membership systems
- Educational content licensing
- Enterprise access management

## 🛠️ Tech Stack

- React 19
- Vite
- ethers.js v6
- Mantle Testnet blockchain
- CSS3 with gradients & animations

---

**Start exploring Web3 access control today! 🚀**
