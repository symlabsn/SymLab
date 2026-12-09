'use client';
// Prisme droit et cylindre (5e) : vue en perspective cavalière (arêtes cachées en
// pointillés), patron à l'échelle et formules avec les valeurs (aire de la base, aire
// latérale, volume ; π ≈ 3,14). Calculs : src/lib/maths/solides.js.
import { useRef, useState } from 'react';
import { PI_COLLEGE, cylindre, prismeTriangle } from '@/lib/maths/solides';
import { arrondi, ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import useLargeur from './useLargeur';
import './geometrie.css';
import './nombres.css';

const VALEURS = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6];
const DIMS = {
  prisme: { a: 'Côté a de l’angle droit', b: 'Côté b de l’angle droit', h: 'Hauteur du prisme' },
  cylindre: { r: 'Rayon de la base', h: 'Hauteur' },
};
const DEPART = { prisme: { a: 3, b: 4, h: 5 }, cylindre: { r: 2, h: 5 } };
const nb = (x, d = 2) => ecrireFr(arrondi(x, d));
/** Vrai si x s’écrit exactement avec un chiffre après la virgule (3-4-5 : c = 5 exactement). */
const auDixieme = (x) => Math.abs(x - arrondi(x, 1)) < 1e-9;
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);

function cadrer(points, W, H, marge = 26) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const e = Math.min((W - 2 * marge) / (x1 - x0 || 1), (H - 2 * marge) / (y1 - y0 || 1), 46);
  const ox = (W - (x1 - x0) * e) / 2 - x0 * e;
  const oy = (H + (y1 - y0) * e) / 2 + y0 * e;
  return { e, P: ([x, y]) => [ox + x * e, oy - y * e] };
}

const ligne = (P, a, b, cls = 'geo-trait') => {
  const [x1, y1] = P(a);
  const [x2, y2] = P(b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className={cls} />;
};
const texte = (P, p, t, dx = 0, dy = 0) => {
  const [x, y] = P(p);
  return (
    <text x={x + dx} y={y + dy} className="geo-txt geo-mesure" textAnchor="middle" dominantBaseline="central">
      {t}
    </text>
  );
};

function VuePrisme({ d, W, H }) {
  const k = 0.5 * d.h;
  const delta = [k * COS, k * SIN];
  const A = [0, 0];
  const B = [d.a, 0];
  const C = [0, d.b];
  const [Ap, Bp, Cp] = [A, B, C].map((p) => [p[0] + delta[0], p[1] + delta[1]]);
  const { P } = cadrer([A, B, C, Ap, Bp, Cp], W, H);
  const poly = (pts, cls) => <polygon points={pts.map((p) => P(p).join(',')).join(' ')} className={cls} />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Prisme droit à base triangulaire en perspective cavalière">
      {poly([B, Bp, Cp, C], 'geo-surface')}
      {poly([A, B, C], 'geo-surface-2')}
      {ligne(P, A, Ap, 'geo-tirets')}
      {ligne(P, Ap, Bp, 'geo-tirets')}
      {ligne(P, Ap, Cp, 'geo-tirets')}
      {ligne(P, B, Bp)}
      {ligne(P, C, Cp)}
      {ligne(P, Bp, Cp)}
      {texte(P, [d.a / 2, 0], `a = ${nb(d.a)} cm`, 0, 14)}
      {texte(P, [0, d.b / 2], `b = ${nb(d.b)}`, -30, 0)}
      {texte(P, [d.a + delta[0] / 2, delta[1] / 2], `h = ${nb(d.h)}`, 34, 6)}
    </svg>
  );
}

