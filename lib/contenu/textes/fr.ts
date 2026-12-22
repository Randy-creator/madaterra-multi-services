import type { TexteService } from "@/lib/contenu/services";
import { site } from "@/lib/contenu/site";

/* Textes français : la version de référence. mg.ts et en.ts doivent avoir exactement
   la même structure (vérifié par TypeScript).
   Dans les titres, *les mots entre astérisques* sont mis en couleur. */
export const fr = {
  site: {
    description:
      "Immobilier, démarches administratives, transport et produits locaux à Madagascar.",
  },

  /* Transmis aux composants client : uniquement du texte. */
  communs: {
    deuxPoints: " : ",
    facultatif: "(facultatif)",
    nePasRemplir: "Ne pas remplir",
    votreReference: "Votre référence",
    rappelReference: "Rappelez-la dans vos échanges avec nous.",
    autreDemande: "Envoyer une autre demande",
    envoiEnCours: "Envoi en cours…",
  },

  navigation: {
    accueil: "Accueil",
    services: "Services",
    aPropos: "À propos",
    contact: "Contact",
  },

  coordonnees: {
    adresse: "Adresse",
    telephone: "Téléphone",
    email: "E-mail",
    reponse: "Réponse",
    delaiReponse: "Nous revenons vers vous après réception de votre message.",
  },

  actions: {
    demanderDevis: "Demander un devis",
    nousEcrire: "Nous écrire",
    decrireBesoin: "Décrire mon besoin",
    tousLesServices: "Tous les services",
    decouvrirService: "Découvrir ce service",
  },

  entete: {
    allerAuContenu: "Aller au contenu",
    navigationPrincipale: "Navigation principale",
    navigationMobile: "Navigation mobile",
    devisCourt: "Devis",
    ouvrirMenu: "Ouvrir le menu",
    fermerMenu: "Fermer le menu",
    langue: "Langue",
    filAriane: "Fil d'Ariane",
  },

  pied: {
    surtitre: "Échangeons",
    titre: "Parlons de votre projet",
    texte:
      "Décrivez-nous votre besoin. Nous revenons vers vous avec des pistes concrètes et les prochaines étapes.",
    nosServices: "Nos services",
    navigation: "Navigation",
    services: "Services",
    nousJoindre: "Nous joindre",
    mentions: "Mentions légales et crédits photo",
  },

  introuvable: {
    surtitre: "Erreur 404",
    titre: "Page introuvable",
    texte: "La page que vous cherchez n'existe pas ou a été déplacée.",
    retour: "Revenir à l'accueil",
    services: "Voir nos services",
  },

  /* Description de chaque photo de public/images/mada/ */
  images: {
    "baobabs-crepuscule": "Allée des baobabs au coucher du soleil, Madagascar",
    "hautes-terres": "Village et maisons de briques dans les hautes terres malgaches",
    "recolte-riz": "Récolte du riz dans une rizière près d'Antananarivo",
    riz: "Épis de riz mûrs dans une rizière malgache",
    "route-baobabs": "Véhicule sur une piste bordée de baobabs",
    "tana-centre": "Centre-ville d'Antananarivo et son clocher",
    "tana-maisons": "Maisons colorées à flanc de colline à Antananarivo",
    "tana-rova": "Le Rova dominant la ville d'Antananarivo",
    "zebus-baobabs": "Zébus et habitants sur la piste bordée de baobabs",
  },

  legendes: {
    pisteBaobabs: "Sur la piste des baobabs.",
    recolteRiz: "Récolte du riz, région d'Antananarivo.",
  },

  services: {
    immobilier: {
      titre: "Agence immobilière",
      resume: "Achat, vente, location et gestion de biens.",
      description:
        "Que vous cherchiez un logement, souhaitiez vendre un terrain ou confier la gestion d'un bien, nous vous accompagnons de la recherche jusqu'à la remise des clés, avec une lecture locale du marché.",
      publics: ["Particuliers", "Propriétaires", "Entreprises"],
      preparer: [
        "Le type de bien recherché ou proposé",
        "La localisation souhaitée",
        "Votre calendrier",
      ],
      situations: [
        "Vous cherchez une maison ou un appartement à louer",
        "Vous souhaitez vendre un terrain ou une maison",
        "Vous vivez loin et voulez confier la gestion de votre bien",
      ],
      prestations: [
        "Achat et vente de biens",
        "Location et sous-location",
        "Gestion locative pour le compte de tiers",
        "Recherche de biens, de locataires et d'acquéreurs",
        "Conseil et assistance en immobilier",
      ],
    },
    "assistance-administrative": {
      titre: "Assistance administrative",
      resume: "Vos dossiers et démarches, préparés et suivis.",
      description:
        "Les démarches prennent du temps et demandent de la rigueur. Nous préparons vos dossiers, vérifions les pièces et assurons le suivi auprès des administrations pour que vous puissiez avancer sereinement.",
      publics: ["Particuliers", "Entreprises", "Organismes"],
      preparer: [
        "La démarche concernée",
        "Les documents déjà en votre possession",
        "L'échéance à respecter, s'il y en a une",
      ],
      situations: [
        "Vous devez constituer un dossier complet sans savoir par où commencer",
        "Votre entreprise a besoin d'un suivi régulier de ses démarches",
        "Vous ne pouvez pas vous déplacer auprès des administrations",
      ],
      prestations: [
        "Préparation et constitution de dossiers",
        "Traitement et suivi des dossiers",
        "Accompagnement auprès des administrations et organismes",
        "Pour les particuliers, entreprises et organismes",
      ],
      note: "Hors activités réglementées soumises à une autorisation spécifique.",
    },
    "transport-logistique": {
      titre: "Transport et logistique",
      resume: "Marchandises et personnes, sur la route.",
      description:
        "Acheminer des marchandises, organiser un déplacement ou louer un véhicule : nous planifions le trajet, coordonnons les étapes et vous tenons informé jusqu'à l'arrivée.",
      publics: ["Particuliers", "Entreprises", "Commerçants"],
      preparer: [
        "Le point de départ et la destination",
        "La nature et le volume du chargement",
        "La date souhaitée",
      ],
      situations: [
        "Vous devez acheminer de la marchandise vers une autre ville",
        "Vous organisez le déplacement d'un groupe",
        "Vous avez besoin d'un véhicule pour une période donnée",
      ],
      prestations: [
        "Transport routier de marchandises",
        "Transport de personnes",
        "Commissionnaire de transport",
        "Location de véhicules",
      ],
    },
    "produits-locaux": {
      titre: "Produits locaux",
      resume: "De la collecte à la livraison aux professionnels.",
      description:
        "Nous travaillons avec des producteurs et artisans pour collecter, stocker et distribuer des produits locaux auprès des professionnels, en valorisant les circuits courts.",
      publics: ["Entreprises", "Restaurants", "Supermarchés"],
      preparer: [
        "Les produits recherchés",
        "Les quantités et la fréquence",
        "Le lieu de livraison",
      ],
      situations: [
        "Votre restaurant cherche un approvisionnement local régulier",
        "Votre magasin souhaite référencer des produits d'ici",
        "Vous produisez et cherchez des débouchés pour vos récoltes",
      ],
      prestations: [
        "Collecte et achat de produits agricoles et artisanaux",
        "Stockage et distribution",
        "Mise en relation avec les marchés",
        "Approvisionnement des entreprises, restaurants et supermarchés",
      ],
    },
  } satisfies Record<string, TexteService>,

  explorateur: {
    titre: "Nos services",
    voirTout: "Voir le détail de tous les services",
    parExemple: "Par exemple",
  },

  carteService: { decouvrir: "Découvrir" },

  methode: {
    ecoute: {
      titre: "Écoute",
      texte:
        "Un premier échange pour comprendre votre besoin, votre contexte, vos contraintes et votre calendrier.",
    },
    proposition: {
      titre: "Proposition",
      texte:
        "Nous vous expliquons les étapes, les délais et les informations nécessaires, avant tout engagement.",
    },
    suivi: {
      titre: "Suivi",
      texte:
        "Nous menons la mission et vous tenons informé à chaque étape, jusqu'à son aboutissement.",
    },
  },

  carteContact: {
    titre: "Une autre question ?",
    texte:
      "Écrivez-nous, même si votre besoin n'est pas encore précis. Nous vous aiderons à le formuler.",
  },

  faq: [
    {
      question: "Que dois-je indiquer dans mon message ?",
      reponse:
        "Décrivez simplement votre besoin, le lieu concerné et votre calendrier. Si vous avez déjà des documents ou des informations utiles, mentionnez-les : nous vous dirons ce qui manque.",
    },
    {
      question: "Puis-je vous solliciter pour plusieurs services à la fois ?",
      reponse:
        "Oui. Un même interlocuteur peut coordonner, par exemple, une recherche de bien et les démarches qui l'accompagnent.",
    },
    {
      question: "Travaillez-vous avec les particuliers et les professionnels ?",
      reponse:
        "Oui. Selon le service, nous accompagnons des particuliers, des propriétaires, des entreprises, des organismes, des restaurants et des supermarchés.",
    },
    {
      question: "Intervenez-vous en dehors d'Antananarivo ?",
      reponse:
        "Notre siège est à Ambohimangakely, mais nos activités s'exercent à Madagascar et à l'étranger. Décrivez-nous votre projet et nous vous dirons comment nous pouvons intervenir.",
    },
    {
      question: "Comment se passe la suite après mon message ?",
      reponse:
        "Nous revenons vers vous pour préciser votre demande, puis nous vous expliquons les étapes et les informations nécessaires avant de commencer.",
    },
  ],

  accueil: {
    hero: {
      titre: "Vos biens, vos démarches et vos produits, *bien accompagnés*",
      texte:
        "Immobilier, assistance administrative, transport et produits locaux : une équipe malgache à vos côtés, de la première question à la dernière étape.",
      decouvrir: "Découvrir nos services",
      defiler: "Défiler",
    },
    reperes: {
      metiers: "métiers complémentaires",
      interlocuteur: "interlocuteur pour tout votre projet",
      etapes: "étapes claires : écoute, proposition, suivi",
    },
    services: {
      surtitre: "Nos services",
      titre: "Quatre métiers, *une seule équipe*",
      texte:
        "Une entreprise malgache qui réunit quatre métiers pour simplifier vos projets : trouver un bien, mener une démarche, transporter, s'approvisionner en produits d'ici. Choisissez un service pour en savoir plus.",
    },
    pourquoi: {
      surtitre: "Pourquoi nous",
      titre: "Une manière de travailler *simple et humaine*",
      texte:
        "Chaque demande est unique. Nous prenons le temps de comprendre votre contexte avant d'agir.",
    },
    atouts: {
      interlocuteur: {
        titre: "Un seul interlocuteur",
        texte: "Plusieurs besoins, une même équipe qui connaît votre dossier de bout en bout.",
      },
      equipe: {
        titre: "Une équipe locale",
        texte: "Basée à Ambohimangakely, au plus près du terrain, des acteurs et des usages.",
      },
      demarches: {
        titre: "Des démarches claires",
        texte: "Chaque étape est expliquée simplement, sans jargon ni mauvaise surprise.",
      },
      suivi: {
        titre: "Un suivi constant",
        texte: "Vous savez où en est votre demande, du premier échange jusqu'à la fin.",
      },
    },
    methode: {
      surtitre: "Notre méthode",
      titre: "Du besoin à la solution, *en trois temps*",
      texte:
        "Une démarche identique pour chacun de nos services, pour que vous sachiez toujours où en est votre demande.",
      appel: "L'étape 1 commence par un simple message.",
    },
    pourQui: {
      surtitre: "Pour qui",
      titre: "Particuliers *et* professionnels",
      texte:
        "Selon le service, nos interlocuteurs sont très différents. Notre approche, elle, reste la même : écouter, expliquer, suivre.",
    },
    publics: {
      particuliers: {
        titre: "Particuliers",
        texte: "Un logement, un dossier, un déplacement.",
      },
      proprietaires: {
        titre: "Propriétaires",
        texte: "Vendre, louer ou confier la gestion d'un bien.",
      },
      entreprises: {
        titre: "Entreprises",
        texte: "Démarches, transport de marchandises, approvisionnement.",
      },
      organismes: {
        titre: "Organismes",
        texte: "Constitution et suivi de dossiers administratifs.",
      },
      restaurants: {
        titre: "Restaurants",
        texte: "Des produits locaux livrés régulièrement.",
      },
      supermarches: { titre: "Supermarchés", texte: "Des produits d'ici pour vos rayons." },
    },
    terrain: {
      surtitre: "Sur le terrain",
      titre: "Des produits locaux, *du producteur au professionnel*",
    },
    questions: {
      surtitre: "Questions fréquentes",
      titre: "Vous vous posez *des questions ?*",
      texte: "Les réponses aux questions que l'on nous pose le plus souvent.",
      toutes: "Toutes les questions",
    },
  },

  pageServices: {
    description:
      "Découvrez les services MADATERRA : immobilier, assistance administrative, transport et produits locaux.",
    surtitre: "Nos services",
    titre: "Quatre métiers, un même soin",
    texte:
      "Quatre domaines d'accompagnement pour répondre aux besoins des particuliers et des professionnels, à Madagascar.",
    numero: "Service",
    parExemple: "Par exemple",
    enSavoirPlus: "En savoir plus sur ce service",
    methode: {
      surtitre: "Notre méthode",
      titre: "Du besoin à la solution",
      texte:
        "Nous cadrons la demande, expliquons les étapes et suivons la mission jusqu'à son aboutissement.",
    },
  },

  pageService: {
    prestations: { surtitre: "Prestations", titre: "Ce que nous prenons en charge" },
    pour: "Pour",
    situations: "Vous vous reconnaissez ?",
    preparer: "Pour bien préparer votre demande",
    methode: { surtitre: "Comment ça se passe", titre: "Un accompagnement en trois temps" },
    autres: { surtitre: "Nos autres services", titre: "Des métiers complémentaires" },
  },

  aPropos: {
    description:
      "Découvrez MADATERRA, société basée à Ambohimangakely, Antananarivo, réunissant immobilier, assistance administrative, transport et produits locaux.",
    hero: {
      surtitre: "À propos",
      titre: "Une entreprise locale, *plusieurs savoir-faire*",
      texte:
        "MADATERRA IMMO SERVICE & TRANSPORT réunit quatre métiers au service des particuliers et des professionnels, depuis Ambohimangakely, Antananarivo.",
    },
    manifeste: {
      surtitre: "Qui sommes-nous",
      titre:
        "Nous simplifions les projets qui touchent *à la terre malgache* : s'y loger, y entreprendre, y circuler et en partager les produits.",
      texte:
        "Société à responsabilité limitée basée à Ambohimangakely, nous réunissons quatre métiers complémentaires pour que nos clients, particuliers comme professionnels, n'aient qu'un seul interlocuteur.",
    },
    engagements: {
      mission: {
        titre: "Notre mission",
        texte:
          "Accompagner chaque client avec une seule équipe pour des besoins variés : trouver un bien, mener une démarche, transporter, s'approvisionner.",
      },
      vision: {
        titre: "Notre vision",
        texte:
          "Être, à Madagascar comme à l'étranger, un partenaire de confiance qui rend les démarches plus simples et valorise ce que l'île produit.",
      },
    },
    nom: {
      surtitre: "Notre nom",
      titre: "Pourquoi *« Madaterra »* ?",
      texte: "Un nom qui dit d'où nous venons et ce que nous faisons.",
    },
    sensDuNom: {
      mada: {
        titre: "Mada",
        texte: "Pour Madagascar, l'île où nous vivons, travaillons et construisons nos relations.",
      },
      terra: {
        titre: "Terra",
        texte:
          "Pour la terre : les maisons qu'on y bâtit, les routes qui la traversent et ce qu'elle produit.",
      },
      ensemble: {
        titre: "Ensemble",
        texte:
          "Un attachement : Madagascar, ses biens, ses démarches et ses produits, au service de vos projets.",
      },
    },
    nosValeurs: {
      surtitre: "Nos valeurs",
      titre: "Ce qui guide *chacune de nos missions*",
    },
    valeurs: {
      proximite: {
        titre: "Proximité",
        texte:
          "Basés à Ambohimangakely, nous connaissons le terrain, ses acteurs et ses réalités. C'est ce qui nous permet de vous orienter juste.",
      },
      clarte: {
        titre: "Clarté",
        texte:
          "Nous expliquons les étapes, les délais et les informations nécessaires. Vous savez toujours ce qui se passe et pourquoi.",
      },
      fiabilite: {
        titre: "Fiabilité",
        texte:
          "Ce qui est convenu est suivi. Un même interlocuteur garde le fil de votre demande, du premier échange à la fin.",
      },
      circuitsCourts: {
        titre: "Circuits courts",
        texte:
          "Nous valorisons la collecte et la distribution de produits locaux, au plus près des producteurs et des artisans.",
      },
    },
    terrain: {
      surtitre: "Notre terrain",
      titre: "Madagascar, *notre point d'ancrage*",
      texte:
        "Des hautes terres aux routes de l'île, en passant par la capitale : c'est ici que nous vivons et travaillons.",
    },
    galerie: {
      "hautes-terres": "Les hautes terres",
      "tana-maisons": "Antananarivo",
      riz: "Les rizières",
      "route-baobabs": "Les routes de l'île",
      "tana-centre": "Le cœur de la capitale",
    },
    metiers: {
      surtitre: "Nos métiers",
      titre: "Quatre savoir-faire, *une même exigence*",
    },
    methode: {
      surtitre: "Notre façon de faire",
      titre: "Un accompagnement *en trois temps*",
      texte: "Quelle que soit votre demande, la démarche reste la même.",
    },
    fiche: { surtitre: "Fiche d'identité", titre: "En bref" },
    identite: [
      { titre: "Forme juridique", texte: "Société à responsabilité limitée (SARL)" },
      { titre: "Siège social", texte: site.adresse as string },
      { titre: "Champ d'action", texte: "Madagascar et l'étranger" },
      {
        titre: "Métiers",
        texte: "Immobilier · Assistance administrative · Transport · Produits locaux",
      },
    ],
    travaillons: {
      titre: "Travaillons ensemble",
      texte:
        "Un projet, une question ? Parlez-nous de votre besoin, même s'il n'est pas encore précis.",
    },
  },

  pageContact: {
    description:
      "Contactez MADATERRA pour vos besoins en immobilier, assistance administrative, transport ou produits locaux.",
    surtitre: "Contact",
    titre: "Parlons de votre projet",
    texte:
      "Décrivez votre besoin. Nous vous répondons avec les informations utiles pour avancer.",
    coordonnees: "Nos coordonnées",
    envoyer: "Envoyer un message",
    /* Phrase coupée autour du lien vers la page Devis. */
    consigne: {
      avant:
        "Les champs marqués d'un astérisque sont obligatoires. Pour un devis, utilisez plutôt notre ",
      lien: "formulaire de demande de devis",
      apres: ".",
    },
    questions: {
      surtitre: "Questions fréquentes",
      titre: "Avant de nous écrire",
      texte: "Les réponses aux questions que l'on nous pose le plus souvent.",
    },
  },

  formulaireContact: {
    nom: "Nom",
    nomExemple: "Votre nom",
    email: "E-mail",
    emailExemple: "vous@exemple.com",
    telephone: "Téléphone",
    telephoneExemple: "Votre numéro",
    sujet: "Sujet",
    choisirService: "Choisir un service",
    autreDemande: "Autre demande",
    message: "Message",
    messageExemple: "Décrivez votre besoin",
    envoyer: "Envoyer le message",
    confirmation: "Message envoyé",
  },

  pageDevis: {
    description:
      "Demandez un devis à MADATERRA pour un projet immobilier, une démarche administrative, un transport ou un approvisionnement en produits locaux.",
    surtitre: "Devis",
    titre: "Demander un devis",
    texte:
      "Quelques informations suffisent pour que nous puissions étudier votre projet. La demande est sans engagement.",
    votreProjet: "Votre projet",
    consigne: "Les champs marqués d'un astérisque sont obligatoires.",
    apres: "Après votre demande",
    joindre: "Vous préférez nous joindre ?",
    suite: {
      etude: {
        titre: "Nous étudions votre demande",
        texte: "Votre demande reçoit une référence et arrive directement à notre équipe.",
      },
      contact: {
        titre: "Nous vous recontactons",
        texte: "Pour préciser votre besoin, par le moyen que vous avez choisi.",
      },
      proposition: {
        titre: "Vous recevez une proposition",
        texte: "Les étapes, les délais et les informations nécessaires, avant tout engagement.",
      },
    },
  },

  /* Les clés des listes (profils, delais, moyens…) sont les valeurs envoyées au serveur :
     elles sont identiques dans toutes les langues. */
  formulaireDevis: {
    vousEtes: "Vous êtes",
    profils: { particulier: "Particulier", professionnel: "Professionnel" },
    nom: "Nom et prénom",
    nomExemple: "Votre nom",
    societe: "Société ou organisme",
    societeExemple: "Si vous êtes professionnel",
    email: "E-mail",
    emailExemple: "vous@exemple.com",
    telephone: "Téléphone",
    telephoneAide: "Utile si vous préférez être rappelé.",
    service: "Service concerné",
    choisirService: "Choisir un service",
    autresServices: { plusieurs: "Plusieurs services", autre: "Autre demande" },
    lieu: "Lieu concerné",
    lieuExemple: "Ville, quartier ou région",
    delai: "Délai souhaité",
    choisirDelai: "Choisir un délai",
    delais: {
      "des-que-possible": "Dès que possible",
      "un-mois": "Dans le mois",
      "trois-mois": "Dans les 3 mois",
      "sans-date": "Pas de date précise",
    },
    budget: "Budget indicatif",
    budgetExemple: "Ex. : à définir ensemble",
    budgetAide: "Une fourchette suffit, si vous en avez une.",
    besoin: "Votre besoin",
    besoinExemple: "Décrivez votre projet",
    besoinAide:
      "Ce que vous souhaitez, le contexte, les documents ou informations dont vous disposez déjà.",
    recontact: "Comment préférez-vous être recontacté ?",
    moyens: { email: "E-mail", telephone: "Téléphone", whatsapp: "WhatsApp" },
    accord:
      "J'accepte que ces informations soient utilisées uniquement pour traiter ma demande de devis.",
    envoyer: "Envoyer ma demande de devis",
    confirmation: "Demande de devis envoyée",
  },

  /* Réponses du serveur après l'envoi d'un formulaire. */
  retours: {
    verifier: "Vérifiez les champs indiqués.",
    echec:
      "L'envoi n'a pas abouti. Réessayez dans quelques instants ou contactez-nous directement.",
    tropDEnvois:
      "Vous avez envoyé plusieurs demandes en peu de temps. Merci de patienter quelques minutes.",
    messageEnvoye: "Merci, votre message est bien parti. Nous revenons vers vous rapidement.",
    devisEnvoye:
      "Merci, votre demande de devis est bien partie. Nous revenons vers vous rapidement.",
    nom: "Indiquez votre nom.",
    email: "Indiquez une adresse e-mail valide.",
    message: "Décrivez votre demande en quelques mots.",
    profil: "Indiquez si vous êtes particulier ou professionnel.",
    service: "Choisissez le service concerné.",
    delai: "Choisissez un délai dans la liste.",
    contact: "Choisissez comment vous recontacter.",
    telephone: "Indiquez un numéro pour être rappelé.",
    description: "Décrivez votre besoin en quelques phrases (20 caractères minimum).",
    accord: "Votre accord est nécessaire pour traiter la demande.",
  },

  /* E-mail de confirmation envoyé au client. Les e-mails reçus par l'équipe sont toujours en français. */
  courriel: {
    objet: (reference: string) => `Votre demande de devis ${reference} | MADATERRA`,
    titre: "Nous avons bien reçu votre demande",
    intro: (nom: string) =>
      `Bonjour ${nom}, merci pour votre demande. Notre équipe l'étudie et revient vers vous pour préciser votre besoin et les prochaines étapes. Voici le récapitulatif :`,
    reference: "Référence",
    nom: "Nom",
    societe: "Société",
    email: "E-mail",
    telephone: "Téléphone",
    service: "Service",
    lieu: "Lieu concerné",
    delai: "Délai souhaité",
    budget: "Budget indicatif",
    recontacter: "Recontacter par",
    nonRenseigne: "Non renseigné",
    nonPrecise: "Non précisé",
  },

  mentions: {
    surtitre: "Informations légales",
    titre: "Mentions légales",
    description: "Mentions légales du site MADATERRA.",
    elements: [
      { titre: "Forme juridique", texte: `${site.nom}, SARL au capital de 2 000 000 Ariary.` },
      { titre: "Siège social", texte: site.adresse as string },
      {
        titre: "Immatriculation",
        texte: "RCS : à compléter. NIF : à compléter. STAT : à compléter.",
      },
      { titre: "Responsable de la publication", texte: "À compléter." },
      { titre: "Hébergeur", texte: "Vercel Inc." },
      {
        titre: "Données personnelles",
        texte:
          "Les informations envoyées par les formulaires de contact et de devis sont transmises par e-mail à MADATERRA et servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni utilisées à d'autres fins. Pour toute demande de rectification ou de suppression, contactez-nous.",
      },
      {
        titre: "Crédits photo",
        texte:
          "Photographies publiées sur Unsplash : Sitraka Mamy Tantely Andriamialijaona (hautes terres, centre d'Antananarivo), Brent Ninaber (maisons d'Antananarivo), Rafael Peier (route des baobabs), Elle Leontiev (zébus sur la piste des baobabs), Noah Grossenbacher (baobabs au crépuscule), Sandy Ravaloniaina (récolte du riz, Rova, rizière).",
      },
    ],
  },
};

export type Textes = typeof fr;
