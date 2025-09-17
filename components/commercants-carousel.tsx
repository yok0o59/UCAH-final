"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, MapPin, Phone, Globe, ArrowRight } from "lucide-react"

interface Commercant {
  id: string
  nom: string
  description?: string
  categorie?: string
  adresse?: string
  telephone?: string
  site_web?: string
  image_url?: string
  statut: string
}

interface CommercantsCarouselProps {
  limit?: number
  showViewAllButton?: boolean
}

export function CommercantsCarousel({ limit = 10, showViewAllButton = true }: CommercantsCarouselProps) {
  const [commercants, setCommerçants] = useState<Commercant[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)

  // Responsive visible count
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1)
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2)
      } else {
        setVisibleCount(3)
      }
    }

    updateVisibleCount()
    window.addEventListener('resize', updateVisibleCount)
    return () => window.removeEventListener('resize', updateVisibleCount)
  }, [])

  useEffect(() => {
    const fetchCommerçants = async () => {
      try {
        console.log("🔍 Chargement des commerçants aléatoires...")
        const response = await fetch(`/api/commercants/random?limit=${limit}`)
        if (response.ok) {
          const data = await response.json()
          console.log("📊 Commerçants reçus:", data.length)
          setCommerçants(data)
        }
      } catch (error) {
        console.error("❌ Erreur lors du chargement des commerçants:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCommerçants()
  }, [limit])

  // Auto-scroll
  useEffect(() => {
    if (commercants.length <= visibleCount) return

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % (commercants.length - visibleCount + 1))
    }, 4000) // Change toutes les 4 secondes

    return () => clearInterval(interval)
  }, [commercants.length, visibleCount])

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % (commercants.length - visibleCount + 1))
  }

  const prevSlide = () => {
    setCurrentIndex(prev => prev === 0 ? commercants.length - visibleCount : prev - 1)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
      </div>
    )
  }

  if (commercants.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Aucun commerçant trouvé</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Carrousel */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: -currentIndex * (100 / visibleCount) + '%' }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{ width: `${(commercants.length / visibleCount) * 100}%` }}
        >
          {commercants.map((commercant) => (
            <motion.div
              key={commercant.id}
              className="flex-shrink-0"
              style={{ width: `${100 / commercants.length}%` }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-teal-50 to-blue-50">
                    {commercant.image_url ? (
                      <Image
                        src={commercant.image_url}
                        alt={commercant.nom}
                        fill
                        className="object-cover rounded-t-lg"
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-4xl font-bold text-teal-600/20">
                          {commercant.nom.charAt(0)}
                        </div>
                      </div>
                    )}
                    {commercant.categorie && (
                      <Badge className="absolute top-2 left-2 bg-teal-600">
                        {commercant.categorie}
                      </Badge>
                    )}
                  </div>

                  {/* Contenu */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">
                      {commercant.nom}
                    </h3>
                    
                    {commercant.description && (
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {commercant.description}
                      </p>
                    )}

                    {/* Informations de contact */}
                    <div className="space-y-1 text-sm text-gray-500">
                      {commercant.adresse && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 flex-shrink-0" />
                          <span className="line-clamp-1">{commercant.adresse}</span>
                        </div>
                      )}
                      
                      {commercant.telephone && (
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3 flex-shrink-0" />
                          <span>{commercant.telephone}</span>
                        </div>
                      )}
                      
                      {commercant.site_web && (
                        <div className="flex items-center gap-1">
                          <Globe className="h-3 w-3 flex-shrink-0" />
                          <a 
                            href={commercant.site_web} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-teal-600 hover:text-teal-700 line-clamp-1"
                          >
                            Site web
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Contrôles de navigation */}
      {commercants.length > visibleCount && (
        <>
          <Button
            variant="outline"
            size="sm"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white shadow-lg hover:bg-gray-50 z-10"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-white shadow-lg hover:bg-gray-50 z-10"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}

      {/* Indicateurs */}
      {commercants.length > visibleCount && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: commercants.length - visibleCount + 1 }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-teal-600' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      )}

      {/* Bouton voir tous */}
      {showViewAllButton && (
        <div className="text-center mt-8">
          <Button asChild variant="outline" size="lg">
            <Link href="/commercants" className="flex items-center gap-2">
              Voir tous nos commerçants
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}