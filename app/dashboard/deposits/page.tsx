"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useWeb3 } from "@/lib/web3-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, Package, MapPin, Calendar, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function DepositsPage() {
  const { user, isLoading: authLoading } = useAuth()
  const { deposits, account, isConnected } = useWeb3()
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

  const myDeposits = account ? deposits.filter((d) => d.depositorAccountId === account.accountId) : []
  const pendingDeposits = myDeposits.filter((d) => d.status === "pending")
  const validatedDeposits = myDeposits.filter((d) => d.status === "validated")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
      case "validated":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "rejected":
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
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">My Deposits</h2>
                <p className="text-muted-foreground">Track all your waste collection deposits on the blockchain</p>
              </div>
              <Button asChild>
                <Link href="/dashboard/deposit">Create New Deposit</Link>
              </Button>
            </div>

            {!isConnected && (
              <Card className="border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-950">
                <CardContent className="pt-6">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    Connect your Hedera wallet to view your blockchain deposits.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Total Deposits</CardDescription>
                  <CardTitle className="text-3xl">{myDeposits.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Pending Validation</CardDescription>
                  <CardTitle className="text-3xl text-yellow-600">{pendingDeposits.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardDescription>Validated</CardDescription>
                  <CardTitle className="text-3xl text-green-600">{validatedDeposits.length}</CardTitle>
                </CardHeader>
              </Card>
            </div>

            {/* Deposits List */}
            <Card>
              <CardHeader>
                <CardTitle>All Deposits</CardTitle>
                <CardDescription>Your complete deposit history on Hedera blockchain</CardDescription>
              </CardHeader>
              <CardContent>
                {myDeposits.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="text-lg font-semibold mb-2">No deposits yet</h3>
                    <p className="text-muted-foreground mb-4">Create your first deposit to start earning GLT tokens</p>
                    <Button asChild>
                      <Link href="/dashboard/deposit">Create Deposit</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myDeposits.map((deposit) => (
                      <div key={deposit.id} className="border rounded-lg p-4 hover:border-primary/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">{deposit.wasteType}</h4>
                              <Badge className={getStatusColor(deposit.status)}>
                                {deposit.status.charAt(0).toUpperCase() + deposit.status.slice(1)}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">ID: {deposit.id}</p>
                          </div>
                          <div className="text-right">
                            {deposit.status === "validated" && deposit.gltReward && (
                              <div className="text-lg font-bold text-primary">+{deposit.gltReward.toFixed(2)} GLT</div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground mb-1">Estimated Weight</p>
                            <p className="font-medium">{deposit.estimatedWeight} kg</p>
                          </div>
                          {deposit.actualWeight && (
                            <div>
                              <p className="text-muted-foreground mb-1">Actual Weight</p>
                              <p className="font-medium">{deposit.actualWeight} kg</p>
                            </div>
                          )}
                          <div>
                            <p className="text-muted-foreground mb-1">Location</p>
                            <p className="font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {deposit.location}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Date</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(deposit.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {deposit.hcsMessageId && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <ExternalLink className="w-3 h-3" />
                              HCS Message: {deposit.hcsMessageId}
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
