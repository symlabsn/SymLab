'use client';
// Balance à plateaux pour les équations du premier degré (4e) : des boîtes de masse inconnue x
// et des masses de 1. On fait la même opération sur les deux plateaux pour garder l'équilibre
// jusqu'à lire la valeur de x ; on peut aussi essayer une valeur de x et voir la balance pencher.
// Calculs : src/lib/maths/equations.js.
import { useState } from 'react';
import { appliquerBalance, balance, balanceResolue, ecrireBalance, massePlateau, operationsBalance, solutionBalance } from '@/lib/maths/equations';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import './nombres.css';

const EQUATIONS = [
  [3, 4, 1, 10],
  [2, 5, 0, 11],
  [5, 2, 2, 14],
];

const W = 380;
const H = 226;
const PIVOT = [W / 2, 72];
const BRAS = 130;

// Objets posés sur un plateau : boîtes x puis masses de 1, rangés par lignes de 5 en partant du bas.
function Charge({ cx, y, plateau }) {
  const objets = [...Array.from({ length: plateau.x }, () => 'x'), ...Array.from({ length: plateau.u }, () => 'u')];
  const parLigne = 5;
  return objets.map((o, i) => {
    const ligne = Math.floor(i / parLigne);
    const dansLigne = Math.min(parLigne, objets.length - ligne * parLigne);
    const col = i % parLigne;
    const x = cx + (col - (dansLigne - 1) / 2) * 22;
    const yy = y - 12 - ligne * 23;
    return o === 'x' ? (
      <g key={i}>
        <rect x={x - 10} y={yy - 10} width={20} height={20} rx={3} className="nb-bal-boite" />
        <text x={x} y={yy} textAnchor="middle" dominantBaseline="central" className="nb-bal-txt">
          x
        </text>
      </g>
    ) : (
      <g key={i}>
        <circle cx={x} cy={yy} r={9} className="nb-bal-masse" />
        <text x={x} y={yy} textAnchor="middle" dominantBaseline="central" className="nb-bal-txt">
          1
        </text>
      </g>
    );
  });
}

function Dessin({ e, inclinaison }) {
  const t = (inclinaison * Math.PI) / 180;
  const bout = (s) => [PIVOT[0] + s * BRAS * Math.cos(t), PIVOT[1] + s * BRAS * Math.sin(t)];
  const [g, d] = [bout(-1), bout(1)];
  const plateau = ([x, y], p, cote) => (
    <g>
      <path d={`M${x} ${y} L${x - 52} ${y + 92} M${x} ${y} L${x + 52} ${y + 92}`} className="nb-bal-fil" />
      <path d={`M${x - 62} ${y + 92} H${x + 62} L${x + 50} ${y + 102} H${x - 50} Z`} className="nb-bal-plateau" />
      <Charge cx={x} y={y + 92} plateau={p} />
      <text x={x} y={y + 120} textAnchor="middle" className="nb-bal-legende">
        {cote}
      </text>
    </g>
  );
  return (
    <svg className="nb-bal-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Balance : à gauche ${e.g.x} boîte(s) x et ${e.g.u} masse(s) de 1, à droite ${e.d.x} boîte(s) x et ${e.d.u} masse(s) de 1.`}>
      <path d={`M${PIVOT[0]} ${PIVOT[1]} L${PIVOT[0] - 34} ${H - 8} H${PIVOT[0] + 34} Z`} className="nb-bal-pied" />
      <line x1={g[0]} y1={g[1]} x2={d[0]} y2={d[1]} className="nb-bal-fleau" />
      <circle cx={PIVOT[0]} cy={PIVOT[1]} r={6} className="nb-bal-axe" />
      {plateau(g, e.g, 'gauche')}
      {plateau(d, e.d, 'droite')}
    </svg>
  );
}

