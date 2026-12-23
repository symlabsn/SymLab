'use client';
// Prisme en 2D : perspective cavalière quand il est fermé, patron coté quand il est déplié.
import { useStore } from 'zustand';
import { nf } from '@/lab-engine/models/figures/modele';
import * as P from '@/lab-engine/models/prisme/modele';

const COUL = { base: '#8db8ea', laterale: '#f0b56a' };
const NEUTRE = '#e2c79c';
const pts = (l) => l.map((p) => `${p.x},${-p.y}`).join(' ');
const Texte = ({ x, y, children, className = 'fg2-angle', ancre = 'middle' }) => (
  <text x={x} y={-y} textAnchor={ancre} dominantBaseline="central" className={className}>
    {children}
  </text>
);

function Face({ id, points, p, choisie, actions, nom }) {
  const role = p.roles[id];
  return (
    <polygon
      points={pts(points)}
      fill={role ? COUL[role] : NEUTRE}
      fillOpacity={choisie ? 1 : 0.85}
      stroke={choisie ? '#f59e0b' : '#5a4326'}
      strokeWidth={choisie ? 0.3 : 0.1}
      strokeLinejoin="round"
      data-face={id}
      role="button"
      tabIndex={0}
      aria-label={nom}
      style={{ cursor: 'pointer' }}
      onClick={() => actions.toucher(id)}
      onKeyDown={(e) => e.key === 'Enter' && actions.toucher(id)}
    />
  );
}

function Patron({ p, r, face, actions }) {
  const S = P.polygone(p);
  const n = S.length;
  const { droite, gauche } = P.chaines(n);
  const R = droite.reduce((s, i) => s + r.cotes[i], 0);
  const G = gauche.reduce((s, i) => s + r.cotes[i], 0);
  const x0 = (G - R - r.cotes[0]) / 2;
  const rect = (x, c) => [{ x, y: -p.h / 2 }, { x: x + c, y: -p.h / 2 }, { x: x + c, y: p.h / 2 }, { x, y: p.h / 2 }];
  const cases = [[0, x0]];
  let x = x0 + r.cotes[0];
  for (const i of droite) {
    cases.push([i, x]);
    x += r.cotes[i];
  }
  x = x0;
  for (const i of gauche) {
    x -= r.cotes[i];
    cases.push([i, x]);
  }
  const { FEUILLE } = P;
  const t = r.patron.tient;
  return (
    <>
      <rect x={-FEUILLE.x / 2} y={-FEUILLE.y / 2} width={FEUILLE.x} height={FEUILLE.y} fill="#f6ead2" stroke={t ? '#a9885a' : '#c0392b'} strokeWidth="0.2" strokeDasharray={t ? undefined : '1 0.6'} />
      <g stroke="#cdb68b" strokeWidth="0.04">
        {Array.from({ length: 39 }, (_, i) => (
          <line key={`v${i}`} x1={i - 19} x2={i - 19} y1={-14} y2={14} />
        ))}
        {Array.from({ length: 27 }, (_, i) => (
          <line key={`h${i}`} y1={i - 13} y2={i - 13} x1={-20} x2={20} />
        ))}
      </g>
      <Face id="base-1" nom="Polygone du bas" points={S.map((u) => ({ x: x0 + u.x, y: -p.h / 2 - u.y }))} {...{ p, actions }} choisie={face === 'base-1'} />
      <Face id="base-2" nom="Polygone du haut" points={S.map((u) => ({ x: x0 + u.x, y: p.h / 2 + u.y }))} {...{ p, actions }} choisie={face === 'base-2'} />
      {cases.map(([i, xi]) => (
        <Face key={i} id={`face-${i + 1}`} nom={`Rectangle ${i + 1}`} points={rect(xi, r.cotes[i])} {...{ p, actions }} choisie={face === `face-${i + 1}`} />
      ))}
      {p.montrer && (
        <>
          {cases.map(([i, xi]) => (
            <Texte key={i} x={xi + r.cotes[i] / 2} y={0}>
              {nf(r.cotes[i])}
            </Texte>
          ))}
          <Texte x={x0 - G - 0.4} y={0} ancre="end" className="fg2-aire">
            {nf(p.h)}
          </Texte>
        </>
      )}
      <Texte x={0} y={-15.2} className="fg2-aire">
        {`patron : ${nf(r.patron.longueur)} cm sur ${nf(r.patron.largeur)} cm${t ? '' : ', il dépasse de la feuille'}`}
      </Texte>
    </>
  );
}

