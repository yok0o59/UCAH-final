// MIGRATION NOTE: This file has been updated for PostgreSQL migration
"use client"

import { Button } from "@/components/ui/button"
import { LogOut, User, Settings } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function AdminHeader() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)
      console.log("🔄 Déconnexion...")
      await logout()

      // Nettoyer le localStorage si nécessaire
      if (typeof window !== "undefined") {
        localStorage.removeItem("hazebrouck-auth-fixed-rls")
      }

      // Rediriger vers la page de connexion
      router.push("/connexion")
      router.refresh()
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Administration</h1>
          <p className="text-sm text-gray-600">Gestion du site UCA Hazebrouck</p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Informations utilisateur */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
            <User className="w-4 h-4" />
            <span className="font-medium">
              {user?.email === "commerce.hazebrouckois@gmail.com" ? "Administrateur" : user?.email || "Utilisateur"}
            </span>
          </div>

          {/* Boutons d'action */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/admin/settings")}
              className="flex items-center space-x-2"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Paramètres</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{isLoggingOut ? "Déconnexion..." : "Déconnexion"}</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
