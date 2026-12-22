"use server";

import { textes } from "@/lib/contenu/textes";
import { configEmail, envoyerCourriel } from "@/lib/email";
import {
  EMAIL_VALIDE,
  echec,
  estUnRobot,
  libelleService,
  lireChamp,
  lireLangue,
  reussite,
  tropDEnvois,
  type EtatFormulaire,
} from "@/lib/formulaires/validation";
import { nomsLangues } from "@/lib/i18n/langues";

export async function envoyer(
  _etat: EtatFormulaire,
  formData: FormData,
): Promise<EtatFormulaire> {
  const langue = lireLangue(formData);
  const t = textes[langue].retours;
  const valeurs = {
    nom: lireChamp(formData, "nom", 120),
    email: lireChamp(formData, "email", 200),
    telephone: lireChamp(formData, "telephone", 40),
    sujet: lireChamp(formData, "sujet", 80),
    message: lireChamp(formData, "message", 5000),
  };

  // Robot : on fait comme si tout s'était bien passé, sans rien envoyer.
  if (estUnRobot(formData)) {
    return reussite(t.messageEnvoye);
  }

  const erreurs: Record<string, string> = {};
  if (!valeurs.nom) erreurs.nom = t.nom;
  if (!EMAIL_VALIDE.test(valeurs.email)) erreurs.email = t.email;
  if (valeurs.message.length < 10) erreurs.message = t.message;

  if (Object.keys(erreurs).length) {
    return echec(t.verifier, valeurs, erreurs);
  }

  if (await tropDEnvois()) {
    return echec(t.tropDEnvois, valeurs);
  }

  // L'e-mail reçu par l'équipe est toujours en français.
  const sujet = libelleService("fr", valeurs.sujet);
  const envoye = await envoyerCourriel({
    to: configEmail().destinataires.contact,
    replyTo: valeurs.email,
    subject: `[Contact] ${sujet || "Demande"} : ${valeurs.nom}`,
    titre: "Nouveau message depuis le site",
    intro: "Répondez directement à cet e-mail pour écrire à la personne.",
    lignes: [
      ["Nom", valeurs.nom],
      ["E-mail", valeurs.email],
      ["Téléphone", valeurs.telephone || "Non renseigné"],
      ["Sujet", sujet || "Non précisé"],
      ["Langue du site", nomsLangues[langue]],
    ],
    message: valeurs.message,
  });

  if (!envoye) {
    return echec(t.echec, valeurs);
  }

  return reussite(t.messageEnvoye);
}
