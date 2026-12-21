import type { Metadata } from "next";
import CarteService from "@/components/CarteService";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez les services MADATERRA : immobilier, assistance administrative, transport et produits locaux.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-6xl">Nos services</h1>
        <p className="mt-4 text-lg text-encre/85">
          Quatre domaines d&apos;accompagnement pour répondre aux besoins des
          particuliers et des professionnels.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <CarteService key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );
}
