"use client"

import { Link, useNavigate } from "react-router-dom"
import { Bell, Package, Plus, Shield, Settings, LogOut, Home } from "lucide-react"
import { useAuthStore } from "@/store/auth-store"
import { authApi, notificationsApi } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import type { Notification } from "@/lib/types"

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications()
    }
  }, [isAuthenticated])

  const fetchNotifications = async () => {
    try {
      const response = await notificationsApi.getAll()
      setNotifications(response.data.notifications || [])
      setUnreadCount(response.data.notifications?.filter((n: Notification) => !n.read).length || 0)
    } catch (error) {
      console.error("Failed to fetch notifications:", error)
    }
  }

  const handleLogout = async () => {
    try {
      await authApi.logout()
      logout()
      navigate("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const canModerate = user?.role === "MODERATOR" || user?.role === "ADMIN"
  const isAdmin = user?.role === "ADMIN"

  return (
    <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/home" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent hover:from-[#BF092F]/80 hover:to-red-600/80 transition-all">
            <div className="w-8 h-8 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            FOTOL JAY
          </Link>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Button asChild size="sm" className="shadow-sm hover:shadow-md transition-shadow bg-[#BF092F] hover:bg-[#BF092F]/90 text-white">
                  <Link to="/products/add" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">Vendre un produit</span>
                    <span className="sm:hidden">Vendre</span>
                  </Link>
                </Button>


                <div className="flex items-center gap-1">
                  <Button asChild variant="ghost" size="icon" className="hover:bg-[#BF092F]/10 text-[#BF092F] hover:text-[#BF092F]">
                    <Link to="/home">
                      <Home className="h-5 w-5" />
                    </Link>
                  </Button>

                  <Button asChild variant="ghost" size="icon" className="hover:bg-[#BF092F]/10 text-[#BF092F] hover:text-[#BF092F] relative">
                    <Link to="/notifications">
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <Badge
                          variant="destructive"
                          className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 hover:bg-red-600 text-white border-red-500"
                        >
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </Badge>
                      )}
                    </Link>
                  </Button>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="hover:bg-primary/10 flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="hidden sm:inline">{user?.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-white white:bg-gray-800 border shadow-lg">
                    <DropdownMenuItem asChild>
                      <Link to="/products/my" className="flex items-center">
                        <Package className="mr-2 h-4 w-4" />
                        Mes produits
                      </Link>
                    </DropdownMenuItem>

                    {canModerate && (
                      <DropdownMenuItem asChild>
                        <Link to="/moderation" className="flex items-center">
                          <Shield className="mr-2 h-4 w-4" />
                          Modération
                        </Link>
                      </DropdownMenuItem>
                    )}

                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="flex items-center">
                          <Settings className="mr-2 h-4 w-4" />
                          Administration
                        </Link>
                      </DropdownMenuItem>
                    )}

                    <DropdownMenuSeparator />

                    <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Déconnexion
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm"className="bg-[#BF092F] hover:bg-[#BF092F]/90 text-white">
                  <Link to="/login">Connexion</Link>
                </Button>
                <Button asChild size="sm" className="bg-[#BF092F] hover:bg-[#BF092F]/90 text-white">
                  <Link to="/register">Inscription</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
