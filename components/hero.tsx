"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Recycle, Users, TrendingUp, Globe } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

const slides = [
  {
    title: "Turning Waste Into",
    highlight: "Value",
    subtitle:
      "Blockchain-powered waste collection in Madagascar. Empowering communities, rewarding collectors, and building a circular economy—one bag at a time.",
    icon: Recycle,
    image: "/waste-collection-in-madagascar-with-mobile-app-and.jpg",
  },
  {
    title: "Empowering",
    highlight: "Communities",
    subtitle:
      "Join thousands of collectors earning income while making Madagascar cleaner. Every bag collected creates value for you and your community.",
    icon: Users,
    image: "/community-waste-collection-madagascar.jpg",
  },
  {
    title: "Track Your",
    highlight: "Impact",
    subtitle:
      "Blockchain technology ensures every collection is verified and rewarded. Watch your earnings grow as you contribute to a sustainable future.",
    icon: TrendingUp,
    image: "/blockchain-tracking-waste-recycling.jpg",
  },
  {
    title: "Building a",
    highlight: "Circular Economy",
    subtitle:
      "Transform waste into resources. Connect collectors, recyclers, and communities in a transparent ecosystem powered by innovation.",
    icon: Globe,
    image: "/circular-economy-recycling-network.jpg",
  },
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
        setIsAnimating(false)
      }, 300)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    if (index !== currentSlide) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentSlide(index)
        setIsAnimating(false)
      }, 300)
    }
  }

  const CurrentIcon = slides[currentSlide].icon

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div
            key={`icon-${currentSlide}`}
            className="mb-8 p-4 bg-primary/10 rounded-2xl animate-in fade-in zoom-in duration-700"
            style={{
              animation: "iconBounce 0.7s ease-out, iconRotate 0.7s ease-out",
            }}
          >
            <CurrentIcon className="w-12 h-12 text-primary" />
          </div>

          <h1
            key={`title-${currentSlide}`}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance animate-in slide-in-from-left duration-700"
          >
            {slides[currentSlide].title}{" "}
            <span
              className="text-primary inline-block animate-in slide-in-from-right duration-700"
              style={{ animationDelay: "0.2s" }}
            >
              {slides[currentSlide].highlight}
            </span>
          </h1>

          <p
            key={`subtitle-${currentSlide}`}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl text-balance animate-in fade-in slide-in-from-bottom duration-700"
            style={{ animationDelay: "0.3s" }}
          >
            {slides[currentSlide].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button
              size="lg"
              className="text-base animate-in fade-in slide-in-from-bottom duration-500 hover:scale-105 transition-transform"
              style={{ animationDelay: "0.4s" }}
              asChild
            >
              <Link href="/register">
                Start Collecting
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base bg-transparent animate-in fade-in slide-in-from-bottom duration-500 hover:scale-105 transition-transform"
              style={{ animationDelay: "0.5s" }}
              asChild
            >
              <Link href="/login">Join the Movement</Link>
            </Button>
          </div>

          <div className="flex gap-2 mb-12 animate-in fade-in duration-500" style={{ animationDelay: "0.6s" }}>
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                  index === currentSlide ? "w-8 bg-primary animate-pulse" : "w-2 bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div
            className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-border relative animate-in fade-in zoom-in duration-700"
            style={{ animationDelay: "0.7s" }}
          >
            {slides.map((slide, index) => (
              <img
                key={index}
                src={slide.image || "/placeholder.svg"}
                alt={`${slide.title} ${slide.highlight}`}
                className={`w-full h-auto transition-all duration-700 ${
                  index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-95 absolute inset-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes iconBounce {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.1) translateY(-10px); }
        }
        @keyframes iconRotate {
          0% { transform: rotate(0deg); opacity: 0; }
          100% { transform: rotate(360deg); opacity: 1; }
        }
      `}</style>
    </section>
  )
}
