'use client';
// Vue 2D : le schéma normalisé du montage posé sur la table, avec les mêmes bornes à toucher.
import { useStore } from 'zustand';
import { OBJETS, affiche, bancDe, bornesDe, dipoleDe, nomBorne, objetDe } from '@/lab-engine/models/electricite/modele';
import { PLACES, couleurFil, estGauche, trajet } from './geometrie';

const ENCRE = '#16203a';
const DEMI = 0.72;
const X = (x) => 5.55 + x * 1.52;
const Y = (z) => 5.3 + z * 2.05;
const Texte = ({ x, y, t = 0.4, a = 'middle', c = ENCRE, g = 700, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g} style={{ pointerEvents: 'none' }}>
    {children}
  </text>
);
const trait = { stroke: ENCRE, strokeWidth: 0.075, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
/** Symbole normalisé, centré, bornes en ±DEMI. */
function Symbole({ d, m, r }) {
  const [x, y] = [X(PLACES[d][0]), Y(PLACES[d][1])];
  const L = DEMI * 1.52;
  const s = m.inverse ? -1 : 1;
  const eclat = r.eclat[d] ?? 0;
  const patte = (e) => <path d={`M${x - L} ${y}H${x - e}M${x + e} ${y}H${x + L}`} {...trait} />;
  if (d === 'P')
    return (
      <g>
        {patte(0.12)}
        <path d={`M${x - 0.12 * s} ${y - 0.62}V${y + 0.62}`} {...trait} />
        <path d={`M${x + 0.12 * s} ${y - 0.32}V${y + 0.32}`} {...trait} strokeWidth="0.17" />
        <Texte x={x - 0.55 * s} y={y - 0.35} t={0.5}>+</Texte>
        <Texte x={x + 0.55 * s} y={y - 0.35} t={0.5}>−</Texte>
        <Texte x={x} y={y + 1.1}>4,5 V</Texte>
      </g>
    );
  if (d === 'K')
    return (
      <g>
        {patte(0.45)}
        <circle cx={x - 0.45} cy={y} r="0.09" fill={ENCRE} />
        <circle cx={x + 0.45} cy={y} r="0.09" fill={ENCRE} />
        <path d={`M${x - 0.45} ${y}L${x + 0.45} ${m.ferme ? y : y - 0.55}`} {...trait} strokeWidth="0.1" />
        <Texte x={x} y={y - 0.8}>K</Texte>
      </g>
    );
  if (d === 'X')
    return (
      <g>
        {patte(0.85)}
        <rect x={x - 0.85} y={y - 0.36} width="1.7" height="0.72" fill="#fff" stroke={ENCRE} strokeWidth="0.06" strokeDasharray="0.18 0.1" />
        <Texte x={x} y={y + 0.12} t={0.32}>{m.objet ? objetDe(m.objet).nom : 'objet ?'}</Texte>
      </g>
    );
  if (d === 'D')
    return (
      <g>
        {patte(0.3)}
        <path d={`M${x - 0.3} ${y - 0.35}V${y + 0.35}L${x + 0.3} ${y}ZM${x + 0.3} ${y - 0.35}V${y + 0.35}`} {...trait} fill={r.del ? '#ff5a4a' : '#fff'} />
        {[0, 0.28].map((e) => (
          <path key={e} d={`M${x + 0.05 + e} ${y - 0.5}l0.3 -0.36m-0.17 0.04l0.17 -0.04l0.0 0.18`} {...trait} stroke={r.del ? '#d23a2e' : ENCRE} strokeWidth="0.05" />
        ))}
        <Texte x={x} y={y + 0.85}>{r.del ? 'DEL allumée' : 'DEL éteinte'}</Texte>
      </g>
    );
  const vissee = !m.devisse.includes(d);
  return (
    <g>
      {patte(0.45)}
      {d !== 'M' && eclat > 0 && <circle cx={x} cy={y} r={0.55 + 0.35 * eclat} fill="#ffe08a" opacity="0.6" />}
      {vissee && <circle cx={x} cy={y} r="0.45" fill={eclat ? '#ffd24a' : '#fff'} stroke={ENCRE} strokeWidth="0.075" />}
      {d === 'M' ? <Texte x={x} y={y + 0.17} t={0.5}>M</Texte> : vissee && <path d={`M${x - 0.32} ${y - 0.32}l0.64 0.64m0 -0.64l-0.64 0.64`} {...trait} />}
      <Texte x={x} y={y - 0.85}>{d === 'M' ? (r.moteur ? `tourne ${r.moteur > 0 ? '↻' : '↺'}` : 'arrêté') : `${d === 'L1' ? 'L₁' : 'L₂'}${vissee ? '' : ' dévissée'}`}</Texte>
    </g>
  );
}
function Fil2D({ f, i, m, r, actions }) {
  const pts = trajet(f, m.banc, DEMI).map(([x, z]) => [X(x), Y(z)]);
  const d = `M${pts.map((p) => p.join(' ')).join('L')}`;
  const I = r.fils[f.id] ?? 0;
  let [k, l] = [0, 0];
  pts.slice(1).forEach((p, j) => {
    const n = Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]);
    if (n > l) [k, l] = [j, n];
  });
  const [p, q] = [pts[k], pts[k + 1]];
  const amp = m.amp.fil === f.id;
  const au = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const [cx, cy] = au(0.5);
  const [fx, fy] = au(amp ? 0.82 : 0.5);
  const angle = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI + (I < 0 ? 180 : 0);
  return (
    <g role="button" tabIndex={0} aria-label="Fil : y placer l’ampèremètre" onClick={() => actions.toucherFil(f.id)} onKeyDown={(e) => e.key === 'Enter' && actions.toucherFil(f.id)} style={{ cursor: 'pointer' }}>
      <path d={d} stroke="transparent" strokeWidth="0.5" fill="none" />
      <path d={d} stroke={couleurFil(f, i, m.inverse)} strokeWidth="0.09" fill="none" strokeLinejoin="round" />
      {m.fleches && Math.abs(I) > 1e-3 && <path d="M0.2 0L-0.16 -0.17V0.17Z" transform={`translate(${fx} ${fy}) rotate(${angle})`} fill="#e08a00" />}
      {amp && (
        <>
          <circle cx={cx} cy={cy} r="0.42" fill="#fff" stroke={ENCRE} strokeWidth="0.075" />
          <Texte x={cx} y={cy + 0.17} t={0.48}>A</Texte>
        </>
      )}
    </g>
  );
}
function Volt2D({ m }) {
  const d = m.volt.dipole;
  if (!d) return null;
  const [x, y] = [X(PLACES[d][0]), Y(PLACES[d][1])];
  const L = DEMI * 1.52;
  const h = PLACES[d][1] < 0 ? -1.75 : 1.65;
  return (
    <g>
      <path d={`M${x - L} ${y}V${y + h}H${x + L}V${y}`} {...trait} strokeWidth="0.05" stroke="#1553c1" />
      <circle cx={x} cy={y + h} r="0.42" fill="#fff" stroke="#1553c1" strokeWidth="0.075" />
      <Texte x={x} y={y + h + 0.17} t={0.48} c="#1553c1">V</Texte>
    </g>
  );
}
function Carnet({ m }) {
  const lignes =
    m.banc === 'essai'
      ? OBJETS.filter((o) => m.classement[o.id]).map((o) => [o.nom, m.classement[o.id]])
      : m.carnet
          .filter((k) => (m.banc === 'deux' ? ['serie', 'derivation'].includes(k.nature) : k.nature === 'simple'))
          .slice(-10)
          .map((k) => [`${k.nature === 'serie' ? 'série, ' : k.nature === 'derivation' ? 'dériv., ' : ''}${k.nom.replace('branche ', '')}`, `${affiche(k.v, k.type === 'I' ? 3 : 2)} ${k.type === 'I' ? 'A' : 'V'}`]);
  return (
    <g>
      <rect x="11.05" y="2" width="4.7" height="8.3" rx="0.2" fill="#f2f6fb" stroke="#c9d6e6" strokeWidth="0.04" />
      <Texte x={13.4} y={2.6} t={0.4} c="#1553c1">{m.banc === 'essai' ? 'Classement' : 'Carnet'}</Texte>
      {lignes.map(([a, b], i) => (
        <g key={a + i}>
          <Texte x={11.25} y={3.35 + i * 0.68} t={0.31} a="start" g={500}>{a}</Texte>
          <Texte x={15.6} y={3.35 + i * 0.68} t={0.33} a="end">{b}</Texte>
        </g>
      ))}
      {!lignes.length && <Texte x={13.4} y={5.4} t={0.34} g={500}>rien de noté</Texte>}
    </g>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const { dipoles, nom } = bancDe(m.banc);
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label={`Schéma normalisé : ${nom}`}>
        <rect width="16" height="12" fill="#fdfcf6" />
        {dipoles.map((d) => (
          <Symbole key={d} {...{ d, m, r }} />
        ))}
        {m.cables[m.banc].map((f, i) => (
          <Fil2D key={f.id} {...{ f, i, m, r, actions }} />
        ))}
        <Volt2D m={m} />
        {dipoles.flatMap(bornesDe).map((b) => {
          const d = dipoleDe(b);
          const [x, y] = [X(PLACES[d][0] + (estGauche(b) ? -DEMI : DEMI)), Y(PLACES[d][1])];
          return (
            <g key={b} role="button" tabIndex={0} aria-label={nomBorne(b, m.inverse)} data-borne={b} onClick={() => actions.borne(b)} onKeyDown={(e) => e.key === 'Enter' && actions.borne(b)} style={{ cursor: 'pointer' }}>
              <circle cx={x} cy={y} r="0.42" fill="transparent" />
              <circle cx={x} cy={y} r={m.borne === b ? 0.24 : 0.15} fill={m.borne === b ? '#ffcf3a' : '#fff'} stroke={m.borne ? '#1553c1' : ENCRE} strokeWidth="0.06" />
            </g>
          );
        })}
        <Carnet m={m} />
        <Texte x={0.5} y={11.4} a="start" g={600}>
          {r.court ? 'Court-circuit : retire le fil qui relie directement les bornes de la pile !' : m.borne ? `Fil depuis la ${nomBorne(m.borne, m.inverse)} : touche une autre borne` : `${nom}${m.amp.fil ? ` ; I : ${r.ampere.texte} ${r.ampere.unite}` : ''}${m.volt.dipole ? ` ; U : ${r.volt.texte} V` : ''}`}
        </Texte>
      </svg>
    </div>
  );
}
