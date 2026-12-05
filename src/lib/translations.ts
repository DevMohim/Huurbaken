export const locales = ["de", "en"] as const;

export type Locale = (typeof locales)[number];

const de = {
  nav: {
    primary: "Hauptnavigation",
    process: "So funktioniert's",
    benefits: "Vorteile",
    properties: "Erwerbsprofil",
    faq: "FAQ",
    cta: "Angebot anfordern",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    language: "Sprache wählen",
  },
  propertyTypes: {
    eigentumswohnung: "Eigentumswohnung",
    mehrfamilienhaus: "Mehrfamilienhaus",
    einfamilienhaus: "Einfamilienhaus / Reihenhaus",
    wohngeschaeftshaus: "Wohn- & Geschäftshaus",
  },
  conditions: {
    sanierungsbeduerftig: "Sanierungsbedürftig",
    gepflegt: "Gepflegt",
    neuwertig: "Neuwertig",
  },
  timelines: {
    asap: "So schnell wie möglich",
    oneToThree: "In 1–3 Monaten",
    threeToSix: "In 3–6 Monaten",
    priceOnly: "Erst eine Preiseinschätzung",
  },
  salutations: {
    herr: "Herr",
    frau: "Frau",
    divers: "Divers",
  },
  callbacks: {
    phone: "Per Telefon",
    email: "Per E-Mail",
    either: "Beides gleichermaßen",
  },
  fields: {
    reference: "Referenznummer",
    received: "Eingegangen am",
    propertyType: "Immobilientyp",
    plz: "Postleitzahl",
    city: "Stadt",
    area: "Wohnfläche",
    units: "Vermietete Einheiten",
    rent: "Jahresnettokaltmiete",
    condition: "Zustand",
    timeline: "Zeitrahmen",
    name: "Name",
    email: "E-Mail",
    phone: "Telefon",
    callback: "Rückrufpräferenz",
    notes: "Anmerkungen",
    consent: "Datenschutz-Einwilligung",
  },
  hero: {
    badge: "Provisionsfrei · diskret · unverbindlich",
    heading:
      "Ihre vermietete Immobilie direkt verkauft – Mieter bleiben im Haus.",
    description:
      "Als privater Käufer erwerben wir Wohnimmobilien ohne Makler, ohne Besichtigungstouren und ohne Sanierungspflicht. Sie erhalten eine kostenfreie, unverbindliche und diskrete Bewertung.",
    benefits: [
      "Mieter bleiben im Haus – keine Kündigung, kein Umzug",
      "Provisionsfreier Verkauf ohne Makler",
      "Kostenfreie, unverbindliche Bewertung",
    ],
    visualCaption: "Direktkauf · provisionsfrei",
    form: {
      title: "Jetzt unverbindlich bewerten",
      plzLabel: "Postleitzahl",
      plzPlaceholder: "z. B. 10115",
      typeLabel: "Immobilientyp",
      typePlaceholder: "Bitte auswählen",
      submit: "Bewertung starten",
      note: "Kostenfrei und unverbindlich. Ihre Angaben werden diskret behandelt.",
      status: "Ihre Angaben wurden vorgemerkt.",
      errors: {
        plzRequired: "Bitte geben Sie eine Postleitzahl ein.",
        plzInvalid: "Die PLZ besteht aus genau fünf Ziffern.",
        typeRequired: "Bitte wählen Sie einen Immobilientyp.",
      },
    },
  },
  trust: {
    ariaLabel: "Ihre Vorteile beim Direktverkauf",
    items: {
      commission: {
        title: "Provisionsfrei",
        sub: "Keine Verkaufsprovision",
      },
      viewings: {
        title: "Ohne Besichtigungstouren",
        sub: "Weniger Störungen für Mieter",
      },
      condition: {
        title: "Im aktuellen Zustand",
        sub: "Keine Renovierung nötig",
      },
      leases: {
        title: "Mietverträge bleiben",
        sub: "Für Mieter ändert sich nichts",
      },
    },
  },
  process: {
    title: "So funktioniert's",
    description:
      "In drei klaren Schritten von der Anfrage bis zur Beurkundung – ohne Makler, ohne Besichtigungstouren.",
    steps: [
      {
        title: "Angaben senden",
        body: "Sie füllen den vierstufigen Fragebogen aus – kostenlos, unverbindlich und diskret.",
        timing: "Dauer: wenige Minuten",
      },
      {
        title: "Prüfung & Angebot",
        body: "Wir prüfen Ihre Eckdaten und unterbreiten Ihnen ein individuelles Angebot.",
        timing: "Typischerweise innerhalb weniger Werktage",
      },
      {
        title: "Notar & Auszahlung",
        body: "Nach der Beurkundung beim Notar und der Erfüllung der vereinbarten Voraussetzungen erfolgt die Auszahlung.",
        timing: "Nach Beurkundung und erfüllten Voraussetzungen",
      },
    ],
  },
  comparison: {
    title: "Direktverkauf statt Maklerverkauf",
    description:
      "Der Unterschied auf einen Blick – provisionsfrei, ohne öffentliche Besichtigungen und ohne Räumung.",
    tableCaption:
      "Vergleich zwischen klassischem Maklerverkauf und Direktverkauf an Huurbaken",
    columns: {
      criteria: "Kriterium",
      broker: "Klassischer Maklerverkauf",
      direct: "Direktverkauf an Huurbaken",
    },
    rows: {
      commission: {
        label: "Verkaufsprovision",
        broker: "Maklerprovision fällig",
        direct: "Provisionsfrei für Sie",
      },
      viewings: {
        label: "Besichtigungen",
        broker: "Öffentliche Besichtigungstouren",
        direct: "Keine Besichtigungstouren",
      },
      condition: {
        label: "Zustand",
        broker: "Oft Vorbereitung und Renovierung",
        direct: "Verkauf im aktuellen Zustand",
      },
      tenants: {
        label: "Mieter",
        broker: "Käufer wünschen häufig freien Verkauf",
        direct: "Mieter bleiben im Haus",
      },
      process: {
        label: "Abwicklung",
        broker: "Exposé, Portalpräsenz, mehrere Termine",
        direct: "Diskrete Prüfung, direkte Abwicklung",
      },
      timeline: {
        label: "Zeitrahmen",
        broker: "Abhängig von Nachfrage und Begehung",
        direct: "Nach Ihren Vorstellungen",
      },
    },
    disclaimer:
      "Vereinfachende Darstellung – die Bedingungen hängen vom jeweiligen Einzelfall ab.",
  },
  acquisition: {
    title: "Unser Erwerbsprofil",
    description:
      "Wir erwerben vermietete Wohnimmobilien in unterschiedlichen Lagen und Situationen – diskret und im aktuellen Zustand.",
    items: {
      rentedFlats: {
        title: "Vermietete Wohnungen",
        body: "Einzelwohnungen mit bestehenden Mietverhältnissen – ganz ohne Räumung.",
      },
      multiFamily: {
        title: "Mehrfamilienhäuser",
        body: "Häuser mit 3 bis 50+ Einheiten in Ballungsräumen und B-/C-Städten.",
      },
      portfolios: {
        title: "Wohnportfolios",
        body: "Mehrere Objekte auf einmal – auch über Stadtgrenzen hinweg.",
      },
      maintenance: {
        title: "Instandhaltungsrückstand",
        body: "Objekte mit Sanierungs- und Instandhaltungsrückstand.",
      },
      complexTenancies: {
        title: "Komplexe Mietverhältnisse",
        body: "Langjährige Mietverträge, unterschiedliche Mieterfälle, Sondervereinbarungen.",
      },
      mixedUse: {
        title: "Wohn- & Geschäftshäuser",
        body: "Mischnutzung mit vermieteten Wohn- und Gewerbeeinheiten.",
      },
    },
  },
  cases: {
    title: "Beispielverläufe",
    badge: "Demo",
    note: "Die folgenden Verläufe sind fiktive Demo-Beispiele und stellen keine tatsächlichen Transaktionen dar.",
    items: {
      leipzig: {
        title: "Mehrfamilienhaus, Leipzig – 8 Einheiten",
        body: "Vermietetes Objekt mit langjährigen Mietverhältnissen und leichtem Instandhaltungsrückstand. Ablauf: diskrete Prüfung der Eckdaten, individuelles Angebot, Beurkundung beim Notar – die Mieter blieben im Haus.",
      },
      bielefeld: {
        title: "Erbfall, Bielefeld – 2 Wohneinheiten",
        body: "Verkauf aus einer Erbschaft ohne eigenen Nutzungswunsch. Die Eigentümer wollten zuerst eine unverbindliche Preiseinschätzung und entschieden sich anschließend für den Direktverkauf.",
      },
      kassel: {
        title: "Wohnportfolio, Kassel – 14 Einheiten",
        body: "Kleinportfolio mit gemischten Mietverhältnissen. Prüfung und Abwicklung über einen zentralen Ansprechpartner – ohne öffentliche Besichtigungstouren.",
      },
    },
  },
  faq: {
    title: "Häufige Fragen",
    description:
      "Antworten auf die wichtigsten Fragen rund um den Verkauf einer vermieteten Immobilie.",
    items: {
      leases: {
        question: "Bleiben die bestehenden Mietverträge bestehend?",
        answer:
          "Beim Verkauf einer vermieteten Immobilie gelten die bestehenden Mietverträge grundsätzlich fort (unter anderem nach § 566 BGB – „Kauf bricht nicht Miete“). Ob in Ihrem Einzelfall Besonderheiten gelten, sollte eine Rechtsberatung klären – diese Website ersetzt keine individuelle Rechtsberatung.",
      },
      free: {
        question: "Ist die Bewertung wirklich kostenlos und unverbindlich?",
        answer:
          "Ja. Anfrage und Bewertung sind kostenfrei und unverbindlich – Sie entscheiden in Ruhe, ob Sie ein Angebot annehmen möchten.",
      },
      renovation: {
        question: "Kann ich ein Objekt in schlechtem Zustand verkaufen?",
        answer:
          "Ja. Wir erwerben Objekte im aktuellen Zustand – ohne Renovierungspflicht. Der Zustand fließt selbstverständlich in die Bewertung ein.",
      },
      payment: {
        question: "Wann erfolgt die Zahlung?",
        answer:
          "Die Zahlung erfolgt nach der Beurkundung beim Notar und nach Erfüllung der vereinbarten Voraussetzungen (z. B. Eintragung im Grundbuch). Die genauen Bedingungen werden vorab im Angebot transparent beschrieben.",
      },
      nextSteps: {
        question: "Was passiert nach dem Absenden meiner Anfrage?",
        answer:
          "Wir prüfen Ihre Angaben und melden uns über den von Ihnen gewählten Kontaktweg. Eine Rückmeldung ist typischerweise innerhalb weniger Werktage zu erwarten – ein konkreter Zeitraum ist nicht garantiert.",
      },
      data: {
        question: "Wie werden meine Daten behandelt?",
        answer:
          "Ihre Angaben werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und diskret behandelt. Details finden Sie in der Datenschutzerklärung.",
      },
    },
  },
  footer: {
    tagline:
      "Diskreter Immobilienankauf vermieteter Wohnimmobilien – provisionsfrei und ohne Umzug für Ihre Mieter.",
    navigation: "Navigation",
    legal: "Rechtliches",
    demoNote:
      "Fiktive Demo-Website: Firma, Kontaktdaten und Inhalte sind Beispieldaten und müssen vor einem echten Launch ersetzt werden.",
    copyright: "© {year} Huurbaken – Demo",
  },
  funnel: {
    title: "Unverbindliche Bewertung anfragen",
    description: "Vier kurze Schritte – Ihre Angaben bleiben diskret.",
    progressLabel: "Fortschritt des Fragebogens",
    stepOf: "Schritt {current} von {total}",
    steps: {
      type: "Immobilientyp",
      details: "Eckdaten",
      timeline: "Zeitrahmen",
      contact: "Kontaktdaten",
    },
    back: "Zurück",
    next: "Weiter",
    step1: {
      heading: "Welche Immobilie möchten Sie verkaufen?",
      error: "Bitte wählen Sie einen Immobilientyp aus.",
    },
    step2: {
      heading: "Eckdaten zu Ihrer Immobilie",
      cityLabel: "Stadt",
      cityPlaceholder: "z. B. Berlin",
      areaLabel: "Wohnfläche",
      areaPlaceholder: "z. B. 85",
      unitsLabel: "Anzahl vermieteter Einheiten",
      unitsPlaceholder: "z. B. 4",
      rentLabel: "Jahresnettokaltmiete",
      rentPlaceholder: "z. B. 18000",
      rentUnknown: "Weiß ich gerade nicht",
      conditionLabel: "Zustand",
      errors: {
        plz: "Bitte geben Sie eine fünfstellige PLZ ein.",
        city: "Bitte geben Sie die Stadt an.",
        area: "Bitte geben Sie eine Wohnfläche zwischen 10 und 20.000 m² an.",
        units: "Bitte geben Sie mindestens 1 vermietete Einheit an.",
        rent: "Bitte geben Sie die Jahresnettokaltmiete an oder kreuzen Sie „Weiß ich gerade nicht“ an.",
        condition: "Bitte wählen Sie den Zustand der Immobilie.",
      },
    },
    step3: {
      heading: "In welchem Zeitrahmen möchten Sie verkaufen?",
      subs: {
        asap: "Sie möchten zeitnah verkaufen",
        oneToThree: "Verkauf in den nächsten Monaten geplant",
        threeToSix: "Etwas mehr Zeit für die Planung",
        priceOnly: "Nur Marktwert – ohne Verkaufsabsicht",
      },
      errors: {
        timeline: "Bitte wählen Sie einen Zeitrahmen aus.",
      },
    },
    step4: {
      heading: "Ihre Kontaktdaten",
      salutationLabel: "Anrede",
      nameLabel: "Vollname",
      namePlaceholder: "z. B. Max Mustermann",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "z. B. max@beispiel.de",
      phoneLabel: "Telefonnummer",
      phonePlaceholder: "z. B. 030 1234567",
      callbackLabel: "Bevorzugter Rückruf",
      notesLabel: "Anmerkungen (optional)",
      notesPlaceholder: "Was sollten wir über Ihre Immobilie wissen?",
      consentLabel:
        "Ich willige in die Verarbeitung meiner Angaben zur Bearbeitung meiner Bewertungsanfrage ein.",
      privacyLink: "Datenschutzhinweise ansehen",
      submit: "Anfrage absenden",
      errors: {
        salutation: "Bitte wählen Sie eine Anrede.",
        name: "Bitte geben Sie Ihren vollständigen Namen an.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        phone: "Bitte geben Sie eine gültige Telefonnummer an.",
        callback: "Bitte wählen Sie eine Rückrufpräferenz.",
        notes: "Die Anmerkungen sind zu lang (max. 2.000 Zeichen).",
        consent: "Bitte bestätigen Sie die Datenschutzhinweise.",
      },
    },
    errors: {
      validation:
        "Einige Angaben konnten nicht verarbeitet werden. Bitte prüfen Sie Ihre Eingaben.",
      storage:
        "Die Anfrage konnte derzeit nicht gespeichert werden. Bitte versuchen Sie es später erneut.",
      incomplete:
        "Bitte gehen Sie zuerst alle Schritte durch, bevor Sie absenden.",
    },
    confirmation: {
      heading: "Ihre Anfrage ist eingegangen.",
      note: "Vielen Dank, {name} – Ihre unverbindliche Anfrage wurde bei uns erfasst. Bitte bewahren Sie die Referenznummer für Rückfragen auf.",
      callbackWindowLabel: "Erwartete Rückmeldung",
      callbackWindow: {
        phone: "Rückruf innerhalb von 1–2 Werktagen",
        email: "Antwort per E-Mail innerhalb von 1–2 Werktagen",
        either: "Rückmeldung innerhalb von 1–2 Werktagen",
      },
      summaryTitle: "Ihre Angaben im Überblick",
      unknown: "Weiß ich gerade nicht",
      consentGiven: "Erteilt",
      viewAll: "Alle gespeicherten Anfragen ansehen",
    },
  },
  legal: {
    placeholderNotice:
      "Platzhalter – diese Inhalte müssen vor Veröffentlichung rechtlich geprüft und durch tatsächliche Angaben ersetzt werden.",
    backHome: "Zurück zur Startseite",
    impressum: {
      title: "Impressum",
      sections: [
        {
          heading: "Angaben gemäß § 5 DDG",
          body: "Firma, Rechtsform, Anschrift und vertretungsberechtigte Person sind Platzhalter und müssen vor dem Launch durch die Pflichtangaben nach dem Digitale-Dienste-Gesetz (DDG) ersetzt werden.",
        },
        {
          heading: "Kontakt",
          body: "Telefonnummer und E-Mail-Adresse sind Platzhalter und vor Veröffentlichung durch die tatsächlichen Kontaktdaten zu ersetzen.",
        },
        {
          heading: "Verbraucherstreitbeilegung",
          body: "Platzhalter: Die verbindliche Angabe zur Streitbeilegung ist vor Veröffentlichung rechtlich zu prüfen.",
        },
      ],
    },
    datenschutz: {
      title: "Datenschutz",
      sections: [
        {
          heading: "Verantwortlicher",
          body: "Der Verantwortliche ist Platzhalter und mit der Adresse im Impressum zu ersetzen.",
        },
        {
          heading: "Zweck der Datenverarbeitung",
          body: "Die Angaben aus Ihrer Bewertungsanfrage werden ausschließlich zur Bearbeitung Ihrer Anfrage verarbeitet. Die Rechtsgrundlage dieser Hinweise ist vor Veröffentlichung zu prüfen.",
        },
        {
          heading: "Speicherung und Löschung",
          body: "In dieser Demo werden Anfragen lokal gespeichert und nicht an Dritte weitergegeben. Löschfristen sind vor dem Launch festzulegen.",
        },
        {
          heading: "Kein Tracking",
          body: "Diese Website setzt keine Analyse- oder Marketing-Cookies ein. Für die Admin-Ansicht wird ausschließlich ein technisch notwendiges Cookie gesetzt.",
        },
        {
          heading: "Ihre Rechte",
          body: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde. Wenden Sie sich dazu an die Kontaktadresse im Impressum (Platzhalter).",
        },
      ],
    },
  },
  admin: {
    title: "Gespeicherte Anfragen",
    warning:
      "Demo-Ansicht – diese Daten stammen ausschließlich aus dem localStorage dieses Browsers.",
    localNote:
      "Die Anfragen werden nur lokal in diesem Browser gespeichert und nie an einen Server übertragen.",
    empty: "Noch keine Anfragen gespeichert.",
    delete: "Eintrag löschen",
    clearAll: "Alle löschen",
  },
};

