import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/lib/auth-context"
import { ThemeProvider } from "@/lib/theme-provider"
import { Web3Provider } from "@/lib/web3-context"
import { MobileMoneyProvider } from "@/lib/mobile-money-context"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EcoChainMada - Turning Waste Into Value",
  description:
    "Blockchain-powered waste-to-value innovation in Madagascar. Empowering collectors, rewarding communities, and building a circular economy.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ThemeProvider>
          <Web3Provider>
            <MobileMoneyProvider>
              <AuthProvider>{children}</AuthProvider>
            </MobileMoneyProvider>
          </Web3Provider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
