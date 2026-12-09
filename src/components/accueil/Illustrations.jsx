// Molécule de l'en-tête de l'accueil, dessinée en SVG (nette sur tous les écrans).
// Les autres visuels de l'accueil sont recadrés dans la maquette : public/images/accueil/maquette.

// Molécule colorée de l'en-tête.
export function Molecule({ className = '' }) {
  return (
    <svg viewBox="0 0 140 110" className={className} aria-hidden="true">
      <g stroke="#BFD6FF" strokeWidth="4" strokeLinecap="round" opacity=".9">
        <line x1="70" y1="54" x2="70" y2="16" />
        <line x1="70" y1="54" x2="30" y2="40" />
        <line x1="70" y1="54" x2="110" y2="40" />
        <line x1="70" y1="54" x2="44" y2="92" />
        <line x1="70" y1="54" x2="100" y2="92" />
      </g>
      <circle cx="70" cy="54" r="14" fill="#E5323A" />
      <circle cx="70" cy="16" r="10" fill="#F5B000" />
      <circle cx="30" cy="40" r="10" fill="#2F7DF6" />
      <circle cx="110" cy="40" r="10" fill="#22C1E8" />
      <circle cx="44" cy="92" r="9" fill="#F5B000" />
      <circle cx="100" cy="92" r="9" fill="#FF6FA8" />
    </svg>
  );
}
