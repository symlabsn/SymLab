'use client';
// Cône de révolution et pyramides régulières (3e) : solide en perspective que l'on fait
// tourner, patron à l'échelle, section par un plan parallèle à la base. Calculs partagés avec
// l'atelier : src/lab-engine/models/bougies/modele.ts.
import { useRef, useState } from 'react';
import { grandeurs } from '@/lab-engine/models/bougies/modele';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import useLargeur from './useLargeur';
import './geometrie.css';
import './nombres.css';

const SOLIDES = [['cone', 'Cône', 0], ['carree', 'Pyramide à base carrée', 4], ['hexa', 'Pyramide à base hexagonale', 6]];
const nb = (x, d = 1) => ecrireFr(Math.round(x * 10 ** d) / 10 ** d);
const INCLINAISON = 0.38;

export default function ConePyramide({ vue = 'solide', solide: s0 = 'cone', base: b0 = 6, h: h0 = 8, k: k0 = 0.5, choixSolide = true }) {
  const monte = useMonte();
  const boite = useRef(null);
  const largeur = useLargeur(boite, { max: 560 });
  const [solide, setSolide] = useState(s0);
  const [base, setBase] = useState(b0);
  const [h, setH] = useState(h0);
  const [k, setK] = useState(k0);
  const [tour, setTour] = useState(20);
  const n = SOLIDES.find((s) => s[0] === solide)[2];
  const g = grandeurs(solide, base, h);
  const W = Math.min(largeur, 560);
  const H = Math.round(W * 0.68);

  let dessin;
  let phrase;
  if (vue === 'patron') {
    if (!n) {
      const demi = (g.angle * Math.PI) / 360;
      const haut = g.laterale * Math.max(0, -Math.cos(demi));
      const e = Math.min((H - 24) / (haut + g.laterale + 2 * base), (W - 24) / (2 * Math.max(g.laterale * (demi > Math.PI / 2 ? 1 : Math.sin(demi)), base)));
      const [cx, cy] = [W / 2, 12 + haut * e];
      const L = g.laterale * e;
      const p = (a) => `${cx + L * Math.sin(a)} ${cy + L * Math.cos(a)}`;
      dessin = (
        <>
          <path d={`M${cx} ${cy}L${p(-demi)}A${L} ${L} 0 ${g.angle > 180 ? 1 : 0} 0 ${p(demi)}Z`} className="geo-surface" />
          <circle cx={cx} cy={cy + L + base * e} r={base * e} className="geo-surface" />
          <text x={cx} y={cy + L * 0.5} textAnchor="middle" className="geo-mesure">{`${nb(g.angle, 1)}°`}</text>
          <text x={cx} y={cy + L + base * e + 5} textAnchor="middle" className="geo-mesure">{`r = ${base} cm`}</text>
        </>
      );
      phrase = `Le patron du cône est un secteur de disque de rayon ${nb(g.laterale, 2)} cm (la génératrice) et un disque de rayon ${base} cm. L’arc du secteur a la même longueur que le cercle de base.`;
    } else {
      const e = Math.min(H, W) / 2.12 / (g.r + g.laterale);
      const p = (R, a) => `${W / 2 + R * e * Math.cos(a)},${H / 2 + R * e * Math.sin(a)}`;
      dessin = (
        <>
          <polygon points={Array.from({ length: n }, (_, i) => p(g.R, ((2 * i + 1) * Math.PI) / n)).join(' ')} className="geo-surface" />
          {Array.from({ length: n }, (_, i) => (
            <polygon key={i} points={[p(g.R, ((2 * i - 1) * Math.PI) / n), p(g.R, ((2 * i + 1) * Math.PI) / n), p(g.r + g.laterale, (2 * i * Math.PI) / n)].join(' ')} className="geo-surface" />
          ))}
          <text x={W / 2} y={H / 2 + 5} textAnchor="middle" className="geo-mesure">{`${base} cm`}</text>
        </>
      );
      phrase = `Le patron comprend la base et ${n} triangles isocèles superposables, de hauteur ${nb(g.laterale, 2)} cm.`;
    }
  } else {
    const e = Math.min((W - 90) / (2 * g.R), (H - 40) / (h + 2 * g.R * Math.sin(INCLINAISON)));
    const cy = H - 18 - g.R * Math.sin(INCLINAISON) * e;
    const P = (x, y, z) => [W / 2 + x * e, cy - y * e * Math.cos(INCLINAISON * 0.3) + z * Math.sin(INCLINAISON) * e];
    const S = P(0, h, 0);
    const O = P(0, 0, 0);
    const y1 = h * (1 - k);
    const coupe = vue === 'section';
    if (!n) {
      const [rx, ry] = [g.R * e, g.R * Math.sin(INCLINAISON) * e];
      const c = P(0, y1, 0);
      dessin = (
        <>
          <path d={`M${O[0] - rx} ${O[1]}A${rx} ${ry} 0 0 0 ${O[0] + rx} ${O[1]}L${S.join(' ')}Z`} className="geo-surface" />
          <path d={`M${O[0] - rx} ${O[1]}A${rx} ${ry} 0 0 1 ${O[0] + rx} ${O[1]}`} className="geo-tirets" fill="none" />
          {coupe && <ellipse cx={c[0]} cy={c[1]} rx={rx * k} ry={ry * k} className="geo-surface-2" />}
        </>
      );
    } else {
      const t0 = (tour * Math.PI) / 180;
      const q = Array.from({ length: n }, (_, i) => { const a = t0 + (2 * Math.PI * i) / n; return [g.R * Math.cos(a), g.R * Math.sin(a)]; });
      const B = q.map(([x, z]) => P(x, 0, z));
      const C = q.map(([x, z]) => P(x * k, y1, z * k));
      // Une face est visible si son sommet et ses deux points de base tournent dans le bon sens.
      const visible = q.map((_, i) => { const [u, v] = [B[i], B[(i + 1) % n]]; return (v[0] - u[0]) * (S[1] - u[1]) - (v[1] - u[1]) * (S[0] - u[0]) > 0; });
      const trait = (a, b, on, key) => <line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className={on ? 'geo-trait' : 'geo-tirets'} />;
      dessin = (
        <>
          <polygon points={B.map((p) => p.join(',')).join(' ')} className="geo-surface" style={{ stroke: 'none' }} />
          {q.map((_, i) => (visible[i] ? <polygon key={i} points={[B[i], B[(i + 1) % n], S].map((p) => p.join(',')).join(' ')} className="geo-surface" style={{ stroke: 'none' }} /> : null))}
          {q.map((_, i) => trait(B[i], B[(i + 1) % n], visible[i], `b${i}`))}
          {q.map((_, i) => trait(B[i], S, visible[i] || visible[(i + n - 1) % n], `s${i}`))}
          {coupe && <polygon points={C.map((p) => p.join(',')).join(' ')} className="geo-surface-2" />}
        </>
      );
    }
    dessin = (
      <>
        {dessin}
        <line x1={S[0]} y1={S[1]} x2={O[0]} y2={O[1]} className="geo-trait-2" strokeDasharray="6 4" />
        <text x={S[0]} y={S[1] - 6} textAnchor="middle" className="geo-nom">S</text>
        <text x={O[0] + 9} y={O[1] + 14} className="geo-nom">O</text>
        <text x={O[0] - g.R * e - 4} y={(S[1] + O[1]) / 2 - 20} textAnchor="middle" className="geo-mesure">{`SO = ${nb(h)} cm`}</text>
      </>
    );
    phrase = coupe
      ? `Coupe parallèle à la base, rapport k = ${ecrireFr(k)}. Volume du solide entier : ${nb(g.volume)} cm³ environ ; volume de la pointe : ${nb(g.volume * k ** 3)} cm³ ; volume du tronc : ${nb(g.volume * (1 - k ** 3))} cm³.`
      : `Aire de la base : ${nb(g.aireBase)} cm² ; ${n ? 'hauteur d’une face' : 'génératrice'} : ${nb(g.laterale, 2)} cm ; aire latérale : ${nb(g.aireLaterale)} cm² ; volume : ${nb(g.volume)} cm³ (valeurs arrondies).`;
  }
  const curseur = (nom, valeur, min, max, pas, set, unite = 'cm') => (
    <label className="nb-curseur" key={nom}>
      <span>{`${nom} : ${ecrireFr(valeur)}${unite && ` ${unite}`}`}</span>
      <input type="range" min={min} max={max} step={pas} value={valeur} aria-label={nom} aria-valuetext={`${ecrireFr(valeur)} ${unite}`} onChange={(ev) => set(Number(ev.target.value))} />
    </label>
  );
  return (
    <div className="nb" ref={boite} data-pret={monte ? '' : undefined}>
      {choixSolide && (
        <div className="geo-options" role="group" aria-label="Solide">
          {SOLIDES.map(([id, nom]) => (
            <button key={id} type="button" className="chip" aria-pressed={solide === id} onClick={() => setSolide(id)}>
              {nom}
            </button>
          ))}
        </div>
      )}
      <svg className="geo-figure" viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ maxWidth: '100%', display: 'block', margin: '0 auto' }} role="img" aria-label={phrase}>
        {dessin}
      </svg>
      <div className="nb-curseurs">
        {curseur(n ? 'Côté de la base' : 'Rayon', base, 3, 12, 1, setBase)}
        {curseur('Hauteur', h, 4, 16, 1, setH)}
        {vue === 'section' && curseur('Rapport k', k, 0.1, 0.9, 0.05, setK, '')}
        {vue !== 'patron' && n > 0 && curseur('Tourner', tour, 0, 90, 5, setTour, '°')}
      </div>
      <p className="nb-phrase" aria-live="polite">{phrase}</p>
    </div>
  );
}
