import { RegisterForm } from "@/components/register-form"
import { Recycle } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center justify-center gap-2 mb-8">
  <div className="p-2 bg-primary/10 rounded-xl">
    <img src="/logo.png" alt="EcoChainMada Logo" className="w-16 h-16" />
  </div>
  <span className="text-2xl font-bold mt-2">EcoChainMada</span>
</Link>

        {/* Register Form */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold mb-2">Start Collecting Today</h1>
            <p className="text-muted-foreground">Create your account and begin earning from waste collection</p>
          </div>

          <RegisterForm />

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </div>

        {/* Back to home */}
        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
