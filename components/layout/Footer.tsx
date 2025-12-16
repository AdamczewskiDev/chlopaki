import Link from 'next/link'
import { Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kim jesteśmy */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Kim jesteśmy
            </h3>
            <p className="text-muted-foreground text-sm">
              Zespół Astrala tworzą doświadczeni specjaliści w zakresie techniki
              estradowej, doskonali fachowcy w dziedzinie realizacji dźwięku i
              oświetlenia, a także zgrany kolektyw techników scenicznych.
            </p>
          </div>

          {/* Co robimy */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Co robimy
            </h3>
            <p className="text-muted-foreground text-sm">
              Nasza oferta obejmuje działania z zakresu szeroko pojętej techniki
              estradowej. Dostarczamy najwyższej klasy usługi z zakresu
              nagłośnienia, oświetlenia, konstrukcji scenicznych i multimediów.
            </p>
          </div>

          {/* Oferta */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Oferta</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#naglosnienie"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Nagłośnienie
                </Link>
              </li>
              <li>
                <Link
                  href="#oswietlenie"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Oświetlenie sceniczne
                </Link>
              </li>
              <li>
                <Link
                  href="#produkcja"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Produkcja wydarzeń
                </Link>
              </li>
              <li>
                <Link
                  href="#sceny"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Sceny / Estrady
                </Link>
              </li>
              <li>
                <Link
                  href="#multimedia"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Multimedia
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="#"
              aria-label="Facebook"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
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

