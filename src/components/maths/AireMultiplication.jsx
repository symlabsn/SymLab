'use client';
// Aire d'un rectangle de côtés a et b (de 0,1 à 3) sur un quadrillage où l'unité est un
// carré partagé en 10 × 10 : on compte les carrés unités, les bandes (dixièmes) et les
// petits carrés (centièmes), et on retrouve le produit a × b. Calculs : decomposerAire.
import { useMemo, useState } from 'react';
import { decomposerAire } from '@/lib/maths/operations';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import './nombres.css';

const COTE = 30; // dixièmes affichés au plus (3 unités)
const T = 12; // pixels du SVG par dixième
const M = { g: 34, h: 30 }; // marges gauche et haute pour les cotes

const texteDixiemes = (d) => ecrireFr(d / 10);

function Curseur({ nom, valeur, setValeur }) {
  return (
    <label className="nb-curseur">
      <span>
        {nom} : {texteDixiemes(valeur)}
      </span>
      <input
        type="range"
        min={1}
        max={COTE}
        step={1}
        value={valeur}
        aria-valuetext={`${texteDixiemes(valeur)} unité`}
        onChange={(e) => setValeur(Number(e.target.value))}
      />
    </label>
  );
}

export default function AireMultiplication({ a = '2,3', b = '1,4', modifiable = true }) {
  const monte = useMonte();
  const depart = (t, defaut) => {
    const r = decomposerAire(t, '1');
    return r.ok ? r.dixiemesA : defaut;
  };
  const [da, setDa] = useState(() => depart(a, 23));
  const [db, setDb] = useState(() => depart(b, 14));
  const r = useMemo(() => decomposerAire(texteDixiemes(da), texteDixiemes(db)), [da, db]);
  if (!r.ok) {
    return (
      <p className="nb-erreur" role="alert">
        {r.erreur}
      </p>
    );
  }

  const L = COTE * T;
  const X = (d) => M.g + d * T;
  const Y = (d) => M.h + d * T;
  const fins = [];
  const unites = [];
  for (let i = 0; i <= COTE; i += 1) {
    (i % 10 ? fins : unites).push(`M${X(i)} ${Y(0)} V${Y(COTE)} M${X(0)} ${Y(i)} H${X(COTE)}`);
  }
  const A10 = r.A * 10;
  const B10 = r.B * 10;
  const zones = [
    { cls: 'nb-aire-u', x: 0, y: 0, w: A10, h: B10 },
    { cls: 'nb-aire-bv', x: A10, y: 0, w: r.alpha, h: B10 },
    { cls: 'nb-aire-bh', x: 0, y: B10, w: A10, h: r.beta },
    { cls: 'nb-aire-pc', x: A10, y: B10, w: r.alpha, h: r.beta },
  ].filter((z) => z.w > 0 && z.h > 0);

  const morceaux = [];
  if (r.unites) morceaux.push(`${r.unites} × 1`);
  if (r.bandes) morceaux.push(`${r.bandes} × 0,1`);
  if (r.petitsCarres) morceaux.push(`${r.petitsCarres} × 0,01`);

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      {modifiable ? (
        <div className="nb-curseurs">
          <Curseur nom="Longueur" valeur={da} setValeur={setDa} />
          <Curseur nom="Largeur" valeur={db} setValeur={setDb} />
        </div>
      ) : null}
      <svg
        className="nb-aire-svg"
        viewBox={`0 0 ${M.g + L + 8} ${M.h + L + 8}`}
        role="img"
        aria-label={`Rectangle de ${r.a} sur ${r.b} : ${r.unites} carrés unités, ${r.bandes} bandes d’un dixième et ${r.petitsCarres} petits carrés d’un centième. Aire : ${r.produit}.`}
      >
        <rect x={X(0)} y={Y(0)} width={L} height={L} className="nb-aire-fond" />
        {zones.map((z) => (
          <rect key={z.cls} x={X(z.x)} y={Y(z.y)} width={z.w * T} height={z.h * T} className={z.cls} />
        ))}
        <path d={fins.join(' ')} className="nb-aire-fin" />
        <path d={unites.join(' ')} className="nb-aire-unite" />
        <rect x={X(0)} y={Y(0)} width={r.dixiemesA * T} height={r.dixiemesB * T} className="nb-aire-bord" />
        {[0, 1, 2, 3].map((u) => (
          <g key={u}>
            <text x={X(u * 10)} y={M.h - 10} textAnchor="middle" className="nb-aire-txt">
              {u}
            </text>
            <text x={M.g - 8} y={Y(u * 10)} textAnchor="end" dominantBaseline="central" className="nb-aire-txt">
              {u}
            </text>
          </g>
        ))}
      </svg>
      <ul className="nb-legende">
        <li>
          <span className="nb-pastille" style={{ background: 'var(--lab-soft)' }} />
          <span>
            {r.unites} carré{r.unites > 1 ? 's' : ''} unité{r.unites > 1 ? 's' : ''} (aire 1 chacun) : {r.A} × {r.B} = {r.unites}
          </span>
        </li>
        <li>
          <span className="nb-pastille" style={{ background: 'var(--ok-soft)' }} />
          <span className="nb-pastille" style={{ background: 'var(--sun-soft)', marginLeft: '-0.3rem' }} />
          <span>
            {r.bandes} bande{r.bandes > 1 ? 's' : ''} (aire 0,1 chacune), {r.bandesVerticales} verticale{r.bandesVerticales > 1 ? 's' : ''} et {r.bandesHorizontales} horizontale{r.bandesHorizontales > 1 ? 's' : ''} : {r.bandes} × 0,1 = {ecrireFr(r.bandes / 10)}
          </span>
        </li>
        <li>
          <span className="nb-pastille" style={{ background: 'var(--bad-soft)' }} />
          <span>
            {r.petitsCarres} petit{r.petitsCarres > 1 ? 's' : ''} carré{r.petitsCarres > 1 ? 's' : ''} (aire 0,01 chacun) : {r.alpha} × {r.beta} = {r.petitsCarres}, soit {ecrireFr(r.petitsCarres / 100)}
          </span>
        </li>
      </ul>
      <p className="nb-conclusion" aria-live="polite">
        Aire = {morceaux.join(' + ') || '0'} = {r.produit}. Donc {r.a} × {r.b} = {r.produit}.
      </p>
    </div>
  );
}
