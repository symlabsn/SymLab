'use client';
// Repère du plan : quadrillage, axes gradués, origine O ; points déplaçables au doigt, à la
// souris ou aux flèches (accrochés au pas), coordonnées écrites « A(2 ; −1) ». Avec `cible`,
// l'élève doit placer un point et reçoit une aide. Calculs : src/lib/maths/repere.js.
import { useRef, useState } from 'react';
import { accrocher, aideCible, ecrireCoordonnees, position } from '@/lib/maths/repere';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import useLargeur, { pointSvg } from './useLargeur';
import './nombres.css';

const MARGE = 26;

export default function ReperePlan({ xmin = -5, xmax = 5, ymin = -5, ymax = 5, points = [], deplacables = true, pas = 1, cible = null }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const svg = useRef(null);
  const largeur = useLargeur(cadre);
  const depart = points.length ? points : cible ? [{ nom: cible.nom, x: 0, y: 0 }] : [{ nom: 'A', x: 2, y: 1 }];
  const [pts, setPts] = useState(depart);
  const [actif, setActif] = useState(null);

  const u = Math.min(46, (Math.min(largeur, 620) - 2 * MARGE) / (xmax - xmin));
  const W = u * (xmax - xmin) + 2 * MARGE;
  const H = u * (ymax - ymin) + 2 * MARGE;
  const X = (x) => MARGE + (x - xmin) * u;
  const Y = (y) => MARGE + (ymax - y) * u;
  const ax = Math.min(Math.max(0, xmin), xmax);
  const ay = Math.min(Math.max(0, ymin), ymax);
  const pasTexte = u < 22 ? 2 : 1;

  const deplacer = (i, x, y) => setPts((l) => l.map((p, j) => (j === i ? { ...p, x: accrocher(x, pas, xmin, xmax), y: accrocher(y, pas, ymin, ymax) } : p)));
  const auClavier = (i) => (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!d) return;
    e.preventDefault();
    deplacer(i, pts[i].x + d[0] * pas, pts[i].y + d[1] * pas);
  };

  const lignes = [];
  for (let x = Math.ceil(xmin); x <= xmax; x += 1) lignes.push(`M${X(x)} ${Y(ymin)} V${Y(ymax)}`);
  for (let y = Math.ceil(ymin); y <= ymax; y += 1) lignes.push(`M${X(xmin)} ${Y(y)} H${X(xmax)}`);
  const pc = cible ? pts.findIndex((p) => p.nom === cible.nom) : -1;
  const aide = pc >= 0 ? aideCible(cible, pts[pc].x, pts[pc].y) : null;

  return (
    <div className="nb" ref={cadre} data-pret={monte ? '' : undefined}>
      <svg
        ref={svg}
        className="nb-repere"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        style={{ maxWidth: W, margin: '0 auto' }}
        role="group"
        aria-label={`Repère du plan, abscisses de ${ecrireFr(xmin)} à ${ecrireFr(xmax)}, ordonnées de ${ecrireFr(ymin)} à ${ecrireFr(ymax)}`}
        onPointerMove={(e) => {
          if (actif == null || !e.buttons) return;
          const [sx, sy] = pointSvg(svg.current, e);
          deplacer(actif, xmin + (sx - MARGE) / u, ymax - (sy - MARGE) / u);
        }}
        onPointerUp={() => setActif(null)}
        onPointerCancel={() => setActif(null)}
      >
        <rect x={X(xmin)} y={Y(ymax)} width={u * (xmax - xmin)} height={u * (ymax - ymin)} className="nb-repere-fond" />
        <path d={lignes.join(' ')} className="nb-repere-grille" />
        <line x1={X(xmin)} y1={Y(ay)} x2={X(xmax) + 10} y2={Y(ay)} className="nb-repere-axe" />
        <line x1={X(ax)} y1={Y(ymin)} x2={X(ax)} y2={Y(ymax) - 10} className="nb-repere-axe" />
        <path d={`M${X(xmax) + 4} ${Y(ay) - 5} L${X(xmax) + 11} ${Y(ay)} L${X(xmax) + 4} ${Y(ay) + 5}`} fill="none" className="nb-repere-axe" />
        <path d={`M${X(ax) - 5} ${Y(ymax) - 4} L${X(ax)} ${Y(ymax) - 11} L${X(ax) + 5} ${Y(ymax) - 4}`} fill="none" className="nb-repere-axe" />
        {Array.from({ length: Math.floor(xmax) - Math.ceil(xmin) + 1 }, (_, i) => Math.ceil(xmin) + i)
          .filter((x) => x !== ax && x % pasTexte === 0)
          .map((x) => (
            <text key={`x${x}`} x={X(x)} y={Y(ay) + 15} textAnchor="middle" className="nb-repere-txt">
              {ecrireFr(x)}
            </text>
          ))}
        {Array.from({ length: Math.floor(ymax) - Math.ceil(ymin) + 1 }, (_, i) => Math.ceil(ymin) + i)
          .filter((y) => y !== ay && y % pasTexte === 0)
          .map((y) => (
            <text key={`y${y}`} x={X(ax) - 6} y={Y(y)} textAnchor="end" dominantBaseline="central" className="nb-repere-txt">
              {ecrireFr(y)}
            </text>
          ))}
        <text x={X(ax) - 6} y={Y(ay) + 15} textAnchor="end" className="nb-repere-nom">
          O
        </text>
        {pts.map((p) => (
          <g key={p.nom}>
            {p.x !== ax ? <line x1={X(p.x)} y1={Y(p.y)} x2={X(p.x)} y2={Y(ay)} className="nb-repere-guide" /> : null}
            {p.y !== ay ? <line x1={X(p.x)} y1={Y(p.y)} x2={X(ax)} y2={Y(p.y)} className="nb-repere-guide" /> : null}
          </g>
        ))}
        {pts.map((p, i) => (
          <g
            key={`p${p.nom}`}
            className={deplacables ? 'nb-repere-poignee' : undefined}
            tabIndex={deplacables ? 0 : undefined}
            role={deplacables ? 'button' : undefined}
            aria-label={`Point ${ecrireCoordonnees(p.nom, p.x, p.y)}${deplacables ? '. Flèches pour le déplacer.' : ''}`}
            onKeyDown={deplacables ? auClavier(i) : undefined}
            onPointerDown={
              deplacables
                ? (e) => {
                    e.preventDefault();
                    svg.current.setPointerCapture?.(e.pointerId);
                    setActif(i);
                  }
                : undefined
            }
          >
            <circle cx={X(p.x)} cy={Y(p.y)} r={16} className="nb-repere-halo" />
            <circle cx={X(p.x)} cy={Y(p.y)} r={6.5} className="nb-repere-point" />
            <text x={X(p.x) + 9} y={Y(p.y) - 11} className="nb-repere-nom">
              {p.nom}
            </text>
          </g>
        ))}
      </svg>
      <ul className="nb-points" aria-live="polite">
        {pts.map((p) => (
          <li key={p.nom}>{ecrireCoordonnees(p.nom, p.x, p.y)}</li>
        ))}
      </ul>
      {aide ? (
        <p className={aide.place ? 'nb-conclusion' : 'nb-phrase'} aria-live="polite">
          {cible && !aide.place ? `Place le point ${ecrireCoordonnees(cible.nom, cible.x, cible.y)}. ` : ''}
          {aide.texte}
        </p>
      ) : pts.length === 1 ? (
        <p className="nb-phrase">{position(pts[0].x, pts[0].y)}</p>
      ) : null}
    </div>
  );
}
