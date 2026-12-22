import type { Textes } from "@/lib/contenu/textes/fr";
import { site } from "@/lib/contenu/site";

/* Textes anglais. Même structure que fr.ts ; *mots en couleur* dans les titres. */
export const en: Textes = {
  site: {
    description: "Real estate, paperwork, transport and local produce in Madagascar.",
  },

  communs: {
    deuxPoints: ": ",
    facultatif: "(optional)",
    nePasRemplir: "Do not fill in",
    votreReference: "Your reference",
    rappelReference: "Please quote it when you contact us.",
    autreDemande: "Send another request",
    envoiEnCours: "Sending…",
  },

  navigation: {
    accueil: "Home",
    services: "Services",
    aPropos: "About",
    contact: "Contact",
  },

  coordonnees: {
    adresse: "Address",
    telephone: "Phone",
    email: "Email",
    reponse: "Reply",
    delaiReponse: "We get back to you once we have received your message.",
  },

  actions: {
    demanderDevis: "Request a quote",
    nousEcrire: "Write to us",
    decrireBesoin: "Describe my needs",
    tousLesServices: "All services",
    decouvrirService: "Explore this service",
  },

  entete: {
    allerAuContenu: "Skip to content",
    navigationPrincipale: "Main navigation",
    navigationMobile: "Mobile navigation",
    devisCourt: "Quote",
    ouvrirMenu: "Open menu",
    fermerMenu: "Close menu",
    langue: "Language",
    filAriane: "Breadcrumb",
  },

  pied: {
    surtitre: "Get in touch",
    titre: "Let's talk about your project",
    texte:
      "Tell us what you need. We will come back to you with practical options and the next steps.",
    nosServices: "Our services",
    navigation: "Navigation",
    services: "Services",
    nousJoindre: "Contact us",
    mentions: "Legal notice and photo credits",
  },

  introuvable: {
    surtitre: "Error 404",
    titre: "Page not found",
    texte: "The page you are looking for does not exist or has been moved.",
    retour: "Back to home",
    services: "See our services",
  },

  images: {
    "baobabs-crepuscule": "Avenue of the Baobabs at sunset, Madagascar",
    "hautes-terres": "Village and brick houses in the Malagasy highlands",
    "recolte-riz": "Rice harvest in a paddy field near Antananarivo",
    riz: "Ripe ears of rice in a Malagasy paddy field",
    "route-baobabs": "Vehicle on a dirt road lined with baobabs",
    "tana-centre": "Central Antananarivo and its bell tower",
    "tana-maisons": "Colourful houses on a hillside in Antananarivo",
    "tana-rova": "The Rova overlooking the city of Antananarivo",
    "zebus-baobabs": "Zebus and local people on the baobab-lined road",
  },

  legendes: {
    pisteBaobabs: "On the baobab road.",
    recolteRiz: "Rice harvest, Antananarivo region.",
  },

  services: {
    immobilier: {
      titre: "Real estate agency",
      resume: "Buying, selling, renting and managing property.",
      description:
        "Whether you are looking for a home, want to sell land or need someone to manage a property, we support you from the search to the handover of the keys, with local knowledge of the market.",
      publics: ["Individuals", "Property owners", "Businesses"],
      preparer: [
        "The type of property you are looking for or offering",
        "The preferred location",
        "Your timeline",
      ],
      situations: [
        "You are looking for a house or flat to rent",
        "You want to sell land or a house",
        "You live far away and want someone to manage your property",
      ],
      prestations: [
        "Buying and selling property",
        "Renting and subletting",
        "Rental management on behalf of owners",
        "Finding properties, tenants and buyers",
        "Real estate advice and support",
      ],
    },
    "assistance-administrative": {
      titre: "Administrative support",
      resume: "Your files and paperwork, prepared and followed up.",
      description:
        "Paperwork takes time and care. We prepare your files, check the documents and follow up with the authorities so that you can move forward with peace of mind.",
      publics: ["Individuals", "Businesses", "Organisations"],
      preparer: [
        "The procedure concerned",
        "The documents you already have",
        "The deadline, if there is one",
      ],
      situations: [
        "You need to put together a complete file and don't know where to start",
        "Your business needs regular follow-up of its paperwork",
        "You cannot visit the government offices yourself",
      ],
      prestations: [
        "Preparing and compiling files",
        "Processing and following up files",
        "Support with public authorities and other bodies",
        "For individuals, businesses and organisations",
      ],
      note: "Excluding regulated activities that require a specific licence.",
    },
    "transport-logistique": {
      titre: "Transport and logistics",
      resume: "Goods and people, on the road.",
      description:
        "Shipping goods, organising a trip or hiring a vehicle: we plan the route, coordinate each stage and keep you informed until arrival.",
      publics: ["Individuals", "Businesses", "Traders"],
      preparer: [
        "The starting point and the destination",
        "The type and volume of the load",
        "The preferred date",
      ],
      situations: [
        "You need to send goods to another town",
        "You are organising travel for a group",
        "You need a vehicle for a set period",
      ],
      prestations: [
        "Road haulage",
        "Passenger transport",
        "Freight forwarding",
        "Vehicle hire",
      ],
    },
    "produits-locaux": {
      titre: "Local produce",
      resume: "From collection to delivery to professionals.",
      description:
        "We work with producers and craftspeople to collect, store and distribute local products to professionals, favouring short supply chains.",
      publics: ["Businesses", "Restaurants", "Supermarkets"],
      preparer: [
        "The products you are looking for",
        "Quantities and frequency",
        "The delivery location",
      ],
      situations: [
        "Your restaurant is looking for a regular local supply",
        "Your shop would like to stock products from here",
        "You are a producer looking for outlets for your harvest",
      ],
      prestations: [
        "Collecting and buying farm produce and crafts",
        "Storage and distribution",
        "Connecting producers with markets",
        "Supplying businesses, restaurants and supermarkets",
      ],
    },
  },

  explorateur: {
    titre: "Our services",
    voirTout: "See all services in detail",
    parExemple: "For example",
  },

  carteService: { decouvrir: "Explore" },

  methode: {
    ecoute: {
      titre: "Listening",
      texte:
        "A first conversation to understand your needs, your situation, your constraints and your timeline.",
    },
    proposition: {
      titre: "Proposal",
      texte:
        "We explain the steps, the timescales and the information required, before any commitment.",
    },
    suivi: {
      titre: "Follow-up",
      texte: "We carry out the work and keep you informed at every step, through to completion.",
    },
  },

  carteContact: {
    titre: "Another question?",
    texte: "Write to us, even if your needs are not clear yet. We will help you define them.",
  },

  faq: [
    {
      question: "What should I include in my message?",
      reponse:
        "Simply describe what you need, the location and your timeline. If you already have useful documents or information, mention them: we will tell you what is missing.",
    },
    {
      question: "Can I ask for several services at once?",
      reponse:
        "Yes. A single contact can coordinate, for example, a property search and the paperwork that goes with it.",
    },
    {
      question: "Do you work with both individuals and professionals?",
      reponse:
        "Yes. Depending on the service, we support individuals, property owners, businesses, organisations, restaurants and supermarkets.",
    },
    {
      question: "Do you work outside Antananarivo?",
      reponse:
        "Our head office is in Ambohimangakely, but we operate in Madagascar and abroad. Tell us about your project and we will explain how we can help.",
    },
    {
      question: "What happens after I send my message?",
      reponse:
        "We get back to you to clarify your request, then explain the steps and the information required before we start.",
    },
  ],

  accueil: {
    hero: {
      titre: "Your property, your paperwork and your produce, *in good hands*",
      texte:
        "Real estate, administrative support, transport and local produce: a Malagasy team by your side, from the first question to the final step.",
      decouvrir: "Explore our services",
      defiler: "Scroll",
    },
    reperes: {
      metiers: "complementary lines of work",
      interlocuteur: "point of contact for your whole project",
      etapes: "clear steps: listening, proposal, follow-up",
    },
    services: {
      surtitre: "Our services",
      titre: "Four lines of work, *one team*",
      texte:
        "A Malagasy company that brings together four lines of work to simplify your projects: finding a property, handling paperwork, moving goods and people, sourcing local produce. Choose a service to find out more.",
    },
    pourquoi: {
      surtitre: "Why us",
      titre: "A *simple, human* way of working",
      texte: "Every request is unique. We take the time to understand your situation before acting.",
    },
    atouts: {
      interlocuteur: {
        titre: "One point of contact",
        texte: "Several needs, one team that knows your file from start to finish.",
      },
      equipe: {
        titre: "A local team",
        texte: "Based in Ambohimangakely, close to the ground, the people and local practices.",
      },
      demarches: {
        titre: "Clear procedures",
        texte: "Every step is explained simply, with no jargon and no unpleasant surprises.",
      },
      suivi: {
        titre: "Constant follow-up",
        texte: "You know where your request stands, from the first contact to the end.",
      },
    },
    methode: {
      surtitre: "Our method",
      titre: "From need to solution, *in three steps*",
      texte:
        "The same approach for each of our services, so you always know where your request stands.",
      appel: "Step 1 starts with a simple message.",
    },
    pourQui: {
      surtitre: "Who we help",
      titre: "Individuals *and* professionals",
      texte:
        "Depending on the service, the people we work with are very different. Our approach stays the same: listen, explain, follow up.",
    },
    publics: {
      particuliers: { titre: "Individuals", texte: "A home, a file, a trip." },
      proprietaires: {
        titre: "Property owners",
        texte: "Sell, rent out or have a property managed.",
      },
      entreprises: { titre: "Businesses", texte: "Paperwork, freight, supplies." },
      organismes: {
        titre: "Organisations",
        texte: "Preparing and following up administrative files.",
      },
      restaurants: { titre: "Restaurants", texte: "Local produce delivered regularly." },
      supermarches: { titre: "Supermarkets", texte: "Local products for your shelves." },
    },
    terrain: {
      surtitre: "In the field",
      titre: "Local produce, *from producer to professional*",
    },
    questions: {
      surtitre: "Frequently asked questions",
      titre: "Do you have *any questions?*",
      texte: "Answers to the questions we are asked most often.",
      toutes: "All questions",
    },
  },

  pageServices: {
    description:
      "Discover MADATERRA's services: real estate, administrative support, transport and local produce.",
    surtitre: "Our services",
    titre: "Four lines of work, the same care",
    texte:
      "Four areas of support to meet the needs of individuals and professionals in Madagascar.",
    numero: "Service",
    parExemple: "For example",
    enSavoirPlus: "Learn more about this service",
    methode: {
      surtitre: "Our method",
      titre: "From need to solution",
      texte: "We define the request, explain the steps and follow the work through to completion.",
    },
  },

  pageService: {
    prestations: { surtitre: "What we offer", titre: "What we take care of" },
    pour: "For",
    situations: "Does this sound like you?",
    preparer: "How to prepare your request",
    methode: { surtitre: "How it works", titre: "Support in three steps" },
    autres: { surtitre: "Our other services", titre: "Complementary lines of work" },
  },

  aPropos: {
    description:
      "Discover MADATERRA, a company based in Ambohimangakely, Antananarivo, bringing together real estate, administrative support, transport and local produce.",
    hero: {
      surtitre: "About",
      titre: "One local company, *many skills*",
      texte:
        "MADATERRA IMMO SERVICE & TRANSPORT brings together four lines of work for individuals and professionals, from Ambohimangakely, Antananarivo.",
    },
    manifeste: {
      surtitre: "Who we are",
      titre:
        "We simplify projects connected *to Malagasy land*: living on it, doing business on it, travelling across it and sharing what it produces.",
      texte:
        "A limited liability company based in Ambohimangakely, we bring together four complementary lines of work so that our clients, individuals and professionals alike, have a single point of contact.",
    },
    engagements: {
      mission: {
        titre: "Our mission",
        texte:
          "To support each client with one team for a range of needs: finding a property, handling paperwork, transport and supplies.",
      },
      vision: {
        titre: "Our vision",
        texte:
          "To be a trusted partner, in Madagascar and abroad, who makes procedures simpler and promotes what the island produces.",
      },
    },
    nom: {
      surtitre: "Our name",
      titre: "Why *“Madaterra”*?",
      texte: "A name that says where we come from and what we do.",
    },
    sensDuNom: {
      mada: {
        titre: "Mada",
        texte: "For Madagascar, the island where we live, work and build our relationships.",
      },
      terra: {
        titre: "Terra",
        texte:
          "For the land: the houses built on it, the roads that cross it and what it produces.",
      },
      ensemble: {
        titre: "Together",
        texte:
          "A bond: Madagascar, its property, its procedures and its produce, serving your projects.",
      },
    },
    nosValeurs: {
      surtitre: "Our values",
      titre: "What guides *everything we do*",
    },
    valeurs: {
      proximite: {
        titre: "Closeness",
        texte:
          "Based in Ambohimangakely, we know the area, its people and its realities. That is how we can point you in the right direction.",
      },
      clarte: {
        titre: "Clarity",
        texte:
          "We explain the steps, the timescales and the information required. You always know what is happening and why.",
      },
      fiabilite: {
        titre: "Reliability",
        texte:
          "What is agreed is followed through. One contact keeps track of your request, from the first conversation to the end.",
      },
      circuitsCourts: {
        titre: "Short supply chains",
        texte:
          "We support the collection and distribution of local products, close to producers and craftspeople.",
      },
    },
    terrain: {
      surtitre: "Where we work",
      titre: "Madagascar, *our home base*",
      texte:
        "From the highlands to the island's roads, by way of the capital: this is where we live and work.",
    },
    galerie: {
      "hautes-terres": "The highlands",
      "tana-maisons": "Antananarivo",
      riz: "The rice fields",
      "route-baobabs": "The island's roads",
      "tana-centre": "The heart of the capital",
    },
    metiers: {
      surtitre: "What we do",
      titre: "Four areas of expertise, *one standard*",
    },
    methode: {
      surtitre: "How we work",
      titre: "Support *in three steps*",
      texte: "Whatever your request, the approach stays the same.",
    },
    fiche: { surtitre: "Company profile", titre: "At a glance" },
    identite: [
      { titre: "Legal form", texte: "Limited liability company (SARL)" },
      { titre: "Head office", texte: site.adresse },
      { titre: "Area of operation", texte: "Madagascar and abroad" },
      {
        titre: "Lines of work",
        texte: "Real estate · Administrative support · Transport · Local produce",
      },
    ],
    travaillons: {
      titre: "Let's work together",
      texte: "A project, a question? Tell us what you need, even if it is not clear yet.",
    },
  },

  pageContact: {
    description:
      "Contact MADATERRA for your real estate, administrative support, transport or local produce needs.",
    surtitre: "Contact",
    titre: "Let's talk about your project",
    texte: "Tell us what you need. We will reply with the information you need to move forward.",
    coordonnees: "Our contact details",
    envoyer: "Send a message",
    consigne: {
      avant: "Fields marked with an asterisk are required. For a quote, please use our ",
      lien: "quote request form",
      apres: " instead.",
    },
    questions: {
      surtitre: "Frequently asked questions",
      titre: "Before you write to us",
      texte: "Answers to the questions we are asked most often.",
    },
  },

  formulaireContact: {
    nom: "Name",
    nomExemple: "Your name",
    email: "Email",
    emailExemple: "you@example.com",
    telephone: "Phone",
    telephoneExemple: "Your number",
    sujet: "Subject",
    choisirService: "Choose a service",
    autreDemande: "Other request",
    message: "Message",
    messageExemple: "Describe what you need",
    envoyer: "Send message",
    confirmation: "Message sent",
  },

  pageDevis: {
    description:
      "Request a quote from MADATERRA for a real estate project, paperwork, transport or a supply of local produce.",
    surtitre: "Quote",
    titre: "Request a quote",
    texte: "A few details are enough for us to look into your project. There is no obligation.",
    votreProjet: "Your project",
    consigne: "Fields marked with an asterisk are required.",
    apres: "After your request",
    joindre: "Would you rather contact us directly?",
    suite: {
      etude: {
        titre: "We review your request",
        texte: "Your request is given a reference and goes straight to our team.",
      },
      contact: {
        titre: "We get back to you",
        texte: "To clarify your needs, using the contact method you chose.",
      },
      proposition: {
        titre: "You receive a proposal",
        texte: "The steps, the timescales and the information required, before any commitment.",
      },
    },
  },

  formulaireDevis: {
    vousEtes: "You are",
    profils: { particulier: "An individual", professionnel: "A professional" },
    nom: "Full name",
    nomExemple: "Your name",
    societe: "Company or organisation",
    societeExemple: "If you are a professional",
    email: "Email",
    emailExemple: "you@example.com",
    telephone: "Phone",
    telephoneAide: "Useful if you would rather be called back.",
    service: "Service required",
    choisirService: "Choose a service",
    autresServices: { plusieurs: "Several services", autre: "Other request" },
    lieu: "Location",
    lieuExemple: "Town, district or region",
    delai: "Preferred timescale",
    choisirDelai: "Choose a timescale",
    delais: {
      "des-que-possible": "As soon as possible",
      "un-mois": "Within a month",
      "trois-mois": "Within 3 months",
      "sans-date": "No specific date",
    },
    budget: "Approximate budget",
    budgetExemple: "E.g. to be discussed",
    budgetAide: "A range is enough, if you have one.",
    besoin: "Your needs",
    besoinExemple: "Describe your project",
    besoinAide:
      "What you would like, the background, and any documents or information you already have.",
    recontact: "How would you like us to contact you?",
    moyens: { email: "Email", telephone: "Phone", whatsapp: "WhatsApp" },
    accord: "I agree to this information being used solely to process my quote request.",
    envoyer: "Send my quote request",
    confirmation: "Quote request sent",
  },

  retours: {
    verifier: "Please check the highlighted fields.",
    echec: "Your request could not be sent. Try again in a moment or contact us directly.",
    tropDEnvois:
      "You have sent several requests in a short time. Please wait a few minutes.",
    messageEnvoye: "Thank you, your message has been sent. We will get back to you soon.",
    devisEnvoye: "Thank you, your quote request has been sent. We will get back to you soon.",
    nom: "Enter your name.",
    email: "Enter a valid email address.",
    message: "Describe your request in a few words.",
    profil: "Tell us whether you are an individual or a professional.",
    service: "Choose the service required.",
    delai: "Choose a timescale from the list.",
    contact: "Choose how we should contact you.",
    telephone: "Enter a number so we can call you back.",
    description: "Describe your needs in a few sentences (at least 20 characters).",
    accord: "We need your agreement to process the request.",
  },

  courriel: {
    objet: (reference) => `Your quote request ${reference} | MADATERRA`,
    titre: "We have received your request",
    intro: (nom) =>
      `Hello ${nom}, thank you for your request. Our team is reviewing it and will get back to you to clarify your needs and the next steps. Here is a summary:`,
    reference: "Reference",
    nom: "Name",
    societe: "Company",
    email: "Email",
    telephone: "Phone",
    service: "Service",
    lieu: "Location",
    delai: "Preferred timescale",
    budget: "Approximate budget",
    recontacter: "Contact by",
    nonRenseigne: "Not provided",
    nonPrecise: "Not specified",
  },

  mentions: {
    surtitre: "Legal information",
    titre: "Legal notice",
    description: "Legal notice for the MADATERRA website.",
    elements: [
      {
        titre: "Legal form",
        texte: `${site.nom}, limited liability company (SARL) with a share capital of 2,000,000 Ariary.`,
      },
      { titre: "Head office", texte: site.adresse },
      {
        titre: "Registration",
        texte: "RCS: to be completed. NIF: to be completed. STAT: to be completed.",
      },
      { titre: "Publication manager", texte: "To be completed." },
      { titre: "Hosting provider", texte: "Vercel Inc." },
      {
        titre: "Personal data",
        texte:
          "Information sent through the contact and quote forms is forwarded by email to MADATERRA and is used only to answer your request. It is neither sold nor used for any other purpose. To have it corrected or deleted, please contact us.",
      },
      {
        titre: "Photo credits",
        texte:
          "Photographs published on Unsplash: Sitraka Mamy Tantely Andriamialijaona (highlands, central Antananarivo), Brent Ninaber (houses in Antananarivo), Rafael Peier (baobab road), Elle Leontiev (zebus on the baobab road), Noah Grossenbacher (baobabs at dusk), Sandy Ravaloniaina (rice harvest, Rova, paddy field).",
      },
    ],
  },
};
