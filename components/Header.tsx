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
    <header className="sticky top-2 z-40 w-full px-2 md:top-4 md:px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[1.75rem] border border-sauge-pale bg-creme/95 px-3 py-2 shadow-sm backdrop-blur-md transition-all duration-500 md:px-4">
        <Link href="/" className="group flex items-center gap-3" onClick={fermer}>
          <span className="flex h-10 w-10 items-center justify-center rounded-[1.1rem] bg-foret font-titre text-lg font-bold text-white transition-transform duration-500 group-hover:rotate-6">
            M
          </span>
          <span className="font-titre text-lg font-bold text-foret transition-colors duration-300 group-hover:text-argile md:text-xl">
            Madaterra
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex"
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
                aria-current={actif ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  actif
                    ? "bg-foret text-white shadow-sm"
                    : "text-encre hover:bg-sauge-pale hover:text-foret"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="group hidden items-center gap-2 rounded-full bg-argile px-5 py-2.5 text-sm font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90 md:inline-flex"
        >
          Demander un devis
          <ArrowUpRight
            strokeWidth={1.5}
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foret transition-colors duration-300 hover:bg-sauge-pale md:hidden"
          onClick={() => setOuvert((value) => !value)}
          aria-expanded={ouvert}
          aria-controls="navigation-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {ouvert ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>
      </div>

      <div
        id="navigation-mobile"
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-[1.5rem] border border-sauge-pale bg-ivoire transition-all duration-500 ease-out md:hidden ${
          ouvert ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col gap-1 p-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={fermer}
              className="rounded-xl px-4 py-3 font-medium text-encre transition-colors hover:bg-sauge-pale hover:text-foret"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={fermer}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-argile px-5 py-3 font-medium text-white"
          >
            Demander un devis
            <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
