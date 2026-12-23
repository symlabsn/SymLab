'use client';
// Vue légère du jardin expérimental, selon la station : les quatre boîtes vues de dessus, la graine
// ouverte, ou les trois bacs vus en coupe (racines, tige, feuilles, fleurs, gousses, règle graduée).
// Tout se touche comme en 3D.
import { useStore } from 'zustand';
import { BOITES, germees, graines, texteBoite } from '@/lab-engine/models/germination/modele';
import * as J from '@/lab-engine/models/germination/jardin';
import GraineOuverte from './GraineOuverte';

const virgule = (x) => String(x).replace('.', ',');
const toucher = (label, fn) => ({ role: 'button', tabIndex: 0, 'aria-label': label, onClick: fn, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), fn()), style: { cursor: 'pointer' } });

function Germoir({ g, sel, actions }) {
  return (
    <svg viewBox="0 0 420 240" className="am-paillasse" role="group" aria-label={`Quatre boîtes de germination, jour ${g.jour}`}>
      <rect width="420" height="240" fill="#f1e4cf" />
      {[48, 96, 144, 192].map((y) => (
        <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="#dcc7a4" />
      ))}
      {BOITES.map((nom, i) => {
        const cx = 55 + i * 103;
        const b = g.boites[nom];
        const gs = graines(g, nom);
        return (
          <g key={nom} data-boite={nom} {...toucher(`Boîte ${nom} : ${texteBoite(b)}`, () => actions.choisirBoite(nom))}>
            <circle cx={cx} cy="110" r="47" fill={b.eau === 'sec' ? '#fdfaf1' : b.eau === 'noye' ? '#c3dcef' : '#eef4f8'} stroke={sel === `boite-${nom}` ? '#1553c1' : '#8aa3c0'} strokeWidth={sel === `boite-${nom}` ? 4 : 2} />
            {gs.map((s, k) => {
              const a = (k / gs.length) * Math.PI * 2;
              const x = cx + Math.cos(a) * 28;
              const y = 110 + Math.sin(a) * 28;
              const L = Math.min(40, s.longueur * 5);
              return (
                <g key={k}>
                  {s.germee && <path d={`M${x} ${y} q ${Math.cos(a) * L * 0.5} ${Math.sin(a) * L * 0.2} ${Math.cos(a + 0.6) * L} ${Math.sin(a + 0.6) * L}`} fill="none" stroke={s.verte ? '#3f8f3a' : '#e0cb6c'} strokeWidth="2.4" strokeLinecap="round" />}
                  <ellipse cx={x} cy={y} rx={s.gonflee ? 6 : 4.5} ry={s.gonflee ? 4.5 : 3.3} fill={b.etat === 'bouillies' ? '#b08a6a' : '#e9d6b0'} stroke="#8b5a2b" />
                  <circle cx={x} cy={y} r="1.3" fill="#231815" />
                </g>
              );
            })}
            {b.temperature === 'frigo' && (
              <>
                <rect x={cx - 50} y="59" width="100" height="102" rx="8" fill="#bfe3ff" opacity="0.4" stroke="#5d9cc9" />
                <text x={cx} y="52" textAnchor="middle" className="pv-dim">
                  5 °C
                </text>
              </>
            )}
            {b.lumiere === 'obscurite' && <path d={`M${cx - 48} 110 A48 48 0 0 1 ${cx + 48} 110 Z`} fill="#a87d4d" opacity="0.72" />}
            <text x={cx} y="182" textAnchor="middle" className="pv-titre">
              {nom}
            </text>
            <text x={cx} y="200" textAnchor="middle" className="pv-dim">
              {g.jour ? `${germees(g, nom)}/10 germées` : '10 graines'}
            </text>
          </g>
        );
      })}
      <text x="408" y="26" textAnchor="end" className="pv-titre">
        Jour {g.jour}
      </text>
    </svg>
  );
}

