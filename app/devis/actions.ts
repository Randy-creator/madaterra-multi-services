"use server";

import { services } from "@/lib/contenu/services";
import { configEmail, envoyerCourriel } from "@/lib/email";
import {
  EMAIL_VALIDE,
  MESSAGE_ECHEC,
  MESSAGE_TROP,
  echec,
  estUnRobot,
  lireChamp,
  reussite,
  referenceDevis,
  tropDEnvois,
  type EtatFormulaire,
} from "@/lib/formulaires/validation";

const PROFILS = ["Particulier", "Professionnel"];
const DELAIS = ["Dès que possible", "Dans le mois", "Dans les 3 mois", "Pas de date précise"];
const CONTACTS = ["E-mail", "Téléphone", "WhatsApp"];

export async function demanderDevis(
  _etat: EtatFormulaire,
  formData: FormData,
): Promise<EtatFormulaire> {
  const valeurs = {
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

  if (estUnRobot(formData)) {
    return reussite("Demande envoyée.");
  }

  const servicesValides = [...services.map((s) => s.titre), "Plusieurs services", "Autre demande"];
  const erreurs: Record<string, string> = {};
  if (!PROFILS.includes(valeurs.profil)) erreurs.profil = "Indiquez si vous êtes particulier ou professionnel.";
  if (!valeurs.nom) erreurs.nom = "Indiquez votre nom.";
  if (!EMAIL_VALIDE.test(valeurs.email)) erreurs.email = "Indiquez une adresse e-mail valide.";
  if (!servicesValides.includes(valeurs.service)) erreurs.service = "Choisissez le service concerné.";
  if (valeurs.delai && !DELAIS.includes(valeurs.delai)) erreurs.delai = "Choisissez un délai dans la liste.";
  if (!CONTACTS.includes(valeurs.contact)) erreurs.contact = "Choisissez comment vous recontacter.";
  if ((valeurs.contact === "Téléphone" || valeurs.contact === "WhatsApp") && !valeurs.telephone) {
    erreurs.telephone = "Indiquez un numéro pour être rappelé.";
  }
  if (valeurs.description.length < 20) {
    erreurs.description = "Décrivez votre besoin en quelques phrases (20 caractères minimum).";
  }
  if (valeurs.accord !== "oui") erreurs.accord = "Votre accord est nécessaire pour traiter la demande.";

  if (Object.keys(erreurs).length) {
    return echec("Vérifiez les champs indiqués.", valeurs, erreurs);
  }

  if (await tropDEnvois()) {
    return echec(MESSAGE_TROP, valeurs);
  }

  const reference = referenceDevis();
  const config = configEmail();
  const lignes: [string, string][] = [
    ["Référence", reference],
    ["Profil", valeurs.profil],
    ["Nom", valeurs.nom],
    ["Société", valeurs.societe || "—"],
    ["E-mail", valeurs.email],
    ["Téléphone", valeurs.telephone || "Non renseigné"],
    ["Service", valeurs.service],
    ["Lieu concerné", valeurs.lieu || "Non précisé"],
    ["Délai souhaité", valeurs.delai || "Non précisé"],
    ["Budget indicatif", valeurs.budget || "Non précisé"],
    ["Recontacter par", valeurs.contact],
  ];

  const envoye = await envoyerCourriel({
    to: config.destinataires.devis,
    replyTo: valeurs.email,
    subject: `[Devis ${reference}] ${valeurs.service} : ${valeurs.nom}`,
    titre: "Nouvelle demande de devis",
    intro: "Répondez directement à cet e-mail pour écrire au demandeur.",
    lignes,
    message: valeurs.description,
  });

  if (!envoye) {
    return echec(MESSAGE_ECHEC, valeurs);
  }

  // Accusé de réception au client (seulement si un domaine d'envoi est configuré).
  if (config.accuseReception) {
    await envoyerCourriel({
      to: valeurs.email,
      subject: `Votre demande de devis ${reference} | MADATERRA`,
      titre: "Nous avons bien reçu votre demande",
      intro: `Bonjour ${valeurs.nom}, merci pour votre demande. Notre équipe l'étudie et revient vers vous pour préciser votre besoin et les prochaines étapes. Voici le récapitulatif :`,
      lignes: lignes.filter(([cle]) => cle !== "Profil"),
      message: valeurs.description,
    });
  }

  return reussite("Merci, votre demande de devis est bien partie. Nous revenons vers vous rapidement.", reference);
}
