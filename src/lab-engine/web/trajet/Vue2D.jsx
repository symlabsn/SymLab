'use client';
// Vues à plat : le plan du quartier vu de dessus, ou le schéma de la situation, au-dessus de
// l'ardoise (tableau de valeurs, quotients et graphique).
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as T from '@/lab-engine/models/trajet/modele';
import { HA, LA, formesArdoise } from './ardoise';

const { LIEUX, PLAN, longueurPlan, positionMoto } = T;
const U = 18; // px par cm de plan
const M = 20;
const px = (x) => M + x * U;
const py = (y) => M + (PLAN.hauteur - y) * U;
const NOMS = Object.keys(LIEUX);
const fr = (x) => String(x).replace('.', ',');

function Plan({ p, actions }) {
  const a = LIEUX[p.depart];
  const b = LIEUX[p.arrivee];
  const m = positionMoto(p);
  return (
    <svg viewBox={`0 0 ${2 * M + PLAN.largeur * U} ${2 * M + PLAN.hauteur * U}`} className="am-paillasse" role="img" aria-label="Plan du quartier, vu de dessus">
      <rect x={px(0)} y={py(PLAN.hauteur)} width={PLAN.largeur * U} height={PLAN.hauteur * U} fill="#f4efe2" stroke="#5b7397" />
      {NOMS.flatMap((i, k) => NOMS.slice(k + 1).map((j) => <line key={i + j} x1={px(LIEUX[i].x)} y1={py(LIEUX[i].y)} x2={px(LIEUX[j].x)} y2={py(LIEUX[j].y)} stroke="#d8c9a6" strokeWidth="6" strokeLinecap="round" />))}
      <line x1={px(a.x)} y1={py(a.y)} x2={px(b.x)} y2={py(b.y)} stroke="#e07b00" strokeWidth="5" strokeLinecap="round" />
      {p.regle && (
        <g>
          <line x1={px(a.x)} y1={py(a.y) + 12} x2={px(b.x)} y2={py(b.y) + 12} stroke="#0a2257" strokeWidth="2" />
          <text x={(px(a.x) + px(b.x)) / 2} y={(py(a.y) + py(b.y)) / 2 + 28} textAnchor="middle" className="pv-dim">
            {`${fr(longueurPlan(p))} cm`}
          </text>
        </g>
      )}
      {NOMS.map((k) => (
        <g key={k} onClick={() => actions?.lieu(k)} style={{ cursor: 'pointer' }}>
          <rect x={px(LIEUX[k].x) - 9} y={py(LIEUX[k].y) - 9} width="18" height="18" fill={k === p.depart ? '#1553c1' : k === p.arrivee ? '#2fa24f' : '#8a9bb5'} rx="3" />
          <text x={px(LIEUX[k].x)} y={py(LIEUX[k].y) - 14} textAnchor="middle" className="pv-dim">
            {LIEUX[k].nom}
          </text>
        </g>
      ))}
      <circle cx={px(m.x)} cy={py(m.y)} r="7" fill="#c0392b" stroke="#fff" strokeWidth="2" data-moto="" />
      <text x={px(PLAN.largeur) - 4} y={py(0) - 6} textAnchor="end" className="pv-dim">
        {`Échelle 1/${p.echelle} (quartier fictif)`}
      </text>
    </svg>
  );
}

function Balance({ p }) {
  const a = (p.masse / T.MASSE.max) * 300;
  const pt = (d, r) => [100 + Math.sin((d * Math.PI) / 180) * r, 78 - Math.cos((d * Math.PI) / 180) * r];
  return (
    <svg viewBox="0 0 580 160" className="am-paillasse" role="img" aria-label={`Balance : ${fr(p.masse)} kg, ${T.prix(p)} F`}>
      <circle cx="100" cy="78" r="66" fill="#fff" stroke="#0a2257" strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const [x, y] = pt(k * 60, 50);
        return (
          <text key={k} x={x} y={y + 5} textAnchor="middle" className="pv-dim">
            {k}
          </text>
        );
      })}
      <line x1="100" y1="78" x2={pt(a, 44)[0]} y2={pt(a, 44)[1]} stroke="#c0392b" strokeWidth="4" strokeLinecap="round" />
      <text x="100" y="156" textAnchor="middle" className="pv-dim">
        {`${fr(p.masse)} kg`}
      </text>
      {Array.from({ length: T.prix(p) / 100 }, (_, i) => (
        <circle key={i} cx={215 + (i % 10) * 35} cy={30 + Math.floor(i / 10) * 32} r="13" fill="#d8dce2" stroke="#7d8794" strokeWidth="2" />
      ))}
      <text x="215" y="152" className="pv-dim">
        {`prix : ${T.prix(p)} F (une pièce = 100 F)`}
      </text>
    </svg>
  );
}

