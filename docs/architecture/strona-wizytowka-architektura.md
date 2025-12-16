# Architecture: Strona Wizytówka dla Firmy Nagłośnieniowej

**Dokument:** Technical Architecture  
**Wersja:** 1.0  
**Data:** 2024-01-01  
**Status:** Draft  
**Architekt:** System Architect (BMAD BMM)

---

## 1. Przegląd Architektury

### 1.1 Cel Dokumentu
Ten dokument definiuje architekturę techniczną, stack technologiczny, strukturę projektu i decyzje architektoniczne dla strony wizytówki firmy nagłośnieniowej.

### 1.2 Zakres Architektury
- Frontend architecture
- Backend/API architecture (jeśli potrzebny)
- Deployment strategy
- Infrastructure
- Security considerations
- Performance optimization

### 1.3 Założenia Architektoniczne
- **Static Site Generation (SSG)** - strona głównie statyczna
- **JAMstack** approach - JavaScript, APIs, Markup
- **Mobile-first** responsive design
- **SEO-optimized** structure
- **Fast loading** - performance jako priorytet
- **Scalable** - możliwość łatwego dodawania treści

---

## 2. Stack Technologiczny

### 2.1 Frontend Framework

**Rekomendacja: Next.js 14+ (App Router)**

**Uzasadnienie:**
- ✅ Static Site Generation (SSG) dla szybkiego ładowania
- ✅ Server-Side Rendering (SSR) jeśli potrzebny
- ✅ Built-in Image Optimization
- ✅ SEO-friendly (automatic sitemap, meta tags)
- ✅ TypeScript support
- ✅ API Routes dla formularza kontaktowego
- ✅ Excellent performance out of the box
- ✅ Vercel deployment (zero-config)

**Alternatywy:**
- **Astro** - jeśli strona będzie głównie statyczna
- **Gatsby** - jeśli potrzebny GraphQL i większy ekosystem
- **Remix** - jeśli potrzebne więcej interaktywności

### 2.2 Language & Type Safety

**TypeScript**
- Type safety
- Better developer experience
- Easier maintenance
- Industry standard

### 2.3 Styling

**Rekomendacja: Tailwind CSS**

**Uzasadnienie:**
- ✅ Utility-first approach - szybki development
- ✅ Responsive design out of the box
- ✅ Small bundle size (purge unused CSS)
- ✅ Easy customization
- ✅ Great developer experience

**Alternatywy:**
- **CSS Modules** - jeśli preferowany vanilla CSS
- **Styled Components** - jeśli potrzebne styled-components
- **Sass/SCSS** - jeśli preferowany preprocessor

### 2.4 UI Components

**Rekomendacja: Shadcn/ui + Radix UI**

**Uzasadnienie:**
- ✅ Accessible components (Radix UI)
- ✅ Customizable (copy-paste, not npm dependency)
- ✅ Tailwind CSS compatible
- ✅ TypeScript support
- ✅ Modern design

**Alternatywy:**
- **Headless UI** - jeśli preferowany inny approach
- **Custom components** - jeśli potrzebna pełna kontrola

### 2.5 Form Handling

**Rekomendacja: React Hook Form + Zod**

**Uzasadnienie:**
- ✅ Performance (uncontrolled components)
- ✅ Type-safe validation (Zod)
- ✅ Easy integration
- ✅ Small bundle size

### 2.6 Animations

**Rekomendacja: Framer Motion**

**Uzasadnienie:**
- ✅ Smooth animations
- ✅ Scroll animations
- ✅ Easy to use
- ✅ Performance optimized

**Alternatywy:**
- **CSS Animations** - dla prostszych animacji
- **GSAP** - jeśli potrzebne zaawansowane animacje

### 2.7 Image Optimization

**Next.js Image Component**
- Automatic optimization
- Lazy loading
- Responsive images (srcset)
- WebP format support

### 2.8 Icons

**Rekomendacja: Heroicons lub Lucide React**

**Uzasadnienie:**
- ✅ Modern, clean icons
- ✅ Tree-shakeable
- ✅ TypeScript support
- ✅ Small bundle size

### 2.9 Fonts

**Google Fonts (Inter)**
- Loaded via Next.js Font Optimization
- Self-hosted option available
- Excellent performance

---

## 3. Backend/API Architecture

### 3.1 Formularz Kontaktowy

**Opcja 1: Next.js API Routes (Rekomendowana)**

```typescript
// app/api/contact/route.ts
export async function POST(request: Request) {
  // Walidacja danych
  // Wysyłka email przez SMTP lub service
  // Zwrócenie odpowiedzi
}
```

