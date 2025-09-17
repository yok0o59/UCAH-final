import { DemandesTable } from "@/components/admin/demandes-table"

export default function AdminDemandesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Demandes d'adhésion</h1>
        <p className="text-gray-600 mt-2">Gérez les demandes des nouveaux commerçants</p>
      </div>
      <DemandesTable />
    </div>
  )
}
