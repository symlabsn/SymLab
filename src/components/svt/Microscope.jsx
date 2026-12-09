'use client';
// Microscope optique virtuel : choix de la lame, des objectifs ×4, ×10, ×40, vis de mise au
// point, déplacement de la lame au doigt ou aux flèches, colorant, légendes. Modèle et tailles :
// src/lib/svt/microscope.js (dessins schématiques, pas des photographies).
import { useId, useMemo, useRef, useState } from 'react';
import useMonte from '@/components/useMonte';
import { barreEchelle, cellulesOignon, champMicrometres, echelle, flou, grossissement, infusoires, levures, OBJECTIFS } from '@/lib/svt/microscope';
import { ecrireFr } from '@/lib/maths/nombres';
import './svt.css';

const LAMES = {
  oignon: 'Épiderme de bulbe d’oignon',
  infusoires: 'Infusion (eau de mare) : infusoires',
  levures: 'Levures de boulangerie dans de l’eau sucrée',
};
const R = 200; // rayon du champ dans le dessin

function proche(objets, x, y) {
  let m = null;
  let d = Infinity;
  for (const o of objets) {
    const dd = (o.cx - x) ** 2 + (o.cy - y) ** 2;
    if (dd < d) {
      d = dd;
      m = o;
    }
  }
  return m;
}

