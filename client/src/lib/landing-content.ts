import type { Language } from "@/lib/translations";

type Scene = "beach" | "cinema" | "restaurant";
type Day = { day: string; full: string; use: string; hours?: string; scene?: Scene };
type Step = { title: string; text: string; status: string; live: boolean };

export interface LandingContent {
  tagline: string;
  nav: { owners: string; seekers: string; about: string };
  headline: string;
  haveSpace: string;
  needSpace: string;
  week: { title: string; note: string; sceneAlt: string; closed: string; days: Day[] };
  problem: { count: string; source: string; line: string; highlight: string };
  chart: {
    title: string; perBooking: string; fixedEffort: string; income: string; missing: string; missingNote: string;
    today: string; todayNote: string; effortWith: string; lengths: string[]; axis: string;
  };
  owners: {
    title: string; calcTitle: string; rent: string; days: string; perHour: string; perDay: string; perMonth: string;
    note: string; promises: string[]; formTitle: string; formText: string;
  };
  steps: { title: string; items: Step[] };
  popup: { label: string; text: string; cta: string; doneTitle: string; doneText: string };
  seekers: { title: string; text: string };
  about: { title: string; role: string; bio: string; vision: string; grant: string };
  faq: { title: string; items: { q: string; a: string }[] };
  form: {
    name: string; email: string; phone: string; ownerSpace: string; ownerMessage: string; plan: string; when: string; where: string;
    sendOwner: string; sendSeeker: string; sendInvite: string; sending: string; done: string; error: string;
    privacy: string; privacyLink: string;
  };
  footer: { contact: string; imprint: string; privacy: string };
}

