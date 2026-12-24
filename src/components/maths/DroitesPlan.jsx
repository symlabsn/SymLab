'use client';
// Droites du plan (3e) : applications affines, systèmes de deux équations, inéquations à deux
// inconnues, applications affines par intervalles. Mode « droites » : une ou deux droites
// y = ax + b réglables et leur point commun. Mode « demi-plans » : une ou deux inéquations
// y ≤ ax + b et un point M à déplacer. Mode « morceaux » : une application affine par
// intervalles et un curseur pour lire les images. Calculs : src/lib/maths/droites.js.
import { useId, useRef, useState } from 'react';
import { RELATIONS, ecrireDroite, image, intersection, morceauDe, valeurFr, verifieDemiPlan } from '@/lib/maths/droites';
import { ecrireAffine } from '@/lib/maths/equations';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import useLargeur, { pointSvg } from './useLargeur';
import './nombres.css';

const M = { g: 44, d: 16, h: 16, b: 34 };
const NOMS = ['(D)', '(D′)'];
const pasJoli = (e) => {
  const p = 10 ** Math.floor(Math.log10(e / 8));
  return [1, 2, 5, 10].map((k) => k * p).find((x) => e / x <= 10) || 10 * p;
};
const graduer = (min, max, pas) => {
  const l = [];
  for (let k = Math.ceil(min / pas - 1e-9); k * pas <= max + 1e-9; k += 1) l.push(Math.round(k * pas * 1e6) / 1e6);
  return l;
};

