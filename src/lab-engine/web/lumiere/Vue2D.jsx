'use client';
// Vue 2D : schéma de la salle obscure, du trajet de la lumière ou du banc des récepteurs.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CLASSES, OBJETS, objetDe, recepteurDe } from '@/lab-engine/models/lumiere/modele';

const Texte = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
const Rayon = ({ p, c = '#e08a00', l = 0.09 }) => {
  const [a, b] = p.slice(-2);
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={`M${p.map((q) => q.join(' ')).join('L')}`} stroke={c} strokeWidth={l} fill="none" strokeLinejoin="round" />
      <path d="M0.24 0L-0.2 -0.2V0.2Z" transform={`translate(${m[0]} ${m[1]}) rotate(${r})`} fill={c} />
    </g>
  );
};
function Noir({ m, r }) {
  const o = objetDe(m.objet);
  const clair = m.plafond;
  return (
    <>
      <rect x="0.5" y="0.5" width="6.6" height="10" rx="0.3" fill={clair ? '#e9edf3' : '#0a0d13'} />
      {clair && <path d="M3.1 0.5h1.4l1.9 9.4h-5.2z" fill="#fff4cf" opacity="0.7" />}
      <rect x="1.4" y="8" width="4.8" height="0.5" rx="0.15" fill={clair ? '#8a6a48' : '#17120c'} />
      {r.visible && !clair && <circle cx="3.8" cy="6.3" r="2.4" fill="#ffc861" opacity="0.32" />}
      {(r.visible || !o) && <circle cx="3.8" cy="6.3" r="1.35" fill={clair ? '#ffffff' : '#ffe3a1'} stroke="#c9862a" strokeWidth="0.06" />}
      <Texte x={3.8} y={6.45} t={0.42} c={r.visible || clair ? '#16203a' : '#3a4453'} g={800}>{o ? (r.visible ? o.nom.split(' ')[0] : '?') : 'vide'}</Texte>
      <Texte x={3.8} y={9.7} c={clair ? '#16203a' : '#9fb0c8'}>{o ? (r.visible ? 'visible' : 'invisible') : 'choisis un objet'}</Texte>
      {CLASSES.map(([id, nom], i) => (
        <g key={id}>
          <rect x="7.5" y={0.5 + i * 3.4} width="8" height="3.1" rx="0.2" fill="#f2f6fb" stroke={['#2b9a56', '#e0a21c', '#3f78d8'][i]} strokeWidth="0.06" />
          <Texte x={7.8} y={1.1 + i * 3.4} a="start" t={0.4} g={800}>{nom}</Texte>
          {OBJETS.filter((x) => m.classement[x.id] === id).map((x, k) => (
            <Texte key={x.id} x={7.8 + (k % 2) * 3.9} y={1.75 + i * 3.4 + Math.floor(k / 2) * 0.5} a="start" t={0.36}>{x.nom}</Texte>
          ))}
        </g>
      ))}
    </>
  );
}
function Oeil({ m, r }) {
  const [T, B, O, W] = [[2.2, 7.2], [7.8, 7.6], [13.4, 7.2], [6.6, 1.9]];
  const directe = m.visee === 'balle' && m.carton !== 'avant';
  const eclairee = directe || m.visee === 'mur' || m.plafond;
  return (
    <>
      <rect width="16" height="12" fill={m.plafond ? '#eef2f7' : '#151b26'} />
      <rect x="3" y="1.2" width="8" height="0.6" fill="#ffffff" stroke="#9fb0c8" strokeWidth="0.05" />
      <Texte x={11.3} y={1.65} a="start" c={m.plafond ? '#16203a' : '#c9d6ea'}>mur blanc</Texte>
      <g transform={`rotate(${m.visee === 'mur' ? -50 : 4} 2.2 7.2)`}>
        <path d="M0.6 6.95h1.1l0.5 -0.25v1l-0.5 -0.25h-1.1z" fill="#6d7888" stroke="#c9d6ea" strokeWidth="0.05" />
      </g>
      <Texte x={1.9} y={8.6} c={m.plafond ? '#16203a' : '#c9d6ea'}>torche</Texte>
      <circle cx={B[0]} cy={B[1]} r="0.8" fill={eclairee ? (directe ? '#ffcf3a' : '#b58a1e') : '#242b36'} stroke="#8a6315" strokeWidth="0.06" />
      <Texte x={B[0]} y={9.1} c={m.plafond ? '#16203a' : '#c9d6ea'}>balle</Texte>
      <path d="M12.6 7.2c0.7 -0.8 1.6 -0.8 2.3 0c-0.7 0.8 -1.6 0.8 -2.3 0z" fill="#fff" stroke="#6f452a" strokeWidth="0.09" />
      <circle cx="13.3" cy="7.2" r="0.36" fill="#5a3216" />
      <circle cx="13.2" cy="7.2" r="0.16" fill="#000" />
      <Texte x={13.7} y={8.6} c={m.plafond ? '#16203a' : '#c9d6ea'}>œil</Texte>
      {m.trajets && (
        <>
          {m.visee === 'balle' && <Rayon p={[T, directe ? [7, 7.5] : [4.8, 7.35]]} />}
          {m.visee === 'mur' && <><Rayon p={[T, W]} /><Rayon p={[W, [7.55, 6.8]]} c="#f0c25a" l={0.06} /></>}
          {m.plafond && <Rayon p={[[9.4, 3], [8.2, 6.9]]} c="#f0c25a" l={0.06} />}
          {eclairee && <Rayon p={[[8.6, 7.5], m.carton === 'apres' ? [10.6, 7.38] : O]} c="#ff9d1f" l={directe ? 0.09 : 0.06} />}
        </>
      )}
      {m.carton === 'avant' && <rect x="4.8" y="6" width="0.16" height="2.6" fill="#000" stroke="#7b8794" strokeWidth="0.04" />}
      {m.carton === 'apres' && <rect x="10.6" y="6" width="0.16" height="2.6" fill="#000" stroke="#7b8794" strokeWidth="0.04" />}
      {(r.vue ? ['Balle vue : de la lumière', 'venant d’elle entre dans l’œil.'] : ['Balle non vue : aucune lumière', 'venant d’elle n’entre dans l’œil.']).map((t, i) => (
        <Texte key={t} x={0.5} y={10.7 + i * 0.6} a="start" c={m.plafond ? '#16203a' : '#ffd98a'} g={700}>{t}</Texte>
      ))}
    </>
  );
}
function Banc({ m, r }) {
  const rec = recepteurDe(m.recepteur);
  const x = 2.2 + m.d * 0.115;
  const notes = m.notes.filter((n) => n.id === m.recepteur);
  return (
    <>
      <path d="M2.2 3.6H13.7" stroke="#8b96a3" strokeWidth="0.14" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <path d={`M${2.2 + i * 1.15} 3.6v0.25`} stroke="#16203a" strokeWidth="0.05" />
          <Texte x={2.2 + i * 1.15} y={4.25} t={0.34}>{i * 10}</Texte>
        </g>
      ))}
      <Texte x={14.4} y={4.25} t={0.34}>cm</Texte>
      {m.lampe && <path d={`M${x} 2L2.2 1.2V2.8Z`} fill="#ffe08a" opacity="0.7" />}
      <circle cx={x} cy="2" r="0.45" fill={m.lampe ? '#ffd24a' : '#fff'} stroke="#16203a" strokeWidth="0.06" />
      <path d={`M${x} 2.45V3.6`} stroke="#16203a" strokeWidth="0.08" />
      <rect x="1.9" y="1.1" width="0.3" height="2.5" fill="#1c3f86" />
      <Texte x={0.5} y={0.8} a="start" g={800}>{rec.nom}</Texte>
      <Texte x={0.5} y={5.2} a="start">{`à ${m.d} cm : ${fr(r.E, 0)} lx, ${rec.grandeur} : ${r.texteV}`}</Texte>
      <rect x="0.5" y="5.7" width="10" height="5" rx="0.2" fill="#f2f6fb" stroke="#c9d6e6" strokeWidth="0.04" />
      {['d (cm)', 'E (lx)', rec.grandeur].map((t, i) => (
        <Texte key={t} x={0.9 + i * 2.6} y={6.3} a="start" t={0.36} c="#1553c1" g={800}>{t}</Texte>
      ))}
      {notes.slice(0, 8).map((n, i) => (
        <g key={n.E}>
          <Texte x={0.9} y={6.85 + i * 0.5} a="start" t={0.36}>{n.d}</Texte>
          <Texte x={3.5} y={6.85 + i * 0.5} a="start" t={0.36}>{fr(n.E, 0)}</Texte>
          <Texte x={6.1} y={6.85 + i * 0.5} a="start" t={0.36}>{n.id === 'lampadaire' ? (n.v ? 'allumé' : 'éteint') : fr(n.v, 2)}</Texte>
        </g>
      ))}
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = { noir: Noir, oeil: Oeil, recepteurs: Banc }[m.poste];
  return (
    <div className="fg2">
      <svg viewBox="0 0 16 12" className="gf-feuille" role="img" aria-label="Schéma du poste de travail">
        <rect width="16" height="12" fill="#fdfcf6" />
        <V m={m} r={r} />
      </svg>
    </div>
  );
}
