import { Mic, Lightbulb, Video, Building2, Monitor } from 'lucide-react'

export interface Service {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  details: string
}

export const services: Service[] = [
  {
    id: 'naglosnienie',
    title: 'Nagłośnienie',
    description: 'Nagłośnienie koncertowe, eventowe i konferencyjne',
    icon: Mic,
    details: `Firma Astral Concert dysponuje niezwykle popularnymi na Zachodzie systemami nagłośnieniowymi AiRAY i ViRAY Coda Audio. Przeszło 20 lat doświadczenia w technicznej obsłudze imprez masowych i eventów sprawia, że od podszewki znamy obiekty i instalacje stałe znajdujące się na terenie całej Polski. Nasze systemy nagłośnieniowe sprawdzają się podczas realizacji festiwali rockowych, koncertów muzyki klasycznej, koncertów jazzowych czy też eventów firmowych. Na bieżąco śledzimy także najnowsze trendy branżowe, aby świadczyć usługi na najwyższym poziomie.`,
  },
  {
    id: 'oswietlenie',
    title: 'Oświetlenie sceniczne',
    description: 'Profesjonalne oświetlenie estradowe',
    icon: Lightbulb,
    details: `Jesteśmy znani zarówno z profesjonalnego nagłośnienia festiwali, koncertów oraz eventów, jak i oświetlenia scenicznego. Możemy pochwalić się współpracą z większością polskich artystów oraz wieloma zagranicznymi gwiazdami. W naszym portfolio znajdują się również realizacje dla największych i najpopularniejszych marek. Zapewniamy wynajem nagłośnienia, oświetlenia estradowego i scen estradowych.`,
  },
  {
    id: 'produkcja',
    title: 'Produkcja wydarzeń',
    description: 'Kompleksowa produkcja wydarzeń',
    icon: Video,
    details: `Oferujemy kompleksową produkcję wydarzeń od A do Z. Zajmujemy się organizacją techniczną całego eventu, koordynacją wszystkich elementów oraz zapewnieniem płynnego przebiegu wydarzenia. Nasze doświadczenie pozwala nam sprostać nawet najbardziej wymagającym projektom.`,
  },
  {
    id: 'sceny',
    title: 'Sceny / Estrady',
    description: 'Wynajem scen i estrad',
    icon: Building2,
    details: `Ponadto posiadamy własne sceny z zadaszeniem oraz systemy konstrukcji Layher. Zapewniamy wynajem scen estradowych o różnych rozmiarach, dostosowanych do potrzeb każdego wydarzenia. Wszystkie nasze konstrukcje spełniają najwyższe standardy bezpieczeństwa.`,
  },
  {
    id: 'multimedia',
    title: 'Multimedia',
    description: 'Najnowocześniejsze rozwiązania multimedialne',
    icon: Monitor,
    details: `Dysponujemy ekranami LED, konstrukcjami nośnymi oraz najnowocześniejszymi rozwiązaniami multimedialnymi. Oferujemy kompleksowe rozwiązania wizualne, które uatrakcyjnią każde wydarzenie i zapewnią niezapomniane wrażenia wizualne.`,
  },
]

