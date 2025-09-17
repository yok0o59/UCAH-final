import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    type: "Nouvelle demande",
    description: "Restaurant Le Petit Bistrot a soumis une demande d'adhésion",
    time: "Il y a 2 heures",
    status: "pending",
  },
  {
    id: 2,
    type: "Commerçant approuvé",
    description: "Coiffure Moderne a été approuvé et ajouté à la plateforme",
    time: "Il y a 4 heures",
    status: "approved",
  },
  {
    id: 3,
    type: "Mise à jour profil",
    description: "Boulangerie Martin a mis à jour ses horaires d'ouverture",
    time: "Il y a 1 jour",
    status: "updated",
  },
  {
    id: 4,
    type: "Nouvelle demande",
    description: "Épicerie Bio Santé a soumis une demande d'adhésion",
    time: "Il y a 2 jours",
    status: "pending",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activité récente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-900">{activity.type}</h4>
                  <Badge
                    variant={
                      activity.status === "approved"
                        ? "default"
                        : activity.status === "pending"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {activity.status === "approved"
                      ? "Approuvé"
                      : activity.status === "pending"
                        ? "En attente"
                        : "Mis à jour"}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                <p className="text-xs text-gray-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
