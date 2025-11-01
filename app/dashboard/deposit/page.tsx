"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { useWeb3 } from "@/lib/web3-context"
import { useAuth } from "@/lib/auth-context"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Upload, Camera, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

export default function CreateDepositPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { account, isConnected, createDeposit, isLoading } = useWeb3()
  const [wasteType, setWasteType] = useState("")
  const [estimatedWeight, setEstimatedWeight] = useState("")
  const [location, setLocation] = useState(user?.location || "")
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [depositId, setDepositId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isConnected || !account) {
      toast.error("Please connect your wallet first")
      return
    }

    if (!wasteType || !estimatedWeight || !location || !photoFile) {
      toast.error("Please fill all fields and upload a photo")
      return
    }

    try {
      const id = await createDeposit(wasteType, Number.parseFloat(estimatedWeight), location, photoFile)
      setDepositId(id)
      toast.success("Deposit created successfully! Waiting for validation.")
    } catch (error) {
      console.error("[v0] Failed to create deposit:", error)
      toast.error("Failed to create deposit. Please try again.")
    }
  }

  if (depositId) {
    return (
      <div className="min-h-screen bg-background flex">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col">
          <DashboardHeader />
          <main className="flex-1 p-6 lg:p-8 flex items-center justify-center">
            <Card className="max-w-md w-full">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Deposit Created Successfully!</CardTitle>
                <CardDescription>Your waste collection has been recorded on the blockchain</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Deposit ID:</span>
                    <span className="font-mono">{depositId}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Waste Type:</span>
                    <span className="font-medium">{wasteType}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Weight:</span>
                    <span className="font-medium">{estimatedWeight} kg</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="text-yellow-600 font-medium">Pending Validation</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  A collector will validate your deposit soon. You'll receive GLT tokens once validated.
                </p>
                <div className="flex gap-2">
                  <Button onClick={() => router.push("/dashboard")} variant="outline" className="flex-1">
                    Back to Dashboard
                  </Button>
                  <Button
                    onClick={() => {
                      setDepositId(null)
                      setWasteType("")
                      setEstimatedWeight("")
                      setPhotoFile(null)
                      setPhotoPreview(null)
                    }}
                    className="flex-1"
                  >
                    Create Another
                  </Button>
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Create New Deposit</CardTitle>
                <CardDescription>
                  Upload a photo of your waste collection and provide details. Your deposit will be recorded on the
                  Hedera blockchain.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Photo Upload */}
                  <div className="space-y-2">
                    <Label>Waste Photo *</Label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
                    >
                      {photoPreview ? (
                        <div className="space-y-4">
                          <img
                            src={photoPreview || "/placeholder.svg"}
                            alt="Waste preview"
                            className="max-h-64 mx-auto rounded-lg"
                          />
                          <Button type="button" variant="outline" size="sm">
                            Change Photo
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Camera className="w-12 h-12 mx-auto text-muted-foreground" />
                          <div className="text-sm text-muted-foreground">
                            Click to upload or drag and drop
                            <br />
                            PNG, JPG up to 10MB
                          </div>
                        </div>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </div>

                  {/* Waste Type */}
                  <div className="space-y-2">
                    <Label htmlFor="wasteType">Waste Type *</Label>
                    <Select value={wasteType} onValueChange={setWasteType}>
                      <SelectTrigger id="wasteType">
                        <SelectValue placeholder="Select waste type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Plastics">Plastics (2.0 GLT/kg)</SelectItem>
                        <SelectItem value="Electronics">Electronics (10.0 GLT/kg)</SelectItem>
                        <SelectItem value="Organics">Organics (1.5 GLT/kg)</SelectItem>
                        <SelectItem value="Metals">Metals (5.0 GLT/kg)</SelectItem>
                        <SelectItem value="Glass">Glass (1.2 GLT/kg)</SelectItem>
                        <SelectItem value="Paper">Paper (0.8 GLT/kg)</SelectItem>
                        <SelectItem value="Manure">Manure (0.5 GLT/kg)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Estimated Weight */}
                  <div className="space-y-2">
                    <Label htmlFor="weight">Estimated Weight (kg) *</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      min="0.1"
                      placeholder="e.g., 5.5"
                      value={estimatedWeight}
                      onChange={(e) => setEstimatedWeight(e.target.value)}
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-2">
                    <Label htmlFor="location">Collection Location *</Label>
                    <Input
                      id="location"
                      placeholder="e.g., Antananarivo, Analakely"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>

                  {/* Wallet Connection Warning */}
                  {!isConnected && (
                    <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        Please connect your Hedera wallet to create a deposit.
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.push("/dashboard")}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isLoading || !isConnected} className="flex-1">
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Creating...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Create Deposit
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
