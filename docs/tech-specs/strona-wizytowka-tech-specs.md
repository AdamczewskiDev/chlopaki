# Tech Specs: Strona Wizytówka dla Firmy Nagłośnieniowej

**Dokument:** Technical Specifications  
**Wersja:** 1.0  
**Data:** 2024-01-01  
**Status:** Draft  
**Bazowane na:** Architecture i Epics & Stories

---

## 1. Przegląd

### 1.1 Cel Dokumentu
Ten dokument zawiera szczegółowe specyfikacje techniczne dla implementacji strony wizytówki, włączając konkretne implementacje, API specifications, komponenty i konfiguracje.

### 1.2 Zakres
- Szczegółowe specyfikacje komponentów
- API specifications
- Konfiguracje i setup
- Code examples
- Implementation details

---

## 2. Setup Projektu

### 2.1 Inicjalizacja Next.js

```bash
npx create-next-app@latest strona-wizytowka \
  --typescript \
  --tailwind \
  --app \
  --no-src-dir \
  --import-alias "@/*"
```

### 2.2 Dependencies

**package.json:**
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.2.0",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-slot": "^1.0.2",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "tailwindcss-animate": "^1.0.1",
    "framer-motion": "^10.16.4",
    "react-hook-form": "^7.48.2",
    "zod": "^3.22.4",
    "@hookform/resolvers": "^3.3.2",
    "lucide-react": "^0.294.0",
    "react-google-recaptcha-v3": "^1.10.1",
    "resend": "^2.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.8.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "eslint": "^8.52.0",
    "eslint-config-next": "^14.0.0"
  }
}
```

### 2.3 Konfiguracja Next.js

**next.config.js:**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

### 2.4 Konfiguracja Tailwind

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#ffa500',
          hover: '#ff8c00',
        },
        // ... więcej kolorów
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
```

---

## 3. Struktura Komponentów

### 3.1 Base UI Components (Shadcn/ui)

#### Button Component

**components/ui/button.tsx:**
```typescript
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
```

#### Input Component

**components/ui/input.tsx:**
```typescript
import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
```

#### Card Component

**components/ui/card.tsx:**
```typescript
import * as React from 'react'
import { cn } from '@/lib/utils'

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-lg border bg-card text-card-foreground shadow-sm',
      className
    )}
    {...props}
  />
))
Card.displayName = 'Card'

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
))
CardHeader.displayName = 'CardHeader'

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      'text-2xl font-semibold leading-none tracking-tight',
      className
    )}
    {...props}
  />
))
CardTitle.displayName = 'CardTitle'

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
))
CardContent.displayName = 'CardContent'

export { Card, CardHeader, CardTitle, CardContent }
```

### 3.2 Layout Components

#### Header Component

**components/layout/Header.tsx:**
```typescript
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
        <Link href="/" className="text-2xl font-bold">
          Astral Concert
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="#o-nas" className="hover:text-primary transition-colors">
            O nas
          </Link>
          <div className="relative group">
            <Link
              href="#oferta"
              className="hover:text-primary transition-colors"
            >
              Oferta
            </Link>
            {/* Dropdown menu */}
          </div>
          <Link
            href="#realizacje"
            className="hover:text-primary transition-colors"
          >
            Realizacje
          </Link>
          <Link
            href="#kontakt"
            className="hover:text-primary transition-colors"
          >
            Kontakt
          </Link>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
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
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="#o-nas" onClick={() => setIsMobileMenuOpen(false)}>
              O nas
            </Link>
            <Link href="#oferta" onClick={() => setIsMobileMenuOpen(false)}>
              Oferta
            </Link>
            <Link
              href="#realizacje"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Realizacje
            </Link>
            <Link href="#kontakt" onClick={() => setIsMobileMenuOpen(false)}>
              Kontakt
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
```

#### Footer Component

