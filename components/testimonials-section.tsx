"use client"

import { AnimatedSection } from "@/components/animated-section"
import { StarIcon } from "@/components/icons"

const testimonials = [
  {
    name: "María García",
    role: "Empresaria",
    image: "/professional-woman-portrait.jpg",
    rating: 5,
    text: "Skinware ha revolucionado mi rutina de skincare. El diagnóstico con IA fue increíblemente preciso y los productos recomendados han transformado mi piel en solo 8 semanas.",
  },
  {
    name: "Carlos Mendez",
    role: "Director Creativo",
    image: "/professional-man-portrait.jpg",
    rating: 5,
    text: "Como escéptico de la tecnología en belleza, Skinware me sorprendió. La combinación de ciencia de datos y clean beauty es exactamente lo que el mercado necesitaba.",
  },
  {
    name: "Laura Fernández",
    role: "Dermatóloga",
    image: "/female-doctor-portrait.jpg",
    rating: 5,
    text: "Recomiendo Skinware a mis pacientes. Su enfoque basado en datos complementa perfectamente el tratamiento dermatológico tradicional. Innovación real.",
  },
  {
    name: "Andrea Ruiz",
    role: "Influencer de Belleza",
    image: "/young-woman-influencer-portrait.jpg",
    rating: 5,
    text: "He probado cientos de marcas y Skinware destaca por su transparencia y efectividad. La personalización basada en IA es un game changer absoluto.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <AnimatedSection direction="up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase">Testimonios</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mt-3 mb-4">Lo que dicen nuestros clientes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Historias reales de personas que han transformado su piel con nuestra tecnología
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} direction={index % 2 === 0 ? "left" : "right"} delay={index * 100}>
              <div className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-foreground/80 leading-relaxed mb-6 flex-grow italic">"{testimonial.text}"</p>

                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
