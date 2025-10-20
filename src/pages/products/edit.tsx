"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { productsApi } from "@/lib/api"
import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Loader2 } from "lucide-react"

const CATEGORIES = [
  { value: "ELECTRONICS", label: "Électronique" },
  { value: "FURNITURE", label: "Meubles" },
  { value: "CLOTHING", label: "Vêtements" },
  { value: "BOOKS", label: "Livres" },
  { value: "SPORTS", label: "Sports" },
  { value: "OTHER", label: "Autre" },
]

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return
      try {
        const response = await productsApi.getById(id)
        const prod = response.data.product
        if (prod) {
          setProduct(prod)
          setFormData({
            title: prod.title,
            description: prod.description,
            category: prod.category,
            price: prod.price.toString(),
          })
        }
      } catch (error) {
        console.error("Failed to fetch product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!product) return

    setError("")
    setSaving(true)

    try {
      const response = await productsApi.update(product.id, {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        price: Number.parseFloat(formData.price),
      })

      if (response.data.product) {
        navigate(`/products/${product.id}`)
      } else {
        setError("Échec de la mise à jour")
      }
    } catch (err: any) {
      setError(err.response?.data?.error || "Une erreur est survenue")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-lg text-muted-foreground">Produit non trouvé</p>
        <Button asChild className="mt-4">
          <Link to="/home">Retour à l'accueil</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        <Button variant="ghost" asChild className="mb-6 hover:bg-white/50">
          <Link to={`/products/${product.id}`}>
            <ArrowLeft className="mr-2 h-5 w-5" />
            Retour au produit
          </Link>
        </Button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-3xl mb-6 shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent mb-2">
            Modifier l'annonce
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Mettez à jour les informations de votre produit pour attirer plus d'acheteurs
          </p>
        </div>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[#BF092F] rounded-full">
                  <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <Label className="text-lg font-semibold text-gray-900">Photos du produit</Label>
                  <p className="text-sm text-gray-600">Modifiez les photos de votre annonce</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {product.images && product.images.length > 0 ? (
                  product.images.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Photo ${index + 1}`}
                        className="h-48 w-full rounded-xl border-2 border-gray-200 object-cover shadow-md"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                        <div className="text-center text-white">
                          <svg className="h-8 w-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p className="text-sm font-medium">Photo {index + 1}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full">
                    <div className="flex h-48 w-full items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100">
                      <div className="text-center">
                        <svg className="h-12 w-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-gray-500">Aucune photo</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <svg className="h-5 w-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-blue-900">Modification des photos</p>
                    <p className="text-sm text-blue-700 mt-1">
                      Pour modifier les photos, supprimez cette annonce et créez-en une nouvelle avec de meilleures photos.
                      Cette fonctionnalité sera bientôt disponible.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="title" className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                  Titre de l'annonce
                </Label>
                <Input
                  id="title"
                  placeholder="Modifiez le titre de votre annonce"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="h-12 text-base border-2 focus:border-[#BF092F] transition-colors"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="category" className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                  Catégorie
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="h-12 text-base border-2 focus:border-[#BF092F] transition-colors">
                    <SelectValue placeholder="Choisissez une catégorie" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border shadow-xl">
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value} className="hover:bg-[#BF092F]/10 cursor-pointer py-3">
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="price" className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                Prix (FCFA)
              </Label>
              <Input
                id="price"
                type="number"
                step="0"
                min="0"
                placeholder="Ex: 150000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="h-12 text-base border-2 focus:border-[#BF092F] transition-colors"
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                Description détaillée
              </Label>
              <Textarea
                id="description"
                placeholder="Modifiez la description de votre produit..."
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="text-base border-2 focus:border-[#BF092F] transition-colors resize-none"
                required
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
                <svg className="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            )}

            <Button type="submit" className="w-full bg-[#BF092F] hover:bg-[#BF092F]/90 text-white shadow-lg hover:shadow-xl transition-all text-lg py-6 font-semibold" disabled={saving}>
              {saving ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Mise à jour en cours...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Mettre à jour l'annonce
                </div>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