**components/layout/Footer.tsx:**
```typescript
import Link from 'next/link'
import { Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kim jesteśmy */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kim jesteśmy</h3>
            <p className="text-muted-foreground text-sm">
              Zespół Astrala tworzą doświadczeni specjaliści w zakresie
              techniki estradowej...
            </p>
          </div>

          {/* Co robimy */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Co robimy</h3>
            <p className="text-muted-foreground text-sm">
              Nasza oferta obejmuje działania z zakresu szeroko pojętej
              techniki estradowej...
            </p>
          </div>

          {/* Oferta */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Oferta</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#naglosnienie" className="hover:text-primary">
                  Nagłośnienie
                </Link>
              </li>
              <li>
                <Link href="#oswietlenie" className="hover:text-primary">
                  Oświetlenie sceniczne
                </Link>
              </li>
              <li>
                <Link href="#produkcja" className="hover:text-primary">
                  Produkcja wydarzeń
                </Link>
              </li>
              <li>
                <Link href="#sceny" className="hover:text-primary">
                  Sceny / Estrady
                </Link>
              </li>
              <li>
                <Link href="#multimedia" className="hover:text-primary">
                  Multimedia
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Projekt i realizacja [Agencja]
          </p>
          <p className="text-sm text-muted-foreground">
            © 2024 Astral Concert. Wszystkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  )
}
```

### 3.3 Section Components

#### Hero Section

**components/sections/HeroSection.tsx:**
```typescript
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

const slides = [
  {
    id: 1,
    title: 'Obsługa techniczna koncertów, eventów i festiwali',
    image: '/images/hero-1.jpg',
  },
  {
    id: 2,
    title: 'Nagłośnienie koncertowe, eventowe i konferencyjne',
    image: '/images/hero-2.jpg',
  },
  {
    id: 3,
    title: 'Oświetlenie i multimedia',
    image: '/images/hero-3.jpg',
  },
  {
    id: 4,
    title: 'Kompleksowa produkcja wydarzeń',
    image: '/images/hero-4.jpg',
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            fill
            className="object-cover"
            priority={currentSlide === 0}
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.h1
          key={currentSlide}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-center text-white px-4"
        >
          {slides[currentSlide].title}
        </motion.h1>
      </div>

      {/* Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`
              w-2 h-2 rounded-full transition-all
              ${index === currentSlide ? 'bg-primary w-8' : 'bg-white/50'}
            `}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* CTA Button */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20">
        <Button
          size="lg"
          onClick={() => {
            document
              .getElementById('kontakt')
              ?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Skontaktuj się
        </Button>
      </div>
    </section>
  )
}
```

#### Contact Form Component

