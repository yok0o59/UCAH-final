"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react"
import { AnimatedLogo } from "@/components/animated-logo"

interface SiteConfig {
  [key: string]: string
}

interface FooterLink {
  name: string
  href: string
}

export function Footer() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSiteConfig()
  }, [])

  const fetchSiteConfig = async () => {
    try {
      const response = await fetch('/api/site-config')
      if (response.ok) {
        const config = await response.json()
        setSiteConfig(config)
      }
    } catch (error) {
      console.error('Erreur lors du chargement de la configuration:', error)
    } finally {
      setLoading(false)
    }
  }

  const siteName = siteConfig.site_name || "UCAH"
  const footerCompany = siteConfig.footer_company || "Union Commerciale et Artisanale d'Hazebrouck"
  const footerDescription = siteConfig.footer_description || "Découvrez les commerçants locaux d'Hazebrouck et soutenez l'économie locale."
  const footerEmail = siteConfig.footer_email || "contact@ucah.fr"
  const footerPhone = siteConfig.footer_phone || "03 28 41 41 41"
  const footerAddress = siteConfig.footer_address || "Place du Général de Gaulle, 59190 Hazebrouck"
  const footerCopyright = siteConfig.footer_copyright || "© 2024 UCAH. Tous droits réservés."
  // Nettoyer l'URL du logo des guillemets encodés
  const rawLogoUrl = siteConfig.footer_logo_url || siteConfig.logo_url || siteConfig.header_logo_url
  const logoUrl = rawLogoUrl ? rawLogoUrl.replace(/['"]/g, '') : null

  // Navigation links from config
  const navLinks = []
  for (let i = 1; i <= 5; i++) {
    const text = siteConfig[`nav_link_${i}_text`]
    const url = siteConfig[`nav_link_${i}_url`]
    if (text && url) {
      navLinks.push({ name: text, href: url })
    }
  }

  if (loading) {
    return (
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="space-y-4">
                  <div className="h-6 bg-gray-700 rounded w-1/3"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-700 rounded w-2/3"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Formes décoratives */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-full"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Section principale */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-4">
              {logoUrl && (
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-white/20 shadow-lg">
                  <Image
                    src={logoUrl}
                    alt={siteName}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                  {siteName}
                </h3>
                <p className="text-gray-300 font-medium">
                  {footerCompany}
                </p>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              {footerDescription}
            </p>

            <div className="flex space-x-4">
              {/* Réseaux sociaux dynamiques */}
              {siteConfig.social_facebook && (
                <a 
                  href={siteConfig.social_facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                >
                  <Facebook className="h-5 w-5 text-white" />
                </a>
              )}
              {siteConfig.social_instagram && (
                <a 
                  href={siteConfig.social_instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                >
                  <Instagram className="h-5 w-5 text-white" />
                </a>
              )}
              {siteConfig.social_linkedin && (
                <a 
                  href={siteConfig.social_linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                >
                  <Linkedin className="h-5 w-5 text-white" />
                </a>
              )}
              {siteConfig.social_twitter && (
                <a 
                  href={siteConfig.social_twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-gray-800 to-black rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                >
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              )}
              {siteConfig.social_youtube && (
                <a 
                  href={siteConfig.social_youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                >
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {footerAddress}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 text-white" />
                </div>
                <a 
                  href={`tel:${footerPhone}`}
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
                >
                  {footerPhone}
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 w-4 text-white" />
                </div>
                <a 
                  href={`mailto:${footerEmail}`}
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
                >
                  {footerEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ligne de séparation et copyright */}
        <div className="border-t border-gray-700 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <p className="text-gray-400">
                {footerCopyright}
              </p>
              
              {/* Logo Chrysa'Lead Production */}
              <a 
                href="https://chrysa-lead.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-300"
              >
                <AnimatedLogo size={32} />
                <div className="flex items-center space-x-1">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-bold text-base">
                    Chrysa'Lead
                  </span>
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent text-base font-medium">
                    © Production
                  </span>
                </div>
              </a>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <Link 
                href="/pages/mentions-legales" 
                className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
              >
                Mentions légales
              </Link>
              <Link 
                href="/pages/politique-confidentialite" 
                className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
              >
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}