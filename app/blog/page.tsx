import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogList } from "@/components/blog-list"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog | Skinware",
  description: "Consejos de skincare, guías de ingredientes y las últimas tendencias en cosmética personalizada.",
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        <BlogList />
      </main>
      <Footer />
    </>
  )
}
