# EcoChainMada - Web3 Waste Management Platform

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/raditramitovofitia-1929s-projects/v0-eco-chain-mada-website-design)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/bBHJBkIT0GT)

## Overview

EcoChainMada is a blockchain-powered waste-to-value platform for Madagascar, built with Next.js and Hedera Hashgraph. The platform connects waste collectors, validators, and recycling partners in a transparent, incentivized ecosystem.

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - Component library
- **Lucide React** - Icon system

### Blockchain (Web3)
- **Hedera Hashgraph** - DLT platform
  - **HTS (Hedera Token Service)** - GLT token management
  - **HCS (Hedera Consensus Service)** - Immutable event logging
- **IPFS** - Decentralized storage for deposit proofs

### Features Implemented

#### Phase 1: Web3 Infrastructure ✅
- Hedera SDK integration
- Wallet connection (HashPack/Blade compatible)
- Web3 context provider
- GLT token operations (mint, transfer)

#### Core Features
1. **User Authentication**
   - Email/password registration
   - Wallet-based authentication
   - Profile management

2. **Deposit Creation** (Web3)
   - Photo upload to IPFS
   - Blockchain proof recording
   - HCS event logging
   - Waste type selection (7 categories)
   - Location tracking

3. **Deposit Validation** (Collectors)
   - Pending deposit review
   - Weight verification
   - GLT token minting
   - Blockchain transaction recording

4. **Dashboard**
   - Real-time GLT balance (blockchain)
   - Waste collection statistics
   - Recent activity feed
   - Impact metrics

5. **Mobile Money Integration**
   - Orange Money withdrawals
   - MVola support
   - Fee calculation (2%)
   - Transaction tracking

6. **Token System**
   - GLT (GreenLedger Token) on Hedera
   - Conversion: 1 GLT = 450 Ar
   - Reward rates by waste type:
     - Electronics: 10 GLT/kg
     - Metals: 5 GLT/kg
     - Plastics: 2 GLT/kg
     - Organics: 1.5 GLT/kg
     - Glass: 1.2 GLT/kg
     - Paper: 0.8 GLT/kg
     - Manure: 0.5 GLT/kg

## Project Structure

\`\`\`
├── app/
│   ├── dashboard/
│   │   ├── deposit/          # Create new deposit (Web3)
│   │   ├── validate/         # Validate deposits (Collectors)
│   │   ├── deposits/         # View all deposits
│   │   ├── withdrawals/      # Withdrawal history
│   │   ├── transactions/     # Transaction history
│   │   ├── impact/           # Environmental impact
│   │   ├── profile/          # User profile
│   │   ├── settings/         # Settings
│   │   └── support/          # Support
│   ├── login/                # Login page
│   ├── register/             # Registration
│   └── page.tsx              # Landing page
├── components/
│   ├── dashboard/            # Dashboard components
│   ├── ui/                   # shadcn/ui components
│   ├── hero.tsx              # Hero slider
│   └── wallet-connect-button.tsx
├── lib/
│   ├── auth-context.tsx      # Authentication
│   ├── web3-context.tsx      # Web3/Hedera integration
│   ├── mobile-money-context.tsx  # Mobile Money integration
│   ├── hedera-config.ts      # Hedera configuration
│   ├── mobile-money-config.ts    # Mobile Money configuration
│   └── theme-provider.tsx    # Dark/light mode
└── public/
    └── logo.png              # EcoChainMada logo
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

1. Clone the repository
\`\`\`bash
git clone https://github.com/raditramitovofitia-byte/v0-eco-chain-mada-website-design.git
cd v0-eco-chain-mada-website-design
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables (optional for production)
\`\`\`bash
# .env.local
NEXT_PUBLIC_GLT_TOKEN_ID=0.0.xxxxx
NEXT_PUBLIC_HCS_TOPIC_ID=0.0.xxxxx
ORANGE_MONEY_MERCHANT_KEY=your_key
ORANGE_MONEY_MERCHANT_ID=your_id
\`\`\`

4. Run development server
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## Web3 Integration

### Current Implementation (MVP)
- Mock wallet connection (simulates Hedera account)
- Mock IPFS upload (generates CID)
- Mock HCS logging (generates message ID)
- Mock mobile money transactions
- Local storage for deposit data

### Production Requirements
1. **Wallet Integration**
   - HashPack wallet
   - Blade wallet
   - WalletConnect

2. **Backend API** (Express/Node.js)
   - Hedera SDK operations
   - Token minting (HTS)
   - HCS message submission
   - IPFS upload (Pinata)
   - Mobile money API integration

3. **Database** (PostgreSQL)
   - User accounts
   - Deposit records
   - Transaction history
   - Withdrawal records

4. **Mobile Money Integration**
   - Orange Money API
   - MVola API
   - Webhook handlers

## Deployment

Your project is live at:

**[https://vercel.com/raditramitovofitia-1929s-projects/v0-eco-chain-mada-website-design](https://vercel.com/raditramitovofitia-1929s-projects/v0-eco-chain-mada-website-design)**

### Frontend (Vercel)
\`\`\`bash
npm run build
vercel deploy
\`\`\`

### Backend (Required for Production)
- Deploy Express API to Heroku/Railway
- Configure Hedera Testnet credentials
- Set up IPFS (Pinata) API keys
- Configure mobile money webhooks

## Roadmap

### Phase 2: Backend Integration
- [ ] Express API with Hedera SDK
- [ ] Real HTS token creation
- [ ] IPFS integration (Pinata)
- [ ] PostgreSQL database
- [ ] Real wallet connection

### Phase 3: Mobile Money
- [x] Orange Money integration (Frontend)
- [x] MVola integration (Frontend)
- [ ] Backend API for withdrawals
- [ ] Webhook processing

### Phase 4: Scaling
- [ ] Mobile app (React Native)
- [ ] Collector mobile interface
- [ ] GPS route optimization
- [ ] Multi-language support (French, Malagasy)

## Build your app

Continue building your app on:

**[https://v0.app/chat/bBHJBkIT0GT](https://v0.app/chat/bBHJBkIT0GT)**

## Contributing

Contributions are welcome! Please read our contributing guidelines.

## License

MIT License - see LICENSE file

## Team

EcoChain Mada - Revolutionizing waste management in Madagascar with Web3 technology.

## Support

For support, email support@echochainmada.mg or join our community.
