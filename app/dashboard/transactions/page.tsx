"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Loader2, ArrowDownRight } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function TransactionsPage() {
  const { user, isLoading, activities } = useAuth()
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
          <div className="max-w-4xl mx-auto space-y-6">
            <div>
              <h2 className="text-3xl font-bold">Transactions</h2>
              <p className="text-muted-foreground mt-1">View all your waste collection and withdrawal history</p>
            </div>

            <Card className="divide-y">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <ArrowDownRight className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{activity.type} Collection</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.weight} kg • {activity.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">+{activity.earnings.toFixed(2)} GLT</p>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
