'use client';
// Tableau de proportionnalité : l'élève change les valeurs, voit les quotients de chaque
// colonne, le verdict (proportionnel ou non, coefficient) et les points dans un repère,
// alignés avec l'origine quand il y a proportionnalité. Calculs : proportionnalite.js.
import { useMemo, useRef, useState } from 'react';
import { coefficient, quotients } from '@/lib/maths/proportionnalite';
import { arrondi, ecrireFr, lireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import useLargeur from './useLargeur';
import './nombres.css';

const ecrireQ = (q) => {
  if (q == null) return '—';
  const r = arrondi(q, 3);
  return r === q ? ecrireFr(q) : `≈ ${ecrireFr(r, { decimales: 3 })}`;
};

// Pas de graduation « rond » (1, 2, 5, 10, 20, 50…) pour environ 5 graduations jusqu'à max.
function pasRond(max) {
  const brut = max / 5;
  const p = 10 ** Math.floor(Math.log10(brut || 1));
  return [1, 2, 5, 10].map((m) => m * p).find((v) => v >= brut) ?? 10 * p;
}

function Graphe({ points, k, grandeurs, largeur }) {
  const W = Math.min(460, largeur);
  const H = Math.round(W * 0.68);
  const m = { g: 44, b: 34, h: 14, d: 16 };
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const maxX = Math.max(1, ...xs) * 1.1;
  const maxY = Math.max(1, ...ys) * 1.1;
  const px = pasRond(maxX);
  const py = pasRond(maxY);
  const X = (x) => m.g + (x / maxX) * (W - m.g - m.d);
  const Y = (y) => H - m.b - (y / maxY) * (H - m.b - m.h);
  const gx = [];
  for (let v = px; v <= maxX; v += px) gx.push(arrondi(v, 6));
  const gy = [];
  for (let v = py; v <= maxY; v += py) gy.push(arrondi(v, 6));
  const fin = k != null ? Math.min(maxX, maxY / Math.max(k, 1e-9)) : 0;
  return (
    <svg className="nb-graphe" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Graphique : ${grandeurs.y} en fonction de ${grandeurs.x}. ${k != null ? 'Les points sont alignés avec l’origine.' : 'Les points ne sont pas alignés avec l’origine.'}`}>
      <rect x={m.g} y={m.h} width={W - m.g - m.d} height={H - m.b - m.h} className="nb-repere-fond" />
      {gx.map((v) => (
        <g key={`x${v}`}>
          <line x1={X(v)} y1={Y(0)} x2={X(v)} y2={m.h} className="nb-repere-grille" />
          <text x={X(v)} y={H - m.b + 16} textAnchor="middle" className="nb-repere-txt">
            {ecrireFr(v)}
          </text>
        </g>
      ))}
      {gy.map((v) => (
        <g key={`y${v}`}>
          <line x1={X(0)} y1={Y(v)} x2={W - m.d} y2={Y(v)} className="nb-repere-grille" />
          <text x={m.g - 6} y={Y(v)} textAnchor="end" dominantBaseline="central" className="nb-repere-txt">
            {ecrireFr(v)}
          </text>
        </g>
      ))}
      <line x1={X(0)} y1={Y(0)} x2={W - m.d} y2={Y(0)} className="nb-repere-axe" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={m.h} className="nb-repere-axe" />
      <text x={m.g - 6} y={Y(0) + 14} textAnchor="end" className="nb-repere-txt">
        0
      </text>
      {k != null ? <line x1={X(0)} y1={Y(0)} x2={X(fin)} y2={Y(fin * k)} className="nb-repere-droite" /> : null}
      {points.map(([x, y], i) => (
        <circle key={i} cx={X(x)} cy={Y(y)} r={5.5} className="nb-repere-point" />
      ))}
    </svg>
  );
}

export default function Proportionnalite({ grandeurs = { x: 'Nombre de cahiers', y: 'Prix (F CFA)' }, valeurs = [[1, 150], [2, 300], [5, 750], [8, 1200]], modifiable = true, graphique = true }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const largeur = useLargeur(cadre);
  const [cases, setCases] = useState(() => valeurs.map(([x, y]) => [ecrireFr(x), ecrireFr(y)]));
  const lus = cases.map(([x, y]) => [lireFr(x), lireFr(y)]);
  const complets = lus.every(([x, y]) => x != null && y != null && x >= 0 && y >= 0);
  const nums = complets ? lus : null;
  const qs = useMemo(() => (nums ? quotients(nums) : []), [nums]);
  const k = nums ? coefficient(nums) : null;
  const premier = qs.find((q) => q != null);

  const changer = (i, j) => (e) => {
    const t = e.target.value;
    setCases((c) => c.map((col, a) => (a === i ? col.map((v, b) => (b === j ? t : v)) : col)));
  };

  return (
    <div className="nb" ref={cadre} data-pret={monte ? '' : undefined}>
      <div className="nb-cadre">
        <table className="nb-tableau">
          <tbody>
            {[0, 1].map((j) => (
              <tr key={j}>
                <th scope="row">{j === 0 ? grandeurs.x : grandeurs.y}</th>
                {cases.map((col, i) => (
                  <td key={i}>
                    {modifiable ? (
                      <input inputMode="decimal" aria-label={`${j === 0 ? grandeurs.x : grandeurs.y}, colonne ${i + 1}`} value={col[j]} onChange={changer(i, j)} />
                    ) : (
                      col[j]
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="nb-quotients">
              <th scope="row">Quotient {grandeurs.y.split(' (')[0].toLowerCase()} : {grandeurs.x.split(' (')[0].toLowerCase()}</th>
              {cases.map((_, i) => (
                <td key={i} className={nums && qs[i] != null && premier != null && arrondi(qs[i] - premier, 9) !== 0 ? 'nb-different' : undefined}>
                  {nums ? ecrireQ(qs[i]) : '—'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className={nums && k != null ? 'nb-conclusion' : 'nb-phrase'} aria-live="polite">
        {!nums
          ? 'Écris des nombres positifs dans toutes les cases (virgule pour les décimaux).'
          : k != null
            ? `Tableau de proportionnalité : tous les quotients sont égaux. On passe de la première ligne à la deuxième en multipliant par ${ecrireQ(k)}, le coefficient de proportionnalité.`
            : 'Ce n’est pas un tableau de proportionnalité : les quotients ne sont pas tous égaux (en rouge, ceux qui diffèrent du premier).'}
      </p>
      {graphique && nums ? <Graphe points={nums} k={k} grandeurs={grandeurs} largeur={largeur} /> : null}
    </div>
  );
}
