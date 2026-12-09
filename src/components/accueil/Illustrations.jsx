// Illustrations de l'accueil, dessinées en SVG (légères, nettes sur tous les écrans,
// rien à télécharger) d'après la maquette : solides et courbe pour les maths, verrerie
// et molécule pour la physique-chimie, plante, microscope et cellule pour les SVT.

export function IllustrationMaths({ className = '' }) {
  return (
    <svg viewBox="0 0 300 130" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ill-cone" x1="0" x2="1">
          <stop offset="0" stopColor="#1E63E9" />
          <stop offset=".55" stopColor="#4F95FF" />
          <stop offset="1" stopColor="#1546B8" />
        </linearGradient>
        <radialGradient id="ill-sphere" cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#C9B6FF" />
          <stop offset=".5" stopColor="#7B4DEB" />
          <stop offset="1" stopColor="#4A23B0" />
        </radialGradient>
      </defs>
      <ellipse cx="70" cy="118" rx="66" ry="7" fill="#0D1B33" opacity=".08" />
      <path d="M44 22 L14 112 Q44 124 74 112 Z" fill="url(#ill-cone)" />
      <ellipse cx="44" cy="112" rx="30" ry="8" fill="#1546B8" />
      <path d="M68 70 l26 -12 l26 12 l-26 12 z" fill="#FFD25C" />
      <path d="M68 70 v34 l26 12 v-34 z" fill="#F5A700" />
      <path d="M120 70 v34 l-26 12 v-34 z" fill="#E08A00" />
      <circle cx="110" cy="104" r="15" fill="url(#ill-sphere)" />
      <g transform="translate(150 8)">
        <rect width="142" height="112" rx="10" fill="#FFFFFF" stroke="#C9D7F0" />
        <g stroke="#E3EAF7" strokeWidth="1">
          {[20, 38, 56, 74, 92].map((y) => (
            <line key={y} x1="10" x2="134" y1={y} y2={y} />
          ))}
          {[28, 48, 68, 88, 108, 128].map((x) => (
            <line key={x} y1="10" y2="104" x1={x} x2={x} />
          ))}
        </g>
        <path d="M14 92 H136 M22 104 V12" stroke="#33415C" strokeWidth="1.6" fill="none" />
        <path d="M134 92 l-6 -3 v6 z M22 10 l-3 6 h6 z" fill="#33415C" />
        <path
          d="M24 88 C 46 86, 52 30, 74 30 S 104 88, 132 70"
          fill="none"
          stroke="#1553C1"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text x="128" y="103" fontSize="10" fill="#33415C" fontStyle="italic">
          x
        </text>
        <text x="27" y="18" fontSize="10" fill="#33415C" fontStyle="italic">
          y
        </text>
      </g>
    </svg>
  );
}

export function IllustrationPC({ className = '' }) {
  return (
    <svg viewBox="0 0 300 130" className={className} aria-hidden="true">
      <ellipse cx="110" cy="120" rx="104" ry="6" fill="#0D1B33" opacity=".08" />
      {/* Bécher */}
      <path
        d="M18 40 h50 v70 a8 8 0 0 1 -8 8 h-34 a8 8 0 0 1 -8 -8 z"
        fill="#FFFFFF"
        fillOpacity=".7"
        stroke="#8FB3C9"
        strokeWidth="2"
      />
      <path d="M20 78 h46 v32 a6 6 0 0 1 -6 6 h-34 a6 6 0 0 1 -6 -6 z" fill="#3BA3E8" />
      <path d="M14 40 h58" stroke="#8FB3C9" strokeWidth="3" strokeLinecap="round" />
      {/* Erlenmeyer */}
      <path
        d="M100 14 h22 M104 14 v34 L80 108 a8 8 0 0 0 7 11 h48 a8 8 0 0 0 7 -11 L118 48 V14"
        fill="#FFFFFF"
        fillOpacity=".7"
        stroke="#8FB3C9"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M90 84 h42 l8 24 a7 7 0 0 1 -6 10 h-46 a7 7 0 0 1 -6 -10 z" fill="#E5323A" />
      {/* Tube à essai */}
      <path d="M156 36 v66 a10 10 0 0 0 20 0 v-66" fill="#FFFFFF" fillOpacity=".7" stroke="#8FB3C9" strokeWidth="2" />
      <path d="M157 74 h18 v28 a9 9 0 0 1 -18 0 z" fill="#1FB8C9" />
      {/* Molécule */}
      <g stroke="#6B7A90" strokeWidth="4" strokeLinecap="round">
        <line x1="230" y1="40" x2="252" y2="62" />
        <line x1="252" y1="62" x2="232" y2="86" />
        <line x1="252" y1="62" x2="280" y2="56" />
        <line x1="232" y1="86" x2="246" y2="110" />
        <line x1="232" y1="86" x2="206" y2="92" />
        <line x1="230" y1="40" x2="206" y2="30" />
      </g>
      <circle cx="230" cy="40" r="10" fill="#E5323A" />
      <circle cx="252" cy="62" r="12" fill="#22324F" />
      <circle cx="280" cy="56" r="8" fill="#F5B000" />
      <circle cx="232" cy="86" r="11" fill="#2F7DF6" />
      <circle cx="246" cy="110" r="8" fill="#F5B000" />
      <circle cx="206" cy="92" r="8" fill="#E5323A" />
      <circle cx="206" cy="30" r="7" fill="#2F7DF6" />
    </svg>
  );
}

