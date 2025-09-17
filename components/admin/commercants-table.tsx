import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const commercants = [
  {
    id: 1,
    name: "Boulangerie Martin",
    owner: "Jean Martin",
    category: "Boulangerie",
    status: "Actif",
    joinDate: "15/01/2024",
  },
  {
    id: 2,
    name: "Pharmacie Centrale",
    owner: "Marie Dubois",
    category: "Pharmacie",
    status: "Actif",
    joinDate: "22/01/2024",
  },
  {
    id: 3,
    name: "Restaurant Le Flamand",
    owner: "Pierre Lefebvre",
    category: "Restaurant",
    status: "Inactif",
    joinDate: "08/02/2024",
  },
  {
    id: 4,
    name: "Coiffure Élégance",
    owner: "Sophie Moreau",
    category: "Coiffure",
    status: "Actif",
    joinDate: "12/02/2024",
  },
]

export function CommercantsTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom du commerce</TableHead>
            <TableHead>Propriétaire</TableHead>
            <TableHead>Catégorie</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date d'adhésion</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {commercants.map((commercant) => (
            <TableRow key={commercant.id}>
              <TableCell className="font-medium">{commercant.name}</TableCell>
              <TableCell>{commercant.owner}</TableCell>
              <TableCell>
                <Badge variant="outline">{commercant.category}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={commercant.status === "Actif" ? "default" : "secondary"}>{commercant.status}</Badge>
              </TableCell>
              <TableCell>{commercant.joinDate}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="w-4 h-4 mr-2" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