export default function DroitesPlan({
  mode = 'droites',
  droites = [{ a: 1, b: 1 }],
  morceaux = null,
  cadre: [xmin, xmax, ymin, ymax] = [-5, 5, -5, 5],
  pasA = 0.5,
  pasB = 1,
  bornesA = [-4, 4],
  bornesB = null,
  pasX = 0.5,
  x0 = null,
  point = [1, 1],
  grandeurs = null,
  modifiable = true,
}) {
  const monte = useMonte();
  const boite = useRef(null);
  const svg = useRef(null);
  const clip = useId().replace(/:/g, '');
  const largeur = useLargeur(boite, { max: 620 });
  const [ds, setDs] = useState(droites);
  const [x, setX] = useState(x0 ?? (xmin + xmax) / 2);
  const [m, setM] = useState(point);
  const [prise, setPrise] = useState(false);
  const plans = mode === 'demi-plans';
  const pieces = mode === 'morceaux';

  const W = Math.min(largeur, 620);
  const H = Math.round(W * 0.72);
  const X = (u) => M.g + ((u - xmin) / (xmax - xmin)) * (W - M.g - M.d);
  const Y = (u) => H - M.b - ((u - ymin) / (ymax - ymin)) * (H - M.b - M.h);
  const [px, py] = [pasJoli(xmax - xmin), pasJoli(ymax - ymin)];
  const ax = Math.min(Math.max(0, ymin), ymax);
  const ay = Math.min(Math.max(0, xmin), xmax);
  const regler = (i, k, val) => setDs((l) => l.map((d, j) => (j === i ? { ...d, [k]: val } : d)));
  const [b0, b1] = bornesB || [ymin, ymax];
  const inter = !plans && !pieces && ds.length === 2 ? intersection(ds[0], ds[1]) : null;
  const accrocher = (u, pas, lo, hi) => Math.min(hi, Math.max(lo, Math.round(u / pas) * pas));
  const nx = grandeurs?.x || 'x';
  const ny = grandeurs?.y || 'y';

  const deplacer = (e) => {
    const [sx, sy] = pointSvg(svg.current, e);
    const u = xmin + ((sx - M.g) / (W - M.g - M.d)) * (xmax - xmin);
    const w = ymin + ((H - M.b - sy) / (H - M.b - M.h)) * (ymax - ymin);
    if (plans) setM([accrocher(u, pasX, xmin, xmax), accrocher(w, pasX, ymin, ymax)]);
    else setX(accrocher(u, pasX, xmin, xmax));
  };
  const clavier = (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!d) return;
    e.preventDefault();
    setM(([u, w]) => [accrocher(u + d[0] * pasX, pasX, xmin, xmax), accrocher(w + d[1] * pasX, pasX, ymin, ymax)]);
  };

  // Demi-plan : le trapèze entre la droite et le bord du cadre, du côté des solutions.
  const demiPlan = (d) => {
    const haut = d.signe.startsWith('>');
    const bord = haut ? ymax + 1000 * (ymax - ymin) : ymin - 1000 * (ymax - ymin);
    return `M${X(xmin)} ${Y(image(d, xmin))} L${X(xmax)} ${Y(image(d, xmax))} L${X(xmax)} ${Y(bord)} L${X(xmin)} ${Y(bord)} Z`;
  };
  const f = pieces ? morceauDe(morceaux, x) : null;
  const yx = pieces ? image(f, x) : null;
  const ok = plans ? ds.map((d) => verifieDemiPlan(d, m[0], m[1])) : [];

  return (
    <div className="nb" ref={boite} data-pret={monte ? '' : undefined}>
      {modifiable && !pieces
        ? ds.map((d, i) => (
            <div key={i}>
              <p className="nb-phrase">
                <span className={`nb-dr-nom nb-dr-${i}`}>{NOMS[i]}</span> : <b>{plans ? `y ${RELATIONS[d.signe].texte} ${ecrireAffine(d.a, d.b)}` : ecrireDroite(d)}</b>
                {d.nom ? ` (${d.nom})` : ''}
              </p>
              <div className="nb-curseurs">
                <label className="nb-curseur">
                  <span>a = {ecrireFr(d.a)}</span>
                  <input type="range" min={bornesA[0]} max={bornesA[1]} step={pasA} value={d.a} aria-label={`Coefficient a de ${NOMS[i]}`} aria-valuetext={ecrireFr(d.a)} onChange={(e) => regler(i, 'a', Number(e.target.value))} />
                </label>
                <label className="nb-curseur">
                  <span>b = {ecrireFr(d.b)}</span>
                  <input type="range" min={b0} max={b1} step={pasB} value={d.b} aria-label={`Terme constant b de ${NOMS[i]}`} aria-valuetext={ecrireFr(d.b)} onChange={(e) => regler(i, 'b', Number(e.target.value))} />
                </label>
              </div>
              {plans ? (
                <div className="geo-options" role="group" aria-label={`Signe de l’inéquation ${i + 1}`}>
                  {Object.entries(RELATIONS).map(([k, s]) => (
                    <button key={k} type="button" className="chip" aria-pressed={d.signe === k} onClick={() => regler(i, 'signe', k)}>
                      y {s.texte} ax + b
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ))
        : null}
      <svg
        ref={svg}
        className="nb-repere"
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        style={{ maxWidth: W, margin: '0 auto' }}
        role="group"
        aria-label={`Repère : ${nx} de ${ecrireFr(xmin)} à ${ecrireFr(xmax)}, ${ny} de ${ecrireFr(ymin)} à ${ecrireFr(ymax)}`}
        onPointerDown={(e) => {
          if (!plans && !pieces) return;
          e.preventDefault();
          svg.current.setPointerCapture?.(e.pointerId);
          setPrise(true);
          deplacer(e);
        }}
        onPointerMove={(e) => prise && e.buttons && deplacer(e)}
        onPointerUp={() => setPrise(false)}
        onPointerCancel={() => setPrise(false)}
      >
        <defs>
          <clipPath id={clip}>
            <rect x={X(xmin)} y={Y(ymax)} width={X(xmax) - X(xmin)} height={Y(ymin) - Y(ymax)} />
          </clipPath>
        </defs>
        <rect x={X(xmin)} y={Y(ymax)} width={X(xmax) - X(xmin)} height={Y(ymin) - Y(ymax)} className="nb-repere-fond" />
        <path d={`${graduer(xmin, xmax, px).map((u) => `M${X(u)} ${Y(ymin)}V${Y(ymax)}`).join('')}${graduer(ymin, ymax, py).map((u) => `M${X(xmin)} ${Y(u)}H${X(xmax)}`).join('')}`} className="nb-repere-grille" />
        <g clipPath={`url(#${clip})`}>
          {plans ? ds.map((d, i) => <path key={i} d={demiPlan(d)} className={`nb-dr-plan nb-dr-plan-${i}`} />) : null}
        </g>
        <line x1={X(xmin)} y1={Y(ax)} x2={X(xmax)} y2={Y(ax)} className="nb-repere-axe" />
        <line x1={X(ay)} y1={Y(ymin)} x2={X(ay)} y2={Y(ymax)} className="nb-repere-axe" />
        {graduer(xmin, xmax, px).map((u) => (
          <text key={u} x={X(u)} y={Y(ax) + 15} textAnchor="middle" className="nb-repere-txt">
            {ecrireFr(u)}
          </text>
        ))}
        {graduer(ymin, ymax, py)
          .filter((u) => u !== ax || ax !== 0)
          .map((u) => (
            <text key={u} x={X(ay) - 6} y={Y(u)} textAnchor="end" dominantBaseline="central" className="nb-repere-txt">
              {ecrireFr(u)}
            </text>
          ))}
        <text x={X(xmax)} y={Y(ax) - 8} textAnchor="end" className="nb-repere-txt">
          {nx}
        </text>
        <text x={X(ay) + 7} y={Y(ymax) + 11} className="nb-repere-txt">
          {ny}
        </text>
        <g clipPath={`url(#${clip})`}>
          {pieces
            ? morceaux.map((p, i) => {
                const debut = i ? morceaux[i - 1].jusqua : xmin;
                const fin = p.jusqua ?? xmax;
                return <line key={i} x1={X(debut)} y1={Y(image(p, debut))} x2={X(fin)} y2={Y(image(p, fin))} className={`nb-dr-ligne nb-dr-${i % 2}`} />;
              })
            : ds.map((d, i) => (
                <line key={i} x1={X(xmin)} y1={Y(image(d, xmin))} x2={X(xmax)} y2={Y(image(d, xmax))} className={`nb-dr-ligne nb-dr-${i}`} strokeDasharray={plans && !d.signe.includes('=') ? '7 5' : undefined} />
              ))}
          {inter?.type === 'secantes' ? (
            <>
              <path d={`M${X(inter.x)} ${Y(ax)}V${Y(inter.y)}H${X(ay)}`} fill="none" className="nb-repere-guide" />
              <circle cx={X(inter.x)} cy={Y(inter.y)} r={6} className="nb-repere-point" />
            </>
          ) : null}
          {pieces ? (
            <>
              <path d={`M${X(x)} ${Y(ax)}V${Y(yx)}H${X(ay)}`} fill="none" className="nb-repere-guide" />
              <circle cx={X(x)} cy={Y(yx)} r={7} className="nb-repere-point" />
            </>
          ) : null}
          {plans ? (
            <g className="nb-repere-poignee" tabIndex={0} role="button" aria-label={`Point M de coordonnées ${ecrireFr(m[0])} et ${ecrireFr(m[1])}. Flèches pour le déplacer.`} onKeyDown={clavier}>
              <circle cx={X(m[0])} cy={Y(m[1])} r={16} className="nb-repere-halo" />
              <circle cx={X(m[0])} cy={Y(m[1])} r={6.5} className="nb-repere-point" />
              <text x={X(m[0]) + 9} y={Y(m[1]) - 10} className="nb-repere-nom">
                M
              </text>
            </g>
          ) : null}
        </g>
      </svg>
      {inter ? (
        <p className="nb-conclusion" aria-live="polite">
          {inter.type === 'secantes'
            ? `Les droites se coupent au point d’abscisse x ${valeurFr(inter.x)} et d’ordonnée y ${valeurFr(inter.y)} : le système a une seule solution, ce couple.`
            : inter.type === 'paralleles'
              ? 'Même coefficient directeur, termes constants différents : les droites sont parallèles, le système n’a pas de solution.'
              : 'Les deux équations donnent la même droite : tous les points de la droite sont solutions.'}
        </p>
      ) : null}
      {!plans && !pieces && ds.length === 1 ? (
        <p className="nb-phrase" aria-live="polite">
          {ds[0].a > 0 ? 'a est positif : la droite monte.' : ds[0].a < 0 ? 'a est négatif : la droite descend.' : 'a est nul : l’application est constante.'} Quand x augmente de 1, y {ds[0].a < 0 ? 'diminue' : 'augmente'} de{' '}
          {ecrireFr(Math.abs(ds[0].a))}. La droite coupe l’axe des ordonnées à {ecrireFr(ds[0].b)}.
        </p>
      ) : null}
      {pieces ? (
        <>
          <label className="nb-curseur">
            <span>
              {nx} : {ecrireFr(x)}
            </span>
            <input type="range" min={xmin} max={xmax} step={pasX} value={x} aria-valuetext={ecrireFr(x)} onChange={(e) => setX(Number(e.target.value))} />
          </label>
          <p className="nb-conclusion" aria-live="polite">
            Sur cet intervalle, {ny} s’écrit {ecrireAffine(f.a, f.b)}. Pour x = {ecrireFr(x)} : {ny} {valeurFr(yx)}.
          </p>
        </>
      ) : null}
      {plans ? (
        <p className={ok.every(Boolean) ? 'nb-conclusion' : 'nb-phrase'} aria-live="polite">
          M({ecrireFr(m[0])} ; {ecrireFr(m[1])}) :{' '}
          {ds
            .map((d, i) => `${ecrireFr(m[1])} ${RELATIONS[d.signe].texte} ${ecrireFr(Math.round(image(d, m[0]) * 100) / 100)} est ${ok[i] ? 'vrai' : 'faux'}`)
            .join(' ; ')}
          . {ok.every(Boolean) ? `Ce couple est solution${ds.length > 1 ? ' du système' : ''}.` : `Ce couple n’est pas solution${ds.length > 1 ? ' du système' : ''}.`}
        </p>
      ) : null}
    </div>
  );
}
