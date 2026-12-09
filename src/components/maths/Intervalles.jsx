'use client';
// Inéquations du premier degré et systèmes de deux inéquations (4e). Mode « resoudre » : on
// règle ax + b ? cx + d, les étapes s'affichent (le sens change quand on divise par un nombre
// négatif) et l'ensemble des solutions est colorié sur une droite graduée. Mode « systeme » :
// deux inéquations, leurs solutions et l'intersection. On peut tester un nombre.
// Calculs : src/lib/maths/inequations.js.
import { useState } from 'react';
import { ecrireAffine } from '@/lib/maths/equations';
import { SIGNES, contient, ecrireSolutions, etapesInequation, intersection, notationIntervalle, verifie } from '@/lib/maths/inequations';
import { ecrireFr } from '@/lib/maths/nombres';
import useMonte from '@/components/useMonte';
import './nombres.css';

const SYSTEMES = [
  [
    [1, 2, '>', 0, 1],
    [1, -1, '<', 0, 10],
  ],
  [
    [3, 5, '<=', 1, 7],
    [2, -3, '<', 5, 2],
  ],
];

const valeur = (a, b, x) => a * x + b;

// Remplace l'écriture décimale arrondie d'une borne par son écriture exacte (« 6/7 »).
const exacte = (texte, resolutions) =>
  resolutions.reduce((t, r) => (Number.isFinite(r.borne) && r.texteBorne ? t.split(ecrireFr(r.borne)).join(r.texteBorne) : t), texte);

function Droite({ lignes, essai, min, max }) {
  const W = 380;
  const G = 70;
  const L = W - G - 14;
  const X = (x) => G + ((x - min) / (max - min)) * L;
  const hLigne = 34;
  const H = lignes.length * hLigne + 30;
  const pas = max - min > 24 ? 5 : max - min > 12 ? 2 : 1;
  const graduations = [];
  for (let x = Math.ceil(min); x <= max; x += 1) graduations.push(x);
  return (
    <svg className="nb-int-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lignes.map((l) => `${l.nom} : ${ecrireSolutions(l.solutions)}`).join(' ; ')}>
      {lignes.map((l, i) => {
        const y = 16 + i * hLigne;
        const s = l.solutions;
        const debut = s ? Math.max(min, s.min) : null;
        const fin = s ? Math.min(max, s.max) : null;
        const crochet = (x, inclus, aGauche) => {
          // Borne incluse : le crochet s'ouvre vers les solutions ; exclue : il s'ouvre vers l'extérieur.
          const vers = (inclus ? 1 : -1) * (aGauche ? 1 : -1) * 7;
          return <path d={`M${X(x) + vers} ${y - 10} H${X(x)} V${y + 10} H${X(x) + vers}`} className="nb-int-crochet" />;
        };
        return (
          <g key={l.nom}>
            <text x={8} y={y} dominantBaseline="central" className="nb-int-nom">
              {l.nom}
            </text>
            <line x1={X(min)} y1={y} x2={X(max)} y2={y} className="nb-int-axe" />
            {s && debut <= fin ? <line x1={X(debut)} y1={y} x2={X(fin)} y2={y} className={`nb-int-sol ${l.classe || ''}`} /> : null}
            {s && Number.isFinite(s.min) && s.min >= min ? crochet(s.min, s.minInclus, true) : null}
            {s && Number.isFinite(s.max) && s.max <= max ? crochet(s.max, s.maxInclus, false) : null}
            {essai !== null ? <circle cx={X(essai)} cy={y} r={5} className={contient(s, essai) ? 'nb-int-oui' : 'nb-int-non'} /> : null}
          </g>
        );
      })}
      {graduations.map((x) => (
        <g key={x}>
          <line x1={X(x)} y1={H - 22} x2={X(x)} y2={H - (x % pas === 0 ? 14 : 18)} className="nb-int-axe" />
          {x % pas === 0 ? (
            <text x={X(x)} y={H - 4} textAnchor="middle" className="nb-int-grad">
              {ecrireFr(x)}
            </text>
          ) : null}
        </g>
      ))}
      <line x1={X(min)} y1={H - 22} x2={X(max)} y2={H - 22} className="nb-int-axe" />
    </svg>
  );
}

