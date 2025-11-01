"use client"

import type React from "react"

import { useState } from "react"
import { Loader2, Wallet, AlertCircle } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { useMobileMoney } from "@/lib/mobile-money-context"
import { useWeb3 } from "@/lib/web3-context"
import { MOBILE_MONEY_CONFIG } from "@/lib/mobile-money-config"
import { toast } from "sonner"

interface WithdrawDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function WithdrawDialog({ open, onOpenChange }: WithdrawDialogProps) {
  const { user } = useAuth()
  const { gltBalance, account, isConnected } = useWeb3()
  const { initiateWithdrawal, isProcessing } = useMobileMoney()
  const [loading, setLoading] = useState(false)
  const [amount, setAmount] = useState("")
  const [method, setMethod] = useState<"orange_money" | "mvola">("orange_money")
  const [phoneNumber, setPhoneNumber] = useState(user?.phone || "")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isConnected || !account) {
      toast.error("Please connect your wallet first")
      return
    }

    const withdrawAmount = Number.parseFloat(amount)

    if (withdrawAmount < MOBILE_MONEY_CONFIG.minWithdrawal) {
      toast.error(`Minimum withdrawal is ${MOBILE_MONEY_CONFIG.minWithdrawal} GLT`)
      return
    }

    if (withdrawAmount > MOBILE_MONEY_CONFIG.maxWithdrawal) {
      toast.error(`Maximum withdrawal is ${MOBILE_MONEY_CONFIG.maxWithdrawal} GLT`)
      return
    }

    if (withdrawAmount > gltBalance) {
      toast.error("Insufficient balance!")
      return
    }

    setLoading(true)

    try {
      const transactionId = await initiateWithdrawal({
        amount: withdrawAmount,
        provider: method,
        phoneNumber,
        accountId: account.accountId,
      })

      const fee = withdrawAmount * MOBILE_MONEY_CONFIG.withdrawalFee
      const amountAr = withdrawAmount * MOBILE_MONEY_CONFIG.gltToArRate

      toast.success(
        `Withdrawal initiated! ${withdrawAmount} GLT (${amountAr.toLocaleString()} Ar) will be sent to ${phoneNumber}. Transaction ID: ${transactionId}`,
      )

      setAmount("")
      onOpenChange(false)
    } catch (error: any) {
      console.error("[v0] Withdrawal failed:", error)
      toast.error(error.message || "Withdrawal failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const maxWithdraw = isConnected ? gltBalance : user?.balance || 0
  const withdrawAmount = Number.parseFloat(amount || "0")
  const fee = withdrawAmount * MOBILE_MONEY_CONFIG.withdrawalFee
  const netAmount = withdrawAmount - fee
  const withdrawAr = netAmount * MOBILE_MONEY_CONFIG.gltToArRate

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Withdraw Earnings</DialogTitle>
          <DialogDescription>Transfer your GLT earnings to Mobile Money</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isConnected && (
            <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 flex gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                Connect your Hedera wallet to withdraw funds
              </p>
            </div>
          )}

          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Available Balance</p>
            <p className="text-2xl font-bold">{maxWithdraw.toFixed(2)} GLT</p>
            <p className="text-sm text-muted-foreground">≈ {(maxWithdraw * 450).toLocaleString()} Ar</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount (GLT)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min={MOBILE_MONEY_CONFIG.minWithdrawal}
              max={Math.min(maxWithdraw, MOBILE_MONEY_CONFIG.maxWithdrawal)}
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            {amount && (
              <div className="text-xs space-y-1 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span>{withdrawAmount.toFixed(2)} GLT</span>
                </div>
                <div className="flex justify-between">
                  <span>Fee (2%):</span>
                  <span>-{fee.toFixed(2)} GLT</span>
                </div>
                <div className="flex justify-between font-semibold text-foreground">
                  <span>You receive:</span>
                  <span>
                    {netAmount.toFixed(2)} GLT (≈ {withdrawAr.toLocaleString()} Ar)
                  </span>
                </div>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Min: {MOBILE_MONEY_CONFIG.minWithdrawal} GLT | Max: {MOBILE_MONEY_CONFIG.maxWithdrawal} GLT
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="method">Payment Method</Label>
            <Select value={method} onValueChange={(v) => setMethod(v as "orange_money" | "mvola")}>
              <SelectTrigger id="method">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="orange_money">Orange Money</SelectItem>
                <SelectItem value="mvola">MVola</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Mobile Money Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+261 XX XX XXX XX"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || isProcessing || !amount || !isConnected}
              className="flex-1 gap-2"
            >
              {loading || isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  Withdraw
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
