// MIGRATION NOTE: This file has been updated for PostgreSQL migration
"use client"

import { useEffect, useState, useCallback } from "react"
import { useSupabase } from "@/lib/auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Store, Users, Plus, FileImage, Loader2, TrendingUp, Eye, Calendar } from "lucide-react"
import Link from "next/link"

interface Stats {
  commercants: number
  pages: number
  users: number
  publishedPages: number
  activeCommercants: number
}

interface RecentActivity {
  id: string
  type: "page" | "commercant" | "user"
  title: string
  action: string
  date: string
}

const StatCard = ({ title, value, icon: Icon, color, bgColor, subtitle, isLoading, trend }: any) => (
  <Card className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden group">
    <CardContent className="p-0">
      <div className={`${bgColor} p-4 relative overflow-hidden`}>
        <div className="flex items-center justify-between relative z-10">
          <div className={`p-3 rounded-full bg-white/20 backdrop-blur-sm`}>
            <Icon className={`w-6 h-6 text-white`} />
          </div>
          {trend && (
            <div className="flex items-center text-white/90 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              {trend}
            </div>
          )}
        </div>
        <div className="absolute -right-4 -top-4 opacity-10">
          <Icon className="w-20 h-20 text-white" />
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</h3>
        </div>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            <span className="text-gray-400">Chargement...</span>
          </div>
        ) : (
          <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
        )}
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </CardContent>
  </Card>
)

const QuickActionCard = ({ title, subtitle, icon: Icon, href, color, bgColor }: any) => (
  <Link href={href} className="block h-full">
    <Card className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 group h-full border-0 overflow-hidden">
      <CardContent className="p-6 flex flex-col items-center text-center justify-center h-full relative">
        <div
          className={`p-4 rounded-full ${bgColor} group-hover:scale-110 transition-transform duration-300 mb-4 relative z-10`}
        >
          <Icon className={`w-8 h-8 ${color}`} />
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-teal-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
        <div className="mt-auto">
          <Button
            variant="outline"
            size="sm"
            className="group-hover:bg-teal-500 group-hover:text-white group-hover:border-teal-500 transition-all"
          >
            Créer <Plus className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </CardContent>
    </Card>
  </Link>
)

const ManagementCard = ({ title, subtitle, count, icon: Icon, href, action, isLoading, description }: any) => (
  <Card className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full border-0">
    <CardHeader className="pb-4 border-b border-gray-100">
      <div className="flex items-start space-x-3">
        <div className="p-2 bg-teal-100 rounded-lg">
          <Icon className="w-5 h-5 text-teal-600" />
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg font-semibold text-gray-800">{title}</CardTitle>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>
      </div>
    </CardHeader>
    <CardContent className="flex-grow p-6">
      {isLoading ? (
        <div className="flex items-center space-x-2 mb-4">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          <span className="text-gray-500">Chargement...</span>
        </div>
      ) : (
        <div className="text-3xl font-bold text-teal-600 mb-2">{count}</div>
      )}
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <div className="mt-auto">
        <Button
          asChild
          variant="outline"
          className="w-full hover:bg-teal-500 hover:text-white hover:border-teal-500 transition-all"
        >
          <Link href={href}>
            <Eye className="w-4 h-4 mr-2" />
            {action}
          </Link>
        </Button>
      </div>
    </CardContent>
  </Card>
)

