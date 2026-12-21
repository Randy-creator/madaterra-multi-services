import Link from "next/link";
import { Section } from "@/components/sections/Section";
import Pastille from "@/components/ui/Pastille";
import Surtitre from "@/components/ui/Surtitre";
import { engagements } from "@/lib/contenu/a-propos";
import { services } from "@/lib/contenu/services";

function PuceService({ slug, titre, icone: Icone }: (typeof services)[number]) {
  return (
    <Link
      href={`/services/${slug}`}
      className="group inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire py-1.5 pr-4 pl-1.5 text-sm font-semibold text-foret transition-all duration-300 hover:-translate-y-0.5 hover:border-foret active:scale-95"
    >
      <span className="pastille pastille-reactive h-8 w-8 rounded-full">
        <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
      </span>
      {titre}
    </Link>
  );
}

export default function Manifeste() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-stretch">
        <div className="flex flex-col justify-center" data-revele>
          <Surtitre className="mb-6">Qui sommes-nous</Surtitre>
          <p className="font-titre text-3xl leading-tight font-bold md:text-5xl md:leading-[1.1]">
            Nous simplifions les projets qui touchent{" "}
            <span className="accent">à la terre malgache</span> : s&apos;y loger, y entreprendre, y
            circuler et en partager les produits.
          </p>
          <p className="chapo mt-6 max-w-2xl">
            Société à responsabilité limitée basée à Ambohimangakely, nous réunissons quatre métiers
            complémentaires pour que nos clients, particuliers comme professionnels, n&apos;aient
            qu&apos;un seul interlocuteur.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.slug}>
                <PuceService {...service} />
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1" data-revele-enfants>
          {engagements.map((item) => (
            <div key={item.titre} className="bloc bloc-anime">
              <Pastille icone={item.icone} />
              <h2 className="mt-6 text-2xl">{item.titre}</h2>
              <p className="mt-2 text-encre/75">{item.texte}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
