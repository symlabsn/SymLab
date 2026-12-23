'use client';
// La planche en 2D : mêmes gestes qu'en 3D, à la souris, au doigt ou avec les flèches du clavier.
import { useRef } from 'react';
import { useStore } from 'zustand';
import * as F from '@/lab-engine/models/figures/modele';

const COUL = ['#1553c1', '#c0392b', '#17823b', '#8e44ad', '#b9650b', '#0e7490', '#475569'];
const T = (p) => [p.x, -p.y];
const pts = (l) => l.map((p) => T(p).join(',')).join(' ');
const L = ({ a, b, ...x }) => <line x1={a.x} y1={-a.y} x2={b.x} y2={-b.y} {...x} />;
const moyenne = (l) => ({ x: l.reduce((s, p) => s + p.x, 0) / l.length, y: l.reduce((s, p) => s + p.y, 0) / l.length });
const FLECHES = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

function Texte({ p, children, className = 'fg2-mesure' }) {
  return (
    <text x={p.x} y={-p.y} textAnchor="middle" dominantBaseline="central" className={className}>
      {children}
    </text>
  );
}

/** Droite passant par p et q, prolongée au-delà de la planche. */
const longue = (p, q) => {
  const l = F.distance(p, q) || 1;
  const u = { x: ((q.x - p.x) / l) * 40, y: ((q.y - p.y) / l) * 40 };
  return [{ x: p.x - u.x, y: p.y - u.y }, { x: p.x + u.x, y: p.y + u.y }];
};

function Angle({ o, a, b, valeur, couleur }) {
  const u = (q) => ({ x: (q.x - o.x) / F.distance(o, q), y: (q.y - o.y) / F.distance(o, q) });
  const [p, q] = [u(a), u(b)];
  const s = { x: p.x + q.x, y: p.y + q.y };
  const l = Math.hypot(s.x, s.y) || 1;
  const droit = Math.abs(valeur - 90) < 1e-6;
  const r = droit ? 0.6 : 0.95;
  const at = (v, k = r) => [o.x + v.x * k, -(o.y + v.y * k)];
  const sens = p.x * q.y - p.y * q.x > 0 ? 0 : 1;
  return (
    <>
      {droit ? (
        <path d={`M${at(p)} L${o.x + (p.x + q.x) * r} ${-(o.y + (p.y + q.y) * r)} L${at(q)}`} fill="none" stroke={couleur} strokeWidth="0.07" />
      ) : (
        valeur < 180 && <path d={`M${o.x} ${-o.y} L${at(p)} A${r} ${r} 0 0 ${sens} ${at(q)} Z`} fill={couleur} fillOpacity="0.35" />
      )}
      <Texte p={{ x: o.x + (s.x / l) * 1.7, y: o.y + (s.y / l) * 1.7 }} className="fg2-angle">
        {F.deg(valeur)}
      </Texte>
    </>
  );
}

export function Poignee({ p, nom, couleur, id, svg, onGlisse, onTouche, onFleche, actif }) {
  const g = useRef(null);
  const lire = (e) => {
    const m = svg.current.getScreenCTM().inverse();
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return { x: q.x, y: -q.y };
  };
  return (
    <g
      transform={`translate(${T(p).join(' ')})`}
      className={`fg2-poignee${actif ? ' is-on' : ''}`}
      tabIndex={0}
      role="button"
      aria-label={`Point ${nom} : fais-le glisser, ou utilise les flèches`}
      data-poignee={id}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        const q = lire(e);
        g.current = { dx: p.x - q.x, dy: p.y - q.y, x: e.clientX, y: e.clientY, bouge: false };
      }}
      onPointerMove={(e) => {
        if (!g.current) return;
        if (!g.current.bouge && Math.hypot(e.clientX - g.current.x, e.clientY - g.current.y) < 4) return;
        g.current.bouge = true;
        const q = lire(e);
        onGlisse({ x: q.x + g.current.dx, y: q.y + g.current.dy });
      }}
      onPointerUp={() => {
        if (g.current && !g.current.bouge) onTouche?.();
        g.current = null;
      }}
      onPointerCancel={() => {
        g.current = null;
      }}
      onKeyDown={(e) => {
        const f = FLECHES[e.key];
        if (f) {
          e.preventDefault();
          onFleche(...f);
        } else if (e.key === 'Enter') onTouche?.();
      }}
    >
      <circle r="1.05" fill="transparent" />
      <circle r="0.5" fill={couleur} stroke="#fff" strokeWidth="0.1" />
      <text textAnchor="middle" dominantBaseline="central" className="fg2-lettre">
        {nom}
      </text>
    </g>
  );
}

