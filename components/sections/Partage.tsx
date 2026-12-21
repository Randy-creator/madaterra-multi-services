import type { ReactNode } from "react";
import Image from "next/image";

type PartageProps = {
  image: string;
  imageAlt: string;
  legende?: string;
  inverse?: boolean;
  cadrage?: string;
  /** La photo suit la hauteur du texte au lieu d'un format portrait fixe. */
  compact?: boolean;
  children: ReactNode;
};

/* Photo d'un côté, texte de l'autre. */
export default function Partage({
  image,
  imageAlt,
  legende,
  inverse = false,
  cadrage = "object-center",
  compact = false,
  children,
}: PartageProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <figure
        className={`${inverse ? "lg:order-2" : ""} ${compact ? "flex flex-col lg:self-stretch" : ""}`}
        data-revele
      >
        <div
          className={`photo aspect-[4/3] lg:w-full ${
            compact ? "lg:aspect-auto lg:min-h-[28rem] lg:flex-1" : "lg:aspect-[4/5] lg:max-h-[80svh]"
          }`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={`object-cover ${cadrage}`}
          />
        </div>
        {legende ? <figcaption className="mt-3 text-sm text-encre/60">{legende}</figcaption> : null}
      </figure>
      <div data-revele>{children}</div>
    </div>
  );
}
