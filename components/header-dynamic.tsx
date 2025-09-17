"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"

export function HeaderDynamic() {
  const [scrolled, setScrolled] = useState(false)
  const [config, setConfig] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch("/api/site-config")
        if (response.ok) {
          const data = await response.json()
          setConfig(data)
        }
      } catch (error) {
        console.error("Erreur lors du chargement de la configuration header:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchConfig()
  }, [])

  const navigationLinks = [
    { text: config.nav_link_1_text, url: config.nav_link_1_url },
    { text: config.nav_link_2_text, url: config.nav_link_2_url },
    { text: config.nav_link_3_text, url: config.nav_link_3_url },
    { text: config.nav_link_4_text, url: config.nav_link_4_url },
    { text: config.nav_link_5_text, url: config.nav_link_5_url }
  ].filter(link => link.text && link.url)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            {config.logo_url && (
              <div className="relative w-8 h-8">
                <Image
                  src={config.logo_url}
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </div>
            )}
            <span 
              className="text-2xl font-bold"
              style={{ color: config.header_color || "#059669" }}
            >
              {config.site_name || "HZB Commerce"}
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navigationLinks.map((link, index) => (
              <Link 
                key={index}
                href={link.url} 
                className="text-gray-700 hover:text-emerald-600 transition-colors"
              >
                {link.text}
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/admin" className="text-gray-700 hover:text-emerald-600">
                  Admin
                </Link>
                <Button variant="outline" onClick={logout}>
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Link href="/connexion">
                <Button variant="outline">
                  Connexion
                </Button>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
