/**
 * English source dictionary — the single source of truth for every user-visible string.
 * Other locales must match this shape exactly (enforced with `satisfies Dictionary`).
 *
 * Conventions:
 * - `{ lead, accent, tail }` headlines: `accent` renders in gold as the emphasized phrase.
 *   Any part may be an empty string. `lead` and `accent` are separated by a line break where noted.
 * - `{count}` is an interpolation placeholder and must be kept verbatim.
 * - Brand "DM Golden", port/airport codes (MNL, HKG…), the BFAR license and Latin species names are never translated.
 */
const en = {
  meta: {
    title: "DM Golden — Live Food Fish Exporter, Philippines",
    description:
      "DM Golden Marine Products Trading connects six wild Philippine fishing grounds with seafood companies in six Asian markets, shipping live to each client's specification.",
  },
  switcher: {
    label: "Language",
    current: "Current language",
  },
  motion: {
    pause: "Pause animation",
    play: "Play animation",
  },
  nav: {
    menu: "Menu",
    brandTagline: "Marine Products Trading",
    home: "DM Golden home",
    products: "Products",
    sourcing: "Sourcing",
    export: "Export",
    contact: "Contact",
    quoteShort: "Quote",
    quoteLong: "Request a quote",
  },
  hero: {
    eyebrow: "Live Food Fish Exporter · Philippines",
    /** Rendered as: lead + <gold>accent</gold> + tail */
    headline: { lead: "From Philippine waters to ", accent: "six Asian ports.", tail: " Alive." },
    intro:
      "DM Golden Marine Products Trading connects six wild fishing grounds with seafood companies across East and Southeast Asia, shipping live to each client's exact specification.",
    ctaRoutes: "See our routes",
    ctaProducts: "Products",
  },
  map: {
    ariaLabel: "Route map from six Philippine sourcing regions via Manila to six Asian export markets",
    legendSourcing: "Sourcing",
    legendMarket: "Export market",
    hubTag: "HUB · MNL",
    swipeHint: "← Swipe to explore routes →",
  },
  stats: {
    sourcingRegions: "Sourcing regions",
    exportMarkets: "Export markets",
    liveSpecies: "Live species",
    license: "BFAR license",
  },
  products: {
    eyebrow: "Cargo · {count} live species",
    headline: { lead: "What we ", accent: "ship.", tail: "" },
    filterLabel: "Filter products by category",
    categories: { all: "All", Fish: "Fish", Mollusks: "Mollusks", Crustaceans: "Crustaceans" },
    /** Image alt text; {name} = species common name, {latin} = Latin name */
    imageAlt: "Live {name} ({latin})",
  },
  /** Common (trade) names, keyed by product id. Latin names are not translated and live in data.ts. */
  species: {
    "coral-grouper": "Coral Grouper",
    "brown-marbled-grouper": "Brown-marbled Grouper",
    "highfin-grouper": "Highfin Grouper",
    "camouflage-grouper": "Camouflage Grouper",
    "leopard-coral-grouper": "Leopard Coral Grouper",
    "asian-swamp-eel": "Asian Swamp Eel",
    "blood-cockle": "Blood Cockle",
    "corrugated-lucine": "Corrugated Lucine",
    "undulate-venus": "Undulate Venus",
    "crucifix-crab": "Crucifix Crab",
    "longlegged-spiny-lobster": "Longlegged Spiny Lobster",
  },
  /** Place names keyed by code. PH sourcing regions, the Manila hub and the six export markets. */
  places: {
    MNL: "Manila",
    PAL: "Palawan",
    SUR: "Surigao",
    RXS: "Roxas",
    VAL: "Valencia",
    BCD: "Bacolod",
    ISB: "Isabela",
    CAN: "China",
    HKG: "Hong Kong",
    TPE: "Taiwan",
    SGN: "Vietnam",
    KUL: "Malaysia",
    SIN: "Singapore",
  },
  sourcing: {
    imageAlt: "Live groupers in aerated holding tanks beside oxygen-packed shipping bags",
    photoEyebrow: "Hub · Manila",
    /** Rendered as: lead <br> <gold>accent</gold> */
    photoTitle: { lead: "Live holding", accent: "& packing", tail: "" },
    hubTag: "Hub",
    eyebrow: "Origin",
    /** Rendered as: lead <br> <gold>accent</gold> */
    headline: { lead: "Six grounds.", accent: "One hub.", tail: "" },
    body: "We source from numerous wild local fisheries across the Philippines, consolidating and conditioning live product before export.",
  },
  exportBoard: {
    eyebrow: "Departures · Live cargo",
    headline: { lead: "Six markets, ", accent: "to spec.", tail: "" },
    body: "We supply seafood companies in strict accordance with client specifications.",
    colFrom: "From",
    colTo: "To",
    colMarket: "Market",
    colStatus: "Status",
    status: "Live cargo",
  },
  credentials: {
    eyebrow: "Credentials",
    headline: { lead: "BFAR registered & accredited ", accent: "Live Food Fish Exporter", tail: "" },
    body: "Bureau of Fisheries and Aquatic Resources, Republic of the Philippines",
    licenseLabel: "License No.",
  },
  contact: {
    eyebrow: "Book a shipment",
    /** Rendered as: lead <br> <gold>accent</gold> */
    headline: { lead: "Where should", accent: "we ship next?", tail: "" },
    body: "Tell us the species, volume and destination port. We'll come back with availability and a quote.",
    name: "Name",
    namePlaceholder: "Your name",
    company: "Company",
    companyPlaceholder: "Company",
    email: "Email",
    emailPlaceholder: "you@company.com",
    destination: "Destination",
    destinationPlaceholder: "e.g. Vietnam",
    requirement: "Requirement",
    requirementPlaceholder: "Species, volume, timing",
    submit: "Request a quote",
    toastInvalid: "Add your name, a valid email and the destination port to request a quote.",
    toastSuccess: "Quote request noted. We'll reply by email with availability.",
  },
  footer: {
    copyright: "© 2026 DM Golden Marine Products Trading. All rights reserved.",
    license: "BFAR LIC.",
  },
};

export type Dictionary = typeof en;
export default en;
