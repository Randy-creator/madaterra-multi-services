import Link from "next/link";
import { ArrowDown } from "lucide-react";
import HeroPhoto from "@/components/sections/HeroPhoto";
import Fleche from "@/components/ui/Fleche";
import { reperes } from "@/lib/contenu/accueil";

function Reperes() {
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
      <dl className="grid flex-1 grid-cols-3 gap-x-8 gap-y-6 border-t border-white/20 pt-8">
        {reperes.map(({ chiffre, texte }) => (
          <div key={texte} className="group">
            <dt className="w-fit origin-left font-titre text-4xl font-extrabold text-sauge-pale transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 md:text-5xl">
              {chiffre}
            </dt>
            <dd className="mt-2 max-w-[14rem] text-sm text-white/75 md:text-base">{texte}</dd>
          </div>
        ))}
      </dl>
      <a
        href="#services"
        className="group hidden flex-none items-center gap-3 text-sm text-white/75 transition-colors hover:text-white lg:flex"
      >
        Défiler
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/10 group-active:scale-95">
          <ArrowDown strokeWidth={1.5} aria-hidden="true" className="defile h-4 w-4" />
        </span>
      </a>
    </div>
  );
}

export default function HeroAccueil() {
  return (
    <HeroPhoto
      image="/images/mada/baobabs-crepuscule.jpg"
      imageAlt="Allée des baobabs au coucher du soleil, Madagascar"
      cadrage="object-[50%_60%]"
      titre={
        <>
          Vos biens, vos démarches et vos produits,{" "}
          <span className="accent">bien accompagnés</span>
        </>
      }
      texte="Immobilier, assistance administrative, transport et produits locaux : une équipe malgache à vos côtés, de la première question à la dernière étape."
      bas={<Reperes />}
    >
      <Link href="/devis" className="bouton bouton-primaire group">
        Demander un devis
        <Fleche />
      </Link>
      <Link href="#services" className="bouton bouton-contour-clair group">
        Découvrir nos services
        <ArrowDown
          strokeWidth={1.75}
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
        />
      </Link>
    </HeroPhoto>
  );
}
