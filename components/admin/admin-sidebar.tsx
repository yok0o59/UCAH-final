"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { LayoutDashboard, Store, FileText, Users, Settings, MessageSquare } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Commerçants", href: "/admin/commercants", icon: Store },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare },
  { name: "Page d'accueil", href: "/admin/homepage-v2", icon: FileText },
  { name: "Utilisateurs", href: "/admin/users", icon: Users },
  { name: "Paramètres", href: "/admin/settings", icon: Settings },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [unreadMessages, setUnreadMessages] = useState(0)

  useEffect(() => {
    fetchUnreadMessages()
    // Rafraîchir toutes les 30 secondes
    const interval = setInterval(fetchUnreadMessages, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchUnreadMessages = async () => {
    try {
      const response = await fetch('/api/contact')
      if (response.ok) {
        const messages = await response.json()
        const unreadCount = messages.filter((m: any) => !m.is_read).length
        setUnreadMessages(unreadCount)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des messages:', error)
    }
  }

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen shadow-sm">
      <div className="p-4">
        <Link href="/" className="flex items-center space-x-3 mb-6 group">
          {/* Vous pouvez réutiliser le logo du header ici si disponible ou un logo admin */}
          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-lime-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">HC</span>
          </div>
          <span className="text-lg font-semibold text-slate-700 group-hover:text-teal-600 transition-colors">
            Admin HC
          </span>
        </Link>
      </div>
      <nav className="px-3 py-2 space-y-1.5">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href) // Utiliser startsWith pour les sous-routes
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-teal-500 text-white shadow-md hover:bg-teal-500/90"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon
                  className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-teal-500"}`}
                />
                <span>{item.name}</span>
              </div>
              {item.name === "Messages" && unreadMessages > 0 && (
                <div className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                  {unreadMessages > 9 ? '9+' : unreadMessages}
                </div>
              )}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
