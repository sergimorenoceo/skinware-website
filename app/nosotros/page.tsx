"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"
import { AnimatedSection } from "@/components/animated-section"
import { AwardIcon, TargetIcon, LightbulbIcon, LinkedinIcon, TwitterIcon, MailIcon } from "@/components/icons"

const coFounders = [
  {
    name: "Lucio Machado",
    role: "Co-Fundador & Director General",
    image: "/lucio-machado-ceo-portrait.jpg",
    description: "Visionario en la fusión de tecnología y cosmética.",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "lucio@skinware.com",
    },
  },
  {
    name: "Sergi Moreno",
    role: "Co-Fundador & Director General",
    age: 33,
    image: "/sergi-moreno-ceo-portrait.jpg",
    description: "Experto en operaciones y estrategia empresarial. Estilo sofisticado y visión disruptiva.",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "sergi@skinware.com",
    },
  },
]

const executives = [
  {
    name: "Alexandra Leiva",
    role: "Directora de Marca y Experiencia",
    title: "CMO",
    image: "/alexandra-leiva-cmo-portrait.jpg",
    description: "El alma creativa detrás de la imagen de Skinware.",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "alexandra@skinware.com",
    },
  },
  {
    name: "Marc Masip",
    role: "Director de Negocio y Finanzas",
    title: "CFO",
    image: "/marc-masip-cfo-portrait.jpg",
    description: "Estrategia de crecimiento y expansión global.",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "marc@skinware.com",
    },
  },
  {
    name: "Javier Merlin",
    role: "Director de Innovación Tecnológica",
    title: "CTO",
    image: "/javier-merlin-cto-portrait.jpg",
    description: "Responsable de la integración de datos e I+D.",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "javier@skinware.com",
    },
  },
]

const values = [
  {
    icon: TargetIcon,
    title: "Misión",
    description:
      "Revolucionar la industria cosmética a través de la personalización impulsada por datos, ofreciendo productos que se adaptan perfectamente a las necesidades individuales de cada piel.",
  },
  {
    icon: LightbulbIcon,
    title: "Visión",
    description:
      "Ser la marca líder mundial en cosmética personalizada, donde cada producto es tan único como la persona que lo usa.",
  },
  {
    icon: AwardIcon,
    title: "Valores",
    description:
      "Innovación constante, sostenibilidad, transparencia en nuestros ingredientes y un compromiso inquebrantable con la excelencia científica.",
  },
]

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section - Animated */}
        <section className="py-24 bg-gradient-to-b from-secondary/20 to-background">
          <div className="container mx-auto px-6">
            <AnimatedSection className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium tracking-wider uppercase mb-6">
                Quiénes Somos
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
                Unidos por una visión común
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Desde Tarragona, transformamos digitalmente la excelencia química para ofrecerte productos cosméticos
                personalizados que tu piel realmente necesita.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Mission, Vision, Values - Staggered animations */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <AnimatedSection key={index} delay={index * 150}>
                  <div className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story - Animated with direction */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection direction="left" className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="/modern-cosmetics-laboratory-with-high-tech-equipme.jpg"
                    alt="Laboratorio Skinware en Tarragona"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl">
                  <p className="font-serif text-3xl">2024</p>
                  <p className="text-sm opacity-80">Fundación</p>
                </div>
              </AnimatedSection>
              <AnimatedSection direction="right" delay={200}>
                <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium tracking-wider uppercase mb-6">
                  Nuestra Historia
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 text-balance">
                  De la tradición química a la revolución digital
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Skinware nace en Tarragona, una región con una rica tradición en la industria química. Nuestros
                    fundadores vieron la oportunidad de fusionar esta experiencia con las últimas tecnologías en
                    inteligencia artificial y ciencia de datos.
                  </p>
                  <p>
                    El resultado es una nueva forma de entender la cosmética: productos que no solo son efectivos, sino
                    que están diseñados específicamente para cada persona, basándose en análisis precisos de las
                    necesidades individuales de cada piel.
                  </p>
                  <p>
                    Hoy, continuamos innovando y ampliando las fronteras de lo posible en el cuidado de la piel, siempre
                    manteniendo nuestro compromiso con la calidad, la sostenibilidad y la excelencia científica.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Leadership - Co-Founders - Animated sections */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <AnimatedSection className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium tracking-wider uppercase mb-4">
                Liderazgo
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance">Dirección Ejecutiva</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Liderazgo compartido de la visión y las operaciones de Skinware.
              </p>
            </AnimatedSection>

            {/* Co-Founders - Same Level */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
              {coFounders.map((founder, index) => (
                <AnimatedSection key={index} delay={index * 150}>
                  <div className="group bg-card rounded-3xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300">
                    <div className="aspect-square overflow-hidden relative">
                      <img
                        src={founder.image || "/placeholder.svg"}
                        alt={founder.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Social overlay that appears on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                        <div className="flex gap-4">
                          <a
                            href={founder.socials.linkedin}
                            className="w-10 h-10 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <LinkedinIcon className="w-5 h-5" />
                          </a>
                          <a
                            href={founder.socials.twitter}
                            className="w-10 h-10 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <TwitterIcon className="w-5 h-5" />
                          </a>
                          <a
                            href={`mailto:${founder.socials.email}`}
                            className="w-10 h-10 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <MailIcon className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 text-center">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                        Co-CEO
                      </span>
                      <h3 className="font-serif text-2xl text-foreground mb-1">{founder.name}</h3>
                      <p className="text-sm text-primary mb-3">{founder.role}</p>
                      <p className="text-sm text-muted-foreground">{founder.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Executive Team */}
            <AnimatedSection className="text-center mb-12">
              <h3 className="font-serif text-2xl text-foreground">Equipo Directivo Especializado</h3>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {executives.map((exec, index) => (
                <AnimatedSection key={index} delay={index * 100}>
                  <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300">
                    <div className="aspect-[3/4] overflow-hidden bg-muted relative">
                      <img
                        src={exec.image || "/placeholder.svg"}
                        alt={exec.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Social overlay that appears on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                        <div className="flex gap-3">
                          <a
                            href={exec.socials.linkedin}
                            className="w-9 h-9 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <LinkedinIcon className="w-4 h-4" />
                          </a>
                          <a
                            href={exec.socials.twitter}
                            className="w-9 h-9 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <TwitterIcon className="w-4 h-4" />
                          </a>
                          <a
                            href={`mailto:${exec.socials.email}`}
                            className="w-9 h-9 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            <MailIcon className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium mb-3">
                        {exec.title}
                      </span>
                      <h4 className="font-serif text-xl text-foreground mb-1">{exec.name}</h4>
                      <p className="text-sm text-primary mb-2">{exec.role}</p>
                      <p className="text-sm text-muted-foreground">{exec.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
