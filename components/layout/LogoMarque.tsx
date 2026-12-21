export default function LogoMarque({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#3F5E45" />
      <circle cx="44" cy="22" r="7" fill="#B8551F" />
      <path d="M6 46C18 40 46 40 58 46V64H6Z" fill="#8FA68A" opacity="0.6" />
      <g transform="translate(30 50) scale(0.34)">
        <path d="M-12 0C-13 -26 -9 -56 -6 -80L6 -80C9 -56 13 -26 12 0Z" fill="#FCF8EE" />
        <g stroke="#FCF8EE" strokeWidth={6} strokeLinecap="round" fill="none">
          <path d="M-3 -78C-10 -88 -18 -92 -26 -94" />
          <path d="M0 -80C0 -92 0 -100 0 -108" />
          <path d="M3 -78C10 -88 18 -92 26 -95" />
        </g>
      </g>
    </svg>
  );
}
