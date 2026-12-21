"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/lib/site";

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  const pathname = usePathname();

  const fermer = () => setOuvert(false);

  return (
    <header className="sticky top-2 z-40 md:top-4 mx-auto max-w-6xl px-5 pt-5 md:px-8 md:pt-6">
      <div className="flex items-center justify-between gap-4 rounded-[1.5rem] border border-sauge-pale bg-creme/95 px-4 py-3 backdrop-blur md:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={fermer}>
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full bg-foret font-titre text-xl font-bold text-white transition-transform duration-300 hover:rotate-6"
            aria-hidden="true"
          >
            M
          </span>
          <span className="font-titre text-xl font-bold text-foret md:text-2xl">
            Madaterra
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl p-2 text-foret transition-colors hover:bg-sauge-pale md:hidden"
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
          className={`${ouvert ? "flex" : "hidden"} absolute top-[calc(100%+0.5rem)] right-5 left-5 flex-col gap-1 rounded-[1.5rem] border border-sauge-pale bg-ivoire p-4 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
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
                className={`rounded-xl px-4 py-2 font-medium transition-colors ${
                  actif
                    ? "bg-sauge-pale text-foret"
                    : "text-encre hover:bg-sauge-pale/60 hover:text-foret"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={fermer}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-argile px-5 py-2.5 font-medium text-white transition-all hover:opacity-90 md:mt-0 md:ml-3"
          >
            Demander un devis
            <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
