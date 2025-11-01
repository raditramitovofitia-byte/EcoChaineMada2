"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { BalanceCard } from "@/components/dashboard/balance-card"
import { WasteCard } from "@/components/dashboard/waste-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { user, isLoading, wasteData } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col">
        <DashboardHeader />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Balance and Actions */}
            <BalanceCard balance={user.balance} balanceMGA={user.balanceMGA} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wasteData.map((waste) => (
                <WasteCard
                  key={waste.type}
                  type={waste.type}
                  icon={waste.icon}
                  weight={waste.weight}
                  earnings={waste.earnings}
                  color={waste.color}
                />
              ))}
            </div>

            {/* Recent Activity */}
            <RecentActivity />
          </div>
        </main>
      </div>
    </div>
  )
}
