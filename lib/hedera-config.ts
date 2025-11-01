// Hedera Hashgraph configuration for EcoChain Mada
export const HEDERA_CONFIG = {
  // Testnet configuration
  network: "testnet",
  mirrorNodeUrl: "https://testnet.mirrornode.hedera.com",

  // Token configuration (GLT - GreenLedger Token)
  tokenId: process.env.NEXT_PUBLIC_GLT_TOKEN_ID || "", // Will be set after token creation
  tokenSymbol: "GLT",
  tokenName: "GreenLedger Token",
  tokenDecimals: 2,

  // HCS Topic for event logging
  hcsTopicId: process.env.NEXT_PUBLIC_HCS_TOPIC_ID || "", // Will be set after topic creation

  // Conversion rate: 1 GLT = 450 Ariary
  gltToArRate: 450,
}

// Hedera account types
export interface HederaAccount {
  accountId: string
  publicKey: string
  privateKey?: string // Only for backend operations
}

// Deposit proof structure
export interface DepositProof {
  id: string
  depositorAccountId: string
  wasteType: string
  estimatedWeight: number
  actualWeight?: number
  location: string
  photoIPFSHash: string
  timestamp: number
  status: "pending" | "validated" | "rejected"
  validatorAccountId?: string
  gltReward?: number
  hcsMessageId?: string
}
