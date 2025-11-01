"use client"

import type React from "react"

import { useState } from "react"
import { Loader2, Upload } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"

interface DepositDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const wasteTypes = ["Plastics", "Electronics", "Organics", "Metals", "Glass", "Paper", "Manure"]

export function DepositDialog({ open, onOpenChange }: DepositDialogProps) {
  const { user, addDeposit } = useAuth()
  const [loading, setLoading] = useState(false)
  const [wasteType, setWasteType] = useState("")
  const [weight, setWeight] = useState("")
  const [location, setLocation] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    await addDeposit(wasteType, Number.parseFloat(weight), location)

    setWasteType("")
    setWeight("")
    setLocation("")
    setLoading(false)
    onOpenChange(false)

    alert("Waste deposit recorded successfully! Your earnings will be credited soon.")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Waste Deposit</DialogTitle>
          <DialogDescription>Record your waste collection to earn GLT tokens</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="waste-type">Waste Type</Label>
            <Select value={wasteType} onValueChange={setWasteType} required>
              <SelectTrigger id="waste-type">
                <SelectValue placeholder="Select waste type" />
              </SelectTrigger>
              <SelectContent>
                {wasteTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              step="0.1"
              placeholder="0.0"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Collection Location</Label>
            <Input
              id="location"
              placeholder="e.g., Antananarivo, Analakely"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 gap-2">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Recording...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Submit
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
