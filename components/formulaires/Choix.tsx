/* Boutons radio présentés en pastilles. options : { valeur envoyée: libellé affiché }. */
export default function Choix({
  nom,
  options,
  valeur,
  invalide,
}: {
  nom: string;
  options: Record<string, string>;
  valeur?: string;
  invalide?: boolean;
}) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {Object.entries(options).map(([option, libelle]) => (
        <label key={`${option}-${valeur ?? ""}`} className="cursor-pointer">
          <input
            type="radio"
            name={nom}
            value={option}
            defaultChecked={valeur === option}
            className="peer sr-only"
            aria-describedby={invalide ? `${nom}-erreur` : undefined}
          />
          <span className="inline-flex rounded-full border border-sauge-pale bg-creme px-4 py-2 text-sm font-medium transition-all duration-300 peer-checked:border-foret peer-checked:bg-foret peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foret hover:-translate-y-0.5 hover:border-sauge active:scale-95">
            {libelle}
          </span>
        </label>
      ))}
    </div>
  );
}
