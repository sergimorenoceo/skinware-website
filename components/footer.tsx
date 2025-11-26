import Link from "next/link"
import { InstagramIcon, LinkedinIcon, TwitterIcon } from "@/components/icons"

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl tracking-wide text-foreground">Skinware</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              Reescribiendo el código de la belleza. Fusionamos la cosmética de lujo con la ciencia de datos para
              ofrecerte productos personalizados que tu piel necesita.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="p-2 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <TwitterIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-foreground">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/productos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  href="/diagnostico"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Diagnóstico IA
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-foreground">Contacto</h4>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">Tarragona, España</li>
              <li>
                <a
                  href="mailto:info@skinware.es"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@skinware.es
                </a>
              </li>
              <li>
                <a
                  href="tel:+34977258430"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +34 977 258 430
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Skinware. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/privacidad" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Política de Privacidad
            </Link>
            <Link href="/terminos" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Términos de Uso
            </Link>
            <Link href="/cookies" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
