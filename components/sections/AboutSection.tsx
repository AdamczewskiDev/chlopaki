import { Card, CardContent } from '@/components/ui/card'

export function AboutSection() {
  return (
    <section id="o-nas" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          Astral Concert – profesjonalna obsługa techniczna koncertów oraz
          eventów
        </h2>

        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-lg text-muted-foreground mb-4">
            Obsługa techniczna eventu ma ogromne znaczenie nie tylko dla
            przebiegu imprezy zgodnie z planem, ale również dla osiągnięcia
            zamierzonych efektów dźwiękowych i wizualnych. Firma Astral Concert
            specjalizuje się w nagłośnieniu oraz oświetleniu scenicznym.
          </p>
          <p className="text-lg text-muted-foreground mb-4">
            Dysponujemy najwyższej jakości sprzętem do obsługi zarówno dużych
            imprez plenerowych, jak i małych kameralnych eventów. Ponadto
            posiadamy ekrany LED, sceny, konstrukcje nośne, a także
            najnowocześniejsze rozwiązania multimedialne.
          </p>
          <p className="text-lg text-muted-foreground">
            Przeszło 20 lat doświadczenia w technicznej obsłudze imprez masowych
            i eventów sprawia, że od podszewki znamy obiekty i instalacje stałe
            znajdujące się na terenie całej Polski. Na każdym etapie realizacji
            służymy fachowym doradztwem oraz wsparciem merytorycznym.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="bg-card border-white/10">
            <CardContent className="p-6">
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Kim jesteśmy
              </h3>
              <p className="text-muted-foreground">
                Zespół Astrala tworzą doświadczeni specjaliści w zakresie
                techniki estradowej, doskonali fachowcy w dziedzinie realizacji
                dźwięku i oświetlenia, a także zgrany kolektyw techników
                scenicznych. Firma zrealizowała kilka tysięcy różnych wydarzeń
                artystycznych i promocyjnych w kraju i za granicą. Dysponujemy
                własnym sprzętem i transportem.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardContent className="p-6">
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Co robimy
              </h3>
              <p className="text-muted-foreground">
                Nasza oferta obejmuje działania z zakresu szeroko pojętej
                techniki estradowej. Dostarczamy najwyższej klasy usługi z
                zakresu nagłośnienia, oświetlenia, konstrukcji scenicznych i
                multimediów. Do każdego projektu podchodzimy indywidualnie, a
                każde wydarzenie jest dla nas równie ważne.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

