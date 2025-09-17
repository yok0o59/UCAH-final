"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Cookie, X, Settings, Check } from "lucide-react"

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà accepté les cookies
    const cookieConsent = localStorage.getItem('cookie-consent')
    if (!cookieConsent) {
      // Attendre un peu avant d'afficher le banner pour une meilleure UX
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 2000)
      
      return () => clearTimeout(timer)
    }
  }, [])

  const acceptAllCookies = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
      acceptedAt: new Date().toISOString()
    }))
    setIsVisible(false)
  }

  const acceptNecessaryOnly = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      acceptedAt: new Date().toISOString()
    }))
    setIsVisible(false)
  }

  const rejectAll = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      necessary: true, // Les cookies nécessaires ne peuvent pas être refusés
      analytics: false,
      marketing: false,
      acceptedAt: new Date().toISOString()
    }))
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4"
      >
        <Card className="max-w-4xl mx-auto shadow-2xl border-t-4 border-t-emerald-600">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Cookie className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  🍪 Gestion des cookies
                </h3>
                <p className="text-gray-600 mb-4">
                  Nous utilisons des cookies pour améliorer votre expérience sur notre site, analyser le trafic et personnaliser le contenu. 
                  Vous pouvez choisir quels cookies accepter.
                </p>
                
                {showDetails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-4 p-4 bg-gray-50 rounded-lg text-sm"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Cookies nécessaires</p>
                          <p className="text-gray-600">Indispensables au fonctionnement du site</p>
                        </div>
                        <div className="text-emerald-600 font-medium">Obligatoires</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Cookies analytiques</p>
                          <p className="text-gray-600">Nous aident à comprendre l'utilisation du site</p>
                        </div>
                        <div className="text-gray-500">Optionnels</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Cookies marketing</p>
                          <p className="text-gray-600">Permettent la personnalisation publicitaire</p>
                        </div>
                        <div className="text-gray-500">Optionnels</div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div className="flex flex-wrap gap-3 items-center">
                  <Button 
                    onClick={acceptAllCookies}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" />
                    Tout accepter
                  </Button>
                  
                  <Button 
                    onClick={acceptNecessaryOnly}
                    variant="outline"
                    className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                  >
                    Nécessaires seulement
                  </Button>
                  
                  <Button 
                    onClick={() => setShowDetails(!showDetails)}
                    variant="ghost"
                    size="sm"
                    className="text-gray-600 hover:text-gray-900 flex items-center gap-2"
                  >
                    <Settings className="h-4 w-4" />
                    {showDetails ? 'Masquer' : 'Personnaliser'}
                  </Button>
                  
                  <div className="text-sm text-gray-500">
                    <Link 
                      href="/pages/politique-confidentialite" 
                      className="underline hover:text-emerald-600"
                      target="_blank"
                    >
                      En savoir plus
                    </Link>
                  </div>
                </div>
              </div>
              
              <button
                onClick={rejectAll}
                className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Fermer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
