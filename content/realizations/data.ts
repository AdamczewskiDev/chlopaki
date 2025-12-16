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
    title:
      'Forever Young z Alphaville – obsługa techniczna koncertu w Olsztynie',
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
  {
    id: '3',
    title: 'Targi budowlane w Kielcach',
    image: '/images/realizations/targi-kielce.jpg',
    category: 'targi',
    date: '2023',
  },
  {
    id: '4',
    title: 'Święto Woli na Kercelaku',
    image: '/images/realizations/kercelak.jpg',
    category: 'festiwal',
    date: '2023',
  },
  {
    id: '5',
    title: 'Sylwester i Nowy Rok w hotelu Narvil',
    image: '/images/realizations/narvil.jpg',
    category: 'event',
    date: '2023',
  },
  {
    id: '6',
    title: 'Koncert zespołu Dżem',
    image: '/images/realizations/dzem.jpg',
    category: 'koncert',
    date: '2023',
  },
  {
    id: '7',
    title: 'Festiwal Warszawa Singera',
    image: '/images/realizations/singera.jpg',
    category: 'festiwal',
    date: '2023',
  },
  {
    id: '8',
    title: 'Kercelak 2018',
    image: '/images/realizations/kercelak-2018.jpg',
    category: 'festiwal',
    date: '2018',
  },
  {
    id: '9',
    title: 'Koncert Agi Zaryan w Krakowie',
    image: '/images/realizations/aga-zaryan.jpg',
    category: 'koncert',
    date: '2023',
  },
  {
    id: '10',
    title: 'Pokój Na Lato',
    image: '/images/realizations/pokoj-na-lato.jpg',
    category: 'festiwal',
    date: '2023',
  },
  {
    id: '11',
    title: 'Koncert Sylwii Grzeszczak w Białej Podlaskiej',
    image: '/images/realizations/sylwia-grzeszczak.jpg',
    category: 'koncert',
    date: '2023',
  },
  {
    id: '12',
    title: 'Narvil Prestige Night',
    image: '/images/realizations/narvil-prestige.jpg',
    category: 'event',
    date: '2023',
  },
]

