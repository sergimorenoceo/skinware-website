"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/30 via-background to-background" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="up" className="text-center lg:text-left">
            <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium tracking-wider uppercase mb-6">
              Clean Beauty & Technology
            </span>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-foreground text-balance">
              Reescribiendo el código de la <span className="text-primary italic">belleza</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
              Fusionamos la cosmética de lujo con la ciencia de datos para crear productos personalizados que tu piel
              realmente necesita.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 group"
                asChild
              >
                <Link href="/diagnostico">
                  Inicia tu diagnóstico
                  <ArrowRightIcon className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="rounded-full px-8 border-border hover:bg-accent bg-transparent"
              >
                <Link href="/nosotros">Descubre nuestra historia</Link>
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={200} className="relative pb-8 lg:pb-0">
            <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/luxury-skincare-cosmetic-products-with-soft-lighti.jpg"
                alt="Productos Skinware de cosmética de lujo"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>

            <AnimatedSection
              direction="up"
              delay={500}
              className="absolute bottom-12 left-4 lg:bottom-4 lg:left-4 hidden lg:block"
            >
              <div className="bg-card/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-border max-w-[220px]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-serif text-sm">AI</span>
                  </div>
                  <div>
                    <p className="font-medium text-xs text-foreground">Diagnóstico Inteligente</p>
                    <p className="text-[10px] text-muted-foreground">Análisis personalizado</p>
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Nuestra IA analiza tu piel para recomendarte los productos perfectos.
                </p>
              </div>
            </AnimatedSection>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
