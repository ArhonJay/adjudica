# Adjudica - SUI Blockchain Dispute Resolution

Enhanced Dispute Resolution platform for Polymarket built on SUI blockchain with AI-powered off-chain computation using Nautilus framework.

## Features

- 🔐 **SUI Wallet Integration** - Connect with Sui Wallet, Suiet, Ethos, and Martian wallets
- 🤖 **AI-Powered Dispute Resolution** - Off-chain computation using Nautilus TEE
- ⚡ **Secure & Verifiable** - Trusted Execution Environment for dispute analysis
- 🌐 **Multi-Network Support** - Mainnet, Testnet, and Devnet

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- A SUI wallet (Sui Wallet, Suiet, Ethos, or Martian)
- SUI testnet tokens (get from [SUI faucet](https://discord.com/channels/916379725201563759/971488439931392130))

### Installation

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Configure environment variables:
   Create a `.env.local` file with:

   ```env
   NEXT_PUBLIC_SUI_NETWORK=testnet
   NEXT_PUBLIC_NAUTILUS_ENDPOINT=your-nautilus-endpoint
   NEXT_PUBLIC_NAUTILUS_ENCLAVE_ID=your-enclave-id
   ```

3. Run the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser

## Documentation

- [SUI Wallet Setup Guide](./docs/SUI_WALLET_SETUP.md)
- [Nautilus Integration](./docs/SUI_WALLET_SETUP.md#nautilus-integration)

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Blockchain**: SUI Network
- **Wallet**: @mysten/dapp-kit
- **Off-Chain Compute**: Nautilus Framework (TEE)
- **UI**: Tailwind CSS, Radix UI

## Learn More

- [SUI Documentation](https://docs.sui.io/)
- [Nautilus Framework](https://sui.io/nautilus)
- [Next.js Documentation](https://nextjs.org/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
