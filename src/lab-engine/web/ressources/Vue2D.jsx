'use client';
// Vue 2D : carte des ressources, courbe du stock, journée d'énergie du village.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { ANNEES, BESOINS, RESERVE, RESSOURCES, STOCK_MAX, juste } from '@/lab-engine/models/ressources/modele';
import { GAMBIE, SENEGAL } from '../commun/senegal';

const T = ({ x, y, t = 0.4, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>{children}</text>
);
const X = (lon) => 1 + (lon + 18) * 1.62;
const Y = (lat) => 8.35 - (lat - 12.2) * 1.67;
const chemin = (l) => `M${Array.from({ length: l.length / 2 }, (_, i) => `${X(l[2 * i]).toFixed(2)} ${Y(l[2 * i + 1]).toFixed(2)}`).join('L')}Z`;
const D = [chemin(SENEGAL), chemin(GAMBIE)];
function Carte({ m, actions }) {
  return (
    <>
      <rect width="16" height="12" fill="#d6ecf5" />
      <path d={D[0]} fill="#f0dfb0" stroke="#8a5a2a" strokeWidth="0.06" />
      <path d={D[1]} fill="#dcd6c8" stroke="#8a8478" strokeWidth="0.03" />
      {RESSOURCES.map((r) => {
        const c = m.classees[r.id];
        return (
          <g key={r.id} onClick={() => actions.choisir(r.id)} style={{ cursor: 'pointer' }}>
            <circle cx={X(r.lon)} cy={Y(r.lat)} r={m.choisie === r.id ? 0.3 : 0.22} fill={!c ? '#fff' : juste(r.id, c) ? '#2fae5d' : '#e0572c'} stroke="#16203a" strokeWidth="0.06" />
            <T x={X(r.lon)} y={Y(r.lat) - 0.38} t={0.36} g={800}>{r.nom}</T>
          </g>
        );
      })}
      <T x={0.4} y={11.3} a="start" t={0.36}>Vert : bien classée. Orange : à revoir.</T>
    </>
  );
}
function Axes({ xmax, pasX, ymax, pasY, titreX, titreY, children }) {
  const x = (v) => 1.6 + (v / xmax) * 10.4;
  const y = (v) => 7.5 - (v / ymax) * 5.5;
  return (
    <>
      {Array.from({ length: Math.round(xmax / pasX) + 1 }, (_, i) => <g key={i}><path d={`M${x(i * pasX)} 2V7.5`} stroke="#d5deea" strokeWidth="0.03" /><T x={x(i * pasX)} y={8} t={0.36}>{i * pasX}</T></g>)}
      {Array.from({ length: Math.round(ymax / pasY) + 1 }, (_, i) => <g key={i}><path d={`M1.6 ${y(i * pasY)}H12`} stroke="#d5deea" strokeWidth="0.03" /><T x={1.45} y={y(i * pasY) + 0.12} t={0.36} a="end">{i * pasY}</T></g>)}
      <path d="M1.6 2V7.5H12" fill="none" stroke="#16203a" strokeWidth="0.07" />
      <T x={1} y={1.5} a="start" g={800} c="#1553c1">{titreY}</T>
      <T x={12} y={8.65} a="end" g={800} c="#1553c1">{titreX}</T>
      {children((p) => p.map(([a, b]) => `${x(a)},${y(b)}`).join(' '))}
    </>
  );
}
function Gestion({ m, r }) {
  const mine = m.exploitee === 'gisement';
  return (
    <>
      <Axes xmax={ANNEES} pasX={5} ymax={mine ? RESERVE : STOCK_MAX} pasY={mine ? 100 : 200} titreX="années" titreY={mine ? 'Réserve (milliers de t)' : 'Stock de poissons (t)'}>
        {(P) => <polyline points={P(m.histoire.map((v, i) => [i, v]))} fill="none" stroke={mine ? '#b9650b' : { sain: '#2fae5d', baisse: '#e0a01c', effondre: '#d23b2e' }[r.etat]} strokeWidth="0.14" strokeLinejoin="round" />}
      </Axes>
      <T x={0.6} y={10.5} a="start" g={800}>{mine ? `Extraction : ${fr(r.extraction, 0)} par an` : `Prise : ${fr(r.pris, 0)} t par an`}</T>
      <T x={0.6} y={11.2} a="start">{mine ? 'Rien ne se reforme à notre échelle.' : `Renouvellement : ${fr(r.nes, 0)} t par an`}</T>
    </>
  );
}
function Energie({ m, r }) {
  const s = (k) => r.jour.heures.map((h, i) => [i + 0.5, Math.min(8, h[k])]);
  return (
    <>
      <Axes xmax={24} pasX={6} ymax={8} pasY={2} titreX="heure" titreY="kWh par heure">
        {(P) => (
          <>
            <polyline points={P(BESOINS.map((v, i) => [i + 0.5, v]))} fill="none" stroke="#16203a" strokeWidth="0.12" />
            {[['solaire', '#e0a01c'], ['eolien', '#2f8fd0'], ['groupe', '#d23b2e']].map(([k, c]) => <polyline key={k} points={P(s(k))} fill="none" stroke={c} strokeWidth="0.11" />)}
            <polyline points={P([[m.heure + 0.5, 0], [m.heure + 0.5, 8]])} stroke="#2fae5d" strokeWidth="0.06" />
          </>
        )}
      </Axes>
      {[['besoin', '#16203a'], ['soleil', '#b97a08'], ['vent', '#2f8fd0'], ['groupe', '#d23b2e']].map(([t, c], i) => <T key={t} x={6 + i * 1.75} y={1.5} a="start" c={c} g={800}>{t}</T>)}
      <T x={0.6} y={10.5} a="start" g={800}>{r.jour.coupures ? `${r.jour.coupures} h de coupure` : 'Aucune coupure'}</T>
      <T x={0.6} y={11.2} a="start">{`Gazole : ${fr(r.jour.litres, 1)} L par jour`}</T>
    </>
  );
}
export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = { carte: Carte, gestion: Gestion, energie: Energie }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ carte: 'Carte des ressources', gestion: 'Évolution du stock', energie: 'Énergie du village heure par heure' }[m.poste]}>
        <V m={m} r={r} actions={actions} />
      </svg>
    </div>
  );
}
