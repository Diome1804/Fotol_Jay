"use client"

import { useState } from "react"
import type { Product } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Check, X, ChevronDown, ChevronUp } from "lucide-react"

interface ModerationCardProps {
  product: Product
  onApprove: (id: string, comment?: string) => void
  onReject: (id: string, comment?: string) => void
}

export function ModerationCard({ product, onApprove, onReject }: ModerationCardProps) {
  const [comment, setComment] = useState("")
  const [expanded, setExpanded] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleApprove = async () => {
    setLoading(true)
    await onApprove(product.id, comment || undefined)
    setLoading(false)
  }

  const handleReject = async () => {
    setLoading(true)
    await onReject(product.id, comment || undefined)
    setLoading(false)
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <img
            src={product.images?.[0] || "/placeholder.svg"}
            alt={product.title}
            className="h-48 w-full rounded-lg border object-cover lg:w-48"
          />

          <div className="flex-1 space-y-4">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold">{product.title}</h3>
                <Badge variant="secondary">{product.category}</Badge>
              </div>
              <p className="text-2xl font-bold text-primary">{product.price.toFixed(2)} €</p>
            </div>

            <div className="space-y-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-2 p-0 text-muted-foreground hover:text-foreground"
              >
                {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                {expanded ? "Masquer" : "Voir"} la description
              </Button>
              {expanded && <p className="text-sm text-muted-foreground">{product.description}</p>}
            </div>

            {product.user && (
              <div className="text-sm">
                <span className="text-muted-foreground">Vendeur: </span>
                <span className="font-medium">{product.user.name}</span>
                {product.user.email && <span className="text-muted-foreground"> ({product.user.email})</span>}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Commentaire (optionnel)</label>
              <Textarea
                placeholder="Ajouter un commentaire pour le vendeur..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleApprove} disabled={loading} className="flex-1">
                <Check className="mr-2 h-4 w-4" />
                Approuver
              </Button>
              <Button onClick={handleReject} disabled={loading} variant="destructive" className="flex-1">
                <X className="mr-2 h-4 w-4" />
                Rejeter
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
