'use client';
// Schémas d'observation : agent pathogène et cycle (vecteur ou œufs) pour chaque maladie.
export default function Observation({ maladie }) {
  if (maladie === 'paludisme')
    return (
      <svg viewBox="0 0 260 110" className="gf-schema" role="img" aria-label="Cycle du moustique et plasmodium dans le sang">
        {[
          ['œufs', 20],
          ['larve', 75],
          ['nymphe', 130],
          ['adulte', 185],
        ].map(([n, x], k) => (
          <g key={n}>
            {k === 0 && [0, 1, 2].map((i) => <ellipse key={i} cx={x + i * 7} cy="40" rx="3" ry="1.6" fill="#2b2b2b" />)}
            {k === 1 && <path d={`M${x - 6} 40 q 8 -6 16 0 q 6 4 12 0`} stroke="#2b2b2b" strokeWidth="2.5" fill="none" />}
            {k === 2 && <path d={`M${x} 34 a 8 8 0 1 1 0 12 l 10 4`} stroke="#2b2b2b" strokeWidth="2.5" fill="none" />}
            {k === 3 && (
              <g stroke="#2b2b2b" strokeWidth="1.5">
                <line x1={x - 10} y1="42" x2={x + 12} y2="34" strokeWidth="3" />
                <line x1={x} y1="38" x2={x - 6} y2="26" />
                <line x1={x + 2} y1="38" x2={x + 10} y2="27" />
                <line x1={x + 12} y1="34" x2={x + 20} y2="36" />
              </g>
            )}
            <text x={x + 8} y="62" textAnchor="middle" fontSize="8">
              {n}
            </text>
            {k < 3 && <text x={x + 34} y="44" fontSize="10">→</text>}
          </g>
        ))}
        <line x1="10" y1="72" x2="250" y2="72" stroke="#4f8fc0" strokeDasharray="3 2" />
        <text x="80" y="82" fontSize="7" fill="#4f8fc0">dans l’eau stagnante</text>
        <circle cx="215" cy="95" r="9" fill="#f2b0b0" stroke="#b04545" />
        <path d="M211 93 a 3 3 0 1 1 5 3" stroke="#5b2c83" strokeWidth="1.6" fill="none" />
        <text x="150" y="98" fontSize="7">plasmodium dans un globule rouge</text>
      </svg>
    );
  if (maladie === 'ascaridiase')
    return (
      <svg viewBox="0 0 260 110" className="gf-schema" role="img" aria-label="Ascaris adulte et maturation de l’œuf dans le sol">
        <path d="M15 40 C60 20 90 60 140 35" stroke="#e8b7b0" strokeWidth="7" fill="none" strokeLinecap="round" />
        <text x="75" y="62" textAnchor="middle" fontSize="8">ver adulte (plus de 20 cm), intestin</text>
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${175 + k * 50} 40)`}>
            <ellipse rx="14" ry="10" fill="#d9c08a" stroke="#7a5a2b" strokeWidth="2.5" />
            {k === 1 && <path d="M-6 0 q 4 -6 8 0 q 4 6 -2 4" stroke="#7a5a2b" strokeWidth="1.5" fill="none" />}
            <text y="24" textAnchor="middle" fontSize="7">
              {k ? 'œuf mûr (larve)' : 'œuf frais'}
            </text>
          </g>
        ))}
        <text x="200" y="44" fontSize="10">→</text>
        <text x="200" y="84" textAnchor="middle" fontSize="7">quelques semaines dans un sol humide</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 260 90" className="gf-schema" role="img" aria-label="Vibrion cholérique">
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(${50 + k * 70} 40) rotate(${k * 25 - 20})`}>
          <path d="M-12 0 C -6 -10 6 -10 12 -2" stroke="#1d4fa8" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M12 -2 q 10 8 18 -2 q 8 -8 16 0" stroke="#1d4fa8" strokeWidth="1.2" fill="none" />
        </g>
      ))}
      <text x="130" y="80" textAnchor="middle" fontSize="8">vibrions : bactéries en virgule, avec un flagelle (très fort grossissement)</text>
    </svg>
  );
}
