"use client"

import Link from "next/link"
import { ArrowLeft, Clock, Calendar, Twitter, Linkedin, Facebook } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"

interface BlogArticleProps {
  slug: string
}

// Mock article data
const articles: Record<string, any> = {
  "guia-completa-vitamina-c": {
    title: "Guía Completa: Todo lo que necesitas saber sobre la Vitamina C",
    excerpt: "Descubre por qué la vitamina C es el antioxidante estrella en skincare.",
    category: "ingredientes",
    image: "/placeholder.svg?key=h3jjx",
    readTime: 8,
    date: "2025-01-15",
    author: "Dra. María García",
    content: `
## ¿Por qué la Vitamina C es tan importante?

La vitamina C, también conocida como ácido ascórbico, es uno de los antioxidantes más estudiados y efectivos en el mundo del skincare. Su capacidad para neutralizar los radicales libres la convierte en un ingrediente esencial para prevenir el envejecimiento prematuro.

### Beneficios principales

1. **Acción antioxidante**: Protege la piel del daño causado por los rayos UV y la contaminación.
2. **Estimula el colágeno**: Esencial para mantener la firmeza y elasticidad de la piel.
3. **Ilumina el tono**: Reduce la hiperpigmentación y las manchas oscuras.
4. **Efecto antiinflamatorio**: Ayuda a calmar rojeces e irritaciones.

### ¿Qué concentración elegir?

Para principiantes, recomendamos empezar con concentraciones del 10-15%. Una vez que tu piel se haya acostumbrado, puedes aumentar gradualmente hasta el 20%.

> **Tip de experto**: La vitamina C es más estable cuando se combina con vitamina E y ácido ferúlico.

### Cómo incorporarla en tu rutina

La vitamina C funciona mejor por la mañana, ya que potencia la protección solar. Aplícala después de limpiar y tonificar, antes de tu hidratante y SPF.

### Precauciones

- Guarda tu sérum de vitamina C en un lugar fresco y oscuro
- Si notas que se vuelve marrón, ha oxidado y debes reemplazarlo
- Introduce el producto gradualmente para evitar irritaciones
    `,
  },
}

const defaultArticle = {
  title: "Artículo de Skincare",
  excerpt: "Contenido sobre skincare y cuidado de la piel.",
  category: "consejos",
  image: "/placeholder.svg?key=y9pjh",
  readTime: 5,
  date: "2025-01-01",
  author: "Equipo Skinware",
  content: `
## Introducción

Este es un artículo sobre skincare y cuidado de la piel. Aquí encontrarás consejos útiles y recomendaciones de expertos.

### Contenido principal

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

### Conclusión

Esperamos que este artículo te haya sido útil. No olvides consultar nuestros otros artículos para más consejos de skincare.
  `,
}

export function BlogArticle({ slug }: BlogArticleProps) {
  const article = articles[slug] || defaultArticle

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <article className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 -mt-32 relative z-10">
        <AnimatedSection direction="up" className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al blog
          </Link>

          {/* Header */}
          <div className="bg-card rounded-2xl border border-border p-8 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="secondary" className="capitalize">
                {article.category}
              </Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.readTime} min de lectura
              </span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4 text-balance">{article.title}</h1>

            <p className="text-muted-foreground text-lg mb-6">{article.excerpt}</p>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-medium text-sm">
                    {article.author
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{article.author}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(article.date)}
                  </p>
                </div>
              </div>

              {/* Share buttons */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground mr-2">Compartir:</span>
                <Button variant="ghost" size="icon" className="rounded-full h-9 w-9">
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full h-9 w-9">
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full h-9 w-9">
                  <Facebook className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div
              className="text-foreground [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:font-medium [&_h3]:text-xl [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:text-muted-foreground [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:text-muted-foreground [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground [&_blockquote]:my-6 [&_strong]:text-foreground [&_strong]:font-medium"
              dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, "<br/>") }}
            />
          </div>

          {/* CTA */}
          <div className="mt-12 bg-primary/5 rounded-2xl p-8 text-center">
            <h3 className="font-serif text-2xl text-foreground mb-4">
              ¿Quieres encontrar los productos perfectos para ti?
            </h3>
            <p className="text-muted-foreground mb-6">
              Nuestro diagnóstico IA analizará tu piel y te recomendará una rutina personalizada.
            </p>
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/diagnostico">Hacer diagnóstico gratuito</Link>
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </article>
  )
}
