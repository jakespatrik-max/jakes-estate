export type ProjectStatus = 'Aktivní' | 'V realizaci' | 'Připravujeme' | 'Dokončeno'

export type PortfolioProject = {
  id: string
  title: string
  status: ProjectStatus
  kind: string
  location: string
  image: string
  gallery?: { src: string; alt: string }[]
  metric?: string
  metricLabel?: string
  summary: string
  details: string[]
  href?: string
  hrefLabel?: string
}

export type CompletedProject = {
  id: string
  title: string
  units: number
  city: string
  year: string
  image: string
  cardImage?: string
  beforeImage?: string
  scope: string
}

export const navItems = [
  { href: '#o-nas', label: 'O nás' },
  { href: '#co-delame', label: 'Co děláme' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#pristup', label: 'Přístup' },
  { href: '#kontakt', label: 'Kontakt' },
] as const

export const kpis = [
  { value: 43, prefix: '+', suffix: ' mil. Kč', label: 'Nárůst portfolia v roce 2026 (+52 %)' },
  { value: 28, prefix: '', suffix: ' %', label: 'Zhodnocení v roce 2026' },
  { value: 70, prefix: '', suffix: ' %', label: 'Nárůst vybraných nemovitostí' },
  { value: 12, prefix: '', suffix: ' %', label: 'Výnos krátkodobých pronájmů' },
  { value: 153, prefix: '', suffix: '', label: 'Dokončených bytů napříč 6 projekty' },
] as const

export const pillars = [
  {
    index: '01',
    title: 'Stavební činnost & Development',
    text: 'Rezidenční projekty od záměru přes projektovou přípravu až po realizaci. Díky vlastní stavební kapacitě držíme kontrolu nad procesem, kvalitou i náklady.',
  },
  {
    index: '02',
    title: 'Realitní investice',
    text: 'Akvizice nemovitostí se skrytou přidanou hodnotou, rekonstrukce, optimalizace dispozic a výnosu. Zaměřujeme se na lokality s dlouhodobou poptávkou.',
  },
  {
    index: '03',
    title: 'Správa & pronájem',
    text: 'Správa portfolia pražských bytů pro dlouhodobé, střednědobé i krátkodobé pronájmy. Součástí strategie jsou také rekreační nemovitosti s výnosovým potenciálem.',
  },
] as const

export const participationTypes = [
  {
    title: 'Rezidenční development',
    text: 'Aktivně připravujeme a realizujeme bytové projekty po celé ČR.',
  },
  {
    title: 'Činžovní domy',
    text: 'Akvizice a rekonstrukce bytových domů s dlouhodobým potenciálem.',
  },
  {
    title: 'Rekreační nemovitosti',
    text: 'Nemovitosti pro krátkodobé pobyty a rekreaci s vysokou obsazeností.',
  },
] as const

export const participationBenefits = [
  'Minimální vstup a časový horizont na míru',
  'Plná transparentnost průběhu projektu',
  'Architektonická a investiční kontrola v jedněch rukou',
  'Výstupní strategie dohodnutá předem',
] as const

export const portfolioFilters = [
  'Vše',
  'Aktivní',
  'V realizaci',
  'Připravujeme',
  'Dokončeno',
] as const

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'praha-i',
    title: 'Portfolio pražských bytů I.',
    status: 'Aktivní',
    kind: 'Dlouhodobý pronájem',
    location: 'Praha',
    image: '/img/portfolio-prague-long.jpg',
    metric: '4,1 %',
    metricLabel: 'Výnos p.a.',
    summary: 'Stabilní pražské byty určené k dlouhodobému pronájmu.',
    details: [
      'Aktivní portfolio pražských bytů s důrazem na dlouhodobý pronájem.',
      'Výnos 4,1 % p.a. vychází z výběru lokality, dispozice a správy.',
      'Cílem je předvídatelný příjem a ochrana kapitálu v čase.',
    ],
  },
  {
    id: 'chalet-leo',
    title: 'Chalet Leo',
    status: 'Aktivní',
    kind: 'Rekreační nemovitost',
    location: 'Krkonoše',
    image: '/img/project-chalet-leo.jpg',
    gallery: [
      {
        src: '/img/chalet-leo-twilight.jpg',
        alt: 'Chalet Leo za soumraku s osvětlenou saunou',
      },
      {
        src: '/img/project-chalet-leo-day.jpg',
        alt: 'Chalet Leo za denního světla',
      },
      {
        src: '/img/chalet-leo-aerial.jpg',
        alt: 'Letecký pohled na Chalet Leo a zahradu',
      },
      {
        src: '/img/chalet-leo-garden.jpg',
        alt: 'Zahrada Chalet Leo při západu slunce',
      },
      {
        src: '/img/chalet-leo-kitchen.jpg',
        alt: 'Kuchyně a jídelna Chalet Leo',
      },
    ],
    summary: 'Připravovaná rekreační nemovitost v Krkonoších.',
    details: [
      'Rekreační nemovitost v Krkonoších, aktuálně ve fázi přípravy.',
      'Projekt má vlastní prezentaci s atmosférou místa a charakterem domu.',
      'Patří do strategie rekreačních nemovitostí s výnosovým potenciálem.',
    ],
    href: 'https://chaletleo.cz',
    hrefLabel: 'chaletleo.cz',
  },
  {
    id: 'praha-ii',
    title: 'Portfolio pražských bytů II.',
    status: 'Aktivní',
    kind: 'Střednědobé a krátkodobé pronájmy',
    location: 'Praha',
    image: '/img/portfolio-prague-short.jpg',
    metric: '9,6 %',
    metricLabel: 'Výnos p.a.',
    summary: 'Pražské byty pro střednědobé a krátkodobé pronájmy.',
    details: [
      'Aktivní portfolio zaměřené na střednědobé a krátkodobé pronájmy v Praze.',
      'Výnos 9,6 % p.a. stojí na obsazenosti, provozní kázni a kvalitě bytů.',
      'Správa zůstává pod kontrolou, aby výnos nebyl náhodou trhu.',
    ],
  },
  {
    id: 'kourim',
    title: 'BD Rezidence Kouřim',
    status: 'Připravujeme',
    kind: 'Development',
    location: 'Kouřim',
    image: '/img/project-kourim.jpg',
    gallery: [
      {
        src: '/img/project-kourim-aerial.jpg',
        alt: 'Letecký pohled na Rezidenci Kouřim',
      },
    ],
    summary: 'Developerský projekt v realizaci.',
    details: [
      'Rezidenční development v Kouřimi, aktuálně ve fázi realizace.',
      'Projekt má vlastní prezentaci s podrobnostmi o bydlení a lokalitě.',
      'Architektonický návrh i investiční kontrola zůstávají v jedněch rukou.',
    ],
    href: 'https://rezidencekourim.cz',
    hrefLabel: 'rezidencekourim.cz',
  },
  {
    id: 'loucna',
    title: 'BD Loučná',
    status: 'Dokončeno',
    kind: 'Nájemní bydlení',
    location: 'Loučná u Litvínova',
    image: '/img/project-loucna-lom.jpg',
    metric: '61 %',
    metricLabel: 'Růst za 1 rok od nákupu',
    summary: 'Dokončená rekonstrukce nájemního bydlení.',
    details: [
      'Rekonstrukce bytového domu v Loučné u Litvínova, určeného k nájemnímu bydlení.',
      'Za 1 rok od nákupu vzrostla hodnota o 61 %.',
      'Výsledek stojí na přidané hodnotě rekonstrukce, ne na spekulaci s trhem.',
    ],
  },
  {
    id: 'plzen',
    title: 'BD u Plzně',
    status: 'Aktivní',
    kind: 'Nájemní bydlení',
    location: 'Plzeň',
    image: '/img/project-line-plzen.jpg',
    metric: '89 %',
    metricLabel: 'Růst za 1 rok od nákupu',
    summary: 'Připravovaný projekt nájemního bydlení.',
    details: [
      'Developerský záměr nájemního bydlení u Plzně.',
      'Projekt je ve fázi přípravy. Ekonomika, právní struktura a výstupní strategie se nastavují předem.',
      'Zájemcům o spolupráci představíme konkrétní parametry při konzultaci.',
    ],
  },
]

