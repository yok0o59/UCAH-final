"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Globe } from "lucide-react"

interface Commercant {
  id: string
  nom: string
  description: string
  categorie: string
  image_url?: string
  adresse?: string
  telephone?: string
  site_web?: string
}

interface MerchantsCarouselProps {
  limit?: number
}

export function MerchantsCarousel({ limit = 15 }: MerchantsCarouselProps) {
  const [commercants, setCommercants] = useState<Commercant[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCommercants()
  }, [limit])

  const fetchCommercants = async () => {
    try {
      const response = await fetch(`/api/commercants/random?limit=${limit}`)
      if (response.ok) {
        const data = await response.json()
        setCommercants(data || [])
      }
    } catch (error) {
      console.error('Erreur lors du chargement des commerçants:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        <p className="ml-3 text-gray-600">Chargement des commerçants...</p>
      </div>
    )
  }

  if (commercants.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Aucun commerçant disponible pour le moment.</p>
      </div>
    )
  }

  // Dupliquer les commerçants pour un défilement infini
  const duplicatedCommercants = [...commercants, ...commercants]

  return (
    <div className="relative overflow-hidden">
      {/* Gradients pour les bords */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>
      
      {/* Carousel animé */}
      <motion.div
        className="flex gap-6"
        animate={{
          x: [`0%`, `-${(commercants.length * 320)}px`]
        }}
        transition={{
          duration: commercants.length * 3, // 3 secondes par commerçant
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ width: `${duplicatedCommercants.length * 320}px` }}
      >
        {duplicatedCommercants.map((commercant, index) => (
          <motion.div
            key={`${commercant.id}-${index}`}
            className="flex-shrink-0 w-80"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="h-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              {commercant.image_url ? (
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={commercant.image_url}
                    alt={commercant.nom}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  {commercant.categorie && (
                    <Badge 
                      variant="secondary" 
                      className="absolute top-3 right-3 bg-white/90 text-gray-800"
                    >
                      {commercant.categorie}
                    </Badge>
                  )}
                </div>
              ) : (
                <div className="relative h-48 bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏪</div>
                    <p className="text-emerald-700 font-medium">{commercant.nom}</p>
                  </div>
                  {commercant.categorie && (
                    <Badge 
                      variant="secondary" 
                      className="absolute top-3 right-3 bg-white/90 text-gray-800"
                    >
                      {commercant.categorie}
                    </Badge>
                  )}
                </div>
              )}
              
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {commercant.nom}
                  </h3>
                  {commercant.categorie && (
                    <Badge variant="outline" className="ml-2 text-xs">
                      {commercant.categorie}
                    </Badge>
                  )}
                </div>
                
                {commercant.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {commercant.description}
                  </p>
                )}
                
                <div className="space-y-2 text-sm text-gray-500">
                  {commercant.adresse && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span className="line-clamp-1">{commercant.adresse}</span>
                    </div>
                  )}
                  {commercant.telephone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span>{commercant.telephone}</span>
                    </div>
                  )}
                  {commercant.site_web && (
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <a 
                        href={commercant.site_web} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:text-emerald-700 hover:underline line-clamp-1"
                      >
                        {commercant.site_web.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