const RecentActivityCard = ({ activities, isLoading }: { activities: RecentActivity[]; isLoading: boolean }) => (
  <Card className="bg-white shadow-lg border-0">
    <CardHeader className="border-b border-gray-100">
      <CardTitle className="flex items-center text-lg font-semibold text-gray-800">
        <Calendar className="w-5 h-5 mr-2 text-teal-600" />
        Activité Récente
      </CardTitle>
    </CardHeader>
    <CardContent className="p-0">
      {isLoading ? (
        <div className="p-6 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-teal-600 mr-2" />
          <span className="text-gray-500">Chargement de l'activité...</span>
        </div>
      ) : activities.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
          <p>Aucune activité récente</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {activities.slice(0, 5).map((activity, index) => (
            <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div
                  className={`p-2 rounded-full ${
                    activity.type === "page"
                      ? "bg-blue-100"
                      : activity.type === "commercant"
                        ? "bg-green-100"
                        : "bg-purple-100"
                  }`}
                >
                  {activity.type === "page" ? (
                    <FileText className="w-4 h-4 text-blue-600" />
                  ) : activity.type === "commercant" ? (
                    <Store className="w-4 h-4 text-green-600" />
                  ) : (
                    <Users className="w-4 h-4 text-purple-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                  <p className="text-sm text-gray-500">{activity.action}</p>
                </div>
                <div className="text-xs text-gray-400">{activity.date}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </CardContent>
  </Card>
)

export default function AdminDashboard() {
  const { supabase, session, isLoading: authIsLoading } = useAuth()
  const [stats, setStats] = useState<Stats>({
    commercants: 0,
    pages: 0,
    users: 0,
    publishedPages: 0,
    activeCommercants: 0,
  })
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const fetchStats = useCallback(async () => {
    if (!supabase || !session) return

    setIsLoading(true)
    try {
      // Fetch all stats in parallel
      const [
        { count: commercantsCount },
        { count: pagesCount },
        { count: usersCount },
        { count: publishedPagesCount },
        { count: activeCommercantsCount },
      ] = [
        { count: 0 },
        { count: 0 },
        { count: 0 },
        { count: 0 },
        { count: 0 }
      ]
      
      // Récupérer les stats via API (PostgreSQL)
      try {
        const [commercantsRes, pagesRes, usersRes] = await Promise.all([
          fetch('/api/admin/commercants'),
          fetch('/api/admin/pages'),
          fetch('/api/admin/users')
        ])
        
        if (commercantsRes.ok) {
          const commercantsData = await commercantsRes.json()
          const commercants = Array.isArray(commercantsData) ? commercantsData : []
          commercantsCount = commercants.length
          activeCommercantsCount = commercants.filter((c: any) => c.statut === 'active').length
        }
        
        if (pagesRes.ok) {
          const pagesData = await pagesRes.json()
          const pages = pagesData.pages || []
          pagesCount = pages.length
          publishedPagesCount = pages.filter((p: any) => p.is_published).length
        }
        
        if (usersRes.ok) {
          const usersData = await usersRes.json()
          const users = usersData.users || []
          usersCount = users.length
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des stats:', error)
      }

      setStats({
        commercants: commercantsCount || 0,
        pages: pagesCount || 0,
        users: usersCount || 0,
        publishedPages: publishedPagesCount || 0,
        activeCommercants: activeCommercantsCount || 0,
      })

      // Activités récentes (simplifiées pour PostgreSQL)
      const recentPages: any[] = []
      const recentCommercants: any[] = []

      const activities: RecentActivity[] = []

      recentPages?.forEach((page) => {
        activities.push({
          id: page.id,
          type: "page",
          title: page.title,
          action: "Page créée",
          date: new Date(page.created_at).toLocaleDateString("fr-FR"),
        })
      })

      recentCommercants?.forEach((commercant) => {
        activities.push({
          id: commercant.id,
          type: "commercant",
          title: commercant.name,
          action: "Commerçant ajouté",
          date: new Date(commercant.created_at).toLocaleDateString("fr-FR"),
        })
      })

      // Sort by date
      activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setRecentActivities(activities)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }, [supabase, session])

  useEffect(() => {
    if (session && supabase) {
      fetchStats()
    }
  }, [session, supabase, fetchStats])

  if (authIsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-gray-600">Chargement du dashboard...</p>
        </div>
      </div>
    )
  }

  const statsCards = [
    {
      title: "Commerçants",
      value: stats.activeCommercants,
      subtitle: `${stats.commercants} au total`,
      icon: Store,
      color: "text-teal-600",
      bgColor: "bg-gradient-to-br from-teal-500 to-teal-600",
      isLoading,
      trend: "+2 ce mois",
    },
    {
      title: "Pages",
      value: stats.publishedPages,
      subtitle: `${stats.pages} au total`,
      icon: FileImage,
      color: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
      isLoading,
      trend: "+1 cette semaine",
    },
    {
      title: "Administrateurs",
      value: stats.users,
      subtitle: "Utilisateurs actifs",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-600",
      isLoading,
    },
  ]

  const quickActions = [
    {
      title: "Nouvelle Page",
      subtitle: "Créer du contenu",
      icon: FileText,
      href: "/admin/pages",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Nouveau Commerçant",
      subtitle: "Ajouter un membre",
      icon: Store,
      href: "/admin/commercants",
      color: "text-teal-600",
      bgColor: "bg-teal-100",
    },
    {
      title: "Nouvel Admin",
      subtitle: "Gérer les accès",
      icon: Users,
      href: "/admin/users",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const managementSections = [
    {
      title: "Commerçants",
      subtitle: "Gestion des membres",
      count: stats.commercants,
      icon: Store,
      href: "/admin/commercants",
      action: "Voir tous",
      isLoading,
      description: `${stats.activeCommercants} actifs sur ${stats.commercants} total`,
    },
    {
      title: "Pages & Contenu",
      subtitle: "Gestion du site",
      count: stats.pages,
      icon: FileImage,
      href: "/admin/pages",
      action: "Gérer",
      isLoading,
      description: `${stats.publishedPages} publiées sur ${stats.pages} total`,
    },
    {
      title: "Utilisateurs",
      subtitle: "Gestion des accès",
      count: stats.users,
      icon: Users,
      href: "/admin/users",
      action: "Administrer",
      isLoading,
      description: "Administrateurs du système",
    },
  ]

  return (
    <div className="space-y-8 bg-gray-50 min-h-screen -m-6 p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border-0 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
            <p className="text-gray-600 mt-2">
              Bienvenue, {session?.user?.user_metadata?.name || session?.user?.email || "Admin"} !
            </p>
            <p className="text-sm text-gray-500 mt-1">Voici un aperçu de l'activité de votre plateforme commerce.</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Dernière mise à jour</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date().toLocaleDateString("fr-FR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Actions Rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <QuickActionCard key={index} {...action} />
          ))}
        </div>
      </div>

      {/* Management and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Gestion du Contenu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {managementSections.map((section, index) => (
              <ManagementCard key={index} {...section} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Activité</h2>
          <RecentActivityCard activities={recentActivities} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