export const completedProjects: CompletedProject[] = [
  {
    id: 'strakosch-2',
    title: 'Strakosch II.',
    units: 47,
    city: 'Kutná Hora',
    year: '2025',
    image: '/img/completed-strakosch-2.jpg',
    scope: 'Development management, akvizice, arch. návrh, inženýring, rekonstrukce.',
  },
  {
    id: 'gemini-kolin',
    title: 'Gemini Kolín',
    units: 34,
    city: 'Kolín',
    year: '2024',
    image: '/img/completed-kolin-after.jpg',
    cardImage: '/img/completed-kolin-monograph.jpg',
    beforeImage: '/img/completed-kolin-before.jpg',
    scope: 'Kompletní development management od A do Z, akvizice, arch. návrh, inženýring, stavba, prodej.',
  },
  {
    id: 'masarykova',
    title: 'Masarykova',
    units: 23,
    city: 'Humpolec',
    year: '2024',
    image: '/img/completed-masarykova.jpg',
    scope: 'Akvizice, architektonický návrh, inženýring, prodej.',
  },
  {
    id: 'jencova-vila',
    title: 'Jenčova vila',
    units: 6,
    city: 'Humpolec',
    year: '2024',
    image: '/img/completed-vila-jenc.jpg',
    scope: 'Akvizice, architektonický návrh, inženýring, prodej.',
  },
  {
    id: 'strakosch-1',
    title: 'Strakosch I.',
    units: 19,
    city: 'Kutná Hora',
    year: '2023',
    image: '/img/completed-strakosch-1.jpg',
    scope: 'Kompletní development management od A do Z, akvizice, arch. návrh, inženýring, stavba, prodej.',
  },
  {
    id: 'panorama',
    title: 'Panorama',
    units: 21,
    city: 'Havlíčkův Brod',
    year: '2023',
    image: '/img/completed-panorama.jpg',
    scope: 'Akvizice, architektonický návrh, inženýring, prodej.',
  },
]

