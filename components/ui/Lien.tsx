"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { useLangue } from "@/components/layout/LangueProvider";
import { cheminLocalise } from "@/lib/i18n/langues";

/* Lien interne : href="/services" mène à la page dans la langue en cours (/mg/services). */
export default function Lien({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { langue } = useLangue();
  return <Link href={cheminLocalise(langue, href)} {...props} />;
}
