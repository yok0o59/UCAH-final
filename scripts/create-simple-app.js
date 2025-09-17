#!/usr/bin/env node

/**
 * Script pour créer une version simplifiée et fonctionnelle de l'application
 */

const fs = require('fs');

// Header simplifié
const simpleHeader = `"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const { user, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-300 \${
      scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
    }\`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-emerald-600">
            HZB Commerce
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-emerald-600">
              Accueil
            </Link>
            <Link href="/commercants" className="text-gray-700 hover:text-emerald-600">
              Commerçants
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/admin" className="text-gray-700 hover:text-emerald-600">
                  Admin
                </Link>
                <Button variant="outline" onClick={signOut}>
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
}`;

// Footer simplifié
const simpleFooter = `"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-emerald-400">HZB Commerce</h3>
            <p className="text-gray-300">
              Découvrez les commerçants locaux d'Hazebrouck et soutenez l'économie locale.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-emerald-400">Accueil</Link></li>
              <li><Link href="/commercants" className="text-gray-300 hover:text-emerald-400">Commerçants</Link></li>
              <li><Link href="/connexion" className="text-gray-300 hover:text-emerald-400">Connexion</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-300">
              Email: contact@hzb-commerce.fr<br />
              Téléphone: 03 28 XX XX XX
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 HZB Commerce. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}`;

function main() {
  console.log('🚀 Création de composants simplifiés...\n');
  
  // Remplacer header
  try {
    fs.writeFileSync('components/header.tsx', simpleHeader);
    console.log('✅ Header simplifié créé');
  } catch (error) {
    console.error('❌ Erreur header:', error.message);
  }
  
  // Remplacer footer
  try {
    fs.writeFileSync('components/footer.tsx', simpleFooter);
    console.log('✅ Footer simplifié créé');
  } catch (error) {
    console.error('❌ Erreur footer:', error.message);
  }
  
  console.log('\n✨ Composants simplifiés créés !');
  console.log('📋 Relancez: npm run dev');
}

main();


