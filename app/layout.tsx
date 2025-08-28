import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { NotificationSetup } from "@/components/notification-setup"

export const metadata: Metadata = {
  title: "Sistema de Reservas de Citas",
  description: "Gestiona tus citas médicas de manera fácil y eficiente",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <NotificationSetup />
      </body>
    </html>
  )
}
