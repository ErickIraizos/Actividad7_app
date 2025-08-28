"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, FileText, Trash2, Bell } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"
import { collection, query, where, onSnapshot, doc, deleteDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { sendImmediateNotification } from "./notification-setup"

interface Appointment {
  id: string
  date: Date
  reason: string
  status: "scheduled" | "completed" | "cancelled"
  createdAt: Date
}

export function AppointmentsHistory() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    if (!user) return

    const q = query(collection(db, "appointments"), where("userId", "==", user.uid))

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const appointmentsData: Appointment[] = []
      querySnapshot.forEach((doc) => {
        const data = doc.data()
        appointmentsData.push({
          id: doc.id,
          date: data.date.toDate(),
          reason: data.reason,
          status: data.status,
          createdAt: data.createdAt?.toDate() || new Date(),
        })
      })

      appointmentsData.sort((a, b) => b.date.getTime() - a.date.getTime())

      setAppointments(appointmentsData)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [user])

  const handleDelete = async (appointmentId: string) => {
    try {
      await deleteDoc(doc(db, "appointments", appointmentId))
      toast({
        title: "Cita eliminada",
        description: "La cita ha sido eliminada correctamente.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo eliminar la cita.",
        variant: "destructive",
      })
    }
  }

  const handleImmediateNotification = (appointment: Appointment) => {
    sendImmediateNotification(appointment, toast)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge variant="default">Programada</Badge>
      case "completed":
        return <Badge variant="secondary">Completada</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelada</Badge>
      default:
        return <Badge variant="outline">Desconocido</Badge>
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">Cargando historial...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Historial de Citas
        </CardTitle>
        <CardDescription>Todas tus citas programadas y pasadas</CardDescription>
      </CardHeader>
      <CardContent>
        {appointments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">No tienes citas programadas aún.</div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{format(appointment.date, "PPP", { locale: es })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{format(appointment.date, "HH:mm")}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(appointment.status)}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleImmediateNotification(appointment)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Bell className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(appointment.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
