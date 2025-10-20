"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { productsApi } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Camera, ArrowLeft } from "lucide-react"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"

const CATEGORIES = [
  { value: "Électronique", label: "Électronique" },
  { value: "Meubles", label: "Meubles" },
  { value: "Vêtements", label: "Vêtements" },
  { value: "Livres", label: "Livres" },
  { value: "Sports", label: "Sports" },
  { value: "Maison", label: "Maison" },
  { value: "Autre", label: "Autre" },
]

export default function AddProductPage() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    condition: "",
    city: "",
    negotiablePrice: false,
    deliveryType: "",
    shippingCost: "",
    contactPhone: "",
    availability: "",
    preferredContact: "",
    brand: "",
    model: "",
    warranty: "",
    returnAccepted: false,
    tags: "",
    availableFrom: "",
  })
  const [imageFiles, setImageFiles] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [errors, setErrors] = useState<{
    title?: string;
    description?: string;
    category?: string;
    price?: string;
    images?: string;
    condition?: string;
    city?: string;
    deliveryType?: string;
    shippingCost?: string;
    contactPhone?: string;
    availability?: string;
    preferredContact?: string;
    brand?: string;
    model?: string;
    warranty?: string;
    tags?: string;
    availableFrom?: string;
  }>({})
  const [loading, setLoading] = useState(false)
  const [cameraSupported, setCameraSupported] = useState(true)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Check camera support on component mount
  useEffect(() => {
    const checkCameraSupport = async () => {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          console.log('getUserMedia not supported')
          setCameraSupported(false)
          return
        }
        setCameraSupported(true)
      } catch (error) {
        console.log('Camera check failed:', error)
        setCameraSupported(false)
      }
    }

    checkCameraSupport()
  }, [])

  // Camera functions
  const startCamera = async () => {
    try {
      console.log('Starting camera...')
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true, // Simple video constraint for better compatibility
        audio: false
      })
      console.log('Camera stream obtained:', stream)
      setCameraStream(stream)
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }
      setShowCamera(true)
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Erreur d\'accès à la caméra: ' + (error as Error).message)
    }
  }

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop())
      setCameraStream(null)
    }
    setShowCamera(false)
  }

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')

      if (context) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0)

        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], `photo-${Date.now()}.jpg`, { type: 'image/jpeg' })
            // Add the photo to our images
            const totalFiles = imageFiles.length + 1
            if (totalFiles > 5) {
              setErrors(prev => ({ ...prev, images: "Maximum 5 photos autorisées" }))
              return
            }

            setImageFiles(prev => [...prev, file])
            const reader = new FileReader()
            reader.onloadend = () => {
              setImagePreviews(prev => [...prev, reader.result as string])
              setErrors(prev => ({ ...prev, images: undefined }))
            }
            reader.readAsDataURL(file)
          }
        }, 'image/jpeg', 0.8)

        stopCamera()
      }
    }
  }

  const validateForm = () => {
    const newErrors: {
      title?: string;
      description?: string;
      category?: string;
      price?: string;
      images?: string;
      condition?: string;
      city?: string;
      deliveryType?: string;
      shippingCost?: string;
      contactPhone?: string;
      availability?: string;
      preferredContact?: string;
      brand?: string;
      model?: string;
      warranty?: string;
      tags?: string;
      availableFrom?: string;
    } = {}

    if (!formData.title.trim()) {
      newErrors.title = "Le titre est requis"
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Le titre doit contenir au moins 3 caractères"
    }

    if (!formData.description.trim()) {
      newErrors.description = "La description est requise"
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "La description doit contenir au moins 10 caractères"
    }

    if (!formData.category) {
      newErrors.category = "La catégorie est requise"
    }

    if (!formData.price.trim()) {
      newErrors.price = "Le prix est requis"
    } else {
      const price = parseFloat(formData.price)
      if (isNaN(price) || price <= 0) {
        newErrors.price = "Le prix doit être un nombre positif"
      }
    }

    if (formData.deliveryType === "SHIPPING_AVAILABLE" && formData.shippingCost) {
      const shippingCost = parseFloat(formData.shippingCost)
      if (isNaN(shippingCost) || shippingCost < 0) {
        newErrors.shippingCost = "Les frais de livraison doivent être un nombre positif"
      }
    }

    if (formData.availableFrom && new Date(formData.availableFrom) < new Date()) {
      newErrors.availableFrom = "La date doit être dans le futur"
    }

    if (imageFiles.length === 0) {
      newErrors.images = "Au moins une photo est requise"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const removeImage = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index))
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  const clearImages = () => {
    setImageFiles([])
    setImagePreviews([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('handleImageChange called', e.target.files)
    const files = Array.from(e.target.files || [])
    console.log('Files selected:', files.length)
    if (files.length > 0) {
      const totalFiles = imageFiles.length + files.length
      if (totalFiles > 5) {
        setErrors(prev => ({ ...prev, images: "Maximum 5 photos autorisées" }))
        return
      }

      // Add new files to existing ones
      setImageFiles(prev => [...prev, ...files])
      const newPreviews: string[] = []
      files.forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          newPreviews.push(reader.result as string)
          if (newPreviews.length === files.length) {
            setImagePreviews(prev => [...prev, ...newPreviews])
            setErrors(prev => ({ ...prev, images: undefined }))
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const data = new FormData()
      data.append("title", formData.title.trim())
      data.append("description", formData.description.trim())
      data.append("category", formData.category)
      data.append("price", formData.price)

      // Add new fields
      if (formData.condition) data.append("condition", formData.condition)
      if (formData.city) data.append("city", formData.city)
      data.append("negotiablePrice", formData.negotiablePrice.toString())
      if (formData.deliveryType) data.append("deliveryType", formData.deliveryType)
      if (formData.shippingCost) data.append("shippingCost", formData.shippingCost)
      if (formData.contactPhone) data.append("contactPhone", formData.contactPhone)
      if (formData.availability) data.append("availability", formData.availability)
      if (formData.preferredContact) data.append("preferredContact", formData.preferredContact)
      if (formData.brand) data.append("brand", formData.brand)
      if (formData.model) data.append("model", formData.model)
      if (formData.warranty) data.append("warranty", formData.warranty)
      data.append("returnAccepted", formData.returnAccepted.toString())
      if (formData.tags) data.append("tags", formData.tags)
      if (formData.availableFrom) data.append("availableFrom", formData.availableFrom)

      imageFiles.forEach((file, index) => {
        data.append("images", file)
      })

      const response = await productsApi.create(data)
      if (response.data && response.data.product && response.data.product.id) {
        navigate(`/products/${response.data.product.id}`)
      } else {
        setErrors({ title: "Échec de la publication de l'annonce" })
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || "Une erreur est survenue"
      setErrors({ title: errorMessage })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        <Button variant="ghost" asChild className="mb-6 hover:bg-white/50">
          <Link to="/home">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Retour à l'accueil
          </Link>
        </Button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-3xl mb-6 shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent mb-2">
            Vendre un produit
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Publiez votre annonce et trouvez des acheteurs intéressés par votre produit
          </p>
        </div>

        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[#BF092F] rounded-full">
                  <Camera className="h-6 w-6 text-white" />
                </div>
                <div>
                  <Label className="text-lg font-semibold text-gray-900">Photos du produit</Label>
                  <p className="text-sm text-gray-600">Ajoutez jusqu'à 5 photos de qualité pour attirer plus d'acheteurs</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-6">
                {imagePreviews.length > 0 ? (
                  <div className="w-full">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                      {imagePreviews.map((preview, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={preview}
                            alt={`Photo ${index + 1}`}
                            className="h-32 w-full rounded-xl border-2 border-gray-200 object-cover aspect-square shadow-md hover:shadow-lg transition-shadow"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 shadow-lg"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      {Array.from({ length: 5 - imagePreviews.length }).map((_, index) => (
                        <div key={`empty-${index}`} className="h-32 w-full rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                          <Camera className="h-8 w-8 text-gray-400" />
                        </div>
                      ))}
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-medium text-gray-900 mb-2">
                        {imagePreviews.length}/5 photos ajoutées
                      </p>
                      <p className="text-sm text-gray-600">
                        Des photos de qualité augmentent vos chances de vente !
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full">
                    <div className="flex h-80 w-full items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100">
                      <div className="text-center">
                        <div className="p-6 bg-white rounded-full shadow-lg mb-4 inline-block">
                          <Camera className="mx-auto h-16 w-16 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune photo ajoutée</h3>
                        <p className="text-gray-600 mb-6 max-w-md">
                          Les photos sont essentielles pour présenter votre produit aux acheteurs potentiels
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                  capture
                />
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      if (cameraSupported) {
                        startCamera()
                      } else {
                        // Fallback to file input
                        const input = fileInputRef.current
                        if (input) {
                          input.click()
                        }
                      }
                    }}
                    disabled={imagePreviews.length >= 5}
                    className="px-6 py-3 border-2 border-[#BF092F]/30 text-[#BF092F] hover:bg-[#BF092F]/5 hover:border-[#BF092F] transition-colors"
                  >
                    <Camera className="mr-2 h-5 w-5" />
                    {imagePreviews.length >= 5 ? "Maximum atteint" : imagePreviews.length > 0 ? "Ajouter plus de photos" : "Prendre une photo"}
                  </Button>
                  {imagePreviews.length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={clearImages}
                      className="px-6 py-3 border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 transition-colors"
                    >
                      Effacer tout
                    </Button>
                  )}
                </div>
              </div>
              {errors.images && (
                <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <svg className="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <p className="text-sm text-red-700 font-medium">{errors.images}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="title" className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                  Titre de l'annonce
                </Label>
                <Input
                  id="title"
                  placeholder="Ex: iPhone 12 Pro 256GB - État impeccable"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="h-12 text-base border-2 focus:border-[#BF092F] transition-colors"
                />
                {errors.title && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <p className="text-sm text-red-700 font-medium">{errors.title}</p>
                  </div>
                )}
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
                {errors.category && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <p className="text-sm text-red-700 font-medium">{errors.category}</p>
                  </div>
                )}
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
              />
              {errors.price && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <p className="text-sm text-red-700 font-medium">{errors.price}</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <div className="w-2 h-2 bg-[#BF092F] rounded-full"></div>
                Description détaillée
              </Label>
              <Textarea
                id="description"
                placeholder="Décrivez votre produit en détail : état, caractéristiques, histoire... Plus votre description est complète, plus vous attirerez d'acheteurs !"
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="text-base border-2 focus:border-[#BF092F] transition-colors resize-none"
              />
              {errors.description && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <p className="text-sm text-red-700 font-medium">{errors.description}</p>
                </div>
              )}
            </div>

            {/* État du produit */}
            <div className="space-y-2">
              <Label htmlFor="condition">État du produit</Label>
              <Select
                value={formData.condition}
                onValueChange={(value) => setFormData({ ...formData, condition: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez l'état" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="NEW">Nouveau</SelectItem>
                  <SelectItem value="LIKE_NEW">Comme neuf</SelectItem>
                  <SelectItem value="VERY_GOOD">Très bon état</SelectItem>
                  <SelectItem value="GOOD">Bon état</SelectItem>
                  <SelectItem value="FAIR">État correct</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Ville */}
            <div className="space-y-2">
              <Label htmlFor="city">Ville/Localisation</Label>
              <Input
                id="city"
                placeholder="Ex: Dakar, Plateau"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>

            {/* Prix négociable */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="negotiablePrice"
                checked={formData.negotiablePrice}
                onCheckedChange={(checked: boolean) => setFormData({ ...formData, negotiablePrice: checked })}
              />
              <Label htmlFor="negotiablePrice">Prix négociable</Label>
            </div>

            {/* Mode de livraison */}
            <div className="space-y-2">
              <Label htmlFor="deliveryType">Mode de livraison</Label>
              <Select
                value={formData.deliveryType}
                onValueChange={(value) => setFormData({ ...formData, deliveryType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez le mode de livraison" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="HAND_DELIVERY">Remise en main propre</SelectItem>
                  <SelectItem value="SHIPPING_AVAILABLE">Livraison possible</SelectItem>
                  <SelectItem value="PICKUP_ONLY">À récupérer sur place</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Frais de livraison */}
            {formData.deliveryType === "SHIPPING_AVAILABLE" && (
              <div className="space-y-2">
                <Label htmlFor="shippingCost">Frais de livraison (FCFA)</Label>
                <Input
                  id="shippingCost"
                  type="number"
                  step="0"
                  min="0"
                  placeholder="0"
                  value={formData.shippingCost}
                  onChange={(e) => setFormData({ ...formData, shippingCost: e.target.value })}
                />
                {errors.shippingCost && <p className="text-sm text-red-600 font-medium">{errors.shippingCost}</p>}
              </div>
            )}

            {/* Contact secondaire */}
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Téléphone secondaire (optionnel)</Label>
              <Input
                id="contactPhone"
                placeholder="77XXXXXXX"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
              />
            </div>

            {/* Disponibilité */}
            <div className="space-y-2">
              <Label htmlFor="availability">Disponibilité</Label>
              <Input
                id="availability"
                placeholder="Ex: Lundi-Dimanche 9h-18h"
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
              />
            </div>

            {/* Contact préféré */}
            <div className="space-y-2">
              <Label htmlFor="preferredContact">Mode de contact préféré</Label>
              <Select
                value={formData.preferredContact}
                onValueChange={(value) => setFormData({ ...formData, preferredContact: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Comment contacter ?" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="CALL">Appel téléphonique</SelectItem>
                  <SelectItem value="WHATSAPP">WhatsApp</SelectItem>
                  <SelectItem value="MESSAGE">Message</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Marque et Modèle */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">Marque</Label>
                <Input
                  id="brand"
                  placeholder="Ex: Apple, Samsung"
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Modèle</Label>
                <Input
                  id="model"
                  placeholder="Ex: iPhone 12, Galaxy S21"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
            </div>

            {/* Garantie */}
            <div className="space-y-2">
              <Label htmlFor="warranty">Garantie</Label>
              <Input
                id="warranty"
                placeholder="Ex: 6 mois, 1 an"
                value={formData.warranty}
                onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
              />
            </div>

            {/* Retour accepté */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="returnAccepted"
                checked={formData.returnAccepted}
                onCheckedChange={(checked: boolean) => setFormData({ ...formData, returnAccepted: checked })}
              />
              <Label htmlFor="returnAccepted">Retour accepté</Label>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <Label htmlFor="tags">Mots-clés (séparés par des virgules)</Label>
              <Input
                id="tags"
                placeholder="Ex: iphone, 64gb, noir, débloqué"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              />
            </div>

            {/* Disponibilité future */}
            <div className="space-y-2">
              <Label htmlFor="availableFrom">Disponible à partir de (optionnel)</Label>
              <Input
                id="availableFrom"
                type="datetime-local"
                value={formData.availableFrom}
                onChange={(e) => setFormData({ ...formData, availableFrom: e.target.value })}
              />
              {errors.availableFrom && <p className="text-sm text-red-600 font-medium">{errors.availableFrom}</p>}
            </div>

            <Button type="submit" className="w-full bg-[#BF092F] hover:bg-[#BF092F]/90 text-white shadow-lg hover:shadow-xl transition-all text-lg py-6 font-semibold" disabled={loading}>
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Publication en cours...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Publier mon annonce
                </div>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Camera Modal */}
      <Dialog open={showCamera} onOpenChange={(open) => {
        if (!open) stopCamera()
      }}>
        <DialogContent className="max-w-sm p-0 bg-black border-0 shadow-2xl">
          <DialogTitle className="sr-only">Prendre une photo</DialogTitle>
          <DialogDescription className="sr-only">Utilisez votre caméra pour prendre une photo de votre produit</DialogDescription>
          <div className="relative">
            {/* Camera viewfinder with rounded corners */}
            <div className="relative overflow-hidden rounded-t-2xl">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-80 object-cover"
                style={{ transform: 'scaleX(-1)' }} // Mirror effect
              />
              <canvas ref={canvasRef} className="hidden" />

              {/* Camera grid overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-full h-full border-2 border-white/20 rounded-t-2xl">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/30 transform -translate-y-0.5"></div>
                  <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white/30 transform -translate-x-0.5"></div>
                </div>
              </div>

              {/* Camera controls */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-6">
                <Button
                  onClick={stopCamera}
                  variant="outline"
                  className="bg-white/20 text-white border-white/30 hover:bg-white/30 rounded-full w-12 h-12 p-0 backdrop-blur-sm"
                >
                  ✕
                </Button>
                <Button
                  onClick={takePhoto}
                  className="bg-white text-black hover:bg-gray-200 rounded-full w-20 h-20 p-0 shadow-2xl border-4 border-white"
                >
                  <div className="w-12 h-12 bg-black rounded-full"></div>
                </Button>
                <Button
                  onClick={() => {
                    // Switch camera (front/back)
                    stopCamera()
                    setTimeout(() => startCamera(), 100)
                  }}
                  variant="outline"
                  className="bg-white/20 text-white border-white/30 hover:bg-white/30 rounded-full w-12 h-12 p-0 backdrop-blur-sm"
                >
                  🔄
                </Button>
              </div>
            </div>

            {/* Instructions */}
            <div className="p-4 bg-gradient-to-r from-[#BF092F]/10 to-red-50/50 border-t border-white/10">
              <p className="text-center text-gray-700 text-sm font-medium">
                📸 Positionnez votre produit et appuyez sur le cercle pour prendre la photo
              </p>
              <p className="text-center text-gray-500 text-xs mt-1">
                La photo sera automatiquement ajoutée à votre annonce
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  )
}

export function AddProductPageWithAuth() {
  return (
    <AuthGuard>
      <AddProductPage/>
    </AuthGuard>
  )
}