export function Grille() {
  const v = [];
  for (let i = -11; i <= 11; i++) v.push(<line key={`x${i}`} x1={i} y1={-7} x2={i} y2={7} strokeWidth={i % 5 ? 0.025 : 0.05} />);
  for (let i = -7; i <= 7; i++) v.push(<line key={`y${i}`} x1={-11} y1={i} x2={11} y2={i} strokeWidth={i % 5 ? 0.025 : 0.05} />);
  return (
    <>
      <rect x="-12" y="-8" width="24" height="16" rx="0.4" fill="#fdfefd" stroke="#7a4f2c" strokeWidth="0.3" />
      <g stroke="#8fb0d6">{v}</g>
    </>
  );
}

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const { cote = null, sommet = null, arcs = null, raison = null } = useStore(store, (s) => s.extra ?? {});
  const svg = useRef(null);
  const n = m.points.length;
  const P = m.points;
  const c = moyenne(P);
  const sym = m.famille === 'symetrie';
  const montre = (a) => m.montrer.includes(a);
  const image = P.map((p) => F.symetrique(p, m.centre));
  const juste = sym && F.essaiJuste(m);
  const impossible = !!raison && !!arcs;
  const t = r.triangle;
  const dehors = (a, b) => {
    const mi = F.milieu(a, b);
    const l = F.distance(a, b) || 1;
    let k = { x: -(b.y - a.y) / l, y: (b.x - a.x) / l };
    if (k.x * (mi.x - c.x) + k.y * (mi.y - c.y) < 0) k = { x: -k.x, y: -k.y };
    return { x: mi.x + k.x * 0.75, y: mi.y + k.y * 0.75 };
  };
  const hb = n === 4 && r.hauteur && montre('hauteurs') ? F.hauteurBases(P) : null;
  const inter = n === 4 && !r.quadri.croise ? croisement(P) : null;
  const [A, B] = impossible ? [{ x: -arcs.ab / 2, y: -2 }, { x: arcs.ab / 2, y: -2 }] : P;
  return (
    <div className="fg2">
      <svg ref={svg} viewBox="-12.4 -8.4 24.8 16.8" className="fg2-svg" role="group" aria-label="Planche quadrillée : fais glisser les points">
        <Grille />
        {arcs && (
          <g fill="none" strokeWidth="0.06">
            <circle cx={A.x} cy={-A.y} r={arcs.ac} stroke="#17823b" strokeDasharray="0.25 0.15" />
            <circle cx={B.x} cy={-B.y} r={arcs.bc} stroke="#b9650b" strokeDasharray="0.25 0.15" />
            {impossible && <L a={A} b={B} stroke="#1553c1" strokeWidth="0.12" />}
          </g>
        )}
        {!impossible && (
          <>
            <polygon points={pts(P)} fill="#3b82f6" fillOpacity={montre('aire') ? 0.4 : 0.18} stroke="#1553c1" strokeWidth="0.14" strokeLinejoin="round" />
            {!sym && P.map((p, i) => <L key={i} a={p} b={P[(i + 1) % n]} className={`fg2-cote${cote === i ? ' is-on' : ''}`} onClick={() => actions.choisirCote(i)} />)}
            {sym && m.image && (
              <>
                <polygon points={pts(image)} fill="#c0392b" fillOpacity="0.18" stroke="#c0392b" strokeWidth="0.14" strokeLinejoin="round" />
                {P.map((p, i) => <L key={i} a={p} b={image[i]} stroke="#8a94a6" strokeWidth="0.04" strokeDasharray="0.2 0.14" />)}
                {image.map((p, i) => i > 0 && <Texte key={i} p={{ x: p.x + 0.5, y: p.y + 0.5 }} className="fg2-point">{`${F.NOMS[i]}′`}</Texte>)}
                <g className="fg2-calque" style={{ transform: `rotate(${m.tour ? 180 : 0}deg)`, transformOrigin: `${m.centre.x}px ${-m.centre.y}px` }}>
                  <polygon points={pts(P)} fill="#f5b000" fillOpacity="0.4" stroke="#d98900" strokeWidth="0.1" />
                </g>
              </>
            )}
            {sym && (
              <>
                <L a={P[0]} b={m.centre} stroke="#17823b" strokeWidth="0.08" />
                <L a={m.centre} b={m.essai} stroke={juste ? '#17823b' : '#c2255c'} strokeWidth="0.08" />
                <Texte p={F.milieu(P[0], m.centre)}>{F.cm(F.distance(P[0], m.centre))}</Texte>
                <Texte p={F.milieu(m.centre, m.essai)}>{F.cm(F.distance(m.essai, m.centre))}</Texte>
              </>
            )}
            {montre('diagonales') && inter && (
              <>
                <L a={P[0]} b={P[2]} stroke="#c2255c" strokeWidth="0.09" />
                <L a={P[1]} b={P[3]} stroke="#17823b" strokeWidth="0.09" />
                <circle cx={inter.x} cy={-inter.y} r="0.14" fill="#0a2257" />
              </>
            )}
            {hb && (
              <>
                <L a={P[3]} b={hb.pied} stroke="#c2255c" strokeWidth="0.08" strokeDasharray="0.25 0.12" />
                <Texte p={{ x: (P[3].x + hb.pied.x) / 2 + 0.2, y: (P[3].y + hb.pied.y) / 2 }}>h = {F.cm(hb.h)}</Texte>
              </>
            )}
            {t && montre('hauteurs') && P.map((p, i) => { const [x, y] = longue(p, t.pieds[i]); return F.distance(p, t.pieds[i]) > 0.05 && <L key={i} a={x} b={y} stroke="#c2255c" strokeWidth="0.05" />; })}
            {t && montre('mediatrices') && P.map((p, i) => { const q = P[(i + 1) % 3]; const mi = F.milieu(p, q); const [x, y] = longue(mi, { x: mi.x - (q.y - p.y), y: mi.y + (q.x - p.x) }); return <L key={i} a={x} b={y} stroke="#0e7490" strokeWidth="0.05" />; })}
            {t && montre('bissectrices') && P.map((p, i) => { const [x, y] = longue(p, t.inscrit); return <L key={i} a={x} b={y} stroke="#b9650b" strokeWidth="0.05" />; })}
            {t && montre('cercle') && <circle cx={t.circonscrit.x} cy={-t.circonscrit.y} r={t.rayon} fill="none" stroke="#c0392b" strokeWidth="0.07" />}
            {montre('angles') && r.angles.map((a, i) => <Angle key={a.nom} o={P[i]} a={P[(i + n - 1) % n]} b={P[(i + 1) % n]} valeur={a.valeur} couleur={COUL[i]} />)}
            {!sym && montre('longueurs') && r.cotes.map((k, i) => <Texte key={k.nom} p={dehors(P[i], P[(i + 1) % n])}>{F.cm(k.valeur)}</Texte>)}
            {montre('diagonales') && inter && r.diagonales.map((d, i) => <Texte key={d.nom} p={{ x: inter.x + (P[i].x - inter.x) * 0.5, y: inter.y + (P[i].y - inter.y) * 0.5 }}>{`${d.nom} = ${F.cm(d.valeur)}`}</Texte>)}
            {!sym && montre('aire') && <Texte p={{ x: c.x, y: c.y - 0.9 }} className="fg2-aire">{F.nf(r.aire, 2)} cm²</Texte>}
            {P.map((p, i) => (
              <Poignee key={i} id={F.NOMS[i]} svg={svg} p={p} nom={F.NOMS[i]} couleur={sym ? COUL[0] : COUL[i]} actif={sommet === i} onGlisse={(q) => actions.deplacer(i, q)} onTouche={sym ? undefined : () => actions.choisirSommet(i)} onFleche={(x, y) => actions.pousser(i, x, y)} />
            ))}
            {sym && (
              <>
                <Poignee id="O" svg={svg} p={m.centre} nom="O" couleur="#0a2257" onGlisse={actions.deplacerCentre} onFleche={(x, y) => actions.pousser('O', x, y)} />
                <Poignee id="A2" svg={svg} p={m.essai} nom="A′" couleur={juste ? '#17823b' : '#c0392b'} onGlisse={actions.deplacerEssai} onFleche={(x, y) => actions.pousser('essai', x, y)} />
              </>
            )}
          </>
        )}
      </svg>
    </div>
  );
}

function croisement([a, b, c, d]) {
  const D = (c.x - a.x) * (d.y - b.y) - (c.y - a.y) * (d.x - b.x);
  const t = ((b.x - a.x) * (d.y - b.y) - (b.y - a.y) * (d.x - b.x)) / D;
  return { x: a.x + t * (c.x - a.x), y: a.y + t * (c.y - a.y) };
}
