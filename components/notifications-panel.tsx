"use client"

import { useState, useEffect } from "react"
import { Bell, X, Clock, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Notification {
  id: string
  title: string
  message: string
  type: "reminder" | "immediate" | "info"
  timestamp: Date
  appointmentId?: string
}

interface NotificationsPanelProps {
  onAddNotification?: (notification: Omit<Notification, "id" | "timestamp">) => void
}

export function NotificationsPanel({ onAddNotification }: NotificationsPanelProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)

  // Función para agregar notificación
  const addNotification = (notification: Omit<Notification, "id" | "timestamp">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
    }
    setNotifications((prev) => [newNotification, ...prev])

    // Auto-remover después de 10 segundos para notificaciones inmediatas
    if (notification.type === "immediate") {
      setTimeout(() => {
        removeNotification(newNotification.id)
      }, 10000)
    }
  }

  // Función para remover notificación
  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  // Exponer la función addNotification globalmente
  useEffect(() => {
    // @ts-ignore
    window.addVisualNotification = addNotification
    return () => {
      // @ts-ignore
      delete window.addVisualNotification
    }
  }, [])

  const unreadCount = notifications.length

  return (
    <div className="relative">
      {/* Botón de notificaciones */}
      <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)} className="relative">
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </Badge>
        )}
      </Button>

      {/* Panel de notificaciones */}
      {isOpen && (
        <Card className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto z-50 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center justify-between">
              Notificaciones
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {notifications.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No hay notificaciones</p>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="p-3 border rounded-lg bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {notification.type === "reminder" && <Clock className="h-3 w-3 text-orange-500" />}
                        {notification.type === "immediate" && <Bell className="h-3 w-3 text-blue-500" />}
                        {notification.type === "info" && <Calendar className="h-3 w-3 text-green-500" />}
                        <Badge
                          variant={notification.type === "reminder" ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          {notification.type === "reminder"
                            ? "Recordatorio"
                            : notification.type === "immediate"
                              ? "Inmediata"
                              : "Info"}
                        </Badge>
                      </div>
                      <h4 className="text-sm font-medium truncate">{notification.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notification.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeNotification(notification.id)}
                      className="h-6 w-6 p-0 shrink-0"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
