"use client"

import { useEffect, useRef, useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { collection, query, where, onSnapshot } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/hooks/use-auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell } from "lucide-react"

interface NotificationSetupProps {
  onAlarmNotification?: (appointment: any) => void
}

export const sendImmediateNotification = (appointment: any, toast: any) => {
  if (typeof window !== "undefined" && (window as any).addVisualNotification) {
    ;(window as any).addVisualNotification({
      title: "Recordatorio Inmediato",
      message: `Tu cita "${appointment.reason}" está programada para ${new Date(appointment.date.seconds * 1000).toLocaleString()}`,
      type: "immediate",
    })
  }

  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Recordatorio de Cita", {
      body: `Recordatorio: Tu cita "${appointment.reason}" está programada para ${new Date(appointment.date.seconds * 1000).toLocaleString()}`,
      icon: "/favicon.ico",
      tag: appointment.id,
    })
  }

  toast({
    title: "¡Recordatorio Enviado!",
    description: `Notificación enviada para tu cita: "${appointment.reason}"`,
    duration: 5000,
  })
}

export function NotificationSetup({ onAlarmNotification }: NotificationSetupProps) {
  const { toast } = useToast()
  const { user } = useAuth()
  const notificationIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const notifiedAppointments = useRef<Set<string>>(new Set())
  const [notificationMinutes, setNotificationMinutes] = useState(5)

  useEffect(() => {
    if (!user) return

    const requestNotificationPermission = async () => {
      if ("Notification" in window) {
        const permission = await Notification.requestPermission()
        if (permission === "granted") {
          console.log("[v0] Permisos de notificación concedidos")
          toast({
            title: "Notificaciones activadas",
            description: "Recibirás recordatorios de tus citas próximas",
          })
        } else {
          console.log("[v0] Permisos de notificación denegados")
        }
      }
    }

    requestNotificationPermission()

    const setupAppointmentListener = () => {
      if (!user?.uid) return

      const appointmentsRef = collection(db, "appointments")
      const userAppointmentsQuery = query(
        appointmentsRef,
        where("userId", "==", user.uid),
        where("status", "==", "scheduled"),
      )

      const unsubscribe = onSnapshot(userAppointmentsQuery, (snapshot) => {
        const now = new Date()
        const appointments = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))

        appointments.forEach((appointment: any) => {
          const appointmentDate = appointment.date.toDate()
          const timeDiff = appointmentDate.getTime() - now.getTime()
          const minutesUntil = Math.floor(timeDiff / (1000 * 60))

          if (
            minutesUntil <= notificationMinutes &&
            minutesUntil >= 0 &&
            !notifiedAppointments.current.has(appointment.id)
          ) {
            notifiedAppointments.current.add(appointment.id)

            if (onAlarmNotification) {
              onAlarmNotification({
                reason: appointment.reason,
                date: appointmentDate,
                time: appointmentDate.toLocaleTimeString("es-ES", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              })
            }

            if (typeof window !== "undefined" && (window as any).addVisualNotification) {
              ;(window as any).addVisualNotification({
                title: "¡Cita Próxima!",
                message: `Tu cita "${appointment.reason}" es en ${minutesUntil} minutos`,
                type: "reminder",
              })
            }

            // Notificación del navegador
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("Recordatorio de Cita", {
                body: `Tu cita "${appointment.reason}" es en ${minutesUntil} minutos`,
                icon: "/favicon.ico",
                tag: appointment.id,
              })
            }

            // Toast notification
            toast({
              title: "¡Cita Próxima!",
              description: `Tu cita "${appointment.reason}" es en ${minutesUntil} minutos`,
              duration: 10000,
            })

            console.log(`[v0] Notificación enviada para cita: ${appointment.reason} en ${minutesUntil} minutos`)
          }
        })
      })

      return unsubscribe
    }

    const unsubscribe = setupAppointmentListener()

    notificationIntervalRef.current = setInterval(() => {
      console.log("[v0] Verificando citas próximas...")
    }, 60000) // Cada minuto

    return () => {
      if (unsubscribe) unsubscribe()
      if (notificationIntervalRef.current) {
        clearInterval(notificationIntervalRef.current)
      }
    }
  }, [user, toast, notificationMinutes, onAlarmNotification])

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Configuración de Notificaciones
        </CardTitle>
        <CardDescription>Configura cuándo recibir recordatorios de tus citas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm">Notificar con</span>
            <Select
              value={notificationMinutes.toString()}
              onValueChange={(value) => setNotificationMinutes(Number.parseInt(value))}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 minuto</SelectItem>
                <SelectItem value="5">5 minutos</SelectItem>
                <SelectItem value="10">10 minutos</SelectItem>
                <SelectItem value="15">15 minutos</SelectItem>
                <SelectItem value="30">30 minutos</SelectItem>
                <SelectItem value="60">1 hora</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm">de anticipación</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
