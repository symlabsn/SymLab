'use client';
// Feuille de géométrie (SVG, unités en centimètres) : droites, cercles, points et instruments
// posés (règle graduée, rapporteur, équerre pour une distance). Ce qui est dessiné vient du
// modèle (src/lab-engine/models/geometrie) ; on zoome et on se déplace sans changer la figure.
import { memo, useEffect, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { FEUILLE, intersection, projete } from '@/lab-engine/models/geometrie/modele';

/** Sélection vide partagée : un nouveau tableau à chaque lecture ferait boucler React. */
const AUCUNE = [];
const nf = (x, d = 1) => x.toFixed(d).replace('.', ',');
const DEPART = { cx: FEUILLE.largeur / 2, cy: FEUILLE.hauteur / 2, l: FEUILLE.largeur + 1 };
const HAUT = (FEUILLE.hauteur + 1) / (FEUILLE.largeur + 1);

/** Extrémités d'une droite coupée par la feuille (avec une marge). */
function bornes(d) {
  const m = 0.4;
  const ts = [];
  const xmin = -m, xmax = FEUILLE.largeur + m, ymin = -m, ymax = FEUILLE.hauteur + m;
  if (Math.abs(d.dx) > 1e-9) ts.push((xmin - d.x) / d.dx, (xmax - d.x) / d.dx);
  if (Math.abs(d.dy) > 1e-9) ts.push((ymin - d.y) / d.dy, (ymax - d.y) / d.dy);
  const pts = ts
    .map((t) => ({ x: d.x + t * d.dx, y: d.y + t * d.dy, t }))
    .filter((p) => p.x >= xmin - 1e-6 && p.x <= xmax + 1e-6 && p.y >= ymin - 1e-6 && p.y <= ymax + 1e-6)
    .sort((a, b) => a.t - b.t);
  if (pts.length < 2) return null;
  // Demi-droite : elle part de son origine (x ; y) dans le sens de (dx ; dy).
  if (d.jusqua) return [{ x: d.x, y: d.y, t: 0 }, { ...d.jusqua, t: 1 }];
  if (d.demi) return [{ x: d.x, y: d.y, t: 0 }, pts[pts.length - 1]];
  return [pts[0], pts[pts.length - 1]];
}

/** Codage de l'angle droit entre une droite tracée à l'équerre et sa droite d'appui. */
function AngleDroit({ d, base }) {
  const s = intersection(d, base);
  if (!s) return null;
  const k = 0.35;
  const a = { x: s.x + k * base.dx, y: s.y + k * base.dy };
  const b = { x: s.x + k * d.dx, y: s.y + k * d.dy };
  const c = { x: a.x + k * d.dx, y: a.y + k * d.dy };
  return <path d={`M${a.x} ${a.y} L${c.x} ${c.y} L${b.x} ${b.y}`} className="gf-angle-droit" />;
}

/** Direction unitaire du sommet vers un point (côté d'un angle défini par trois points). */
function direction(f, o, a) {
  const O = f.points.find((p) => p.id === o);
  const A = f.points.find((p) => p.id === a);
  const l = O && A ? Math.hypot(A.x - O.x, A.y - O.y) : 0;
  return l ? { dx: (A.x - O.x) / l, dy: (A.y - O.y) / l } : { dx: 1, dy: 0 };
}

function Rapporteur({ lecture, d1, d2 }) {
  const { x, y } = lecture.repere;
  const r = 1.6;
  // Demi-disque posé sur la première droite, graduations tous les 10°.
  const base = Math.atan2(d1.dy, d1.dx);
  const ticks = [];
  for (let k = 0; k <= 18; k += 1) {
    const t = base - (k * Math.PI) / 18;
    const r2 = k % 9 === 0 ? r - 0.45 : r - 0.22;
    ticks.push(<line key={k} x1={x + r * Math.cos(t)} y1={y + r * Math.sin(t)} x2={x + r2 * Math.cos(t)} y2={y + r2 * Math.sin(t)} className="gf-rap-trait" />);
  }
  const a0 = { x: x + r * Math.cos(base), y: y + r * Math.sin(base) };
  const a1 = { x: x - r * Math.cos(base), y: y - r * Math.sin(base) };
  const dir2 = { x: d2.dx, y: d2.dy };
  return (
    <g className="gf-rapporteur" aria-hidden="true">
      <path d={`M${a0.x} ${a0.y} A ${r} ${r} 0 0 0 ${a1.x} ${a1.y} Z`} className="gf-rap-fond" />
      {ticks}
      <line x1={x - 1.9 * dir2.x} y1={y - 1.9 * dir2.y} x2={x + 1.9 * dir2.x} y2={y + 1.9 * dir2.y} className="gf-rap-lecture" />
      <text x={x} y={y - r - 0.25} textAnchor="middle" className="gf-lecture">
        {lecture.valeur === null ? '—' : `${nf(lecture.valeur, 0)}°`}
      </text>
    </g>
  );
}

function Regle({ lecture, distance = false }) {
  const { x, y, x2, y2 } = lecture.repere;
  const L = Math.hypot(x2 - x, y2 - y);
  if (L < 1e-6) return null;
  const ux = (x2 - x) / L;
  const uy = (y2 - y) / L;
  const nx = -uy * 0.55;
  const ny = ux * 0.55;
  const graduations = [];
  for (let k = 0; k <= Math.floor(L * 2 + 1e-9); k += 1) {
    const t = k / 2;
    const h = k % 2 === 0 ? 0.3 : 0.17;
    graduations.push(<line key={k} x1={x + ux * t + nx * 0.02} y1={y + uy * t + ny * 0.02} x2={x + ux * t + (nx / 0.55) * h} y2={y + uy * t + (ny / 0.55) * h} className="gf-regle-trait" />);
  }
  const mx = (x + x2) / 2 + nx * 1.5;
  const my = (y + y2) / 2 + ny * 1.5;
  return (
    <g className="gf-regle" aria-hidden="true">
      {distance && <line x1={x} y1={y} x2={x2} y2={y2} className="gf-distance" />}
      <path d={`M${x} ${y} L${x2} ${y2} L${x2 + nx} ${y2 + ny} L${x + nx} ${y + ny} Z`} className="gf-regle-fond" />
      {graduations}
      <text x={mx} y={my} textAnchor="middle" className="gf-lecture">
        {nf(lecture.valeur, 1)} cm
      </text>
    </g>
  );
}

function Feuille2D({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const lecture = useStore(store, (s) => s.resultat.lecture);
  const attente = useStore(store, (s) => s.extra.attente ?? AUCUNE);
  const outil = useStore(store, (s) => s.extra.outilGeo ?? 'point');
  const [vue, setVue] = useState(DEPART);
  const svg = useRef(null);
  const pan = useRef(null);

  useEffect(() => {
    if (!api) return;
    api.current = {
      zoom: (k) => setVue((v) => ({ ...v, l: Math.min(40, Math.max(4, v.l * k)) })),
      recentrer: () => setVue(DEPART),
      vueDessus: () => {},
    };
  }, [api]);

  const versFeuille = (e) => {
    const m = svg.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };
  const choisi = (id) => attente.some((a) => a.id === id);
  const h = vue.l * HAUT;
  const viewBox = `${vue.cx - vue.l / 2} ${vue.cy - h / 2} ${vue.l} ${h}`;
  const base = (d) => f.droites.find((x) => x.id === d.appuis?.[0]);
  const P = (id) => f.points.find((p) => p.id === id);
  const D = (id) => f.droites.find((d) => d.id === id);

  return (
    <svg
      ref={svg}
      className={`gf gf--${outil}`}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label="Feuille de géométrie"
      onPointerDown={(e) => {
        pan.current = { x0: e.clientX, y0: e.clientY, cx: vue.cx, cy: vue.cy, bouge: false };
      }}
      onPointerMove={(e) => {
        const p = pan.current;
        if (!p || !e.buttons) return;
        const dx = e.clientX - p.x0;
        const dy = e.clientY - p.y0;
        if (!p.bouge && Math.hypot(dx, dy) < 8) return;
        p.bouge = true;
        const k = vue.l / (svg.current?.clientWidth || 1);
        setVue((v) => ({ ...v, cx: p.cx - dx * k, cy: p.cy - dy * k }));
      }}
      onPointerUp={(e) => {
        const p = pan.current;
        pan.current = null;
        if (p?.bouge || e.target !== svg.current && !e.target.classList?.contains('gf-papier')) return;
        const q = versFeuille(e);
        if (q) actions.toucherFeuille(q.x, q.y);
      }}
    >
      <defs>
        <clipPath id="gf-cadre">
          <rect x={-0.3} y={-0.3} width={FEUILLE.largeur + 0.6} height={FEUILLE.hauteur + 0.6} rx="0.2" />
        </clipPath>
        <pattern id="gf-grain" width="1" height="1" patternUnits="userSpaceOnUse">
          <path d="M1 0 L0 0 0 1" fill="none" stroke="#e7ecf3" strokeWidth="0.02" />
        </pattern>
      </defs>
      <rect x={-0.3} y={-0.3} width={FEUILLE.largeur + 0.6} height={FEUILLE.hauteur + 0.6} className="gf-papier" rx="0.2" />
      <rect x={0} y={0} width={FEUILLE.largeur} height={FEUILLE.hauteur} fill="url(#gf-grain)" className="gf-papier gf-papier--grain" />
      <g clipPath="url(#gf-cadre)">
      {f.cercles.map((c) => (
        <g key={c.id}>
          <circle cx={c.cx} cy={c.cy} r={c.r} className="gf-cercle" />
          <circle
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            className="gf-touche-ligne"
            data-cercle={c.nom}
            onPointerUp={(e) => {
              if (pan.current?.bouge) return;
              e.stopPropagation();
              pan.current = null;
              const q = versFeuille(e);
              actions.toucherCercle(c.id, q?.x, q?.y);
            }}
          />
        </g>
      ))}
      {f.droites.map((d) => {
        const b = bornes(d);
        if (!b) return null;
        const appui = d.outil === 'equerre' ? base(d) : null;
        const etiquette = b[1];
        return (
          <g key={d.id}>
            <line x1={b[0].x} y1={b[0].y} x2={b[1].x} y2={b[1].y} className={`gf-droite gf-droite--${d.outil}${choisi(d.id) ? ' is-choisi' : ''}`} />
            {appui && <AngleDroit d={d} base={appui} />}
            <text x={Math.min(FEUILLE.largeur - 0.3, Math.max(0.3, etiquette.x - d.dx * 1.2))} y={Math.min(FEUILLE.hauteur - 0.2, Math.max(0.5, etiquette.y - d.dy * 1.2 - 0.25))} className="gf-nom-droite">
              {d.nom}
            </text>
            <line
              x1={b[0].x}
              y1={b[0].y}
              x2={b[1].x}
              y2={b[1].y}
              className="gf-touche-ligne"
              data-droite={d.nom}
              role="button"
              aria-label={`Droite ${d.nom}`}
              aria-pressed={choisi(d.id)}
              onPointerUp={(e) => {
                if (pan.current?.bouge) return;
                e.stopPropagation();
                pan.current = null;
                const q = versFeuille(e);
                actions.toucherDroite(d.id, q?.x, q?.y);
              }}
            />
          </g>
        );
      })}
      </g>
      {lecture?.type === 'angle' && lecture.repere && D(f.instrument?.d1) && D(f.instrument?.d2) && <Rapporteur lecture={lecture} d1={D(f.instrument.d1)} d2={D(f.instrument.d2)} />}
      {lecture?.type === 'angle' && lecture.repere && f.instrument?.type === 'angle3' && <Rapporteur lecture={lecture} d1={direction(f, f.instrument.o, f.instrument.a)} d2={direction(f, f.instrument.o, f.instrument.b)} />}
      {lecture?.type === 'longueur' && <Regle lecture={lecture} />}
      {lecture?.type === 'distance' && (
        <>
          <Regle lecture={lecture} distance />
          {(() => {
            const d = D(f.instrument.d);
            const p = P(f.instrument.p);
            if (!d || !p) return null;
            const hh = projete(p, d);
            const dist = Math.hypot(p.x - hh.x, p.y - hh.y);
            if (dist < 1e-6) return null;
            const perp = { dx: (p.x - hh.x) / dist, dy: (p.y - hh.y) / dist, x: hh.x, y: hh.y };
            return <AngleDroit d={perp} base={d} />;
          })()}
        </>
      )}
      {f.points.map((p) => (
        <g
          key={p.id}
          className={`gf-point${choisi(p.id) ? ' is-choisi' : ''}${p.fixe ? ' is-fixe' : ''}`}
          data-point={p.nom}
          role="button"
          aria-label={`Point ${p.nom}`}
          aria-pressed={choisi(p.id)}
          onPointerUp={(e) => {
            if (pan.current?.bouge) return;
            e.stopPropagation();
            pan.current = null;
            actions.toucherPoint(p.id);
          }}
        >
          <circle cx={p.x} cy={p.y} r={0.42} className="gf-touche-point" />
          <path d={`M${p.x - 0.16} ${p.y - 0.16} L${p.x + 0.16} ${p.y + 0.16} M${p.x - 0.16} ${p.y + 0.16} L${p.x + 0.16} ${p.y - 0.16}`} className="gf-croix" />
          <text x={p.x + 0.22} y={p.y - 0.22} className="gf-nom-point">
            {p.nom}
          </text>
        </g>
      ))}
      <text x={0.1} y={FEUILLE.hauteur + 0.2} className="gf-echelle">
        Feuille de 18 cm × 11 cm · un carreau du fond = 1 cm
      </text>
    </svg>
  );
}

export default memo(Feuille2D);
