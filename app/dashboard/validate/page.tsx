"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useWeb3 } from "@/lib/web3-context"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Loader2, CheckCircle2, Package, MapPin, Calendar } from "lucide-react"
import { toast } from "sonner"

export default function ValidateDepositPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { deposits, validateDeposit, isLoading, isConnected } = useWeb3()
  const [selectedDeposit, setSelectedDeposit] = useState<string | null>(null)
  const [actualWeight, setActualWeight] = useState("")
  const [validating, setValidating] = useState(false)

  const pendingDeposits = deposits.filter((d) => d.status === "pending")
  const deposit = deposits.find((d) => d.id === selectedDeposit)

  const handleValidate = async () => {
    if (!selectedDeposit || !actualWeight) {
      toast.error("Please enter the actual weight")
      return
    }

    if (!isConnected) {
      toast.error("Please connect your wallet first")
      return
    }

    setValidating(true)
    try {
      await validateDeposit(selectedDeposit, Number.parseFloat(actualWeight))
      toast.success("Deposit validated successfully! GLT tokens minted.")
      setSelectedDeposit(null)
      setActualWeight("")
    } catch (error) {
      console.error("[v0] Failed to validate deposit:", error)
      toast.error("Failed to validate deposit. Please try again.")
    } finally {
      setValidating(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Validate Deposits</h2>
              <p className="text-muted-foreground">
                Review and validate waste collections. Collectors will receive GLT tokens after validation.
              </p>
            </div>

            {!isConnected && (
              <Card className="border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-950">
                <CardContent className="pt-6">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    Please connect your Hedera wallet to validate deposits.
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pending Deposits List */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Deposits ({pendingDeposits.length})</CardTitle>
                  <CardDescription>Select a deposit to validate</CardDescription>
                </CardHeader>
                <CardContent>
                  {pendingDeposits.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>No pending deposits</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingDeposits.map((dep) => (
                        <button
                          key={dep.id}
                          onClick={() => setSelectedDeposit(dep.id)}
                          className={`w-full text-left p-4 rounded-lg border transition-colors ${
                            selectedDeposit === dep.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold">{dep.wasteType}</p>
                              <p className="text-sm text-muted-foreground">Est. {dep.estimatedWeight} kg</p>
                            </div>
                            <Badge variant="secondary">Pending</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {dep.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(dep.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Validation Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Validation Details</CardTitle>
                  <CardDescription>
                    {deposit ? "Review and validate the selected deposit" : "Select a deposit to validate"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!deposit ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Select a deposit from the list</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Deposit Info */}
                      <div className="space-y-4">
                        <div className="bg-muted p-4 rounded-lg space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Deposit ID:</span>
                            <span className="font-mono text-xs">{deposit.id}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Depositor:</span>
                            <span className="font-mono text-xs">{deposit.depositorAccountId}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Waste Type:</span>
                            <span className="font-medium">{deposit.wasteType}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Estimated Weight:</span>
                            <span className="font-medium">{deposit.estimatedWeight} kg</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Location:</span>
                            <span className="font-medium">{deposit.location}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">IPFS Hash:</span>
                            <span className="font-mono text-xs break-all">{deposit.photoIPFSHash.slice(0, 20)}...</span>
                          </div>
                        </div>

                        {/* Photo Preview */}
                        <div>
                          <Label className="mb-2 block">Waste Photo</Label>
                          <div className="border rounded-lg p-2 bg-muted/50">
                            <img
                              src={`/ceholder-svg-height-300-width-400-text-ipfs-.jpg?height=300&width=400&text=IPFS:${deposit.photoIPFSHash.slice(0, 8)}`}
                              alt="Waste collection"
                              className="w-full rounded"
                            />
                          </div>
                        </div>

                        {/* Actual Weight Input */}
                        <div className="space-y-2">
                          <Label htmlFor="actualWeight">Actual Weight (kg) *</Label>
                          <Input
                            id="actualWeight"
                            type="number"
                            step="0.1"
                            min="0.1"
                            placeholder="Enter actual weight after verification"
                            value={actualWeight}
                            onChange={(e) => setActualWeight(e.target.value)}
                          />
                          {actualWeight && (
                            <p className="text-sm text-muted-foreground">
                              Reward:{" "}
                              {(
                                Number.parseFloat(actualWeight) *
                                (deposit.wasteType === "Electronics"
                                  ? 10
                                  : deposit.wasteType === "Metals"
                                    ? 5
                                    : deposit.wasteType === "Plastics"
                                      ? 2
                                      : deposit.wasteType === "Organics"
                                        ? 1.5
                                        : deposit.wasteType === "Glass"
                                          ? 1.2
                                          : deposit.wasteType === "Paper"
                                            ? 0.8
                                            : 0.5)
                              ).toFixed(2)}{" "}
                              GLT
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSelectedDeposit(null)
                            setActualWeight("")
                          }}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleValidate}
                          disabled={!actualWeight || validating || !isConnected}
                          className="flex-1"
                        >
                          {validating ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin mr-2" />
                              Validating...
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Validate & Mint GLT
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
