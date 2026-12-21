import Link from "next/link";
import type { Metadata } from "next";
import HeroPhoto from "@/components/sections/HeroPhoto";
import { Section, SectionIntro } from "@/components/sections/Section";
import Coordonnees from "@/components/ui/Coordonnees";
import Faq from "@/components/ui/Faq";
import { questions } from "@/lib/contenu/faq";
import { services } from "@/lib/contenu/services";
import Formulaire from "./Formulaire";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez MADATERRA pour vos besoins en immobilier, assistance administrative, transport ou produits locaux.",
};


export default function ContactPage() {
  return (
    <>
      <HeroPhoto
        image="/images/mada/tana-centre.jpg"
        imageAlt="Centre-ville d'Antananarivo et son clocher"
        hauteur="min-h-[70svh]"
        ariane={[{ href: "/", label: "Accueil" }, { label: "Contact" }]}
        surtitre="Contact"
        titre="Parlons de votre projet"
        texte="Décrivez votre besoin. Nous vous répondons avec les informations utiles pour avancer."
      />

      <Section>
        <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]" data-revele-enfants>
          <div className="bloc">
            <h2 className="text-2xl md:text-3xl">Nos coordonnées</h2>
            <Coordonnees variante="detaillee" avecDelai className="mt-8" />
          </div>

          <div className="bloc">
            <h2 className="text-2xl md:text-3xl">Envoyer un message</h2>
            <p className="mt-2 text-encre/70">
              Les champs marqués d&apos;un astérisque sont obligatoires. Pour un devis,
              utilisez plutôt notre{" "}
              <Link href="/devis" className="font-semibold text-foret underline underline-offset-4">
                formulaire de demande de devis
              </Link>
              .
            </p>
            <Formulaire sujets={services.map((service) => service.titre)} />
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre="Questions fréquentes"
          titre="Avant de nous écrire"
          texte="Les réponses aux questions que l'on nous pose le plus souvent."
        />
        <div className="mt-14">
          <Faq elements={questions} />
        </div>
      </Section>
    </>
  );
}
