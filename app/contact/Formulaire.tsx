"use client";

import { useActionState, useState } from "react";
import {
  AntiRobot,
  Champ,
  Confirmation,
  PiedFormulaire,
  aria,
} from "@/components/formulaires/Champs";
import { etatInitial } from "@/lib/formulaires/etat";
import { envoyer } from "./actions";

export default function Formulaire({ sujets }: { sujets: string[] }) {
  const [cle, setCle] = useState(0);
  return <FormulaireContact key={cle} sujets={sujets} onNouveau={() => setCle((n) => n + 1)} />;
}

function FormulaireContact({ sujets, onNouveau }: { sujets: string[]; onNouveau: () => void }) {
  const [etat, action, enCours] = useActionState(envoyer, etatInitial);
  const v = etat.valeurs;

  if (etat.statut === "envoye") {
    return <Confirmation titre="Message envoyé" message={etat.message} onNouveau={onNouveau} />;
  }

  return (
    <form action={action} noValidate className="relative mt-6 grid gap-5 sm:grid-cols-2">
      <Champ nom="nom" libelle="Nom" requis erreur={etat.erreurs.nom}>
        <input
          id="nom"
          name="nom"
          type="text"
          required
          autoComplete="name"
          className="champ"
          placeholder="Votre nom"
          defaultValue={v.nom}
          {...aria(etat, "nom")}
        />
      </Champ>

      <Champ nom="email" libelle="E-mail" requis erreur={etat.erreurs.email}>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="champ"
          placeholder="vous@exemple.com"
          defaultValue={v.email}
          {...aria(etat, "email")}
        />
      </Champ>

      <Champ nom="telephone" libelle="Téléphone">
        <input
          id="telephone"
          name="telephone"
          type="tel"
          autoComplete="tel"
          className="champ"
          placeholder="Votre numéro"
          defaultValue={v.telephone}
        />
      </Champ>

      <Champ nom="sujet" libelle="Sujet">
        {/* La key force React à réappliquer la valeur envoyée après un refus du serveur. */}
        <select key={`sujet-${v.sujet ?? ""}`} id="sujet" name="sujet" className="champ" defaultValue={v.sujet ?? ""}>
          <option value="">Choisir un service</option>
          {sujets.map((sujet) => (
            <option key={sujet} value={sujet}>
              {sujet}
            </option>
          ))}
          <option value="Autre demande">Autre demande</option>
        </select>
      </Champ>

      <Champ nom="message" libelle="Message" requis large erreur={etat.erreurs.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="champ"
          placeholder="Décrivez votre besoin"
          defaultValue={v.message}
          {...aria(etat, "message")}
        />
      </Champ>

      <AntiRobot />

      <PiedFormulaire etat={etat} enCours={enCours} libelle="Envoyer le message" />
    </form>
  );
}
