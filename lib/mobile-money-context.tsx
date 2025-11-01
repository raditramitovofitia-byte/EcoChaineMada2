"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { MOBILE_MONEY_CONFIG, type MobileMoneyTransaction, type WithdrawalRequest } from "./mobile-money-config"
import { useWeb3 } from "./web3-context"

interface MobileMoneyContextType {
  transactions: MobileMoneyTransaction[]
  initiateWithdrawal: (request: WithdrawalRequest) => Promise<string>
  getTransactionStatus: (transactionId: string) => MobileMoneyTransaction | null
  isProcessing: boolean
}

const MobileMoneyContext = createContext<MobileMoneyContextType | undefined>(undefined)

export function MobileMoneyProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<MobileMoneyTransaction[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const { transferGLT, gltBalance } = useWeb3()

  useEffect(() => {
    // Load transactions from localStorage
    const storedTransactions = localStorage.getItem("mobile_money_transactions")
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions))
    }
  }, [])

  const initiateWithdrawal = async (request: WithdrawalRequest): Promise<string> => {
    setIsProcessing(true)

    try {
      // Validate withdrawal amount
      if (request.amount < MOBILE_MONEY_CONFIG.minWithdrawal) {
        throw new Error(`Minimum withdrawal is ${MOBILE_MONEY_CONFIG.minWithdrawal} GLT`)
      }

      if (request.amount > MOBILE_MONEY_CONFIG.maxWithdrawal) {
        throw new Error(`Maximum withdrawal is ${MOBILE_MONEY_CONFIG.maxWithdrawal} GLT`)
      }

      if (request.amount > gltBalance) {
        throw new Error("Insufficient balance")
      }

      // Calculate fee and total
      const fee = request.amount * MOBILE_MONEY_CONFIG.withdrawalFee
      const amountAr = request.amount * MOBILE_MONEY_CONFIG.gltToArRate

      // Create transaction record
      const transaction: MobileMoneyTransaction = {
        id: `MMT-${Date.now()}`,
        userId: request.accountId,
        accountId: request.accountId,
        type: "withdrawal",
        amount: request.amount,
        amountAr,
        fee,
        provider: request.provider,
        phoneNumber: request.phoneNumber,
        status: "pending",
        timestamp: Date.now(),
      }

      // In production, this would call the backend API
      // Backend would:
      // 1. Verify user balance
      // 2. Lock GLT tokens
      // 3. Call Orange Money/MVola API
      // 4. Process payment
      // 5. Update transaction status

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simulate Orange Money API call
      if (request.provider === "orange_money") {
        // Mock Orange Money transaction reference
        transaction.transactionRef = `OM${Date.now().toString().slice(-10)}`
        transaction.status = "processing"

        console.log("[v0] Orange Money withdrawal initiated:", {
          amount: amountAr,
          phone: request.phoneNumber,
          ref: transaction.transactionRef,
        })
      } else {
        // Mock MVola transaction reference
        transaction.transactionRef = `MV${Date.now().toString().slice(-10)}`
        transaction.status = "processing"

        console.log("[v0] MVola withdrawal initiated:", {
          amount: amountAr,
          phone: request.phoneNumber,
          ref: transaction.transactionRef,
        })
      }

      // Save transaction
      const updatedTransactions = [transaction, ...transactions]
      setTransactions(updatedTransactions)
      localStorage.setItem("mobile_money_transactions", JSON.stringify(updatedTransactions))

      // Simulate processing completion after 5 seconds
      setTimeout(() => {
        completeTransaction(transaction.id)
      }, 5000)

      return transaction.id
    } catch (error) {
      console.error("[v0] Mobile money withdrawal failed:", error)
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const completeTransaction = (transactionId: string) => {
    setTransactions((prev) => {
      const updated = prev.map((tx) => {
        if (tx.id === transactionId && tx.status === "processing") {
          return {
            ...tx,
            status: "completed" as const,
            completedAt: Date.now(),
          }
        }
        return tx
      })
      localStorage.setItem("mobile_money_transactions", JSON.stringify(updated))
      return updated
    })
  }

  const getTransactionStatus = (transactionId: string): MobileMoneyTransaction | null => {
    return transactions.find((tx) => tx.id === transactionId) || null
  }

  return (
    <MobileMoneyContext.Provider
      value={{
        transactions,
        initiateWithdrawal,
        getTransactionStatus,
        isProcessing,
      }}
    >
      {children}
    </MobileMoneyContext.Provider>
  )
}

export function useMobileMoney() {
  const context = useContext(MobileMoneyContext)
  if (context === undefined) {
    throw new Error("useMobileMoney must be used within a MobileMoneyProvider")
  }
  return context
}
