"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Phone } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

interface Commercant {
  id: string
  name: string
  category: string
  address: string
  phone: string
  district: string
  image?: string
  is_active: boolean
}

interface CommercantsSection {
  title?: string
  subtitle?: string
  maxCommercants?: number
}

export function CommercantsSection({
  title = "Nos Commerçants Partenaires",
  subtitle = "Découvrez quelques-uns de nos commerçants partenaires qui font la richesse d'Hazebrouck",
  maxCommercants = 3,
}: CommercantsSection) {
  const [commercants, setCommercants] = useState<Commercant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCommercants() {
      try {
        const response = await fetch("/api/commercants")
        if (!response.ok) {
          throw new Error("Failed to fetch commercants")
        }
        const data = await response.json()
        setCommercants(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchCommercants()
  }, [])

  // Prendre les premiers commerçants pour l'affichage sur la page d'accueil
  const featuredCommercants = commercants.slice(0, maxCommercants)

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {Array.from({ length: maxCommercants }).map((_, index) => (
              <Card key={index} className="overflow-hidden animate-pulse">
                <div className="aspect-video bg-gray-200"></div>
                <CardContent className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-red-600">Erreur lors du chargement des commerçants: {error}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        {featuredCommercants.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Aucun commerçant disponible pour le moment.</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {featuredCommercants.map((commercant) => (
                <Card key={commercant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gray-200">
                    <img
                      src={commercant.image || "/placeholder.svg?height=200&width=300&text=Commerce"}
                      alt={commercant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{commercant.name}</h3>
                      <Badge variant="secondary">{commercant.category}</Badge>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {commercant.address}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        {commercant.phone}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {commercant.district}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" variant="outline">
                <Link href="/commercants">Voir tous nos commerçants</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
