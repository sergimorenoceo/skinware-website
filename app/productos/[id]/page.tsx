import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/product-detail"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Producto | Skinware",
  description: "Detalles del producto Skinware",
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        <ProductDetail id={id} />
      </main>
      <Footer />
    </>
  )
}
