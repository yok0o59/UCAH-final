"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Users, Building2, Heart, Star, ChevronRight } from "lucide-react"
import { MerchantsCarousel } from "@/components/merchants-carousel"

interface HomepageSection {
  id: string
  section_key: string
  section_name: string
  section_order: number
  is_active: boolean
  content: any
  created_at: string
  updated_at: string
}

interface SiteConfig {
  [key: string]: string
}

interface Commercant {
  id: string
  nom: string
  description: string
  categorie: string
  image_url?: string
  adresse?: string
  telephone?: string
}

export default function HomePage() {
  const [sections, setSections] = useState<HomepageSection[]>([])
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHomepageData()
  }, [])

  const fetchHomepageData = async () => {
    try {
      // Récupérer les sections homepage
      const sectionsResponse = await fetch('/api/homepage-v2')
      const sectionsData = await sectionsResponse.json()
      setSections(sectionsData || [])

      // Récupérer la config du site
      const configResponse = await fetch('/api/site-config')
      const configData = await configResponse.json()
      setSiteConfig(configData || {})
      
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderSection = (section: HomepageSection) => {
    const content = section.content || {}
    
    switch (section.section_key) {
      case 'hero':
        return (
          <motion.section 
            key={section.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{
              backgroundImage: content.imageUrl ? `url(${content.imageUrl})` : 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {/* Overlay pour améliorer la lisibilité */}
            <div className="absolute inset-0 bg-black/20"></div>
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center max-w-5xl mx-auto">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mb-8"
                >
                  <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                    {content.title || 'Bienvenue chez l\'UCAH'}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 font-light mb-4">
                    {content.subtitle || 'Union Commerciale et Artisanale de la ville d\'Hazebrouck'}
                  </p>
                  <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                    {content.description || 'Rejoignez notre communauté de commerçants et artisans locaux'}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                  {(content.ctaText || content.primary_button?.text) && (
                    <Link 
                      href={content.ctaLink || content.primary_button?.url || '/commercants'}
                      className="group bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full inline-flex items-center gap-3 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      {content.ctaText || content.primary_button?.text || 'Découvrir nos commerçants'}
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                  {(content.secondaryCtaText || content.secondary_button?.text) && (
                    <Link 
                      href={content.secondaryCtaLink || content.secondary_button?.url || '/contact'}
                      className="group border-2 border-white hover:border-emerald-200 text-white hover:text-emerald-100 px-8 py-4 text-lg font-semibold rounded-full inline-flex items-center gap-3 transform hover:scale-105 transition-all duration-300 bg-white/10 backdrop-blur-sm"
                    >
                      {content.secondaryCtaText || content.secondary_button?.text || 'Nous rejoindre'}
                      <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </motion.div>
              </div>
            </div>

            {/* Scroll indicator */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
              <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
              </div>
            </motion.div>
          </motion.section>
        )

      case 'features':
        return (
          <section key={section.id} className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  {content.title || 'Nos Valeurs'}
                </h2>
                <p className="text-xl text-gray-600">
                  {content.subtitle || 'Commerce Local & Communauté Unie'}
                </p>
              </motion.div>
              
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {content.items?.map((feature: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-8 rounded-lg border hover:shadow-lg transition-shadow"
                  >
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">
                        {feature.icon && feature.icon.length <= 4 ? feature.icon : '🏪'}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-700">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )

      case 'cta':
        return (
          <section key={section.id} className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 relative overflow-hidden">
            <div className="absolute inset-0">
              <motion.div 
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
                className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full"
              />
            </div>
            
            <div className="container mx-auto px-4 relative z-10">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center max-w-4xl mx-auto"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {content.title || 'Rejoignez l\'Aventure UCAH !'}
                </h2>
                {content.subtitle && (
                  <p className="text-2xl text-emerald-200 mb-6 font-light">
                    {content.subtitle}
                  </p>
                )}
                <p className="text-xl text-emerald-100 mb-12 leading-relaxed">
                  {content.description || 'Intégrez un réseau dynamique de commerçants et artisans passionnés. Ensemble, faisons rayonner Hazebrouck !'}
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  {content.primary_button?.text && (
                    <Link 
                      href={content.primary_button?.url || '/contact'}
                      className="group bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full inline-flex items-center gap-3 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      {content.primary_button.text}
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                  {content.secondary_button?.text && (
                    <Link 
                      href={content.secondary_button?.url || '/commercants'}
                      className="group border-2 border-white hover:border-emerald-200 text-white hover:text-emerald-100 px-8 py-4 text-lg font-semibold rounded-full inline-flex items-center gap-3 transform hover:scale-105 transition-all duration-300 bg-white/10 backdrop-blur-sm"
                    >
                      {content.secondary_button.text}
                      <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </motion.div>
            </div>
          </section>
        )

      case 'merchants':
        return (
          <section key={section.id} className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  {content.title || 'Nos Commerçants à la Une'}
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  {content.subtitle || 'Découvrez une sélection de nos commerçants partenaires qui font la richesse d\'Hazebrouck'}
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <MerchantsCarousel limit={content.limit || 15} />
              </motion.div>
              
              {content.showViewAllButton && (
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-center mt-12"
                >
                  <Link 
                    href={content.viewAllButtonUrl || '/commercants'}
                    className="group bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold rounded-full inline-flex items-center gap-3 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    {content.viewAllButtonText || 'Voir tous nos commerçants'}
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              )}
            </div>
          </section>
        )

      default:
        return null
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-teal-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Chargement de la page d'accueil...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Rendu des sections dynamiques depuis l'éditeur */}
      {sections.map(section => section.is_active && renderSection(section))}
    </div>
  )
}