export function IllustrationSVT({ className = '' }) {
  return (
    <svg viewBox="0 0 300 130" className={className} aria-hidden="true">
      <ellipse cx="140" cy="121" rx="130" ry="6" fill="#0D1B33" opacity=".08" />
      {/* Plante en pot */}
      <path d="M44 72 C 40 50, 52 34, 46 16" stroke="#2E8B3A" strokeWidth="3" fill="none" />
      <path d="M46 40 C 24 40, 14 26, 16 14 C 34 14, 46 24, 46 40 Z" fill="#43B04A" />
      <path d="M46 52 C 66 52, 78 40, 78 26 C 58 26, 46 38, 46 52 Z" fill="#2E9A3E" />
      <path d="M44 22 C 36 14, 38 4, 46 2 C 52 8, 50 16, 44 22 Z" fill="#5CC85F" />
      <path d="M22 76 h48 l-6 42 h-36 z" fill="#F5B000" />
      <rect x="18" y="70" width="56" height="9" rx="3" fill="#FFC93A" />
      {/* Microscope */}
      <g fill="#2B3A55">
        <rect x="96" y="112" width="70" height="8" rx="3" />
        <rect x="118" y="78" width="40" height="5" rx="2" fill="#5A6B88" />
        <path
          d="M150 112 v-24 a20 20 0 0 0 -20 -30"
          stroke="#2B3A55"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
        <rect
          x="112"
          y="16"
          width="16"
          height="52"
          rx="4"
          transform="rotate(-24 120 42)"
          fill="#F3F6FB"
          stroke="#2B3A55"
          strokeWidth="3"
        />
        <rect x="106" y="6" width="14" height="10" rx="2" transform="rotate(-24 113 11)" />
        <rect x="127" y="62" width="8" height="14" rx="2" />
      </g>
      {/* Cellule */}
      <g transform="translate(236 64)">
        <circle r="50" fill="#FBD3E4" stroke="#E36FA0" strokeWidth="4" />
        <circle r="40" fill="#FDE8F1" />
        <circle cx="6" cy="2" r="17" fill="#8E5BD8" />
        <circle cx="10" cy="-2" r="6" fill="#5B2FA8" />
        <ellipse cx="-24" cy="-16" rx="9" ry="5" fill="#F59E0B" transform="rotate(-30 -24 -16)" />
        <ellipse cx="-20" cy="22" rx="10" ry="5" fill="#F59E0B" transform="rotate(20 -20 22)" />
        <ellipse cx="28" cy="-24" rx="8" ry="4" fill="#3DB16A" />
        <ellipse cx="30" cy="24" rx="8" ry="4" fill="#3DB16A" />
        <circle cx="-30" cy="4" r="3" fill="#E36FA0" />
        <circle cx="-6" cy="-30" r="3" fill="#E36FA0" />
      </g>
    </svg>
  );
}

// Drapeau du Sénégal (vert, jaune, rouge, étoile verte), légèrement ondulé.
export function DrapeauSenegal({ className = '', onde = true }) {
  const d = onde
    ? (x0, x1) =>
        `M${x0} ${8} C ${x0 + 12} 2, ${x1 - 12} 14, ${x1} 8 L ${x1} 112 C ${x1 - 12} 118, ${x0 + 12} 106, ${x0} 112 Z`
    : (x0, x1) => `M${x0} 0 H${x1} V120 H${x0} Z`;
  return (
    <svg viewBox="0 0 180 120" className={className} role="img" aria-label="Drapeau du Sénégal">
      <path d={d(0, 60)} fill="#00853F" />
      <path d={d(60, 120)} fill="#FDEF42" />
      <path d={d(120, 180)} fill="#E31B23" />
      <path
        d="M90 44 l4.7 14.5 h15.2 l-12.3 9 l4.7 14.5 l-12.3 -9 l-12.3 9 l4.7 -14.5 l-12.3 -9 h15.2 z"
        fill="#00853F"
      />
    </svg>
  );
}

// Globe terrestre stylisé (méridiens et parallèles).
export function Globe({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ill-globe" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#8FD3FF" />
          <stop offset=".55" stopColor="#2C7BE5" />
          <stop offset="1" stopColor="#0B3C91" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="url(#ill-globe)" />
      <g fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="1.4">
        <ellipse cx="60" cy="60" rx="22" ry="56" />
        <ellipse cx="60" cy="60" rx="44" ry="56" />
        <line x1="60" y1="4" x2="60" y2="116" />
        <ellipse cx="60" cy="60" rx="56" ry="18" />
        <line x1="4" y1="60" x2="116" y2="60" />
      </g>
      <path
        d="M46 34 c 8 -4, 18 -2, 22 6 c 2 6, -2 10, 2 16 c 4 8, 10 10, 6 20 c -4 10, -12 14, -16 10 c -4 -4, -2 -12, -8 -18 c -6 -6, -14 -4, -14 -14 c 0 -8, 2 -16, 8 -20 z"
        fill="#5CC85F"
        opacity=".9"
      />
    </svg>
  );
}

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
