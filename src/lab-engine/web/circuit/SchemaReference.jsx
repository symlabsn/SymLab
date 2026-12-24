// Schéma normalisé du montage attendu (symboles du programme de collège) : générateur,
// interrupteur, conducteur ohmique ou lampe, ampèremètre en série et voltmètre en dérivation.
const T = { stroke: '#1d2430', strokeWidth: 2.2, fill: 'none' };

function Appareil({ x, y, lettre }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} fill="#ffffff" stroke="#1d2430" strokeWidth={2.2} />
      <text x={x} y={y + 5.5} textAnchor="middle" className="sr-lettre">{lettre}</text>
    </g>
  );
}

function Resistance({ x, y, vertical = true }) {
  return vertical ? <rect x={x - 8} y={y - 22} width={16} height={44} fill="#ffffff" stroke="#1d2430" strokeWidth={2.2} /> : <rect x={x - 22} y={y - 8} width={44} height={16} fill="#ffffff" stroke="#1d2430" strokeWidth={2.2} />;
}

function Lampe({ x, y }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} fill="#ffffff" stroke="#1d2430" strokeWidth={2.2} />
      <path d={`M${x - 10} ${y - 10} L${x + 10} ${y + 10} M${x + 10} ${y - 10} L${x - 10} ${y + 10}`} {...T} />
    </g>
  );
}

export default function SchemaReference({ variante = 'ohm', dipole = 'R1' }) {
  const diviseur = variante === 'diviseur';
  const lampe = variante === 'lampe' || diviseur;
  return (
    <svg viewBox="0 0 380 210" className="sr" role="img" aria-label={diviseur ? 'Schéma : générateur, interrupteur et deux conducteurs ohmiques en série, voltmètre aux bornes de R2' : lampe ? 'Schéma : générateur, interrupteur, conducteur ohmique et lampe en série, voltmètre aux bornes de la lampe' : `Schéma : générateur, interrupteur, ampèremètre et conducteur ohmique ${dipole} en série, voltmètre aux bornes de ${dipole}`}>
      {/* boucle principale */}
      <path d="M40 40 H105 M135 40 H186 M214 40 H280 V78 M280 122 V170 H40 V113 M40 87 V40" {...T} />
      {/* générateur : plaque longue = borne +, plaque courte et épaisse = borne − */}
      <line x1={22} y1={92} x2={58} y2={92} stroke="#1d2430" strokeWidth={2.2} />
      <line x1={31} y1={106} x2={49} y2={106} stroke="#1d2430" strokeWidth={6} />
      <line x1={40} y1={87} x2={40} y2={92} {...T} />
      <line x1={40} y1={106} x2={40} y2={113} {...T} />
      <text x={64} y={92} className="sr-txt sr-plus">+</text>
      <text x={8} y={124} className="sr-txt">G</text>
      {/* interrupteur ouvert */}
      <circle cx={105} cy={40} r={3} fill="#1d2430" />
      <circle cx={135} cy={40} r={3} fill="#1d2430" />
      <line x1={105} y1={40} x2={131} y2={24} {...T} />
      <text x={112} y={62} className="sr-txt">K</text>
      {/* ampèremètre en série : le courant entre par A et sort par COM */}
      <Appareil x={200} y={40} lettre="A" />
      <text x={170} y={30} className="sr-mini">A</text>
      <text x={216} y={30} className="sr-mini">COM</text>
      {/* dipôle étudié */}
      {lampe ? (
        <>
          <Resistance x={280} y={100} />
          <text x={252} y={104} textAnchor="end" className="sr-txt">R1</text>
          {diviseur ? <Resistance x={160} y={170} vertical={false} /> : <Lampe x={160} y={170} />}
          <text x={160} y={198} textAnchor="middle" className="sr-txt">{diviseur ? 'R2' : 'L1'}</text>
          <path d="M130 170 V140 H146 M174 140 H190 V170" {...T} />
          <Appareil x={160} y={140} lettre="V" />
        </>
      ) : (
        <>
          <Resistance x={280} y={100} />
          <text x={252} y={104} textAnchor="end" className="sr-txt">{dipole}</text>
          <path d="M280 62 H336 V86 M336 114 V138 H280" {...T} />
          <circle cx={280} cy={62} r={3} fill="#1d2430" />
          <circle cx={280} cy={138} r={3} fill="#1d2430" />
          <Appareil x={336} y={100} lettre="V" />
          <text x={350} y={80} className="sr-mini">V</text>
          <text x={350} y={128} className="sr-mini">COM</text>
        </>
      )}
      {/* sens conventionnel du courant */}
      <path d="M150 40 l-8 -5 v10 z" fill="#d6332b" transform="translate(4 0)" />
      <text x={150} y={20} textAnchor="middle" className="sr-mini sr-courant">I</text>
    </svg>
  );
}
