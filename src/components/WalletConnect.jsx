import { useState } from "react";
import { getProvider } from "../utils/ethersProvider";
import { MANTLE_TESTNET } from "../contracts/contractConfig";

export default function WalletConnect({ setAccount }) {
  const [connectedAddress, setConnectedAddress] = useState(null);

  const connectWallet = async () => {
    try {
      const provider = getProvider();
      if (!provider) return;

      // Request accounts
      const accounts = await provider.send("eth_requestAccounts", []);
      if (accounts.length === 0) return;

      // Check and switch network to Mantle Testnet
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: MANTLE_TESTNET.chainId }],
        });
      } catch (error) {
        // If network doesn't exist, add it
        if (error.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [MANTLE_TESTNET],
          });
        }
      }

      setAccount(accounts[0]);
      setConnectedAddress(accounts[0]);
    } catch (error) {
      console.error("Failed to connect wallet:", error);
      alert("Failed to connect wallet");
    }
  };

  return (
    <div>
      <button onClick={connectWallet} style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}>
        Connect Wallet
      </button>
      {connectedAddress && (
        <p style={{ marginTop: "10px", color: "#4CAF50" }}>
          Connected: {connectedAddress.substring(0, 6)}...{connectedAddress.substring(38)}
        </p>
      )}
    </div>
  );
}
