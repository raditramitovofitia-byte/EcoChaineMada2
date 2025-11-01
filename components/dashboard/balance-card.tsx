"use client"

import { useState } from "react"
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WithdrawDialog } from "@/components/dashboard/withdraw-dialog"
import Link from "next/link"

interface BalanceCardProps {
  balance: number
  balanceMGA: number
}

export function BalanceCard({ balance, balanceMGA }: BalanceCardProps) {
  const [depositOpen, setDepositOpen] = useState(false)
  const [withdrawOpen, setWithdrawOpen] = useState(false)

  const balanceAr = balance * 450

  return (
    <>
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">{balance.toFixed(2)}</span>
              <span className="text-2xl font-semibold text-primary">GLT</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">≈ {balanceAr.toLocaleString()} Ar</p>
          </div>

          <div className="flex gap-3">
            <Button className="gap-2" asChild>
              <Link href="/dashboard/deposit">
                <ArrowDownToLine className="w-4 h-4" />
                New Deposit
              </Link>
            </Button>
            <Button variant="secondary" className="gap-2" onClick={() => setWithdrawOpen(true)}>
              <ArrowUpFromLine className="w-4 h-4" />
              Withdraw
            </Button>
          </div>
        </div>
      </div>

      <WithdrawDialog open={withdrawOpen} onOpenChange={setWithdrawOpen} />
    </>
  )
}
