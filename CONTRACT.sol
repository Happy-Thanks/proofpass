// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title ProofPass
 * @dev A multi-tier access control system with pass management
 */

contract ProofPass {
    // Access tier levels
    enum Tier {
        NONE,
        BASIC,
        PREMIUM,
        VIP
    }

    // Pass structure
    struct Pass {
        Tier tier;
        uint256 expiryTime;
        bool isActive;
    }

    // State variables
    mapping(address => Pass) public passes;
    mapping(address => uint256) public accessCount;
    address public owner;

    // Events
    event PassMinted(address indexed user, uint8 tier, uint256 expiry);
    event AccessRevoked(address indexed user);
    event AccessGranted(address indexed user, uint8 tier, uint256 expiry);
    event PassRenewed(address indexed user, uint8 tier, uint256 newExpiry);

    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    // Constructor
    constructor() {
        owner = msg.sender;
    }

    // ============ MINT FUNCTIONS ============

    /**
     * @dev Mint a pass for the caller
     * @param tier The access tier (1=Basic, 2=Premium, 3=VIP)
     */
    function mintPass(uint8 tier) public {
        require(tier >= 1 && tier <= 3, "Invalid tier");

        uint256 duration = 30 days; // Default 30 days
        uint256 expiryTime = block.timestamp + duration;

        passes[msg.sender] = Pass({
            tier: Tier(tier),
            expiryTime: expiryTime,
            isActive: true
        });

        accessCount[msg.sender]++;
        emit PassMinted(msg.sender, tier, expiryTime);
    }

    /**
     * @dev Mint a pass with custom duration
     * @param tier The access tier
     * @param durationDays Duration in days
     */
    function mintPassWithDuration(uint8 tier, uint256 durationDays) public {
        require(tier >= 1 && tier <= 3, "Invalid tier");
        require(durationDays >= 1 && durationDays <= 365, "Invalid duration");

        uint256 expiryTime = block.timestamp + (durationDays * 1 days);

        passes[msg.sender] = Pass({
            tier: Tier(tier),
            expiryTime: expiryTime,
            isActive: true
        });

        accessCount[msg.sender]++;
        emit PassMinted(msg.sender, tier, expiryTime);
    }

    // ============ READ FUNCTIONS ============

    /**
     * @dev Check if user has active access
     * @param user The user address to check
     * @return bool True if user has active pass
     */
    function hasAccess(address user) public view returns (bool) {
        if (passes[user].tier == Tier.NONE) {
            return false;
        }
        if (block.timestamp > passes[user].expiryTime) {
            return false;
        }
        return passes[user].isActive;
    }

    /**
     * @dev Get the access tier of a user
     * @param user The user address
     * @return uint8 The tier level (0=None, 1=Basic, 2=Premium, 3=VIP)
     */
    function getAccessTier(address user) public view returns (uint8) {
        if (!hasAccess(user)) {
            return 0;
        }
        return uint8(passes[user].tier);
    }

    /**
     * @dev Get the expiry timestamp of a user's pass
     * @param user The user address
     * @return uint256 The expiry timestamp
     */
    function getPassExpiry(address user) public view returns (uint256) {
        return passes[user].expiryTime;
    }

    /**
     * @dev Check if a user's pass is currently active
     * @param user The user address
     * @return bool True if pass is active and not expired
     */
    function isPassActive(address user) public view returns (bool) {
        return hasAccess(user);
    }

    /**
     * @dev Get the number of times a user has accessed/minted
     * @param user The user address
     * @return uint256 The access count
     */
    function getAccessCount(address user) public view returns (uint256) {
        return accessCount[user];
    }

    // ============ ADMIN FUNCTIONS ============

    /**
     * @dev Grant access to a user (admin only)
     * @param user The user address
     * @param tier The access tier
     * @param durationDays Duration in days
     */
    function grantAccess(
        address user,
        uint8 tier,
        uint256 durationDays
    ) public onlyOwner {
        require(user != address(0), "Invalid address");
        require(tier >= 1 && tier <= 3, "Invalid tier");
        require(durationDays >= 1 && durationDays <= 365, "Invalid duration");

        uint256 expiryTime = block.timestamp + (durationDays * 1 days);

        passes[user] = Pass({
            tier: Tier(tier),
            expiryTime: expiryTime,
            isActive: true
        });

        accessCount[user]++;
        emit AccessGranted(user, tier, expiryTime);
    }

    /**
     * @dev Revoke access for a user (admin only)
     * @param user The user address
     */
    function revokeAccess(address user) public onlyOwner {
        require(user != address(0), "Invalid address");

        passes[user] = Pass({
            tier: Tier.NONE,
            expiryTime: 0,
            isActive: false
        });

        emit AccessRevoked(user);
    }

    /**
     * @dev Renew a user's pass (admin only)
     * @param user The user address
     * @param tier The new access tier
     * @param durationDays Duration in days
     */
    function renewPass(
        address user,
        uint8 tier,
        uint256 durationDays
    ) public onlyOwner {
        require(user != address(0), "Invalid address");
        require(tier >= 1 && tier <= 3, "Invalid tier");
        require(durationDays >= 1 && durationDays <= 365, "Invalid duration");

        uint256 expiryTime = block.timestamp + (durationDays * 1 days);

        passes[user] = Pass({
            tier: Tier(tier),
            expiryTime: expiryTime,
            isActive: true
        });

        emit PassRenewed(user, tier, expiryTime);
    }

    // ============ OWNER FUNCTIONS ============

    /**
     * @dev Transfer ownership (owner only)
     * @param newOwner The new owner address
     */
    function transferOwnership(address newOwner) public onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }

    /**
     * @dev Get pass details for a user
     * @param user The user address
     * @return tier The tier level
     * @return expiryTime The expiry timestamp
     * @return isActive Whether the pass is active
     */
    function getPassDetails(address user)
        public
        view
        returns (
            uint8 tier,
            uint256 expiryTime,
            bool isActive
        )
    {
        Pass memory pass = passes[user];
        return (uint8(pass.tier), pass.expiryTime, pass.isActive);
    }
}
