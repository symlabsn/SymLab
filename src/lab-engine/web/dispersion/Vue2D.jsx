'use client';
// Vue 2D : prisme vu de dessus, disque, objets sous la lampe, géométrie de l'arc-en-ciel.
import { useStore } from 'zustand';
import { ARC, COULEURS, LUMIERES, OBJETS, SOMMETS, ZB, dansLePrisme, goutte, melange, parait, raies, rvb, sommetArc, traverser } from '@/lab-engine/models/dispersion/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Fl, T } from '../lentilles/Vue2D';

const srgb = (v) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
export const css = (c) => `rgb(${c.map((v) => srgb(Math.min(1, Math.max(0, v)))).join(',')})`;
const RAD = Math.PI / 180;
const NOMS = { blanche: '#fff7e0', laser: css(rvb(650)), sodium: css(rvb(589)) };

function Prisme({ m, r }) {
  const [cx, cy, k] = [5.4, 3.9, 2.5];
  const P = ([x, z]) => [cx + x * k, cy - z * k];
  // La déviation se fait vers le bas de la figure, comme dans le cahier.
  const y0 = cy - ZB * k;
  const e = P(dansLePrisme(m.i, 660).entree);
  const l = raies(m).filter((x, n, t) => t.length < 60 || n % 4 === 0);
  const c0 = m.filtre === 'aucun' ? NOMS[m.source] : { rouge: '#ff3b2a', vert: '#2bd04a', bleu: '#3a6cff' }[m.filtre];
  return (
    <>
      <rect width="16" height="10" fill="#141a26" />
      <rect x="0.2" y={y0 - 0.6} width="1.5" height="1.2" rx="0.15" fill="#454f63" />
      <T x={0.95} y={y0 + 1.1} c="#dfe7f5">lampe</T>
      <path d={`M1.7 ${y0}H${m.filtre === 'aucun' ? e[0] : 2.8}`} stroke={NOMS[m.source]} strokeWidth="0.09" />
      {m.filtre !== 'aucun' && (
        <>
          {l.length > 0 && <path d={`M2.8 ${y0}H${e[0]}`} stroke={c0} strokeWidth="0.09" />}
          <rect x="2.7" y={y0 - 0.55} width="0.2" height="1.1" fill={c0} opacity="0.85" />
          <T x={2.8} y={y0 + 1.1} c="#dfe7f5">filtre</T>
        </>
      )}
      <path d={`M${SOMMETS(m.i).map((p) => P(p).join(' ')).join('L')}Z`} fill="#bfe3f5" fillOpacity="0.2" stroke="#cdeafa" strokeWidth="0.05" />
      {l.map((x) => {
        const t = traverser(m.i, x);
        const d = dansLePrisme(m.i, x);
        const [a, b] = [P(d.entree), P(d.sortie)];
        const L = 6.4;
        return <path key={x} d={`M${a.join(' ')}L${b.join(' ')}${t ? `l${L * Math.cos(t.D * RAD)} ${L * Math.sin(t.D * RAD)}` : ''}`} stroke={css(rvb(x))} strokeWidth="0.06" strokeOpacity="0.85" fill="none" />;
      })}
      {/* normale à la face d'entrée et angle d'incidence */}
      <path d={`M${e[0]} ${e[1]}l${-1.6 * Math.cos(m.i * RAD)} ${-1.6 * Math.sin(m.i * RAD)}`} stroke="#ffd23a" strokeWidth="0.04" strokeDasharray="0.14 0.1" />
      <path d={`M${e[0] - 0.9} ${e[1]}A0.9 0.9 0 0 1 ${e[0] - 0.9 * Math.cos(m.i * RAD)} ${e[1] - 0.9 * Math.sin(m.i * RAD)}`} stroke="#ffd23a" strokeWidth="0.05" fill="none" />
      <T x={e[0] - 1.5} y={e[1] - 0.45} c="#ffd23a">{`i = ${m.i}°`}</T>
      <T x={15.7} y={0.8} a="end" c="#ffffff" t={0.44}>{r.spectre.length ? `${r.spectre.length} couleur${r.spectre.length > 1 ? 's' : ''} : ${r.spectre.join(', ')}` : 'aucune lumière ne sort vers l’écran'}</T>
      {r.deviation !== null && <T x={15.7} y={1.5} a="end" c="#ffd23a" t={0.44}>{`${m.visee} dévié de ${fr(r.deviation, 1)}°`}</T>}
      {r.spectre.map((id, n) => (
        <rect key={id} x={9.2 + n * 0.9} y={2} width="0.9" height="0.7" fill={css(rvb(COULEURS.find((c) => c.id === id).lambda))} stroke={id === m.visee ? '#ffffff' : 'none'} strokeWidth="0.08" />
      ))}
    </>
  );
}
const SECT = ['#e5231b', '#f47b16', '#f8d90f', '#22a63a', '#1f8fe0', '#2c3fb0', '#7a2a9e'];
function Newton({ m }) {
  const [cx, cy, R] = [5, 5, 3.8];
  const p = (a, d = R) => `${cx + d * Math.cos(a)} ${cy + d * Math.sin(a)}`;
  const u = melange(m.vitesse);
  return (
    <>
      <rect width="16" height="10" fill="#eef3fb" />
      {SECT.map((c, k) => <path key={c} d={`M${cx} ${cy}L${p((k * 2 * Math.PI) / 7)}A${R} ${R} 0 0 1 ${p(((k + 1) * 2 * Math.PI) / 7)}Z`} fill={c} />)}
      <circle cx={cx} cy={cy} r={R} fill="#f2f1ec" opacity={u} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#5b6b86" strokeWidth="0.1" />
      <circle cx={cx} cy={cy} r="0.25" fill="#5b6b86" />
      <T x={12.2} y={3.6} t={0.55}>{`${m.vitesse} tours par seconde`}</T>
      <T x={12.2} y={4.6} t={0.46} c="#1553c1">{`On voit : ${parait(m.vitesse)}`}</T>
      <T x={12.2} y={6} t={0.36} g={500}>L’œil garde une image</T>
      <T x={12.2} y={6.5} t={0.36} g={500}>environ 0,06 s : pendant ce temps,</T>
      <T x={12.2} y={7} t={0.36} g={500}>{`le disque fait ${fr(m.vitesse * 0.06, 2)} tour.`}</T>
    </>
  );
}
const FORMES = {
  tomate: (c) => <path d="M0 -0.5C0.9 -0.8 1 0.6 0 0.65C-1 0.6 -0.9 -0.8 0 -0.5Z" fill={c[0]} />,
  citron: (c) => <path d="M-0.95 0C-0.6 -0.75 0.6 -0.75 0.95 0C0.6 0.75 -0.6 0.75 -0.95 0Z" fill={c[0]} />,
  feuille: (c) => <path d="M-1 0.3C-0.5 -0.6 0.5 -0.6 1 -0.3C0.6 0.5 -0.4 0.7 -1 0.3Z" fill={c[0]} />,
  pagne: (c) => <path d="M-0.7 -0.7H0.7L0.85 0.75H-0.85Z" fill={c[0]} />,
  drapeau: (c) => c.map((x, k) => <rect key={k} x={-0.9 + k * 0.6} y="-0.6" width="0.6" height="1.2" fill={x} />),
};
function Objets({ m, actions }) {
  const L = LUMIERES[m.lumiere].c;
  return (
    <>
      <rect width="16" height="10" fill="#0d1017" />
      <path d="M7.4 0.2H8.6L15.6 9.8H0.4Z" fill={css(L)} opacity="0.12" />
      <rect x="7.2" y="0" width="1.6" height="0.5" rx="0.1" fill="#6b778c" />
      <T x={8} y={1.15} c="#ffffff" t={0.44}>{`lumière ${LUMIERES[m.lumiere].nom}`}</T>
      {Object.entries(OBJETS).map(([id, o], k) => {
        const [x, y] = k < 4 ? [2.4 + k * 3.7, 3.4] : [4.2 + (k - 4) * 3.8, 6.9];
        const c = o.renvoie.map((v) => css(v.map((q, j) => q * L[j])));
        return (
          <g key={id} role="button" tabIndex={0} aria-label={o.nom} onClick={() => actions.objet(id)} onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && actions.objet(id)} style={{ cursor: 'pointer' }}>
            <rect x={x - 1.6} y={y - 1.3} width="3.2" height="3.1" rx="0.2" fill="#ffffff" fillOpacity={m.objet === id ? 0.12 : 0.03} stroke={m.objet === id ? '#ffd23a' : '#33405a'} strokeWidth="0.06" />
            <g transform={`translate(${x} ${y})`} stroke="#5b6b86" strokeWidth="0.03">{(FORMES[id] ?? FORMES.pagne)(c)}</g>
            <T x={x} y={y + 1.45} c="#dfe7f5" t={0.34}>{o.nom}</T>
          </g>
        );
      })}
    </>
  );
}
function Arc({ m, r }) {
  const h = m.soleil * RAD;
  const [ox, oy] = [4.6, 8.4];
  const R = 6.6;
  const dir = (a, l = R) => [ox + l * Math.cos(a), oy - l * Math.sin(a)];
  const b = (ARC.rouge - m.soleil) * RAD;
  const G = dir(Math.max(0.03, b));
  const { points } = goutte(1.331);
  const g = (p) => [13.6 + p[0] * 0.95, 2.1 - p[1] * 0.95];
  const [a1, a2, a3] = points.map(g);
  return (
    <>
      <rect width="16" height="8.4" fill={m.pluie ? '#b9c7d6' : '#cfe6f7'} />
      <rect y="8.4" width="16" height="1.6" fill="#c9b27a" />
      {/* rayons du Soleil, tous parallèles */}
      {[0, 1, 2].map((k) => {
        const y = 1.2 + k * 1.6;
        return <Fl key={k} a={[0.3, y]} b={[0.3 + 2.4 * Math.cos(h), y + 2.4 * Math.sin(h)]} c="#e08a00" />;
      })}
      <T x={0.3} y={0.7} a="start" c="#b45309">{`Soleil à ${m.soleil}° de hauteur`}</T>
      {m.pluie && Array.from({ length: 60 }, (_, k) => <path key={k} d={`M${9 + ((k * 0.73) % 6.6)} ${3.6 + ((k * 1.37) % 4.4)}v0.24`} stroke="#4b7ea8" strokeWidth="0.05" />)}
      {/* axe : prolongement de la lumière du Soleil au-delà de l'observateur */}
      <path d={`M${ox} ${oy}L${dir(-h, 2).join(' ')}`} stroke="#b45309" strokeWidth="0.05" strokeDasharray="0.2 0.14" />
      {m.regard === 'oppose' && m.pluie && (
        <>
          <path d={`M${G.join(' ')}L${ox} ${oy - 0.9}`} stroke={r.arc ? '#d92d20' : '#8a93a5'} strokeWidth="0.08" strokeDasharray={r.arc ? undefined : '0.2 0.14'} />
          {r.arc && <path d={`M${dir(b, R).join(' ')}L${ox} ${oy - 0.9}`} stroke="#d92d20" strokeWidth="0.03" />}
          <T x={0.4} y={9.35} a="start" c={r.arc ? '#b42318' : '#475569'} t={0.44}>{r.arc ? `sommet : 42° − ${m.soleil}° = ${fr(sommetArc(m.soleil), 0)}°` : `42° < ${m.soleil}° : pas d’arc`}</T>
        </>
      )}
      <g transform={`translate(${ox} ${oy}) scale(${m.regard === 'soleil' ? -1 : 1} 1)`}>
        <circle cx="0" cy="-1.05" r="0.24" fill="#3b2415" />
        <path d="M-0.28 -0.1L-0.2 -0.8H0.2L0.28 -0.1Z" fill="#1553c1" />
        <path d="M0.2 -1.05l0.14 0.03l-0.14 0.06z" fill="#3b2415" />
      </g>
      {/* trajet dans une goutte */}
      <rect x="10.6" y="0.3" width="5.1" height="3.5" rx="0.2" fill="#0f2f57" />
      <circle cx="13.6" cy="2.1" r="0.95" fill="#6db4e0" />
      <path d={`M10.7 ${a1[1]}L${a1.join(' ')}`} stroke="#ffffff" strokeWidth="0.06" />
      <path d={`M${a1.join(' ')}L${a2.join(' ')}L${a3.join(' ')}l${-1.9 * Math.cos(ARC.rouge * RAD)} ${1.9 * Math.sin(ARC.rouge * RAD)}`} stroke="#ff4a3a" strokeWidth="0.06" fill="none" />
      <T x={10.8} y={0.85} a="start" c="#ffffff" t={0.34}>dans une goutte</T>
      <T x={10.8} y={2.5} a="start" c="#ff9a8f" t={0.38}>42°</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Dessin = { prisme: Prisme, newton: Newton, objets: Objets, arc: Arc }[m.poste];
  const label = { prisme: 'Prisme vu de dessus et rayons colorés', newton: 'Disque de Newton', objets: 'Objets sous la lampe colorée', arc: 'Observateur, Soleil et gouttes de pluie' }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 10" className="gf-feuille" role="img" aria-label={label}>
        <Dessin m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
