import type { Metadata } from "next";
import { Figtree, Grandstander } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Loader from "@/components/layout/Loader";
import Revelation from "@/components/layout/Revelation";
import { site } from "@/lib/contenu/site";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const grandstander = Grandstander({
  subsets: ["latin"],
  variable: "--font-grandstander",
  display: "swap",
});

/* Exécuté avant le premier affichage, pour éviter tout clignotement :
   active les apparitions au défilement si le mouvement est autorisé,
   et n'affiche le loader qu'à la première page vue de la session. */
const scriptAvantAffichage = `try {
  var racine = document.documentElement;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) racine.classList.add("js-revele");
  if (sessionStorage.getItem("mt-vu")) racine.classList.add("sans-loader");
  else sessionStorage.setItem("mt-vu", "1");
} catch (e) {}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.nom,
    template: `%s | ${site.court}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${grandstander.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAvantAffichage }} />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-creme font-sans text-encre antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-foret focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <Loader />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <Revelation />
      </body>
    </html>
  );
}
