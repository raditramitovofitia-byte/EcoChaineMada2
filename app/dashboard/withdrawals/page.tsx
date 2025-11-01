"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useMobileMoney } from "@/lib/mobile-money-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Wallet, Clock, CheckCircle2, XCircle, Phone, Calendar } from "lucide-react"

export default function WithdrawalsPage() {
  const { user, isLoading: authLoading } = useAuth()
  const { transactions } = useMobileMoney()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const withdrawals = transactions.filter((t) => t.type === "withdrawal")
  const pendingWithdrawals = withdrawals.filter((t) => t.status === "pending" || t.status === "processing")
  const completedWithdrawals = withdrawals.filter((t) => t.status === "completed")
  const totalWithdrawn = completedWithdrawals.reduce((sum, t) => sum + t.amount, 0)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-600" />
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />
      case "failed":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
      case "processing":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
      case "completed":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "failed":
        return "bg-red-500/10 text-red-700 dark:text-red-400"
      default:
        return "bg-gray-500/10 text-gray-700 dark:text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Withdrawal History</h2>
              <p className="text-muted-foreground">Track your Mobile Money withdrawals</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Total Withdrawals</CardDescription>
                  <CardTitle className="text-3xl">{withdrawals.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Pending</CardDescription>
                  <CardTitle className="text-3xl text-yellow-600">{pendingWithdrawals.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Total Withdrawn</CardDescription>
                  <CardTitle className="text-3xl text-green-600">{totalWithdrawn.toFixed(2)} GLT</CardTitle>
                  <p className="text-sm text-muted-foreground">≈ {(totalWithdrawn * 450).toLocaleString()} Ar</p>
                </CardHeader>
              </Card>
            </div>

            {/* Withdrawals List */}
            <Card>
              <CardHeader>
                <CardTitle>All Withdrawals</CardTitle>
                <CardDescription>Your complete withdrawal history</CardDescription>
              </CardHeader>
              <CardContent>
                {withdrawals.length === 0 ? (
                  <div className="text-center py-12">
                    <Wallet className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="text-lg font-semibold mb-2">No withdrawals yet</h3>
                    <p className="text-muted-foreground">Your withdrawal history will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {withdrawals.map((withdrawal) => (
                      <div
                        key={withdrawal.id}
                        className="border rounded-lg p-4 hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">
                                {withdrawal.provider === "orange_money" ? "Orange Money" : "MVola"}
                              </h4>
                              <Badge className={getStatusColor(withdrawal.status)}>
                                <span className="flex items-center gap-1">
                                  {getStatusIcon(withdrawal.status)}
                                  {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                                </span>
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">ID: {withdrawal.id}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-600">-{withdrawal.amount.toFixed(2)} GLT</div>
                            <div className="text-sm text-muted-foreground">
                              ≈ {withdrawal.amountAr.toLocaleString()} Ar
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground mb-1">Phone Number</p>
                            <p className="font-medium flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {withdrawal.phoneNumber}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Fee</p>
                            <p className="font-medium">{withdrawal.fee.toFixed(2)} GLT</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Date</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(withdrawal.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {withdrawal.transactionRef && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-xs text-muted-foreground">
                              Transaction Ref: {withdrawal.transactionRef}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
