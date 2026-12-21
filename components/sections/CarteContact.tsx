import Link from "next/link";
import { MessagesSquare } from "lucide-react";
import Fleche from "@/components/ui/Fleche";
import Pastille from "@/components/ui/Pastille";
import { coordonnees } from "@/lib/contenu/site";

export default function CarteContact() {
  return (
    <div className="bloc bloc-anime flex flex-col" data-revele>
      <Pastille icone={MessagesSquare} />
      <h3 className="mt-8 text-2xl md:text-3xl">Une autre question ?</h3>
      <p className="mt-3 text-encre/75">
        Écrivez-nous, même si votre besoin n&apos;est pas encore précis. Nous vous aiderons à le
        formuler.
      </p>
      <dl className="mt-8 space-y-4 border-t border-sauge-pale pt-6">
        {coordonnees.map(({ libelle, valeur }) => (
          <div key={libelle}>
            <dt className="surtitre">{libelle}</dt>
            <dd className="mt-1 text-encre/85">{valeur}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-8">
        <Link href="/contact" className="bouton bouton-primaire group w-fit">
          Nous écrire
          <Fleche />
        </Link>
      </div>
    </div>
  );
}
