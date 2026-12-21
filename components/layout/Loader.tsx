/* Baobab qui se dessine puis rideau qui se lève ; styles et affichage unique par session dans app/styles/loader.css. */
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-scene">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <circle className="loader-soleil" cx="80" cy="46" r="16" fill="#B8551F" />
          <path d="M-10 96C20 86 100 86 130 96V130H-10Z" fill="#8FA68A" opacity="0.55" />
          <g transform="translate(56 96)">
            <path
              className="loader-baobab"
              d="M-9 0C-10 -20 -7 -42 -5 -58L5 -58C7 -42 10 -20 9 0Z M-3 -56C-8 -64 -14 -67 -20 -68 M0 -58C0 -66 0 -72 0 -78 M3 -56C8 -64 14 -67 20 -69"
              fill="transparent"
              stroke="#F6F0E2"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
      <p className="loader-nom">Madaterra</p>
      <div className="loader-barre">
        <span />
      </div>
      <p className="loader-sous">Immo · Services · Transport</p>
    </div>
  );
}
