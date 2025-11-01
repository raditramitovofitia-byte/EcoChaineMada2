"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { HederaAccount, DepositProof } from "./hedera-config"

interface Web3ContextType {
  // Wallet connection
  account: HederaAccount | null
  isConnected: boolean
  connectWallet: () => Promise<void>
  disconnectWallet: () => void

  // GLT Token operations
  gltBalance: number
  mintGLT: (accountId: string, amount: number) => Promise<void>
  transferGLT: (toAccountId: string, amount: number) => Promise<void>

  // Deposit operations
  deposits: DepositProof[]
  createDeposit: (wasteType: string, estimatedWeight: number, location: string, photoFile: File) => Promise<string>
  validateDeposit: (depositId: string, actualWeight: number) => Promise<void>

  // IPFS operations
  uploadToIPFS: (file: File) => Promise<string>

  // HCS operations
  publishToHCS: (message: string) => Promise<string>

  isLoading: boolean
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined)

export function Web3Provider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<HederaAccount | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [gltBalance, setGltBalance] = useState(0)
  const [deposits, setDeposits] = useState<DepositProof[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Check if wallet was previously connected
    const storedAccount = localStorage.getItem("hedera_account")
    const storedDeposits = localStorage.getItem("hedera_deposits")

    if (storedAccount) {
      const parsedAccount = JSON.parse(storedAccount)
      setAccount(parsedAccount)
      setIsConnected(true)
      // Fetch GLT balance
      fetchGLTBalance(parsedAccount.accountId)
    }

    if (storedDeposits) {
      setDeposits(JSON.parse(storedDeposits))
    }
  }, [])

  const connectWallet = async () => {
    setIsLoading(true)
    try {
      // In production, this would integrate with HashPack or Blade wallet
      // For MVP, we'll simulate wallet connection

      // Simulate wallet connection delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock Hedera account (in production, this comes from wallet)
      const mockAccount: HederaAccount = {
        accountId: `0.0.${Math.floor(Math.random() * 1000000)}`,
        publicKey: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
      }

      setAccount(mockAccount)
      setIsConnected(true)
      localStorage.setItem("hedera_account", JSON.stringify(mockAccount))

      // Fetch initial GLT balance
      await fetchGLTBalance(mockAccount.accountId)
    } catch (error) {
      console.error("[v0] Wallet connection failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setIsConnected(false)
    setGltBalance(0)
    localStorage.removeItem("hedera_account")
  }

  const fetchGLTBalance = async (accountId: string) => {
    try {
      // In production, query Hedera Mirror Node API
      // For MVP, use mock data
      const mockBalance = 2101.89
      setGltBalance(mockBalance)
    } catch (error) {
      console.error("[v0] Failed to fetch GLT balance:", error)
    }
  }

  const mintGLT = async (accountId: string, amount: number) => {
    setIsLoading(true)
    try {
      // In production, call backend API that uses Hedera SDK to mint tokens
      // Backend would execute: TokenMintTransaction with HTS

      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Update balance
      setGltBalance((prev) => prev + amount)

      console.log(`[v0] Minted ${amount} GLT to ${accountId}`)
    } catch (error) {
      console.error("[v0] Failed to mint GLT:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const transferGLT = async (toAccountId: string, amount: number) => {
    setIsLoading(true)
    try {
      if (!account) throw new Error("No account connected")
      if (gltBalance < amount) throw new Error("Insufficient balance")

      // In production, call backend API that uses Hedera SDK
      // Backend would execute: TokenTransferTransaction

      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Update balance
      setGltBalance((prev) => prev - amount)

      // Log to HCS
      await publishToHCS(
        JSON.stringify({
          type: "transfer",
          from: account.accountId,
          to: toAccountId,
          amount,
          timestamp: Date.now(),
        }),
      )

      console.log(`[v0] Transferred ${amount} GLT to ${toAccountId}`)
    } catch (error) {
      console.error("[v0] Failed to transfer GLT:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const uploadToIPFS = async (file: File): Promise<string> => {
    setIsLoading(true)
    try {
      // In production, upload to IPFS via Pinata or similar service
      // For MVP, simulate upload and return mock CID

      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock IPFS CID
      const mockCID = `Qm${Array.from(
        { length: 44 },
        () => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 62)],
      ).join("")}`

      console.log(`[v0] Uploaded to IPFS: ${mockCID}`)
      return mockCID
    } catch (error) {
      console.error("[v0] Failed to upload to IPFS:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const publishToHCS = async (message: string): Promise<string> => {
    try {
      // In production, call backend API that uses Hedera SDK
      // Backend would execute: TopicMessageSubmitTransaction

      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock HCS message ID
      const mockMessageId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

      console.log(`[v0] Published to HCS: ${mockMessageId}`)
      return mockMessageId
    } catch (error) {
      console.error("[v0] Failed to publish to HCS:", error)
      throw error
    }
  }

  const createDeposit = async (
    wasteType: string,
    estimatedWeight: number,
    location: string,
    photoFile: File,
  ): Promise<string> => {
    setIsLoading(true)
    try {
      if (!account) throw new Error("No account connected")

      // 1. Upload photo to IPFS
      const ipfsHash = await uploadToIPFS(photoFile)

      // 2. Create deposit record
      const deposit: DepositProof = {
        id: `DEP-${Date.now()}`,
        depositorAccountId: account.accountId,
        wasteType,
        estimatedWeight,
        location,
        photoIPFSHash: ipfsHash,
        timestamp: Date.now(),
        status: "pending",
      }

      // 3. Log to HCS for immutability
      const hcsMessageId = await publishToHCS(
        JSON.stringify({
          type: "registerDeposit",
          depositId: deposit.id,
          depositor: account.accountId,
          wasteType,
          estimatedWeight,
          location,
          ipfsHash,
          timestamp: deposit.timestamp,
        }),
      )

      deposit.hcsMessageId = hcsMessageId

      // 4. Save deposit
      const updatedDeposits = [deposit, ...deposits]
      setDeposits(updatedDeposits)
      localStorage.setItem("hedera_deposits", JSON.stringify(updatedDeposits))

      console.log(`[v0] Created deposit: ${deposit.id}`)
      return deposit.id
    } catch (error) {
      console.error("[v0] Failed to create deposit:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const validateDeposit = async (depositId: string, actualWeight: number) => {
    setIsLoading(true)
    try {
      if (!account) throw new Error("No account connected")

      const deposit = deposits.find((d) => d.id === depositId)
      if (!deposit) throw new Error("Deposit not found")
      if (deposit.status !== "pending") throw new Error("Deposit already processed")

      // Calculate GLT reward based on waste type and weight
      const rates: Record<string, number> = {
        Plastics: 2.0,
        Electronics: 10.0,
        Organics: 1.5,
        Metals: 5.0,
        Glass: 1.2,
        Paper: 0.8,
        Manure: 0.5,
      }

      const gltReward = actualWeight * (rates[deposit.wasteType] || 1.0)

      // 1. Mint GLT tokens to depositor
      await mintGLT(deposit.depositorAccountId, gltReward)

      // 2. Log validation to HCS
      const hcsMessageId = await publishToHCS(
        JSON.stringify({
          type: "validateDeposit",
          depositId,
          validator: account.accountId,
          actualWeight,
          gltReward,
          timestamp: Date.now(),
        }),
      )

      // 3. Update deposit status
      const updatedDeposits = deposits.map((d) =>
        d.id === depositId
          ? {
              ...d,
              status: "validated" as const,
              actualWeight,
              gltReward,
              validatorAccountId: account.accountId,
            }
          : d,
      )

      setDeposits(updatedDeposits)
      localStorage.setItem("hedera_deposits", JSON.stringify(updatedDeposits))

      console.log(`[v0] Validated deposit: ${depositId}, rewarded ${gltReward} GLT`)
    } catch (error) {
      console.error("[v0] Failed to validate deposit:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Web3Context.Provider
      value={{
        account,
        isConnected,
        connectWallet,
        disconnectWallet,
        gltBalance,
        mintGLT,
        transferGLT,
        deposits,
        createDeposit,
        validateDeposit,
        uploadToIPFS,
        publishToHCS,
        isLoading,
      }}
    >
      {children}
    </Web3Context.Provider>
  )
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider")
  }
  return context
}