**components/forms/ContactForm.tsx:**
```typescript
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useReCaptcha } from 'react-google-recaptcha-v3'

const contactSchema = z.object({
  name: z.string().min(2, 'Imię musi mieć minimum 2 znaki'),
  email: z.string().email('Nieprawidłowy adres email'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Wybierz temat'),
  message: z.string().min(10, 'Wiadomość musi mieć minimum 10 znaków'),
  rodo: z.boolean().refine((val) => val === true, {
    message: 'Musisz zaakceptować zgodę RODO',
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>(
    'idle'
  )
  const { executeRecaptcha } = useReCaptcha()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Get reCAPTCHA token
      const token = executeRecaptcha
        ? await executeRecaptcha('contact_form')
        : null

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          recaptchaToken: token,
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Input
          {...register('name')}
          placeholder="Imię i nazwisko"
          error={errors.name?.message}
        />
      </div>

      <div>
        <Input
          {...register('email')}
          type="email"
          placeholder="Email"
          error={errors.email?.message}
        />
      </div>

      <div>
        <Input
          {...register('phone')}
          type="tel"
          placeholder="Telefon (opcjonalnie)"
        />
      </div>

      <div>
        <select
          {...register('subject')}
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
        >
          <option value="">Wybierz temat</option>
          <option value="naglosnienie">Nagłośnienie</option>
          <option value="oswietlenie">Oświetlenie</option>
          <option value="produkcja">Produkcja wydarzeń</option>
          <option value="sceny">Sceny / Estrady</option>
          <option value="multimedia">Multimedia</option>
          <option value="inne">Inne</option>
        </select>
        {errors.subject && (
          <p className="text-sm text-red-500 mt-1">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <Textarea
          {...register('message')}
          placeholder="Wiadomość"
          rows={6}
          error={errors.message?.message}
        />
      </div>

      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          {...register('rodo')}
          className="mt-1"
        />
        <label className="text-sm">
          Wyrażam zgodę na przetwarzanie danych osobowych zgodnie z{' '}
          <a href="/polityka-prywatnosci" className="text-primary underline">
            polityką prywatności
          </a>
        </label>
      </div>
      {errors.rodo && (
        <p className="text-sm text-red-500">{errors.rodo.message}</p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Wysyłanie...' : 'Wyślij'}
      </Button>

      {submitStatus === 'success' && (
        <p className="text-sm text-green-500">
          Wiadomość została wysłana! Skontaktujemy się wkrótce.
        </p>
      )}

      {submitStatus === 'error' && (
        <p className="text-sm text-red-500">
          Wystąpił błąd. Spróbuj ponownie później.
        </p>
      )}
    </form>
  )
}
```

---

## 4. API Specifications

### 4.1 Contact Form API

**app/api/contact/route.ts:**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const resend = new Resend(process.env.RESEND_API_KEY)

const contactSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string(),
  message: z.string(),
  recaptchaToken: z.string().optional(),
})

// Rate limiting (simple in-memory store - use Redis in production)
const requestCounts = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const userData = requestCounts.get(ip)

  if (!userData || now > userData.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + 3600000 }) // 1 hour
    return true
  }

  if (userData.count >= 5) {
    return false
  }

  userData.count++
  return true
}

