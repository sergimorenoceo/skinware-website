import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Playfair_Display, Geist_Mono } from "next/font/google"
import { GoogleAnalytics } from "@/components/google-analytics"
import { CookieBanner } from "@/components/cookie-banner"
import "./globals.css"

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://skinware.es"

export const metadata: Metadata = {
  title: "Skinware | Reescribiendo el código de la belleza",
  description:
    "Skinware fusiona la cosmética de lujo con la ciencia de datos y la tecnología. Descubre productos personalizados para tu piel.",
  keywords: ["cosmética personalizada", "skincare", "tecnología belleza", "Tarragona", "clean beauty", "skincare IA"],
  authors: [{ name: "Skinware" }],
  creator: "Skinware",
  publisher: "Skinware",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: baseUrl,
    siteName: "Skinware",
    title: "Skinware | Reescribiendo el código de la belleza",
    description:
      "Skinware fusiona la cosmética de lujo con la ciencia de datos y la tecnología. Descubre productos personalizados para tu piel.",
    images: [
      {
        url: `${baseUrl}/luxury-skincare-cosmetic-products-with-soft-lighti.jpg`,
        width: 1200,
        height: 630,
        alt: "Skinware - Cosmética Personalizada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skinware | Reescribiendo el código de la belleza",
    description:
      "Skinware fusiona la cosmética de lujo con la ciencia de datos y la tecnología. Descubre productos personalizados para tu piel.",
    images: [`${baseUrl}/luxury-skincare-cosmetic-products-with-soft-lighti.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
      </head>
      <body className={`${montserrat.variable} ${playfair.variable} ${geistMono.variable} font-sans antialiased`}>
        <GoogleAnalytics />
        {children}
        <CookieBanner />
      </body>
    </html>
  )
}
