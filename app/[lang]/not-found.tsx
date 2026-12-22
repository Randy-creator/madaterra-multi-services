import Link from "@/components/ui/Lien";
import { getTextes } from "@/lib/i18n/serveur";

export default async function NotFound() {
  const t = (await getTextes()).introuvable;

  return (
    <section className="container-etroit py-24 text-center md:py-36">
      <p className="surtitre">{t.surtitre}</p>
      <h1 className="mt-5 text-4xl md:text-6xl">{t.titre}</h1>
      <p className="chapo mx-auto mt-6 max-w-md">{t.texte}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="bouton bouton-foret">
          {t.retour}
        </Link>
        <Link href="/services" className="bouton bouton-secondaire">
          {t.services}
        </Link>
      </div>
    </section>
  );
}
