import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogArticle } from "@/components/blog-article"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Artículo | Blog Skinware",
  description: "Artículo del blog de Skinware",
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        <BlogArticle slug={slug} />
      </main>
      <Footer />
    </>
  )
}
