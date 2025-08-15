"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, FileText, MapPin, Calendar, Tag } from "lucide-react"

interface Incident {
  id: number
  title: string
  description: string
  location: string
  incident_date: string
  ritual_name: string
  ritual_color: string
  status: string
  created_at: string
}

export function IncidentManager() {
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchIncidents()
  }, [])

  const fetchIncidents = async () => {
    try {
      const response = await fetch("/api/incidents")
      const data = await response.json()
      setIncidents(data)
    } catch (error) {
      console.error("Error fetching incidents:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="animate-pulse">Loading incidents...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Recent Incidents</h2>
          <p className="text-slate-600">Manage and track justice-related incidents</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="mr-2 h-4 w-4" />
          New Incident
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {incidents.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-slate-400 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No incidents yet</h3>
              <p className="text-slate-600 text-center mb-4">
                Start documenting justice incidents to track and transform them through ritual practice.
              </p>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="mr-2 h-4 w-4" />
                Create First Incident
              </Button>
            </CardContent>
          </Card>
        ) : (
          incidents.map((incident) => (
            <Card key={incident.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{incident.title}</CardTitle>
                  <Badge variant={incident.status === "active" ? "default" : "secondary"} className="capitalize">
                    {incident.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 text-sm line-clamp-3">{incident.description}</p>

                <div className="flex items-center space-x-4 text-sm text-slate-500">
                  {incident.location && (
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {incident.location}
                    </div>
                  )}
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(incident.created_at).toLocaleDateString()}
                  </div>
                </div>

                {incident.ritual_name && (
                  <div className="flex items-center">
                    <Tag className="h-4 w-4 mr-2" style={{ color: incident.ritual_color }} />
                    <span className="text-sm font-medium" style={{ color: incident.ritual_color }}>
                      {incident.ritual_name}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
