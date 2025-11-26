"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { XIcon, CookieIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookie-consent")
    if (!cookieConsent) {
      const timer = setTimeout(() => setIsVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem(
      "cookie-consent",
      JSON.stringify({
        essential: true,
        analytics: true,
        marketing: true,
        timestamp: new Date().toISOString(),
      }),
    )
    setIsVisible(false)
  }

  const acceptEssential = () => {
    localStorage.setItem(
      "cookie-consent",
      JSON.stringify({
        essential: true,
        analytics: false,
        marketing: false,
        timestamp: new Date().toISOString(),
      }),
    )
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-card border border-border rounded-2xl shadow-xl p-6 relative">
          <button
            onClick={acceptEssential}
            className="absolute top-4 right-4 p-1 hover:bg-muted rounded-full transition-colors"
            aria-label="Cerrar"
          >
            <XIcon className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10 flex-shrink-0 hidden sm:flex">
              <CookieIcon className="w-6 h-6 text-primary" />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-foreground mb-2">Utilizamos cookies</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Usamos cookies para mejorar tu experiencia, analizar el tráfico y personalizar el contenido. Puedes
                aceptar todas las cookies o solo las esenciales.{" "}
                <Link href="/cookies" className="text-primary hover:underline">
                  Más información
                </Link>
              </p>

              <div className="flex flex-wrap gap-3">
                <Button onClick={acceptAll} className="rounded-full">
                  Aceptar todas
                </Button>
                <Button onClick={acceptEssential} variant="outline" className="rounded-full bg-transparent">
                  Solo esenciales
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
