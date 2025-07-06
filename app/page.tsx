"use client"

import { useState, useEffect } from "react"

// Import all screens
import AuthScreen from "./components/auth/auth-screen"
import ClientDashboard from "./components/client/client-dashboard"
import ProviderDashboard from "./components/provider/provider-dashboard"
import BnBOwnerDashboard from "./components/bnb/bnb-owner-dashboard"

// Types
interface User {
  id: string
  email: string
  fullName: string
  phone: string
  role: "client" | "provider" | "bnb_owner"
  isVerified: boolean
  profileImage?: string
  location?: string
  bio?: string
  interests?: string[]
}

export default function HookUpApp() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkSession = async () => {
      try {
        const token = localStorage.getItem("hookup_token")
        if (token) {
          const response = await fetch("/api/auth/profile", {
            headers: { Authorization: `Bearer ${token}` },
          })
          if (response.ok) {
            const userData = await response.json()
            setUser(userData)
          } else {
            // Token is invalid, remove it
            localStorage.removeItem("hookup_token")
          }
        }
      } catch (error) {
        console.error("Session check failed:", error)
        localStorage.removeItem("hookup_token")
      } finally {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [])

  const handleLogin = (userData: User) => {
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem("hookup_token")
    setUser(null)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading HookUp System...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthScreen onLogin={handleLogin} />
  }

  // Render appropriate dashboard based on user role
  const renderDashboard = () => {
    switch (user.role) {
      case "client":
        return <ClientDashboard user={user} onLogout={handleLogout} />
      case "provider":
        return <ProviderDashboard user={user} onLogout={handleLogout} />
      case "bnb_owner":
        return <BnBOwnerDashboard user={user} onLogout={handleLogout} />
      default:
        return <div>Invalid user role</div>
    }
  }

  return <div className="min-h-screen bg-gray-50">{renderDashboard()}</div>
}
