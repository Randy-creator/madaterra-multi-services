"use client";

import { useActionState } from "react";
import { envoyer, type ContactState } from "./actions";

const etatInitial: ContactState = "";

export default function Formulaire() {
  const [etat, action, enCours] = useActionState(envoyer, etatInitial);

  return (
    <form action={action} className="mt-6 grid gap-4 sm:grid-cols-2">
      <label className="group block">
        <span className="text-sm font-medium transition-colors duration-300 group-focus-within:text-foret">
          Nom
        </span>
        <input
          name="nom"
          type="text"
          required
          autoComplete="name"
          className="champ"
          placeholder="Votre nom"
        />
      </label>

      <label className="group block">
        <span className="text-sm font-medium transition-colors duration-300 group-focus-within:text-foret">
          E-mail
        </span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="champ"
          placeholder="vous@exemple.com"
        />
      </label>

      <label className="group block sm:col-span-2">
        <span className="text-sm font-medium transition-colors duration-300 group-focus-within:text-foret">
          Message
        </span>
        <textarea
          name="message"
          rows={6}
          required
          className="champ"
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

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={enCours}
          className="bouton bouton-primaire group"
        >
          {enCours ? "Envoi..." : "Envoyer"}
          <span
            className="h-2 w-2 rounded-full bg-white transition-transform duration-500 group-hover:scale-150"
            aria-hidden="true"
          />
        </button>
        <p aria-live="polite" className="animate-monter min-h-6 text-sm text-encre/85">
          {etat}
        </p>
      </div>
    </form>
  );
}
