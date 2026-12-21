"use server";

import { configEmail, envoyerCourriel } from "@/lib/email";
import {
  EMAIL_VALIDE,
  MESSAGE_ECHEC,
  MESSAGE_TROP,
  echec,
  estUnRobot,
  lireChamp,
  reussite,
  tropDEnvois,
  type EtatFormulaire,
} from "@/lib/formulaires/validation";

export async function envoyer(
  _etat: EtatFormulaire,
  formData: FormData,
): Promise<EtatFormulaire> {
  const valeurs = {
    nom: lireChamp(formData, "nom", 120),
    email: lireChamp(formData, "email", 200),
    telephone: lireChamp(formData, "telephone", 40),
    sujet: lireChamp(formData, "sujet", 80),
    message: lireChamp(formData, "message", 5000),
  };

  // Robot : on fait comme si tout s'était bien passé, sans rien envoyer.
  if (estUnRobot(formData)) {
    return reussite("Message envoyé.");
  }

  const erreurs: Record<string, string> = {};
  if (!valeurs.nom) erreurs.nom = "Indiquez votre nom.";
  if (!EMAIL_VALIDE.test(valeurs.email)) erreurs.email = "Indiquez une adresse e-mail valide.";
  if (valeurs.message.length < 10) erreurs.message = "Décrivez votre demande en quelques mots.";

  if (Object.keys(erreurs).length) {
    return echec("Vérifiez les champs indiqués.", valeurs, erreurs);
  }

  if (await tropDEnvois()) {
    return echec(MESSAGE_TROP, valeurs);
  }

  const envoye = await envoyerCourriel({
    to: configEmail().destinataires.contact,
    replyTo: valeurs.email,
    subject: `[Contact] ${valeurs.sujet || "Demande"} : ${valeurs.nom}`,
    titre: "Nouveau message depuis le site",
    intro: "Répondez directement à cet e-mail pour écrire à la personne.",
    lignes: [
      ["Nom", valeurs.nom],
      ["E-mail", valeurs.email],
      ["Téléphone", valeurs.telephone || "Non renseigné"],
      ["Sujet", valeurs.sujet || "Non précisé"],
    ],
    message: valeurs.message,
  });

  if (!envoye) {
    return echec(MESSAGE_ECHEC, valeurs);
  }

  return reussite("Merci, votre message est bien parti. Nous revenons vers vous rapidement.");
}