function VueCylindre({ d, W, H }) {
  const ry = d.r * 0.35;
  const { P, e } = cadrer([[-d.r, -ry], [d.r, d.h + ry]], W, H);
  const [cx, cy0] = P([0, 0]);
  const [, cy1] = P([0, d.h]);
  const rx = d.r * e;
  const rye = ry * e;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Cylindre en perspective : deux disques de base et la surface latérale">
      <path d={`M${cx - rx} ${cy0} L${cx - rx} ${cy1} A${rx} ${rye} 0 0 1 ${cx + rx} ${cy1} L${cx + rx} ${cy0} A${rx} ${rye} 0 0 1 ${cx - rx} ${cy0} Z`} className="geo-surface" />
      <ellipse cx={cx} cy={cy1} rx={rx} ry={rye} className="geo-surface-2" />
      <path d={`M${cx - rx} ${cy0} A${rx} ${rye} 0 0 1 ${cx + rx} ${cy0}`} className="geo-tirets" />
      <line x1={cx} y1={cy1} x2={cx + rx} y2={cy1} className="geo-trait-3" />
      <line x1={cx} y1={cy0} x2={cx} y2={cy1} className="geo-tirets" />
      <circle cx={cx} cy={cy1} r={3} className="geo-fixe" />
      <text x={cx + rx / 2} y={cy1 - 10} className="geo-txt geo-mesure" textAnchor="middle">
        r = {nb(d.r)} cm
      </text>
      <text x={cx + rx + 8} y={(cy0 + cy1) / 2} className="geo-txt geo-mesure" dominantBaseline="central">
        h = {nb(d.h)}
      </text>
    </svg>
  );
}

function PatronPrisme({ d, c, W, H }) {
  const { a, b, h } = d;
  // Bandes a, b, c côte à côte (hauteur h) ; les deux triangles sur la bande a.
  const pts = [[0, -b], [a + b + c, h + b]];
  const { P } = cadrer(pts, W, H, 18);
  const rect = (x, w, cls) => <polygon points={[[x, 0], [x + w, 0], [x + w, h], [x, h]].map((p) => P(p).join(',')).join(' ')} className={cls} />;
  const tri = (pts2) => <polygon points={pts2.map((p) => P(p).join(',')).join(' ')} className="geo-surface-2" />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Patron du prisme : trois rectangles côte à côte et deux triangles rectangles">
      {rect(0, a, 'geo-surface')}
      {rect(a, b, 'geo-surface')}
      {rect(a + b, c, 'geo-surface')}
      {/* L’angle droit de chaque base est au sommet commun aux faces a et b : le patron se replie. */}
      {tri([[0, h], [a, h], [a, h + b]])}
      {tri([[0, 0], [a, 0], [a, -b]])}
      {texte(P, [a / 2, h / 2], nb(a))}
      {texte(P, [a + b / 2, h / 2], nb(b))}
      {texte(P, [a + b + c / 2, h / 2], auDixieme(c) ? nb(c, 1) : `≈ ${nb(c, 1)}`)}
      {texte(P, [a + b + c, h / 2], `h = ${nb(h)}`, 30)}
    </svg>
  );
}

function PatronCylindre({ d, W, H }) {
  const L = 2 * Math.PI * d.r;
  const { P, e } = cadrer([[0, -2 * d.r], [L, d.h + 2 * d.r]], W, H, 18);
  const [x0, y0] = P([0, d.h]);
  const [x1, y1] = P([L, 0]);
  const [cx, ch] = P([L / 2, d.h + d.r]);
  const [, cb] = P([L / 2, -d.r]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Patron du cylindre : un rectangle et deux disques">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} className="geo-surface" />
      <circle cx={cx} cy={ch} r={d.r * e} className="geo-surface-2" />
      <circle cx={cx} cy={cb} r={d.r * e} className="geo-surface-2" />
      {texte(P, [L / 2, d.h / 2], `longueur = périmètre de la base ≈ ${nb(2 * PI_COLLEGE * d.r)} cm`)}
    </svg>
  );
}

