"use client"

import { Bold as Bottle, Smartphone, Leaf, Box, Wine, FileText, Droplet } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface WasteCardProps {
  type: string
  icon: keyof typeof iconMap
  weight: number
  earnings: number
  color: keyof typeof colorMap
}

const iconMap = {
  bottle: Bottle,
  smartphone: Smartphone,
  leaf: Leaf,
  box: Box,
  wine: Wine,
  file: FileText,
  droplet: Droplet,
} as const

const colorMap = {
  emerald: "text-emerald-500 bg-emerald-500/10",
  blue: "text-blue-500 bg-blue-500/10",
  orange: "text-orange-500 bg-orange-500/10",
  slate: "text-slate-500 bg-slate-500/10",
  cyan: "text-cyan-500 bg-cyan-500/10",
  lime: "text-lime-500 bg-lime-500/10",
  purple: "text-purple-500 bg-purple-500/10",
} as const

export function WasteCard({ type, icon, weight, earnings, color }: WasteCardProps) {
  // Safety check: raha diso icon na color, default
  const Icon = iconMap[icon] || Bottle
  const colorClass = colorMap[color] || "text-slate-500 bg-slate-500/10"

  const earningsAr = earnings * 450

  return (
    <Link
      href={`/dashboard/waste/${type.toLowerCase()}`}
      className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer block"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-lg", colorClass)}>
          <Icon className="w-6 h-6" />
        </div>
        {/* Simple chart placeholder */}
        <div className="w-20 h-12 opacity-50">
          <svg
            viewBox="0 0 80 48"
            className={cn("w-full h-full", colorClass.split(" ")[0])}
          >
            <path
              d="M 0 40 Q 20 30, 40 35 T 80 25"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-1">{type}</p>
      <p className="text-2xl font-bold mb-2">{weight} kg</p>
      {earnings > 0 && (
        <div>
          <p className="text-sm font-semibold text-primary">+{earnings.toFixed(2)} GLT</p>
          <p className="text-xs text-muted-foreground">≈ {earningsAr.toLocaleString()} Ar</p>
        </div>
      )}
    </Link>
  )
}
