'use client';
// Identités remarquables et double distributivité (4e), vues comme des aires : on choisit a
// et b (et c, d pour la double distributivité), le carré ou le rectangle se découpe en
// morceaux dont on additionne ou retranche les aires. Calculs : src/lib/maths/algebre.js.
import { useState } from 'react';
import { IDENTITES, rectanglesIdentite, verifierIdentite } from '@/lib/maths/algebre';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import './nombres.css';

const MAX = 8;
const COULEURS = { plus: 'var(--lab-soft)', commun: 'var(--ok-soft)', moins: 'var(--bad-soft)', deplace: 'var(--sun-soft)' };
// Morceaux d'une somme : une teinte par terme du développement.
const TEINTES = { 'a²': 'var(--lab-soft)', ab: 'var(--sun-soft)', 'b²': 'var(--ok-soft)', ac: 'var(--lab-soft)', ad: 'var(--sun-soft)', bc: 'var(--ok-soft)', bd: 'var(--bad-soft)' };

function Curseur({ nom, valeur, min = 1, max = MAX, setValeur }) {
  return (
    <label className="nb-curseur">
      <span>
        {nom} = {valeur}
      </span>
      <input type="range" min={min} max={max} step={1} value={valeur} aria-valuetext={`${nom} = ${valeur}`} onChange={(e) => setValeur(Number(e.target.value))} />
    </label>
  );
}

// Calcul en nombres de chaque membre : « (5 + 2)² = 7² = 49 ».
function calculs(id, a, b, c, d) {
  const r = verifierIdentite(id, a, b, c, d);
  const termes = r.termes.map((t, i) => `${i === 0 ? (t.signe < 0 ? '−' : '') : t.signe < 0 ? ' − ' : ' + '}${ecrireFr(t.valeur)}`).join('');
  const gauche = {
    'carre-somme': `(${a} + ${b})² = ${a + b}² = ${r.gauche}`,
    'carre-difference': `(${a} − ${b})² = ${a - b}² = ${r.gauche}`,
    'somme-difference': `(${a} + ${b})(${a} − ${b}) = ${a + b} × ${a - b} = ${r.gauche}`,
    'double-distributivite': `(${a} + ${b})(${c} + ${d}) = ${a + b} × ${c + d} = ${r.gauche}`,
  }[id];
  const detail = {
    'carre-somme': `${a}² + 2 × ${a} × ${b} + ${b}²`,
    'carre-difference': `${a}² − 2 × ${a} × ${b} + ${b}²`,
    'somme-difference': `${a}² − ${b}²`,
    'double-distributivite': `${a} × ${c} + ${a} × ${d} + ${b} × ${c} + ${b} × ${d}`,
  }[id];
  return { r, gauche, droite: `${detail} = ${termes} = ${r.droite}` };
}

const EXPLICATIONS = {
  'carre-somme': () => [
    'Le grand carré a pour côté a + b : son aire est (a + b)².',
    'Il est fait d’un carré a², d’un carré b² et de deux rectangles a × b : son aire est aussi a² + 2ab + b².',
  ],
  'carre-difference': () => [
    'Le carré vert a pour côté a − b : son aire est (a − b)².',
    'On l’obtient en retirant du carré a² deux bandes b × (a − b) et le petit carré b² : (a − b)² = a² − 2b(a − b) − b² = a² − 2ab + 2b² − b² = a² − 2ab + b².',
  ],
  'somme-difference': (deplace) => [
    'On retire le petit carré b² du carré a² : il reste une aire a² − b².',
    deplace
      ? 'La bande du bas, de dimensions (a − b) × b, a été tournée et posée à droite : le morceau qui reste est un rectangle de longueur a + b et de largeur a − b. Donc (a + b)(a − b) = a² − b².'
      : 'Appuie sur « Déplacer la bande » : la bande du bas va se placer à droite.',
  ],
  'double-distributivite': () => [
    'Le grand rectangle a pour côtés a + b et c + d : son aire est (a + b)(c + d).',
    'Il est fait de quatre rectangles ac, ad, bc et bd : son aire est aussi ac + ad + bc + bd. Chaque terme de la première parenthèse multiplie chaque terme de la seconde.',
  ],
};