const SOLS = { sable: ['#e3c48e', '#cfa968'], terre: ['#7a4d2b', '#5e3a20'], terreau: ['#4a2f1e', '#33200f'] };
const Y0 = 262;
const K = 3.05;
/** Une plante vue de côté : 3,05 unités pour 1 cm, au-dessus comme au-dessous du sol. */
function Plante({ p, cx, recolte }) {
  const bouture = p.depart === 'bouture';
  const H = p.hauteur * K;
  const R = p.racines * K * 0.9;
  const vert = p.etiolee ? '#d9cf7a' : p.morte ? '#8a6a3c' : '#4c9a3f';
  const base = bouture ? Y0 - 26 : Y0;
  const n = Math.min(p.feuilles, 16);
  const penche = p.fane * 26;
  const tige = (t) => [cx + (bouture ? 5 : 0) + Math.sin(t * 2.4) * 4 + penche * t * t, base - H * t * (1 - 0.4 * p.fane)];
  return (
    <g pointerEvents="none">
      {p.racines > 0 &&
        Array.from({ length: bouture ? 5 : 1 }, (_, i) => {
          const s = bouture ? (i - 2) / 2 : 0;
          const y = bouture ? Y0 + 20 : Y0 + 8;
          return <path key={i} d={`M${cx} ${y} q ${s * R * 0.5} ${R * 0.35} ${s * R * 0.55} ${R * (1 - Math.abs(s) * 0.45)}`} fill="none" stroke="#f3e6c6" strokeWidth={bouture ? 1.7 : 2} strokeLinecap="round" />;
        })}
      {!bouture &&
        p.racines > 3 &&
        Array.from({ length: Math.min(12, Math.floor(p.racines / 2)) }, (_, i) => {
          const y = Y0 + 14 + (i * (R - 10)) / 12;
          const s = i % 2 ? 1 : -1;
          const L = Math.min(34, R * 0.5) * (1 - i / 16);
          return <path key={i} d={`M${cx} ${y} q ${s * L * 0.5} 2 ${s * L} 9`} fill="none" stroke="#f3e6c6" strokeWidth="1" />;
        })}
      {bouture ? (
        <g>
          <rect x={cx - 5} y={Y0 - 30} width="10" height="61" rx="3" fill={p.morte ? '#5f4a36' : '#a08a70'} stroke="#64523f" />
          {[-18, -4, 10, 22].map((y) => (
            <path key={y} d={`M${cx - 5} ${Y0 + y} q 5 3 10 0`} fill="none" stroke="#64523f" />
          ))}
        </g>
      ) : (
        p.hauteur < 3 && <ellipse cx={cx} cy={Y0 + 9} rx="7" ry="4.6" fill={p.morte ? '#4c3a26' : '#e9d6b0'} stroke="#8b5a2b" />
      )}
      {H > 0 && <polyline fill="none" stroke={vert} strokeWidth={bouture ? 3.4 : 3} strokeLinecap="round" points={[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => tige(t).join(',')).join(' ')} />}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = tige(n < 3 ? 0.98 : 0.28 + (0.72 * i) / (n - 1));
        const s = i % 2 ? 1 : -1;
        const L = p.etiolee ? 6 : 13 + 9 * Math.sin((Math.PI * (i + 1)) / (n + 1));
        const f = p.morte ? '#a07c45' : p.etiolee ? '#d6cc6a' : i % 3 ? '#3f8a3a' : '#57a449';
        return bouture ? (
          <g key={i} transform={`translate(${x} ${y}) rotate(${s * (62 - i * 2) + p.fane * s * 70})`}>
            <line x1="0" y1="0" x2="0" y2={-L * 0.7} stroke="#b0463c" strokeWidth="1.4" />
            {[-75, -38, 0, 38, 75].map((a) => (
              <ellipse key={a} cx="0" cy={-L * 0.5} rx={L * 0.13} ry={L * 0.5} fill={f} transform={`translate(0 ${-L * 0.7}) rotate(${a})`} />
            ))}
          </g>
        ) : (
          <g key={i} transform={`translate(${x} ${y}) rotate(${s * (66 - i * 2) + p.fane * s * 70})`}>
            <line x1="0" y1="0" x2="0" y2={-L * 0.6} stroke={vert} strokeWidth="1.4" />
            {(i < 2 ? [0] : [-70, 0, 70]).map((a) => (
              <path key={a} d={`M0 0 Q ${L * 0.42} ${-L * 0.35} 0 ${-L} Q ${-L * 0.42} ${-L * 0.35} 0 0 Z`} fill={f} transform={`translate(0 ${-L * 0.6}) rotate(${a})`} />
            ))}
          </g>
        );
      })}
      {!recolte &&
        Array.from({ length: Math.min(6, p.gousses) }, (_, i) => {
          const [x, y] = tige(0.55 + i * 0.08);
          return <path key={i} d={`M${x} ${y} q ${(i % 2 ? 1 : -1) * 9} 6 ${(i % 2 ? 1 : -1) * 12} 34`} fill="none" stroke={p.maturite > 0.9 ? '#cda764' : '#6fae4d'} strokeWidth="4" strokeLinecap="round" />;
        })}
      {!recolte &&
        Array.from({ length: Math.min(6, p.fleurs) }, (_, i) => {
          const [x, y] = tige(0.7 + i * 0.06);
          const s = i % 2 ? 1 : -1;
          return (
            <g key={i}>
              <ellipse cx={x + s * 11} cy={y - 7} rx="6" ry="5" fill="#cdb2e4" stroke="#8f6cb5" />
              <circle cx={x + s * 11} cy={y - 5} r="1.8" fill="#f2e08a" />
            </g>
          );
        })}
    </g>
  );
}

