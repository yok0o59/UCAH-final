"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Users, Building2, FileText, BarChart3, Mail, 
  Settings, Home, MessageSquare, Bell, Eye,
  Calendar, Clock, Star, MapPin, Phone, Globe,
  ChevronRight, Activity, Database
} from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"

interface Stats {
  users: number
  activeUsers: number
  commercants: number
  activeCommercants: number
  pages: number
  publishedPages: number
  messages: number
  unreadMessages: number
  recentActivity: Array<{
    type: string
    description: string
    time: string
  }>
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    users: 0,
    activeUsers: 0,
    commercants: 0,
    activeCommercants: 0,
    pages: 0,
    publishedPages: 0,
    messages: 0,
    unreadMessages: 0,
    recentActivity: []
  })
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      fetchStats()
    }
  }, [user])

  const fetchStats = async () => {
    try {
      setLoading(true)
      
      // Récupérer les stats des messages
      const messagesResponse = await fetch('/api/contact')
      if (messagesResponse.ok) {
        const messages = await messagesResponse.json()
        setStats(prev => ({
          ...prev,
          messages: messages.length,
          unreadMessages: messages.filter((m: any) => !m.is_read).length
        }))
      }

      // Récupérer les stats des commerçants
      const commercantsResponse = await fetch('/api/commercants')
      if (commercantsResponse.ok) {
        const commercants = await commercantsResponse.json()
        setStats(prev => ({
          ...prev,
          commercants: commercants.length,
          activeCommercants: commercants.filter((c: any) => c.statut === 'active').length
        }))
      }

      // Récupérer les stats des pages
      const pagesResponse = await fetch('/api/pages')
      if (pagesResponse.ok) {
        const pages = await pagesResponse.json()
        setStats(prev => ({
          ...prev,
          pages: pages.length,
          publishedPages: pages.filter((p: any) => p.is_published).length
        }))
      }

      // Récupérer les stats des utilisateurs
      const usersResponse = await fetch('/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if (usersResponse.ok) {
        const users = await usersResponse.json()
        setStats(prev => ({
          ...prev,
          users: users.length,
          activeUsers: users.filter((u: any) => u.is_active).length
        }))
      }

      // Simuler activité récente (à implémenter avec une vraie table d'audit)
      setStats(prev => ({
        ...prev,
        recentActivity: [
          { type: 'commercant', description: 'Nouveau commerçant ajouté', time: '2 min' },
          { type: 'page', description: 'Page "Contact" mise à jour', time: '15 min' },
          { type: 'message', description: 'Nouveau message reçu', time: '1h' },
          { type: 'user', description: 'Connexion utilisateur', time: '2h' }
        ]
      }))
      
    } catch (error) {
      console.error('Erreur lors du chargement des stats:', error)
    } finally {
      setLoading(false)
    }
    }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accès refusé</CardTitle>
            <CardDescription>Vous devez être connecté pour accéder à cette page.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/connexion">Se connecter</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header du Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Tableau de bord
            </h1>
            <div className="flex items-center gap-3">
              <p className="text-xl text-gray-600">
                Bienvenue, {user.full_name || user.email}
              </p>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                {user.role}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" className="flex items-center gap-2">
              <Link href="/">
                <Eye className="h-4 w-4" />
                Voir le site
              </Link>
            </Button>
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
              <Link href="/admin/settings">
                <Settings className="h-4 w-4 mr-2" />
                Paramètres
              </Link>
            </Button>
          </div>
        </motion.div>


        {/* Statistiques principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
    {
      title: "Commerçants",
      value: stats.activeCommercants,
                total: stats.commercants,
                icon: Building2,
                color: "emerald",
                description: "Commerces actifs",
                progress: stats.commercants > 0 ? (stats.activeCommercants / stats.commercants) * 100 : 0
              },
              {
                title: "Messages",
                value: stats.unreadMessages,
                total: stats.messages,
                icon: MessageSquare,
                color: "blue",
                description: "Non lus",
                progress: stats.messages > 0 ? (stats.unreadMessages / stats.messages) * 100 : 0,
                notification: stats.unreadMessages > 0
    },
    {
      title: "Pages",
      value: stats.publishedPages,
                total: stats.pages,
                icon: FileText,
                color: "purple",
                description: "Publiées",
                progress: stats.pages > 0 ? (stats.publishedPages / stats.pages) * 100 : 0
              },
              {
                title: "Utilisateurs",
                value: stats.activeUsers,
                total: stats.users,
      icon: Users,
                color: "orange",
                description: "Actifs",
                progress: stats.users > 0 ? (stats.activeUsers / stats.users) * 100 : 0
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                  {stat.notification && (
                    <div className="absolute top-2 right-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                  )}
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg bg-${stat.color}-100`}>
                      <stat.icon className={`h-4 w-4 text-${stat.color}-600`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2 mb-2">
                      <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-500">/ {stat.total}</div>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{stat.description}</p>
                    <Progress 
                      value={stat.progress} 
                      className="h-2"
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Actions rapides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Page d'accueil",
                description: "Modifier le contenu et les sections",
                icon: Home,
                href: "/admin/homepage-v2",
                color: "emerald",
                badge: "Priorité"
              },
              {
                title: "Commerçants",
                description: "Gérer les commerces et imports CSV",
                icon: Building2,
      href: "/admin/commercants",
                color: "blue",
                count: stats.commercants
              },
              {
                title: "Messages",
                description: "Consulter les messages de contact",
                icon: MessageSquare,
                href: "/admin/messages",
                color: "purple",
                count: stats.unreadMessages,
                notification: stats.unreadMessages > 0
              },
              {
                title: "Pages",
                description: "Créer et modifier les pages",
                icon: FileText,
      href: "/admin/pages",
                color: "orange",
                count: stats.pages
    },
    {
      title: "Utilisateurs",
                description: "Gérer les comptes administrateurs",
      icon: Users,
      href: "/admin/users",
                color: "red",
                count: stats.users
              },
              {
                title: "Configuration",
                description: "Paramètres du site et réseaux sociaux",
                icon: Settings,
                href: "/admin/settings",
                color: "gray",
                badge: "Nouveau"
              },
              {
                title: "Pages Légales",
                description: "Mentions légales et confidentialité",
                icon: FileText,
                href: "/admin/pages",
                color: "indigo",
                badge: "RGPD"
              },
              {
                title: "Informations Contact",
                description: "Gérer les coordonnées et horaires",
                icon: Phone,
                href: "/admin/contact-info",
                color: "blue",
                badge: "Nouveau"
              }
            ].map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden">
                  {action.notification && (
                    <div className="absolute top-3 right-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                  )}
                  <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-xl bg-${action.color}-100 group-hover:scale-110 transition-transform duration-300`}>
                        <action.icon className={`h-6 w-6 text-${action.color}-600`} />
                      </div>
                      <div className="flex items-center gap-2">
                        {action.badge && (
                          <Badge variant="secondary" className="text-xs">
                            {action.badge}
                          </Badge>
                        )}
                        {action.count !== undefined && (
                          <Badge variant="outline" className="text-xs">
                            {action.count}
                          </Badge>
                        )}
                      </div>
          </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                      {action.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {action.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button asChild className="w-full group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                      <Link href={action.href} className="flex items-center justify-center gap-2">
                        Accéder
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Activité récente et informations système */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activité récente */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-emerald-600" />
                  Activité récente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'commercant' ? 'bg-emerald-500' :
                        activity.type === 'message' ? 'bg-blue-500' :
                        activity.type === 'page' ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                        <p className="text-xs text-gray-500">Il y a {activity.time}</p>
        </div>
      </div>
        ))}
      </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Informations système */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-emerald-600" />
                  Informations système
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Base de données</span>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                      PostgreSQL Local
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Authentification</span>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      JWT + bcryptjs
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Version</span>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      v2.0.0
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Statut</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-green-700">En ligne</span>
        </div>
      </div>
          </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Raccourcis rapides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-emerald-600" />
                Raccourcis utiles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Ajouter un commerçant", href: "/admin/commercants", icon: "➕" },
                  { label: "Créer une page", href: "/admin/pages", icon: "📄" },
                  { label: "Voir les messages", href: "/admin/messages", icon: "💬" },
                  { label: "Paramètres site", href: "/admin/settings", icon: "⚙️" }
                ].map((shortcut, index) => (
                  <Button
                    key={index}
                    asChild
                    variant="ghost"
                    className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    <Link href={shortcut.href}>
                      <span className="text-2xl">{shortcut.icon}</span>
                      <span className="text-xs text-center">{shortcut.label}</span>
                    </Link>
                  </Button>
                ))}
        </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}