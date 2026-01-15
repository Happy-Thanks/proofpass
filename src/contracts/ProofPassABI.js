export const ProofPassABI = [
  // Read functions
  "function hasAccess(address user) view returns (bool)",
  "function getAccessTier(address user) view returns (uint8)",
  "function getPassExpiry(address user) view returns (uint256)",
  "function isPassActive(address user) view returns (bool)",
  "function getAccessCount(address user) view returns (uint256)",
  "function owner() view returns (address)",
  
  // Write functions
  "function mintPass(uint8 tier)",
  "function revokeAccess(address user)",
  "function grantAccess(address user, uint8 tier, uint256 durationDays)",
  "function renewPass(uint8 tier, uint256 durationDays)",
  
  // Events
  "event PassMinted(address indexed user, uint8 tier, uint256 expiry)",
  "event AccessRevoked(address indexed user)",
  "event AccessGranted(address indexed user, uint8 tier, uint256 expiry)",
  "event PassRenewed(address indexed user, uint8 tier, uint256 newExpiry)",
];
