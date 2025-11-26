import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://skinware.es"

  // Static pages
  const staticPages = [
    "",
    "/productos",
    "/diagnostico",
    "/blog",
    "/nosotros",
    "/contacto",
    "/privacidad",
    "/terminos",
    "/cookies",
  ]

  // Blog posts (in a real app, these would come from a database)
  const blogPosts = [
    "guia-completa-vitamina-c",
    "retinol-vs-bakuchiol",
    "rutina-perfecta-piel-grasa",
    "skincare-minimalista",
    "acido-hialuronico-mitos",
    "protector-solar-invierno",
    "doble-limpieza-beneficios",
    "niacinamida-beneficios",
  ]

  // Products (in a real app, these would come from a database)
  const productIds = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]

  const sitemap: MetadataRoute.Sitemap = [
    // Static pages
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: page === "" ? ("daily" as const) : ("weekly" as const),
      priority: page === "" ? 1 : page === "/productos" ? 0.9 : 0.8,
    })),
    // Blog posts
    ...blogPosts.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Products
    ...productIds.map((id) => ({
      url: `${baseUrl}/productos/${id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  ]

  return sitemap
}
