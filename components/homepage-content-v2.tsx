"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CommercantsCarousel } from "@/components/commercants-carousel"
import { ArrowRight, Building2, Users, Heart } from "lucide-react"

interface HomepageSection {
  id: string
  section_key: string
  section_name: string
  section_order: number
  content: any
  is_active: boolean
  created_at: string
  updated_at: string
}

export function HomepageContentV2() {
  const [sections, setSections] = useState<HomepageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSections = async () => {
      try {
        console.log("🔍 Chargement des sections homepage...")
        const response = await fetch("/api/homepage-v2")
        console.log("📡 Réponse API:", response.status, response.ok)
        
        if (response.ok) {
          const data = await response.json()
          console.log("📊 Données reçues:", data.length, "sections")
          setSections(data)
        } else {
          console.error("❌ Erreur API:", response.status, response.statusText)
          setError("Erreur lors du chargement des sections")
        }
      } catch (error) {
        console.error("❌ Erreur lors du chargement des sections:", error)
        setError("Erreur de connexion")
      } finally {
        setLoading(false)
      }
    }

    fetchSections()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Recharger
          </Button>
        </div>
      </div>
    )
  }

  const getSection = (sectionKey: string) => {
    return sections.find(s => s.section_key === sectionKey && s.is_active)
  }

  const heroSection = getSection('hero')
  const featuresSection = getSection('features')
  const commercantsSection = getSection('commercants')
  const ctaSection = getSection('cta')

  return (
    <div className="min-h-screen">
      {/* Section Hero */}
      <section className="relative bg-gradient-to-br from-teal-50 to-blue-50 py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                {heroSection?.content?.title || "Bienvenue chez l'UCAH"}
              </h1>

              <p className="text-xl text-gray-600 mb-6">
                {heroSection?.content?.subtitle || "Union Commerciale et Artisanale de la ville d'Hazebrouck"}
              </p>

              {heroSection?.content?.description && (
                <p className="text-lg text-gray-700 mb-8">
                  {heroSection.content.description}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                {heroSection?.content?.ctaText && heroSection?.content?.ctaLink && (
                  <Button
                    asChild
                    size="lg"
                    className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg"
                  >
                    <Link href={heroSection.content.ctaLink}>
                      {heroSection.content.ctaText}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                )}

                {heroSection?.content?.secondaryCtaText && heroSection?.content?.secondaryCtaLink && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="px-8 py-3 text-lg"
                  >
                    <Link href={heroSection.content.secondaryCtaLink}>
                      {heroSection.content.secondaryCtaText}
                    </Link>
                  </Button>
                )}
              </div>
            </motion.div>

            {heroSection?.content?.imageUrl && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                  <Image
                    src={heroSection.content.imageUrl}
                    alt={heroSection.content.title || "Image hero"}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Section Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {featuresSection?.content?.title || "Nos Valeurs"}
            </h2>
            <p className="text-xl text-gray-600">
              {featuresSection?.content?.subtitle || "Commerce Local & Communauté Unie"}
            </p>
            {featuresSection?.content?.description && (
              <p className="text-lg text-gray-700 mt-4 max-w-3xl mx-auto">
                {featuresSection.content.description}
              </p>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex justify-center mb-4">
                    <Building2 className="h-12 w-12 text-teal-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Commerce</h3>
                  <p className="text-gray-700">Local & Dynamique</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex justify-center mb-4">
                    <Users className="h-12 w-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Communauté</h3>
                  <p className="text-gray-700">Unie & Solidaire</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex justify-center mb-4">
                    <Heart className="h-12 w-12 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Solidarité</h3>
                  <p className="text-gray-700">S'entraider & Grandir</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Commerçants */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {commercantsSection?.content?.title || "Nos Commerçants à la Une"}
            </h2>
            <p className="text-xl text-gray-600">
              {commercantsSection?.content?.subtitle || "Découvrez nos partenaires"}
            </p>
            {commercantsSection?.content?.description && (
              <p className="text-lg text-gray-700 mt-4 max-w-3xl mx-auto">
                {commercantsSection.content.description}
              </p>
            )}
          </div>

          <CommercantsCarousel limit={10} showViewAllButton={true} />
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              {ctaSection?.content?.title || "Rejoignez l'Aventure !"}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-teal-100 mb-6"
            >
              {ctaSection?.content?.subtitle || "Rejoignez l'UCAH et intégrez un réseau riche de savoir-faire !"}
            </motion.p>

            {ctaSection?.content?.description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-teal-100 mb-10"
              >
                {ctaSection.content.description}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {ctaSection?.content?.ctaText && ctaSection?.content?.ctaLink && (
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg"
                >
                  <Link href={ctaSection.content.ctaLink}>
                    {ctaSection.content.ctaText}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}

              {ctaSection?.content?.secondaryCtaText && ctaSection?.content?.secondaryCtaLink && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 text-lg"
                >
                  <Link href={ctaSection.content.secondaryCtaLink}>
                    {ctaSection.content.secondaryCtaText}
                  </Link>
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}