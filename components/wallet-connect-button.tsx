"use client"

import { Button } from "@/components/ui/button"
import { useWeb3 } from "@/lib/web3-context"
import { Wallet, Loader2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function WalletConnectButton() {
  const { account, isConnected, connectWallet, disconnectWallet, gltBalance, isLoading } = useWeb3()

  if (isLoading) {
    return (
      <Button variant="outline" disabled>
        <Loader2 className="w-4 h-4 animate-spin mr-2" />
        Connecting...
      </Button>
    )
  }

  if (!isConnected || !account) {
    return (
      <Button onClick={connectWallet} className="gap-2">
        <Wallet className="w-4 h-4" />
        Connect Wallet
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Wallet className="w-4 h-4" />
          <span className="hidden sm:inline">
            {account.accountId.slice(0, 8)}...{account.accountId.slice(-6)}
          </span>
          <span className="sm:hidden">{account.accountId.slice(0, 6)}...</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Hedera Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="px-2 py-2 space-y-2">
          <div className="text-sm">
            <div className="text-muted-foreground">Account ID</div>
            <div className="font-mono text-xs break-all">{account.accountId}</div>
          </div>
          <div className="text-sm">
            <div className="text-muted-foreground">GLT Balance</div>
            <div className="font-semibold text-primary">{gltBalance.toFixed(2)} GLT</div>
          </div>
          <div className="text-sm">
            <div className="text-muted-foreground">Public Key</div>
            <div className="font-mono text-xs break-all">{account.publicKey.slice(0, 20)}...</div>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={disconnectWallet} className="text-destructive cursor-pointer">
          Disconnect Wallet
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
