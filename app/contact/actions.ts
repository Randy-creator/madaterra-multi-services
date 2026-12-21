"use server";

import { Resend } from "resend";

export type ContactState = string;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, 3000) : "";
}

export async function envoyer(
  _etat: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (formData.get("site_web")) {
    return "Message envoyé.";
  }

  const nom = getField(formData, "nom");
  const email = getField(formData, "email");
  const message = getField(formData, "message");

  if (!nom || !EMAIL_PATTERN.test(email) || !message) {
    return "Veuillez remplir tous les champs avec une adresse e-mail valide.";
  }

  const echec =
    "L'envoi a échoué. Appelez-nous ou réessayez plus tard.";

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    return echec;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Site Madaterra <onboarding@resend.dev>",
    to: contactEmail,
    replyTo: email,
    subject: `Demande de ${nom}`,
    text: `Nom : ${nom}\nE-mail : ${email}\n\n${message}`,
  });

  return error ? echec : "Message envoyé. Nous vous recontacterons.";
}
