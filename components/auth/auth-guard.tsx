"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

type AuthGuardProps = {
  children: React.ReactNode
  requiredType?: "university" | "graduate" | "employer"
}

export function AuthGuard({ children, requiredType }: AuthGuardProps) {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    const userType = localStorage.getItem("userType")

    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (requiredType && userType !== requiredType) {
      router.push(`/${userType}`)
      return
    }

    setIsChecking(false)
  }, [router, requiredType])

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
