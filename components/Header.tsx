"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/lib/site";

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [scrolle, setScrolle] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const gerer = () => setScrolle(window.scrollY > 12);
    gerer();
    window.addEventListener("scroll", gerer, { passive: true });
    return () => window.removeEventListener("scroll", gerer);
  }, []);

  const fermer = () => setOuvert(false);

  return (
    <header className="sticky top-2 z-40 mx-auto w-full max-w-6xl px-5 pt-3 md:top-4 md:px-8">
      <div
        className={`flex items-center justify-between gap-4 rounded-[1.5rem] border bg-creme/95 backdrop-blur transition-all duration-500 ease-out ${
          scrolle
            ? "border-sauge-pale px-4 py-2 shadow-md md:px-6"
            : "border-transparent px-4 py-3 md:px-6"
        }`}
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={fermer}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foret font-titre text-xl font-bold text-white transition-all duration-500 group-hover:rotate-12 group-hover:scale-105">
            M
          </span>
          <span className="font-titre text-xl font-bold text-foret transition-colors duration-500 group-hover:text-argile md:text-2xl">
            Madaterra
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl p-2 text-foret transition-all duration-300 hover:rotate-6 hover:bg-sauge-pale md:hidden"
          onClick={() => setOuvert((value) => !value)}
          aria-expanded={ouvert}
          aria-controls="navigation-principale"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {ouvert ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>

        <nav
          id="navigation-principale"
          aria-label="Navigation principale"
          className={`${ouvert ? "flex" : "hidden"} absolute top-[calc(100%+0.5rem)] right-5 left-5 flex-col gap-1 rounded-[1.5rem] border border-sauge-pale bg-ivoire p-4 shadow-lg transition-all duration-500 md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navigation.map((item) => {
            const actif =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={fermer}
                aria-current={actif ? "page" : undefined}
                className={`rounded-xl px-4 py-2 font-medium transition-all duration-300 ${
                  actif
                    ? "bg-sauge-pale text-foret"
                    : "text-encre hover:translate-x-1 hover:bg-sauge-pale/60 hover:text-foret"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={fermer}
            className="group mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-argile px-5 py-2.5 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90 md:mt-0 md:ml-3"
          >
            Demander un devis
            <ArrowUpRight
              strokeWidth={1.5}
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </nav>
      </div>
    </header>
  );
}