export default function PrismeCylindre({ solide = 'prisme', dimensions = null, patron = true, modifiable = true }) {
  const monte = useMonte();
  const cadre = useRef(null);
  const largeur = useLargeur(cadre);
  const type = DIMS[solide] ? solide : 'prisme';
  const [d, setD] = useState(() => ({ ...DEPART[type], ...(dimensions || {}) }));
  const [deplie, setDeplie] = useState(false);
  const W = Math.min(largeur, 560);
  const H = Math.round(Math.min(W * 0.7, 320));
  const prisme = type === 'prisme' ? prismeTriangle(d) : null;
  const cyl = type === 'cylindre' ? cylindre(d) : null;
  const pi = ecrireFr(PI_COLLEGE);
  const exact = prisme ? auDixieme(prisme.c) : true;
  const eg = exact ? '=' : '≈';
  const perimetre1 = prisme ? arrondi(d.a + d.b + arrondi(prisme.c, 1), 1) : 0;

  return (
    <div className="geo" ref={cadre} data-pret={monte ? '' : undefined}>
      {modifiable ? (
        <div className="nb-curseurs">
          {Object.entries(DIMS[type]).map(([k, lib]) => (
            <label key={k} className="nb-curseur">
              <span>
                {lib} : {nb(d[k])} cm
              </span>
              <input
                type="range"
                min={0}
                max={VALEURS.length - 1}
                step={1}
                value={Math.max(0, VALEURS.indexOf(d[k]))}
                onChange={(ev) => setD((x) => ({ ...x, [k]: VALEURS[Number(ev.target.value)] }))}
                aria-valuetext={`${nb(d[k])} cm`}
              />
            </label>
          ))}
        </div>
      ) : null}
      {patron ? (
        <div className="geo-options" role="group" aria-label="Vue">
          <button type="button" className="chip" aria-pressed={!deplie} onClick={() => setDeplie(false)}>
            Solide
          </button>
          <button type="button" className="chip" aria-pressed={deplie} onClick={() => setDeplie(true)}>
            Patron
          </button>
        </div>
      ) : null}
      <div className="nb-cadre">
        {type === 'prisme' ? deplie ? <PatronPrisme d={d} c={prisme.c} W={W} H={H} /> : <VuePrisme d={d} W={W} H={H} /> : deplie ? <PatronCylindre d={d} W={W} H={H} /> : <VueCylindre d={d} W={W} H={H} />}
      </div>
      {prisme ? (
        <ul className="geo-phrases">
          <li>
            Prisme droit : deux bases triangulaires superposables et parallèles, et trois faces latérales rectangulaires. Il a {prisme.faces} faces, {prisme.aretes} arêtes et {prisme.sommets} sommets.
          </li>
          <li>
            Aire de la base (triangle rectangle) = a × b : 2 = {nb(d.a)} × {nb(d.b)} : 2 = {nb(prisme.aireBase)} cm².
          </li>
          <li>
            Périmètre de la base = a + b + c {eg} {nb(d.a)} + {nb(d.b)} + {nb(prisme.c, 1)} = {nb(perimetre1, 1)} cm{exact ? '.' : ' (c, le troisième côté, est mesuré au millimètre).'}
          </li>
          <li>
            Aire latérale = périmètre de la base × hauteur {eg} {nb(perimetre1, 1)} × {nb(d.h)} = {nb(perimetre1 * d.h, 2)} cm².
          </li>
          <li>
            Volume = aire de la base × hauteur = {nb(prisme.aireBase)} × {nb(d.h)} = {nb(prisme.volume)} cm³.
          </li>
        </ul>
      ) : (
        <ul className="geo-phrases">
          <li>Cylindre de révolution : deux disques de base superposables et parallèles, reliés par une surface latérale qui, déroulée, est un rectangle.</li>
          <li>
            Périmètre de la base = 2 × π × r ≈ 2 × {pi} × {nb(d.r)} = {nb(cyl.perimetreBase)} cm. C’est la longueur du rectangle du patron.
          </li>
          <li>
            Aire de la base = π × r × r ≈ {pi} × {nb(d.r)} × {nb(d.r)} = {nb(cyl.aireBase)} cm².
          </li>
          <li>
            Aire latérale = périmètre de la base × hauteur ≈ {nb(cyl.perimetreBase)} × {nb(d.h)} = {nb(cyl.aireLaterale)} cm².
          </li>
          <li>
            Volume = aire de la base × hauteur ≈ {nb(cyl.aireBase)} × {nb(d.h)} = {nb(cyl.volume)} cm³.
          </li>
        </ul>
      )}
    </div>
  );
}
