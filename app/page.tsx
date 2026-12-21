import Image from "next/image";
import Link from "next/link";
import CarteService from "@/components/CarteService";
import { services } from "@/lib/services";

export default function Accueil() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:px-8 md:py-14 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-foret">
            Madagascar
          </p>
          <h1 className="max-w-xl text-4xl md:text-6xl">
            Vos biens, vos démarches et vos produits, bien accompagnés
          </h1>
          <p className="mt-5 max-w-md text-lg text-encre/85">
            Immobilier, assistance administrative, transport et produits locaux
            à Madagascar.
          </p>
          <Link
            href="/services"
            className="mt-7 inline-flex rounded-xl bg-argile px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            Voir nos services
          </Link>
        </div>

        <div className="blob relative aspect-[4/3] bg-sauge-pale">
          <Image
            src="/images/hero.jpg"
            alt="Paysage verdoyant des hautes terres de Madagascar"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <svg
        viewBox="0 0 1200 90"
        preserveAspectRatio="none"
        className="block h-16 w-full fill-sauge"
        aria-hidden="true"
      >
        <path d="M0 70C200-20 420 40 640 60S1020 90 1200 20V90H0Z" />
      </svg>

      <section className="bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl md:text-4xl">Nos quatre services</h2>
            <p className="mt-3 text-encre/85">
              Un accompagnement de proximité pour vos projets, vos démarches et
              vos activités.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <CarteService key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">Parlons de votre besoin</h2>
          <p className="mt-4 text-lg text-encre/85">
            Décrivez-nous votre projet, nous vous recontactons.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-xl bg-foret px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            Nous écrire
          </Link>
        </div>
      </section>
    </>
  );
}