export default function Microscope({ lame: lameDepart = 'oignon', lames = Object.keys(LAMES), colorant: colorantDepart = false }) {
  const monte = useMonte();
  const id = useId().replace(/:/g, '');
  const [lame, setLame] = useState(lameDepart);
  const [objectif, setObjectif] = useState(4);
  const [mise, setMise] = useState(32);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [colorant, setColorant] = useState(colorantDepart);
  const [legendes, setLegendes] = useState(true);
  const glisse = useRef(null);
  const svg = useRef(null);

  const cellules = useMemo(() => cellulesOignon(), []);
  const paramecies = useMemo(() => infusoires(), []);
  const levs = useMemo(() => levures(), []);
  const k = echelle(objectif, 2 * R);
  const f = flou(mise, objectif);
  const champ = champMicrometres(objectif);
  const X = (x) => (x - pos.x) * k;
  const Y = (y) => (y - pos.y) * k;
  const visible = (x, y, marge) => Math.hypot((x - pos.x) * k, (y - pos.y) * k) < R + marge * k;

  const deplacer = (dx, dy) => setPos((p) => ({ x: Math.max(-1500, Math.min(1500, p.x + dx)), y: Math.max(-1000, Math.min(1000, p.y + dy)) }));
  const auClavier = (e) => {
    const pas = champ / 10;
    const t = { ArrowLeft: [-pas, 0], ArrowRight: [pas, 0], ArrowUp: [0, -pas], ArrowDown: [0, pas] }[e.key];
    if (t) {
      e.preventDefault();
      deplacer(...t);
    }
  };
  const versSvg = (e) => {
    const r = svg.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 2 * R, y: ((e.clientY - r.top) / r.height) * 2 * R };
  };

  let dessin = null;
  let reperes = [];
  if (lame === 'oignon') {
    const vues = cellules.filter((c) => visible(c.x + c.l / 2, c.y + c.h / 2, 260));
    dessin = vues.map((c) => (
      <g key={c.id}>
        <rect x={X(c.x)} y={Y(c.y)} width={c.l * k} height={c.h * k} fill={colorant ? '#dfe9fb' : '#f3efe2'} stroke="#8a7a52" strokeWidth={Math.max(0.6, 2.5 * k)} />
        <ellipse cx={X(c.nx)} cy={Y(c.ny)} rx={12 * k} ry={9 * k} fill={colorant ? '#1f3f8f' : '#e7e0cc'} stroke={colorant ? '#14306f' : '#cfc5a8'} strokeWidth={0.5} />
      </g>
    ));
    reperes = vues.map((c) => ({ cx: X(c.nx), cy: Y(c.ny), c }));
  } else if (lame === 'infusoires') {
    const vues = paramecies.filter((p) => visible(p.x, p.y, 200));
    dessin = vues.map((p) => {
      const L = p.longueur * k;
      const t = `translate(${X(p.x)} ${Y(p.y)}) rotate(${p.angle})`;
      return p.division ? (
        <g key={p.id} transform={t}>
          <ellipse cx={-L * 0.26} cy={0} rx={L * 0.28} ry={L * 0.17} fill="#d9e6c8" stroke="#5d7444" strokeWidth={1} />
          <ellipse cx={L * 0.26} cy={0} rx={L * 0.28} ry={L * 0.17} fill="#d9e6c8" stroke="#5d7444" strokeWidth={1} />
          <ellipse cx={-L * 0.26} cy={0} rx={L * 0.07} ry={L * 0.05} fill="#7d8f5f" />
          <ellipse cx={L * 0.26} cy={0} rx={L * 0.07} ry={L * 0.05} fill="#7d8f5f" />
        </g>
      ) : (
        <g key={p.id} transform={t}>
          <ellipse cx={0} cy={0} rx={L / 2} ry={L * 0.18} fill="#d9e6c8" stroke="#5d7444" strokeWidth={1} />
          <ellipse cx={L * 0.05} cy={0} rx={L * 0.09} ry={L * 0.06} fill="#7d8f5f" />
        </g>
      );
    });
    reperes = vues.map((p) => ({ cx: X(p.x), cy: Y(p.y), p }));
  } else {
    const vues = levs.filter((l) => visible(l.x, l.y, 20));
    dessin = vues.map((l) => {
      const a = (l.angle * Math.PI) / 180;
      return (
        <g key={l.id}>
          <circle cx={X(l.x)} cy={Y(l.y)} r={(l.d / 2) * k} fill="#efe4c4" stroke="#8b7a4a" strokeWidth={0.6} />
          {l.bourgeon ? <circle cx={X(l.x + Math.cos(a) * l.d * 0.7)} cy={Y(l.y + Math.sin(a) * l.d * 0.7)} r={(l.d / 4) * k} fill="#efe4c4" stroke="#8b7a4a" strokeWidth={0.6} /> : null}
        </g>
      );
    });
    reperes = vues.map((l) => ({ cx: X(l.x), cy: Y(l.y), l }));
  }

  const net = f < 1;
  const cible = legendes && net && objectif >= 10 ? proche(reperes, 0, 0) : null;
  const barre = barreEchelle(objectif);
  let etiquettes = null;
  if (cible && lame === 'oignon' && objectif === 40) {
    const c = cible.c;
    etiquettes = (
      <>
        <line x1={cible.cx} y1={cible.cy} x2={cible.cx + 60} y2={cible.cy - 70} stroke="#0b2a6b" strokeWidth={1.5} />
        <text x={cible.cx + 62} y={cible.cy - 74} className="svt-legende">noyau</text>
        <line x1={X(c.x + c.l * 0.15)} y1={Y(c.y)} x2={X(c.x + c.l * 0.15) - 40} y2={Y(c.y) - 50} stroke="#0b2a6b" strokeWidth={1.5} />
        <text x={X(c.x + c.l * 0.15) - 120} y={Y(c.y) - 54} className="svt-legende">paroi</text>
        <line x1={X(c.x + c.l * 0.8)} y1={Y(c.y + c.h * 0.7)} x2={X(c.x + c.l * 0.8) + 30} y2={Y(c.y + c.h * 0.7) + 60} stroke="#0b2a6b" strokeWidth={1.5} />
        <text x={X(c.x + c.l * 0.8) + 4} y={Y(c.y + c.h * 0.7) + 76} className="svt-legende">cytoplasme</text>
      </>
    );
  } else if (cible && lame !== 'oignon') {
    const texte = lame === 'infusoires' ? (cible.p.division ? 'paramécie en division' : 'paramécie') : cible.l.bourgeon ? 'levure qui bourgeonne' : 'levure';
    etiquettes = (
      <>
        <line x1={cible.cx} y1={cible.cy} x2={cible.cx + 50} y2={cible.cy - 60} stroke="#0b2a6b" strokeWidth={1.5} />
        <text x={Math.min(cible.cx + 52, R - 130)} y={cible.cy - 64} className="svt-legende">{texte}</text>
      </>
    );
  }

  const conseils = [];
  if (f >= 3) conseils.push('L’image est floue : tourne la vis de mise au point.');
  else if (f >= 1) conseils.push('Presque net : affine la mise au point.');
  if (lame === 'oignon' && !colorant && objectif === 40) conseils.push('Sans colorant, le noyau se voit mal : ajoute une goutte de bleu de méthylène.');
  if (lame === 'levures' && objectif < 40) conseils.push('Les levures sont minuscules (quelques micromètres) : il faut l’objectif ×40.');

  return (
    <div className="svt-micro" data-pret={monte ? '' : undefined}>
      <div
        className="svt-oculaire"
        tabIndex={0}
        role="img"
        aria-label={`Champ du microscope, grossissement ×${grossissement(objectif)} : ${LAMES[lame]}. Flèches pour déplacer la lame.`}
        onKeyDown={auClavier}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          glisse.current = versSvg(e);
        }}
        onPointerMove={(e) => {
          if (!glisse.current) return;
          const p = versSvg(e);
          deplacer(-(p.x - glisse.current.x) / k, -(p.y - glisse.current.y) / k);
          glisse.current = p;
        }}
        onPointerUp={() => {
          glisse.current = null;
        }}
      >
        <svg ref={svg} viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} aria-hidden="true">
          <defs>
            <filter id={`flou-${id}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={f} />
            </filter>
          </defs>
          <rect x={-R} y={-R} width={2 * R} height={2 * R} fill={lame === 'oignon' && colorant ? '#f2f6ff' : '#f7f3e8'} />
          <g filter={f > 0.05 ? `url(#flou-${id})` : undefined}>{dessin}</g>
          {etiquettes}
          <g transform={`translate(${-(barre * k) / 2} ${R - 34})`}>
            <rect x={-6} y={-16} width={barre * k + 12} height={26} rx={6} fill="rgba(255,255,255,.85)" />
            <line x1={0} y1={0} x2={barre * k} y2={0} stroke="#0b2a6b" strokeWidth={3} />
            <text x={(barre * k) / 2} y={-4} textAnchor="middle" className="svt-legende" style={{ fontSize: 11 }}>
              {barre >= 1000 ? `${ecrireFr(barre / 1000)} mm` : `${barre} µm`}
            </text>
          </g>
        </svg>
      </div>
      <div className="svt-reglages">
        <label>
          Lame
          <select value={lame} onChange={(e) => setLame(e.target.value)} style={{ minHeight: 40, borderRadius: 10, border: '1px solid var(--line)', padding: '0 8px' }}>
            {lames.map((l) => (
              <option key={l} value={l}>
                {LAMES[l]}
              </option>
            ))}
          </select>
        </label>
        <div role="group" aria-label="Objectif" className="svt-barre">
          {OBJECTIFS.map((o) => (
            <button key={o} type="button" className="chip" aria-pressed={objectif === o} onClick={() => setObjectif(o)}>
              Objectif ×{o}
            </button>
          ))}
        </div>
        <label>
          Vis de mise au point
          <input className="svt-curseur" type="range" min={0} max={100} value={mise} onChange={(e) => setMise(Number(e.target.value))} aria-valuetext={net ? 'image nette' : 'image floue'} />
        </label>
        {lame === 'oignon' ? (
          <button type="button" className="chip" aria-pressed={colorant} onClick={() => setColorant(!colorant)}>
            Bleu de méthylène
          </button>
        ) : null}
        <button type="button" className="chip" aria-pressed={legendes} onClick={() => setLegendes(!legendes)}>
          Légendes
        </button>
        <p className="svt-note" aria-live="polite">
          Grossissement ×{grossissement(objectif)} (oculaire ×10, objectif ×{objectif}) ; champ d’environ {ecrireFr(champ / 1000)} mm de diamètre.
        </p>
        {conseils.map((c) => (
          <p key={c} className="svt-note" style={{ color: 'var(--ink)' }}>
            {c}
          </p>
        ))}
      </div>
    </div>
  );
}
