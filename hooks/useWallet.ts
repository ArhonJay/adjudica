"use client";

import { useCurrentAccount, useDisconnectWallet, useSuiClient } from "@mysten/dapp-kit";
import { useEffect, useState } from "react";

export function useWallet() {
  const account = useCurrentAccount();
  const { mutate: disconnect } = useDisconnectWallet();
  const suiClient = useSuiClient();
  const [balance, setBalance] = useState<{
    value: bigint;
    formatted: string;
    symbol: string;
    decimals: number;
  } | null>(null);
  const [isBalanceLoading, setIsBalanceLoading] = useState(false);

  // Fetch balance when account changes
  useEffect(() => {
    if (!account?.address) {
      setBalance(null);
      return;
    }

    const fetchBalance = async () => {
      setIsBalanceLoading(true);
      try {
        const balanceData = await suiClient.getBalance({
          owner: account.address,
        });

        setBalance({
          value: BigInt(balanceData.totalBalance),
          formatted: (Number(balanceData.totalBalance) / 1_000_000_000).toFixed(4),
          symbol: "SUI",
          decimals: 9,
        });
      } catch (error) {
        console.error("Failed to fetch balance:", error);
        setBalance(null);
      } finally {
        setIsBalanceLoading(false);
      }
    };

    fetchBalance();
  }, [account?.address, suiClient]);

  return {
    address: account?.address,
    isConnected: !!account,
    isConnecting: false,
    isDisconnected: !account,
    chain: null, // SUI doesn't have multiple chains in the same way as EVM
    chainId: null,
    balance,
    isBalanceLoading,
    disconnect,
    shortAddress: account?.address
      ? `${account.address.slice(0, 6)}...${account.address.slice(-4)}`
      : null,
  };
}
