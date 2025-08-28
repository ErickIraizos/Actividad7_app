"use client"

import { useAuth } from "@/hooks/use-auth"
import { AuthForm } from "@/components/auth-form"
import { Dashboard } from "@/components/dashboard"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  const { user, loading } = useAuth()

  console.log("[v0] Estado de la aplicación:", { user: user?.email || "No logueado", loading })

  if (loading) {
    console.log("[v0] Mostrando pantalla de carga")
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  console.log("[v0] Renderizando:", user ? "Dashboard" : "AuthForm")

  return (
    <>
      {user ? <Dashboard /> : <AuthForm />}
      <Toaster />
    </>
  )
}
