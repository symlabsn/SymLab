'use client';
// Angles en 2D : mêmes montages que sur la planche 3D, à la souris, au doigt ou au clavier.
import { useRef } from 'react';
import { useStore } from 'zustand';
import * as A from '@/lab-engine/models/angles/modele';
import { Grille, Poignee } from '../figures/Vue2D';

const COUL = ['#f5b000', '#2f9a57', '#f5b000', '#2f9a57', '#e0702a', '#7a5bd0', '#e0702a', '#7a5bd0'];
function Secteur({ o, debut, ouverture, r, couleur, choisi, n, onClick }) {
  const p = A.vers(o, debut, r);
  const q = A.vers(o, debut + ouverture, r);
  return (
    <path
      d={`M${o.x} ${-o.y} L${p.x} ${-p.y} A${r} ${r} 0 0 0 ${q.x} ${-q.y} Z`}
      fill={couleur}
      fillOpacity={choisi ? 0.9 : 0.4}
      stroke={choisi ? '#0a2257' : 'none'}
      strokeWidth="0.1"
      data-secteur={n}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : undefined }}
    />
  );
}
const Ligne = ({ o, d, avant, arriere, couleur }) => {
  const p = A.vers(o, d, avant);
  const q = A.vers(o, d, -arriere);
  return <line x1={p.x} y1={-p.y} x2={q.x} y2={-q.y} stroke={couleur} strokeWidth="0.15" strokeLinecap="round" pointerEvents="none" />;
};
const Texte = ({ p, children, className = 'fg2-angle' }) => (
  <text x={p.x} y={-p.y} textAnchor="middle" dominantBaseline="central" className={className}>
    {children}
  </text>
);

/** Vue schématique du passage à niveau : rails doubles, traverses, route. */
function Voie({ a, r }) {
  const { A: P, B: Q } = A.intersections(a);
  const axe = (a.d1 + a.d2) / 2;
  const o = { x: 0, y: 0 };
  return (
    <>
      <rect x="-12" y="-8" width="24" height="16" rx="0.4" fill="#dcc596" />
      <g transform={`rotate(${-axe})`}>
        <rect x="-20" y="-4.6" width="40" height="9.2" fill="#b9b2a6" />
        {Array.from({ length: 21 }, (_, k) => (
          <rect key={k} x={-12.4 + k * 1.2} y="-4.2" width="0.5" height="8.4" fill="#8b8478" />
        ))}
      </g>
      <g transform={`rotate(${-a.s})`}>
        <rect x="-20" y="-2.6" width="40" height="5.2" fill="#6f7278" />
        <line x1="-20" x2="20" y1="0" y2="0" stroke="#fff" strokeWidth="0.12" />
      </g>
      <Ligne o={P} d={a.d1} avant={25} arriere={25} couleur="#51382b" />
      <Ligne o={Q} d={a.d2} avant={25} arriere={25} couleur="#51382b" />
      {(a.paire.length ? a.paire : [1, 5]).map((n) => {
        const s = A.secteur(a, n);
        return (
          <g key={n}>
            <Secteur {...s} r={1.7} couleur={COUL[n - 1]} choisi n={n} />
            <Texte p={A.vers(s.o, s.debut + s.ouverture / 2, 2.6)}>{`${n} : ${r.angles[n - 1]}°`}</Texte>
          </g>
        );
      })}
      <Texte p={{ x: o.x, y: -7 }} className="fg2-aire">
        {r.paralleles ? 'rails parallèles : le train peut passer' : 'rails non parallèles : le train ne peut pas rouler'}
      </Texte>
    </>
  );
}

export default function Vue2D({ store, actions }) {
  const a = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const svg = useRef(null);
  const pas = a.aimant ? 5 : 1;
  const tourne = (v, f) => (x, y) => f(v + (y || -x) * pas);
  const O = A.ORIGINE;
  const { A: P, B: Q } = A.intersections(a);
  const o = { x: 0, y: 0 };
  const C3 = ['#1553c1', '#c0392b', '#17823b'];
  return (
    <div className="fg2">
      <svg ref={svg} viewBox="-12.4 -8.4 24.8 16.8" className="fg2-svg" role="group" aria-label="Planche des angles">
        {a.station === 'objet' ? (
          <Voie a={a} r={r} />
        ) : (
          <>
            <Grille />
            {a.station === 'point' ? (
              <>
                <Secteur o={O} debut={a.rayons[0]} ouverture={r.aob} r={3.4} couleur="#f5b000" />
                <Secteur o={O} debut={a.rayons[1]} ouverture={r.boc} r={3} couleur="#2f9a57" />
                {a.rayons.map((d, i) => (
                  <Ligne key={i} o={O} d={d} avant={A.LONG_RAYON} arriere={0} couleur={C3[i]} />
                ))}
                {a.montrer && <Texte p={A.vers(O, (a.rayons[0] + a.rayons[1]) / 2, 4.6)}>{r.aob}°</Texte>}
                {a.montrer && <Texte p={A.vers(O, (a.rayons[1] + a.rayons[2]) / 2, 4.6)}>{r.boc}°</Texte>}
                <Texte p={{ x: O.x, y: O.y - 0.8 }} className="fg2-point">
                  O
                </Texte>
                {a.rayons.map((d, i) => (
                  <Poignee key={i} id={'ABC'[i]} svg={svg} p={A.vers(O, d, A.LONG_RAYON)} nom={'ABC'[i]} couleur={C3[i]} onGlisse={(z) => actions.rayon(i, A.direction(O, z))} onFleche={tourne(d, (v) => actions.rayon(i, v))} />
                ))}
              </>
            ) : (
              <>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <Secteur key={n} {...A.secteur(a, n)} r={1.8} couleur={COUL[n - 1]} choisi={a.paire.includes(n)} n={n} onClick={() => actions.choisir(n)} />
                ))}
                <Ligne o={P} d={a.d1} avant={8.6} arriere={8.6} couleur="#1553c1" />
                <Ligne o={Q} d={a.d2} avant={8.6} arriere={8.6} couleur="#1553c1" />
                <Ligne o={o} d={a.s} avant={7.4} arriere={7.4} couleur="#c0392b" />
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                  const s = A.secteur(a, n);
                  const on = a.paire.includes(n);
                  return (
                    <Texte key={n} p={A.vers(s.o, s.debut + s.ouverture / 2, on && a.montrer ? 2.6 : 1.1)} className={on ? 'fg2-aire' : 'fg2-point'}>
                      {on && a.montrer ? `${n} : ${r.angles[n - 1]}°` : n}
                    </Texte>
                  );
                })}
                <Poignee id="d1" svg={svg} p={A.vers(P, a.d1, 8.6)} nom="d₁" couleur="#1553c1" onGlisse={(z) => actions.droite('d1', A.direction(P, z))} onFleche={tourne(a.d1, (v) => actions.droite('d1', v))} />
                <Poignee id="d2" svg={svg} p={A.vers(Q, a.d2, 8.6)} nom="d₂" couleur="#1553c1" onGlisse={(z) => actions.droite('d2', A.direction(Q, z))} onFleche={tourne(a.d2, (v) => actions.droite('d2', v))} />
                <Poignee id="s" svg={svg} p={A.vers(o, a.s, 7.4)} nom="s" couleur="#c0392b" onGlisse={(z) => actions.secante(A.direction(o, z))} onFleche={tourne(a.s, (v) => actions.secante(v))} />
              </>
            )}
          </>
        )}
      </svg>
    </div>
  );
}
