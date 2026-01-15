export const CONTRACT_ADDRESS =
  "0x8265Bb9E808841ecfa5f87e8B470F1b5ED472C6d";

export const MANTLE_TESTNET = {
  chainId:  "5003",
  chainName: "Mantle Sepolia Testnet",
  nativeCurrency: {
    name: "Mantle",
    symbol: "MNT",
    decimals: 18,
  },
  rpcUrls: ["https://rpc.sepolia.mantle.xyz"],
  blockExplorerUrls: ["https://explorer.sepolia.mantle.xyz"],
};

// Access tiers
export const ACCESS_TIERS = {
  NONE: 0,
  BASIC: 1,
  PREMIUM: 2,
  VIP: 3,
};

export const TIER_NAMES = {
  0: "None",
  1: "Basic",
  2: "Premium",
  3: "VIP",
};

export const TIER_BENEFITS = {
  1: ["Basic content access", "Community support", "Monthly updates"],
  2: ["All Basic benefits", "Premium content", "Priority support", "Advanced features"],
  3: ["All Premium benefits", "VIP-only content", "24/7 support", "Custom features"],
};

// Demo accounts for testing
export const DEMO_ACCOUNTS = [
  {
    address: "0x742d35Cc6634C0532925a3b844Bc39e7C1f91e6e",
    name: "Demo User 1 (Basic)",
    tier: 1,
  },
  {
    address: "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
    name: "Demo User 2 (Premium)",
    tier: 2,
  },
  {
    address: "0xAb5801a7D67e8ff7c83A9e7eb1753f3d4edb0150",
    name: "Demo User 3 (VIP)",
    tier: 3,
  },
];
