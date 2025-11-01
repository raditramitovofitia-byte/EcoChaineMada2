"use client"

import { useEffect, useState } from "react"

const metrics = [
  { value: 125000, suffix: "kg", label: "Waste Recycled" },
  { value: 450, suffix: "+", label: "Active Collectors" },
  { value: 28, suffix: "", label: "Communities Impacted" },
  { value: 15000, suffix: "$", label: "Earnings Distributed", prefix: "$" },
]

function AnimatedCounter({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
}: { end: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function ImpactMetrics() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Our Impact So Far</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto text-balance">
            Real numbers, real change. See how EcoChainMada is transforming Madagascar.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <AnimatedCounter end={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
              </div>
              <div className="text-sm md:text-base opacity-90">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