const de: LandingContent = {
  tagline: "Leerstehende Geschäftslokale auf Zeit",
  nav: { owners: "Raum anbieten", seekers: "Raum suchen", about: "Über uns" },
  headline: "Leerstehende Geschäftslokale stunden-, tage- und wochenweise buchen.",
  haveSpace: "Ich habe einen Raum",
  needSpace: "Ich suche einen Raum",
  week: {
    title: "Ein Lokal, eine Woche",
    note: "Beispielwoche. Wählen Sie einen Tag, das Schaufenster wechselt.",
    sceneAlt: "Schaufenster eines Geschäftslokals bei Nacht",
    closed: "geschlossen",
    days: [
      { day: "Mo", full: "Montag", use: "geschlossen" },
      { day: "Di", full: "Dienstag", use: "geschlossen" },
      { day: "Mi", full: "Mittwoch", use: "Fotoshooting", hours: "10–16", scene: "beach" },
      { day: "Do", full: "Donnerstag", use: "Filmabend", hours: "19–23", scene: "cinema" },
      { day: "Fr", full: "Freitag", use: "Pop-up-Küche", hours: "17–24", scene: "restaurant" },
      { day: "Sa", full: "Samstag", use: "Pop-up-Küche", hours: "17–24", scene: "restaurant" },
      { day: "So", full: "Sonntag", use: "geschlossen" },
    ],
  },
  problem: {
    count: "Geschäfts- und Gastrolokale werden in Wien gerade zur Miete angeboten.",
    source: "Eigene Zählung, WKW Freie Lokale und ImmoScout24, {date}",
    line: "Drei Tage vermieten macht fast so viel Arbeit wie drei Jahre.",
    highlight: "Diese Arbeit nehmen wir Ihnen ab.",
  },
  chart: {
    title: "Aufwand und Mieteinnahmen nach Dauer der Buchung: Bei Stunden, Tagen und Wochen kostet eine Vermietung heute mehr Aufwand, als sie einbringt.",
    perBooking: "pro Buchung", fixedEffort: "Fixer Aufwand pro Buchung", income: "Mieteinnahmen",
    missing: "Fehlender Markt", missingNote: "kostet mehr, als es bringt", today: "Markt heute", todayNote: "lange Mietverträge",
    effortWith: "Aufwand mit", lengths: ["Stunden", "Tage", "Wochen", "Monate", "Jahre"], axis: "Dauer der Buchung",
  },
  owners: {
    title: "Was Ihr Lokal zwischendurch einbringt",
    calcTitle: "Für Eigentümer:innen und Hausverwaltungen",
    rent: "Reguläre Monatsmiete", days: "Gebuchte Tage im Monat (je 12 Stunden)",
    perHour: "Auszahlung pro Stunde", perDay: "Auszahlung pro Tag", perMonth: "Auszahlung pro Monat",
    note: "Rechenbeispiel: Monatsmiete × 4 ÷ 720 Stunden, abzüglich 10 % Provision. Keine Ertragszusage.",
    promises: [
      "Sie legen Zeiten, Mindestdauer und Preis fest.",
      "Sie können jede Anfrage ablehnen.",
      "Sie nehmen das Lokal jederzeit vom Markt, sobald es langfristig vermietet ist.",
    ],
    formTitle: "Gespräch vereinbaren",
    formText: "Schreiben Sie uns kurz, um welches Lokal es geht. Wir melden uns und klären, ob und wie es passt.",
  },
  steps: {
    title: "So läuft eine Buchung",
    items: [
      { title: "Inserieren", text: "Zeitfenster, Preis und was erlaubt ist", status: "live", live: true },
      { title: "Anfragen", text: "Suche nach Ort, Ausstattung und Zeit", status: "live", live: true },
      { title: "Vertrag und Zahlung", text: "Nutzungsvertrag und Bezahlung online", status: "in Arbeit", live: false },
      { title: "Aufsperren", text: "Übergabe, danach Auszahlung", status: "vorerst persönlich", live: false },
    ],
  },
  popup: {
    label: "Das erste Pop-up",
    text: "Ein leerer Raum in Wien, einen Tag lang offen. Der Besuch ist auf Einladung möglich. Ort und Uhrzeit stehen in der Einladung.",
    cta: "Einladung anfragen",
    doneTitle: "Es war offen.",
    doneText: "Das erste Pop-up hat stattgefunden. Fotos und Zahlen folgen hier.",
  },
  seekers: {
    title: "Was würden Sie aufsperren?",
    text: "Ein Abendessen für zwanzig, eine Ausstellung, eine Kollektion, einen Workshop. Sagen Sie uns, was Sie vorhaben. Wir melden uns, sobald ein passendes Lokal frei ist.",
  },
  about: {
    title: "Wer dahintersteht",
    role: "Gründer",
    bio: "Architekturstudium und Masterarbeit „A Palace for a Second“ an der Akademie der bildenden Künste Wien. Aus der Arbeit über leere Räume und kurze Zeiten ist diese Plattform entstanden. Er hat sie selbst entwickelt.",
    vision: "Einen schönen Raum für ein paar Stunden zu haben, um einen Drink zu servieren, Arbeit auszustellen oder ein Spiel zu spielen, sollte in einer zeitgenössischen Stadt schnell und einfach sein.",
    grant: "Gefördert durch das Gründungsstipendium der Wirtschaftsagentur Wien",
  },
  faq: {
    title: "Häufige Fragen",
    items: [
      { q: "Wer haftet, wenn etwas kaputtgeht?", a: "In der Pilotphase weisen Nutzer:innen vor jeder Buchung eine eigene Haftpflichtversicherung nach. An einer Rahmenversicherung über die Plattform arbeiten wir, es gibt sie noch nicht." },
      { q: "Was passiert, wenn ich langfristig vermiete?", a: "Dann nehmen Sie das Lokal vom Markt. Opening Hours ist für die Zeit dazwischen gedacht." },
      { q: "Welcher Vertrag gilt?", a: "Ein eigener Nutzungsvertrag für kurze Zeiträume. Er ist in Arbeit und wird anwaltlich geprüft, bevor er zum Einsatz kommt." },
      { q: "Was kostet das?", a: "Wir verdienen nur an Buchungen. Von der Auszahlung an Eigentümer:innen behalten wir 10 % Provision, Nutzer:innen zahlen eine Gebühr auf den Raumpreis." },
      { q: "Was hat eine Hausverwaltung davon?", a: "Wer als Hausverwaltung ein Lokal einbringt, erhält zwölf Monate lang 10 % des Raumpreises jeder Buchung. Das zahlen wir aus unserer Gebühr und vereinbaren es mit Zustimmung der Eigentümer:innen. Die langfristige Vermietung bleibt ganz bei Ihnen." },
      { q: "Wer sperrt auf und zu?", a: "Bei den ersten Buchungen übergeben wir persönlich. Eine digitale Übergabe ist geplant." },
    ],
  },
  form: {
    name: "Name", email: "E-Mail", phone: "Telefon (optional)", ownerSpace: "Adresse oder Bezirk des Lokals", ownerMessage: "Was sollen wir wissen? (optional)",
    plan: "Was haben Sie vor?", when: "Wann und wie lange?", where: "In welchem Bezirk? (optional)",
    sendOwner: "Gespräch vereinbaren", sendSeeker: "Raum anfragen", sendInvite: "Einladung anfragen", sending: "Wird gesendet",
    done: "Danke, Ihre Nachricht ist da. Wir melden uns per E-Mail.",
    error: "Das hat nicht funktioniert. Schreiben Sie uns bitte direkt:",
    privacy: "Angaben werden ausschließlich zur Beantwortung Ihrer Anfrage verwendet.", privacyLink: "Datenschutz",
  },
  footer: { contact: "Kontakt", imprint: "Impressum", privacy: "Datenschutz" },
};

