"use client"

import { useState, useEffect } from "react"
import {
  type User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth"
import { auth } from "@/lib/firebase"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log("[v0] Configurando listener de autenticación")

    if (!auth) {
      console.error("[v0] Firebase Auth no está disponible")
      setLoading(false)
      return
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log(
        "[v0] Estado de autenticación cambió:",
        user ? `Usuario logueado: ${user.email}` : "Usuario no logueado",
      )
      setUser(user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      if (!auth) {
        throw new Error("Firebase Auth no está configurado correctamente")
      }

      console.log("[v0] Intentando iniciar sesión con:", email)
      console.log("[v0] Auth disponible:", !!auth)
      console.log("[v0] Auth config:", auth.config)

      const result = await signInWithEmailAndPassword(auth, email, password)
      console.log("[v0] Inicio de sesión exitoso:", result.user.uid)
      return result
    } catch (error: any) {
      console.error("[v0] Error al iniciar sesión:", error)
      console.error("[v0] Error code:", error.code)
      console.error("[v0] Error message:", error.message)

      let errorMessage = "Error desconocido"
      if (error.code === "auth/configuration-not-found") {
        errorMessage =
          "Error de configuración de Firebase. Verifica que Authentication esté habilitado en Firebase Console."
      } else if (error.code === "auth/user-not-found") {
        errorMessage = "No existe una cuenta con este correo electrónico"
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Contraseña incorrecta"
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Correo electrónico inválido"
      } else if (error.code === "auth/too-many-requests") {
        errorMessage = "Demasiados intentos fallidos. Intenta más tarde"
      } else if (error.message) {
        errorMessage = error.message
      }
      throw new Error(errorMessage)
    }
  }

  const signUp = async (email: string, password: string) => {
    try {
      if (!auth) {
        throw new Error("Firebase Auth no está configurado correctamente")
      }

      console.log("[v0] Intentando registrar usuario con:", email)
      console.log("[v0] Auth disponible:", !!auth)
      console.log("[v0] Auth config:", auth.config)

      const result = await createUserWithEmailAndPassword(auth, email, password)
      console.log("[v0] Registro exitoso:", result.user.uid)
      return result
    } catch (error: any) {
      console.error("[v0] Error al registrar:", error)
      console.error("[v0] Error code:", error.code)
      console.error("[v0] Error message:", error.message)

      let errorMessage = "Error desconocido"
      if (error.code === "auth/configuration-not-found") {
        errorMessage =
          "Error de configuración de Firebase. Verifica que Authentication esté habilitado en Firebase Console."
      } else if (error.code === "auth/email-already-in-use") {
        errorMessage = "Ya existe una cuenta con este correo electrónico"
      } else if (error.code === "auth/weak-password") {
        errorMessage = "La contraseña debe tener al menos 6 caracteres"
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Correo electrónico inválido"
      } else if (error.message) {
        errorMessage = error.message
      }
      throw new Error(errorMessage)
    }
  }

  const logout = async () => {
    try {
      console.log("[v0] Cerrando sesión")
      await signOut(auth)
      console.log("[v0] Sesión cerrada exitosamente")
    } catch (error) {
      console.error("[v0] Error al cerrar sesión:", error)
      throw error
    }
  }

  return {
    user,
    loading,
    signIn,
    signUp,
    logout,
  }
}
