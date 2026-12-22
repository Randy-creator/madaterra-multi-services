"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLangue } from "@/components/layout/LangueProvider";
import type { EtatFormulaire } from "@/lib/formulaires/etat";

export function Champ({
  nom,
  libelle,
  requis = false,
  aide,
  erreur,
  large = false,
  children,
}: {
  nom: string;
  libelle: string;
  requis?: boolean;
  aide?: string;
  erreur?: string;
  large?: boolean;
  children: ReactNode;
}) {
  const { communs } = useLangue();
  return (
    <div className={`group ${large ? "sm:col-span-2" : ""}`}>
      <label
        htmlFor={nom}
        className="text-sm font-medium transition-colors duration-300 group-focus-within:text-foret"
      >
        {libelle}{" "}
        {requis ? (
          <span aria-hidden="true" className="text-argile">
            *
          </span>
        ) : (
          <span className="font-normal text-encre/60">{communs.facultatif}</span>
        )}
      </label>
      {children}
      {aide && !erreur ? <p className="mt-1.5 text-sm text-encre/60">{aide}</p> : null}
      <MessageErreur nom={nom} message={erreur} />
    </div>
  );
}

export const aria = (etat: EtatFormulaire, nom: string) =>
  etat.erreurs[nom]
    ? { "aria-invalid": true as const, "aria-describedby": `${nom}-erreur` }
    : {};

/* Champs invisibles : langue de la page, piège anti-robot et heure d'ouverture du formulaire. */
export function ChampsCaches() {
  const { langue, communs } = useLangue();
  const debut = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (debut.current) debut.current.value = String(Date.now());
  }, []);
  return (
    <>
      <input type="hidden" name="langue" value={langue} />
      <input ref={debut} type="hidden" name="debut" defaultValue="" />
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden opacity-0">
        <label>
          {communs.nePasRemplir}
          <input name="site_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}

export function Confirmation({
  titre,
  message,
  reference,
  onNouveau,
}: {
  titre: string;
  message: string;
  reference?: string;
  onNouveau: () => void;
}) {
  const { communs } = useLangue();
  const zone = useRef<HTMLDivElement>(null);
  useEffect(() => {
    zone.current?.focus();
  }, []);
  return (
    <div
      ref={zone}
      tabIndex={-1}
      role="status"
      className="animate-monter mt-6 flex flex-col items-start rounded-[1.25rem] bg-creme p-8 outline-none"
    >
      <span className="pastille bg-foret! text-white!">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="trace-coche"
          />
        </svg>
      </span>
      <h3 className="mt-6 text-2xl">{titre}</h3>
      <p className="mt-2 text-encre/80">{message}</p>
      {reference ? (
        <p className="mt-5 rounded-xl border border-sauge-pale bg-ivoire px-4 py-3 text-sm">
          {communs.votreReference}
          {communs.deuxPoints}
          <strong className="font-titre text-base text-foret">{reference}</strong>
          <br />
          <span className="text-encre/65">{communs.rappelReference}</span>
        </p>
      ) : null}
      <button type="button" onClick={onNouveau} className="bouton bouton-secondaire mt-8">
        {communs.autreDemande}
      </button>
    </div>
  );
}

export function MessageErreur({ nom, message }: { nom: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${nom}-erreur`} className="mt-1.5 text-sm font-medium text-argile">
      {message}
    </p>
  );
}

/* Bouton d'envoi et message d'état, annoncé aux lecteurs d'écran. */
export function PiedFormulaire({
  etat,
  enCours,
  libelle,
}: {
  etat: EtatFormulaire;
  enCours: boolean;
  libelle: string;
}) {
  const { communs } = useLangue();
  return (
    <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
      <button type="submit" disabled={enCours} className="bouton bouton-primaire">
        {enCours ? (
          <>
            <span
              aria-hidden="true"
              className="tourne h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
            />
            {communs.envoiEnCours}
          </>
        ) : (
          libelle
        )}
      </button>
      <p
        aria-live="polite"
        className={`min-h-6 text-sm ${etat.statut === "erreur" ? "font-medium text-argile" : "text-encre/85"}`}
      >
        {etat.message}
      </p>
    </div>
  );
}
