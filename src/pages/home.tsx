import { useState, useEffect, useCallback } from "react"
import { Link } from "react-router-dom"
import { productsApi } from "@/lib/api"
import type { Product } from "@/lib/types"
import { ProductCard } from "@/components/products/product-card"
import { ProductFilters } from "@/components/products/product-filters"
import { Pagination } from "@/components/ui/pagination"
import { Button } from "@/components/ui/button"
import { Loader2, Plus } from "lucide-react"
import { useAuthStore } from "@/store/auth-store"

export default function HomePage() {
  const { isAuthenticated } = useAuthStore()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)
  const [category, setCategory] = useState("ALL")
  const [search, setSearch] = useState("")

  const fetchProducts = useCallback(async (pageNum: number = 1) => {
    setLoading(true)

    try {
      const params: any = { page: pageNum, limit: 10 }
      if (category && category !== "ALL") params.category = category
      if (search) params.search = search

      const response = await productsApi.getAll(params)
      const { products: newProducts, total, totalPages } = response.data

      setProducts(newProducts || [])
      setTotalProducts(total || 0)
      setTotalPages(totalPages || 1)
      setCurrentPage(pageNum)
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }, [category, search])

  useEffect(() => {
    fetchProducts(1)
  }, [fetchProducts])

  const handlePageChange = useCallback((page: number) => {
    fetchProducts(page)
  }, [fetchProducts])

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#BF092F]/10 via-red-50 to-pink-100 p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent">
            FOTOL JAY
          </h1>
          <p className="mt-4 text-xl text-gray-700 max-w-2xl font-medium">
            Découvrez les produits de seconde main vérifiés par photo pour une authenticité garantie
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-6 bg-white/60 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50">
              <div className="p-4 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Photos authentifiées</h3>
              <p className="text-sm text-gray-600">Chaque produit est photographié par son propriétaire</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-white/60 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50">
              <div className="p-4 bg-[#BF092F]/10 rounded-full mb-4">
                <svg className="w-8 h-8 text-[#BF092F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Produits vérifiés</h3>
              <p className="text-sm text-gray-600">Modération stricte pour garantir la qualité</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-white/60 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50">
              <div className="p-4 bg-blue-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Confiance garantie</h3>
              <p className="text-sm text-gray-600">Transactions sécurisées entre acheteurs et vendeurs</p>
            </div>
          </div>

          {!isAuthenticated && (
            <div className="mt-8 text-center">
              <Button asChild size="lg" className="px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 bg-[#BF092F] hover:bg-[#BF092F]/90 text-white font-bold text-lg transform hover:scale-105 animate-pulse">
                <Link to="/login" className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-full">
                    <Plus className="h-6 w-6" />
                  </div>
                  Devenir vendeur
                </Link>
              </Button>
              <p className="text-sm text-gray-600 mt-4 font-medium">Commencez à vendre vos produits dès maintenant !</p>
            </div>
          )}
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#BF092F]/20 to-red-200/30 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
      </div>

      {/* Filters */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-[#BF092F]/10 rounded-full">
            <svg className="h-8 w-8 text-[#BF092F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Filtrer les produits</h2>
            <p className="text-gray-600">Trouvez exactement ce que vous cherchez</p>
          </div>
        </div>
        <ProductFilters category={category} setCategory={setCategory} search={search} setSearch={setSearch} />
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Chargement des produits...</p>
          </div>
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Aucun produit trouvé</h3>
          <p className="text-muted-foreground max-w-md">
            Essayez de modifier vos filtres ou revenez plus tard pour découvrir de nouveaux produits.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center gap-4 pt-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
            <div className="text-sm text-muted-foreground">
              Page {currentPage} sur {totalPages} ({totalProducts} produits au total)
            </div>
          </div>
        </>
      )}
    </div>
  )
}
