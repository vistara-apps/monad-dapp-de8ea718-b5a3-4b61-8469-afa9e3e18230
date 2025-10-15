# MonadPerpDEX

A high-performance decentralized perpetual futures exchange built on Monad Testnet.

## Features

- **Parallelized Order Book**: Leverages Monad's parallel execution for high-throughput trading
- **Cross-Margin System**: Capital-efficient margin management across multiple positions
- **Professional Trading Interface**: Real-time order book, charts, and position management
- **MEV-Resistant**: Fair order execution with advanced matching mechanisms
- **Up to 50x Leverage**: Flexible leverage options for professional traders

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Connect your wallet and switch to Monad Testnet (Chain ID: 10143)

## Technology Stack

- **Next.js 15** - React framework with App Router
- **Wagmi v2** - Wallet connection and blockchain interactions
- **Viem v2** - Ethereum library for contract interactions
- **Tailwind CSS** - Utility-first styling
- **TypeScript** - Type-safe development

## Monad Integration

- Chain ID: 10143 (Monad Testnet)
- RPC: https://testnet.monad.xyz
- Explorer: https://explorer.monad.xyz
- Gas Token: MON

## Trading Features

- Limit and market orders
- Long and short positions
- Real-time order book
- Position management
- Cross-margin accounts
- Liquidation protection

## License

MIT
