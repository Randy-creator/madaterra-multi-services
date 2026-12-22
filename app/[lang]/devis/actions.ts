"use server";

import { textes } from "@/lib/contenu/textes";
import { configEmail, envoyerCourriel } from "@/lib/email";
import {
  EMAIL_VALIDE,
  echec,
  estUnRobot,
  libelle,
  libelleService,
  lireChamp,
  lireLangue,
  reussite,
  referenceDevis,
  tropDEnvois,
  type EtatFormulaire,
} from "@/lib/formulaires/validation";
import { nomsLangues, type Langue } from "@/lib/i18n/langues";

function lireValeurs(formData: FormData) {
  return {
    profil: lireChamp(formData, "profil", 20),
    nom: lireChamp(formData, "nom", 120),
    societe: lireChamp(formData, "societe", 160),
    email: lireChamp(formData, "email", 200),
    telephone: lireChamp(formData, "telephone", 40),
    service: lireChamp(formData, "service", 80),
    lieu: lireChamp(formData, "lieu", 160),
    delai: lireChamp(formData, "delai", 40),
    budget: lireChamp(formData, "budget", 120),
    contact: lireChamp(formData, "contact", 20),
    description: lireChamp(formData, "description", 6000),
    accord: lireChamp(formData, "accord", 5),
  };
}

/* Récapitulatif de la demande, dans la langue voulue. */
function recapitulatif(
  langue: Langue,
  reference: string,
  valeurs: ReturnType<typeof lireValeurs>,
): [string, string][] {
  const { courriel: t, formulaireDevis: f } = textes[langue];
  return [
    [t.reference, reference],
    [t.nom, valeurs.nom],
    [t.societe, valeurs.societe || "—"],
    [t.email, valeurs.email],
    [t.telephone, valeurs.telephone || t.nonRenseigne],
    [t.service, libelleService(langue, valeurs.service)],
    [t.lieu, valeurs.lieu || t.nonPrecise],
    [t.delai, libelle(f.delais, valeurs.delai) || t.nonPrecise],
    [t.budget, valeurs.budget || t.nonPrecise],
    [t.recontacter, libelle(f.moyens, valeurs.contact)],
  ];
}

export async function demanderDevis(
  _etat: EtatFormulaire,
  formData: FormData,
): Promise<EtatFormulaire> {
  const langue = lireLangue(formData);
  const { retours: t, courriel, formulaireDevis: f } = textes[langue];
  const valeurs = lireValeurs(formData);

  if (estUnRobot(formData)) {
    return reussite(t.devisEnvoye);
  }

  const erreurs: Record<string, string> = {};
  if (!libelle(f.profils, valeurs.profil)) erreurs.profil = t.profil;
  if (!valeurs.nom) erreurs.nom = t.nom;
  if (!EMAIL_VALIDE.test(valeurs.email)) erreurs.email = t.email;
  if (!libelleService(langue, valeurs.service)) erreurs.service = t.service;
  if (valeurs.delai && !libelle(f.delais, valeurs.delai)) erreurs.delai = t.delai;
  if (!libelle(f.moyens, valeurs.contact)) erreurs.contact = t.contact;
  if ((valeurs.contact === "telephone" || valeurs.contact === "whatsapp") && !valeurs.telephone) {
    erreurs.telephone = t.telephone;
  }
  if (valeurs.description.length < 20) erreurs.description = t.description;
  if (valeurs.accord !== "oui") erreurs.accord = t.accord;

  if (Object.keys(erreurs).length) {
    return echec(t.verifier, valeurs, erreurs);
  }

  if (await tropDEnvois()) {
    return echec(t.tropDEnvois, valeurs);
  }

  const reference = referenceDevis();
  const config = configEmail();

  // L'e-mail reçu par l'équipe est toujours en français.
  const envoye = await envoyerCourriel({
    to: config.destinataires.devis,
    replyTo: valeurs.email,
    subject: `[Devis ${reference}] ${libelleService("fr", valeurs.service)} : ${valeurs.nom}`,
    titre: "Nouvelle demande de devis",
    intro: "Répondez directement à cet e-mail pour écrire au demandeur.",
    lignes: [
      ...recapitulatif("fr", reference, valeurs),
      ["Profil", libelle(textes.fr.formulaireDevis.profils, valeurs.profil)],
      ["Langue du site", nomsLangues[langue]],
    ],
    message: valeurs.description,
  });

  if (!envoye) {
    return echec(t.echec, valeurs);
  }

  // Accusé de réception au client (seulement si un domaine d'envoi est configuré).
  if (config.accuseReception) {
    await envoyerCourriel({
      langue,
      to: valeurs.email,
      subject: courriel.objet(reference),
      titre: courriel.titre,
      intro: courriel.intro(valeurs.nom),
      lignes: recapitulatif(langue, reference, valeurs),
      message: valeurs.description,
    });
  }

  return reussite(t.devisEnvoye, reference);
}
