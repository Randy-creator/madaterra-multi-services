import Link from "@/components/ui/Lien";
import { MessagesSquare } from "lucide-react";
import Fleche from "@/components/ui/Fleche";
import Pastille from "@/components/ui/Pastille";
import { coordonnees } from "@/lib/contenu/site";
import { getTextes } from "@/lib/i18n/serveur";

export default async function CarteContact() {
  const t = await getTextes();

  return (
    <div className="bloc bloc-anime flex flex-col" data-revele>
      <Pastille icone={MessagesSquare} />
      <h3 className="mt-8 text-2xl md:text-3xl">{t.carteContact.titre}</h3>
      <p className="mt-3 text-encre/75">
        {t.carteContact.texte}
      </p>
      <dl className="mt-8 space-y-4 border-t border-sauge-pale pt-6">
        {coordonnees.map(({ cle, valeur }) => (
          <div key={cle}>
            <dt className="surtitre">{t.coordonnees[cle]}</dt>
            <dd className="mt-1 text-encre/85">{valeur}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-8">
        <Link href="/contact" className="bouton bouton-primaire group w-fit">
          {t.actions.nousEcrire}
          <Fleche />
        </Link>
      </div>
    </div>
  );
}
