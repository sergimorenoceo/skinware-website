"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Star, ShoppingBag, Heart, Check, Minus, Plus } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimatedSection } from "@/components/animated-section"

// Mock product data - in a real app this would come from a database
const productsData: Record<string, any> = {
  "1": {
    id: "1",
    name: "Gel Limpiador Purificante",
    description: "Limpieza profunda que elimina impurezas sin resecar. Con niacinamida y zinc.",
    longDescription:
      "Nuestro Gel Limpiador Purificante está formulado para pieles grasas y mixtas que buscan una limpieza eficaz sin comprometer la hidratación natural de la piel. La combinación de niacinamida al 2% y zinc ayuda a regular la producción de sebo mientras calma posibles irritaciones.",
    price: 28,
    category: "limpiadores",
    skinTypes: ["grasa", "mixta"],
    rating: 4.8,
    reviews: 124,
    image: "/gel-cleanser-skincare-luxury-minimalist-packaging.jpg",
    badge: "Bestseller",
    ingredients: ["Niacinamida 2%", "Zinc PCA", "Aloe Vera", "Glicerina", "Pantenol"],
    howToUse:
      "Aplica una pequeña cantidad sobre el rostro húmedo. Masajea suavemente con movimientos circulares. Enjuaga con agua tibia. Usar mañana y noche.",
    size: "150ml",
    benefits: [
      "Limpieza profunda sin resecar",
      "Regula la producción de sebo",
      "Minimiza la apariencia de poros",
      "Calma irritaciones",
    ],
  },
  "3": {
    id: "3",
    name: "Sérum Vitamina C 15%",
    description: "Antioxidante potente para luminosidad y tono uniforme. Fórmula estabilizada.",
    longDescription:
      "El Sérum Vitamina C 15% combina ácido L-ascórbico con vitamina E y ácido ferúlico para máxima estabilidad y eficacia. Esta potente fórmula antioxidante protege contra el daño de los radicales libres mientras ilumina visiblemente la piel y reduce la apariencia de manchas oscuras.",
    price: 58,
    category: "serums",
    skinTypes: ["normal", "mixta", "grasa"],
    rating: 4.9,
    reviews: 256,
    image: "/vitamin-c-serum-glass-dropper-bottle-orange-elegan.jpg",
    badge: "Favorito",
    ingredients: ["Vitamina C 15%", "Vitamina E", "Ácido Ferúlico", "Ácido Hialurónico", "Extracto de Raíz de Regaliz"],
    howToUse:
      "Aplica 4-5 gotas sobre el rostro limpio por la mañana. Deja absorber antes de aplicar hidratante y protector solar. Evita el contacto con los ojos.",
    size: "30ml",
    benefits: [
      "Potente acción antioxidante",
      "Luminosidad visible desde la primera semana",
      "Reduce manchas e hiperpigmentación",
      "Estimula la producción de colágeno",
    ],
  },
}

// Default product for IDs not found
const defaultProduct = {
  id: "0",
  name: "Producto Skinware",
  description: "Producto de skincare de alta calidad.",
  longDescription: "Este producto está formulado con ingredientes de alta eficacia para ofrecer resultados visibles.",
  price: 40,
  category: "serums",
  skinTypes: ["normal"],
  rating: 4.7,
  reviews: 100,
  image: "/skincare-product-luxury-minimalist.jpg",
  ingredients: ["Ingrediente activo", "Hidratante", "Antioxidante"],
  howToUse: "Aplicar sobre piel limpia mañana y noche.",
  size: "50ml",
  benefits: ["Hidratación profunda", "Resultados visibles", "Fórmula suave"],
}

interface ProductDetailProps {
  id: string
}

export function ProductDetail({ id }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const product = productsData[id] || defaultProduct

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Back button */}
      <Link
        href="/productos"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a productos
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <AnimatedSection direction="left">
          <div className="aspect-square rounded-3xl overflow-hidden bg-muted relative">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
            {product.badge && (
              <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{product.badge}</Badge>
            )}
          </div>
        </AnimatedSection>

        {/* Details */}
        <AnimatedSection direction="right">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-primary text-primary" />
              <span className="font-medium">{product.rating}</span>
            </div>
            <span className="text-muted-foreground">({product.reviews} reseñas)</span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{product.name}</h1>

          <p className="text-muted-foreground text-lg mb-6">{product.longDescription}</p>

          <div className="flex items-baseline gap-2 mb-6">
            <span className="font-serif text-3xl text-foreground">{product.price}€</span>
            <span className="text-muted-foreground">/ {product.size}</span>
          </div>

          {/* Skin Types */}
          <div className="mb-6">
            <p className="text-sm font-medium text-foreground mb-2">Ideal para:</p>
            <div className="flex flex-wrap gap-2">
              {product.skinTypes.map((type: string) => (
                <Badge key={type} variant="secondary" className="capitalize">
                  Piel {type}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-border rounded-full">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-muted transition-colors rounded-l-full"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-muted transition-colors rounded-r-full"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <Button size="lg" className="flex-1 rounded-full h-12 gap-2">
              <ShoppingBag className="w-5 h-5" />
              Añadir al carrito
            </Button>

            <Button
              variant="outline"
              size="icon"
              className={`rounded-full h-12 w-12 ${isWishlisted ? "text-primary border-primary" : ""}`}
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-primary" : ""}`} />
            </Button>
          </div>

          {/* Benefits */}
          <div className="bg-muted/50 rounded-2xl p-6 mb-8">
            <p className="font-medium text-foreground mb-4">Beneficios principales:</p>
            <ul className="space-y-2">
              {product.benefits?.map((benefit: string, index: number) => (
                <li key={index} className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-4 h-4 text-primary" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="ingredients" className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-full h-12">
              <TabsTrigger value="ingredients" className="rounded-full">
                Ingredientes
              </TabsTrigger>
              <TabsTrigger value="howtouse" className="rounded-full">
                Modo de uso
              </TabsTrigger>
            </TabsList>
            <TabsContent value="ingredients" className="mt-4">
              <div className="flex flex-wrap gap-2">
                {product.ingredients?.map((ingredient: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="howtouse" className="mt-4">
              <p className="text-muted-foreground">{product.howToUse}</p>
            </TabsContent>
          </Tabs>
        </AnimatedSection>
      </div>
    </div>
  )
}
