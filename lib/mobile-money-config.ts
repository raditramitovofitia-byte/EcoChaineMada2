// Mobile Money configuration for EcoChain Mada
export const MOBILE_MONEY_CONFIG = {
  // Orange Money configuration
  orangeMoney: {
    apiUrl: process.env.NEXT_PUBLIC_ORANGE_MONEY_API_URL || "https://api.orange.com/orange-money-webpay/dev/v1",
    merchantKey: process.env.ORANGE_MONEY_MERCHANT_KEY || "",
    merchantId: process.env.ORANGE_MONEY_MERCHANT_ID || "",
    currency: "MGA", // Malagasy Ariary
    country: "MG", // Madagascar
  },

  // MVola configuration (alternative)
  mvola: {
    apiUrl: process.env.NEXT_PUBLIC_MVOLA_API_URL || "",
    merchantCode: process.env.MVOLA_MERCHANT_CODE || "",
  },

  // Conversion rates
  gltToArRate: 450, // 1 GLT = 450 Ariary

  // Transaction limits
  minWithdrawal: 10, // Minimum 10 GLT
  maxWithdrawal: 10000, // Maximum 10,000 GLT

  // Fee structure
  withdrawalFee: 0.02, // 2% withdrawal fee
}

export interface MobileMoneyTransaction {
  id: string
  userId: string
  accountId: string
  type: "withdrawal" | "deposit"
  amount: number // in GLT
  amountAr: number // in Ariary
  fee: number
  provider: "orange_money" | "mvola"
  phoneNumber: string
  status: "pending" | "processing" | "completed" | "failed"
  transactionRef?: string
  timestamp: number
  completedAt?: number
  errorMessage?: string
}

export interface WithdrawalRequest {
  amount: number // GLT amount
  provider: "orange_money" | "mvola"
  phoneNumber: string
  accountId: string
}
