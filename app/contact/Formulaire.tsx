"use client";

import { useActionState } from "react";
import { envoyer, type ContactState } from "./actions";

const champStyle =
  "mt-2 w-full rounded-xl border border-sauge bg-ivoire px-4 py-3 text-encre placeholder:text-encre/45";

const etatInitial: ContactState = "";

export default function Formulaire() {
  const [etat, action, enCours] = useActionState(envoyer, etatInitial);

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block">
        <span className="font-medium">Nom</span>
        <input
          name="nom"
          type="text"
          required
          autoComplete="name"
          className={champStyle}
          placeholder="Votre nom"
        />
      </label>

      <label className="block">
        <span className="font-medium">E-mail</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={champStyle}
          placeholder="vous@exemple.com"
        />
      </label>

      <label className="block">
        <span className="font-medium">Message</span>
        <textarea
          name="message"
          rows={6}
          required
          className={champStyle}
          placeholder="Décrivez votre besoin"
        />
      </label>

      <input
        name="site_web"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <button
        type="submit"
        disabled={enCours}
        className="inline-flex rounded-xl bg-argile px-6 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {enCours ? "Envoi..." : "Envoyer"}
      </button>

      <p aria-live="polite" className="min-h-6 text-sm text-encre/85">
        {etat}
      </p>
    </form>
  );
}
