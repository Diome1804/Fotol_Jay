"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { productsApi } from "@/lib/api"
import { useAuthStore } from "@/store/auth-store"
import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Trash2, MapPin, Calendar, Loader2, AlertTriangle, Phone, MessageCircle, Truck, Shield, RotateCcw, Tag } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [showImageModal, setShowImageModal] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return
      try {
        const response = await productsApi.getById(id)
        setProduct(response.data.product || null)
      } catch (error) {
        console.error("Failed to fetch product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleDelete = async () => {
    if (!product) return

    setDeleting(true)
    try {
      await productsApi.delete(product.id)
      navigate("/products/my")
    } catch (error) {
      console.error("Failed to delete product:", error)
      // Removed alert as requested
    } finally {
      setDeleting(false)
      setShowDeleteDialog(false)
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

  const isOwner = user?.id === product.userId

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="mx-auto max-w-7xl">
        <Button variant="ghost" asChild className="mb-6 hover:bg-white/50">
          <Link to="/home">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Retour à l'accueil
          </Link>
        </Button>

        {/* Header Section */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border-0 p-8 mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image Section */}
            <div className="lg:w-1/2">
              <div className="space-y-4">
                {/* Main Image */}
                <div className="relative group cursor-pointer" onClick={() => { setSelectedImageIndex(0); setShowImageModal(true); }}>
                  <img
                    src={product.images?.[0] || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full aspect-square rounded-2xl shadow-2xl object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-2xl transition-colors duration-300 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  {product.negotiablePrice && (
                    <div className="absolute top-6 right-6">
                      <Badge className="bg-[#BF092F] text-white shadow-xl px-4 py-2 text-sm font-bold animate-pulse">
                        Prix négociable
                      </Badge>
                    </div>
                  )}
                  <div className="absolute top-6 left-6 flex gap-2">
                    <Badge
                      variant={
                        product.status === "APPROVED" ? "default" : product.status === "PENDING" ? "secondary" : "destructive"
                      }
                      className="shadow-lg px-3 py-1"
                    >
                      {product.status === "APPROVED" ? "✓ Approuvé" : product.status === "PENDING" ? "En attente" : "Rejeté"}
                    </Badge>
                    {product.condition && (
                      <Badge variant="outline" className="bg-white/90 text-gray-700 border-gray-300 shadow-lg px-3 py-1">
                        {product.condition === 'NEW' ? 'Nouveau' :
                         product.condition === 'LIKE_NEW' ? 'Comme neuf' :
                         product.condition === 'VERY_GOOD' ? 'Très bon état' :
                         product.condition === 'GOOD' ? 'Bon état' : ' État correct'}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Additional Images */}
                {product.images && product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {product.images.slice(1, 5).map((image, index) => (
                      <div
                        key={index}
                        className="relative group cursor-pointer"
                        onClick={() => { setSelectedImageIndex(index + 1); setShowImageModal(true); }}
                      >
                        <img
                          src={image}
                          alt={`${product.title} - Photo ${index + 2}`}
                          className="w-full aspect-square rounded-lg shadow-lg object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-lg transition-colors duration-300 flex items-center justify-center">
                          <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </div>
                        {product.images && product.images.length > 5 && index === 3 && (
                          <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">+{product.images.length - 5}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Product Info Section */}
            <div className="lg:w-1/2 space-y-6">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3 leading-tight">{product.title}</h1>
                {(product.brand || product.model) && (
                  <p className="text-xl text-gray-600 font-medium mb-4">
                    {[product.brand, product.model].filter(Boolean).join(' • ')}
                  </p>
                )}
                <div className="flex items-baseline gap-4 mb-6">
                  <p className="text-5xl font-bold text-[#BF092F]">{product.price.toLocaleString('fr-FR')} FCFA</p>
                  {product.shippingCost && product.deliveryType === 'SHIPPING_AVAILABLE' && (
                    <span className="text-lg text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      +{product.shippingCost.toLocaleString('fr-FR')} FCFA livraison
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-8">

            {/* Description Card */}
            <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-[#BF092F]/10 rounded-full">
                    <svg className="h-8 w-8 text-[#BF092F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Description du produit</h2>
                </div>
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl">
                  <p className="text-gray-800 leading-relaxed text-lg">{product.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Product Details Card */}
            <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-[#BF092F]/10 rounded-full">
                    <svg className="h-8 w-8 text-[#BF092F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Caractéristiques détaillées</h3>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
                    <div className="p-3 bg-blue-500 rounded-full shadow-lg">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <span className="text-sm text-blue-600 font-medium block uppercase tracking-wide">Localisation</span>
                      <span className="font-bold text-gray-900 text-lg">{product.city || 'Non précisée'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-md transition-shadow">
                    <div className="p-3 bg-purple-500 rounded-full shadow-lg">
                      <Tag className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <span className="text-sm text-purple-600 font-medium block uppercase tracking-wide">Catégorie</span>
                      <span className="font-bold text-gray-900 text-lg">{product.category}</span>
                    </div>
                  </div>

                  {product.deliveryType && (
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-md transition-shadow">
                      <div className="p-3 bg-green-500 rounded-full shadow-lg">
                        <Truck className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <span className="text-sm text-green-600 font-medium block uppercase tracking-wide">Livraison</span>
                        <span className="font-bold text-gray-900 text-lg">
                          {product.deliveryType === 'HAND_DELIVERY' ? 'Remise en main propre' :
                           product.deliveryType === 'SHIPPING_AVAILABLE' ? 'Livraison possible' :
                           'À récupérer sur place'}
                        </span>
                      </div>
                    </div>
                  )}

                  {product.warranty && (
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200 hover:shadow-md transition-shadow">
                      <div className="p-3 bg-yellow-500 rounded-full shadow-lg">
                        <Shield className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <span className="text-sm text-yellow-600 font-medium block uppercase tracking-wide">Garantie</span>
                        <span className="font-bold text-gray-900 text-lg">{product.warranty}</span>
                      </div>
                    </div>
                  )}

                  {product.returnAccepted && (
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl border-2 border-emerald-300 hover:shadow-md transition-shadow md:col-span-2">
                      <div className="p-3 bg-emerald-500 rounded-full shadow-lg">
                        <RotateCcw className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <span className="text-sm text-emerald-600 font-medium block uppercase tracking-wide">Retour accepté</span>
                        <span className="font-bold text-emerald-700 text-lg">Politique de retour favorable</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-xl border border-indigo-200 hover:shadow-md transition-shadow">
                    <div className="p-3 bg-indigo-500 rounded-full shadow-lg">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <span className="text-sm text-indigo-600 font-medium block uppercase tracking-wide">Publié le</span>
                      <span className="font-bold text-gray-900 text-lg">{new Date(product.createdAt).toLocaleDateString("fr-FR", {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-cyan-50 to-cyan-100 rounded-xl border border-cyan-200 hover:shadow-md transition-shadow">
                    <div className="p-3 bg-cyan-500 rounded-full shadow-lg">
                      <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-sm text-cyan-600 font-medium block uppercase tracking-wide">Vues</span>
                      <span className="font-bold text-gray-900 text-lg">{product.views || 0} vue{product.views !== 1 ? 's' : ''}</span>
                    </div>
                  </div>

                  {product.user && (
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl border border-pink-200 hover:shadow-md transition-shadow">
                      <div className="p-3 bg-pink-500 rounded-full shadow-lg">
                        <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm text-pink-600 font-medium block uppercase tracking-wide">Vendeur</span>
                        <span className="font-bold text-gray-900 text-lg">{product.user.name}</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">

            {/* Contact Information */}
            {(product.contactPhone || product.availability || product.preferredContact) && (
              <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-[#BF092F] rounded-full shadow-lg">
                      <Phone className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Contactez le vendeur</h3>
                      <p className="text-gray-600">Informations pour entrer en contact</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {product.contactPhone && (
                      <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-md transition-shadow">
                        <div className="p-4 bg-green-500 rounded-full shadow-lg">
                          <Phone className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-green-600 font-bold block uppercase tracking-wide">Téléphone</span>
                          <span className="font-bold text-gray-900 text-xl">{product.contactPhone}</span>
                        </div>
                      </div>
                    )}

                    {product.availability && (
                      <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
                        <div className="p-4 bg-blue-500 rounded-full shadow-lg">
                          <Calendar className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-blue-600 font-bold block uppercase tracking-wide">Disponibilité</span>
                          <span className="font-bold text-gray-900 text-lg">{product.availability}</span>
                        </div>
                      </div>
                    )}

                    {product.preferredContact && (
                      <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-md transition-shadow">
                        <div className="p-4 bg-purple-500 rounded-full shadow-lg">
                          <MessageCircle className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-purple-600 font-bold block uppercase tracking-wide">Contact préféré</span>
                          <span className="font-bold text-gray-900 text-lg">
                            {product.preferredContact === 'CALL' ? '📞 Appel téléphonique' :
                             product.preferredContact === 'WHATSAPP' ? '💬 WhatsApp' : '💌 Message'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-orange-500 rounded-full shadow-lg">
                      <Tag className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Mots-clés</h3>
                      <p className="text-gray-600">Tags associés à cette annonce</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.tags.map((tag, index) => (
                      <Badge key={index} className="bg-[#BF092F] hover:bg-[#BF092F]/90 text-white px-6 py-3 text-base font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Owner Actions */}
            {isOwner && (
              <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-[#BF092F] rounded-full shadow-lg">
                      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Gestion de l'annonce</h3>
                      <p className="text-gray-600">Actions disponibles pour cette annonce</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button asChild className="w-full bg-[#BF092F] hover:bg-[#BF092F]/90 text-white shadow-xl hover:shadow-2xl transition-all text-lg py-6 font-bold">
                      <Link to={`/products/${product.id}/edit`} className="flex items-center justify-center gap-3">
                        <Edit className="h-6 w-6" />
                        <span>Modifier l'annonce</span>
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowDeleteDialog(true)}
                      disabled={deleting}
                      className="w-full border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 shadow-xl hover:shadow-2xl transition-all text-lg py-6 font-bold"
                    >
                      <Trash2 className="mr-3 h-6 w-6" />
                      {deleting ? "Suppression en cours..." : "Supprimer l'annonce"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Image Modal */}
        <Dialog open={showImageModal} onOpenChange={setShowImageModal}>
          <DialogContent className="max-w-4xl w-full h-[90vh] p-0 bg-black/95 border-0">
            <div className="relative w-full h-full flex items-center justify-center">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white"
                onClick={() => setShowImageModal(false)}
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>

              {product?.images && product.images[selectedImageIndex] && (
                <img
                  src={product.images[selectedImageIndex]}
                  alt={`${product.title} - Photo ${selectedImageIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              )}

              {/* Navigation arrows */}
              {product?.images && product.images.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white h-12 w-12"
                    onClick={() => setSelectedImageIndex(prev => prev > 0 ? prev - 1 : product.images!.length - 1)}
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white h-12 w-12"
                    onClick={() => setSelectedImageIndex(prev => prev < product.images!.length - 1 ? prev + 1 : 0)}
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </>
              )}

              {/* Image counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
                {selectedImageIndex + 1} / {product?.images?.length || 1}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent className="sm:max-w-[500px] border-red-300 bg-white/95 backdrop-blur-sm shadow-2xl">
            <DialogHeader className="space-y-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 shadow-lg">
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
              <DialogTitle className="text-center text-2xl font-bold text-red-600">
                Suppression définitive
              </DialogTitle>
              <DialogDescription className="text-center text-lg text-gray-700 leading-relaxed">
                Vous êtes sur le point de supprimer définitivement l'annonce <strong className="text-red-600">"{product?.title}"</strong>.
                <br />
                <span className="text-red-500 font-bold text-lg">Cette action est irréversible et entraînera la perte de toutes les données associées.</span>
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex gap-4 sm:justify-center pt-6">
              <Button
                variant="outline"
                onClick={() => setShowDeleteDialog(false)}
                disabled={deleting}
                className="flex-1 sm:flex-none px-8 py-3 text-lg font-semibold border-2 border-gray-300 hover:bg-gray-50"
              >
                Annuler
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 sm:flex-none px-8 py-3 text-lg font-bold bg-red-600 hover:bg-red-700 shadow-xl"
              >
                {deleting ? (
                  <>
                    <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                    Suppression en cours...
                  </>
                ) : (
                  <>
                    <Trash2 className="mr-3 h-5 w-5" />
                    Supprimer définitivement
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
