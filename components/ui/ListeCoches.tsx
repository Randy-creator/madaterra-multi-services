type ListeCochesProps = {
  elements: readonly string[];
  colonnes?: boolean;
};

export default function ListeCoches({ elements, colonnes = false }: ListeCochesProps) {
  return (
    <ul className={`grid gap-4 ${colonnes ? "sm:grid-cols-2" : ""}`}>
      {elements.map((element) => (
        <li key={element} className="point">
          <span className="point-puce">
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
              <path
                d="M2.5 6.2L5 8.5L9.5 3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {element}
        </li>
      ))}
    </ul>
  );
}
