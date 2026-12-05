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
      areaLabel: "Wohnfläche in m²",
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
      callbackPlaceholder: "Bitte auswählen",
      notesLabel: "Anmerkungen (optional)",
      notesPlaceholder: "Was sollten wir über Ihre Immobilie wissen?",
      consentLabel:
        "Ich willige in die Verarbeitung meiner Angaben zur Bearbeitung meiner Bewertungsanfrage ein.",
      privacyLink: "Datenschutzhinweise ansehen",
      submit: "Anfrage absenden",
      submitting: "Wird gesendet …",
      errors: {
        salutation: "Bitte wählen Sie eine Anrede.",
        name: "Bitte geben Sie Ihren vollständigen Namen an.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        phone: "Bitte geben Sie eine gültige Telefonnummer an.",
        callback: "Bitte wählen Sie eine Rückrufpräferenz.",
        consent: "Bitte bestätigen Sie die Datenschutzhinweise.",
      },
    },
    errors: {
      network:
        "Es ist ein Fehler aufgetreten. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
      validation:
        "Einige Angaben konnten nicht verarbeitet werden. Bitte prüfen Sie Ihre Eingaben.",
      storage:
        "Die Anfrage konnte derzeit nicht gespeichert werden. Bitte versuchen Sie es später erneut.",
      incomplete:
        "Bitte gehen Sie zuerst alle Schritte durch, bevor Sie absenden.",
    },
    confirmation: {
      heading: "Ihre Anfrage ist eingegangen.",
      note: "Vielen Dank – Ihre unverbindliche Anfrage wurde bei uns erfasst. Bitte bewahren Sie die Referenznummer für Rückfragen auf.",
      summaryTitle: "Ihre Angaben im Überblick",
      unknown: "Weiß ich gerade nicht",
      consentGiven: "Erteilt",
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
    title: "Demo-Ansicht: Leads",
    warning:
      "Demo-Ansicht – nur zur lokalen Inspektion. Keine produktionsreife Zugriffskontrolle.",
    tokenNote:
      "ADMIN_TOKEN ist nicht gesetzt. In der Produktion bleibt diese Seite gesperrt, solange kein Token konfiguriert ist.",
    restricted:
      "Diese Ansicht ist gesperrt, solange in der Produktion kein ADMIN_TOKEN konfiguriert ist.",
    loginTitle: "Zugang eingeben",
    loginLabel: "Admin-Token",
    loginButton: "Anmelden",
    loginError: "Das Token ist ungültig.",
    empty: "Noch keine Leads gespeichert.",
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
      areaLabel: "Living area in m²",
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
      callbackPlaceholder: "Please select",
      notesLabel: "Notes (optional)",
      notesPlaceholder: "What should we know about your property?",
      consentLabel:
        "I consent to the processing of my details for the handling of my valuation request.",
      privacyLink: "View privacy notice",
      submit: "Submit request",
      submitting: "Sending …",
      errors: {
        salutation: "Please select a salutation.",
        name: "Please enter your full name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        callback: "Please select a callback preference.",
        consent: "Please confirm the privacy notice.",
      },
    },
    errors: {
      network:
        "Something went wrong. Please check your connection and try again.",
      validation:
        "Some details could not be processed. Please review your entries.",
      storage:
        "Your request could not be stored right now. Please try again later.",
      incomplete: "Please complete all steps before submitting.",
    },
    confirmation: {
      heading: "Your request has been received.",
      note: "Thank you – your non-binding request has been recorded. Please keep the reference number for any enquiries.",
      summaryTitle: "Your details at a glance",
      unknown: "I don't know",
      consentGiven: "Given",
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
    title: "Demo view: Leads",
    warning:
      "Demo view – for local inspection only. Not a production-grade access control.",
    tokenNote:
      "ADMIN_TOKEN is not set. In production this page stays locked until a token is configured.",
    restricted:
      "This view is locked in production as long as no ADMIN_TOKEN is configured.",
    loginTitle: "Enter access",
    loginLabel: "Admin token",
    loginButton: "Sign in",
    loginError: "The token is invalid.",
    empty: "No leads stored yet.",
  },
};

export const translations: Record<Locale, Translations> = { de, en };
