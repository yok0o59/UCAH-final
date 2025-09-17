"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CommercantsGrid } from "@/components/commercants-grid"
import { ArrowRight, Building2, Users, Heart } from "lucide-react"

interface HomepageSectionContent {
  title?: string
  subtitle?: string
  text?: string
  imageUrl?: string
  ctaText?: string
  ctaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  buttonText?: string
  buttonLink?: string
  items?: { icon: string; title: string; description: string }[]
}

interface HomepageSection {
  id: string
  type: string
  order: number
  content: HomepageSectionContent
  is_active: boolean
}

export function HomepageContent() {
  const [sections, setSections] = useState<HomepageSection[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const response = await fetch("/api/homepage")
        if (response.ok) {
          const data = await response.json()
          setSections(data)
        }
      } catch (error) {
        console.error("Erreur lors du chargement des sections:", error)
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

  const getSection = (sectionName: string) => {
    return sections.find(s => s.type === sectionName && s.is_active)
  }

  const heroSection = getSection('hero')
  const featuresSection = getSection('features')
  const commercantsSection = getSection('commercants')
  const ctaSection = getSection('cta')

  return (
    <div className="min-h-screen">
      {/* Section Hero */}
      {heroSection && (
        <section className="relative bg-gradient-to-br from-teal-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
              >
                {heroSection.content.title || "Bienvenue chez l'UCAH"}
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                {heroSection.content.subtitle || "Union Commerciale et Artisanale de la ville d'Hazebrouck"}
              </motion.p>

              {heroSection.content.text && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-lg text-gray-700 mb-10"
                >
                  {heroSection.content.text}
                </motion.p>
              )}

              {(heroSection.content.ctaText || heroSection.content.buttonText) && (heroSection.content.ctaLink || heroSection.content.buttonLink) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg"
                  >
                    <Link href={heroSection.content.ctaLink || heroSection.content.buttonLink || "#"}>
                      {heroSection.content.ctaText || heroSection.content.buttonText}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section Features */}
      {featuresSection && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {featuresSection.content.title || "Nos Valeurs"}
              </h2>
              <p className="text-xl text-gray-600">
                {featuresSection.content.subtitle || "Commerce Local & Communauté Unie"}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {featuresSection.content.imageUrl && (
                  <div className="relative h-64 rounded-lg overflow-hidden mb-6">
                    <Image
                      src={featuresSection.content.imageUrl}
                      alt={featuresSection.content.title || "Image"}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                
                <Card className="p-8 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <Building2 className="h-8 w-8 text-teal-600 mr-3" />
                      <h3 className="text-2xl font-bold text-gray-900">Commerce</h3>
                    </div>
                    <p className="text-gray-700 text-lg">Local & Dynamique</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <Users className="h-8 w-8 text-blue-600 mr-3" />
                      <h3 className="text-2xl font-bold text-gray-900">Communauté</h3>
                    </div>
                    <p className="text-gray-700 text-lg">Unie & Solidaire</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {featuresSection.content.text && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-center mt-12"
              >
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  {featuresSection.content.text}
                </p>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* Section Commerçants */}
      {commercantsSection && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {commercantsSection.content.title || "Nos Commerçants à la Une"}
              </h2>
              <p className="text-xl text-gray-600">
                {commercantsSection.content.subtitle || "Découvrez nos partenaires"}
              </p>
            </div>

            <CommercantsGrid />

            {commercantsSection.content.text && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mt-12"
              >
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  {commercantsSection.content.text}
                </p>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* Section CTA */}
      {ctaSection && (
        <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl font-bold text-white mb-6"
              >
                {ctaSection.content.title || "Rejoignez l'Aventure !"}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-teal-100 mb-8"
              >
                {ctaSection.content.subtitle || "Rejoignez l'UCAH et intégrez un réseau riche de savoir faire !"}
              </motion.p>

              {ctaSection.content.text && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-lg text-teal-100 mb-10"
                >
                  {ctaSection.content.text}
                </motion.p>
              )}

              {(ctaSection.content.ctaText || ctaSection.content.buttonText) && (ctaSection.content.ctaLink || ctaSection.content.buttonLink) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg"
                  >
                    <Link href={ctaSection.content.ctaLink || ctaSection.content.buttonLink || "#"}>
                      {ctaSection.content.ctaText || ctaSection.content.buttonText}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