**Opcja 2: Serverless Functions (Vercel/Netlify)**
- Zero-config deployment
- Automatic scaling
- Pay-per-use

**Opcja 3: Third-party Service**
- **Formspree** - prosty formularz service
- **SendGrid** - email service
- **Mailgun** - email service

### 3.2 Email Service

**Rekomendacja: Resend lub SendGrid**

**Uzasadnienie:**
- ✅ Developer-friendly API
- ✅ Good deliverability
- ✅ Reasonable pricing
- ✅ Easy integration

**Alternatywy:**
- **Nodemailer + SMTP** - jeśli własny serwer email
- **Mailgun** - jeśli potrzebne więcej funkcji

### 3.3 Spam Protection

**reCAPTCHA v3 lub hCaptcha**
- Invisible dla użytkownika
- Score-based protection
- Easy integration

---

## 4. Content Management

### 4.1 Approach: Static Content

**Dla MVP:**
- Content w kodzie (markdown files lub TypeScript objects)
- Easy to update przez developera
- Zero dependencies

**Struktura:**
```
/content
  /services
    - naglosnienie.md
    - oswietlenie.md
    - produkcja.md
    - sceny.md
    - multimedia.md
  /realizations
    - realization-1.md
    - realization-2.md
    ...
```

### 4.2 Future: Headless CMS (Opcjonalnie)

**Opcje:**
- **Strapi** - self-hosted, open-source
- **Contentful** - managed service
- **Sanity** - developer-friendly
- **Markdown files + Git** - najprostsze

**Kiedy potrzebne:**
- Klient chce samodzielnie edytować treści
- Częste aktualizacje treści
- Wiele użytkowników edytujących

---

## 5. Struktura Projektu

### 5.1 Folder Structure (Next.js App Router)

```
/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Global styles
│   ├── api/                      # API routes
│   │   └── contact/
│   │       └── route.ts         # Contact form API
│   └── [sections]/               # Dynamic routes (if needed)
│
├── components/                   # React components
│   ├── ui/                       # Base UI components (shadcn)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── sections/                 # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── RealizationsSection.tsx
│   │   ├── ReferencesSection.tsx
│   │   └── ContactSection.tsx
│   └── forms/                    # Form components
│       └── ContactForm.tsx
│
├── content/                      # Static content
│   ├── services/
│   │   ├── naglosnienie.ts
│   │   ├── oswietlenie.ts
│   │   └── ...
│   ├── realizations/
│   │   ├── index.ts
│   │   └── data.ts
│   └── company/
│       └── info.ts
│
├── lib/                          # Utilities
│   ├── utils.ts                  # Helper functions
│   ├── validations.ts            # Zod schemas
│   └── email.ts                  # Email service
│
├── public/                       # Static assets
│   ├── images/
│   │   ├── hero/
│   │   ├── realizations/
│   │   └── services/
│   ├── icons/
│   └── favicon.ico
│
├── styles/                       # Additional styles
│   └── custom.css
│
├── types/                        # TypeScript types
│   ├── company.ts
│   ├── services.ts
│   └── realizations.ts
│
├── config/                       # Configuration
│   ├── site.ts                   # Site config
│   └── email.ts                  # Email config
│
├── .env.local                    # Environment variables
├── .env.example                  # Example env file
├── next.config.js                # Next.js config
├── tailwind.config.js            # Tailwind config
├── tsconfig.json                 # TypeScript config
└── package.json                  # Dependencies
```

### 5.2 Component Architecture

**Atomic Design Pattern:**
- **Atoms:** Button, Input, Icon
- **Molecules:** FormField, Card, NavigationItem
- **Organisms:** Header, Footer, ContactForm
- **Templates:** PageLayout
- **Pages:** HomePage

**Przykład struktury komponentu:**

```typescript
// components/sections/HeroSection.tsx
import { Carousel } from '@/components/ui/carousel'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative h-screen">
      <Carousel slides={heroSlides} />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Button>Skontaktuj się</Button>
      </div>
    </section>
  )
}
```

---

## 6. Data Flow

### 6.1 Static Data Flow

```
Content Files (TypeScript/Markdown)
    ↓
Content Loaders (lib/content.ts)
    ↓
React Components
    ↓
Next.js SSG
    ↓
Static HTML/CSS/JS
    ↓
CDN (Vercel/Netlify)
    ↓
User Browser
```

### 6.2 Dynamic Data Flow (Formularz)

```
User Input (ContactForm)
    ↓
Client-side Validation (Zod)
    ↓
API Route (/api/contact)
    ↓
Server-side Validation
    ↓
Email Service (Resend/SendGrid)
    ↓
Email Sent
    ↓
Response to User
```

---

## 7. Performance Optimization

### 7.1 Code Splitting