// Verify reCAPTCHA
async function verifyRecaptcha(token: string): Promise<boolean> {
  const response = await fetch(
    `https://www.google.com/recaptcha/api/siteverify`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    }
  )

  const data = await response.json()
  return data.success && data.score > 0.5
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown'
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Validate input
    const validatedData = contactSchema.parse(body)

    // Verify reCAPTCHA
    if (validatedData.recaptchaToken) {
      const isValid = await verifyRecaptcha(validatedData.recaptchaToken)
      if (!isValid) {
        return NextResponse.json(
          { error: 'reCAPTCHA verification failed' },
          { status: 400 }
        )
      }
    }

    // Send email
    const { data, error } = await resend.emails.send({
      from: 'Strona <noreply@example.com>',
      to: ['office@astralconcert.pl'],
      replyTo: validatedData.email,
      subject: `Nowe zapytanie: ${validatedData.subject}`,
      html: `
        <h2>Nowe zapytanie ze strony</h2>
        <p><strong>Imię i nazwisko:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        ${validatedData.phone ? `<p><strong>Telefon:</strong> ${validatedData.phone}</p>` : ''}
        <p><strong>Temat:</strong> ${validatedData.subject}</p>
        <p><strong>Wiadomość:</strong></p>
        <p>${validatedData.message}</p>
      `,
    })

    if (error) {
      console.error('Email error:', error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

---

## 5. Content Management

### 5.1 Services Content

**content/services/naglosnienie.ts:**
```typescript
export const naglosnienieService = {
  title: 'Nagłośnienie',
  description:
    'Nagłośnienie imprez plenerowych, bankietów, pokazów mody i konferencji',
  details: `
    Firma Astral Concert dysponuje niezwykle popularnymi na Zachodzie
    systemami nagłośnieniowymi AiRAY i ViRAY Coda Audio. Przeszło 20 lat
    doświadczenia w technicznej obsłudze imprez masowych i eventów sprawia,
    że od podszewki znamy obiekty i instalacje stałe znajdujące się na terenie
    całej Polski. Nasze systemy nagłośnieniowe sprawdzają się podczas realizacji
    festiwali rockowych, koncertów muzyki klasycznej, koncertów jazzowych czy
    też eventów firmowych.
  `,
  icon: 'Microphone',
}
```

### 5.2 Realizations Content

**content/realizations/data.ts:**
```typescript
export interface Realization {
  id: string
  title: string
  description?: string
  image: string
  category: 'koncert' | 'festiwal' | 'event' | 'targi'
  date?: string
}

export const realizations: Realization[] = [
  {
    id: '1',
    title: 'Forever Young z Alphaville – obsługa techniczna koncertu w Olsztynie',
    image: '/images/realizations/alphaville.jpg',
    category: 'koncert',
    date: '2023',
  },
  {
    id: '2',
    title: 'Diego El Cigala w Filharmonii Narodowej',
    image: '/images/realizations/diego-cigala.jpg',
    category: 'koncert',
    date: '2023',
  },
  // ... więcej realizacji
]
```

---

## 6. SEO Implementation

### 6.1 Metadata

**app/layout.tsx:**
```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów',
  description:
    'Profesjonalne nagłośnienie, oświetlenie sceniczne i produkcja wydarzeń. Obsługa koncertów, festiwali i eventów. Warszawa i cała Polska.',
  keywords: [
    'nagłośnienie',
    'oświetlenie sceniczne',
    'produkcja eventów',
    'wynajem sprzętu',
    'obsługa techniczna',
  ],
  openGraph: {
    title: 'Astral Concert – profesjonalna obsługa techniczna',
    description: 'Profesjonalne nagłośnienie, oświetlenie sceniczne...',
    images: ['/og-image.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Astral Concert',
    description: 'Profesjonalna obsługa techniczna eventów',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

### 6.2 Structured Data

**components/seo/StructuredData.tsx:**
```typescript
export function StructuredData() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Astral Concert',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Al. Prymasa Tysiąclecia 62',
      addressLocality: 'Warszawa',
      postalCode: '01-424',
      addressCountry: 'PL',
    },
    telephone: '501020522',
    email: 'office@astralconcert.pl',
    url: 'https://astralconcert.pl',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  )
}
```

### 6.3 Sitemap

**app/sitemap.ts:**
```typescript
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://astralconcert.pl',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://astralconcert.pl#o-nas',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://astralconcert.pl#oferta',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://astralconcert.pl#realizacje',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://astralconcert.pl#kontakt',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]
}
```

### 6.4 robots.txt

**app/robots.ts:**
```typescript
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://astralconcert.pl/sitemap.xml',
  }
}
```

---

## 7. Environment Variables

**.env.local:**
```env
# Site
NEXT_PUBLIC_SITE_URL=https://astralconcert.pl

# Email
RESEND_API_KEY=re_xxxxxxxxxxxxx

# reCAPTCHA
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
RECAPTCHA_SECRET_KEY=6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 8. Testing

### 8.1 Unit Tests Example

**__tests__/components/Button.test.tsx:**
```typescript
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('applies variant styles', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByText('Secondary')
    expect(button).toHaveClass('bg-secondary')
  })
})
```

---

## 9. Deployment Checklist

- [ ] Environment variables configured
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] Google Analytics configured (if used)
- [ ] reCAPTCHA configured
- [ ] Email service configured
- [ ] Images optimized
- [ ] SEO metadata verified
- [ ] Structured data validated
- [ ] Sitemap.xml accessible
- [ ] robots.txt configured
- [ ] Performance tested (Lighthouse > 90)
- [ ] Accessibility tested (WCAG AA)
- [ ] Cross-browser testing
- [ ] Mobile testing
- [ ] Form submission tested
- [ ] Error handling tested

---

**Status:** Draft - Gotowe do implementacji  
**Następne kroki:** Development zgodnie z Tech Specs