const en: LandingContent = {
  tagline: "Empty shops, for a while",
  nav: { owners: "Offer a space", seekers: "Find a space", about: "About" },
  headline: "Book empty shops by the hour, day or week.",
  haveSpace: "I have a space",
  needSpace: "I need a space",
  week: {
    title: "One shop, one week",
    note: "An example week. Choose a day and the window changes.",
    sceneAlt: "Shop window at night",
    closed: "closed",
    days: [
      { day: "Mon", full: "Monday", use: "closed" },
      { day: "Tue", full: "Tuesday", use: "closed" },
      { day: "Wed", full: "Wednesday", use: "Photo shoot", hours: "10–16", scene: "beach" },
      { day: "Thu", full: "Thursday", use: "Film night", hours: "19–23", scene: "cinema" },
      { day: "Fri", full: "Friday", use: "Pop-up kitchen", hours: "17–24", scene: "restaurant" },
      { day: "Sat", full: "Saturday", use: "Pop-up kitchen", hours: "17–24", scene: "restaurant" },
      { day: "Sun", full: "Sunday", use: "closed" },
    ],
  },
  problem: {
    count: "shop and restaurant spaces are for rent in Vienna right now.",
    source: "Our own count, WKW Freie Lokale and ImmoScout24, {date}",
    line: "Renting out for three days takes almost as much work as renting out for three years.",
    highlight: "We take that work off your hands.",
  },
  chart: {
    title: "Effort and rental income by booking length: for hours, days and weeks, renting out currently takes more effort than it earns.",
    perBooking: "per booking", fixedEffort: "Fixed effort per booking", income: "Rental income",
    missing: "Missing market", missingNote: "costs more than it earns", today: "Today’s market", todayNote: "long leases",
    effortWith: "Effort with", lengths: ["hours", "days", "weeks", "months", "years"], axis: "booking length",
  },
  owners: {
    title: "What your space can earn in between",
    calcTitle: "For owners and property managers",
    rent: "Regular monthly rent", days: "Booked days per month (12 hours each)",
    perHour: "Payout per hour", perDay: "Payout per day", perMonth: "Payout per month",
    note: "Example calculation: monthly rent × 4 ÷ 720 hours, minus 10% commission. Not a promise of income.",
    promises: [
      "You set the times, the minimum length and the price.",
      "You can decline any request.",
      "You take the space off the market whenever you find a long-term tenant.",
    ],
    formTitle: "Arrange a call",
    formText: "Tell us briefly which space it is about. We’ll get back to you and work out whether and how it fits.",
  },
  steps: {
    title: "How a booking works",
    items: [
      { title: "List", text: "Time windows, price and what is allowed", status: "live", live: true },
      { title: "Request", text: "Search by place, features and time", status: "live", live: true },
      { title: "Contract and payment", text: "Usage contract and payment online", status: "in progress", live: false },
      { title: "Open up", text: "Handover, then the payout", status: "in person for now", live: false },
    ],
  },
  popup: {
    label: "The first pop-up",
    text: "An empty space in Vienna, open for one day. Visits are by invitation. The place and time are in the invitation.",
    cta: "Request an invitation",
    doneTitle: "It was open.",
    doneText: "The first pop-up has taken place. Photos and figures will follow here.",
  },
  seekers: {
    title: "What would you open?",
    text: "A dinner for twenty, an exhibition, a collection, a workshop. Tell us what you have in mind. We’ll get in touch as soon as a suitable space is free.",
  },
  about: {
    title: "Who is behind this",
    role: "Founder",
    bio: "Studied architecture at the Academy of Fine Arts Vienna and wrote his master’s thesis, “A Palace for a Second”, there. This platform grew out of that work on empty spaces and short periods of time. He built it himself.",
    vision: "Having a beautiful space for a few hours, to serve a drink, exhibit work or play a game, should be quick and easy in a contemporary city.",
    grant: "Supported by the Gründungsstipendium (founder’s grant) of the Vienna Business Agency",
  },
  faq: {
    title: "Common questions",
    items: [
      { q: "Who is liable if something breaks?", a: "During the pilot phase, users show proof of their own liability insurance before every booking. We are working on a framework policy through the platform. It does not exist yet." },
      { q: "What happens when I find a long-term tenant?", a: "You take the space off the market. Opening Hours is meant for the time in between." },
      { q: "Which contract applies?", a: "A separate usage contract for short periods. It is in progress and will be checked by a lawyer before it is used." },
      { q: "What does it cost?", a: "We only earn on bookings. We keep a 10% commission from the owner’s payout, and users pay a fee on top of the price of the space." },
      { q: "What is in it for a property manager?", a: "Property managers who bring in a space receive 10% of the price of the space for every booking, for twelve months. We pay this out of our fee and agree it with the owner’s consent. Long-term letting stays entirely with you." },
      { q: "Who opens and locks up?", a: "For the first bookings we hand over in person. A digital handover is planned." },
    ],
  },
  form: {
    name: "Name", email: "Email", phone: "Phone (optional)", ownerSpace: "Address or district of the space", ownerMessage: "What should we know? (optional)",
    plan: "What do you have in mind?", when: "When and for how long?", where: "Which district? (optional)",
    sendOwner: "Arrange a call", sendSeeker: "Request a space", sendInvite: "Request an invitation", sending: "Sending",
    done: "Thank you, your message has arrived. We’ll reply by email.",
    error: "That didn’t work. Please write to us directly:",
    privacy: "Details are used solely to respond to your request.", privacyLink: "Privacy",
  },
  footer: { contact: "Contact", imprint: "Impressum", privacy: "Privacy" },
};

