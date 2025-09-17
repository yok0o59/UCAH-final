import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, X, Eye } from "lucide-react"

const demandes = [
  {
    id: 1,
    businessName: "Restaurant Le Petit Bistrot",
    owner: "Antoine Rousseau",
    category: "Restaurant",
    email: "antoine@petitbistrot.fr",
    phone: "03 28 47 XX XX",
    submitDate: "28/02/2024",
    status: "En attente",
  },
  {
    id: 2,
    businessName: "Épicerie Bio Santé",
    owner: "Claire Moreau",
    category: "Épicerie",
    email: "claire@biosante.fr",
    phone: "03 28 48 XX XX",
    submitDate: "26/02/2024",
    status: "En attente",
  },
  {
    id: 3,
    businessName: "Garage Moderne",
    owner: "Michel Durand",
    category: "Automobile",
    email: "michel@garagemoderne.fr",
    phone: "03 28 49 XX XX",
    submitDate: "25/02/2024",
    status: "En cours de révision",
  },
]

export function DemandesTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom du commerce</TableHead>
            <TableHead>Propriétaire</TableHead>
            <TableHead>Catégorie</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Date de soumission</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="w-[150px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {demandes.map((demande) => (
            <TableRow key={demande.id}>
              <TableCell className="font-medium">{demande.businessName}</TableCell>
              <TableCell>{demande.owner}</TableCell>
              <TableCell>
                <Badge variant="outline">{demande.category}</Badge>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div>{demande.email}</div>
                  <div className="text-gray-500">{demande.phone}</div>
                </div>
              </TableCell>
              <TableCell>{demande.submitDate}</TableCell>
              <TableCell>
                <Badge variant="secondary">{demande.status}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="default">
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="destructive">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
