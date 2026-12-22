/* Envoi des e-mails du site (contact et devis).
   À n'importer que depuis du code serveur (Server Actions).

   Configuration (variables d'environnement, voir .env.example) :
   - RESEND_API_KEY             clé API Resend
   - EMAIL_DESTINATAIRE         adresse qui reçoit les messages et les devis
   - EMAIL_DESTINATAIRE_DEVIS   (facultatif) adresse dédiée aux devis
   - EMAIL_EXPEDITEUR           (facultatif) ex. "Madaterra <site@votre-domaine.mg>"
   - EMAIL_ACCUSE_RECEPTION     (facultatif) "oui" pour envoyer une confirmation au client
                                (nécessite un domaine vérifié chez Resend)

   Sans configuration, en développement, les e-mails sont affichés dans la console
   au lieu d'être envoyés (mode test). En production, l'envoi échoue proprement. */

import { Resend } from "resend";
import type { Langue } from "@/lib/i18n/langues";

export type Courriel = {
  /** Langue du contenu ("fr" par défaut). */
  langue?: Langue;
  to: string;
  replyTo?: string;
  subject: string;
  titre: string;
  intro?: string;
  lignes: [string, string][];
  message?: string;
};

export type Destination = "contact" | "devis";

const EXPEDITEUR_PAR_DEFAUT = "Site Madaterra <onboarding@resend.dev>";

export function configEmail() {
  const destinataire = process.env.EMAIL_DESTINATAIRE || process.env.CONTACT_EMAIL || "";
  return {
    cle: process.env.RESEND_API_KEY || "",
    destinataires: {
      contact: destinataire,
      devis: process.env.EMAIL_DESTINATAIRE_DEVIS || destinataire,
    } satisfies Record<Destination, string>,
    expediteur: process.env.EMAIL_EXPEDITEUR || EXPEDITEUR_PAR_DEFAUT,
    accuseReception:
      process.env.EMAIL_ACCUSE_RECEPTION === "oui" && Boolean(process.env.EMAIL_EXPEDITEUR),
  };
}

const echapper = (texte: string) =>
  texte
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function versTexte({ titre, intro, lignes, message }: Courriel) {
  return [
    titre,
    intro ?? null,
    "",
    ...lignes.map(([cle, valeur]) => `${cle} : ${valeur}`),
    message ? `\n${message}` : null,
    "",
    "— MADATERRA IMMO SERVICE & TRANSPORT",
  ]
    .filter((ligne) => ligne !== null)
    .join("\n");
}

function versHtml({ langue = "fr", titre, intro, lignes, message }: Courriel) {
  const rangees = lignes
    .map(
      ([cle, valeur]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #D5DDCB;color:#3F5E45;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;width:38%;vertical-align:top">${echapper(cle)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #D5DDCB;color:#23241F;font-size:15px;vertical-align:top">${echapper(valeur)}</td>
        </tr>`,
    )
    .join("");

  return `<!doctype html>
<html lang="${langue}">
  <body style="margin:0;background:#F6F0E2;font-family:Arial,Helvetica,sans-serif;color:#23241F">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F0E2;padding:32px 12px">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FCF8EE;border:1px solid #D5DDCB;border-radius:20px;overflow:hidden">
          <tr><td style="background:#3F5E45;padding:24px 32px;color:#F6F0E2;font-size:20px;font-weight:700">MADATERRA</td></tr>
          <tr><td style="padding:32px">
            <h1 style="margin:0 0 12px;font-size:22px;color:#23241F">${echapper(titre)}</h1>
            ${intro ? `<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#23241F">${echapper(intro)}</p>` : ""}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rangees}</table>
            ${
              message
                ? `<div style="margin-top:24px;padding:20px;background:#F6F0E2;border-radius:14px;font-size:15px;line-height:1.6;white-space:pre-wrap">${echapper(message)}</div>`
                : ""
            }
          </td></tr>
          <tr><td style="padding:18px 32px;border-top:1px solid #D5DDCB;color:#6b6c66;font-size:12px">MADATERRA IMMO SERVICE &amp; TRANSPORT · Antananarivo, Madagascar</td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

/* Renvoie true si l'e-mail est parti (ou affiché en mode test). */
export async function envoyerCourriel(courriel: Courriel): Promise<boolean> {
  const { cle, expediteur } = configEmail();

  if (!cle || !courriel.to) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `\n[email · mode test] Aucun envoi réel (RESEND_API_KEY ou EMAIL_DESTINATAIRE manquant).\nÀ : ${courriel.to || "(non défini)"}\nObjet : ${courriel.subject}\n${versTexte(courriel)}\n`,
      );
      return true;
    }
    console.error("[email] Configuration manquante : RESEND_API_KEY et EMAIL_DESTINATAIRE.");
    return false;
  }

  try {
    const { error } = await new Resend(cle).emails.send({
      from: expediteur,
      to: courriel.to,
      replyTo: courriel.replyTo,
      subject: courriel.subject,
      text: versTexte(courriel),
      html: versHtml(courriel),
    });
    if (error) {
      console.error("[email] Échec de l'envoi :", error.message);
      return false;
    }
    return true;
  } catch (erreur) {
    console.error("[email] Échec de l'envoi :", erreur);
    return false;
  }
}
