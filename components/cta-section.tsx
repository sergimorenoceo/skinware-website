"use client"

import Link from "next/link"
import { ArrowRightIcon, SparklesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection direction="up" className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <SparklesIcon className="w-4 h-4" />
            <span className="text-sm font-medium">Diagnóstico gratuito</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
            Descubre tu rutina perfecta con IA
          </h2>

          <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto text-pretty">
            Nuestro algoritmo analiza tu tipo de piel, estilo de vida y objetivos para crear una rutina personalizada
            respaldada por ciencia de datos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="group text-base px-8 py-6" asChild>
              <Link href="/diagnostico">
                Iniciar diagnóstico
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 bg-transparent" asChild>
              <Link href="/contacto">Hablar con un experto</Link>
            </Button>
          </div>

          <p className="text-muted-foreground/60 text-sm mt-6">Sin compromiso. Resultados en menos de 2 minutos.</p>
        </AnimatedSection>
      </div>
    </section>
  )
}
