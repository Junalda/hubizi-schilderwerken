/**
 * Centrale gegevensbron voor HubIzi Schilderwerken.
 *
 * Alle NAW-gegevens, diensten, werkwijze, waarden en veelgestelde vragen
 * staan hier op één plek, zodat de rest van de site hiervan afgeleid wordt.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  /** Korte lijst met wat de dienst concreet omvat. */
  highlights: string[];
  /** Waar deze dienst geschikt voor is. */
  suitedFor: string[];
  /** Naam van het pictogram in de Icon-component. */
  icon: string;
  /** Accentkleur uit de logohuisstijl. */
  accent: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Algemene site- en bedrijfsgegevens. */
export const SITE = {
  name: 'HubIzi Schilderwerken',
  shortName: 'HubIzi',
  legalName: 'HubIzi Schilderwerken',
  owner: 'Hubert C.J. Isidora',
  tagline: 'Perfectie in kleur. Vakmanschap, gedeeld.',
  description:
    'HubIzi Schilderwerken uit Waalwijk levert hoogwaardig schilderwerk, meubelspuitwerk en professionele afwerking voor particulieren, meubelzaken en timmerbedrijven. Precisie tot op de millimeter, met oog voor detail.',
  url: 'https://www.hubizischilderwerken.nl',
  locale: 'nl_NL',
  lang: 'nl',
  region: 'Waalwijk en omstreken',
  foundingYear: '2026',

  // Contactgegevens
  email: 'info@hubizischilderwerken.nl',
  phone: '+31 6 21403233',
  phoneDisplay: '06 21 40 32 33',
  phoneHref: 'tel:+31621403233',
  whatsappHref: 'https://wa.me/31621403233',

  // Adres (NAW)
  address: {
    street: 'Willaertpark 8',
    postalCode: '5144 VM',
    city: 'Waalwijk',
    region: 'Noord-Brabant',
    country: 'Nederland',
    countryCode: 'NL',
  },

  // Bedrijfsregistratie, vul aan zodra bekend
  kvk: '', // KvK-nummer (nog toe te voegen)
  vat: '', // btw-nummer (nog toe te voegen)

  // Geografische coördinaten van Waalwijk (voor JSON-LD / kaart)
  geo: {
    latitude: 51.6819,
    longitude: 5.0713,
  },

  openingHours: [
    { days: 'Maandag t/m vrijdag', hours: '08:00 tot 17:00' },
    { days: 'Zaterdag', hours: 'Op afspraak' },
    { days: 'Zondag', hours: 'Gesloten' },
  ],

  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    tiktok: 'https://www.tiktok.com/',
  },
} as const;

/** Hoofdnavigatie. */
export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Diensten', href: '/diensten' },
  { label: 'Over ons', href: '/over-ons' },
  { label: 'Contact', href: '/contact' },
];

/** De drie kerndiensten. */
export const SERVICES: Service[] = [
  {
    slug: 'schilderwerken',
    title: 'Schilderwerken',
    short: 'Strak binnen- en buitenschilderwerk met een duurzame afwerking.',
    description:
      'Van een frisse muur tot compleet buitenschilderwerk: HubIzi zorgt voor een strak, egaal en langdurig mooi resultaat. Elke ondergrond wordt zorgvuldig voorbewerkt, zodat de verf perfect hecht en jarenlang meegaat.',
    highlights: [
      'Binnen- en buitenschilderwerk',
      'Grondige voorbewerking en reparatie van de ondergrond',
      'Duurzame, kleurvaste verfsystemen',
      'Kozijnen, deuren, gevels en wanden',
    ],
    suitedFor: [
      'Particulieren en woningeigenaren',
      'Onderhoud en renovatie',
      'Timmerbedrijven en aannemers',
    ],
    icon: 'brush',
    accent: 'var(--accent-blue)',
  },
  {
    slug: 'spuiten-van-objecten',
    title: 'Spuiten van objecten',
    short: 'Meubels, deuren en panelen fabrieksmatig gespoten in de spuitcabine.',
    description:
      'In een professionele spuitcabine krijgen meubels, keukens, deuren en panelen een strakke, gelijkmatige laklaag zonder streken of stofinsluiting. Ideaal om bestaand meubilair een tweede leven te geven in precies de kleur die u wenst.',
    highlights: [
      'Spuitwerk in een stofvrije, professionele cabine',
      'Meubels, keukens, deuren, panelen en losse objecten',
      'Egale, fabrieksmatige laklaag zonder streken',
      'Vrije kleurkeuze op basis van heldere kleurstalen',
    ],
    suitedFor: [
      'Meubelzaken en interieurbouwers',
      'Particulieren met meubels of keukens',
      'Timmerbedrijven met maatwerk',
    ],
    icon: 'spray',
    accent: 'var(--accent-red)',
  },
  {
    slug: 'afwerken',
    title: 'Afwerken',
    short: 'De perfecte finish en bescherming voor een resultaat dat blijft.',
    description:
      'De afwerking maakt het verschil. HubIzi verzorgt het laatste, cruciale detail: een beschermende toplaag, een strakke finish en een zorgvuldige bescherming voor transport, zodat elk object gaaf en beschermd bij u aankomt.',
    highlights: [
      'Beschermende toplagen en eindlak',
      'Detailafwerking tot op de millimeter',
      'Bescherming en verpakking voor transport',
      'Nauwkeurige eindcontrole op kwaliteit',
    ],
    suitedFor: [
      'Projecten die af moeten met een perfecte finish',
      'Objecten die veilig vervoerd moeten worden',
      'B2B-partners met hoge kwaliteitseisen',
    ],
    icon: 'shield',
    accent: 'var(--accent-teal)',
  },
];

