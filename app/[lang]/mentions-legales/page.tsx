import { getTextes, metadonnees } from "@/lib/i18n/serveur";

export async function generateMetadata() {
  return metadonnees("/mentions-legales", (await getTextes()).mentions);
}

export default async function MentionsLegalesPage() {
  const t = (await getTextes()).mentions;

  return (
    <section className="container-etroit pt-12 pb-20 md:pt-20 md:pb-28">
      <p className="surtitre">{t.surtitre}</p>
      <h1 className="mt-5 text-4xl md:text-6xl">{t.titre}</h1>
      <dl className="mt-12 divide-y divide-sauge-pale border-y border-sauge-pale">
        {t.elements.map(({ titre, texte }) => (
          <div key={titre} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-8">
            <dt className="font-titre text-lg font-bold">{titre}</dt>
            <dd className="text-encre/80">{texte}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
