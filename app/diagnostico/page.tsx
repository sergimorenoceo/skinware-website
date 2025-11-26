import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DiagnosticoForm } from "@/components/diagnostico-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Diagnóstico de Piel con IA | Skinware",
  description:
    "Descubre tu rutina de skincare personalizada con nuestro diagnóstico de piel impulsado por inteligencia artificial.",
}

export default function DiagnosticoPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-gradient-to-b from-background via-secondary/5 to-background">
        <DiagnosticoForm />
      </main>
      <Footer />
    </>
  )
}