/** Werkwijze in vier stappen. */
export const PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Kennismaking & advies',
    description:
      'We bespreken uw wensen, bekijken het werk en denken mee over kleur, materiaal en de beste aanpak. U weet vooraf precies wat u kunt verwachten.',
  },
  {
    step: '02',
    title: 'Heldere offerte',
    description:
      'U ontvangt een duidelijke, vrijblijvende offerte met een transparante prijs en planning. Geen verrassingen achteraf.',
  },
  {
    step: '03',
    title: 'Vakkundige uitvoering',
    description:
      'Grondige voorbewerking, strak schilder- of spuitwerk en een nette werkomgeving. Precisie tot op de millimeter staat voorop.',
  },
  {
    step: '04',
    title: 'Oplevering & nazorg',
    description:
      'Samen lopen we het resultaat na. Pas als u tevreden bent, is de klus klaar, met advies voor behoud van het resultaat.',
  },
];

/** Kernwaarden van HubIzi. */
export const VALUES: Value[] = [
  {
    title: 'Vakmanschap',
    description:
      'Jarenlange ervaring als fijnbankwerker en schilder. Nauwkeurig werken op millimeterniveau, met oog voor elk detail.',
    icon: 'star',
  },
  {
    title: 'Precisie',
    description:
      'Een strak, egaal en duurzaam resultaat. Geen concessies aan kwaliteit, van voorbewerking tot de laatste laklaag.',
    icon: 'target',
  },
  {
    title: 'Kwaliteit',
    description:
      'Hoogwaardige materialen en moderne spuittechniek zorgen voor een afwerking die jarenlang mooi blijft.',
    icon: 'shield',
  },
  {
    title: 'Samenwerking',
    description:
      'Goed werk komt voort uit toewijding en samenwerking. Met u als klant én met collega-vakmensen in de regio.',
    icon: 'handshake',
  },
];

/** Veelgestelde vragen. */
export const FAQ: FaqItem[] = [
  {
    question: 'In welke regio werkt HubIzi Schilderwerken?',
    answer:
      'HubIzi is gevestigd in Waalwijk en werkt in Waalwijk en de omliggende gemeenten. Neem gerust contact op om te vragen of uw locatie binnen het werkgebied valt.',
  },
  {
    question: 'Kan ik mijn meubels of keuken laten spuiten?',
    answer:
      'Ja. In de professionele spuitcabine krijgen meubels, keukens, deuren en panelen een strakke, egale laklaag in de kleur van uw keuze. Zo geeft u bestaand meubilair een compleet nieuwe uitstraling.',
  },
  {
    question: 'Werkt HubIzi ook voor bedrijven?',
    answer:
      'Zeker. Naast particulieren werkt HubIzi voor meubelzaken, interieurbouwers en timmerbedrijven. Voor terugkerend spuit- en afwerkwerk zijn heldere afspraken op maat mogelijk.',
  },
  {
    question: 'Hoe wordt de kleur bepaald?',
    answer:
      'Op basis van duidelijke kleurstalen kiest u vooraf precies de gewenste kleur en glansgraad. Zo voorkomen we misverstanden en weet u exact hoe het eindresultaat eruit komt te zien.',
  },
  {
    question: 'Is een offerte gratis en vrijblijvend?',
    answer:
      'Ja. U ontvangt altijd een heldere, vrijblijvende offerte met een transparante prijs en planning. Pas als u akkoord bent, gaan we aan de slag.',
  },
  {
    question: 'Hoe kan ik een afspraak maken?',
    answer:
      'Vul het contactformulier in of bel of app naar 06 21 40 32 33. U krijgt zo snel mogelijk een reactie, meestal binnen één werkdag.',
  },
];

/** Kerncijfers / vertrouwenspunten voor op de homepage. */
export const STATS = [
  { value: '10+', label: 'jaar ervaring in het vak' },
  { value: 'mm', label: 'precisie tot op de millimeter' },
  { value: 'B2C & B2B', label: 'particulier en zakelijk' },
  { value: '100%', label: 'gericht op een perfect resultaat' },
] as const;
