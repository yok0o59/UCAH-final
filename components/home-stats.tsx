"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Store, TrendingUp } from "lucide-react"

interface Stats {
  totalCommercants: number
  activeCommercants: number
  categories: number
  districts: number
}

export function HomeStats() {
  const [stats, setStats] = useState<Stats>({
    totalCommercants: 0,
    activeCommercants: 0,
    categories: 0,
    districts: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch("/api/commercants")
        if (!response.ok) throw new Error("Failed to fetch")

        const commercants = await response.json()

        const activeCommercants = commercants.filter((c: any) => c.is_active).length
        const categories = new Set(commercants.map((c: any) => c.category).filter(Boolean)).size
        const districts = new Set(commercants.map((c: any) => c.district).filter(Boolean)).size

        setStats({
          totalCommercants: commercants.length,
          activeCommercants,
          categories,
          districts,
        })
      } catch (error) {
        console.error("Error fetching stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  // Ne rien afficher si pas de données significatives
  if (!loading && stats.activeCommercants === 0) {
    return null
  }

  if (loading) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Hazebrouck Commerce en Chiffres</h2>
            <p className="text-gray-600">Chargement des statistiques...</p>
          </div>
        </div>
      </section>
    )
  }

  // Créer uniquement les statistiques avec des valeurs réelles
  const statsToShow = []

  if (stats.activeCommercants > 0) {
    statsToShow.push({
      title: "Commerçants Actifs",
      value: stats.activeCommercants,
      icon: Store,
      color: "text-emerald-600",
    })
  }

  if (stats.categories > 0) {
    statsToShow.push({
      title: "Catégories",
      value: stats.categories,
      icon: TrendingUp,
      color: "text-blue-600",
    })
  }

  // Si aucune statistique à afficher, ne rien retourner
  if (statsToShow.length === 0) {
    return null
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Hazebrouck Commerce en Chiffres</h2>
          <p className="text-gray-600">Découvrez la dynamique commerciale de notre ville</p>
        </div>

        <div
          className={`grid gap-6 ${statsToShow.length === 1 ? "grid-cols-1 max-w-sm mx-auto" : statsToShow.length === 2 ? "grid-cols-1 md:grid-cols-2 max-w-lg mx-auto" : "grid-cols-2 md:grid-cols-4"}`}
        >
          {statsToShow.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