function Selecteur({ nom, valeur: v, setValeur }) {
  return (
    <label>
      {nom}
      <select className="input-sym" value={v} onChange={(e) => setValeur(Number(e.target.value))}>
        {Array.from({ length: 19 }, (_, i) => i - 9).map((k) => (
          <option key={k} value={k}>
            {ecrireFr(k)}
          </option>
        ))}
      </select>
    </label>
  );
}

function Etapes({ r }) {
  return (
    <ol className="nb-int-etapes">
      {r.etapes.map((e, i) => (
        <li key={i}>
          <span className="nb-int-eq">{e.texte}</span>
          <span className={`nb-int-note${/change\.$/.test(e.note) && r.change ? ' nb-int-alerte' : ''}`}>{e.note}</span>
        </li>
      ))}
    </ol>
  );
}

// Bornes de la droite graduée : autour des bornes des ensembles et du nombre essayé.
function etendue(ensembles) {
  const bornes = ensembles.flatMap((s) => (s ? [s.min, s.max] : [])).filter(Number.isFinite);
  const m = Math.max(5, ...bornes.map((x) => Math.ceil(Math.abs(x)) + 2));
  const R = Math.min(20, m);
  return [-R, R];
}

function Essai({ essai, setEssai, min, max, children }) {
  return (
    <>
      <label className="nb-curseur">
        <span>{essai === null ? 'Tester un nombre' : `Nombre testé : ${ecrireFr(essai)}`}</span>
        <input type="range" min={min} max={max} step={0.5} value={essai ?? 0} aria-valuetext={ecrireFr(essai ?? 0)} onChange={(e) => setEssai(Number(e.target.value))} />
      </label>
      {essai !== null ? <div aria-live="polite">{children}</div> : null}
    </>
  );
}

function ModeResoudre({ depart }) {
  const [a, setA] = useState(depart.a);
  const [b, setB] = useState(depart.b);
  const [signe, setSigne] = useState(depart.signe);
  const [c, setC] = useState(depart.c);
  const [d, setD] = useState(depart.d);
  const [essai, setEssai] = useState(null);
  const r = etapesInequation(a, b, signe, c, d);
  const [min, max] = etendue([r.solutions]);
  const gauche = essai === null ? 0 : valeur(a, b, essai);
  const droite = essai === null ? 0 : valeur(c, d, essai);
  const vrai = essai !== null && verifie(gauche, signe, droite);
  return (
    <>
      <div className="nb-champs">
        <Selecteur nom="a" valeur={a} setValeur={setA} />
        <Selecteur nom="b" valeur={b} setValeur={setB} />
        <Selecteur nom="c" valeur={c} setValeur={setC} />
        <Selecteur nom="d" valeur={d} setValeur={setD} />
      </div>
      <div className="geo-options" role="group" aria-label="Signe de l’inéquation">
        {Object.entries(SIGNES).map(([k, s]) => (
          <button key={k} type="button" className="chip" aria-pressed={k === signe} onClick={() => setSigne(k)} aria-label={s.mot}>
            {s.texte}
          </button>
        ))}
      </div>
      <p className="nb-phrase">
        Inéquation : <b>{`${ecrireAffine(a, b)} ${SIGNES[signe].texte} ${ecrireAffine(c, d)}`}</b> (forme ax + b {SIGNES[signe].texte} cx + d).
      </p>
      <Etapes r={r} />
      <Droite lignes={[{ nom: 'Solutions', solutions: r.solutions }]} essai={essai} min={min} max={max} />
      <p className="nb-conclusion">
        {r.solutions
          ? exacte(`Les solutions sont les nombres x tels que ${ecrireSolutions(r.solutions)}${Number.isFinite(r.borne) ? ` : x ∈ ${notationIntervalle(r.solutions)}` : ''}.`, [r])
          : 'Aucun nombre n’est solution.'}
      </p>
      <Essai essai={essai} setEssai={setEssai} min={min} max={max}>
        <p className={vrai ? 'nb-conclusion' : 'nb-phrase'}>
          Pour x = {ecrireFr(essai ?? 0)} : {ecrireAffine(a, b)} vaut {ecrireFr(gauche)} et {ecrireAffine(c, d)} vaut {ecrireFr(droite)}. {ecrireFr(gauche)} {SIGNES[signe].texte}{' '}
          {ecrireFr(droite)} est {vrai ? 'vrai' : 'faux'} : {ecrireFr(essai ?? 0)} {vrai ? 'est' : 'n’est pas'} solution.
        </p>
      </Essai>
    </>
  );
}

