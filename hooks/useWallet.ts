"use client";

import { useAccount, useBalance, useDisconnect, useChainId } from "wagmi";

export function useWallet() {
  const { address, isConnected, isConnecting, isDisconnected, chain } = useAccount();
  const chainId = useChainId();
  const { data: balance, isLoading: isBalanceLoading } = useBalance({
    address: address,
  });
  const { disconnect } = useDisconnect();

  return {
    address,
    isConnected,
    isConnecting,
    isDisconnected,
    chain,
    chainId,
    balance: balance ? {
      value: balance.value,
      formatted: balance.formatted,
      symbol: balance.symbol,
      decimals: balance.decimals,
    } : null,
    isBalanceLoading,
    disconnect,
    shortAddress: address
      ? `${address.slice(0, 6)}...${address.slice(-4)}`
      : null,
  };
}
