"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Loader2, AlertCircle, Info } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "Missing credentials",
        description: "Please enter both your email and password.",
      })
      return
    }

    setIsLoading(true)
    
    // Simulate a network delay for the login process
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Welcome back!",
        description: "Successfully signed in to your patient portal.",
      })
      router.push("/")
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-[400px] space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">HealthBot AI</h1>
          <p className="text-muted-foreground">Secure Patient Portal Access</p>
        </div>

        <Card className="border-primary/10 shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="text-xl">Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to manage your health journey.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 flex gap-2 items-center mb-2">
                <Info className="h-4 w-4 text-primary shrink-0" />
                <p className="text-[11px] text-primary/80 leading-tight">
                  For this demo, you can use <strong>any</strong> email and password to log in.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="jane.doe@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-primary/10 focus-visible:ring-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" className="p-0 h-auto text-xs text-primary font-medium" type="button">
                    Forgot password?
                  </Button>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-primary/10 focus-visible:ring-primary"
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button 
                type="submit" 
                className="w-full h-11 text-base shadow-md transition-all hover:translate-y-[-1px]" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
              <div className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Button variant="link" className="p-0 h-auto font-semibold text-primary" type="button">
                  Create Account
                </Button>
              </div>
            </CardFooter>
          </form>
        </Card>

        <div className="p-4 rounded-xl bg-muted/30 border border-border flex gap-3 items-start">
          <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-[10px] leading-relaxed text-muted-foreground">
            This is a secure connection. Your health data is protected by end-to-end encryption 
            and is compliant with HIPAA privacy standards.
          </p>
        </div>
      </div>
    </div>
  )
}
