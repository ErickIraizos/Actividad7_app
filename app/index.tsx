"use client"

import { useAuth } from "@/hooks/use-auth"
import { AuthForm } from "@/components/auth-form"
import { Dashboard } from "@/components/dashboard"
import { Toaster } from "@/components/ui/toaster"
import { View, Text, ActivityIndicator } from 'react-native';

export default function Home() {
  const { user, loading } = useAuth()

  console.log("[v0] Estado de la aplicación:", { user: user?.email || "No logueado", loading })

  if (loading) {
    console.log("[v0] Mostrando pantalla de carga")
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ marginTop: 8, color: '#6b7280' }}>Cargando...</Text>
      </View>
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
