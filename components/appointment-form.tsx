"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Clock } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { db } from "@/lib/firebase"

interface AppointmentFormProps {
  onSuccess: () => void
}

export function AppointmentForm({ onSuccess }: AppointmentFormProps) {
  const [date, setDate] = useState<Date>()
  const [time, setTime] = useState("")
  const [reason, setReason] = useState("")
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!date || !time || !reason || !user) return

    setLoading(true)

    try {
      // Combinar fecha y hora
      const [hours, minutes] = time.split(":")
      const appointmentDateTime = new Date(date)
      appointmentDateTime.setHours(Number.parseInt(hours), Number.parseInt(minutes))

      // Guardar en Firestore
      await addDoc(collection(db, "appointments"), {
        userId: user.uid,
        userEmail: user.email,
        date: appointmentDateTime,
        reason: reason,
        status: "scheduled",
        createdAt: serverTimestamp(),
      })

      toast({
        title: "¡Cita reservada!",
        description: `Tu cita ha sido programada para el ${format(appointmentDateTime, "PPP", { locale: es })} a las ${time}`,
      })

      // Limpiar formulario
      setDate(undefined)
      setTime("")
      setReason("")
      onSuccess()
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo reservar la cita. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Reservar Nueva Cita
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Selecciona la fecha, hora y motivo de tu cita
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Fecha</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal h-11", !date && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP", { locale: es }) : "Selecciona una fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                    className="rounded-md border"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-3">
              <Label htmlFor="time" className="text-sm font-medium">
                Hora
              </Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="pl-10 h-11"
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="reason" className="text-sm font-medium">
                Motivo de la cita
              </Label>
              <Textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe el motivo de tu cita..."
                className="min-h-[100px] resize-none"
                required
              />
            </div>

            <Button type="submit" className="w-full h-11 font-medium" disabled={loading || !date || !time || !reason}>
              {loading ? "Reservando..." : "Reservar Cita"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
