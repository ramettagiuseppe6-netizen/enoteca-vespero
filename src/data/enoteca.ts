export interface StoryChapter {
  index: string;
  place: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  /** Progress along the Etna-to-Riposto topographic path (0 to 1) */
  pathProgress: number;
}

export interface OpeningHour {
  days: string;
  hours: string;
}

export const ENOTECA_INFO = {
  name: 'Enoteca Vespero',
  tagline: 'Vino vivo, senza fretta.',
  heroSub:
    'Una selezione di piccoli vignaioli italiani ed europei. Nessun carrello online: in cantina si sceglie parlandone insieme.',
  heroNote: 'Aperto oggi 17:00 - 23:00 · Via del Porto 14, Riposto (Demo)',
  addressLine1: 'Via del Porto 14',
  addressLine2: '95018 Riposto (CT) · Tra il mare e l’Etna (Sede dimostrativa)',
  mapsUrl: 'https://maps.google.com/?q=Riposto+CT',
  phoneDisplay: '+39 095 000 0142',
  phoneHref: 'tel:+390950000142',
  email: 'cantina@vespero-demo.it',
  instagramUrl: 'https://instagram.com',
  demoNotice: 'Sito vetrina dimostrativo · Catalogo, sede a Riposto e contatti sono illustrativi.',
};

export const STORY_COPY = {
  heading: 'Dal vulcano al mare di Riposto.',
  lead: 'Vespero nasce a Riposto, dove le strade di pietra lavica scendono dall’Etna fino alle banchine del porto. È un luogo pensato per fermarsi, ascoltare una storia e scegliere senza fretta.',
  paragraphs: [
    'Ogni bottiglia sugli scaffali racconta un pezzo di questo passaggio tra montagna e Ionio: vigne vecchie coltivate a mano sulle sciare, cantine fresche sotto volte di pietra e piccoli produttori che conosciamo per nome.',
  ],
  chapters: [
    {
      index: '01',
      place: 'Versanti dell’Etna',
      title: 'Le contrade laviche in quota',
      body: 'Partiamo dalle vigne ad alberello sui terrazzamenti scuri del vulcano, dove escursioni termiche e sabbia minerale danno vini tesi e profumati.',
      image: '/images/storia-etna.jpg',
      imageAlt: 'Vecchie vigne ad alberello su terrazzamenti in pietra lavica alle pendici dell’Etna',
      pathProgress: 0.14,
    },
    {
      index: '02',
      place: 'Cantina a Riposto',
      title: 'Pietra, buio e riposo lento',
      body: 'Le casse scendono dal vulcano fino alla nostra cantina a Riposto: qui le bottiglie riposano a temperatura naturale prima di salire sul banco.',
      image: '/images/storia-cantina.jpg',
      imageAlt: 'Interno della cantina in pietra con botti di legno, registro cartaceo e un calice di vino rosso',
      pathProgress: 0.45,
    },
    {
      index: '03',
      place: 'Via del Porto, Riposto',
      title: 'Un tavolo caldo vicino al mare',
      body: 'A pochi passi dal porto turistico e dal mercato, l’enoteca accoglie residenti e viaggiatori con la luce del tardo pomeriggio e due calici sempre pronti.',
      image: '/images/storia-riposto.jpg',
      imageAlt: 'Ingresso accogliente dell’enoteca in pietra lavica vicino al porto di Riposto con calici al sole',
      pathProgress: 0.76,
    },
    {
      index: '04',
      place: 'Al banco di zinco',
      title: 'Consiglio diretto, nessun acquisto online',
      body: 'Non usiamo listini automatici né carrelli: ci racconti cosa ami bere o cosa cucini stasera, e scegliamo insieme l’etichetta giusta.',
      image: '/images/hero-enoteca.jpg',
      imageAlt: 'Bottiglie artigianali e calici illuminati dal sole sul banco di zinco dell’enoteca',
      pathProgress: 0.98,
    },
  ] satisfies StoryChapter[],
};

export const OPENING_HOURS: OpeningHour[] = [
  { days: 'Martedì - Giovedì', hours: '16:30 - 22:30' },
  { days: 'Venerdì - Sabato', hours: '12:00 - 23:30' },
  { days: 'Domenica', hours: '17:00 - 21:30' },
  { days: 'Lunedì', hours: 'Riposo in cantina' },
];

export interface TastingOption {
  glasses: '3' | '5';
  theme: 'territori' | 'macerati' | 'riserve';
  setting: 'banco' | 'tavolo';
}

export const TASTING_DESCRIPTIONS: Record<
  TastingOption['theme'],
  {
    label: string;
    subtitle: string;
    detail: string;
    bottleColors: string[];
  }
> = {
  territori: {
    label: 'Territori italiani',
    subtitle: 'Dal versante nord dell’Etna alle colline delle Langhe',
    detail:
      'Un percorso tra suoli vulcanici, marne calcaree e brezza marina per leggere le differenze tra vitigni autoctoni.',
    bottleColors: ['#B64935', '#E0B95B', '#7B2231', '#D6803A', '#4D1724'],
  },
  macerati: {
    label: 'Macerati e anfore',
    subtitle: 'Bianchi sulle bucce, ossidazioni gentili e terracotta',
    detail:
      'Vini di trama e spezia che rimangono a contatto con le proprie bucce in anfora georgiana o legno grande.',
    bottleColors: ['#D98A3D', '#C96D2B', '#E3A84B', '#B8542A', '#DF9945'],
  },
  riserve: {
    label: 'Vecchie annate',
    subtitle: 'Bottiglie uscite dalla cantina sotterranea dopo lungo riposo',
    detail:
      'Assaggi verticali e annate mature stappate alla mescita per cogliere l’evoluzione terziaria senza fretta.',
    bottleColors: ['#4E1520', '#691D2C', '#381018', '#832934', '#5A1B27'],
  },
};
