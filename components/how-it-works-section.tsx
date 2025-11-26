"use client"

import { AnimatedSection } from "./animated-section"
import { ScanIcon, BrainIcon, SparklesIcon } from "@/components/icons"

const steps = [
  {
    number: "01",
    title: "Análisis",
    description:
      "Responde unas preguntas sobre tu piel, estilo de vida y objetivos. Nuestro sistema recopila datos clave para entenderte.",
    icon: ScanIcon,
  },
  {
    number: "02",
    title: "Diagnóstico IA",
    description:
      "Nuestra inteligencia artificial procesa tu información y genera un perfil dermatológico único basado en ciencia de datos.",
    icon: BrainIcon,
  },
  {
    number: "03",
    title: "Rutina Personalizada",
    description:
      "Recibe recomendaciones de productos y una rutina diseñada específicamente para las necesidades de tu piel.",
    icon: SparklesIcon,
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <AnimatedSection direction="up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">Proceso</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-foreground">Cómo Funciona</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Tres simples pasos para descubrir la rutina perfecta para tu piel
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number} direction="up" delay={index * 150} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-full h-[2px] bg-gradient-to-r from-primary/40 to-transparent" />
              )}

              <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 relative z-10">
                <span className="text-6xl font-serif text-primary/20 absolute top-4 right-6">{step.number}</span>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection direction="up" delay={500} className="text-center mt-12">
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors">
            Comenzar Mi Diagnóstico
          </button>
        </AnimatedSection>
      </div>
    </section>
  )
}
