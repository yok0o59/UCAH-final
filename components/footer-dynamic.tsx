"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

export function FooterDynamic() {
  const [config, setConfig] = useState<any>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch("/api/site-config")
        if (response.ok) {
          const data = await response.json()
          setConfig(data)
        }
      } catch (error) {
        console.error("Erreur lors du chargement de la configuration footer:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchConfig()
  }, [])

  if (loading) {
    return (
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-pulse">Chargement...</div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Entreprise */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-emerald-400">
              {config.footer_company || "HZB Commerce"}
            </h3>
            <p className="text-gray-300">
              {config.footer_description || "Découvrez les commerçants locaux d'Hazebrouck et soutenez l'économie locale."}
            </p>
          </div>
          
          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {config.nav_link_1_text && (
                <li>
                  <Link href={config.nav_link_1_url || "/"} className="text-gray-300 hover:text-emerald-400">
                    {config.nav_link_1_text}
                  </Link>
                </li>
              )}
              {config.nav_link_2_text && (
                <li>
                  <Link href={config.nav_link_2_url || "#"} className="text-gray-300 hover:text-emerald-400">
                    {config.nav_link_2_text}
                  </Link>
                </li>
              )}
              {config.nav_link_3_text && (
                <li>
                  <Link href={config.nav_link_3_url || "#"} className="text-gray-300 hover:text-emerald-400">
                    {config.nav_link_3_text}
                  </Link>
                </li>
              )}
              {config.nav_link_4_text && (
                <li>
                  <Link href={config.nav_link_4_url || "#"} className="text-gray-300 hover:text-emerald-400">
                    {config.nav_link_4_text}
                  </Link>
                </li>
              )}
              {config.nav_link_5_text && (
                <li>
                  <Link href={config.nav_link_5_url || "#"} className="text-gray-300 hover:text-emerald-400">
                    {config.nav_link_5_text}
                  </Link>
                </li>
              )}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-300">
              {config.footer_address && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                  <span>{config.footer_address}</span>
                </div>
              )}
              {config.footer_phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <a href={`tel:${config.footer_phone.replace(/\s/g, '')}`} className="hover:text-emerald-400">
                    {config.footer_phone}
                  </a>
                </div>
              )}
              {config.footer_email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <a href={`mailto:${config.footer_email}`} className="hover:text-emerald-400">
                    {config.footer_email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>{config.footer_copyright || "© 2024 HZB Commerce. Tous droits réservés."}</p>
        </div>
      </div>
    </footer>
  )
}
