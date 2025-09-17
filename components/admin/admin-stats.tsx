import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Store, Users, FileText, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Commerçants actifs",
    value: "24",
    change: "+2 ce mois",
    icon: Store,
    color: "text-emerald-600",
  },
  {
    title: "Demandes en attente",
    value: "8",
    change: "+3 cette semaine",
    icon: FileText,
    color: "text-blue-600",
  },
  {
    title: "Visiteurs uniques",
    value: "1,247",
    change: "+12% ce mois",
    icon: Users,
    color: "text-purple-600",
  },
  {
    title: "Taux de conversion",
    value: "3.2%",
    change: "+0.5% ce mois",
    icon: TrendingUp,
    color: "text-orange-600",
  },
]

export function AdminStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
