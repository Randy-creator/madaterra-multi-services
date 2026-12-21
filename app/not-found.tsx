import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center md:px-8 md:py-28">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-foret">
        Erreur 404
      </p>
      <h1 className="text-4xl md:text-5xl">Page introuvable</h1>
      <p className="mt-4 text-lg text-encre/85">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-xl bg-foret px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
      >
        Revenir à l&apos;accueil
      </Link>
    </section>
  );
}
