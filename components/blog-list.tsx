"use client"

import { useState } from "react"
import Link from "next/link"
import { Clock, ArrowRight, Search } from "@/components/icons"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/animated-section"
import { cn } from "@/lib/utils"

type Category = "all" | "ingredientes" | "rutinas" | "tendencias" | "consejos"

interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  category: Exclude<Category, "all">
  image: string
  readTime: number
  date: string
  featured?: boolean
}

const posts: BlogPost[] = [
  {
    id: "1",
    slug: "guia-completa-vitamina-c",
    title: "Guía Completa: Todo lo que necesitas saber sobre la Vitamina C",
    excerpt:
      "Descubre por qué la vitamina C es el antioxidante estrella en skincare, cómo elegir el producto adecuado y cómo incorporarlo en tu rutina diaria.",
    category: "ingredientes",
    image: "/blog-vitamin-c-guide.jpg",
    readTime: 8,
    date: "2025-01-15",
    featured: true,
  },
  {
    id: "2",
    slug: "retinol-vs-bakuchiol",
    title: "Retinol vs Bakuchiol: ¿Cuál es mejor para ti?",
    excerpt:
      "Analizamos las diferencias entre estos dos activos anti-edad y te ayudamos a elegir el más adecuado según tu tipo de piel.",
    category: "ingredientes",
    image: "/blog-retinol-vs-bakuchiol.jpg",
    readTime: 6,
    date: "2025-01-12",
  },
  {
    id: "3",
    slug: "rutina-perfecta-piel-grasa",
    title: "La rutina perfecta para piel grasa: paso a paso",
    excerpt:
      "Control de brillos, poros minimizados y una piel equilibrada. Te enseñamos cómo conseguirlo con los productos adecuados.",
    category: "rutinas",
    image: "/blog-oily-skin-routine.jpg",
    readTime: 7,
    date: "2025-01-10",
    featured: true,
  },
  {
    id: "4",
    slug: "skincare-minimalista",
    title: "Skincare Minimalista: Menos es más",
    excerpt:
      "La tendencia skinimalista llega para quedarse. Descubre cómo simplificar tu rutina sin sacrificar resultados.",
    category: "tendencias",
    image: "/blog-minimalist-skincare.jpg",
    readTime: 5,
    date: "2025-01-08",
  },
  {
    id: "5",
    slug: "acido-hialuronico-mitos",
    title: "5 mitos sobre el Ácido Hialurónico desmentidos",
    excerpt:
      "Separamos la realidad de la ficción sobre uno de los ingredientes más populares en el mundo del skincare.",
    category: "ingredientes",
    image: "/blog-hyaluronic-acid-myths.jpg",
    readTime: 4,
    date: "2025-01-05",
  },
  {
    id: "6",
    slug: "protector-solar-invierno",
    title: "¿Por qué usar protector solar en invierno?",
    excerpt:
      "El SPF no es solo para verano. Te explicamos por qué la protección solar es esencial los 365 días del año.",
    category: "consejos",
    image: "/blog-winter-sunscreen.jpg",
    readTime: 5,
    date: "2025-01-03",
  },
  {
    id: "7",
    slug: "doble-limpieza-beneficios",
    title: "Doble limpieza: El secreto coreano para una piel perfecta",
    excerpt: "Aprende la técnica de doble limpieza que ha revolucionado las rutinas de skincare en todo el mundo.",
    category: "rutinas",
    image: "/blog-double-cleansing.jpg",
    readTime: 6,
    date: "2024-12-28",
  },
  {
    id: "8",
    slug: "niacinamida-beneficios",
    title: "Niacinamida: El ingrediente multiusos que tu piel necesita",
    excerpt: "Desde control de sebo hasta luminosidad, descubre todos los beneficios de este ingrediente versátil.",
    category: "ingredientes",
    image: "/blog-niacinamide-benefits.jpg",
    readTime: 7,
    date: "2024-12-25",
  },
]

const categories = [
  { value: "all", label: "Todos" },
  { value: "ingredientes", label: "Ingredientes" },
  { value: "rutinas", label: "Rutinas" },
  { value: "tendencias", label: "Tendencias" },
  { value: "consejos", label: "Consejos" },
]

export function BlogList() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category>("all")

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredPosts = posts.filter((post) => post.featured)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="up" className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">Blog Skinware</h1>
            <p className="text-muted-foreground text-lg">
              Consejos de expertos, guías de ingredientes y las últimas tendencias en cosmética personalizada.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar artículos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 rounded-full border-border"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value as Category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm transition-all",
                  selectedCategory === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Posts */}
        {selectedCategory === "all" && search === "" && (
          <section className="mb-16">
            <h2 className="font-serif text-2xl text-foreground mb-6">Destacados</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post, index) => (
                <AnimatedSection key={post.id} direction="up" delay={index * 100}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <article className="bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge variant="secondary" className="capitalize">
                            {post.category}
                          </Badge>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.readTime} min
                          </span>
                        </div>
                        <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{formatDate(post.date)}</span>
                          <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                            Leer más
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </section>
        )}

        {/* All Posts Grid */}
        <section>
          <h2 className="font-serif text-2xl text-foreground mb-6">
            {selectedCategory === "all" ? "Todos los artículos" : `Artículos de ${selectedCategory}`}
          </h2>

          {filteredPosts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
                <AnimatedSection key={post.id} direction="up" delay={index * 50}>
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <article className="bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge variant="secondary" className="capitalize text-xs">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readTime} min
                          </span>
                        </div>
                        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">{post.excerpt}</p>
                        <span className="text-xs text-muted-foreground">{formatDate(post.date)}</span>
                      </div>
                    </article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron artículos.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
