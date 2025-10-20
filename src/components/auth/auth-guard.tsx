"use client"

import type React from "react"

import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/store/auth-store"
import { authApi } from "@/lib/api"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const { user, isAuthenticated, isLoading, setUser, setLoading } = useAuthStore()

  useEffect(() => {
    // Since we use persisted state and sessions, we can rely on the stored authentication state
    // without making an API call to verify authentication on every page load
    setLoading(false)
  }, [setLoading])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}
