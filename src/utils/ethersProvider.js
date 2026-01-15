import { ethers } from "ethers";

export const getProvider = () => {
  if (!window.ethereum) {
    alert("Please install MetaMask");
    return null;
  }
  return new ethers.BrowserProvider(window.ethereum);
};