const it: LandingContent = {
  tagline: "Negozi sfitti, a tempo",
  nav: { owners: "Offri uno spazio", seekers: "Cerca uno spazio", about: "Chi siamo" },
  headline: "Prenotare negozi sfitti a ore, a giorni o a settimane.",
  haveSpace: "Ho uno spazio",
  needSpace: "Cerco uno spazio",
  week: {
    title: "Un negozio, una settimana",
    note: "Settimana di esempio. Scelga un giorno e la vetrina cambia.",
    sceneAlt: "Vetrina di un negozio di notte",
    closed: "chiuso",
    days: [
      { day: "Lun", full: "Lunedì", use: "chiuso" },
      { day: "Mar", full: "Martedì", use: "chiuso" },
      { day: "Mer", full: "Mercoledì", use: "Servizio fotografico", hours: "10–16", scene: "beach" },
      { day: "Gio", full: "Giovedì", use: "Serata cinema", hours: "19–23", scene: "cinema" },
      { day: "Ven", full: "Venerdì", use: "Cucina pop-up", hours: "17–24", scene: "restaurant" },
      { day: "Sab", full: "Sabato", use: "Cucina pop-up", hours: "17–24", scene: "restaurant" },
      { day: "Dom", full: "Domenica", use: "chiuso" },
    ],
  },
  problem: {
    count: "negozi e locali di ristorazione sono in affitto a Vienna in questo momento.",
    source: "Conteggio proprio, WKW Freie Lokale e ImmoScout24, {date}",
    line: "Affittare per tre giorni richiede quasi lo stesso lavoro che affittare per tre anni.",
    highlight: "Di questo lavoro ci occupiamo noi.",
  },
  chart: {
    title: "Lavoro richiesto ed entrate secondo la durata della prenotazione: per ore, giorni e settimane oggi affittare costa più di quanto rende.",
    perBooking: "per prenotazione", fixedEffort: "Lavoro fisso per prenotazione", income: "Entrate da affitto",
    missing: "Mercato mancante", missingNote: "costa più di quanto rende", today: "Mercato di oggi", todayNote: "contratti lunghi",
    effortWith: "Lavoro con", lengths: ["ore", "giorni", "settimane", "mesi", "anni"], axis: "durata della prenotazione",
  },
  owners: {
    title: "Quanto può rendere il Suo locale nel frattempo",
    calcTitle: "Per proprietari e amministratori di immobili",
    rent: "Affitto mensile regolare", days: "Giorni prenotati al mese (12 ore ciascuno)",
    perHour: "Compenso all’ora", perDay: "Compenso al giorno", perMonth: "Compenso al mese",
    note: "Esempio di calcolo: affitto mensile × 4 ÷ 720 ore, meno il 10% di commissione. Non è una garanzia di guadagno.",
    promises: [
      "Lei decide orari, durata minima e prezzo.",
      "Può rifiutare qualsiasi richiesta.",
      "Può ritirare il locale in ogni momento, appena trova un inquilino a lungo termine.",
    ],
    formTitle: "Fissare un colloquio",
    formText: "Ci scriva brevemente di quale locale si tratta. La ricontatteremo per capire se e come può funzionare.",
  },
  steps: {
    title: "Come funziona una prenotazione",
    items: [
      { title: "Pubblicare", text: "Orari, prezzo e usi consentiti", status: "attivo", live: true },
      { title: "Richiedere", text: "Ricerca per luogo, dotazioni e orario", status: "attivo", live: true },
      { title: "Contratto e pagamento", text: "Contratto d’uso e pagamento online", status: "in preparazione", live: false },
      { title: "Aprire", text: "Consegna, poi il compenso", status: "per ora di persona", live: false },
    ],
  },
  popup: {
    label: "Il primo pop-up",
    text: "Uno spazio vuoto a Vienna, aperto per un giorno. Si partecipa su invito. Luogo e orario sono indicati nell’invito.",
    cta: "Richiedere un invito",
    doneTitle: "Era aperto.",
    doneText: "Il primo pop-up ha avuto luogo. Foto e dati seguiranno qui.",
  },
  seekers: {
    title: "Che cosa aprirebbe?",
    text: "Una cena per venti, una mostra, una collezione, un workshop. Ci racconti che cosa ha in mente. La contatteremo appena si libera un locale adatto.",
  },
  about: {
    title: "Chi c’è dietro",
    role: "Fondatore",
    bio: "Ha studiato architettura all’Accademia di Belle Arti di Vienna, dove ha scritto la tesi magistrale «A Palace for a Second». Da quel lavoro sugli spazi vuoti e i tempi brevi è nata questa piattaforma, che ha sviluppato lui stesso.",
    vision: "Avere un bello spazio per qualche ora, per servire un drink, esporre lavori o giocare, dovrebbe essere semplice e veloce in una città contemporanea.",
    grant: "Con il sostegno del Gründungsstipendium (borsa per fondatori) dell’Agenzia economica di Vienna",
  },
  faq: {
    title: "Domande frequenti",
    items: [
      { q: "Chi risponde se qualcosa si rompe?", a: "Nella fase pilota chi prenota dimostra, prima di ogni prenotazione, di avere una propria assicurazione di responsabilità civile. Stiamo lavorando a una polizza quadro della piattaforma, che ancora non esiste." },
      { q: "Che cosa succede se trovo un inquilino a lungo termine?", a: "Ritira il locale dal mercato. Opening Hours è pensato per il periodo intermedio." },
      { q: "Quale contratto si applica?", a: "Un contratto d’uso specifico per periodi brevi. È in preparazione e sarà verificato da un avvocato prima di essere usato." },
      { q: "Quanto costa?", a: "Guadagniamo solo sulle prenotazioni. Tratteniamo il 10% di commissione dal compenso del proprietario, e chi prenota paga una tariffa oltre al prezzo dello spazio." },
      { q: "Che vantaggio ha un amministratore di immobili?", a: "Chi porta un locale riceve per dodici mesi il 10% del prezzo dello spazio per ogni prenotazione. Lo paghiamo dalla nostra tariffa e lo concordiamo con il consenso del proprietario. L’affitto a lungo termine resta interamente a Lei." },
      { q: "Chi apre e chiude?", a: "Per le prime prenotazioni consegniamo di persona. È prevista una consegna digitale." },
    ],
  },
  form: {
    name: "Nome", email: "E-mail", phone: "Telefono (facoltativo)", ownerSpace: "Indirizzo o quartiere del locale", ownerMessage: "Che cosa dovremmo sapere? (facoltativo)",
    plan: "Che cosa ha in mente?", when: "Quando e per quanto tempo?", where: "In quale quartiere? (facoltativo)",
    sendOwner: "Fissare un colloquio", sendSeeker: "Richiedere uno spazio", sendInvite: "Richiedere un invito", sending: "Invio in corso",
    done: "Grazie, il Suo messaggio è arrivato. Risponderemo via e-mail.",
    error: "Non ha funzionato. Ci scriva direttamente:",
    privacy: "I dati sono utilizzati esclusivamente per rispondere alla Sua richiesta.", privacyLink: "Privacy",
  },
  footer: { contact: "Contatto", imprint: "Impressum", privacy: "Privacy" },
};

export const LANDING: Record<Language, LandingContent> = { de, en, it };
/** Austrian German groups thousands with a space, so numbers use de-DE and dates de-AT ("Jänner"). */
export const NUMBER_LOCALE: Record<Language, string> = { de: "de-DE", en: "en-GB", it: "it-IT" };
export const DATE_LOCALE: Record<Language, string> = { de: "de-AT", en: "en-GB", it: "it-IT" };
