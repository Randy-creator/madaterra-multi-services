import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-foret px-5 py-12 text-white md:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-3">
          <p className="font-titre text-2xl font-bold">{site.nom}</p>
          <p className="max-w-md text-white/90">
            Immobilier, assistance administrative, transport et produits locaux à
            Madagascar.
          </p>
        </div>
        <div className="space-y-2 text-white/90">
          <p>{site.adresse}</p>
          <p>Téléphone : {site.telephone}</p>
          <p>E-mail : {site.email}</p>
          <p className="pt-2">
            <Link href="/mentions-legales" className="underline underline-offset-4 hover:text-white">
              Mentions légales
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
