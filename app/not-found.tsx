import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-etroit py-24 text-center md:py-36">
      <p className="surtitre">Erreur 404</p>
      <h1 className="mt-5 text-4xl md:text-6xl">Page introuvable</h1>
      <p className="chapo mx-auto mt-6 max-w-md">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="bouton bouton-foret">
          Revenir à l&apos;accueil
        </Link>
        <Link href="/services" className="bouton bouton-secondaire">
          Voir nos services
        </Link>
      </div>
    </section>
  );
}
