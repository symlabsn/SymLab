'use client';
// Vue 2D : proportionnalité masse-nombre, table des masses molaires et paquets, cylindre et ballon.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { GAZ, GRAINS_MAX, N_GAZ_MAX, TABLE, corpsDe, detailMolaire, ecrire, gazDe, scientifique, sensBallon, volumeMolaire } from '@/lab-engine/models/mole/modele';
import { composition } from '@/lib/pc/chimie';
import { alea } from '../svt3d/bruit';

const T = ({ x, y, t = 0.42, a = 'middle', c = '#16203a', g = 600, children }) => (
  <text x={x} y={y} fontSize={t} textAnchor={a} fill={c} fontWeight={g}>
    {children}
  </text>
);
function Riz({ m, r }) {
  const X = (n) => 2 + (n / GRAINS_MAX) * 8;
  const Y = (g) => 8.4 - (g / 5) * 6.4;
  return (
    <>
      {[1, 2, 3, 4, 5].map((g) => <g key={g}><path d={`M2 ${Y(g)}H10`} stroke="#c9d6e6" strokeWidth="0.03" /><T x={1.8} y={Y(g) + 0.14} a="end" t={0.38}>{g}</T></g>)}
      {[50, 100, 150, 200].map((n) => <g key={n}><path d={`M${X(n)} 8.4V2`} stroke="#c9d6e6" strokeWidth="0.03" /><T x={X(n)} y={8.95} t={0.38}>{n}</T></g>)}
      <path d="M2 1.7V8.4H10.4" fill="none" stroke="#16203a" strokeWidth="0.08" />
      <path d={`M2 8.4L${X(200)} ${Y(5)}`} stroke="#1553c1" strokeWidth="0.07" strokeDasharray="0.2 0.14" />
      <circle cx={X(m.grains)} cy={Y(r.masseGrains)} r="0.18" fill="#e8542a" stroke="#fff" strokeWidth="0.05" />
      <T x={2.2} y={1.5} a="start" g={800}>masse (g)</T>
      <T x={10.4} y={9.5} a="end" g={800}>nombre de grains</T>
      <T x={0.5} y={10.5} a="start" t={0.44} g={800}>{`${m.grains} grains pèsent ${fr(r.masseGrains, 2)} g`}</T>
      <T x={0.5} y={11.3} a="start" t={0.42}>{m.sac?.juste ? 'Sac de 1 000 g : environ 40 000 grains' : 'Sac de 1 000 g : combien de grains ?'}</T>
    </>
  );
}
function Balance({ m, r }) {
  const c = corpsDe(m.corps);
  const compo = composition(c.f);
  const cubes = r.n / 0.1;
  const trouvee = m.molaires.includes(m.corps);
  return (
    <>
      {TABLE.map((t, i) => {
        const [x, y] = [0.6 + (i % 5) * 2.02, 1.2 + Math.floor(i / 5) * 1.5];
        return (
          <g key={t.s}>
            <rect x={x} y={y} width="1.9" height="1.36" rx="0.14" fill={compo[t.s] ? '#ffdf8f' : '#ffffff'} stroke={compo[t.s] ? '#c98a12' : '#b8c6d8'} strokeWidth="0.05" />
            <T x={x + 0.55} y={y + 0.66} t={0.56} g={800}>{t.s}</T>
            <T x={x + 1.35} y={y + 0.62} t={0.42} g={800}>{String(t.M).replace('.', ',')}</T>
            <T x={x + 0.95} y={y + 1.14} t={0.32}>{t.nom}</T>
          </g>
        );
      })}
      <T x={0.6} y={4.95} a="start" t={0.5} g={800}>{`${c.nom}, ${ecrire(c.f)} : ${fr(m.m, 1)} g`}</T>
      <T x={0.6} y={5.65} a="start" c={trouvee ? '#1a7f45' : '#6b7686'}>{trouvee ? `M = ${detailMolaire(c.f)} → ${fr(r.M, 1)} g/mol` : 'M = ? (additionne les atomes de la formule)'}</T>
      {Array.from({ length: 40 }, (_, i) => {
        const k = Math.min(1, Math.max(0, cubes - i));
        const [x, y] = [0.6 + (i % 10) * 0.86 + (i % 10 > 4 ? 0.2 : 0), 6.1 + Math.floor(i / 10) * 0.86];
        return <g key={i}><rect x={x} y={y} width="0.76" height="0.76" rx="0.08" fill="none" stroke="#c2cfdf" strokeWidth="0.03" />{k > 0.004 && <rect x={x} y={y + 0.76 * (1 - k)} width="0.76" height={0.76 * k} rx="0.06" fill="#5b8fe0" stroke="#1553c1" strokeWidth="0.04" />}</g>;
      })}
      <T x={0.6} y={10.35} a="start" t={0.4}>{`Un carré vaut 0,1 mol${cubes > 40 ? ' (le casier déborde)' : ''}`}</T>
      <T x={0.6} y={11.2} a="start" t={0.46} g={800}>{trouvee ? `n = ${fr(r.n, 3)} mol, soit ${scientifique(r.N)} entités` : 'n = ? mol'}</T>
    </>
  );
}
function Gaz({ m, r }) {
  const g = gazDe(m.gaz);
  const x = alea(5);
  const max = N_GAZ_MAX * volumeMolaire(60);
  const h = (r.V / max) * 6.8;
  const s = sensBallon(g.f);
  const yb = !m.lache ? 5.4 : s === 'monte' ? 2.2 : 8.3;
  return (
    <>
      <rect x="1.9" y={8.9 - h} width="3.6" height={h} fill={g.couleur} fillOpacity="0.16" />
      {Array.from({ length: Math.round(m.n * 30) }, (_, i) => <circle key={i} cx={2.05 + x() * 3.3} cy={8.8 - x() * Math.max(0, h - 0.2)} r="0.09" fill={g.couleur} stroke="#16203a" strokeWidth="0.015" />)}
      <path d="M1.9 1.6V8.9H5.5V1.6" fill="none" stroke="#16203a" strokeWidth="0.09" />
      <rect x="1.95" y={8.9 - h - 0.24} width="3.5" height="0.24" fill="#6d7c90" />
      {[10, 20, 30, 40, 50].map((v) => <g key={v}><path d={`M1.9 ${8.9 - (v / max) * 6.8}h-0.3`} stroke="#16203a" strokeWidth="0.05" /><T x={1.5} y={9.03 - (v / max) * 6.8} a="end" t={0.36}>{`${v} L`}</T></g>)}
      <path d="M6.6 9H9.6" stroke="#6d7c90" strokeWidth="0.1" />
      {!m.lache && <path d={`M8.1 9V${yb + 0.8}`} stroke="#16203a" strokeWidth="0.04" />}
      <ellipse cx="8.1" cy={yb} rx="0.72" ry="0.82" fill={g.couleur} fillOpacity="0.85" stroke="#16203a" strokeWidth="0.04" />
      <T x={8.1} y={yb + 0.14} c="#fff" g={800}>{ecrire(g.f)}</T>
      <T x={0.5} y={9.75} a="start" g={800}>{`${g.nom} : ${fr(m.n, 2)} mol à ${fr(m.T, 0)} °C`}</T>
      <T x={0.5} y={10.5} a="start">{`V = ${fr(r.V, 1)} L ; Vm = ${fr(r.Vm, 1)} L/mol`}</T>
      <T x={0.5} y={11.25} a="start">{m.previsions.some((p) => p.gaz === m.gaz) ? `Densité ${fr(r.d, 2)} : le ballon ${s}` : 'Densité : compare M à 29 g/mol'}</T>
    </>
  );
}
export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const V = { riz: Riz, balance: Balance, gaz: Gaz }[m.poste];
  return (
    <div className="fg2">
      <svg className="gf-feuille" viewBox="0 0 16 12" role="img" aria-label={{ riz: 'Masse en fonction du nombre de grains', balance: 'Masses molaires et quantité de matière', gaz: `Volume de ${GAZ.length} gaz au choix et ballon` }[m.poste]}>
        <V m={m} r={r} />
      </svg>
    </div>
  );
}
