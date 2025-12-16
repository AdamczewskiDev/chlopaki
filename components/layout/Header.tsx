'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Facebook, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      )}
    >
      <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white">
          Astral Concert
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('home')}
            className="text-white hover:text-primary transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('o-nas')}
            className="text-white hover:text-primary transition-colors"
          >
            O nas
          </button>
          <button
            onClick={() => scrollToSection('oferta')}
            className="text-white hover:text-primary transition-colors"
          >
            Oferta
          </button>
          <button
            onClick={() => scrollToSection('realizacje')}
            className="text-white hover:text-primary transition-colors"
          >
            Realizacje
          </button>
          <button
            onClick={() => scrollToSection('kontakt')}
            className="text-white hover:text-primary transition-colors"
          >
            Kontakt
          </button>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              aria-label="Facebook"
              className="text-white hover:text-primary transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="text-white hover:text-primary transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-md">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white text-left hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('o-nas')}
              className="text-white text-left hover:text-primary transition-colors"
            >
              O nas
            </button>
            <button
              onClick={() => scrollToSection('oferta')}
              className="text-white text-left hover:text-primary transition-colors"
            >
              Oferta
            </button>
            <button
              onClick={() => scrollToSection('realizacje')}
              className="text-white text-left hover:text-primary transition-colors"
            >
              Realizacje
            </button>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="text-white text-left hover:text-primary transition-colors"
            >
              Kontakt
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

