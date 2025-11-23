import { createNetworkConfig } from "@mysten/dapp-kit";
import { getFullnodeUrl } from "@mysten/sui/client";
import { type SuiClientOptions } from "@mysten/sui/client";

// Define the network configuration
const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    mainnet: {
      url: getFullnodeUrl("mainnet"),
      variables: {
        explorerUrl: "https://suiscan.xyz/mainnet",
      },
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
      variables: {
        explorerUrl: "https://suiscan.xyz/testnet",
      },
    },
    devnet: {
      url: getFullnodeUrl("devnet"),
      variables: {
        explorerUrl: "https://suiscan.xyz/devnet",
      },
    },
  });

// Get the default network from environment or use testnet
export const defaultNetwork =
  (process.env.NEXT_PUBLIC_SUI_NETWORK as "mainnet" | "testnet" | "devnet") ||
  "testnet";

export { networkConfig, useNetworkVariable, useNetworkVariables };

// SUI Client configuration options
export const suiClientOptions: SuiClientOptions = {
  url: networkConfig[defaultNetwork].url,
};

// Supported wallets configuration
export const walletConfig = {
  autoConnect: true,
  preferredWallets: [
    "Sui Wallet",
    "Suiet",
    "Ethos Wallet",
    "Martian Sui Wallet",
  ],
};
