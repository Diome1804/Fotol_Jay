"use client"

import { useState, useEffect } from "react"
import { moderationApi } from "@/lib/api"
import type { Product } from "@/lib/types"
import { ModerationCard } from "@/components/moderation/moderation-card"
import { Shield, Loader2 } from "lucide-react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { RoleGuard } from "@/components/auth/role-guard"

function ModerationPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const fetchPendingProducts = async () => {
    try {
      const response = await moderationApi.getPending()
      setProducts(response.data.products || [])
    } catch (error) {
      console.error("Failed to fetch pending products:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPendingProducts()
  }, [])

  const handleApprove = async (id: string, comment?: string) => {
    try {
      await moderationApi.approve(id, comment)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (error) {
      console.error("Failed to approve product:", error)
      alert("Échec de l'approbation")
    }
  }

  const handleReject = async (id: string, comment?: string) => {
    try {
      await moderationApi.reject(id, comment)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (error) {
      console.error("Failed to reject product:", error)
      alert("Échec du rejet")
    }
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
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-3xl mb-6 shadow-xl">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent mb-2">
            Centre de Modération
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Examinez et validez les annonces soumises par les vendeurs pour maintenir la qualité de la plateforme
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border-0 p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#BF092F]/10 rounded-full">
                <Shield className="h-8 w-8 text-[#BF092F]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Produits en attente</h2>
                <p className="text-gray-600">Annonces nécessitant votre validation</p>
              </div>
            </div>
            <div className="bg-[#BF092F]/10 px-4 py-2 rounded-full">
              <span className="text-[#BF092F] font-bold text-lg">{products.length}</span>
              <span className="text-[#BF092F] ml-2">en attente</span>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 py-20 text-center">
              <div className="p-6 bg-white rounded-full shadow-lg mb-6 inline-block">
                <Shield className="h-16 w-16 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">File d'attente vide</h3>
              <p className="text-lg text-gray-600 mb-2">Aucun produit en attente de modération</p>
              <p className="text-gray-500">Tous les produits ont été examinés et traités</p>
            </div>
          ) : (
            <div className="space-y-6">
              {products.map((product) => (
                <ModerationCard key={product.id} product={product} onApprove={handleApprove} onReject={handleReject} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ModerationPageWithAuth() {
  return (
    <AuthGuard>
      <RoleGuard allowedRoles={["MODERATOR", "ADMIN"]}>
        <ModerationPage />
      </RoleGuard>
    </AuthGuard>
  )
}
