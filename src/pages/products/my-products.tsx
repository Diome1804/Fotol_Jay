"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { productsApi } from "@/lib/api"
import type { Product } from "@/lib/types"
import { ProductCard } from "@/components/products/product-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Plus, Loader2 } from "lucide-react"
import { AuthGuard } from "@/components/auth/auth-guard"

function MyProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMyProducts = async () => {
      try {
        const response = await productsApi.getMyProducts()
        setProducts(response.data.products || [])
      } catch (error) {
        console.error("Failed to fetch my products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMyProducts()
  }, [])

  const approvedProducts = products.filter((p) => p.status === "APPROVED")
  const pendingProducts = products.filter((p) => p.status === "PENDING")
  const rejectedProducts = products.filter((p) => p.status === "REJECTED")

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Mes produits</h1>
          <p className="text-muted-foreground">Gérez vos annonces</p>
        </div>
        <Button asChild>
          <Link to="/products/add">
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un produit
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="approved" className="space-y-6">
        <TabsList>
          <TabsTrigger value="approved">
            Approuvés <span className="ml-2 text-xs">({approvedProducts.length})</span>
          </TabsTrigger>
          <TabsTrigger value="pending">
            En attente <span className="ml-2 text-xs">({pendingProducts.length})</span>
          </TabsTrigger>
          <TabsTrigger value="rejected">
            Rejetés <span className="ml-2 text-xs">({rejectedProducts.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="approved" className="space-y-4">
          {approvedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 py-16 text-center">
              <div className="p-6 bg-white rounded-full shadow-lg mb-6 inline-block">
                <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun produit approuvé</h3>
              <p className="text-gray-600">Vos produits approuvés apparaîtront ici</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {approvedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 py-16 text-center">
              <div className="p-6 bg-white rounded-full shadow-lg mb-6 inline-block">
                <svg className="h-12 w-12 text-[#BF092F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun produit en attente</h3>
              <p className="text-gray-600">Vos produits en cours de modération apparaîtront ici</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 py-16 text-center">
              <div className="p-6 bg-white rounded-full shadow-lg mb-6 inline-block">
                <svg className="h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun produit rejeté</h3>
              <p className="text-gray-600">Les produits rejetés par la modération apparaîtront ici</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {rejectedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function MyProductsPageWithAuth() {
  return (
    <AuthGuard>
      <MyProductsPage />
    </AuthGuard>
  )
}
