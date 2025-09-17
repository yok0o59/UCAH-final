import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/components/providers/auth-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookieBanner } from "@/components/cookie-banner"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hazebrouck Commerce",
  description: "Découvrez les commerçants d'Hazebrouck",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
                <AuthProvider>
                  <div className="min-h-screen flex flex-col">
                    <Header />
                    <main className="flex-1 pt-20">{children}</main>
                    <Footer />
                  </div>
                  <CookieBanner />
                  <Toaster />
                </AuthProvider>
      </body>
    </html>
  )
}
