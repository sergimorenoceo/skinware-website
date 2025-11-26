"use client"

import { SparklesIcon, DatabaseIcon, HeartIcon, LeafIcon } from "@/components/icons"
import { AnimatedSection } from "@/components/animated-section"

const features = [
  {
    icon: SparklesIcon,
    title: "Tecnología IA",
    description: "Algoritmos avanzados que analizan tu piel para crear fórmulas únicas.",
  },
  {
    icon: DatabaseIcon,
    title: "Ciencia de Datos",
    description: "Investigación basada en miles de análisis dermatológicos.",
  },
  {
    icon: LeafIcon,
    title: "Clean Beauty",
    description: "Ingredientes naturales y sostenibles de la más alta calidad.",
  },
  {
    icon: HeartIcon,
    title: "Personalización",
    description: "Cada producto adaptado a las necesidades únicas de tu piel.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium tracking-wider uppercase mb-4">
            Nuestra Filosofía
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground text-balance">
            Donde la ciencia encuentra la belleza
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group bg-card p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-xl mb-3 text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
