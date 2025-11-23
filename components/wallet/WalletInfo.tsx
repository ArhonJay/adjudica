"use client";

import { useCurrentAccount, useDisconnectWallet } from "@mysten/dapp-kit";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, LogOut } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { useNetworkVariable } from "@/lib/sui/config";

export function WalletInfo() {
  const account = useCurrentAccount();
  const { balance } = useWallet();
  const { mutate: disconnect } = useDisconnectWallet();
  const explorerUrl = useNetworkVariable("explorerUrl");

  if (!account?.address) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet Information</CardTitle>
          <CardDescription>No wallet connected</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Connect your SUI wallet to see your information
          </p>
        </CardContent>
      </Card>
    );
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(account.address);
  };

  const openExplorer = () => {
    window.open(`${explorerUrl}/account/${account.address}`, "_blank");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet Information</CardTitle>
        <CardDescription>Connected to SUI Network</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Address:</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono">
                {account.address.slice(0, 6)}...{account.address.slice(-4)}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={copyAddress}
              >
                <Copy className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={openExplorer}
              >
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {balance && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Balance:</span>
              <span className="text-sm font-medium">
                {balance.formatted} {balance.symbol}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Network:</span>
            <span className="text-sm font-medium">SUI</span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => disconnect()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Disconnect
        </Button>
      </CardContent>
    </Card>
  );
}