**Next.js Automatic Code Splitting:**
- Route-based splitting
- Component-level splitting (dynamic imports)
- Lazy loading dla below-the-fold content

```typescript
// Lazy load heavy components
const RealizationsSection = dynamic(
  () => import('@/components/sections/RealizationsSection'),
  { ssr: false }
)
```

### 7.2 Image Optimization

**Strategia:**
- Next.js Image component dla wszystkich obrazów
- WebP format z fallback
- Responsive images (srcset)
- Lazy loading dla below-the-fold
- Blur placeholder dla lepszego UX

```typescript
<Image
  src="/images/realization-1.jpg"
  alt="Realization"
  width={800}
  height={600}
  loading="lazy"
  placeholder="blur"
/>
```

### 7.3 Font Optimization

**Next.js Font Optimization:**
```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
```

### 7.4 Bundle Size Optimization

- Tree shaking (automatic)
- Dynamic imports dla heavy libraries
- Analyze bundle (next-bundle-analyzer)
- Purge unused CSS (Tailwind)

### 7.5 Caching Strategy

**Static Assets:**
- Long-term caching (1 year)
- Content-based hashing

**API Routes:**
- No caching (dynamic content)

**CDN:**
- Edge caching dla static assets
- Geographic distribution

---

## 8. SEO Architecture

### 8.1 Metadata Management

**Next.js Metadata API:**
```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Astral Concert – profesjonalna obsługa techniczna',
  description: 'Profesjonalne nagłośnienie, oświetlenie...',
  keywords: 'nagłośnienie, oświetlenie sceniczne...',
  openGraph: {
    title: '...',
    description: '...',
    images: ['/og-image.jpg'],
  },
}
```

### 8.2 Structured Data (Schema.org)

