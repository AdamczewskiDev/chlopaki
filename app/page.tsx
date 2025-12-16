import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { RealizationsSection } from '@/components/sections/RealizationsSection'
import { ReferencesSection } from '@/components/sections/ReferencesSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <RealizationsSection />
        <ReferencesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
