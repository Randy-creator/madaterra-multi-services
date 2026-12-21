"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  AntiRobot,
  Champ,
  Confirmation,
  MessageErreur,
  PiedFormulaire,
  aria,
} from "@/components/formulaires/Champs";
import Choix from "@/components/formulaires/Choix";
import { etatInitial } from "@/lib/formulaires/etat";
import { demanderDevis } from "./actions";

type OptionService = { slug: string; titre: string };

const delais = ["Dès que possible", "Dans le mois", "Dans les 3 mois", "Pas de date précise"];
const moyens = ["E-mail", "Téléphone", "WhatsApp"];

export default function FormulaireDevis({ services }: { services: OptionService[] }) {
  const [cle, setCle] = useState(0);
  return <Formulaire key={cle} services={services} onNouveau={() => setCle((n) => n + 1)} />;
}

function Formulaire({ services, onNouveau }: { services: OptionService[]; onNouveau: () => void }) {
  const [etat, action, enCours] = useActionState(demanderDevis, etatInitial);
  const v = etat.valeurs;
  const selectService = useRef<HTMLSelectElement>(null);

  // Lien du type /devis#service=immobilier : pré-sélectionne le service.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.hash.slice(1)).get("service");
    const trouve = services.find((service) => service.slug === slug);
    if (trouve && selectService.current && !selectService.current.value) {
      selectService.current.value = trouve.titre;
    }
  }, [services]);

  if (etat.statut === "envoye") {
    return (
      <Confirmation
        titre="Demande de devis envoyée"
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
          Vous êtes <span aria-hidden="true" className="text-argile">*</span>
        </legend>
        <Choix nom="profil" options={["Particulier", "Professionnel"]} valeur={v.profil} invalide={!!etat.erreurs.profil} />
        <MessageErreur nom="profil" message={etat.erreurs.profil} />
      </fieldset>

      <Champ nom="nom" libelle="Nom et prénom" requis erreur={etat.erreurs.nom}>
        <input id="nom" name="nom" type="text" autoComplete="name" className="champ" placeholder="Votre nom" defaultValue={v.nom} {...aria(etat, "nom")} />
      </Champ>

      <Champ nom="societe" libelle="Société ou organisme">
        <input id="societe" name="societe" type="text" autoComplete="organization" className="champ" placeholder="Si vous êtes professionnel" defaultValue={v.societe} />
      </Champ>

      <Champ nom="email" libelle="E-mail" requis erreur={etat.erreurs.email}>
        <input id="email" name="email" type="email" autoComplete="email" className="champ" placeholder="vous@exemple.com" defaultValue={v.email} {...aria(etat, "email")} />
      </Champ>

      <Champ nom="telephone" libelle="Téléphone" erreur={etat.erreurs.telephone} aide="Utile si vous préférez être rappelé.">
        <input id="telephone" name="telephone" type="tel" autoComplete="tel" className="champ" placeholder="+261 …" defaultValue={v.telephone} {...aria(etat, "telephone")} />
      </Champ>

      <Champ nom="service" libelle="Service concerné" requis erreur={etat.erreurs.service}>
        {/* La key force React à réappliquer la valeur envoyée après un refus du serveur. */}
        <select key={`service-${v.service ?? ""}`} ref={selectService} id="service" name="service" className="champ" defaultValue={v.service ?? ""} {...aria(etat, "service")}>
          <option value="">Choisir un service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.titre}>
              {service.titre}
            </option>
          ))}
          <option value="Plusieurs services">Plusieurs services</option>
          <option value="Autre demande">Autre demande</option>
        </select>
      </Champ>

      <Champ nom="lieu" libelle="Lieu concerné">
        <input id="lieu" name="lieu" type="text" className="champ" placeholder="Ville, quartier ou région" defaultValue={v.lieu} />
      </Champ>

      <Champ nom="delai" libelle="Délai souhaité" erreur={etat.erreurs.delai}>
        <select key={`delai-${v.delai ?? ""}`} id="delai" name="delai" className="champ" defaultValue={v.delai ?? ""} {...aria(etat, "delai")}>
          <option value="">Choisir un délai</option>
          {delais.map((delai) => (
            <option key={delai} value={delai}>
              {delai}
            </option>
          ))}
        </select>
      </Champ>

      <Champ nom="budget" libelle="Budget indicatif" aide="Une fourchette suffit, si vous en avez une.">
        <input id="budget" name="budget" type="text" className="champ" placeholder="Ex. : à définir ensemble" defaultValue={v.budget} />
      </Champ>

      <Champ nom="description" libelle="Votre besoin" requis large erreur={etat.erreurs.description} aide="Ce que vous souhaitez, le contexte, les documents ou informations dont vous disposez déjà.">
        <textarea id="description" name="description" rows={6} className="champ" placeholder="Décrivez votre projet" defaultValue={v.description} {...aria(etat, "description")} />
      </Champ>

      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">
          Comment préférez-vous être recontacté ? <span aria-hidden="true" className="text-argile">*</span>
        </legend>
        <Choix nom="contact" options={moyens} valeur={v.contact ?? "E-mail"} invalide={!!etat.erreurs.contact} />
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
            J&apos;accepte que ces informations soient utilisées uniquement pour traiter ma demande
            de devis. <span aria-hidden="true" className="text-argile">*</span>
          </span>
        </label>
        <MessageErreur nom="accord" message={etat.erreurs.accord} />
      </div>

      <AntiRobot />

      <PiedFormulaire etat={etat} enCours={enCours} libelle="Envoyer ma demande de devis" />
    </form>
  );
}