export type Translations = typeof de;

const en: Translations = {
  nav: {
    primary: "Primary navigation",
    process: "How it works",
    benefits: "Benefits",
    properties: "Acquisition profile",
    faq: "FAQ",
    cta: "Request an offer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Choose language",
  },
  propertyTypes: {
    eigentumswohnung: "Apartment",
    mehrfamilienhaus: "Multi-family house",
    einfamilienhaus: "Single / terraced house",
    wohngeschaeftshaus: "Residential & commercial building",
  },
  conditions: {
    sanierungsbeduerftig: "Needs renovation",
    gepflegt: "Well maintained",
    neuwertig: "As new",
  },
  timelines: {
    asap: "As soon as possible",
    oneToThree: "In 1–3 months",
    threeToSix: "In 3–6 months",
    priceOnly: "Price indication first",
  },
  salutations: {
    herr: "Mr",
    frau: "Ms",
    divers: "Mx",
  },
  callbacks: {
    phone: "By phone",
    email: "By email",
    either: "Either one",
  },
  fields: {
    reference: "Reference number",
    received: "Received on",
    propertyType: "Property type",
    plz: "Postal code",
    city: "City",
    area: "Living area",
    units: "Rented units",
    rent: "Annual net cold rent",
    condition: "Condition",
    timeline: "Timeline",
    name: "Name",
    email: "Email",
    phone: "Phone",
    callback: "Callback preference",
    notes: "Notes",
    consent: "Privacy consent",
  },
  hero: {
    badge: "No commission · discreet · non-binding",
    heading: "Sell your tenanted property directly – your tenants stay put.",
    description:
      "As a private buyer, we purchase residential property without brokers, without viewing tours and without renovation obligations. You receive a free, non-binding and discreet valuation.",
    benefits: [
      "Tenants stay put – no notice, no move-out",
      "Commission-free sale without an agent",
      "Free, non-binding valuation",
    ],
    visualCaption: "Direct purchase · no commission",
    form: {
      title: "Request your free valuation",
      plzLabel: "Postal code (PLZ)",
      plzPlaceholder: "e.g. 10115",
      typeLabel: "Property type",
      typePlaceholder: "Please select",
      submit: "Start valuation",
      note: "Free and non-binding. Your details are treated confidentially.",
      status: "Your details have been noted.",
      errors: {
        plzRequired: "Please enter a postal code.",
        plzInvalid: "A PLZ is exactly five digits.",
        typeRequired: "Please select a property type.",
      },
    },
  },
  trust: {
    ariaLabel: "Your advantages when selling directly",
    items: {
      commission: {
        title: "Commission-free",
        sub: "No seller broker commission",
      },
      viewings: {
        title: "No viewing tours",
        sub: "Fewer disturbances for tenants",
      },
      condition: {
        title: "Sold as-is",
        sub: "No renovation needed",
      },
      leases: {
        title: "Leases stay in place",
        sub: "No changes for tenants",
      },
    },
  },
  process: {
    title: "How it works",
    description:
      "Three clear steps from request to notarization – no broker, no viewing tours.",
    steps: [
      {
        title: "Submit your details",
        body: "Fill out the four-step form – free, non-binding and discreet.",
        timing: "Takes a few minutes",
      },
      {
        title: "Review & offer",
        body: "We review your key details and send you an individual offer.",
        timing: "Typically within a few business days",
      },
      {
        title: "Notary & payment",
        body: "After notarization and fulfilment of the agreed conditions, the payment is made.",
        timing: "After notarization and required conditions",
      },
    ],
  },
  comparison: {
    title: "Direct sale instead of a broker sale",
    description:
      "The difference at a glance – commission-free, without public viewings and without eviction.",
    tableCaption:
      "Comparison between a classic broker sale and a direct sale to Huurbaken",
    columns: {
      criteria: "Criterion",
      broker: "Classic broker sale",
      direct: "Direct sale to Huurbaken",
    },
    rows: {
      commission: {
        label: "Sales commission",
        broker: "Broker commission payable",
        direct: "Commission-free for you",
      },
      viewings: {
        label: "Viewings",
        broker: "Public viewing tours",
        direct: "No viewing tours",
      },
      condition: {
        label: "Condition",
        broker: "Often preparation and renovation",
        direct: "Sale in current condition",
      },
      tenants: {
        label: "Tenants",
        broker: "Buyers frequently prefer a vacant sale",
        direct: "Tenants stay put",
      },
      process: {
        label: "Process",
        broker: "Exposé, portal listing, several appointments",
        direct: "Discreet review, direct process",
      },
      timeline: {
        label: "Timeline",
        broker: "Depends on demand and viewings",
        direct: "According to your wishes",
      },
    },
    disclaimer:
      "Simplified representation – the conditions depend on the individual case.",
  },
  acquisition: {
    title: "Our acquisition profile",
    description:
      "We purchase tenanted residential property in a range of locations and situations – discreet and in current condition.",
    items: {
      rentedFlats: {
        title: "Rented apartments",
        body: "Single apartments with existing tenancies – no eviction.",
      },
      multiFamily: {
        title: "Multi-family houses",
        body: "Buildings with 3 to 50+ units in metropolitan and B/C cities.",
      },
      portfolios: {
        title: "Residential portfolios",
        body: "Multiple properties at once – including across city borders.",
      },
      maintenance: {
        title: "Maintenance backlog",
        body: "Properties with renovation and maintenance backlog.",
      },
      complexTenancies: {
        title: "Complex tenancy situations",
        body: "Long-standing leases, varied tenant cases, special arrangements.",
      },
      mixedUse: {
        title: "Residential & commercial buildings",
        body: "Mixed use with rented residential and commercial units.",
      },
    },
  },
  cases: {
    title: "Example case studies",
    badge: "Demo",
    note: "The following case studies are fictional demo examples and do not represent actual transactions.",
    items: {
      leipzig: {
        title: "Multi-family house, Leipzig – 8 units",
        body: "Tenanted property with long-standing leases and minor maintenance backlog. Process: discreet review of key details, individual offer, notarization – the tenants stayed put.",
      },
      bielefeld: {
        title: "Inherited property, Bielefeld – 2 units",
        body: "Sale from an inheritance without own use plans. The owners first wanted a non-binding price indication and then decided on the direct sale.",
      },
      kassel: {
        title: "Residential portfolio, Kassel – 14 units",
        body: "Small portfolio with mixed tenancies. Review and process through a single point of contact – without public viewing tours.",
      },
    },
  },
  faq: {
    title: "Frequently asked questions",
    description:
      "Answers to the most important questions about selling a tenanted property.",
    items: {
      leases: {
        question: "Do the existing leases stay in place?",
        answer:
          "When selling a tenanted property, the existing leases generally continue (among other provisions under § 566 BGB – “purchase does not break the lease”). Whether your individual case involves special circumstances should be clarified with legal advice – this website does not replace individualized legal advice.",
      },
      free: {
        question: "Is the valuation really free and non-binding?",
        answer:
          "Yes. The request and the valuation are free of charge and non-binding – you decide at your own pace whether to accept an offer.",
      },
      renovation: {
        question: "Can I sell a property in poor condition?",
        answer:
          "Yes. We purchase properties in their current condition – without a renovation obligation. The condition is of course taken into account in the valuation.",
      },
      payment: {
        question: "When is the payment made?",
        answer:
          "Payment is made after notarization and after fulfilment of the agreed conditions (e.g. registration in the land register). The exact conditions are described transparently in the offer beforehand.",
      },
      nextSteps: {
        question: "What happens after I submit my request?",
        answer:
          "We review your details and get in touch via the channel you chose. A response is typically to be expected within a few business days – a specific timeframe is not guaranteed.",
      },
      data: {
        question: "How is my data handled?",
        answer:
          "Your details are used solely to process your request and are treated confidentially. See the privacy notice for details.",
      },
    },
  },
  footer: {
    tagline:
      "Discreet acquisition of tenanted residential property – commission-free and without evicting your tenants.",
    navigation: "Navigation",
    legal: "Legal",
    demoNote:
      "Fictional demo website: company, contact details and content are sample data and must be replaced before a real launch.",
    copyright: "© {year} Huurbaken – Demo",
  },
  funnel: {
    title: "Request your non-binding valuation",
    description: "Four short steps – your details stay confidential.",
    progressLabel: "Form progress",
    stepOf: "Step {current} of {total}",
    steps: {
      type: "Property type",
      details: "Key details",
      timeline: "Timeline",
      contact: "Contact details",
    },
    back: "Back",
    next: "Continue",
    step1: {
      heading: "Which property would you like to sell?",
      error: "Please select a property type.",
    },
    step2: {
      heading: "Key details of your property",
      cityLabel: "City",
      cityPlaceholder: "e.g. Berlin",
      areaLabel: "Living area",
      areaPlaceholder: "e.g. 85",
      unitsLabel: "Number of rented units",
      unitsPlaceholder: "e.g. 4",
      rentLabel: "Annual net cold rent",
      rentPlaceholder: "e.g. 18000",
      rentUnknown: "I don't know",
      conditionLabel: "Condition",
      errors: {
        plz: "Please enter a five-digit postal code.",
        city: "Please enter the city.",
        area: "Please enter a living area between 10 and 20,000 m².",
        units: "Please enter at least 1 rented unit.",
        rent: "Please enter the annual net cold rent or check “I don't know”.",
        condition: "Please select the condition of the property.",
      },
    },
    step3: {
      heading: "In which timeframe would you like to sell?",
      subs: {
        asap: "You want to sell soon",
        oneToThree: "Sale planned in the coming months",
        threeToSix: "A little more time for planning",
        priceOnly: "Just the market value – no sale intended",
      },
      errors: {
        timeline: "Please select a timeframe.",
      },
    },
    step4: {
      heading: "Your contact details",
      salutationLabel: "Salutation",
      nameLabel: "Full name",
      namePlaceholder: "e.g. John Smith",
      emailLabel: "Email address",
      emailPlaceholder: "e.g. john@example.com",
      phoneLabel: "Phone number",
      phonePlaceholder: "e.g. +49 30 1234567",
      callbackLabel: "Preferred callback",
      notesLabel: "Notes (optional)",
      notesPlaceholder: "What should we know about your property?",
      consentLabel:
        "I consent to the processing of my details for the handling of my valuation request.",
      privacyLink: "View privacy notice",
      submit: "Submit request",
      errors: {
        salutation: "Please select a salutation.",
        name: "Please enter your full name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        callback: "Please select a callback preference.",
        notes: "The notes are too long (max. 2,000 characters).",
        consent: "Please confirm the privacy notice.",
      },
    },
    errors: {
      validation:
        "Some details could not be processed. Please review your entries.",
      storage:
        "Your request could not be stored right now. Please try again later.",
      incomplete: "Please complete all steps before submitting.",
    },
    confirmation: {
      heading: "Your request has been received.",
      note: "Thank you, {name} – your non-binding request has been recorded. Please keep the reference number for any enquiries.",
      callbackWindowLabel: "Expected response",
      callbackWindow: {
        phone: "Phone call within 1–2 business days",
        email: "Email reply within 1–2 business days",
        either: "Response within 1–2 business days",
      },
      summaryTitle: "Your details at a glance",
      unknown: "I don't know",
      consentGiven: "Given",
      viewAll: "View all saved requests",
    },
  },
  legal: {
    placeholderNotice:
      "Placeholder – these contents must be legally reviewed and replaced with actual information before publication.",
    backHome: "Back to home",
    impressum: {
      title: "Imprint",
      sections: [
        {
          heading: "Information pursuant to § 5 DDG",
          body: "Company, legal form, address and authorised representative are placeholders and must be replaced with the mandatory details under the German Digital Services Act (DDG) before launch.",
        },
        {
          heading: "Contact",
          body: "Phone number and email address are placeholders and must be replaced with the actual contact details before publication.",
        },
        {
          heading: "Consumer dispute resolution",
          body: "Placeholder: the mandatory statement on dispute resolution must be legally reviewed before publication.",
        },
      ],
    },
    datenschutz: {
      title: "Privacy notice",
      sections: [
        {
          heading: "Controller",
          body: "The controller is a placeholder and must be replaced with the address given in the imprint.",
        },
        {
          heading: "Purpose of data processing",
          body: "The details from your valuation request are processed solely to handle your request. The legal basis of this notice must be reviewed before publication.",
        },
        {
          heading: "Storage and deletion",
          body: "In this demo, requests are stored locally and are not shared with third parties. Retention periods must be defined before launch.",
        },
        {
          heading: "No tracking",
          body: "This website uses no analytics or marketing cookies. Only a technically necessary cookie is set for the admin view.",
        },
        {
          heading: "Your rights",
          body: "You have the right of access, rectification, erasure and objection, as well as the right to lodge a complaint with a supervisory authority. Please contact the address given in the imprint (placeholder).",
        },
      ],
    },
  },
  admin: {
    title: "Saved requests",
    warning:
      "Demo view – this data comes exclusively from this browser's localStorage.",
    localNote:
      "Requests are stored only in this browser and are never sent to a server.",
    empty: "No requests stored yet.",
    delete: "Delete entry",
    clearAll: "Delete all",
  },
};

export const translations: Record<Locale, Translations> = { de, en };