export default function Identites({ identite = 'carre-somme', identites = null, a: a0 = 5, b: b0 = 2, c: c0 = 3, d: d0 = 4 }) {
  const monte = useMonte();
  const liste = (identites || Object.keys(IDENTITES)).filter((id) => IDENTITES[id]);
  const [id, setId] = useState(IDENTITES[identite] ? identite : 'carre-somme');
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [c, setC] = useState(c0);
  const [d, setD] = useState(d0);
  const [deplace, setDeplace] = useState(false);
  const I = IDENTITES[id];
  const difference = id === 'carre-difference' || id === 'somme-difference';
  // Pour une différence, les dessins demandent a > b.
  const bb = difference ? Math.min(b, a - 1) : b;
  const ok = !difference || a >= 2;
  const dd = id === 'double-distributivite';

  const rects = ok ? rectanglesIdentite(id, a, bb, c, d) : [];
  // Bande déplacée pour (a + b)(a − b) : la bande du bas se pose à droite, tournée.
  const dessin = rects
    .map((r) => {
      if (id === 'somme-difference' && deplace && r.role === 'plus') return { ...r, x: a, y: 0, l: bb, h: a - bb, role: 'deplace' };
      if (id === 'somme-difference' && deplace && r.role === 'moins') return null;
      return r;
    })
    .filter(Boolean);
  const largeurU = Math.max(...dessin.map((r) => r.x + r.l), 1);
  const hauteurU = Math.max(...dessin.map((r) => r.y + r.h), 1);
  const T = Math.min(300 / Math.max(largeurU, hauteurU), 40);
  const M = 34;
  const W = M + largeurU * T + 12;
  const H = M + hauteurU * T + 12;
  const calc = ok ? calculs(id, a, bb, c, d) : null;

  const cotesHaut = dd
    ? [
        [0, a, `a = ${a}`],
        [a, a + b, `b = ${b}`],
      ]
    : id === 'carre-somme'
      ? [
          [0, a, `a = ${a}`],
          [a, a + bb, `b = ${bb}`],
        ]
      : id === 'somme-difference' && deplace
        ? [
            [0, a, `a = ${a}`],
            [a, a + bb, `b = ${bb}`],
          ]
        : [
            [0, a - bb, `a − b = ${a - bb}`],
            [a - bb, a, `b = ${bb}`],
          ];
  const cotesGauche = dd
    ? [
        [0, c, `c = ${c}`],
        [c, c + d, `d = ${d}`],
      ]
    : id === 'carre-somme'
      ? [
          [0, a, `a = ${a}`],
          [a, a + bb, `b = ${bb}`],
        ]
      : id === 'somme-difference' && deplace
        ? [[0, a - bb, `a − b = ${a - bb}`]]
        : [
            [0, a - bb, `a − b = ${a - bb}`],
            [a - bb, a, `b = ${bb}`],
          ];

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      {liste.length > 1 ? (
        <div className="geo-options" role="group" aria-label="Égalité à illustrer">
          {liste.map((x) => (
            <button
              key={x}
              type="button"
              className="chip"
              aria-pressed={x === id}
              onClick={() => {
                setId(x);
                setDeplace(false);
              }}
            >
              {IDENTITES[x].facteurs}
            </button>
          ))}
        </div>
      ) : null}
      <div className="nb-curseurs">
        <Curseur nom="a" valeur={a} min={difference ? 2 : 1} setValeur={setA} />
        <Curseur nom="b" valeur={bb} max={difference ? Math.max(1, a - 1) : MAX} setValeur={setB} />
        {dd ? <Curseur nom="c" valeur={c} setValeur={setC} /> : null}
        {dd ? <Curseur nom="d" valeur={d} setValeur={setD} /> : null}
      </div>
      {id === 'somme-difference' ? (
        <div className="nb-boutons">
          <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" aria-pressed={deplace} onClick={() => setDeplace((x) => !x)}>
            {deplace ? 'Remettre la bande en bas' : 'Déplacer la bande'}
          </button>
        </div>
      ) : null}
      <p className="nb-phrase">
        <b>{I.nom}</b> : {I.facteurs} = {I.developpee}
      </p>
      <svg className="nb-aire-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${I.nom} illustré par des aires, avec a = ${a} et b = ${bb}${dd ? `, c = ${c} et d = ${d}` : ''}`}>
        {id === 'carre-difference' || (id === 'somme-difference' && !deplace) ? (
          <rect x={M} y={M} width={a * T} height={a * T} className="nb-aire-fond" />
        ) : null}
        {dessin.map((r, i) => (
          <g key={i}>
            <rect x={M + r.x * T} y={M + r.y * T} width={r.l * T} height={r.h * T} style={{ fill: r.role === 'plus' && TEINTES[r.nom] && (id === 'carre-somme' || dd) ? TEINTES[r.nom] : COULEURS[r.role] }} className="nb-id-rect" />
            {r.l * T > 34 && r.h * T > 20 ? (
              <text x={M + (r.x + r.l / 2) * T} y={M + (r.y + r.h / 2) * T} textAnchor="middle" dominantBaseline="central" className="nb-aire-txt">
                {r.nom}
              </text>
            ) : null}
          </g>
        ))}
        {cotesHaut.map(([u, w, t]) => (
          <text key={`h${u}`} x={M + ((u + w) / 2) * T} y={M - 10} textAnchor="middle" className="nb-id-cote">
            {t}
          </text>
        ))}
        {cotesGauche.map(([u, w, t]) => (
          <text
            key={`g${u}`}
            x={M - 10}
            y={M + ((u + w) / 2) * T}
            textAnchor="middle"
            className="nb-id-cote"
            transform={`rotate(-90 ${M - 10} ${M + ((u + w) / 2) * T})`}
          >
            {t}
          </text>
        ))}
        {id === 'somme-difference' && deplace ? (
          <rect x={M} y={M} width={(a + bb) * T} height={(a - bb) * T} className="nb-aire-bord" />
        ) : id === 'carre-difference' ? (
          <rect x={M} y={M} width={(a - bb) * T} height={(a - bb) * T} className="nb-aire-bord" />
        ) : (
          <rect x={M} y={M} width={largeurU * T} height={hauteurU * T} className="nb-aire-bord" />
        )}
      </svg>
      <ul className="nb-legende">
        {EXPLICATIONS[id](deplace)
          .filter(Boolean)
          .map((t) => (
            <li key={t}>{t}</li>
          ))}
      </ul>
      {calc ? (
        <ol className="nb-calcul" aria-live="polite">
          <li>{calc.gauche}</li>
          <li>{calc.droite}</li>
        </ol>
      ) : null}
      {calc ? (
        <p className="nb-conclusion">
          Les deux calculs donnent {calc.r.gauche} : {I.facteurs} = {I.developpee}. De gauche à droite, on développe ; de droite à gauche, on factorise.
        </p>
      ) : null}
    </div>
  );
}
