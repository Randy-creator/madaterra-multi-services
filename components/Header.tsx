"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/site";

export default function Header() {
  const [ouvert, setOuvert] = useState(false);

  const fermer = () => setOuvert(false);

  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
      <Link href="/" className="flex items-center gap-3" onClick={fermer}>
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full bg-foret font-titre text-lg font-bold text-white"
          aria-hidden="true"
        >
          M
        </span>
        <span className="font-titre text-2xl font-bold text-foret">
          Madaterra
        </span>
      </Link>

      <button
        type="button"
        className="inline-flex items-center justify-center rounded-xl p-2 text-foret md:hidden"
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
        className={`${ouvert ? "flex" : "hidden"} w-full flex-col gap-4 border-t border-sauge-pale pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:pt-0`}
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={fermer}
            className="text-encre transition-colors hover:text-foret"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={fermer}
          className="inline-flex w-fit rounded-xl bg-argile px-5 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
        >
          Demander un devis
        </Link>
      </nav>
    </header>
  );
}