**LocalBusiness Schema:**
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Astral Concert",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Al. Prymasa Tysiąclecia 62",
    "addressLocality": "Warszawa",
    "postalCode": "01-424",
    "addressCountry": "PL"
  },
  "telephone": "501020522",
  "email": "office@astralconcert.pl"
}
```

### 8.3 Sitemap

**Next.js Automatic Sitemap:**
```typescript
// app/sitemap.ts
export default function sitemap() {
  return [
    {
      url: 'https://example.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    // ...
  ]
}
```

### 8.4 robots.txt

```txt
User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://example.com/sitemap.xml
```

---

## 9. Security Architecture

### 9.1 Input Validation

**Client-side:**
- Zod schemas dla formularzy
- Real-time validation feedback

**Server-side:**
- Re-validation w API routes
- Sanitization inputów
- Type checking

### 9.2 Spam Protection

**reCAPTCHA v3:**
- Invisible dla użytkownika
- Score-based blocking
- Rate limiting

### 9.3 Rate Limiting

**API Routes:**
- Rate limiting dla formularza (np. 5 requests/hour per IP)
- Implementacja przez middleware

### 9.4 HTTPS

**Automatic (Vercel/Netlify):**
- SSL certificate automatic
- HTTP to HTTPS redirect

### 9.5 Headers Security

**Security Headers:**
```typescript
// next.config.js
headers: [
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
```

---

## 10. Deployment Architecture

### 10.1 Hosting Platform

**Rekomendacja: Vercel**

**Uzasadnienie:**
- ✅ Zero-config dla Next.js
- ✅ Automatic deployments (Git integration)
- ✅ Edge network (CDN)
- ✅ Serverless functions included
- ✅ Free tier available
- ✅ Excellent performance

**Alternatywy:**
- **Netlify** - podobne funkcje
- **AWS Amplify** - jeśli potrzebna większa kontrola
- **Self-hosted** - jeśli potrzebna własna infrastruktura

### 10.2 CI/CD Pipeline

**GitHub Actions (jeśli Vercel nie używany):**
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - run: npm run deploy
```

**Vercel Automatic:**
- Push to main branch → automatic deploy
- Preview deployments dla PRs
- Rollback capability

### 10.3 Environment Variables

```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://example.com
EMAIL_SERVICE_API_KEY=...
RECAPTCHA_SITE_KEY=...
RECAPTCHA_SECRET_KEY=...
```

### 10.4 Domain & DNS

- Custom domain configuration
- DNS records (A, CNAME)
- SSL certificate (automatic)

---

## 11. Monitoring & Analytics

### 11.1 Performance Monitoring

**Vercel Analytics:**
- Built-in analytics
- Real User Monitoring (RUM)
- Web Vitals tracking

**Alternatywy:**
- **Google Analytics 4** - jeśli potrzebne więcej danych
- **Plausible** - privacy-friendly alternative

### 11.2 Error Tracking

**Sentry:**
- Error tracking
- Performance monitoring
- User feedback

### 11.3 Uptime Monitoring

**Uptime Robot lub podobne:**
- Check strony co 5 minut
- Email notifications przy downtime

---

## 12. Accessibility Architecture

### 12.1 Semantic HTML

- Proper HTML5 semantic tags
- ARIA labels gdzie potrzebne
- Keyboard navigation support

### 12.2 Component Accessibility

**Radix UI (Shadcn):**
- Accessible components out of the box
- Keyboard navigation
- Screen reader support

### 12.3 Testing

**Tools:**
- **axe DevTools** - accessibility testing
- **Lighthouse** - accessibility audit
- **WAVE** - web accessibility evaluation

---

## 13. Testing Strategy

### 13.1 Unit Tests

**Jest + React Testing Library:**
```typescript
// __tests__/components/Button.test.tsx
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

test('renders button', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByText('Click me')).toBeInTheDocument()
})
```

### 13.2 Integration Tests

**Testing form submission:**
```typescript
// __tests__/api/contact.test.ts
import { POST } from '@/app/api/contact/route'

test('sends email on valid form', async () => {
  const response = await POST(new Request(...))
  expect(response.status).toBe(200)
})
```

### 13.3 E2E Tests

**Playwright:**
```typescript
// e2e/contact-form.spec.ts
test('user can submit contact form', async ({ page }) => {
  await page.goto('/')
  await page.fill('[name="email"]', 'test@example.com')
  await page.click('button[type="submit"]')
  await expect(page.locator('.success')).toBeVisible()
})
```

### 13.4 Visual Regression

**Percy lub Chromatic:**
- Screenshot testing
- Visual diff detection

---

## 14. Scalability Considerations

### 14.1 Content Scalability

**Current:** Static files
**Future:** Headless CMS jeśli potrzebne

### 14.2 Performance Scalability

- CDN dla global distribution
- Edge caching
- Image optimization automatic

### 14.3 Feature Scalability

- Modular component architecture
- Easy to add new sections
- API routes dla future features

---

## 15. Migration & Rollout Strategy

### 15.1 Development Phases

**Phase 1: Setup & Core**
- Project setup
- Basic layout
- Core components

**Phase 2: Content Sections**
- Hero section
- About section
- Services section

**Phase 3: Dynamic Features**
- Realizations gallery
- Contact form
- Form submission

**Phase 4: Polish**
- Animations
- Performance optimization
- SEO optimization

**Phase 5: Launch**
- Final testing
- Deployment
- Monitoring setup

### 15.2 Rollout Plan

1. **Staging environment** - testowanie
2. **Beta testing** - ograniczona grupa użytkowników
3. **Production launch** - pełne uruchomienie
4. **Monitoring** - tracking metrics

---

## 16. Technology Decisions Summary

| Kategoria | Technologia | Uzasadnienie |
|-----------|------------|--------------|
| Framework | Next.js 14+ | SSG, SEO, Performance |
| Language | TypeScript | Type safety, DX |
| Styling | Tailwind CSS | Fast development, small bundle |
| UI Components | Shadcn/ui | Accessible, customizable |
| Forms | React Hook Form + Zod | Performance, validation |
| Animations | Framer Motion | Smooth, easy to use |
| Email | Resend/SendGrid | Developer-friendly |
| Hosting | Vercel | Zero-config, excellent DX |
| Analytics | Vercel Analytics | Built-in, privacy-friendly |
| Error Tracking | Sentry | Comprehensive monitoring |

---

## 17. Risks & Mitigations

### 17.1 Technical Risks

**Risk:** Performance issues z dużymi obrazami
**Mitigation:** Next.js Image optimization, lazy loading

**Risk:** Email delivery issues
**Mitigation:** Reliable email service (Resend), fallback options

**Risk:** SEO not working properly
**Mitigation:** Proper metadata, structured data, testing

### 17.2 Business Risks

**Risk:** Client wants CMS later
**Mitigation:** Architecture allows easy migration to Headless CMS

**Risk:** Need to add more features
**Mitigation:** Modular architecture, easy to extend

---

## 18. Next Steps

1. **Setup project** - Initialize Next.js project
2. **Install dependencies** - Install all required packages
3. **Setup structure** - Create folder structure
4. **Create base components** - Build UI components
5. **Implement sections** - Build page sections
6. **Add content** - Add static content
7. **Implement form** - Build contact form
8. **Optimize** - Performance & SEO optimization
9. **Test** - Comprehensive testing
10. **Deploy** - Deploy to production

---

**Status:** Draft - Architektura gotowa do implementacji  
**Następne kroki:** Epics & Stories, Tech Specs, Development