export default function Balance({ equations = EQUATIONS }) {
  const monte = useMonte();
  const liste = equations.length ? equations : EQUATIONS;
  const [n, setN] = useState(0);
  const depart = balance(...liste[n]);
  const [historique, setHistorique] = useState([{ e: depart, op: null }]);
  const [essai, setEssai] = useState(null);
  const e = historique[historique.length - 1].e;
  const solution = solutionBalance(depart);
  const ops = operationsBalance(e);
  const resolue = balanceResolue(e);

  const choisir = (i) => {
    setN(i);
    setHistorique([{ e: balance(...liste[i]), op: null }]);
    setEssai(null);
  };
  const faire = (op) => {
    const suivant = appliquerBalance(e, op);
    if (suivant) setHistorique((h) => [...h, { e: suivant, op: op.libelle }]);
  };

  // Mode « essayer une valeur » : la balance penche du côté le plus lourd.
  const mG = essai === null ? 0 : massePlateau(e.g, essai);
  const mD = essai === null ? 0 : massePlateau(e.d, essai);
  const inclinaison = essai === null ? 0 : Math.max(-14, Math.min(14, (mD - mG) * 2.5));

  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      {liste.length > 1 ? (
        <div className="geo-options" role="group" aria-label="Équation à résoudre">
          {liste.map((q, i) => (
            <button key={i} type="button" className="chip" aria-pressed={i === n} onClick={() => choisir(i)}>
              {ecrireBalance(balance(...q))}
            </button>
          ))}
        </div>
      ) : null}
      <Dessin e={e} inclinaison={inclinaison} />
      <p className="nb-phrase">
        Chaque boîte <b>x</b> a la même masse inconnue ; chaque disque pèse 1. La balance est en équilibre : <b>{ecrireBalance(e)}</b>.
      </p>
      <div className="nb-boutons" role="group" aria-label="Opérations sur les deux plateaux">
        {ops.map((op) => (
          <button key={op.libelle} type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={() => faire(op)}>
            {op.libelle}
          </button>
        ))}
        <button type="button" className="btn-sym btn-sym-sm btn-sym-ghost" disabled={historique.length < 2} onClick={() => setHistorique((h) => h.slice(0, -1))}>
          Annuler
        </button>
        <button type="button" className="btn-sym btn-sym-sm btn-sym-ghost" disabled={historique.length < 2} onClick={() => choisir(n)}>
          Recommencer
        </button>
      </div>
      <ol className="nb-calcul" aria-live="polite">
        {historique.map((h, i) => (
          <li key={i}>
            {ecrireBalance(h.e)}
            {h.op ? <span className="nb-bal-op"> ({h.op.charAt(0).toLowerCase() + h.op.slice(1)})</span> : null}
          </li>
        ))}
      </ol>
      {resolue ? (
        <p className="nb-conclusion">
          La solution est {ecrireFr(solution)}. Vérification sur l’équation de départ {ecrireBalance(depart)} : à gauche {depart.g.x} × {ecrireFr(solution)} + {depart.g.u} ={' '}
          {ecrireFr(massePlateau(depart.g, solution))}, à droite {depart.d.x ? `${depart.d.x} × ${ecrireFr(solution)} + ` : ''}
          {depart.d.u} = {ecrireFr(massePlateau(depart.d, solution))}.
        </p>
      ) : (
        <p className="nb-phrase">Choisis une opération : elle est faite sur les deux plateaux à la fois, donc l’équilibre est conservé.</p>
      )}
      <label className="nb-curseur">
        <span>{essai === null ? 'Essayer une valeur de x' : `Essai : x = ${essai}`}</span>
        <input type="range" min={0} max={10} step={1} value={essai ?? 0} aria-valuetext={`x = ${essai ?? 0}`} onChange={(ev) => setEssai(Number(ev.target.value))} />
      </label>
      {essai !== null ? (
        <p className={mG === mD ? 'nb-conclusion' : 'nb-phrase'} aria-live="polite">
          Avec x = {essai} : à gauche {ecrireFr(mG)}, à droite {ecrireFr(mD)}.{' '}
          {mG === mD ? `Les plateaux sont équilibrés : ${essai} est la solution.` : `La balance penche à ${mG > mD ? 'gauche' : 'droite'} : ${essai} n’est pas solution.`}{' '}
          <button type="button" className="btn-sym btn-sym-sm btn-sym-ghost" onClick={() => setEssai(null)}>
            Arrêter l’essai
          </button>
        </p>
      ) : null}
    </div>
  );
}
