"use client";

import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SuiClientProvider, WalletProvider } from "@mysten/dapp-kit";
import { networkConfig, defaultNetwork } from "@/lib/sui/config";
import { NautilusProvider } from "@/lib/sui/nautilus-provider";
import "@mysten/dapp-kit/dist/index.css";

const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <SuiClientProvider networks={networkConfig} defaultNetwork={defaultNetwork}>
        <WalletProvider autoConnect>
          <NautilusProvider>
            {children}
          </NautilusProvider>
        </WalletProvider>
      </SuiClientProvider>
    </QueryClientProvider>
  );
}