export const philosophy = [
  {
    numeral: 'I',
    title: 'Výběr lokality',
    text: 'Zaměřujeme se na oblasti s prokazatelnou poptávkou a strukturálním růstem. Rozhoduje analýza dat, demografické trendy a dopravní dostupnost.',
  },
  {
    numeral: 'II',
    title: 'Rekonstrukce s přidanou hodnotou',
    text: 'Architektonický přístup k přestavbě generuje výrazně vyšší zhodnocení než standardní renovace. Optimalizace dispozic, materiálů a prostoru.',
  },
  {
    numeral: 'III',
    title: 'Rezidenční development',
    text: 'Komplexní projekty od záměru po kolaudaci. Architektonická i investorská kontrola v jedněch rukou eliminuje klíčová rizika.',
  },
  {
    numeral: 'IV',
    title: 'Ochrana kapitálu',
    text: 'Priorita není maximální výnos, ale udržitelný výnos s ochranou vloženého kapitálu. Konzervativní ocenění, jasné výstupní strategie.',
  },
] as const

export const processSteps = [
  {
    index: '01',
    title: 'Úvodní konzultace',
    text: '30 minut. Ujasníme si objem, časový horizont, očekávání a vhodný typ spolupráce.',
  },
  {
    index: '02',
    title: 'Konkrétní projekt',
    text: 'Představíme aktuální nebo připravovanou příležitost včetně základní ekonomiky, rizik a výstupní strategie.',
  },
  {
    index: '03',
    title: 'Individuální struktura',
    text: 'Nastavíme podmínky, zajištění, časový rámec a způsob výstupu podle konkrétního projektu.',
  },
  {
    index: '04',
    title: 'Průběžný reporting',
    text: 'Pravidelné informace o stavu projektu, harmonogramu a klíčových milnících.',
  },
] as const

export const pressItems = [
  {
    outlet: 'Kutnohorský deník',
    date: 'Březen 2022',
    title: 'Bývalý dům obuvníka Strakosche v Kutné Hoře se mění v luxusní bydlení',
    href: 'https://kutnohorsky.denik.cz/zpravy_region/byvaly-dum-obuvnika-strakosche-v-kutne-hore-se-meni-v-luxusni-bydleni-20220314.html',
  },
  {
    outlet: 'Kolínský deník',
    date: 'Únor 2022',
    title: 'Z ruiny s vymlácenými okny a byty bez koupelen by mělo vzniknout luxusní bydlení',
    href: 'https://kolinsky.denik.cz/zpravy_region/z-ruiny-s-vymlacenymi-okny-a-byty-bez-koupelen-by-melo-vzniknout-luxusni-bydleni.html',
  },
  {
    outlet: 'Aktuálně.cz',
    date: 'Listopad 2021',
    title: 'Jakeš Development pomáhá rozpohybovat trh bydlení',
    href: 'https://www.aktualne.cz/jakes-development-bratrska-sila-ktera-pomaha-rozpohybovat-tr/r~15f364e842c911ec9106ac1f6b220ee8/?lp=1',
  },
] as const

export const company = {
  name: 'Jakes.Estate s.r.o.',
  street: 'Dobrovského 873/30',
  city: '170 00 Praha 7',
  ico: '21411735',
  dic: 'CZ21411735',
  phone: '608 137 294',
  phoneHref: 'tel:+420608137294',
} as const