function Bacs({ jd, sel, actions }) {
  return (
    <svg viewBox="0 0 420 390" className="am-paillasse" role="group" aria-label={`Trois bacs vus en coupe, jour ${jd.jour}`}>
      <defs>
        <linearGradient id="gm-ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcecf9" />
          <stop offset="1" stopColor="#f8f3e6" />
        </linearGradient>
        {Object.entries(SOLS).map(([k, [a, b]]) => (
          <pattern key={k} id={`gm-sol-${k}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill={a} />
            <circle cx="3" cy="4" r="1.2" fill={b} />
            <circle cx="10" cy="9" r="1.6" fill={b} />
            <circle cx="6" cy="12" r="0.8" fill={b} />
          </pattern>
        ))}
      </defs>
      <rect width="420" height="390" fill="url(#gm-ciel)" />
      {J.BACS.map((n, i) => {
        const b = jd.bacs[n];
        const p = J.planteBac(jd, n);
        const x = 14 + i * 135;
        const cx = x + 66;
        const choisi = sel === `bac-${n}`;
        return (
          <g key={n} data-bac={n} {...toucher(`Bac ${n} : ${J.texteBac(b)}, ${p.stade}`, () => actions.choisirBac(n))}>
            <rect x={x} y="24" width="122" height="350" fill="transparent" />
            <rect x={x + 2} y={Y0 - 60 * K} width="14" height={60 * K} fill="#f3e3b8" stroke="#b79a5c" />
            {[0, 10, 20, 30, 40, 50, 60].map((c) => (
              <g key={c}>
                <line x1={x + 2} x2={x + 9} y1={Y0 - c * K} y2={Y0 - c * K} stroke="#5b4a26" />
                {c > 0 && (
                  <text x={x + 19} y={Y0 - c * K + 3} className="pv-dim" fontSize="8">
                    {c}
                  </text>
                )}
              </g>
            ))}
            <rect x={x} y={Y0 - 8} width="122" height="106" rx="3" fill="#a87a4a" stroke={choisi ? '#1553c1' : '#6e4a26'} strokeWidth={choisi ? 4 : 2} />
            <rect x={x + 6} y={Y0} width="110" height="92" fill={`url(#gm-sol-${b.substrat})`} />
            {b.arrosage === 'exces' && <rect x={x + 6} y={Y0 - 5} width="110" height="97" fill="#5d9cc9" opacity="0.4" />}
            <Plante p={p} cx={cx} recolte={jd.recolte[n]} />
            {b.eclairement === 'ombre' && <rect x={x - 2} y="34" width="126" height="9" rx="2" fill="#35543c" opacity="0.7" />}
            {b.eclairement === 'obscurite' && <rect x={x + 18} y={Y0 - 108} width="98" height="102" fill="#a87d4d" opacity={choisi ? 0.25 : 0.8} stroke="#7d5a33" />}
            <text x={cx} y="374" textAnchor="middle" className="pv-titre">
              Bac {n}
            </text>
            <text x={cx} y="386" textAnchor="middle" className="pv-dim">
              {p.hauteur ? `${virgule(p.hauteur)} cm` : J.DEPART[b.depart].court}
            </text>
          </g>
        );
      })}
      <text x="408" y="18" textAnchor="end" className="pv-titre">
        Jour {jd.jour}
      </text>
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const station = useStore(store, (s) => s.extra?.station ?? 'germoir');
  if (station === 'jardin') return <Bacs jd={g.jardin} sel={sel} actions={actions} />;
  if (station === 'graine' && g.grainOuverte)
    return (
      <div className="gm-plan-graine">
        <GraineOuverte vues={g.partiesVues} onPartie={actions.partie} />
      </div>
    );
  return <Germoir g={g} sel={sel} actions={actions} />;
}
