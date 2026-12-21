"use client";

import { useActionState } from "react";
import { envoyer, type ContactState } from "./actions";

const champStyle =
  "mt-2 w-full rounded-xl border border-sauge bg-ivoire px-4 py-3 text-encre placeholder:text-encre/45 transition-all duration-300 hover:border-foret focus:border-foret focus:bg-white focus:outline-none";

const etatInitial: ContactState = "";

export default function Formulaire() {
  const [etat, action, enCours] = useActionState(envoyer, etatInitial);

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="group block">
        <span className="font-medium transition-colors duration-300 group-focus-within:text-foret">
          Nom
        </span>
        <input
          name="nom"
          type="text"
          required
          autoComplete="name"
          className={champStyle}
          placeholder="Votre nom"
        />
      </label>

      <label className="group block">
        <span className="font-medium transition-colors duration-300 group-focus-within:text-foret">
          E-mail
        </span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={champStyle}
          placeholder="vous@exemple.com"
        />
      </label>

      <label className="group block">
        <span className="font-medium transition-colors duration-300 group-focus-within:text-foret">
          Message
        </span>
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
        className="group inline-flex items-center gap-2 rounded-xl bg-argile px-7 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {enCours ? "Envoi..." : "Envoyer"}
        <span className="h-2 w-2 rounded-full bg-white transition-transform duration-500 group-hover:scale-150" aria-hidden="true" />
      </button>

      <p
        aria-live="polite"
        className="animate-apparaitre min-h-6 text-sm text-encre/85"
      >
        {etat}
      </p>
    </form>
  );
}
