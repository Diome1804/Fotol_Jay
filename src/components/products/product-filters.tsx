"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X, RotateCcw } from "lucide-react"

const CATEGORIES = [
  { value: "ALL", label: "Toutes les catégories" },
  { value: "Électronique", label: "Électronique" },
  { value: "Meubles", label: "Meubles" },
  { value: "Vêtements", label: "Vêtements" },
  { value: "Livres", label: "Livres" },
  { value: "Sports", label: "Sports" },
  { value: "Maison", label: "Maison" },
  { value: "Autre", label: "Autre" },
]

interface ProductFiltersProps {
  category: string
  setCategory: (category: string) => void
  search: string
  setSearch: (search: string) => void
}

export function ProductFilters({ category, setCategory, search, setSearch }: ProductFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const hasActiveFilters = category !== "ALL" || search.trim() !== ""

  const resetFilters = () => {
    setCategory("ALL")
    setSearch("")
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (category !== "ALL") count++
    if (search.trim()) count++
    return count
  }

  return (
    <div className="space-y-6">
      {/* Main Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Rechercher par nom, marque, modèle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-12 h-14 text-base border-2 border-gray-200 rounded-xl focus:border-[#BF092F] focus:ring-4 focus:ring-[#BF092F]/10 transition-all duration-300 bg-white/80 backdrop-blur-sm"
            />
            {search && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 rounded-full"
                onClick={() => setSearch("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="h-14 text-base border-2 border-gray-200 rounded-xl focus:border-[#BF092F] focus:ring-4 focus:ring-[#BF092F]/10 transition-all duration-300 bg-white/80 backdrop-blur-sm flex-1">
              <SelectValue placeholder="Toutes les catégories" />
            </SelectTrigger>
            <SelectContent className="bg-white border-2 shadow-xl rounded-xl">
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value} className="hover:bg-[#BF092F]/10 cursor-pointer py-3 rounded-lg">
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="lg"
              onClick={resetFilters}
              className="px-6 border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 transition-all duration-300 rounded-xl"
            >
              <RotateCcw className="h-5 w-5 mr-2" />
              Réinitialiser
            </Button>
          )}
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="bg-gradient-to-r from-[#BF092F]/5 to-red-50/50 rounded-xl p-4 border border-[#BF092F]/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-[#BF092F]/10 rounded-full">
              <Filter className="h-4 w-4 text-[#BF092F]" />
            </div>
            <span className="text-sm font-semibold text-gray-900">Filtres actifs</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {category !== "ALL" && (
              <Badge className="bg-[#BF092F] text-white hover:bg-[#BF092F]/90 gap-2 px-4 py-2 text-sm">
                <span className="font-medium">Catégorie:</span> {CATEGORIES.find(cat => cat.value === category)?.label}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0 hover:bg-white/20 ml-2"
                  onClick={() => setCategory("ALL")}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}
            {search.trim() && (
              <Badge className="bg-[#BF092F] text-white hover:bg-[#BF092F]/90 gap-2 px-4 py-2 text-sm">
                <span className="font-medium">Recherche:</span> "{search}"
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0 hover:bg-white/20 ml-2"
                  onClick={() => setSearch("")}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