function Cavaliere({ p, r, face, actions, objet }) {
  const S = P.polygone(p);
  const n = S.length;
  const k = 0.55 * p.h;
  const d = { x: k * Math.cos(0.7), y: k * Math.sin(0.7) };
  const xs = S.map((u) => u.x);
  const ym = Math.max(...S.map((u) => u.y));
  const e = 1.35;
  const cx = (Math.min(...xs) + Math.max(...xs) + d.x) / 2;
  const T = (u, z = 0) => ({ x: (u.x - cx + d.x * z) * e, y: (u.y - (ym + d.y) / 2 + d.y * z) * e });
  const visible = S.map((u, i) => {
    const v = S[(i + 1) % n];
    return (v.y - u.y) * d.x - (v.x - u.x) * d.y > 1e-9;
  });
  const couche = (z, i) => <polygon key={i} points={pts(S.map((u) => T(u, z)))} fill={i % 2 ? '#2fb6a3' : '#87dccf'} fillOpacity="0.8" stroke="#0f6d61" strokeWidth="0.06" pointerEvents="none" />;
  return (
    <>
      <g stroke="#5a4326" strokeWidth="0.09" strokeDasharray="0.45 0.35" fill="none">
        {S.map((u, i) => {
          const v = S[(i + 1) % n];
          const [a, b, c] = [T(u, 1), T(v, 1), T(u)];
          return (
            <g key={i}>
              {!visible[i] && <line x1={a.x} y1={-a.y} x2={b.x} y2={-b.y} />}
              {!visible[i] && !visible[(i + n - 1) % n] && <line x1={a.x} y1={-a.y} x2={c.x} y2={-c.y} />}
            </g>
          );
        })}
      </g>
      <g opacity={p.couches ? 0.35 : 1}>
        {S.map((u, i) => visible[i] && <Face key={i} id={`face-${i + 1}`} nom={`Rectangle ${i + 1}`} points={[T(u), T(S[(i + 1) % n]), T(S[(i + 1) % n], 1), T(u, 1)]} {...{ p, actions }} choisie={face === `face-${i + 1}`} />)}
        <Face id="base-1" nom="Polygone de devant" points={S.map((u) => T(u))} {...{ p, actions }} choisie={face === 'base-1'} />
      </g>
      {Array.from({ length: p.couches }, (_, i) => couche((p.couches - i) / p.h, i))}
      {objet ? (
        <Texte x={0} y={-10} className="fg2-aire">{`${nf(r.volume)} cm³ : environ ${P.masseArachides(r.volume)} g d’arachides`}</Texte>
      ) : (
        p.montrer && (
          <>
            {S.map((u, i) => {
              const v = S[(i + 1) % n];
              const mi = T({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2 });
              const l = r.cotes[i];
              return (
                <Texte key={i} x={mi.x + ((v.y - u.y) / l) * 1.1} y={mi.y - ((v.x - u.x) / l) * 1.1}>
                  {nf(l)}
                </Texte>
              );
            })}
            <Texte x={T(S[1], 0.5).x + 1.8} y={T(S[1], 0.5).y - 0.9} className="fg2-aire">{`h = ${nf(p.h)} cm`}</Texte>
          </>
        )
      )}
    </>
  );
}

export default function Vue2D({ store, actions }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const face = useStore(store, (s) => s.extra?.face ?? null);
  const plat = p.depliage > 0.5 && p.station === 'etabli';
  return (
    <div className="fg2 pr2">
      <svg viewBox={plat ? '-21.5 -16.5 43 33' : '-15.5 -11.9 31 23.8'} className="fg2-svg" role="group" aria-label={plat ? 'Patron du prisme sur la feuille de carton' : 'Prisme droit en perspective cavalière'}>
        {plat ? <Patron {...{ p, r, face, actions }} /> : <Cavaliere {...{ p, r, face, actions }} objet={p.station === 'objet'} />}
      </svg>
    </div>
  );
}
