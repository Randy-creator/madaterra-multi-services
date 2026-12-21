import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez MADATERRA, société basée à Ambohimangakely, Antananarivo, réunissant immobilier, assistance administrative, transport et produits locaux.",
};

export default function AProposPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-foret">
        À propos
      </p>
      <h1 className="text-4xl md:text-5xl">À propos de Madaterra</h1>
      <div className="mt-6 space-y-4 text-lg text-encre/85">
        <p>
          MADATERRA IMMO SERVICE &amp; TRANSPORT est une société à
          responsabilité limitée établie à Ambohimangakely, Antananarivo.
        </p>
        <p>
          Elle réunit quatre métiers : l&apos;immobilier, l&apos;assistance
          administrative, le transport et la commercialisation de produits
          locaux, à Madagascar et à l&apos;étranger.
        </p>
      </div>
    </section>
  );
}
