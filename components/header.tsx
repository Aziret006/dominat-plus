"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "Главная", href: "/" },
    { label: "О компании", href: "/about" },
    { label: "Проекты", href: "/projects" },
    { label: "Услуги", href: "/services" },
    { label: "Новости", href: "/news" },
    { label: "Контакты", href: "/contacts" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B35] via-[#FF8C42] to-[#FFA07A] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <span className="text-white font-bold text-xl">D+</span>
            </div>
            <div className="hidden md:block">
              <div className="font-serif text-xl font-bold text-foreground">dominant.plus</div>
              <div className="text-xs text-muted-foreground">Строительная компания</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+996552800500">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Phone className="w-4 h-4" />
                <span className="hidden lg:inline">0552 800 500</span>
              </Button>
            </a>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Оставить заявку
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-foreground">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in-up">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <a href="tel:+996552800500">
                  <Button variant="outline" size="sm" className="w-full gap-2 bg-transparent">
                    <Phone className="w-4 h-4" />
                    0552 800 500
                  </Button>
                </a>
                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                  Оставить заявку
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
