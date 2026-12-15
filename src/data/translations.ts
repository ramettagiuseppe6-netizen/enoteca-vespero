export type Language = 'it' | 'en' | 'fr' | 'es';

export const LANGUAGE_OPTIONS: Array<{ code: Language; short: string; label: string }> = [
  { code: 'it', short: 'IT', label: 'Italiano' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'es', short: 'ES', label: 'Español' },
];

export interface StoryChapterCopy {
  index: string;
  place: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  pathProgress: number;
}

export interface SiteTranslation {
  metaTitle: string;
  skipLink: string;
  nav: {
    brandAria: string;
    mainAria: string;
    mobileAria: string;
    story: string;
    catalog: string;
    tastings: string;
    vintages: string;
    visit: string;
    inquireCta: string;
    menu: string;
    close: string;
    langLabel: string;
  };
  hero: {
    line1: string;
    line2: string;
    line3: string;
    sub: string;
    ctaCatalog: string;
    ctaStory: string;
    footNote: string;
    imgAlt: string;
  };
  story: {
    kicker: string;
    heading: string;
    lead: string;
    paragraph: string;
    chaptersAria: string;
    carouselAria: string;
    peakLabel: string;
    harborLabel: string;
    prevBtn: string;
    nextBtn: string;
    scrollHint: string;
    openJourney: string;
    closeJourney: string;
    exploreHint: string;
    chapters: StoryChapterCopy[];
  };
  catalog: {
    heading: string;
    lead: string;
    filterAria: string;
    categories: {
      Tutte: string;
      Bianchi: string;
      Macerati: string;
      Rossi: string;
      Bollicine: string;
    };
    searchLabel: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyBody: string;
    emptyReset: string;
    openBottleSuffix: string;
  };
  sheet: {
    prevBottle: string;
    nextBottle: string;
    closeSheet: string;
    grape: string;
    cellar: string;
    pairing: string;
    serving: string;
    note: string;
    inquireBtn: string;
    footNote: string;
    inquirePrefix: (name: string, producer: string, vintage: string) => string;
  };
  tasting: {
    headingLine1: string;
    headingLine2: string;
    lead: string;
    imgAlt: string;
    glassesUnit: string;
    atBar: string;
    privateTable: string;
    labelGlasses: string;
    optThree: string;
    optFive: string;
    labelTheme: string;
    optTerritories: string;
    optSkinContact: string;
    optOldVintages: string;
    labelPlace: string;
    optBar: string;
    optTable: string;
    cta: string;
    themes: {
      territori: { label: string; detail: string };
      macerati: { label: string; detail: string };
      riserve: { label: string; detail: string };
    };
    summaryPrefix: (glasses: number, themeLabel: string, settingText: string) => string;
  };
  vintages: {
    kicker: string;
    heading: string;
    lead: string;
    cardTitle: string;
    cardLead: string;
    labelBottle: string;
    placeholderBottle: string;
    labelEmail: string;
    placeholderEmail: string;
    errBottle: string;
    errEmail: string;
    submitIdle: string;
    submitLoading: string;
    doneTitle: string;
    doneBody: (query: string, email: string) => string;
    resetBtn: string;
  };
  contact: {
    headingLine1: string;
    headingLine2: string;
    addressSub: string;
    hoursAria: string;
    hours: Array<{ days: string; hours: string }>;
    callPrefix: string;
    emailBtn: string;
    bookTableBtn: string;
    streetViewTitle: string;
    streetViewSub: string;
    streetViewIframeTitle: string;
    streetViewOpenLink: string;
    demoNotice: string;
    footerAria: string;
  };
  contactChoice: {
    title: string;
    closeAria: string;
    lead: string;
    callNow: string;
    writeUs: string;
  };
  modal: {
    title: string;
    closeAria: string;
    lead: string;
    errName: string;
    errEmail: string;
    errMsg: string;
    labelName: string;
    placeholderName: string;
    labelEmail: string;
    placeholderEmail: string;
    labelMsg: string;
    placeholderMsg: string;
    submitIdle: string;
    submitLoading: string;
    sentTitle: string;
    sentBody: (name: string, email: string) => string;
    backBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslation> = {
  it: {
    metaTitle: 'Enoteca Vespero · Riposto · Cantina, Storia e Catalogo Vini',
    skipLink: 'Salta al contenuto principale',
    nav: {
      brandAria: 'Enoteca Vespero, torna all’inizio',
      mainAria: 'Navigazione principale',
      mobileAria: 'Menu mobile',
      story: 'Storia',
      catalog: 'Catalogo',
      tastings: 'Degustazioni',
      vintages: 'Annate',
      visit: 'Contatti',
      inquireCta: 'Contattaci',
      menu: 'Menu',
      close: 'Chiudi',
      langLabel: 'Lingua',
    },
    hero: {
      line1: 'Vino vivo,',
      line2: 'senza',
      line3: 'fretta.',
      sub: 'Una selezione di piccoli vignaioli italiani ed europei. Nessun carrello online: in cantina si sceglie parlandone insieme.',
      ctaCatalog: 'Esplora il catalogo',
      ctaStory: 'La nostra storia',
      footNote: 'Aperto oggi 17:00 - 23:00 · Corso Italia 9, 95018 Riposto (CT) · Demo',
      imgAlt: 'Tre bottiglie di vino artigianale e due calici illuminati dal sole su un bancone di zinco',
    },
    story: {
      kicker: 'La storia · Riposto, ai piedi dell’Etna',
      heading: 'Dal vulcano al mare di Riposto.',
      lead: 'Vespero nasce a Riposto, dove le strade di pietra lavica scendono dall’Etna fino alle banchine del porto. È un luogo pensato per fermarsi, ascoltare una storia e scegliere senza fretta.',
      paragraph:
        'Ogni bottiglia sugli scaffali racconta un pezzo di questo passaggio tra montagna e Ionio: vigne vecchie coltivate a mano sulle sciare, cantine fresche sotto volte di pietra e piccoli produttori che conosciamo per nome.',
      chaptersAria: 'Tappe del racconto',
      carouselAria: 'Immagini dal vulcano al porto di Riposto',
      peakLabel: 'Vetta dell’Etna',
      harborLabel: 'Porto di Riposto',
      prevBtn: 'Tappa precedente',
      nextBtn: 'Tappa successiva',
      scrollHint: 'Scorri o clicca una tappa',
      openJourney: 'Esplora le 4 tappe',
      closeJourney: 'Chiudi',
      exploreHint: 'Tocca il profilo dell’Etna o un puntino sul percorso',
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
          place: 'Corso Italia 9, Riposto',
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
      ],
    },
    catalog: {
      heading: 'Il catalogo',
      lead: 'Otto bottiglie sul banco questo mese, da produttori che lavorano in vigna senza forzature. Seleziona una bottiglia per aprire la scheda di cantina.',
      filterAria: 'Filtra per tipologia di vino',
      categories: {
        Tutte: 'Tutte',
        Bianchi: 'Bianchi',
        Macerati: 'Macerati',
        Rossi: 'Rossi',
        Bollicine: 'Bollicine',
      },
      searchLabel: 'Cerca per nome, vitigno, cantina o zona',
      searchPlaceholder: 'Cerca vitigno, zona, cantina...',
      emptyTitle: 'Nessuna bottiglia trovata',
      emptyBody:
        'Non ci sono etichette in mensola che corrispondono alla ricerca corrente. Puoi azzerare i filtri per rivedere tutta la selezione.',
      emptyReset: 'Mostra tutte le etichette',
      openBottleSuffix: 'Apri scheda tecnica',
    },
    sheet: {
      prevBottle: 'Bottiglia precedente',
      nextBottle: 'Bottiglia successiva',
      closeSheet: 'Chiudi scheda bottiglia',
      grape: 'Vitigno',
      cellar: 'Cantina',
      pairing: 'Abbinamenti',
      serving: 'Servizio',
      note: 'Nota',
      inquireBtn: 'Chiedi disponibilità in enoteca',
      footNote: 'Consultazione vetrina senza vendita online. Le bottiglie si ritirano o si scelgono in sede.',
      inquirePrefix: (name, producer, vintage) =>
        `Vorrei sapere se è disponibile in enoteca: ${name} (${producer}, ${vintage}).`,
    },
    tasting: {
      headingLine1: 'Vespero,',
      headingLine2: 'la sera.',
      lead: 'Ogni sera apriamo bottiglie fuori lista alla mescita. Puoi comporre un percorso su misura prima di passare in enoteca.',
      imgAlt: 'Cassetta di bottiglie in legno e due calici di vino rosso illuminati da una candela di sera',
      glassesUnit: 'calici',
      atBar: 'al banco con il cantiniere',
      privateTable: 'tavolo riservato in sala',
      labelGlasses: 'Calici nel percorso',
      optThree: 'Tre calici',
      optFive: 'Cinque calici',
      labelTheme: 'Taglio della degustazione',
      optTerritories: 'Territori',
      optSkinContact: 'Macerati',
      optOldVintages: 'Vecchie annate',
      labelPlace: 'Dove accomodarsi',
      optBar: 'Al banco',
      optTable: 'Tavolo privato',
      cta: 'Richiedi una degustazione',
      themes: {
        territori: {
          label: 'Territori italiani',
          detail:
            'Un percorso tra suoli vulcanici, marne calcaree e brezza marina per leggere le differenze tra vitigni autoctoni.',
        },
        macerati: {
          label: 'Macerati e anfore',
          detail:
            'Vini di trama e spezia che rimangono a contatto con le proprie bucce in anfora georgiana o legno grande.',
        },
        riserve: {
          label: 'Vecchie annate',
          detail:
            'Assaggi verticali e annate mature stappate alla mescita per cogliere l’evoluzione terziaria senza fretta.',
        },
      },
      summaryPrefix: (glasses, themeLabel, settingText) =>
        `Richiesta degustazione: percorso ${glasses} calici (${themeLabel}), ${settingText}.`,
    },
    vintages: {
      kicker: 'Ricerca in cantina',
      heading: 'Cerchi un’annata precisa?',
      lead: 'Oltre alle otto etichette sul banco, la cantina sotterranea custodisce poche bottiglie di vecchie vendemmie e formati particolari. Scrivici cosa cerchi prima di passare.',
      cardTitle: 'Verifica disponibilità in cantina',
      cardLead: 'Indica vino, produttore o annata per ricevere conferma diretta prima della visita.',
      labelBottle: 'Vino o produttore',
      placeholderBottle: 'Es. Etna Rosso 2018, Barolo...',
      labelEmail: 'La tua email',
      placeholderEmail: 'nome@esempio.it',
      errBottle: 'Indica il nome della bottiglia o del produttore che stai cercando.',
      errEmail: 'Inserisci un indirizzo email valido per la risposta.',
      submitIdle: 'Chiedi disponibilità',
      submitLoading: 'Verifica in corso...',
      doneTitle: 'Richiesta registrata (demo vetrina)',
      doneBody: (query, email) =>
        `Hai chiesto informazioni per "${query}". In produzione la risposta partirebbe verso ${email}.`,
      resetBtn: 'Nuova richiesta',
    },
    contact: {
      headingLine1: 'Passa in',
      headingLine2: 'enoteca',
      addressSub: '95018 Riposto (CT) · La Vineria (Sede dimostrativa)',
      hoursAria: 'Orari di apertura',
      hours: [
        { days: 'Martedì - Giovedì', hours: '16:30 - 22:30' },
        { days: 'Venerdì - Sabato', hours: '12:00 - 23:30' },
        { days: 'Domenica', hours: '17:00 - 21:30' },
        { days: 'Lunedì', hours: 'Riposo in cantina' },
      ],
      callPrefix: 'Chiama',
      emailBtn: 'Email',
      bookTableBtn: 'Prenota un tavolo',
      streetViewTitle: 'La Vineria · Corso Italia 9',
      streetViewSub: 'Esplora la facciata su Corso Italia, a pochi passi dal porto di Riposto.',
      streetViewIframeTitle: 'Google Street View de La Vineria in Corso Italia 9, Riposto',
      streetViewOpenLink: 'Apri in Google Street View',
      demoNotice: 'Sito vetrina dimostrativo · Catalogo, orari e recapiti telefonici sono illustrativi.',
      footerAria: 'Link di navigazione a piè di pagina',
    },
    contactChoice: {
      title: 'Contattaci',
      closeAria: 'Chiudi opzioni di contatto',
      lead: 'Corso Italia 9, Riposto. Scegli se chiamarci direttamente o lasciarci un messaggio.',
      callNow: 'Chiama ora',
      writeUs: 'Scrivici',
    },
    modal: {
      title: 'Scrivi alla cantina',
      closeAria: 'Chiudi finestra di contatto',
      lead: 'Chiedi se una bottiglia è pronta in cantina o proponi una sera per la degustazione. Nessun pagamento online.',
      errName: 'Inserisci il tuo nome prima di inviare la richiesta.',
      errEmail: 'Inserisci un indirizzo email valido per ricevere risposta.',
      errMsg: 'Scrivi una breve nota su bottiglia, annata o serata desiderata.',
      labelName: 'Nome e cognome',
      placeholderName: 'Il tuo nome',
      labelEmail: 'Email',
      placeholderEmail: 'nome@esempio.it',
      labelMsg: 'Bottiglia, annata o serata di interesse',
      placeholderMsg:
        'Es. Vorrei sapere se avete ancora Selce Rossa 2021 o riservare due posti al banco venerdì.',
      submitIdle: 'Invia richiesta demo',
      submitLoading: 'Invio simulato in corso...',
      sentTitle: 'Richiesta registrata (modalità demo)',
      sentBody: (name, email) =>
        `Grazie ${name}. In un sito collegato questa nota arriverebbe a ${email}. Questa versione vetrina non invia messaggi reali.`,
      backBtn: 'Torna al sito',
    },
  },
  en: {
    metaTitle: 'Enoteca Vespero · Riposto · Cellar, Story and Wine Catalog',
    skipLink: 'Skip to main content',
    nav: {
      brandAria: 'Enoteca Vespero, back to top',
      mainAria: 'Main navigation',
      mobileAria: 'Mobile menu',
      story: 'Story',
      catalog: 'Catalog',
      tastings: 'Tastings',
      vintages: 'Vintages',
      visit: 'Visit',
      inquireCta: 'Contact us',
      menu: 'Menu',
      close: 'Close',
      langLabel: 'Language',
    },
    hero: {
      line1: 'Living wine,',
      line2: 'never',
      line3: 'rushed.',
      sub: 'A curation of small Italian and European growers. No online checkout: in the cellar we choose together.',
      ctaCatalog: 'Browse the catalog',
      ctaStory: 'Our story',
      footNote: 'Open today 17:00 - 23:00 · Corso Italia 9, 95018 Riposto (CT) · Demo',
      imgAlt: 'Three artisanal wine bottles and two glasses catching late sunlight on a zinc counter',
    },
    story: {
      kicker: 'Our story · Riposto, at the foot of Mount Etna',
      heading: 'From the volcano to Riposto harbor.',
      lead: 'Vespero is rooted in Riposto, where lava-stone streets descend from Mount Etna right to the harbor docks. A warm room built to pause, listen, and choose at your own pace.',
      paragraph:
        'Every bottle on the shelf carries a piece of this corridor between mountain and Ionian Sea: old bush vines tended by hand on volcanic ash, cool stone vaults, and winemakers we know personally.',
      chaptersAria: 'Story stages',
      carouselAria: 'Images from Mount Etna to Riposto harbor',
      peakLabel: 'Etna summit',
      harborLabel: 'Riposto harbor',
      prevBtn: 'Previous stage',
      nextBtn: 'Next stage',
      scrollHint: 'Scroll or select a stage',
      openJourney: 'Explore the 4 stages',
      closeJourney: 'Close',
      exploreHint: 'Tap Mount Etna or any dot along the route',
      chapters: [
        {
          index: '01',
          place: 'Etna slopes',
          title: 'High volcanic terraces',
          body: 'We begin in old bush-trained vineyards perched on dark basalt terraces, where mountain nights and mineral sand shape focused, aromatic wines.',
          image: '/images/storia-etna.jpg',
          imageAlt: 'Old bush-trained Etna vineyards on dark volcanic stone terraces',
          pathProgress: 0.14,
        },
        {
          index: '02',
          place: 'Cellar in Riposto',
          title: 'Stone, shade and slow rest',
          body: 'Cases come down from the mountain into our cool Riposto cellar, where bottles rest undisturbed until they are ready for the bar.',
          image: '/images/storia-cantina.jpg',
          imageAlt: 'Stone wine cellar with oak casks, paper ledger, and a glass of red wine',
          pathProgress: 0.45,
        },
        {
          index: '03',
          place: 'Corso Italia 9, Riposto',
          title: 'A warm table near the sea',
          body: 'Steps from the marina and fish market, the wine shop welcomes neighbors and travelers with afternoon light and two glasses always ready.',
          image: '/images/storia-riposto.jpg',
          imageAlt: 'Welcoming volcanic stone wine shop doorway near Riposto harbor with two glasses outside',
          pathProgress: 0.76,
        },
        {
          index: '04',
          place: 'At the zinc counter',
          title: 'Direct advice, no online cart',
          body: 'No automated price lists or shopping carts: tell us what you enjoy drinking or cooking tonight, and we pick the right bottle together.',
          image: '/images/hero-enoteca.jpg',
          imageAlt: 'Artisanal wine bottles and glasses in warm sunlight on a zinc bar',
          pathProgress: 0.98,
        },
      ],
    },
    catalog: {
      heading: 'The catalog',
      lead: 'Eight bottles resting on the counter this month, from growers who farm without shortcuts. Select any bottle to open its cellar sheet.',
      filterAria: 'Filter by wine style',
      categories: {
        Tutte: 'All',
        Bianchi: 'Whites',
        Macerati: 'Skin-contact',
        Rossi: 'Reds',
        Bollicine: 'Sparkling',
      },
      searchLabel: 'Search by wine, grape, grower, or region',
      searchPlaceholder: 'Search grape, region, grower...',
      emptyTitle: 'No matching bottles',
      emptyBody:
        'No bottles currently on the shelf match your search. Reset the filters to view the full selection.',
      emptyReset: 'Show all bottles',
      openBottleSuffix: 'Open tasting sheet',
    },
    sheet: {
      prevBottle: 'Previous bottle',
      nextBottle: 'Next bottle',
      closeSheet: 'Close bottle sheet',
      grape: 'Grape',
      cellar: 'Winemaking',
      pairing: 'Pairings',
      serving: 'Serving',
      note: 'Note',
      inquireBtn: 'Ask availability in shop',
      footNote: 'Showcase catalog with no online sales. Bottles are selected and collected in person.',
      inquirePrefix: (name, producer, vintage) =>
        `I would like to check in-shop availability for: ${name} (${producer}, ${vintage}).`,
    },
    tasting: {
      headingLine1: 'Vespero,',
      headingLine2: 'by night.',
      lead: 'Each evening we pour off-list bottles by the glass. Shape a tasting flight to your taste before visiting the cellar.',
      imgAlt: 'Wooden wine crate and two glasses of red wine lit by candlelight at dusk',
      glassesUnit: 'glasses',
      atBar: 'at the bar with our cellar host',
      privateTable: 'reserved lounge table',
      labelGlasses: 'Flight length',
      optThree: 'Three glasses',
      optFive: 'Five glasses',
      labelTheme: 'Tasting focus',
      optTerritories: 'Territories',
      optSkinContact: 'Skin-contact',
      optOldVintages: 'Back vintages',
      labelPlace: 'Seating',
      optBar: 'At the bar',
      optTable: 'Private table',
      cta: 'Request a tasting',
      themes: {
        territori: {
          label: 'Italian terroirs',
          detail:
            'A flight across volcanic soils, limestone marl, and sea breeze to compare native grape expressions.',
        },
        macerati: {
          label: 'Amber & amphora',
          detail:
            'Textured whites fermented on their skins in Georgian clay qvevri or large neutral oak.',
        },
        riserve: {
          label: 'Back vintages',
          detail:
            'Mature cellar bottles poured by the glass to explore tertiary depth at an unhurried pace.',
        },
      },
      summaryPrefix: (glasses, themeLabel, settingText) =>
        `Tasting request: ${glasses}-glass flight (${themeLabel}), ${settingText}.`,
    },
    vintages: {
      kicker: 'Cellar lookup',
      heading: 'Looking for a specific vintage?',
      lead: 'Beyond the eight bottles on the counter, our stone vault holds small allocations of older harvests and rare formats. Ask us before you drop by.',
      cardTitle: 'Check cellar availability',
      cardLead: 'Name a bottle, grower, or vintage to receive a direct reply before visiting.',
      labelBottle: 'Wine or grower',
      placeholderBottle: 'e.g. Etna Rosso 2018, Barolo...',
      labelEmail: 'Your email',
      placeholderEmail: 'name@example.com',
      errBottle: 'Enter the bottle or grower you are looking for.',
      errEmail: 'Enter a valid email address so we can reply.',
      submitIdle: 'Check availability',
      submitLoading: 'Checking...',
      doneTitle: 'Request logged (demo mode)',
      doneBody: (query, email) =>
        `You inquired about "${query}". On a live site the reply would be sent to ${email}.`,
      resetBtn: 'New inquiry',
    },
    contact: {
      headingLine1: 'Visit the',
      headingLine2: 'cellar',
      addressSub: '95018 Riposto (CT) · La Vineria (Demo location)',
      hoursAria: 'Opening hours',
      hours: [
        { days: 'Tuesday - Thursday', hours: '16:30 - 22:30' },
        { days: 'Friday - Saturday', hours: '12:00 - 23:30' },
        { days: 'Sunday', hours: '17:00 - 21:30' },
        { days: 'Monday', hours: 'Closed in cellar' },
      ],
      callPrefix: 'Call',
      emailBtn: 'Email',
      bookTableBtn: 'Book a table',
      streetViewTitle: 'La Vineria · Corso Italia 9',
      streetViewSub: 'Preview the storefront on Corso Italia, steps away from Riposto harbor.',
      streetViewIframeTitle: 'Google Street View of La Vineria at Corso Italia 9, Riposto',
      streetViewOpenLink: 'Open in Google Street View',
      demoNotice: 'Demo showcase website · Catalog, hours, and phone numbers are illustrative.',
      footerAria: 'Footer navigation links',
    },
    contactChoice: {
      title: 'Contact us',
      closeAria: 'Close contact options',
      lead: 'Corso Italia 9, Riposto. Choose whether to call the cellar directly or send a message.',
      callNow: 'Call now',
      writeUs: 'Write to us',
    },
    modal: {
      title: 'Message the cellar',
      closeAria: 'Close contact window',
      lead: 'Ask whether a bottle is ready in the cellar or suggest an evening for a tasting. No online payment.',
      errName: 'Please enter your name before sending.',
      errEmail: 'Please enter a valid email address.',
      errMsg: 'Write a short note about the bottle, vintage, or evening.',
      labelName: 'Full name',
      placeholderName: 'Your name',
      labelEmail: 'Email',
      placeholderEmail: 'name@example.com',
      labelMsg: 'Bottle, vintage, or evening of interest',
      placeholderMsg: 'e.g. Checking if Selce Rossa 2021 is available or booking two bar seats on Friday.',
      submitIdle: 'Send demo inquiry',
      submitLoading: 'Sending demo request...',
      sentTitle: 'Inquiry logged (demo mode)',
      sentBody: (name, email) =>
        `Thank you, ${name}. On a live site this note would go to ${email}. This showcase version sends no real email.`,
      backBtn: 'Back to site',
    },
  },
  fr: {
    metaTitle: 'Enoteca Vespero · Riposto · Cave, Histoire et Catalogue',
    skipLink: 'Aller au contenu principal',
    nav: {
      brandAria: 'Enoteca Vespero, retour en haut',
      mainAria: 'Navigation principale',
      mobileAria: 'Menu mobile',
      story: 'Histoire',
      catalog: 'Catalogue',
      tastings: 'Dégustations',
      vintages: 'Millésimes',
      visit: 'Contact',
      inquireCta: 'Contactez-nous',
      menu: 'Menu',
      close: 'Fermer',
      langLabel: 'Langue',
    },
    hero: {
      line1: 'Vin vivant,',
      line2: 'sans',
      line3: 'hâte.',
      sub: 'Une sélection de petits vignerons italiens et européens. Pas de panier en ligne: en cave, nous choisissons ensemble.',
      ctaCatalog: 'Voir le catalogue',
      ctaStory: 'Notre histoire',
      footNote: 'Ouvert aujourd’hui 17:00 - 23:00 · Corso Italia 9, 95018 Riposto (CT) · Démo',
      imgAlt: 'Trois bouteilles artisanales et deux verres baignés de soleil sur un comptoir en zinc',
    },
    story: {
      kicker: 'Notre histoire · Riposto, au pied de l’Etna',
      heading: 'Du volcan jusqu’au port de Riposto.',
      lead: 'Vespero est né à Riposto, là où les rues en pierre de lave descendent de l’Etna jusqu’aux quais du port. Un lieu pensé pour prendre le temps d’écouter et de choisir.',
      paragraph:
        'Chaque bouteille sur nos étagères raconte ce passage entre montagne et mer Ionienne: vieilles vignes travaillées à la main sur cendres volcaniques, voûtes fraîches et vignerons connus par leur prénom.',
      chaptersAria: 'Étapes du récit',
      carouselAria: 'Images de l’Etna au port de Riposto',
      peakLabel: 'Sommet de l’Etna',
      harborLabel: 'Port de Riposto',
      prevBtn: 'Étape précédente',
      nextBtn: 'Étape suivante',
      scrollHint: 'Faites défiler ou touchez une étape',
      openJourney: 'Explorer les 4 étapes',
      closeJourney: 'Fermer',
      exploreHint: 'Touchez l’Etna ou un point du parcours',
      chapters: [
        {
          index: '01',
          place: 'Versants de l’Etna',
          title: 'Les terrasses volcaniques en altitude',
          body: 'Tout commence dans les vieilles vignes en gobelet sur basalte noir, où fraîcheur nocturne et sable minéral signent des vins droits et parfumés.',
          image: '/images/storia-etna.jpg',
          imageAlt: 'Vieilles vignes en gobelet sur terrasses de pierre volcanique au pied de l’Etna',
          pathProgress: 0.14,
        },
        {
          index: '02',
          place: 'Cave à Riposto',
          title: 'Pierre, pénombre et repos lent',
          body: 'Les caisses descendent du volcan vers notre cave à Riposto, où les bouteilles reposent à température naturelle avant de monter au comptoir.',
          image: '/images/storia-cantina.jpg',
          imageAlt: 'Cave voûtée en pierre avec fûts en bois, registre papier et un verre de vin rouge',
          pathProgress: 0.45,
        },
        {
          index: '03',
          place: 'Corso Italia 9, Riposto',
          title: 'Une table chaleureuse près de la mer',
          body: 'À deux pas du port et du marché, la cave accueille habitants et voyageurs sous la lumière dorée avec deux verres toujours prêts.',
          image: '/images/storia-riposto.jpg',
          imageAlt: 'Entrée conviviale de la cave en pierre volcanique près du port de Riposto',
          pathProgress: 0.76,
        },
        {
          index: '04',
          place: 'Au comptoir en zinc',
          title: 'Conseil direct, zéro achat en ligne',
          body: 'Aucun tarif automatique ni panier: dites-nous ce que vous aimez boire ou cuisiner ce soir, nous choisissons la bouteille ensemble.',
          image: '/images/hero-enoteca.jpg',
          imageAlt: 'Bouteilles artisanales et verres au soleil sur le comptoir en zinc',
          pathProgress: 0.98,
        },
      ],
    },
    catalog: {
      heading: 'Le catalogue',
      lead: 'Huit bouteilles posées sur le comptoir ce mois-ci, issues de domaines sans artifices. Sélectionnez un flacon pour ouvrir sa fiche.',
      filterAria: 'Filtrer par type de vin',
      categories: {
        Tutte: 'Tous',
        Bianchi: 'Blancs',
        Macerati: 'Macérés',
        Rossi: 'Rouges',
        Bollicine: 'Effervescents',
      },
      searchLabel: 'Rechercher par nom, cépage, domaine ou région',
      searchPlaceholder: 'Cépage, région, domaine...',
      emptyTitle: 'Aucune bouteille trouvée',
      emptyBody:
        'Aucune étiquette sur l’étagère ne correspond à votre recherche. Réinitialisez les filtres pour tout revoir.',
      emptyReset: 'Afficher toutes les bouteilles',
      openBottleSuffix: 'Ouvrir la fiche',
    },
    sheet: {
      prevBottle: 'Bouteille précédente',
      nextBottle: 'Bouteille suivante',
      closeSheet: 'Fermer la fiche',
      grape: 'Cépage',
      cellar: 'Vinification',
      pairing: 'Accords',
      serving: 'Service',
      note: 'Note',
      inquireBtn: 'Vérifier la disponibilité sur place',
      footNote: 'Site vitrine sans vente en ligne. Les bouteilles se choisissent et se retirent sur place.',
      inquirePrefix: (name, producer, vintage) =>
        `Je souhaite vérifier la disponibilité en cave pour: ${name} (${producer}, ${vintage}).`,
    },
    tasting: {
      headingLine1: 'Vespero,',
      headingLine2: 'le soir.',
      lead: 'Chaque soir, nous ouvrons des bouteilles hors carte au verre. Composez votre parcours avant de passer à la cave.',
      imgAlt: 'Caisse en bois et deux verres de vin rouge éclairés à la bougie',
      glassesUnit: 'verres',
      atBar: 'au comptoir avec le caviste',
      privateTable: 'table réservée en salle',
      labelGlasses: 'Nombre de verres',
      optThree: 'Trois verres',
      optFive: 'Cinq verres',
      labelTheme: 'Thème du parcours',
      optTerritories: 'Terroirs',
      optSkinContact: 'Macérés',
      optOldVintages: 'Vieux millésimes',
      labelPlace: 'Installation',
      optBar: 'Au comptoir',
      optTable: 'Table privée',
      cta: 'Demander une dégustation',
      themes: {
        territori: {
          label: 'Terroirs italiens',
          detail:
            'Un itinéraire entre sols volcaniques, marnes calcaires et brise marine pour lire chaque cépage autochtone.',
        },
        macerati: {
          label: 'Macérés et amphores',
          detail:
            'Des blancs de texture macérés sur peaux en qvevri géorgien ou grand fût de chêne.',
        },
        riserve: {
          label: 'Vieux millésimes',
          detail:
            'Bouteilles de garde sorties de notre cave souterraine et servies au verre sans précipitation.',
        },
      },
      summaryPrefix: (glasses, themeLabel, settingText) =>
        `Demande de dégustation: parcours ${glasses} verres (${themeLabel}), ${settingText}.`,
    },
    vintages: {
      kicker: 'Recherche en cave',
      heading: 'Vous cherchez un millésime précis?',
      lead: 'Au-delà des huit flacons du comptoir, notre cave garde de petites quantités de millésimes anciens et grands formats. Écrivez-nous avant de passer.',
      cardTitle: 'Vérifier en cave',
      cardLead: 'Indiquez un vin, un domaine ou une année pour obtenir une confirmation directe.',
      labelBottle: 'Vin ou domaine',
      placeholderBottle: 'Ex. Etna Rosso 2018, Barolo...',
      labelEmail: 'Votre email',
      placeholderEmail: 'nom@exemple.fr',
      errBottle: 'Indiquez le vin ou le vigneron recherché.',
      errEmail: 'Indiquez une adresse email valide pour la réponse.',
      submitIdle: 'Vérifier la disponibilité',
      submitLoading: 'Vérification...',
      doneTitle: 'Demande enregistrée (mode démo)',
      doneBody: (query, email) =>
        `Vous avez demandé "${query}". Sur un site en production, la réponse partirait vers ${email}.`,
      resetBtn: 'Nouvelle demande',
    },
    contact: {
      headingLine1: 'Passer à',
      headingLine2: 'la cave',
      addressSub: '95018 Riposto (CT) · La Vineria (Adresse démo)',
      hoursAria: 'Horaires d’ouverture',
      hours: [
        { days: 'Mardi - Jeudi', hours: '16:30 - 22:30' },
        { days: 'Vendredi - Samedi', hours: '12:00 - 23:30' },
        { days: 'Dimanche', hours: '17:00 - 21:30' },
        { days: 'Lundi', hours: 'Fermé' },
      ],
      callPrefix: 'Appeler',
      emailBtn: 'Email',
      bookTableBtn: 'Réserver une table',
      streetViewTitle: 'La Vineria · Corso Italia 9',
      streetViewSub: 'Aperçu direct de la façade sur Corso Italia, à deux pas du port de Riposto.',
      streetViewIframeTitle: 'Google Street View de La Vineria au Corso Italia 9, Riposto',
      streetViewOpenLink: 'Ouvrir dans Google Street View',
      demoNotice: 'Site vitrine de démonstration · Catalogue, horaires et téléphone sont illustratifs.',
      footerAria: 'Liens de navigation en pied de page',
    },
    contactChoice: {
      title: 'Contactez-nous',
      closeAria: 'Fermer les options de contact',
      lead: 'Corso Italia 9, Riposto. Choisissez d’appeler la cave directement ou de nous écrire.',
      callNow: 'Appeler maintenant',
      writeUs: 'Écrivez-nous',
    },
    modal: {
      title: 'Écrire à la cave',
      closeAria: 'Fermer la fenêtre de contact',
      lead: 'Demandez si une bouteille est prête en cave ou proposez un soir de dégustation. Aucun paiement en ligne.',
      errName: 'Veuillez saisir votre nom avant d’envoyer.',
      errEmail: 'Veuillez saisir une adresse email valide.',
      errMsg: 'Ajoutez un court message sur la bouteille ou la soirée souhaitée.',
      labelName: 'Nom et prénom',
      placeholderName: 'Votre nom',
      labelEmail: 'Email',
      placeholderEmail: 'nom@exemple.fr',
      labelMsg: 'Bouteille, millésime ou soirée',
      placeholderMsg:
        'Ex. Savoir si Selce Rossa 2021 est disponible ou réserver deux places au comptoir vendredi.',
      submitIdle: 'Envoyer la demande démo',
      submitLoading: 'Envoi simulé...',
      sentTitle: 'Demande enregistrée (mode démo)',
      sentBody: (name, email) =>
        `Merci ${name}. Sur un site actif, ce message irait vers ${email}. Cette vitrine n’envoie pas d’email réel.`,
      backBtn: 'Retour au site',
    },
  },
  es: {
    metaTitle: 'Enoteca Vespero · Riposto · Bodega, Historia y Catálogo',
    skipLink: 'Ir al contenido principal',
    nav: {
      brandAria: 'Enoteca Vespero, volver arriba',
      mainAria: 'Navegación principal',
      mobileAria: 'Menú móvil',
      story: 'Historia',
      catalog: 'Catálogo',
      tastings: 'Catas',
      vintages: 'Añadas',
      visit: 'Contacto',
      inquireCta: 'Contáctanos',
      menu: 'Menú',
      close: 'Cerrar',
      langLabel: 'Idioma',
    },
    hero: {
      line1: 'Vino vivo,',
      line2: 'sin',
      line3: 'prisa.',
      sub: 'Una selección de pequeños viticultores italianos y europeos. Sin carrito online: en la vinoteca elegimos conversando.',
      ctaCatalog: 'Ver el catálogo',
      ctaStory: 'Nuestra historia',
      footNote: 'Abierto hoy 17:00 - 23:00 · Corso Italia 9, 95018 Riposto (CT) · Demo',
      imgAlt: 'Tres botellas artesanales y dos copas bañadas por el sol sobre una barra de zinc',
    },
    story: {
      kicker: 'Nuestra historia · Riposto, al pie del Etna',
      heading: 'Del volcán al mar de Riposto.',
      lead: 'Vespero nace en Riposto, donde las calles de piedra volcánica bajan desde el Etna hasta el puerto. Un espacio cálido pensado para detenerse y elegir sin prisas.',
      paragraph:
        'Cada botella en la estantería cuenta un tramo de este camino entre montaña y mar Jónico: viñas viejas en vaso trabajadas a mano, bóvedas frescas de piedra y bodegueros que conocemos por su nombre.',
      chaptersAria: 'Etapas del relato',
      carouselAria: 'Imágenes del Etna al puerto de Riposto',
      peakLabel: 'Cumbre del Etna',
      harborLabel: 'Puerto de Riposto',
      prevBtn: 'Etapa anterior',
      nextBtn: 'Etapa siguiente',
      scrollHint: 'Desplaza o toca una etapa',
      openJourney: 'Explorar las 4 etapas',
      closeJourney: 'Cerrar',
      exploreHint: 'Toca el Etna o un punto del recorrido',
      chapters: [
        {
          index: '01',
          place: 'Laderas del Etna',
          title: 'Terrazas volcánicas en altura',
          body: 'Empezamos en viñas viejas en vaso sobre basalto oscuro, donde el contraste térmico y la arena mineral crean vinos tensos y aromáticos.',
          image: '/images/storia-etna.jpg',
          imageAlt: 'Viñas viejas en vaso sobre bancales de piedra volcánica en el Etna',
          pathProgress: 0.14,
        },
        {
          index: '02',
          place: 'Bodega en Riposto',
          title: 'Piedra, penumbra y reposo lento',
          body: 'Las cajas bajan del volcán a nuestra bodega en Riposto, donde reposan a temperatura natural antes de subir a la barra.',
          image: '/images/storia-cantina.jpg',
          imageAlt: 'Bodega de piedra con barricas, cuaderno y una copa de vino tinto',
          pathProgress: 0.45,
        },
        {
          index: '03',
          place: 'Corso Italia 9, Riposto',
          title: 'Una mesa cálida junto al mar',
          body: 'A pocos pasos del puerto deportivo y el mercado, la vinoteca recibe a vecinos y viajeros con luz de tarde y dos copas siempre listas.',
          image: '/images/storia-riposto.jpg',
          imageAlt: 'Entrada acogedora en piedra volcánica cerca del puerto de Riposto con copas al sol',
          pathProgress: 0.76,
        },
        {
          index: '04',
          place: 'En la barra de zinc',
          title: 'Consejo directo, sin compra online',
          body: 'No usamos listados automáticos ni carritos: cuéntanos qué te gusta beber o cocinar esta noche y elegimos la botella juntos.',
          image: '/images/hero-enoteca.jpg',
          imageAlt: 'Botellas artesanales y copas iluminadas por el sol en la barra de zinc',
          pathProgress: 0.98,
        },
      ],
    },
    catalog: {
      heading: 'El catálogo',
      lead: 'Ocho botellas en la barra este mes, de viticultores que trabajan la viña sin atajos. Toca cualquier botella para ver su ficha.',
      filterAria: 'Filtrar por tipo de vino',
      categories: {
        Tutte: 'Todos',
        Bianchi: 'Blancos',
        Macerati: 'Brisados',
        Rossi: 'Tintos',
        Bollicine: 'Espumosos',
      },
      searchLabel: 'Buscar por nombre, uva, bodega o zona',
      searchPlaceholder: 'Buscar uva, zona, bodega...',
      emptyTitle: 'Sin coincidencias',
      emptyBody:
        'Ninguna etiqueta en el estante coincide con tu búsqueda actual. Restablece los filtros para ver toda la selección.',
      emptyReset: 'Mostrar todas las botellas',
      openBottleSuffix: 'Abrir ficha técnica',
    },
    sheet: {
      prevBottle: 'Botella anterior',
      nextBottle: 'Botella siguiente',
      closeSheet: 'Cerrar ficha',
      grape: 'Variedad',
      cellar: 'Elaboración',
      pairing: 'Maridaje',
      serving: 'Servicio',
      note: 'Nota',
      inquireBtn: 'Consultar disponibilidad en tienda',
      footNote: 'Catálogo escaparate sin venta online. Las botellas se eligen y recogen en la vinoteca.',
      inquirePrefix: (name, producer, vintage) =>
        `Me gustaría saber si está disponible en tienda: ${name} (${producer}, ${vintage}).`,
    },
    tasting: {
      headingLine1: 'Vespero,',
      headingLine2: 'de noche.',
      lead: 'Cada tarde abrimos botellas fuera de carta por copas. Diseña un recorrido a tu medida antes de visitarnos.',
      imgAlt: 'Caja de madera con botellas y dos copas de vino tinto a la luz de una vela',
      glassesUnit: 'copas',
      atBar: 'en barra con el sumiller',
      privateTable: 'mesa reservada en sala',
      labelGlasses: 'Copas del recorrido',
      optThree: 'Tres copas',
      optFive: 'Cinco copas',
      labelTheme: 'Estilo de la cata',
      optTerritories: 'Territorios',
      optSkinContact: 'Brisados',
      optOldVintages: 'Añadas viejas',
      labelPlace: 'Ubicación',
      optBar: 'En la barra',
      optTable: 'Mesa privada',
      cta: 'Solicitar una cata',
      themes: {
        territori: {
          label: 'Territorios italianos',
          detail:
            'Un viaje entre suelos volcánicos, margas calcáreas y brisa marina para comparar variedades autóctonas.',
        },
        macerati: {
          label: 'Brisados y ánfora',
          detail:
            'Blancos con textura macerados con sus pieles en ánfora georgiana o madera grande.',
        },
        riserve: {
          label: 'Añadas viejas',
          detail:
            'Botellas de guarda salidas de nuestra cava subterránea y servidas por copas con calma.',
        },
      },
      summaryPrefix: (glasses, themeLabel, settingText) =>
        `Solicitud de cata: recorrido de ${glasses} copas (${themeLabel}), ${settingText}.`,
    },
    vintages: {
      kicker: 'Búsqueda en cava',
      heading: '¿Buscas una añada concreta?',
      lead: 'Además de las ocho botellas en barra, nuestra cava guarda pequeñas partidas de cosechas antiguas y formatos especiales. Consúltanos antes de venir.',
      cardTitle: 'Consultar disponibilidad',
      cardLead: 'Indica vino, productor o añada para recibir confirmación directa antes de tu visita.',
      labelBottle: 'Vino o productor',
      placeholderBottle: 'Ej. Etna Rosso 2018, Barolo...',
      labelEmail: 'Tu email',
      placeholderEmail: 'nombre@ejemplo.es',
      errBottle: 'Indica el vino o productor que buscas.',
      errEmail: 'Introduce un email válido para responderte.',
      submitIdle: 'Consultar disponibilidad',
      submitLoading: 'Comprobando...',
      doneTitle: 'Solicitud registrada (modo demo)',
      doneBody: (query, email) =>
        `Consultaste por "${query}". En el sitio real la respuesta llegaría a ${email}.`,
      resetBtn: 'Nueva consulta',
    },
    contact: {
      headingLine1: 'Pasa por',
      headingLine2: 'la vinoteca',
      addressSub: '95018 Riposto (CT) · La Vineria (Sede demostrativa)',
      hoursAria: 'Horario de apertura',
      hours: [
        { days: 'Martes - Jueves', hours: '16:30 - 22:30' },
        { days: 'Viernes - Sábado', hours: '12:00 - 23:30' },
        { days: 'Domingo', hours: '17:00 - 21:30' },
        { days: 'Lunes', hours: 'Descanso en cava' },
      ],
      callPrefix: 'Llamar',
      emailBtn: 'Email',
      bookTableBtn: 'Reservar mesa',
      streetViewTitle: 'La Vineria · Corso Italia 9',
      streetViewSub: 'Vista directa de la fachada en Corso Italia, a pocos pasos del puerto de Riposto.',
      streetViewIframeTitle: 'Google Street View de La Vineria en Corso Italia 9, Riposto',
      streetViewOpenLink: 'Abrir en Google Street View',
      demoNotice: 'Sitio escaparate de demostración · Catálogo, horarios y teléfono son ilustrativos.',
      footerAria: 'Enlaces de navegación del pie de página',
    },
    contactChoice: {
      title: 'Contáctanos',
      closeAria: 'Cerrar opciones de contacto',
      lead: 'Corso Italia 9, Riposto. Elige si prefieres llamarnos directamente o escribirnos.',
      callNow: 'Llamar ahora',
      writeUs: 'Escríbenos',
    },
    modal: {
      title: 'Escribe a la bodega',
      closeAria: 'Cerrar ventana de contacto',
      lead: 'Pregunta si una botella está lista en cava o propón una tarde de cata. Sin pagos online.',
      errName: 'Escribe tu nombre antes de enviar.',
      errEmail: 'Introduce una dirección de email válida.',
      errMsg: 'Escribe una breve nota sobre la botella, añada o tarde deseada.',
      labelName: 'Nombre y apellidos',
      placeholderName: 'Tu nombre',
      labelEmail: 'Email',
      placeholderEmail: 'nombre@ejemplo.es',
      labelMsg: 'Botella, añada o tarde de interés',
      placeholderMsg:
        'Ej. Quisiera saber si tenéis Selce Rossa 2021 o reservar dos sitios en barra el viernes.',
      submitIdle: 'Enviar solicitud demo',
      submitLoading: 'Envío simulado...',
      sentTitle: 'Solicitud registrada (modo demo)',
      sentBody: (name, email) =>
        `Gracias ${name}. En un sitio real este aviso llegaría a ${email}. Esta versión escaparate no envía correos reales.`,
      backBtn: 'Volver al sitio',
    },
  },
};

export interface WineLocalizedText {
  vinification: string;
  tastingNote: string;
  pairing: string;
  shelfNote: string;
}

export const WINE_TRANSLATIONS: Record<Language, Record<string, WineLocalizedText>> = {
  it: {
    'pietra-chiara': {
      vinification:
        'Macerazione di 18 giorni sulle bucce in tino aperto di rovere, affinamento sulle fecce fini per 14 mesi senza filtrazione.',
      tastingNote:
        'Albicocca disidratata, foglia di tè nero, scorza d’arancia amara e un finale salino che pulisce il palato.',
      pairing:
        'Prosciutto crudo tagliato al coltello, formaggi d’alpeggio stagionati, pesci al forno con erbe.',
      shelfNote: 'Disponibile al calice il venerdì',
    },
    'brezza-rosa': {
      vinification:
        'Pressatura diretta e rifermentazione spontanea in bottiglia con mosto della stessa vendemmia, non sboccato.',
      tastingNote: 'Fragolina di bosco, pompelmo rosa, crosta di pane e una bollicina fine e viva.',
      pairing: 'Aperitivo d’inizio serata, fritture leggere di verdure, focaccia calda con rosmarino.',
      shelfNote: 'Tappo a corona, servire fresco',
    },
    'selce-rossa': {
      vinification:
        'Vigne ad alberello a 750 metri su sabbie vulcaniche. Fermentazione in acciaio e 12 mesi in botte grande di castagno.',
      tastingNote: 'Marasca croccante, cenere, macchia mediterranea e un tannino sottile ma teso.',
      pairing: 'Costata alla brace, caponata siciliana, funghi porcini arrosto.',
      shelfNote: 'Consigliato aprire 20 minuti prima',
    },
    'nebbia-alta': {
      vinification:
        'Diraspatura parziale, lieviti indigeni e maturazione per 16 mesi in botti di rovere di Slavonia da 25 ettolitri.',
      tastingNote: 'Rosa appassita, lampone, liquirizia e un sorso asciutto di grande precisione.',
      pairing: 'Tajarin al ragù bianco, brasato leggero, toma piemontese.',
      shelfNote: 'Riserva di cantina a tiratura limitata',
    },
    'sale-di-monte': {
      vinification:
        'Vendemmia tardiva manuale su pendii di scisto quarzifero, pressatura soffice e sosta di 9 mesi in acciaio e acacia.',
      tastingNote: 'Pera bianca, salvia fresca, pietra focaia e una lama acida verticale.',
      pairing: 'Trota affumicata, canederli alle erbe, asparagi bianchi.',
      shelfNote: 'Bottiglia slanciata di montagna',
    },
    'vespro-scuro': {
      vinification:
        'Fermentazione spontanea in cemento vetrificato e affinamento per 18 mesi in tonneaux usati.',
      tastingNote: 'Prugna scura, tabacco biondo, erbe secche e finale lungo di pietra bagnata.',
      pairing: 'Bistecca alla fiorentina, pici al ragù d’anatra, pecorino toscano.',
      shelfNote: 'Ideale per lungo affinamento',
    },
    'ambra-d-argilla': {
      vinification:
        'Breve criomacerazione, fermentazione lenta con batonnage settimanale per 12 mesi prima dell’imbottigliamento.',
      tastingNote: 'Mela cotogna, miele di castagno, camomilla e spiccata sapidità minerale.',
      pairing: 'Risotto allo zafferano, coniglio alle erbe, formaggi erborinati dolci.',
      shelfNote: 'Bianco di struttura da attesa',
    },
    'ombra-di-rovere': {
      vinification:
        'Base fermentata in legno vecchio, almeno 48 mesi sui lieviti in bottiglia senza aggiunta di sciroppo di dosaggio.',
      tastingNote: 'Nocciola tostata, cedro candito, brioche appena sfornata e grande tensione gessosa.',
      pairing: 'Crudo di mare, culatello, ravioli di borragine e burro fuso.',
      shelfNote: 'Sboccatura recente, zero dosaggio',
    },
  },
  en: {
    'pietra-chiara': {
      vinification:
        '18 days skin contact in open oak vats, aged 14 months on fine lees without filtration.',
      tastingNote: 'Dried apricot, black tea leaf, bitter orange peel, and a clean saline finish.',
      pairing: 'Hand-sliced cured ham, aged mountain cheeses, herb-roasted sea fish.',
      shelfNote: 'Poured by the glass on Fridays',
    },
    'brezza-rosa': {
      vinification:
        'Direct press and spontaneous bottle refermentation using must from the same harvest, undisgorged.',
      tastingNote: 'Wild strawberry, pink grapefruit, warm bread crust, and lively fine bubbles.',
      pairing: 'Early-evening aperitif, crisp vegetable fritters, warm rosemary focaccia.',
      shelfNote: 'Crown cap, serve well chilled',
    },
    'selce-rossa': {
      vinification:
        'Bush-trained vines at 750 m on volcanic ash. Steel fermentation followed by 12 months in large chestnut casks.',
      tastingNote: 'Crisp sour cherry, volcanic ash, wild Mediterranean herbs, and fine-grained grip.',
      pairing: 'Chargrilled ribeye, Sicilian caponata, roasted porcini mushrooms.',
      shelfNote: 'Open 20 minutes before serving',
    },
    'nebbia-alta': {
      vinification:
        'Partial destemming, native yeast, and 16 months maturation in 25 hl Slavonian oak casks.',
      tastingNote: 'Dried rose petal, raspberry, licorice root, and a dry, focused palate.',
      pairing: 'Tajarin with white ragù, braised veal, aged Piedmontese toma.',
      shelfNote: 'Limited cellar allocation',
    },
    'sale-di-monte': {
      vinification:
        'Late hand-harvest on quartz-schist slopes, gentle press, 9 months in steel and acacia.',
      tastingNote: 'White pear, fresh sage, flintstone, and a crisp vertical acidity.',
      pairing: 'Smoked trout, herb dumplings, white asparagus.',
      shelfNote: 'Slender mountain bottle',
    },
    'vespro-scuro': {
      vinification:
        'Spontaneous fermentation in glass-lined concrete and 18 months aging in neutral tonneaux.',
      tastingNote: 'Dark plum, blond tobacco, dried thyme, and a long wet-stone finish.',
      pairing: 'Florentine steak, duck ragù pasta, aged Tuscan pecorino.',
      shelfNote: 'Suited for long cellar aging',
    },
    'ambra-d-argilla': {
      vinification:
        'Brief cold soak, slow fermentation with weekly batonnage for 12 months before bottling.',
      tastingNote: 'Quince, chestnut honey, chamomile, and deep mineral salinity.',
      pairing: 'Saffron risotto, herb-braised rabbit, mild blue cheeses.',
      shelfNote: 'Structured white built to age',
    },
    'ombra-di-rovere': {
      vinification:
        'Base wine fermented in old oak, minimum 48 months on the lees with zero dosage.',
      tastingNote: 'Toasted hazelnut, candied citron, warm brioche, and chalky tension.',
      pairing: 'Raw seafood, culatello, borage ravioli with melted butter.',
      shelfNote: 'Recent disgorgement, zero dosage',
    },
  },
  fr: {
    'pietra-chiara': {
      vinification:
        'Macération de 18 jours en cuve ouverte de chêne, élevage de 14 mois sur lies fines sans filtration.',
      tastingNote: 'Abricot sec, feuille de thé noir, zeste d’orange amère et finale saline nette.',
      pairing: 'Jambon cru tranché au couteau, fromages d’alpage affinés, poisson rôti aux herbes.',
      shelfNote: 'Servi au verre le vendredi',
    },
    'brezza-rosa': {
      vinification:
        'Pressurage direct et prise de mousse spontanée en bouteille avec moût de la même vendange, non dégorgé.',
      tastingNote: 'Fraise des bois, pamplemousse rose, croûte de pain et bulle fine et vive.',
      pairing: 'Apéritif d’ouverture, friture légère de légumes, focaccia chaude au romarin.',
      shelfNote: 'Capsule couronne, servir frais',
    },
    'selce-rossa': {
      vinification:
        'Vignes en gobelet à 750 m sur cendres volcaniques. Cuve inox puis 12 mois en grand foudre de châtaignier.',
      tastingNote: 'Griotte croquante, cendre, maquis méditerranéen et tanins fins et tendus.',
      pairing: 'Côte de bœuf grillée, caponata sicilienne, cèpes rôtis.',
      shelfNote: 'À ouvrir 20 minutes avant service',
    },
    'nebbia-alta': {
      vinification:
        'Éraflage partiel, levures indigènes et élevage de 16 mois en foudre de chêne de Slavonie.',
      tastingNote: 'Rose fanée, framboise, réglisse et bouche sèche d’une grande précision.',
      pairing: 'Tajarin au ragoût blanc, veau braisé, tome piémontaise.',
      shelfNote: 'Réserve de cave en quantité limitée',
    },
    'sale-di-monte': {
      vinification:
        'Vendange manuelle tardive sur schistes quartzeux, pressurage doux, 9 mois en inox et acacia.',
      tastingNote: 'Poire blanche, sauge fraîche, pierre à fusil et acidité droite et verticale.',
      pairing: 'Truite fumée, quenelles aux herbes, asperges blanches.',
      shelfNote: 'Flûte de montagne élancée',
    },
    'vespro-scuro': {
      vinification:
        'Fermentation spontanée en cuve béton et élevage de 18 mois en tonneaux anciens.',
      tastingNote: 'Prune noire, tabac blond, herbes sèches et longue finale de pierre humide.',
      pairing: 'Côte à la florentine, pici au canard, pecorino toscan.',
      shelfNote: 'Taillé pour une longue garde',
    },
    'ambra-d-argilla': {
      vinification:
        'Courte macération à froid, fermentation lente avec bâtonnage hebdomadaire pendant 12 mois.',
      tastingNote: 'Coing, miel de châtaignier, camomille et salinité minérale affirmée.',
      pairing: 'Risotto au safran, lapin aux herbes, pâtes persillées douces.',
      shelfNote: 'Blanc de structure à garder',
    },
    'ombra-di-rovere': {
      vinification:
        'Vin de base fermenté en vieux bois, au moins 48 mois sur lattes sans liqueur de dosage.',
      tastingNote: 'Noisette grillée, cédrat confit, brioche tiède et belle tension crayeuse.',
      pairing: 'Poissons crus, culatello, raviolis à la bourrache et beurre fondu.',
      shelfNote: 'Dégorgement récent, zéro dosage',
    },
  },
  es: {
    'pietra-chiara': {
      vinification:
        'Maceración de 18 días con pieles en tina abierta de roble, crianza de 14 meses sobre lías finas sin filtrar.',
      tastingNote: 'Albaricoque seco, hoja de té negro, piel de naranja amarga y final salino limpio.',
      pairing: 'Jamón curado a cuchillo, quesos de montaña curados, pescado al horno con hierbas.',
      shelfNote: 'Disponible por copas los viernes',
    },
    'brezza-rosa': {
      vinification:
        'Prensado directo y segunda fermentación espontánea en botella con mosto de la misma vendimia, sin degüelle.',
      tastingNote: 'Fresa silvestre, pomelo rosa, corteza de pan y burbuja fina y viva.',
      pairing: 'Aperitivo de inicio de tarde, fritura ligera de verduras, focaccia tibia con romero.',
      shelfNote: 'Tapón corona, servir bien frío',
    },
    'selce-rossa': {
      vinification:
        'Viñas en vaso a 750 m sobre arena volcánica. Fermentación en acero y 12 meses en tonel grande de castaño.',
      tastingNote: 'Guinda crujiente, ceniza, monte bajo mediterráneo y tanino fino y tenso.',
      pairing: 'Chuleta a la brasa, caponata siciliana, boletus asados.',
      shelfNote: 'Abrir 20 minutos antes de servir',
    },
    'nebbia-alta': {
      vinification:
        'Despalillado parcial, levaduras autóctonas y 16 meses de crianza en fudres de roble de Eslavonia.',
      tastingNote: 'Rosa seca, frambuesa, regaliz y un paso seco de gran precisión.',
      pairing: 'Tajarin con ragú blanco, estofado suave, queso toma piamontés.',
      shelfNote: 'Reserva de cava en tirada limitada',
    },
    'sale-di-monte': {
      vinification:
        'Vendimia manual tardía en laderas de esquisto, prensado suave y 9 meses en acero y acacia.',
      tastingNote: 'Pera blanca, salvia fresca, piedra de sílex y acidez vertical muy nítida.',
      pairing: 'Trucha ahumada, albóndigas de hierbas, espárragos blancos.',
      shelfNote: 'Botella estilizada de montaña',
    },
    'vespro-scuro': {
      vinification:
        'Fermentación espontánea en cemento vitrificado y 18 meses de crianza en tonneaux usados.',
      tastingNote: 'Ciruela negra, tabaco rubio, hierbas secas y largo final de piedra húmeda.',
      pairing: 'Chuletón a la florentina, pasta con ragú de pato, pecorino toscano.',
      shelfNote: 'Ideal para guarda prolongada',
    },
    'ambra-d-argilla': {
      vinification:
        'Breve maceración en frío, fermentación lenta con batonnage semanal durante 12 meses.',
      tastingNote: 'Membrillo, miel de castaño, manzanilla y marcada salinidad mineral.',
      pairing: 'Risotto al azafrán, conejo a las hierbas, quesos azules suaves.',
      shelfNote: 'Blanco con estructura de guarda',
    },
    'ombra-di-rovere': {
      vinification:
        'Vino base fermentado en madera vieja, al menos 48 meses sobre lías sin adición de licor de expedición.',
      tastingNote: 'Avellana tostada, cidra confitada, brioche recién horneado y tensión calcárea.',
      pairing: 'Marisco crudo, culatello, raviolis de borraja con mantequilla fundida.',
      shelfNote: 'Degüelle reciente, cero dosaje',
    },
  },
};
