import { IncidentManager } from "@/components/admin/incident-manager"
import { AdminLayout } from "@/components/layout/admin-layout"

export default function IncidentsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Incident Management</h1>
          <p className="text-slate-600">Document and track justice-related incidents</p>
        </div>
        <IncidentManager />
      </div>
    </AdminLayout>
  )
}
