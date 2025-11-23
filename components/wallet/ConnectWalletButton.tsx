"use client";

import { ConnectButton } from "@mysten/dapp-kit";
import { Button } from "@/components/ui/button";

export function ConnectWalletButton() {
  return (
    <ConnectButton
      connectText="Connect Wallet"
      className="gradient-primary text-white font-medium px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
    />
  );
}
