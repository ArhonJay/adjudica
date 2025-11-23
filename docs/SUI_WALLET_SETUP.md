# SUI Wallet & Nautilus Configuration

This project uses SUI blockchain wallet integration with Nautilus framework for off-chain computation.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# SUI Network Configuration
# Options: mainnet, testnet, devnet
NEXT_PUBLIC_SUI_NETWORK=testnet

# Optional: Custom RPC endpoint (leave empty to use default)
# NEXT_PUBLIC_SUI_RPC_URL=

# Nautilus Off-Chain Computation Configuration
# Replace with your actual Nautilus enclave endpoint
NEXT_PUBLIC_NAUTILUS_ENDPOINT=https://nautilus-enclave.example.com
NEXT_PUBLIC_NAUTILUS_ENCLAVE_ID=your-enclave-id-here
```

## Supported Wallets

The application supports the following SUI wallets:

- **Sui Wallet** (Official)
- **Suiet Wallet**
- **Ethos Wallet**
- **Martian Sui Wallet**

## Nautilus Integration

Nautilus is used for secure off-chain dispute resolution computation using Trusted Execution Environments (TEEs). The integration provides:

- **Dispute Analysis**: Off-chain analysis of dispute data
- **Evidence Verification**: Cryptographic verification of evidence
- **Outcome Calculation**: Secure computation of dispute outcomes
- **Consensus Aggregation**: Multi-source consensus aggregation

## Development

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Configure environment variables in `.env.local`

3. Run development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Network Configuration

The application supports three SUI networks:

- **Mainnet**: Production network
- **Testnet**: Testing network (default)
- **Devnet**: Development network

Switch networks by updating `NEXT_PUBLIC_SUI_NETWORK` in `.env.local`.
