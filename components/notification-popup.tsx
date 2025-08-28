"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, X, Clock, Calendar } from "lucide-react"

interface NotificationPopupProps {
  isVisible: boolean
  onClose: () => void
  appointment?: {
    reason: string
    date: Date
    time: string
  }
}

export function NotificationPopup({ isVisible, onClose, appointment }: NotificationPopupProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true)
      // Auto-close after 10 seconds
      const timer = setTimeout(() => {
        handleClose()
      }, 10000)
      return () => clearTimeout(timer)
    }
  }, [isVisible])

  const handleClose = () => {
    setIsAnimating(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        className={`transform transition-all duration-300 ${
          isAnimating ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <Card className="w-96 bg-white shadow-2xl border-2 border-orange-400">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Bell className="h-8 w-8 text-orange-500 animate-bounce" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-xl font-bold text-orange-600">¡RECORDATORIO DE CITA!</h3>
              </div>
              <Button variant="ghost" size="sm" onClick={handleClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-5 w-5 text-orange-600" />
                <span className="font-semibold text-orange-800">Tu cita está próxima:</span>
              </div>
              <p className="text-lg font-medium text-gray-800 mb-2">{appointment?.reason || "Cita programada"}</p>
              <div className="flex items-center gap-2 text-orange-700">
                <Clock className="h-4 w-4" />
                <span>
                  {appointment?.date ? appointment.date.toLocaleDateString("es-ES") : ""} a las{" "}
                  {appointment?.time || ""}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleClose} className="flex-1 bg-orange-500 hover:bg-orange-600">
                Entendido
              </Button>
              <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                Cerrar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
