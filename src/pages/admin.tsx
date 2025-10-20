"use client"

import { useState, useEffect } from "react"
import { adminApi } from "@/lib/api"
import type { User } from "@/lib/types"
import { UserRoleCard } from "@/components/admin/user-role-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Users, Package, Shield, Loader2 } from "lucide-react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { RoleGuard } from "@/components/auth/role-guard"

function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await adminApi.getUsers()
        setUsers(response.data.users || [])
      } catch (error) {
        console.error("Failed to fetch users:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const handleRoleUpdate = async (userId: string, newRole: string) => {
    try {
      await adminApi.updateUserRole(userId, newRole)
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole as any } : u)))
    } catch (error) {
      console.error("Failed to update user role:", error)
      alert("Échec de la mise à jour du rôle")
    }
  }

  const stats = {
    totalUsers: users.length,
    standardUsers: users.filter((u) => u.role === "STANDARD").length,
    vipUsers: users.filter((u) => u.role === "VIP").length,
    moderators: users.filter((u) => u.role === "MODERATOR").length,
    admins: users.filter((u) => u.role === "ADMIN").length,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-3xl mb-6 shadow-xl">
            <Settings className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent mb-2">
            Panel d'Administration
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Gérez les utilisateurs, les rôles et surveillez l'activité de la plateforme
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border-0 p-8 mb-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-[#BF092F]/10 rounded-full">
              <Users className="h-8 w-8 text-[#BF092F]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Statistiques des utilisateurs</h2>
              <p className="text-gray-600">Aperçu de la communauté FOTOL JAY</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-bold text-blue-900">Total Utilisateurs</CardTitle>
                <div className="p-3 bg-blue-500 rounded-full">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{stats.totalUsers}</div>
                <p className="text-blue-700 text-sm mt-1">Membres actifs</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-bold text-gray-900">Standard</CardTitle>
                <div className="p-3 bg-gray-500 rounded-full">
                  <Package className="h-6 w-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-600">{stats.standardUsers}</div>
                <p className="text-gray-700 text-sm mt-1">Utilisateurs de base</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-bold text-yellow-900">VIP</CardTitle>
                <div className="p-3 bg-yellow-500 rounded-full">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">{stats.vipUsers}</div>
                <p className="text-yellow-700 text-sm mt-1">Membres premium</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-bold text-purple-900">Équipe</CardTitle>
                <div className="p-3 bg-purple-500 rounded-full">
                  <Shield className="h-6 w-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">{stats.moderators + stats.admins}</div>
                <p className="text-purple-700 text-sm mt-1">Modérateurs & Admins</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border-0 p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-[#BF092F]/10 rounded-full">
              <Settings className="h-8 w-8 text-[#BF092F]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h2>
              <p className="text-gray-600">Modifiez les rôles et permissions des membres</p>
            </div>
          </div>

          <div className="space-y-4">
            {users.map((user) => (
              <UserRoleCard key={user.id} user={user} onRoleUpdate={handleRoleUpdate} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminPageWithAuth() {
  return (
    <AuthGuard>
      <RoleGuard allowedRoles={["ADMIN"]}>
        <AdminPage />
      </RoleGuard>
    </AuthGuard>
  )
}
