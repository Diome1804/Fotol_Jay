import { Link } from "react-router-dom"
import type { Product } from "@/lib/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#BF092F]/10 hover:border-[#BF092F]/30 hover:-translate-y-2 bg-white border-0 shadow-md">
        <div className="aspect-square overflow-hidden relative rounded-t-lg">
          <img
            src={product.images?.[0] || "/placeholder.svg"}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 left-3">
            <Badge
              variant={
                product.status === "APPROVED" ? "default" :
                product.status === "PENDING" ? "secondary" :
                "destructive"
              }
              className="text-xs font-medium shadow-sm bg-white/90 text-gray-800"
            >
              {product.status === "APPROVED" ? "✓ Approuvé" :
               product.status === "PENDING" ? "⏳ En attente" :
               "✗ Rejeté"}
            </Badge>
          </div>
          {product.negotiablePrice && (
            <div className="absolute top-3 right-3">
              <Badge className="text-xs font-medium shadow-sm bg-[#BF092F] text-white">
                Négociable
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-6">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="text-xs bg-gray-50 border-gray-200 text-gray-700">
                {product.category}
              </Badge>
              {product.condition && (
                <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                  {product.condition === 'NEW' ? 'Nouveau' :
                   product.condition === 'LIKE_NEW' ? 'Comme neuf' :
                   product.condition === 'VERY_GOOD' ? 'Très bon état' :
                   product.condition === 'GOOD' ? 'Bon état' : 'État correct'}
                </Badge>
              )}
            </div>
            <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-[#BF092F] transition-colors mb-2">
              {product.title}
            </h3>
            {(product.brand || product.model) && (
              <p className="text-sm text-gray-600 font-medium">
                {[product.brand, product.model].filter(Boolean).join(' ')}
              </p>
            )}
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#BF092F]">
                  {product.price.toLocaleString('fr-FR')} FCFA
                </span>
                {product.shippingCost && product.deliveryType === 'SHIPPING_AVAILABLE' && (
                  <span className="text-xs text-gray-500">
                    +{product.shippingCost.toLocaleString('fr-FR')} FCFA livraison
                  </span>
                )}
              </div>
              <div className="text-gray-400 group-hover:text-[#BF092F] transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{product.city || 'Localisation non précisée'}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>{product.views || 0} vue{product.views !== 1 ? 's' : ''}</span>
                </div>
                {product.user && (
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>{product.user.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