function ModeSysteme({ systemes }) {
  const [n, setN] = useState(0);
  const [essai, setEssai] = useState(null);
  const sys = systemes[n];
  const r = sys.map((q) => etapesInequation(...q));
  const inter = intersection(r[0].solutions, r[1].solutions);
  const [min, max] = etendue([r[0].solutions, r[1].solutions]);
  const texte = (q) => `${ecrireAffine(q[0], q[1])} ${SIGNES[q[2]].texte} ${ecrireAffine(q[3], q[4])}`;
  return (
    <>
      {systemes.length > 1 ? (
        <div className="geo-options" role="group" aria-label="Système à résoudre">
          {systemes.map((s, i) => (
            <button
              key={i}
              type="button"
              className="chip"
              aria-pressed={i === n}
              onClick={() => {
                setN(i);
                setEssai(null);
              }}
            >
              Système {i + 1}
            </button>
          ))}
        </div>
      ) : null}
      <p className="nb-phrase">
        On cherche les nombres x qui vérifient à la fois (1) <b>{texte(sys[0])}</b> et (2) <b>{texte(sys[1])}</b>.
      </p>
      {r.map((x, i) => (
        <div key={i}>
          <p className="nb-phrase">Inéquation ({i + 1}) :</p>
          <Etapes r={x} />
        </div>
      ))}
      <Droite
        lignes={[
          { nom: '(1)', solutions: r[0].solutions },
          { nom: '(2)', solutions: r[1].solutions },
          { nom: 'Système', solutions: inter, classe: 'nb-int-inter' },
        ]}
        essai={essai}
        min={min}
        max={max}
      />
      <p className="nb-conclusion">
        {inter
          ? exacte(`Les solutions du système sont les nombres communs aux deux ensembles : ${ecrireSolutions(inter)}, c’est-à-dire x ∈ ${notationIntervalle(inter)}.`, r)
          : 'Les deux ensembles de solutions n’ont aucun nombre en commun : le système n’a pas de solution.'}
      </p>
      <Essai essai={essai} setEssai={setEssai} min={min} max={max}>
        <p className={contient(inter, essai) ? 'nb-conclusion' : 'nb-phrase'}>
          {ecrireFr(essai ?? 0)} {contient(r[0].solutions, essai) ? 'vérifie' : 'ne vérifie pas'} (1) et {contient(r[1].solutions, essai) ? 'vérifie' : 'ne vérifie pas'} (2) :{' '}
          {contient(inter, essai) ? 'c’est une solution du système.' : 'ce n’est pas une solution du système.'}
        </p>
      </Essai>
    </>
  );
}

export default function Intervalles({ mode = 'resoudre', a = 2, b = 1, signe = '<', c = 0, d = 7, systemes = SYSTEMES }) {
  const monte = useMonte();
  return (
    <div className="nb" data-pret={monte ? '' : undefined}>
      {mode === 'systeme' ? <ModeSysteme systemes={systemes.length ? systemes : SYSTEMES} /> : <ModeResoudre depart={{ a, b, signe: SIGNES[signe] ? signe : '<', c, d }} />}
    </div>
  );
}
