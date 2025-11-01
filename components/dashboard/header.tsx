"use client"

import { Bell, Moon, Sun, User } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useWeb3 } from "@/lib/web3-context"
import { useTheme } from "@/lib/theme-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function DashboardHeader() {
  const { user, logout, notifications, markNotificationRead } = useAuth()
  const { gltBalance, isConnected } = useWeb3()
  const { theme, toggleTheme } = useTheme()

  const displayBalance = isConnected ? gltBalance : user?.balance || 0
  const balanceAr = displayBalance * 450
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center justify-between px-6 lg:px-8 h-16">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div className="flex items-center gap-4">
          <WalletConnectButton />

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full relative">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full text-xs font-bold flex items-center justify-center text-primary-foreground">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between">
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {unreadCount} new
                  </Badge>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-sm text-muted-foreground">No notifications</div>
                ) : (
                  notifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      className={cn(
                        "flex flex-col items-start gap-1 p-3 cursor-pointer",
                        !notification.read && "bg-muted/50",
                      )}
                      onClick={() => markNotificationRead(notification.id)}
                    >
                      <div className="flex items-start justify-between w-full gap-2">
                        <p className="font-semibold text-sm">{notification.title}</p>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{notification.date}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{notification.message}</p>
                      {!notification.read && (
                        <Badge variant="secondary" className="mt-1 text-xs">
                          New
                        </Badge>
                      )}
                    </DropdownMenuItem>
                  ))
                )}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 h-auto py-2">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{user?.name.charAt(0)}</span>
                </div>
                <div className="hidden md:block text-right">
                  <div className="text-sm font-bold flex items-center gap-1">
                    {displayBalance.toFixed(2)} GLT
                    {isConnected && <span className="w-2 h-2 bg-green-500 rounded-full" title="Blockchain connected" />}
                  </div>
                  <div className="text-xs text-muted-foreground">{balanceAr.toLocaleString()} Ar</div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div>
                  <p className="font-semibold">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/profile" className="cursor-pointer">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
