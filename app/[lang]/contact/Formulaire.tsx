"use client";

import { useActionState, useState } from "react";
import {
  ChampsCaches,
  Champ,
  Confirmation,
  PiedFormulaire,
  aria,
} from "@/components/formulaires/Champs";
import type { Textes } from "@/lib/contenu/textes";
import { etatInitial } from "@/lib/formulaires/etat";
import { envoyer } from "./actions";

type FormulaireProps = {
  sujets: { slug: string; titre: string }[];
  textes: Textes["formulaireContact"];
};

export default function Formulaire(props: FormulaireProps) {
  const [cle, setCle] = useState(0);
  return <FormulaireContact key={cle} {...props} onNouveau={() => setCle((n) => n + 1)} />;
}

function FormulaireContact({
  sujets,
  textes: t,
  onNouveau,
}: FormulaireProps & { onNouveau: () => void }) {
  const [etat, action, enCours] = useActionState(envoyer, etatInitial);
  const v = etat.valeurs;

  if (etat.statut === "envoye") {
    return <Confirmation titre={t.confirmation} message={etat.message} onNouveau={onNouveau} />;
  }

  return (
    <form action={action} noValidate className="relative mt-6 grid gap-5 sm:grid-cols-2">
      <Champ nom="nom" libelle={t.nom} requis erreur={etat.erreurs.nom}>
        <input
          id="nom"
          name="nom"
          type="text"
          required
          autoComplete="name"
          className="champ"
          placeholder={t.nomExemple}
          defaultValue={v.nom}
          {...aria(etat, "nom")}
        />
      </Champ>

      <Champ nom="email" libelle={t.email} requis erreur={etat.erreurs.email}>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="champ"
          placeholder={t.emailExemple}
          defaultValue={v.email}
          {...aria(etat, "email")}
        />
      </Champ>

      <Champ nom="telephone" libelle={t.telephone}>
        <input
          id="telephone"
          name="telephone"
          type="tel"
          autoComplete="tel"
          className="champ"
          placeholder={t.telephoneExemple}
          defaultValue={v.telephone}
        />
      </Champ>

      <Champ nom="sujet" libelle={t.sujet}>
        {/* La key force React à réappliquer la valeur envoyée après un refus du serveur. */}
        <select key={`sujet-${v.sujet ?? ""}`} id="sujet" name="sujet" className="champ" defaultValue={v.sujet ?? ""}>
          <option value="">{t.choisirService}</option>
          {sujets.map(({ slug, titre }) => (
            <option key={slug} value={slug}>
              {titre}
            </option>
          ))}
          <option value="autre">{t.autreDemande}</option>
        </select>
      </Champ>

      <Champ nom="message" libelle={t.message} requis large erreur={etat.erreurs.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="champ"
          placeholder={t.messageExemple}
          defaultValue={v.message}
          {...aria(etat, "message")}
        />
      </Champ>

      <ChampsCaches />

      <PiedFormulaire etat={etat} enCours={enCours} libelle={t.envoyer} />
    </form>
  );
}
