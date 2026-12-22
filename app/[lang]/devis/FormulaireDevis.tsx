"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  ChampsCaches,
  Champ,
  Confirmation,
  MessageErreur,
  PiedFormulaire,
  aria,
} from "@/components/formulaires/Champs";
import Choix from "@/components/formulaires/Choix";
import type { Textes } from "@/lib/contenu/textes";
import { etatInitial } from "@/lib/formulaires/etat";
import { demanderDevis } from "./actions";

type FormulaireProps = {
  services: { slug: string; titre: string }[];
  textes: Textes["formulaireDevis"];
};

export default function FormulaireDevis(props: FormulaireProps) {
  const [cle, setCle] = useState(0);
  return <Formulaire key={cle} {...props} onNouveau={() => setCle((n) => n + 1)} />;
}

function Formulaire({
  services,
  textes: t,
  onNouveau,
}: FormulaireProps & { onNouveau: () => void }) {
  const [etat, action, enCours] = useActionState(demanderDevis, etatInitial);
  const v = etat.valeurs;
  const selectService = useRef<HTMLSelectElement>(null);

  // Lien du type /devis#service=immobilier : pré-sélectionne le service.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.hash.slice(1)).get("service");
    const trouve = services.find((service) => service.slug === slug);
    if (trouve && selectService.current && !selectService.current.value) {
      selectService.current.value = trouve.slug;
    }
  }, [services]);

  if (etat.statut === "envoye") {
    return (
      <Confirmation
        titre={t.confirmation}
        message={etat.message}
        reference={etat.reference}
        onNouveau={onNouveau}
      />
    );
  }

  return (
    <form action={action} noValidate className="relative mt-8 grid gap-6 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">
          {t.vousEtes} <span aria-hidden="true" className="text-argile">*</span>
        </legend>
        <Choix nom="profil" options={t.profils} valeur={v.profil} invalide={!!etat.erreurs.profil} />
        <MessageErreur nom="profil" message={etat.erreurs.profil} />
      </fieldset>

      <Champ nom="nom" libelle={t.nom} requis erreur={etat.erreurs.nom}>
        <input id="nom" name="nom" type="text" autoComplete="name" className="champ" placeholder={t.nomExemple} defaultValue={v.nom} {...aria(etat, "nom")} />
      </Champ>

      <Champ nom="societe" libelle={t.societe}>
        <input id="societe" name="societe" type="text" autoComplete="organization" className="champ" placeholder={t.societeExemple} defaultValue={v.societe} />
      </Champ>

      <Champ nom="email" libelle={t.email} requis erreur={etat.erreurs.email}>
        <input id="email" name="email" type="email" autoComplete="email" className="champ" placeholder={t.emailExemple} defaultValue={v.email} {...aria(etat, "email")} />
      </Champ>

      <Champ nom="telephone" libelle={t.telephone} erreur={etat.erreurs.telephone} aide={t.telephoneAide}>
        <input id="telephone" name="telephone" type="tel" autoComplete="tel" className="champ" placeholder="+261 …" defaultValue={v.telephone} {...aria(etat, "telephone")} />
      </Champ>

      <Champ nom="service" libelle={t.service} requis erreur={etat.erreurs.service}>
        {/* La key force React à réappliquer la valeur envoyée après un refus du serveur. */}
        <select key={`service-${v.service ?? ""}`} ref={selectService} id="service" name="service" className="champ" defaultValue={v.service ?? ""} {...aria(etat, "service")}>
          <option value="">{t.choisirService}</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.titre}
            </option>
          ))}
          {Object.entries(t.autresServices).map(([valeur, libelle]) => (
            <option key={valeur} value={valeur}>
              {libelle}
            </option>
          ))}
        </select>
      </Champ>

      <Champ nom="lieu" libelle={t.lieu}>
        <input id="lieu" name="lieu" type="text" className="champ" placeholder={t.lieuExemple} defaultValue={v.lieu} />
      </Champ>

      <Champ nom="delai" libelle={t.delai} erreur={etat.erreurs.delai}>
        <select key={`delai-${v.delai ?? ""}`} id="delai" name="delai" className="champ" defaultValue={v.delai ?? ""} {...aria(etat, "delai")}>
          <option value="">{t.choisirDelai}</option>
          {Object.entries(t.delais).map(([valeur, libelle]) => (
            <option key={valeur} value={valeur}>
              {libelle}
            </option>
          ))}
        </select>
      </Champ>

      <Champ nom="budget" libelle={t.budget} aide={t.budgetAide}>
        <input id="budget" name="budget" type="text" className="champ" placeholder={t.budgetExemple} defaultValue={v.budget} />
      </Champ>

      <Champ nom="description" libelle={t.besoin} requis large erreur={etat.erreurs.description} aide={t.besoinAide}>
        <textarea id="description" name="description" rows={6} className="champ" placeholder={t.besoinExemple} defaultValue={v.description} {...aria(etat, "description")} />
      </Champ>

      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">
          {t.recontact} <span aria-hidden="true" className="text-argile">*</span>
        </legend>
        <Choix nom="contact" options={t.moyens} valeur={v.contact ?? "email"} invalide={!!etat.erreurs.contact} />
        <MessageErreur nom="contact" message={etat.erreurs.contact} />
      </fieldset>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-encre/80">
          <input
            key={`accord-${v.accord ?? ""}`}
            type="checkbox"
            name="accord"
            value="oui"
            defaultChecked={v.accord === "oui"}
            className="mt-0.5 h-5 w-5 flex-none cursor-pointer accent-foret"
            {...aria(etat, "accord")}
          />
          <span>
            {t.accord} <span aria-hidden="true" className="text-argile">*</span>
          </span>
        </label>
        <MessageErreur nom="accord" message={etat.erreurs.accord} />
      </div>

      <ChampsCaches />

      <PiedFormulaire etat={etat} enCours={enCours} libelle={t.envoyer} />
    </form>
  );
}
