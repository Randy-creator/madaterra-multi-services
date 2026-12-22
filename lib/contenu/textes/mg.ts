import type { Textes } from "@/lib/contenu/textes/fr";
import { site } from "@/lib/contenu/site";

/* Textes malgaches. Même structure que fr.ts ; *mots en couleur* dans les titres. */
export const mg: Textes = {
  site: {
    description:
      "Trano sy tany, taratasy ara-panjakana, fitaterana ary vokatra eto an-toerana eto Madagasikara.",
  },

  communs: {
    deuxPoints: ": ",
    facultatif: "(tsy voatery)",
    nePasRemplir: "Aza fenoina",
    votreReference: "Ny laharan'ny fangatahanao",
    rappelReference: "Lazao io laharana io rehefa mifandray aminay ianao.",
    autreDemande: "Handefa fangatahana hafa",
    envoiEnCours: "Eo am-pandefasana…",
  },

  navigation: {
    accueil: "Fandraisana",
    services: "Tolotra",
    aPropos: "Mombamomba anay",
    contact: "Fifandraisana",
  },

  coordonnees: {
    adresse: "Adiresy",
    telephone: "Telefaonina",
    email: "Mailaka",
    reponse: "Valiny",
    delaiReponse: "Hamaly anao izahay rehefa voarainay ny hafatrao.",
  },

  actions: {
    demanderDevis: "Hangataka tombam-bidy",
    nousEcrire: "Hanoratra aminay",
    decrireBesoin: "Hilaza ny ilaiko",
    tousLesServices: "Ny tolotra rehetra",
    decouvrirService: "Hijery ity tolotra ity",
  },

  entete: {
    allerAuContenu: "Hankany amin'ny votoaty",
    navigationPrincipale: "Fitetezana fototra",
    navigationMobile: "Fitetezana amin'ny finday",
    devisCourt: "Tombam-bidy",
    ouvrirMenu: "Hanokatra ny menio",
    fermerMenu: "Hanidy ny menio",
    langue: "Fiteny",
    filAriane: "Lalana nodiavina",
  },

  pied: {
    surtitre: "Andao hifanakalo hevitra",
    titre: "Andao hiresaka ny tetikasanao",
    texte:
      "Lazao anay izay ilainao. Hiverina aminao izahay miaraka amin'ny soso-kevitra mazava sy ny dingana manaraka.",
    nosServices: "Ny tolotray",
    navigation: "Fitetezana",
    services: "Tolotra",
    nousJoindre: "Hifandray aminay",
    mentions: "Fampahalalana ara-dalàna sy tompon'ny sary",
  },

  introuvable: {
    surtitre: "Hadisoana 404",
    titre: "Tsy hita ny pejy",
    texte: "Tsy misy na efa nafindra ny pejy tadiavinao.",
    retour: "Hiverina any am-piandohana",
    services: "Hijery ny tolotray",
  },

  images: {
    "baobabs-crepuscule": "Lalan'ny baobab rehefa maty masoandro, Madagasikara",
    "hautes-terres": "Tanàna sy trano biriky any amin'ny faritra afovoan-tany",
    "recolte-riz": "Fijinjana vary eny an-tanimbary akaikin'Antananarivo",
    riz: "Salohim-bary masaka eny an-tanimbary",
    "route-baobabs": "Fiara eny amin'ny lalana voahodidina baobab",
    "tana-centre": "Afovoan-tanànan'Antananarivo sy ny tilikambony",
    "tana-maisons": "Trano miloko eny an-kavoana eto Antananarivo",
    "tana-rova": "Ny Rova manatazana ny tanànan'Antananarivo",
    "zebus-baobabs": "Omby sy mponina eny amin'ny lalana voahodidina baobab",
  },

  legendes: {
    pisteBaobabs: "Eny amin'ny lalan'ny baobab.",
    recolteRiz: "Fijinjana vary, faritra Antananarivo.",
  },

  services: {
    immobilier: {
      titre: "Trano sy tany",
      resume: "Fividianana, fivarotana, fanofana ary fitantanana trano sy tany.",
      description:
        "Na mitady trano honenana ianao, na te hivarotra tany, na te hametraka ny fitantanana ny fanananao amin'olona azo itokisana, dia miaraka aminao izahay manomboka amin'ny fikarohana ka hatramin'ny fanolorana ny lakile, miaraka amin'ny fahalalana ny tsena eto an-toerana.",
      publics: ["Olon-tsotra", "Tompon-trano sy tany", "Orinasa"],
      preparer: [
        "Ny karazana trano na tany tadiavina na atolotra",
        "Ny toerana tiana",
        "Ny fandaharam-potoananao",
      ],
      situations: [
        "Mitady trano na efitrano hofaina ianao",
        "Te hivarotra tany na trano ianao",
        "Mipetraka lavitra ianao ary mila olona hitantana ny fanananao",
      ],
      prestations: [
        "Fividianana sy fivarotana trano sy tany",
        "Fampanofana sy fampanofana indray",
        "Fitantanana trano ahofa ho an'ny tompony",
        "Fikarohana trano, mpanofa ary mpividy",
        "Torohevitra sy fanampiana momba ny trano sy tany",
      ],
    },
    "assistance-administrative": {
      titre: "Fanampiana amin'ny taratasy",
      resume: "Ny antontan-taratasinao, omanina sy arahina maso.",
      description:
        "Mandany fotoana sy mitaky fitandremana ny fikarakarana taratasy. Izahay no manomana ny antontan-taratasinao, manamarina ny taratasy ilaina ary manaraka izany any amin'ny biraom-panjakana mba hahafahanao mandroso am-pilaminana.",
      publics: ["Olon-tsotra", "Orinasa", "Fikambanana sy sampan-draharaha"],
      preparer: [
        "Ny taratasy tianao hokarakaraina",
        "Ny antontan-taratasy efa eo am-pelatananao",
        "Ny fe-potoana tsy maintsy hajaina, raha misy",
      ],
      situations: [
        "Mila manangona antontan-taratasy feno ianao nefa tsy fantatrao hoe aiza no hanombohana",
        "Mila fanaraha-maso tsy tapaka amin'ny taratasiny ny orinasanao",
        "Tsy afaka mandeha any amin'ny biraom-panjakana ianao",
      ],
      prestations: [
        "Fanomanana sy fanangonana antontan-taratasy",
        "Fikarakarana sy fanaraha-maso ny antontan-taratasy",
        "Fanampiana any amin'ny biraom-panjakana sy ny sampan-draharaha",
        "Ho an'ny olon-tsotra, orinasa ary fikambanana",
      ],
      note: "Tsy tafiditra ao ny asa voafehin'ny lalàna izay mitaky fahazoan-dalana manokana.",
    },
    "transport-logistique": {
      titre: "Fitaterana sy lojistika",
      resume: "Entana sy olona, eny an-dalana.",
      description:
        "Handefa entana, handamina dia na hanofa fiara: izahay no mandamina ny lalana, mandrindra ny dingana ary mampahafantatra anao hatrany mandra-pahatonga any amin'ny toerana haleha.",
      publics: ["Olon-tsotra", "Orinasa", "Mpivarotra"],
      preparer: [
        "Ny toerana iaingana sy ny toerana haleha",
        "Ny karazana sy ny habetsahan'ny entana",
        "Ny daty tiana",
      ],
      situations: [
        "Mila mandefa entana any amin'ny tanàna hafa ianao",
        "Mikarakara ny dian'ny vondron'olona ianao",
        "Mila fiara mandritra ny fotoana voafaritra ianao",
      ],
      prestations: [
        "Fitaterana entana an-dalambe",
        "Fitaterana olona",
        "Fanelanelanana amin'ny fitaterana",
        "Fampanofana fiara",
      ],
    },
    "produits-locaux": {
      titre: "Vokatra eto an-toerana",
      resume: "Manomboka amin'ny fanangonana ka hatramin'ny fanaterana any amin'ny matihanina.",
      description:
        "Miara-miasa amin'ny mpamokatra sy ny mpanao asa tanana izahay mba hanangona, hitahiry ary hizara ny vokatra eto an-toerana amin'ny matihanina, sady manome lanja ny fifandraisana mivantana amin'ny mpamokatra.",
      publics: ["Orinasa", "Trano fisakafoanana", "Tsena lehibe"],
      preparer: [
        "Ny vokatra tadiavina",
        "Ny habetsahany sy ny fahateteny",
        "Ny toerana hanaterana azy",
      ],
      situations: [
        "Mitady vokatra eto an-toerana tsy tapaka ny trano fisakafoananao",
        "Te hivarotra vokatra avy eto ny fivarotanao",
        "Mpamokatra ianao ary mitady tsena ho an'ny vokatrao",
      ],
      prestations: [
        "Fanangonana sy fividianana vokatra avy amin'ny fambolena sy asa tanana",
        "Fitahirizana sy fizarana",
        "Fampifandraisana amin'ny tsena",
        "Famatsiana orinasa, trano fisakafoanana ary tsena lehibe",
      ],
    },
  },

  explorateur: {
    titre: "Ny tolotray",
    voirTout: "Hijery ny antsipirian'ny tolotra rehetra",
    parExemple: "Ohatra",
  },

  carteService: { decouvrir: "Hijery" },

  methode: {
    ecoute: {
      titre: "Fihainoana",
      texte:
        "Resaka voalohany mba hahafantarana ny ilainao, ny zava-misy aminao, ny fetra misy ary ny fandaharam-potoananao.",
    },
    proposition: {
      titre: "Tolo-kevitra",
      texte:
        "Hazavainay aminao ny dingana, ny fe-potoana ary ny fampahalalana ilaina, alohan'ny hanekena na inona na inona.",
    },
    suivi: {
      titre: "Fanaraha-maso",
      texte:
        "Izahay no manatanteraka ny asa ary mampahafantatra anao isaky ny dingana, mandra-pahavitany.",
    },
  },

  carteContact: {
    titre: "Manana fanontaniana hafa?",
    texte:
      "Manorata aminay, na dia mbola tsy mazava aza ny ilainao. Hanampy anao hamaritra izany izahay.",
  },

  faq: [
    {
      question: "Inona no tokony hosoratako ao amin'ny hafatro?",
      reponse:
        "Lazao tsotra izao ny ilainao, ny toerana voakasik'izany ary ny fandaharam-potoananao. Raha efa manana taratasy na fampahalalana mahasoa ianao dia lazao: holazainay aminao izay mbola tsy ampy.",
    },
    {
      question: "Azoko atao ve ny mangataka tolotra maromaro indray mandeha?",
      reponse:
        "Eny. Olona iray ihany no afaka mandrindra, ohatra, ny fikarohana trano sy ny taratasy rehetra miaraka aminy.",
    },
    {
      question: "Miara-miasa amin'ny olon-tsotra sy ny matihanina ve ianareo?",
      reponse:
        "Eny. Arakaraka ny tolotra, dia manampy olon-tsotra, tompon-trano sy tany, orinasa, fikambanana, trano fisakafoanana ary tsena lehibe izahay.",
    },
    {
      question: "Miasa ivelan'Antananarivo ve ianareo?",
      reponse:
        "Ao Ambohimangakely ny foibenay, saingy miasa eto Madagasikara sy any ivelany izahay. Lazao anay ny tetikasanao dia hambaranay aminao izay azonay atao.",
    },
    {
      question: "Inona no manaraka rehefa avy nandefa hafatra aho?",
      reponse:
        "Hiverina aminao izahay hanazava ny fangatahanao, avy eo hohazavainay aminao ny dingana sy ny fampahalalana ilaina alohan'ny hanombohana.",
    },
  ],

  accueil: {
    hero: {
      titre: "Ny trano sy taninao, ny taratasinao ary ny vokatrao, *karakaraina tsara*",
      texte:
        "Trano sy tany, fanampiana amin'ny taratasy, fitaterana ary vokatra eto an-toerana: ekipa malagasy miaraka aminao, manomboka amin'ny fanontaniana voalohany ka hatramin'ny dingana farany.",
      decouvrir: "Hijery ny tolotray",
      defiler: "Hidina",
    },
    reperes: {
      metiers: "sehatr'asa mifameno",
      interlocuteur: "olona iray hifandraisana ho an'ny tetikasanao manontolo",
      etapes: "dingana mazava: fihainoana, tolo-kevitra, fanaraha-maso",
    },
    services: {
      surtitre: "Ny tolotray",
      titre: "Sehatr'asa efatra, *ekipa iray*",
      texte:
        "Orinasa malagasy mampivondrona sehatr'asa efatra mba hanamorana ny tetikasanao: mitady trano na tany, mikarakara taratasy, mitatitra, mividy vokatra avy eto. Misafidiana tolotra iray raha te hahalala bebe kokoa.",
    },
    pourquoi: {
      surtitre: "Nahoana izahay",
      titre: "Fomba fiasa *tsotra sy mahaolona*",
      texte:
        "Tsy misy fangatahana mitovy. Maka fotoana hahatakarana ny zava-misy aminao izahay vao miasa.",
    },
    atouts: {
      interlocuteur: {
        titre: "Olona iray hifandraisana",
        texte:
          "Na maro aza ny ilainao, ekipa iray ihany no mahafantatra ny raharahanao hatrany am-boalohany ka hatramin'ny farany.",
      },
      equipe: {
        titre: "Ekipa eto an-toerana",
        texte: "Ao Ambohimangakely no misy anay, akaikin'ny zava-misy, ny olona ary ny fomba fanao.",
      },
      demarches: {
        titre: "Dingana mazava",
        texte: "Hazavaina amin'ny teny tsotra ny dingana tsirairay, tsy misy zavatra manampoka.",
      },
      suivi: {
        titre: "Fanaraha-maso tsy tapaka",
        texte: "Fantatrao hatrany hoe aiza ho aiza ny fangatahanao, hatramin'ny voalohany ka hatramin'ny farany.",
      },
    },
    methode: {
      surtitre: "Ny fomba fiasanay",
      titre: "Avy amin'ny ilaina mankany amin'ny vahaolana, *amin'ny dingana telo*",
      texte:
        "Fomba fiasa mitovy ho an'ny tolotra rehetra, mba hahafantaranao hatrany hoe aiza ho aiza ny fangatahanao.",
      appel: "Hafatra tsotra iray no manomboka ny dingana voalohany.",
    },
    pourQui: {
      surtitre: "Ho an'iza",
      titre: "Olon-tsotra *sy* matihanina",
      texte:
        "Samy hafa ny olona iarahanay miasa arakaraka ny tolotra. Ny fomba fiasanay kosa tsy miova: mihaino, manazava, manaraka.",
    },
    publics: {
      particuliers: {
        titre: "Olon-tsotra",
        texte: "Trano honenana, antontan-taratasy, dia hatao.",
      },
      proprietaires: {
        titre: "Tompon-trano sy tany",
        texte: "Hivarotra, hampanofa na hampitantana ny fananana.",
      },
      entreprises: {
        titre: "Orinasa",
        texte: "Taratasy, fitaterana entana, famatsiana.",
      },
      organismes: {
        titre: "Fikambanana sy sampan-draharaha",
        texte: "Fanomanana sy fanaraha-maso antontan-taratasy.",
      },
      restaurants: {
        titre: "Trano fisakafoanana",
        texte: "Vokatra eto an-toerana aterina tsy tapaka.",
      },
      supermarches: { titre: "Tsena lehibe", texte: "Vokatra avy eto ho an'ny talantalanareo." },
    },
    terrain: {
      surtitre: "Eny ifotony",
      titre: "Vokatra eto an-toerana, *avy amin'ny mpamokatra ho an'ny matihanina*",
    },
    questions: {
      surtitre: "Fanontaniana matetika",
      titre: "Manana *fanontaniana ve ianao?*",
      texte: "Ny valin'ny fanontaniana apetraka aminay matetika.",
      toutes: "Ny fanontaniana rehetra",
    },
  },

  pageServices: {
    description:
      "Fantaro ny tolotry ny MADATERRA: trano sy tany, fanampiana amin'ny taratasy, fitaterana ary vokatra eto an-toerana.",
    surtitre: "Ny tolotray",
    titre: "Sehatr'asa efatra, fikarakarana mitovy",
    texte:
      "Sehatra efatra hanampiana anao, mba hamaliana ny ilain'ny olon-tsotra sy ny matihanina eto Madagasikara.",
    numero: "Tolotra",
    parExemple: "Ohatra",
    enSavoirPlus: "Hahalala bebe kokoa momba ity tolotra ity",
    methode: {
      surtitre: "Ny fomba fiasanay",
      titre: "Avy amin'ny ilaina mankany amin'ny vahaolana",
      texte:
        "Faritanay ny fangatahana, hazavainay ny dingana ary arahinay ny asa mandra-pahavitany.",
    },
  },

  pageService: {
    prestations: { surtitre: "Asa atolotra", titre: "Izay karakarainay" },
    pour: "Ho an'ny",
    situations: "Mahatsiaro ho voakasika ve ianao?",
    preparer: "Mba hanomanana tsara ny fangatahanao",
    methode: { surtitre: "Ny fizotrany", titre: "Fanampiana amin'ny dingana telo" },
    autres: { surtitre: "Ny tolotray hafa", titre: "Sehatr'asa mifameno" },
  },

  aPropos: {
    description:
      "Fantaro ny MADATERRA, orinasa ao Ambohimangakely, Antananarivo, mampivondrona ny trano sy tany, ny fanampiana amin'ny taratasy, ny fitaterana ary ny vokatra eto an-toerana.",
    hero: {
      surtitre: "Mombamomba anay",
      titre: "Orinasa eto an-toerana, *fahaiza-manao maro*",
      texte:
        "Ny MADATERRA IMMO SERVICE & TRANSPORT dia mampivondrona sehatr'asa efatra ho an'ny olon-tsotra sy ny matihanina, avy ao Ambohimangakely, Antananarivo.",
    },
    manifeste: {
      surtitre: "Iza moa izahay",
      titre:
        "Manamora ny tetikasa mifandray *amin'ny tany malagasy* izahay: honenana, handraharahana, handehanana ary hizarana ny vokany.",
      texte:
        "Orinasa SARL ao Ambohimangakely izahay, mampivondrona sehatr'asa efatra mifameno mba ho olona iray ihany no hifandraisan'ny mpanjifanay, na olon-tsotra na matihanina.",
    },
    engagements: {
      mission: {
        titre: "Ny asa iandraiketanay",
        texte:
          "Manampy ny mpanjifa tsirairay amin'ny alalan'ny ekipa iray ho an'ny filàna samihafa: mitady trano na tany, mikarakara taratasy, mitatitra, mamatsy.",
      },
      vision: {
        titre: "Ny vinanay",
        texte:
          "Ho mpiara-miasa azo itokisana, eto Madagasikara sy any ivelany, izay manamora ny fikarakarana rehetra sy manome lanja ny vokatry ny Nosy.",
      },
    },
    nom: {
      surtitre: "Ny anaranay",
      titre: "Nahoana no *« Madaterra »*?",
      texte: "Anarana milaza ny fiavianay sy ny asa ataonay.",
    },
    sensDuNom: {
      mada: {
        titre: "Mada",
        texte:
          "Avy amin'ny hoe Madagasikara, ny Nosy iainanay, iasanay ary ananganay fifandraisana.",
      },
      terra: {
        titre: "Terra",
        texte:
          "Midika hoe tany: ny trano aorina eo aminy, ny lalana mamakivaky azy ary ny vokatra avy aminy.",
      },
      ensemble: {
        titre: "Miaraka",
        texte:
          "Fifamatorana: i Madagasikara, ny trano sy taniny, ny fikarakarana taratasy ary ny vokatra ao aminy, ho an'ny tetikasanao.",
      },
    },
    nosValeurs: {
      surtitre: "Ny soatoavinay",
      titre: "Izay mitarika *ny asanay tsirairay*",
    },
    valeurs: {
      proximite: {
        titre: "Fifanakaikezana",
        texte:
          "Ao Ambohimangakely izahay, ka mahafantatra ny toerana, ny olona ary ny zava-misy. Izany no ahafahanay manoro lalana marina anao.",
      },
      clarte: {
        titre: "Fahazavana",
        texte:
          "Hazavainay ny dingana, ny fe-potoana ary ny fampahalalana ilaina. Fantatrao hatrany izay mitranga sy ny antony.",
      },
      fiabilite: {
        titre: "Fahatokisana",
        texte:
          "Tanterahina izay nifanarahana. Olona iray ihany no manaraka ny fangatahanao, hatramin'ny resaka voalohany ka hatramin'ny farany.",
      },
      circuitsCourts: {
        titre: "Mivantana amin'ny mpamokatra",
        texte:
          "Manome lanja ny fanangonana sy ny fizarana vokatra eto an-toerana izahay, akaikin'ny mpamokatra sy ny mpanao asa tanana.",
      },
    },
    terrain: {
      surtitre: "Ny toerana iasanay",
      titre: "Madagasikara, *ny fototray*",
      texte:
        "Avy any afovoan-tany ka hatreny amin'ny lalan'ny Nosy, mandalo ny renivohitra: eto no iainanay sy iasanay.",
    },
    galerie: {
      "hautes-terres": "Afovoan-tany",
      "tana-maisons": "Antananarivo",
      riz: "Ny tanimbary",
      "route-baobabs": "Ny lalan'ny Nosy",
      "tana-centre": "Ny fon'ny renivohitra",
    },
    metiers: {
      surtitre: "Ny asanay",
      titre: "Fahaiza-manao efatra, *hatsaran'asa iray*",
    },
    methode: {
      surtitre: "Ny fomba fanaonay",
      titre: "Fanampiana *amin'ny dingana telo*",
      texte: "Na inona na inona fangatahanao, tsy miova ny fomba fiasa.",
    },
    fiche: { surtitre: "Mombamomba ny orinasa", titre: "Raha fintinina" },
    identite: [
      { titre: "Endrika ara-dalàna", texte: "Orinasa manana andraikitra voafetra (SARL)" },
      { titre: "Foibe", texte: site.adresse },
      { titre: "Faritra iasana", texte: "Madagasikara sy any ivelany" },
      {
        titre: "Sehatr'asa",
        texte: "Trano sy tany · Fanampiana amin'ny taratasy · Fitaterana · Vokatra eto an-toerana",
      },
    ],
    travaillons: {
      titre: "Andao hiara-hiasa",
      texte:
        "Manana tetikasa na fanontaniana? Lazao anay ny ilainao, na dia mbola tsy mazava aza izany.",
    },
  },

  pageContact: {
    description:
      "Mifandraisa amin'ny MADATERRA momba ny trano sy tany, ny fanampiana amin'ny taratasy, ny fitaterana na ny vokatra eto an-toerana.",
    surtitre: "Fifandraisana",
    titre: "Andao hiresaka ny tetikasanao",
    texte: "Lazao ny ilainao. Hamaly anao izahay miaraka amin'ny fampahalalana ilaina handrosoana.",
    coordonnees: "Ahoana no hifandraisana aminay",
    envoyer: "Handefa hafatra",
    consigne: {
      avant:
        "Tsy maintsy fenoina ny saha misy kintana. Raha mila tombam-bidy ianao dia ampiasao ny ",
      lien: "takelaka fangatahana tombam-bidy",
      apres: ".",
    },
    questions: {
      surtitre: "Fanontaniana matetika",
      titre: "Alohan'ny hanoratana aminay",
      texte: "Ny valin'ny fanontaniana apetraka aminay matetika.",
    },
  },

  formulaireContact: {
    nom: "Anarana",
    nomExemple: "Ny anaranao",
    email: "Mailaka",
    emailExemple: "ianao@ohatra.com",
    telephone: "Telefaonina",
    telephoneExemple: "Ny laharanao",
    sujet: "Lohahevitra",
    choisirService: "Misafidiana tolotra",
    autreDemande: "Fangatahana hafa",
    message: "Hafatra",
    messageExemple: "Lazao ny ilainao",
    envoyer: "Alefa ny hafatra",
    confirmation: "Lasa ny hafatra",
  },

  pageDevis: {
    description:
      "Mangataha tombam-bidy amin'ny MADATERRA momba ny trano sy tany, ny fikarakarana taratasy, ny fitaterana na ny famatsiana vokatra eto an-toerana.",
    surtitre: "Tombam-bidy",
    titre: "Hangataka tombam-bidy",
    texte:
      "Ampy ny fampahalalana vitsivitsy hahafahanay mandinika ny tetikasanao. Tsy mamatotra anao ny fangatahana.",
    votreProjet: "Ny tetikasanao",
    consigne: "Tsy maintsy fenoina ny saha misy kintana.",
    apres: "Aorian'ny fangatahanao",
    joindre: "Aleonao mifandray mivantana aminay?",
    suite: {
      etude: {
        titre: "Dinihinay ny fangatahanao",
        texte: "Omena laharana ny fangatahanao ary tonga mivantana any amin'ny ekipanay.",
      },
      contact: {
        titre: "Hifandray aminao izahay",
        texte: "Mba hanazavana ny ilainao, amin'ny fomba nofidinao.",
      },
      proposition: {
        titre: "Handray tolo-kevitra ianao",
        texte:
          "Ny dingana, ny fe-potoana ary ny fampahalalana ilaina, alohan'ny hanekena na inona na inona.",
      },
    },
  },

  formulaireDevis: {
    vousEtes: "Ianao dia",
    profils: { particulier: "Olon-tsotra", professionnel: "Matihanina" },
    nom: "Anarana sy fanampiny",
    nomExemple: "Ny anaranao",
    societe: "Orinasa na fikambanana",
    societeExemple: "Raha matihanina ianao",
    email: "Mailaka",
    emailExemple: "ianao@ohatra.com",
    telephone: "Telefaonina",
    telephoneAide: "Ilaina raha aleonao antsoina.",
    service: "Tolotra ilaina",
    choisirService: "Misafidiana tolotra",
    autresServices: { plusieurs: "Tolotra maromaro", autre: "Fangatahana hafa" },
    lieu: "Toerana voakasika",
    lieuExemple: "Tanàna, fokontany na faritra",
    delai: "Fe-potoana tiana",
    choisirDelai: "Misafidiana fe-potoana",
    delais: {
      "des-que-possible": "Haingana araka izay azo atao",
      "un-mois": "Ao anatin'ny iray volana",
      "trois-mois": "Ao anatin'ny telo volana",
      "sans-date": "Tsy misy daty voafaritra",
    },
    budget: "Tetibola tombanana",
    budgetExemple: "Ohatra: hiarahana mamaritra",
    budgetAide: "Ampy ny elanelam-bidy, raha manana ianao.",
    besoin: "Ny ilainao",
    besoinExemple: "Lazao ny tetikasanao",
    besoinAide: "Izay tianao, ny zava-misy, ary ny taratasy na fampahalalana efa anananao.",
    recontact: "Amin'ny fomba ahoana no tianao hifandraisanay aminao?",
    moyens: { email: "Mailaka", telephone: "Telefaonina", whatsapp: "WhatsApp" },
    accord:
      "Manaiky aho fa ho an'ny fikarakarana ny fangatahako tombam-bidy ihany no hampiasana ireo fampahalalana ireo.",
    envoyer: "Alefa ny fangatahako",
    confirmation: "Lasa ny fangatahana tombam-bidy",
  },

  retours: {
    verifier: "Hamarino ny saha voatondro.",
    echec: "Tsy lasa ny fandefasana. Andramo indray afaka fotoana fohy na mifandraisa mivantana aminay.",
    tropDEnvois:
      "Nandefa fangatahana maromaro tao anatin'ny fotoana fohy ianao. Miandrasa minitra vitsivitsy azafady.",
    messageEnvoye: "Misaotra, lasa ny hafatrao. Hamaly anao haingana izahay.",
    devisEnvoye: "Misaotra, lasa ny fangatahanao tombam-bidy. Hamaly anao haingana izahay.",
    nom: "Soraty ny anaranao.",
    email: "Soraty ny adiresy mailaka marina.",
    message: "Lazao amin'ny teny vitsivitsy ny fangatahanao.",
    profil: "Lazao raha olon-tsotra na matihanina ianao.",
    service: "Safidio ny tolotra ilainao.",
    delai: "Safidio ao anaty lisitra ny fe-potoana.",
    contact: "Safidio ny fomba hifandraisanay aminao.",
    telephone: "Soraty ny laharana hiantsoana anao.",
    description: "Lazao amin'ny fehezanteny vitsivitsy ny ilainao (litera 20 farafahakeliny).",
    accord: "Ilaina ny fanekenao mba hikarakarana ny fangatahana.",
  },

  courriel: {
    objet: (reference) => `Ny fangatahanao tombam-bidy ${reference} | MADATERRA`,
    titre: "Voarainay ny fangatahanao",
    intro: (nom) =>
      `Miarahaba anao ${nom}, misaotra anao tamin'ny fangatahanao. Mandinika izany ny ekipanay ary hiverina aminao hanazava ny ilainao sy ny dingana manaraka. Ity ny famintinana:`,
    reference: "Laharana",
    nom: "Anarana",
    societe: "Orinasa",
    email: "Mailaka",
    telephone: "Telefaonina",
    service: "Tolotra",
    lieu: "Toerana voakasika",
    delai: "Fe-potoana tiana",
    budget: "Tetibola tombanana",
    recontacter: "Fomba hifandraisana",
    nonRenseigne: "Tsy nofenoina",
    nonPrecise: "Tsy voafaritra",
  },

  mentions: {
    surtitre: "Fampahalalana ara-dalàna",
    titre: "Filazana ara-dalàna",
    description: "Filazana ara-dalàna momba ny tranonkala MADATERRA.",
    elements: [
      {
        titre: "Endrika ara-dalàna",
        texte: `${site.nom}, SARL manana renivola 2 000 000 Ariary.`,
      },
      { titre: "Foibe", texte: site.adresse },
      {
        titre: "Fisoratana anarana",
        texte: "RCS: mbola hofenoina. NIF: mbola hofenoina. STAT: mbola hofenoina.",
      },
      { titre: "Tompon'andraikitry ny famoahana", texte: "Mbola hofenoina." },
      { titre: "Mpampiantrano ny tranonkala", texte: "Vercel Inc." },
      {
        titre: "Angon-drakitra manokana",
        texte:
          "Alefa amin'ny mailaka any amin'ny MADATERRA ny fampahalalana nampidirina tao amin'ny takelaka fifandraisana sy tombam-bidy, ary hamaliana ny fangatahanao ihany no ampiasana azy. Tsy amidy na ampiasaina amin'ny zavatra hafa izany. Raha te hanitsy na hamafa azy ireo ianao dia mifandraisa aminay.",
      },
      {
        titre: "Tompon'ny sary",
        texte:
          "Sary navoaka tao amin'ny Unsplash: Sitraka Mamy Tantely Andriamialijaona (afovoan-tany, afovoan-tanànan'Antananarivo), Brent Ninaber (trano eto Antananarivo), Rafael Peier (lalan'ny baobab), Elle Leontiev (omby eny amin'ny lalan'ny baobab), Noah Grossenbacher (baobab rehefa hariva), Sandy Ravaloniaina (fijinjana vary, Rova, tanimbary).",
      },
    ],
  },
};
