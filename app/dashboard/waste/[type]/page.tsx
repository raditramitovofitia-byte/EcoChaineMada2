"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, MapPin, Weight } from "lucide-react"
import Link from "next/link"
import { Loader2 } from "lucide-react"

// Mock data for waste collections
const wasteCollections = {
  plastics: [
    { id: 1, date: "Oct 28", weight: 12.3, location: "Analakely", earnings: 24.6 },
    { id: 2, date: "Oct 26", weight: 15.7, location: "Ankorondrano", earnings: 31.4 },
    { id: 3, date: "Oct 24", weight: 18.2, location: "Behoririka", earnings: 36.4 },
  ],
  electronics: [
    { id: 1, date: "Oct 26", weight: 4.0, location: "Analakely", earnings: 40.0 },
    { id: 2, date: "Oct 24", weight: 4.2, location: "Ankorondrano", earnings: 42.0 },
  ],
  organics: [
    { id: 1, date: "Oct 24", weight: 10.5, location: "Behoririka", earnings: 15.75 },
    { id: 2, date: "Oct 23", weight: 15.0, location: "Analakely", earnings: 22.5 },
  ],
  metals: [{ id: 1, date: "Oct 25", weight: 8.3, location: "Ankorondrano", earnings: 41.5 }],
  glass: [
    { id: 1, date: "Oct 28", weight: 12.8, location: "Analakely", earnings: 15.36 },
    { id: 2, date: "Oct 24", weight: 12.8, location: "Behoririka", earnings: 15.36 },
  ],
  paper: [{ id: 1, date: "Oct 26", weight: 11.9, location: "Ankorondrano", earnings: 9.52 }],
  manure: [{ id: 1, date: "Oct 25", weight: 20.0, location: "Rural Area", earnings: 0 }],
}

export default function WasteTypePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const wasteType = params.type as string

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

  const collections = wasteCollections[wasteType as keyof typeof wasteCollections] || []
  const totalWeight = collections.reduce((sum, item) => sum + item.weight, 0)
  const totalEarnings = collections.reduce((sum, item) => sum + item.earnings, 0)
  const totalEarningsAr = totalEarnings * 450

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col">
        <DashboardHeader />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/dashboard">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
              <div>
                <h1 className="text-3xl font-bold capitalize">{wasteType}</h1>
                <p className="text-muted-foreground">Collection history and statistics</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Weight</p>
                <p className="text-3xl font-bold">{totalWeight.toFixed(1)} kg</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
                <p className="text-3xl font-bold text-primary">{totalEarnings.toFixed(2)} GLT</p>
                <p className="text-xs text-muted-foreground mt-1">≈ {totalEarningsAr.toLocaleString()} Ar</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-sm text-muted-foreground mb-1">Collections</p>
                <p className="text-3xl font-bold">{collections.length}</p>
              </div>
            </div>

            {/* Collection History */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Collection History</h2>
              <div className="space-y-3">
                {collections.map((collection) => (
                  <div key={collection.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {collection.date}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Weight className="w-4 h-4" />
                          <span className="font-semibold">{collection.weight} kg</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {collection.location}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">+{collection.earnings.toFixed(2)} GLT</p>
                      <p className="text-xs text-muted-foreground">
                        ≈ {(collection.earnings * 450).toLocaleString()} Ar
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
