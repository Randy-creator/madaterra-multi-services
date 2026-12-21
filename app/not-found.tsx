import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-site">
      <div className="container-site">
        <div className="panneau mx-auto max-w-xl animate-monter px-6 py-12 text-center md:px-10 md:py-16">
          <p className="surtitre">Erreur 404</p>
          <h1 className="mt-4 text-3xl md:text-4xl">Page introuvable</h1>
          <p className="mt-5 text-lg text-encre/85">
            La page que vous cherchez n&apos;existe pas ou a été déplacée.
          </p>
          <Link href="/" className="bouton bouton-foret mt-8">
            Revenir à l&apos;accueil
          </Link>
        </div>
      </div>
    </section>
  );
}
