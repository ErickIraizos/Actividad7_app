"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LogOut, Plus, Bell } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { AppointmentForm } from "./appointment-form"
import { AppointmentsHistory } from "./appointments-history"
import { NotificationsPanel } from "./notifications-panel"
import { NotificationSetup } from "./notification-setup"
import { RealTimeClock } from "./real-time-clock" // imported real-time clock component
import { NotificationPopup } from "./notification-popup" // imported notification popup component

export function Dashboard() {
  const [showForm, setShowForm] = useState(false)
  const { user, logout } = useAuth()
  const [showNotificationPopup, setShowNotificationPopup] = useState(false)
  const [popupAppointment, setPopupAppointment] = useState<any>(null)

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
    }
  }

  const showAlarmNotification = (appointment: any) => {
    setPopupAppointment(appointment)
    setShowNotificationPopup(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-900">Sistema de Reservas</h1>
              <p className="text-sm text-muted-foreground">Bienvenido, {user?.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <NotificationsPanel />
              <Button variant="outline" size="sm" onClick={() => setShowForm(!showForm)}>
                <Plus className="h-4 w-4 mr-2" />
                {showForm ? "Ver Historial" : "Nueva Cita"}
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-6">
          <RealTimeClock />

          <NotificationSetup onAlarmNotification={showAlarmNotification} />

          {/* Notificación de recordatorio */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-blue-800">
                <Bell className="h-5 w-5" />
                <span className="font-medium">Recordatorios Activos</span>
              </div>
              <p className="text-sm text-blue-600 mt-1">
                Recibirás notificaciones 15 minutos antes de cada cita programada.
              </p>
            </CardContent>
          </Card>

          {/* Formulario o Historial */}
          {showForm ? <AppointmentForm onSuccess={() => setShowForm(false)} /> : <AppointmentsHistory />}
        </div>
      </main>

      <NotificationPopup
        isVisible={showNotificationPopup}
        onClose={() => setShowNotificationPopup(false)}
        appointment={popupAppointment}
      />
    </div>
  )
}
