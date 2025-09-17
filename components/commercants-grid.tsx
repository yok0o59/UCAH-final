// MIGRATION NOTE: This file has been updated for PostgreSQL migration
"use client"

import { useState, useMemo, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Globe, Search, Filter, XCircle, ListFilter, LayoutGrid, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion, AnimatePresence } from "framer-motion"
import type { Commercant } from "@/lib/types"
// Import supprimé - utilise maintenant l'API REST

export function CommercantsGrid() {
  const [commercants, setCommercants] = useState<Commercant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [availableCategories, setAvailableCategories] = useState<string[]>([])

  const fetchCommercantsAndCategories = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/commercants')
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des commerçants')
      }
      
      const data = await response.json()
      setCommercants(data || [])

      // Extraire les catégories uniques des commerçants actifs
      const allCategories = (data || []).flatMap((c) => c.categorie ? [c.categorie] : [])
      const uniqueCategories = Array.from(new Set(allCategories)).sort()
      setAvailableCategories(uniqueCategories)
    } catch (err) {
      console.error("Error fetching commercants:", err)
      setError(err instanceof Error ? err.message : "Failed to load commercants")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCommercantsAndCategories()
  }, [fetchCommercantsAndCategories])

  const filteredCommercants = useMemo(() => {
    return commercants.filter((commercant) => {
      const matchesSearch =
        searchTerm === "" ||
        commercant.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (commercant.description && commercant.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (commercant.categorie && commercant.categorie.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesCategory = selectedCategory === null || (commercant.categorie && commercant.categorie === selectedCategory)

      return matchesSearch && matchesCategory
    })
  }, [commercants, searchTerm, selectedCategory])

  const resetFilters = () => {
    setSearchTerm("")
    setSelectedCategory(null)
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <Card className="card-modern shadow-lg">
          <CardHeader className="pb-4 border-b border-gray-200/50">
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center">
              <Filter className="w-5 h-5 mr-2 text-emerald-600" />
              Filtrer les commerçants
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
              <span className="ml-2 text-gray-600">Chargement des commerçants...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-8">
        <Card className="card-modern shadow-lg">
          <CardContent className="p-6">
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Erreur de chargement</h3>
              <p className="text-gray-600 mb-4">{error}</p>
              <Button onClick={fetchCommercantsAndCategories} className="bg-emerald-600 hover:bg-emerald-700">
                Réessayer
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card className="card-modern shadow-lg overflow-visible">
          <CardHeader className="pb-4 border-b border-gray-200/50">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <CardTitle className="text-xl font-semibold text-gray-800 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-emerald-600" />
                Filtrer les commerçants
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                  aria-label="Vue grille"
                >
                  <LayoutGrid className="w-5 h-5" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                  aria-label="Vue liste"
                >
                  <ListFilter className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Rechercher par nom, catégorie..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 text-base rounded-lg border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 transition-all duration-300 shadow-sm hover:shadow-md"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                value={selectedCategory || "all"}
                onValueChange={(value) => setSelectedCategory(value === "all" ? null : value)}
              >
                <SelectTrigger className="py-3 text-base rounded-lg border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 transition-all duration-300 shadow-sm hover:shadow-md">
                  <SelectValue placeholder="Toutes catégories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes catégories</SelectItem>
                  {availableCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={resetFilters}
                className="py-3 text-base rounded-lg border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md group"
                disabled={!searchTerm && !selectedCategory}
              >
                <XCircle className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                Réinitialiser
              </Button>
            </div>
            <div className="text-sm text-gray-500 pt-2">
              {filteredCommercants.length} commerçant{filteredCommercants.length !== 1 ? "s" : ""} trouvé
              {filteredCommercants.length !== 1 ? "s" : ""}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <AnimatePresence>
        {filteredCommercants.length > 0 ? (
          <motion.div
            className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {filteredCommercants.map((commercant, index) => (
              <motion.div key={commercant.id} custom={index} variants={cardVariants} layout>
                <Card
                  className={`card-modern card-hover h-full overflow-hidden group ${viewMode === "list" ? "flex flex-col sm:flex-row" : ""}`}
                >
                  <div
                    className={`bg-gray-200 ${viewMode === "list" ? "sm:w-1/3 aspect-video sm:aspect-auto" : "aspect-video"}`}
                  >
                    <img
                      src={commercant.image_url || "/placeholder.svg?height=200&width=300&query=commerce"}
                      alt={commercant.nom}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <CardContent className={`p-6 flex flex-col ${viewMode === "list" ? "sm:w-2/3" : ""}`}>
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                        {commercant.nom}
                      </h3>
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 whitespace-nowrap">
                        {commercant.categorie || 'Services'}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 mb-4 flex-grow">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 flex-shrink-0 text-coral" />
                        {commercant.adresse}
                      </div>
                      {commercant.telephone && (
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 flex-shrink-0 text-ocean" />
                          {commercant.telephone}
                        </div>
                      )}
                      {commercant.site_web && (
                        <div className="flex items-center">
                          <Globe className="w-4 h-4 mr-2 flex-shrink-0 text-sunset" />
                          <a
                            href={commercant.site_web}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-ocean hover:underline truncate"
                          >
                            Site web
                          </a>
                        </div>
                      )}
                    </div>
                    {commercant.description && (
                      <p className="text-sm text-gray-600 line-clamp-3 mb-4">{commercant.description}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-16"
          >
            <Search className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Aucun commerçant trouvé</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              Essayez d'ajuster vos filtres de recherche ou explorez toutes nos catégories.
            </p>
            <Button
              variant="outline"
              onClick={resetFilters}
              className="text-emerald-600 border-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors"
            >
              Réinitialiser les filtres
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