function Route({ p, actions }) {
  const X = (k) => 40 + k * 50;
  return (
    <svg viewBox="0 0 580 160" className="am-paillasse" role="img" aria-label={`Course de ${p.km} km : A ${T.prixCourse('A', p.km)} F, B ${T.prixCourse('B', p.km)} F`}>
      <rect x="20" y="52" width="540" height="62" fill="#55585e" />
      <line x1="20" x2="560" y1="83" y2="83" stroke="#fff" strokeDasharray="14 12" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, k) => (
        <g key={k} onClick={() => actions?.doser('km', k)} style={{ cursor: 'pointer' }}>
          <rect x={X(k) - 9} y="118" width="18" height="16" rx="6" fill={k === p.km ? '#e07b00' : '#f2f4f6'} stroke="#0a2257" />
          <text x={X(k)} y="152" textAnchor="middle" className="pv-dim">
            {k}
          </text>
        </g>
      ))}
      {['A', 'B'].map((t, i) => (
        <g key={t}>
          <circle cx={X(p.km)} cy={67 + i * 32} r="11" fill={['#d99a00', '#2a86c4'][i]} stroke="#fff" strokeWidth="2" />
          <text x={X(p.km)} y={71 + i * 32} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
            {t}
          </text>
        </g>
      ))}
      <text x="24" y="24" className="pv-dim">{`A : 500 F + 100 F par km, ${T.prixCourse('A', p.km)} F`}</text>
      <text x="24" y="43" className="pv-dim">{`B : 200 F par km, ${T.prixCourse('B', p.km)} F`}</text>
    </svg>
  );
}

function Carafes({ p }) {
  const l = [
    { nom: 'modèle', eau: 1, fleurs: T.DOSAGE },
    { nom: 'ma carafe', eau: p.eau, fleurs: p.fleurs },
  ];
  return (
    <svg viewBox="0 0 580 190" className="am-paillasse" role="img" aria-label={`Ma carafe : ${fr(p.eau)} L et ${p.fleurs} g, ${T.gout(p)}`}>
      {l.map((c, i) => {
        const x = 110 + i * 240;
        return (
          <g key={c.nom}>
            <rect x={x} y={148 - c.eau * 32} width="90" height={c.eau * 32} fill={teinteBissap(T.concentration(c))} />
            <path d={`M${x} 12V148H${x + 90}V12`} fill="none" stroke="#0a2257" strokeWidth="3" />
            <text x={x + 45} y="166" textAnchor="middle" className="pv-dim">
              {`${c.nom} : ${fr(c.eau)} L, ${c.fleurs} g`}
            </text>
            <text x={x + 45} y="184" textAnchor="middle" className="pv-dim">
              {`${fr(T.concentration(c))} g/L${i ? `, ${T.gout(p)}` : ''}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
/** Couleur de la boisson : la lumière traverse d'autant moins qu'elle est concentrée. */
export const teinteBissap = (c) => `rgb(${[0.011, 0.055, 0.04].map((k) => Math.round(255 * Math.exp(-k * c))).join(',')})`;

const ANCRE = { start: 'start', middle: 'middle', end: 'end' };
function Ardoise({ t }) {
  const formes = useMemo(() => formesArdoise(t), [t]);
  return (
    <svg viewBox={`0 0 ${LA} ${HA}`} className="am-paillasse" role="img" aria-label={`Tableau et graphique : ${t.y.nom} en fonction de ${t.x.nom}`} data-ardoise="">
      <rect width={LA} height={HA} rx="14" fill="#17352b" stroke="#8a5a2e" strokeWidth="10" />
      {formes.map(([g, ...a], i) =>
        g === 'rect' ? (
          <rect key={i} x={a[0]} y={a[1]} width={a[2]} height={a[3]} fill={a[4]} />
        ) : g === 'trait' ? (
          <line key={i} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} stroke={a[4]} strokeWidth={a[5]} strokeDasharray={a[6] ? '9 10' : undefined} strokeLinecap="round" />
        ) : g === 'texte' ? (
          <text key={i} x={a[0]} y={a[1]} fontSize={a[2]} fill={a[4]} textAnchor={ANCRE[a[5]]} dominantBaseline="middle" fontWeight="700">
            {a[3]}
          </text>
        ) : (
          <circle key={i} cx={a[0]} cy={a[1]} r={a[2]} fill={a[4] ? 'none' : a[3]} stroke={a[3]} strokeWidth="4" />
        ),
      )}
    </svg>
  );
}

/** Tableau de la situation affichée, à partir des mesures enregistrées. */
export function useTableau(store) {
  const p = useStore(store, (s) => s.montage);
  const mesures = useStore(store, (s) => s.mesures);
  return useMemo(() => T.tableau(p, mesures.map((m) => m.donnees).filter(Boolean)), [p, mesures]);
}

export default function Vue2D({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const t = useTableau(store);
  return (
    <div className="tj-plat">
      {p.scene === 'quartier' && <Plan p={p} actions={actions} />}
      {p.scene === 'marche' && <Balance p={p} />}
      {p.scene === 'livraison' && <Route p={p} actions={actions} />}
      {p.scene === 'bissap' && <Carafes p={p} />}
      <Ardoise t={t} />
    </div>
  );
}
