'use client';
// Vues à plat : bandes de fractions (une unité = une longueur fixe), disques à superposer, tableau
// des quantités de la recette.
import { useStore } from 'zustand';
import * as F from '@/lab-engine/models/fractions/modele';

const { encadrement, texteFrac } = F;
const COUL = { a: '#6b3b1e', b: '#b3264a', r: '#d98a00' };

const W = 560;
const U = 220; // px par unité
const X0 = 70;

function Bande({ f, y, couleur, nom, active }) {
  const unites = Math.max(1, Math.ceil(f.n / f.d));
  const p = U / f.d;
  return (
    <g data-bande={nom}>
      <text x={X0 - 12} y={y + 22} textAnchor="end" className="pv-dim" fontWeight={active ? 700 : 400}>
        {nom.toUpperCase()}
      </text>
      {Array.from({ length: unites * f.d }, (_, i) => (
        <rect key={i} x={X0 + i * p} y={y} width={p} height={34} fill={i < f.n ? couleur : '#f6e7c6'} stroke="#0a2257" strokeWidth={f.d > 30 ? 0.4 : 1} />
      ))}
      {Array.from({ length: unites + 1 }, (_, u) => (
        <line key={u} x1={X0 + u * U} x2={X0 + u * U} y1={y - 6} y2={y + 40} stroke="#0a2257" strokeWidth="2.4" />
      ))}
      <text x={X0 + unites * U + 10} y={y + 22} className="pv-dim">
        {texteFrac(f)}
      </text>
    </g>
  );
}

const pt = (x, y, r, t) => `${x + r * Math.sin(t * 2 * Math.PI)} ${y - r * Math.cos(t * 2 * Math.PI)}`;
const secteur = (x, y, r, t0, t1) => (t1 - t0 >= 1 ? `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0` : `M${x} ${y} L${pt(x, y, r, t0)} A${r} ${r} 0 ${t1 - t0 > 0.5 ? 1 : 0} 1 ${pt(x, y, r, t1)} Z`);

/** Disques d'une fraction : un cercle par unité. */
function Disques({ f, x, y, r, couleur, opacite = 1, fond = true }) {
  const u = Math.max(1, Math.ceil(f.n / f.d));
  return Array.from({ length: u }, (_, k) => (
    <g key={k}>
      {fond && <circle cx={x + k * (2 * r + 10)} cy={y} r={r + 3} fill="#fff" stroke="#9fb0c8" strokeWidth="2" />}
      {Array.from({ length: f.d }, (_, i) => (
        <path key={i} d={secteur(x + k * (2 * r + 10), y, r, i / f.d, (i + 1) / f.d)} fill={k * f.d + i < f.n ? couleur : 'none'} fillOpacity={opacite} stroke="#0a2257" strokeWidth={f.d > 30 ? 0.4 : 1} />
      ))}
    </g>
  ));
}
function Gateaux({ f }) {
  const g = f.resultat;
  return (
    <svg viewBox="0 0 560 330" className="am-paillasse" role="img" aria-label="Fractions A et B sur des disques">
      {f.superposer ? (
        <>
          <Disques f={f.a} x={170} y={150} r={105} couleur={COUL.a} />
          <Disques f={f.b} x={170} y={150} r={105} couleur={COUL.b} opacite={0.55} fond={false} />
        </>
      ) : (
        <>
          <Disques f={f.a} x={78} y={90} r={56} couleur={COUL.a} />
          <Disques f={f.b} x={350} y={90} r={56} couleur={COUL.b} />
          {g && <Disques f={g} x={120} y={245} r={56} couleur={COUL.r} />}
        </>
      )}
      <text x={78} y={f.superposer ? 290 : 172} textAnchor="middle" className="pv-dim">{`A = ${texteFrac(f.a)}`}</text>
      <text x={350} y={f.superposer ? 290 : 172} textAnchor="middle" className="pv-dim">{`B = ${texteFrac(f.b)}`}</text>
      {g && !f.superposer && <text x="470" y="250" textAnchor="middle" className="pv-dim">{`A ${g.op} B = ${texteFrac(g)}`}</text>}
    </svg>
  );
}
function Recette({ f }) {
  return (
    <svg viewBox="0 0 560 300" className="am-paillasse" role="img" aria-label="Quantités de la recette">
      <text x="280" y="30" textAnchor="middle" className="pv-dim">{`Pour ${f.personnes} personnes : ${texteFrac(F.part(f))} de la recette`}</text>
      {F.quantites(f).map((x, i) => (
        <g key={x.id} transform={`translate(0 ${66 + i * 58})`}>
          <text x="20" y="20" className="pv-dim">{x.nom}</text>
          {Array.from({ length: 24 }, (_, k) => (
            <rect key={k} x={100 + k * 14} y="0" width="13" height="30" fill={k < f.personnes ? ['#e9dcc0', '#dfe9f5', '#f2c94c', '#cfe4f7'][i] : '#fff'} stroke="#8a97ab" strokeWidth={k === 11 ? 1.6 : 0.6} />
          ))}
          <line x1={100 + 12 * 14} x2={100 + 12 * 14} y1="-6" y2="36" stroke="#c0392b" strokeWidth="2.4" />
          <text x="450" y="20" className="pv-dim">{`${x.v} ${x.unite}`}</text>
        </g>
      ))}
    </svg>
  );
}

function Bandes({ f }) {
  const r = f.resultat;
  const H = r ? 270 : 200;
  return (
    <svg viewBox={`0 0 ${W + Math.max(0, (Math.ceil(Math.max(f.a.n / f.a.d, f.b.n / f.b.d, r ? r.n / r.d : 0)) - 2) * U)} ${H}`} className="am-paillasse" role="img" aria-label="Bandes de fractions">
      <text x={X0} y={22} className="pv-dim">
        unité
      </text>
      <Bande f={f.a} y={40} couleur={COUL.a} nom="a" active={f.active === 'a'} />
      <Bande f={f.b} y={110} couleur={COUL.b} nom="b" active={f.active === 'b'} />
      {r && (
        <>
          <Bande f={r} y={190} couleur={COUL.r} nom={r.op === '+' ? 'A+B' : 'A−B'} />
          <text x={X0} y={258} className="pv-dim">
            {`${encadrement(r)[0]} ≤ ${texteFrac(r)} ≤ ${encadrement(r)[1]}`}
          </text>
        </>
      )}
    </svg>
  );
}

export default function Vue2D({ store }) {
  const f = useStore(store, (s) => s.montage);
  if (f.scene === 'gateau') return <Gateaux f={f} />;
  if (f.scene === 'recette') return <Recette f={f} />;
  return <Bandes f={f} />;
}
