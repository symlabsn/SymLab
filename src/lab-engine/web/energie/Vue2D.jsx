'use client';
// Vue 2D : barres d'énergie pendant la chute, diagramme de flux de la chaîne, consommation de la maison.
import { useStore } from 'zustand';
import { APPAREILS, OBJETS, RECEPTEURS, SOURCES, TRANCHES } from '@/lab-engine/models/energie/modele';
import { joules, pourcent } from '@/lab-engine/models/energie/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { T } from '../lentilles/Vue2D';

const C = { Ep: '#2f6fe0', Ec: '#e8781a', Q: '#c9253a', chimique: '#8a4fd0', lumineuse: '#c98f00', cinétique: '#0e8f86', électrique: '#2f6fe0', thermique: '#d8452b', chaleur: '#d8452b' };

function Chute({ m, r }) {
  const c = r.chute;
  const y = (h) => 9 - h * 0.76;
  const barre = (x, nom, v, k) => (
    <g key={nom}>
      <rect x={x} y="2.1" width="1" height="3.6" fill="#eef2f9" stroke="#8a96ab" strokeWidth="0.04" />
      <rect x={x} y={5.7 - (3.6 * v) / c.depart} width="1" height={(3.6 * v) / c.depart} fill={C[k]} />
      <T x={x + 0.5} y={6.25} c={C[k]} t={0.4}>{nom}</T>
      <T x={x + 0.5} y={1.85} c={C[k]} t={0.4}>{joules(v)}</T>
    </g>
  );
  return (
    <>
      <rect x="0.4" y="9" width="5.6" height="0.35" fill="#dcc08a" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x="1.2" y={y(i + 1)} width="0.34" height="0.76" fill={i % 2 ? '#d23a2e' : '#ffffff'} stroke="#5b6b86" strokeWidth="0.03" />
          <T x={1.05} y={y(i + 1) + 0.12} a="end" t={0.32} g={600}>{i + 1}</T>
        </g>
      ))}
      <path d={`M1.54 ${y(m.hauteur) - 0.45}H2.6`} stroke="#3b4557" strokeWidth="0.1" />
      <path d={`M2.6 ${y(m.hauteur)}V${y(m.y)}`} stroke="#8a96ab" strokeWidth="0.05" strokeDasharray="0.15 0.12" />
      <circle cx="2.6" cy={y(m.y) - 0.22} r="0.24" fill={{ mangue: '#e98a1f', coco: '#7a4b26', seau: '#c0392b' }[m.objet]} stroke="#3a2514" strokeWidth="0.04" />
      {c.v > 0.3 && (
        <>
          <path d={`M3.2 ${y(m.y) - 0.5}v${c.v * 0.09}`} stroke="#0f9d58" strokeWidth="0.09" />
          <path d="M0 0L-0.15 -0.24H0.15Z" transform={`translate(3.2 ${y(m.y) - 0.5 + c.v * 0.09 + 0.2})`} fill="#0f9d58" />
          <T x={3.45} y={y(m.y) - 0.2} a="start" c="#0f9d58" t={0.38}>{`${fr(c.v, 1)} m/s`}</T>
        </>
      )}
      <T x={6.6} y={1} a="start" t={0.44}>{`${OBJETS[m.objet].nom} de ${fr(OBJETS[m.objet].masse, 1)} kg, à ${fr(m.y, 1)} m du sol`}</T>
      {barre(6.8, 'Ep', c.Ep, 'Ep')}
      {barre(8.6, 'Ec', c.Ec, 'Ec')}
      {barre(10.4, 'choc', c.Q, 'Q')}
      <T x={12.1} y={3.4} a="start" t={0.42}>{m.arrete ? 'Tout est parti' : 'Ep + Ec'}</T>
      <T x={12.1} y={4} a="start" t={0.42}>{m.arrete ? 'dans le choc' : `= ${joules(c.Em)}`}</T>
    </>
  );
}
function Chaine({ m, r }) {
  const k = r.chaine;
  const s = SOURCES[m.source];
  const c = RECEPTEURS[m.recepteur];
  const W = 2.6;
  const fin = (v) => Math.max(0.05, v);
  const le = fin(W * s.rendement);
  const lu = fin(W * s.rendement * c.rendement);
  const ls = fin(W - le);
  const lp = fin(le - lu);
  const o = m.marche ? 0.88 : 0.18;
  const y0 = 2.3;
  const perte = (x, y, l, texte) => (
    <g>
      <path d={`M${x} ${y - l / 2}h.3a${l / 2 + 0.3} ${l / 2 + 0.3} 0 0 1 ${l / 2 + 0.3} ${l / 2 + 0.3}V5.9`} stroke={C.chaleur} strokeWidth={l} fill="none" opacity={o} />
      <T x={x + 0.6 + l / 2} y={6.5} c={C.chaleur} t={0.38}>{texte}</T>
    </g>
  );
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.44}>{`${s.nom} et ${c.nom.toLowerCase()}, ${m.marche ? `rendement total ${pourcent(k.rendement)}` : 'circuit ouvert'}`}</T>
      {perte(4, y0 + W, ls, `pertes ${fr(100 - 100 * s.rendement, 1)} J`)}
      {perte(9, y0 + le, lp, `pertes ${fr(100 * s.rendement * (1 - c.rendement), 1)} J`)}
      <rect x="0.5" y={y0} width="3.5" height={W} fill={C[s.de]} opacity={o} />
      <rect x="4" y={y0} width="5" height={le} fill={C.électrique} opacity={o} />
      <rect x="9" y={y0} width="4.4" height={lu} fill={C[c.vers]} opacity={o} />
      <path d={`M13.4 ${y0 - 0.25}v${lu + 0.5}l.7 -${lu / 2 + 0.25}z`} fill={C[c.vers]} opacity={o} />
      <T x={0.6} y={y0 - 0.25} a="start" c={C[s.de]} t={0.4}>{`${s.de} 100 J`}</T>
      <T x={5} y={y0 - 0.25} a="start" c={C.électrique} t={0.4}>{`électrique ${fr(100 * s.rendement, 1)} J`}</T>
      <T x={9.6} y={y0 - 0.4} a="start" c={C[c.vers]} t={0.4}>{`${c.vers} ${fr(100 * s.rendement * c.rendement, 1)} J`}</T>
      <T x={0.5} y={8} a="start" t={0.38} g={500}>{`Récepteur : ${fr(k.P, 1)} W, ${fr(k.I, 2)} A,`}</T>
      <T x={0.5} y={8.6} a="start" t={0.38} g={500}>{`${fr(k.R, 1)} Ω, pendant ${m.duree} min`}</T>
    </>
  );
}
function Maison({ m, r }) {
  const h = r.maison;
  const max = Math.max(1, ...h.lignes.map((l) => l.kWh));
  return (
    <>
      <T x={0.5} y={0.9} a="start" t={0.44}>Énergie consommée en un jour</T>
      {h.lignes.map((l, i) => (
        <g key={l.id}>
          <T x={0.5} y={1.95 + i * 0.95} a="start" t={0.4}>{APPAREILS[l.id].nom}</T>
          <T x={0.5} y={2.33 + i * 0.95} a="start" t={0.3} g={500} c="#475569">{`${fr(l.P)} W × ${fr(l.h, 2)} h`}</T>
          <rect x="4.6" y={1.55 + i * 0.95} width={Math.max(0.03, (l.kWh / max) * 7.4)} height="0.62" rx="0.06" fill={['#e0a400', '#0e8f86', '#2f6fe0', '#8a4fd0', '#d8452b'][i]} />
          <T x={4.8 + (l.kWh / max) * 7.4} y={2.02 + i * 0.95} a="start" t={0.38}>{`${fr(l.kWh, 2)} kWh`}</T>
        </g>
      ))}
      <T x={0.5} y={7.1} a="start" t={0.4}>{`En un mois : ${fr(h.mois, 1)} kWh`}</T>
      <T x={0.5} y={7.7} a="start" t={0.4} c="#0e7490">{`Prix : ${fr(h.prix)} F CFA`}</T>
      {/* Tranches du tarif */}
      {[[0, 150], [150, 250], [250, 400]].map(([a, b], i) => (
        <g key={a}>
          <rect x={0.5 + a * 0.0175} y="8.25" width={(b - a) * 0.0175} height="0.34" fill={['#9fd8b8', '#ffd98a', '#f3a08c'][i]} />
          <T x={0.5 + ((a + b) / 2) * 0.0175} y={9.05} t={0.3} g={600}>{`${fr(TRANCHES[i][1], 2)} F`}</T>
        </g>
      ))}
      <path d={`M${0.5 + Math.min(400, h.mois) * 0.0175} 8.1v.64`} stroke="#16203a" strokeWidth="0.09" />
    </>
  );
}
const VUES = { chute: Chute, chaine: Chaine, maison: Maison };
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const Vue = VUES[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 10" role="img" aria-label={r.message}>
        <rect width="16" height="10" fill="#fdfcf6" />
        <Vue m={m} r={r} />
      </svg>
    </div>
  );
}
