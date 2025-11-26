import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCatalog } from "@/components/product-catalog"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Productos | Skinware",
  description:
    "Descubre nuestra colección de productos de skincare personalizados, formulados con ingredientes de alta eficacia.",
}

export default function ProductosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        <ProductCatalog />
      </main>
      <Footer />
    </>
  )
}
