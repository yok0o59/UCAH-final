"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"
import { Menu, X } from "lucide-react"

interface SiteConfig {
  [key: string]: string
}

interface NavLink {
  href: string
  name: string
  target?: string
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({})
  const [navLinks, setNavLinks] = useState<NavLink[]>([])
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    fetchSiteConfig()
  }, [])

  const fetchSiteConfig = async () => {
    try {
      const response = await fetch('/api/site-config')
      if (response.ok) {
        const config = await response.json()
        setSiteConfig(config)
        
        // Construire les liens de navigation
        const links: NavLink[] = []
        for (let i = 1; i <= 5; i++) {
          const text = config[`nav_link_${i}_text`]
          const url = config[`nav_link_${i}_url`]
          if (text && url) {
            links.push({ href: url, name: text })
          }
        }
        setNavLinks(links)
      }
    } catch (error) {
      console.error('Erreur lors du chargement de la configuration:', error)
    }
  }

  const headerColor = siteConfig.header_color || "#059669"
  const siteName = siteConfig.site_name || "UCAH"
  // Nettoyer l'URL du logo des guillemets encodés
  const rawLogoUrl = siteConfig.logo_url || siteConfig.header_logo_url
  const logoUrl = rawLogoUrl ? rawLogoUrl.replace(/['"]/g, '') : null

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100" 
        : "bg-white/80 backdrop-blur-sm"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo et nom */}
          <Link href="/" className="flex items-center space-x-3 group">
            {logoUrl && (
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Image
                  src={logoUrl}
                  alt={siteName}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-emerald-600">
                {siteName}
              </span>
              {siteConfig.header_subtitle && (
                <span className="text-xs text-gray-500 font-medium">
                  {siteConfig.header_subtitle}
                </span>
              )}
            </div>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <Link 
                key={index}
                href={link.href} 
                className="relative text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link 
                  href="/admin" 
                  className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-300"
                >
                  Admin
                </Link>
                <Button 
                  variant="outline" 
                  onClick={logout}
                  className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300"
                >
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Link href="/connexion">
                <Button 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Connexion
                </Button>
              </Link>
            )}
          </nav>

          {/* Bouton menu mobile */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu mobile */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100">
            <nav className="px-4 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <Link 
                  key={index}
                  href={link.href} 
                  className="block text-gray-700 hover:text-emerald-600 font-medium py-2 transition-colors duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {user ? (
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <Link 
                    href="/admin" 
                    className="block text-gray-700 hover:text-emerald-600 font-medium py-2 transition-colors duration-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin
                  </Link>
                  <Button 
                    variant="outline" 
                    onClick={() => { logout(); setMobileMenuOpen(false) }}
                    className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300"
                  >
                    Déconnexion
                  </Button>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200">
                  <Link href="/connexion" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white border-none">
                      Connexion
                    </Button>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}