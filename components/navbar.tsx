"use client"

import Link from "next/link"
import { useState, useEffect, memo, useMemo } from "react"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/nosotros", label: "Quiénes Somos" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
]

interface NavLinkProps {
  href: string
  label: string
  isActive: boolean
  onClick?: () => void
}

const NavLink = memo(({ href, label, isActive, onClick }: NavLinkProps) => (
  <Link
    href={href}
    onClick={onClick}
    className={cn(
      "text-sm font-medium transition-colors relative",
      isActive ? "text-primary" : "text-muted-foreground hover:text-primary",
    )}
  >
    {label}
    {isActive && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
  </Link>
))

NavLink.displayName = "NavLink"

export const Navbar = memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const navItems = useMemo(() => NAV_LINKS.map((link) => ({ ...link, isActive: isActive(link.href) })), [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="font-serif text-2xl tracking-wide text-foreground">Skinware</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
              <Link href="/diagnostico">Diagnóstico IA</Link>
            </Button>
          </div>

          <div className="flex md:hidden items-center gap-2 flex-shrink-0">
            <button
              className="p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              {navItems.map((link) => (
                <NavLink
                  key={link.href}
                  {...link}
                  onClick={() => setIsOpen(false)}
                />
              ))}
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full w-fit">
                <Link href="/diagnostico">Diagnóstico IA</Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
})
