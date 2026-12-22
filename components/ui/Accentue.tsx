/* Texte dont *les mots entre astérisques* sont mis en couleur. */
export default function Accentue({ texte }: { texte: string }) {
  return texte.split("*").map((partie, index) =>
    index % 2 ? (
      <span key={index} className="accent">
        {partie}
      </span>
    ) : (
      partie
    ),
  );
}
