'use client';
// Dessins à plat : perspective cavalière de l'abri, mât vu de face et de dessus, coupe de la pastèque.
import { useStore } from 'zustand';
import { ABRI, DROITES, PLANS, R, SOMMETS, bouts, directionMat, rayonSection, sommetsPlan, surAbri } from '@/lab-engine/models/espace/modele';
import { fr } from '@/lab-engine/core/atelier';

const [ROUGE, BLEU, VERT, OR] = ['#d2422f', '#1f63c4', '#1f9d4d', '#c98a12'];
/** Perspective cavalière : les fuyantes montent vers la droite, deux fois plus courtes. */
const cav = ([x, y, z]) => [150 + (x + (y + ABRI.p / 2) * 0.55) * 26, 170 - (z + (y + ABRI.p / 2) * 0.42) * 34];
const CACHEES = ['AE', 'EF', 'EH'];

function Abri({ m, actions }) {
  const deux = m.poste === 'droites' || m.poste === 'orthogonale';
  return (
    <svg viewBox="0 0 320 210" className="gf-feuille" role="img" aria-label="Abri en perspective cavalière, points A à H">
      <rect width="320" height="210" fill="#fbf6ea" />
      {m.poste === 'faces' && PLANS.filter(([p]) => p === m.p1 || p === m.p2).map(([p]) => <polygon key={p} points={sommetsPlan(p).map((s) => cav(s).join()).join(' ')} fill={p === m.p1 ? ROUGE : BLEU} fillOpacity="0.28" />)}
      {DROITES.map((d) => {
        const [a, b] = bouts(d).map(cav);
        const c = deux && d === m.d1 ? ROUGE : deux && d === m.d2 ? BLEU : '#0a2257';
        const [vx, vy] = [b[0] - a[0], b[1] - a[1]];
        const k = c === '#0a2257' ? 0 : 0.22;
        return (
          <g key={d} role={deux ? 'button' : undefined} tabIndex={deux ? 0 : undefined} aria-label={deux ? `Choisir la droite ${d}` : undefined} onClick={() => deux && actions.choisirDroite(d)} onKeyDown={(e) => deux && e.key === 'Enter' && actions.choisirDroite(d)} style={{ cursor: deux ? 'pointer' : 'default' }}>
            <line x1={a[0] - vx * k} y1={a[1] - vy * k} x2={b[0] + vx * k} y2={b[1] + vy * k} stroke={c} strokeWidth={k ? 3 : d.length && (d === 'BD' || d === 'BG') ? 1.2 : 2} strokeDasharray={CACHEES.includes(d) ? '5 4' : undefined} />
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="transparent" strokeWidth="14" />
          </g>
        );
      })}
      {m.poste === 'diagonale' && <line x1={cav(SOMMETS.A)[0]} y1={cav(SOMMETS.A)[1]} x2={cav(SOMMETS.G)[0]} y2={cav(SOMMETS.G)[1]} stroke={OR} strokeWidth="3" />}
      {Object.entries(SOMMETS).map(([s, p]) => {
        const [x, y] = cav(p);
        return (
          <text key={s} x={x + (p[0] > 0 ? 10 : -10)} y={y + (p[2] ? -5 : 12)} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0a2257">
            {s}
          </text>
        );
      })}
    </svg>
  );
}
function Mat({ m, r }) {
  const u = directionMat(m.ix, m.iy);
  const vue = (x0, k, nom) => (
    <g key={nom}>
      <line x1={x0 - 45} x2={x0 + 45} y1="170" y2="170" stroke="#8a6a45" strokeWidth="3" />
      <line x1={x0} y1="170" x2={x0 + u[k] * 128} y2={170 - u[2] * 128} stroke="#0a2257" strokeWidth="4" strokeLinecap="round" />
      <line x1={x0} x2={x0} y1="40" y2="170" stroke="#94a3b8" strokeDasharray="4 4" />
      <text x={x0} y="192" textAnchor="middle" fontSize="11" fill="#475569">
        {nom}
      </text>
    </g>
  );
  const [cx, cy] = [262, 104];
  return (
    <svg viewBox="0 0 320 210" className="gf-feuille" role="img" aria-label={`Mât vu de face, de côté et de dessus, angle mesuré ${fr(r.angleMat)} degrés`}>
      <rect width="320" height="210" fill="#eaf4fb" />
      {vue(58, 0, 'vu de face')}
      {vue(158, 1, 'vu de côté')}
      <circle cx={cx} cy={cy} r="46" fill="#cfc7b8" />
      {[...m.mesures, { dir: m.dir, angle: null }].map((x, i) => {
        const [c, s] = [Math.cos((x.dir * Math.PI) / 180) * 46, Math.sin((x.dir * Math.PI) / 180) * 46];
        return (
          <g key={i}>
            <line x1={cx - c} y1={cy + s} x2={cx + c} y2={cy - s} stroke={x.angle === null ? BLEU : x.angle === 90 ? VERT : ROUGE} strokeWidth="2.500" />
            {x.angle !== null && (
              <text x={cx + c * 1.18} y={cy - s * 1.18 + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={x.angle === 90 ? VERT : ROUGE}>
                {`${fr(x.angle)}°`}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="4" fill="#0a2257" />
      <text x={cx} y="192" textAnchor="middle" fontSize="11" fill="#475569">
        droites du sol
      </text>
    </svg>
  );
}
function Pasteque({ m, r }) {
  const k = 5.4;
  const [cx, cy] = [140, 105];
  const [d, s] = [m.d * k, rayonSection(m.d) * k];
  const connu = m.coupee && (m.verdict?.juste || m.poste === 'tranche');
  return (
    <svg viewBox="0 0 320 210" className="gf-feuille" role="img" aria-label="Coupe de la pastèque : triangle O H M rectangle en H">
      <rect width="320" height="210" fill="#fbf6ea" />
      <circle cx={cx} cy={cy} r={R * k} fill="#f7c9c4" stroke="#3f7a35" strokeWidth="6" />
      <line x1={cx + d} x2={cx + d} y1="12" y2="198" stroke={BLEU} strokeDasharray="6 4" />
      <path d={`M${cx} ${cy}H${cx + d}`} stroke={ROUGE} strokeWidth="3" />
      <path d={`M${cx + d} ${cy}V${cy - s}`} stroke={VERT} strokeWidth="3" />
      <path d={`M${cx} ${cy}L${cx + d} ${cy - s}`} stroke={OR} strokeWidth="3" />
      {s > 12 && d > 12 && <path d={`M${cx + d - 9} ${cy}v-9h9`} fill="none" stroke="#0a2257" strokeWidth="1.500" />}
      {[[cx - 9, cy + 12, 'O', '#0a2257'], [cx + d + 10, cy + 13, 'H', '#0a2257'], [cx + d + 10, cy - s - 3, 'M', '#0a2257'], [cx + d / 2, cy + 16, `${fr(m.d)} cm`, ROUGE], [cx + d / 2 - 20, cy - s / 2 - 6, `${R} cm`, OR], [cx + d + 34, cy - s / 2, connu ? `${fr(r.section)} cm` : 'r = ?', VERT]].map(([x, y, t, c]) => (
        <text key={t} x={x} y={y} textAnchor="middle" fontSize="12" fontWeight="700" fill={c}>
          {t}
        </text>
      ))}
    </svg>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return <div className="fg2">{surAbri(m.poste) ? <Abri m={m} actions={actions} /> : m.poste === 'mat' ? <Mat m={m} r={r} /> : <Pasteque m={m} r={r} />}</div>;
}
