'use client';
// Matériel virtuel de chimie : modèles moléculaires et formules, quantité de matière
// (n = m ÷ M, V = n × Vm), équilibrage d'une équation-bilan, fer et soufre chauffés.
// Modèle : src/lib/pc/chimie.js (masses molaires arrondies des tables usuelles).
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { ELEMENTS, EQUATIONS, VOLUME_MOLAIRE, atomicite, bilanEquation, composition, corpsSimple, densiteGaz, ecrireFormule, ferEtSoufre, masseMolaire } from '@/lib/pc/chimie';
import { arrondi, ecrireFr } from '@/lib/maths/nombres';
import '@/components/svt/svt.css';
import './pc.css';

const RAYON = { H: 7, C: 10, N: 10, O: 10, S: 12, Cl: 12, Na: 11, Mg: 11, Al: 11, Ca: 12, Fe: 11, Cu: 11 };
const NOMS = {
  H2: 'dihydrogène',
  O2: 'dioxygène',
  N2: 'diazote',
  Cl2: 'dichlore',
  H2O: 'eau',
  CO2: 'dioxyde de carbone',
  CO: 'monoxyde de carbone',
  CH4: 'méthane',
  NH3: 'ammoniac',
  HCl: 'chlorure d’hydrogène',
  NaCl: 'chlorure de sodium',
  Fe: 'fer',
  Cu: 'cuivre',
  C: 'carbone',
  S: 'soufre',
  Al: 'aluminium',
  FeS: 'sulfure de fer',
  Al2O3: 'oxyde d’aluminium',
  Fe3O4: 'oxyde magnétique de fer',
};
const GAZ = new Set(['H2', 'O2', 'N2', 'Cl2', 'CO2', 'CO', 'CH4', 'NH3', 'HCl']);
const CRISTAUX = { NaCl: 'ionique', Fe: 'metal', Cu: 'metal', Al: 'metal', FeS: 'ionique', Al2O3: 'ionique', Fe3O4: 'ionique', C: 'solide', S: 'solide' };

/** Positions des atomes (modèle compact vu à plat) des molécules les plus courantes. */
const MODELES = {
  H2: [['H', -6, 0], ['H', 6, 0]],
  O2: [['O', -8, 0], ['O', 8, 0]],
  N2: [['N', -8, 0], ['N', 8, 0]],
  Cl2: [['Cl', -10, 0], ['Cl', 10, 0]],
  HCl: [['H', -11, 0], ['Cl', 4, 0]],
  CO: [['C', -8, 0], ['O', 8, 0]],
  H2O: [['H', -11, 8], ['H', 11, 8], ['O', 0, 0]],
  CO2: [['O', -16, 0], ['O', 16, 0], ['C', 0, 0]],
  CH4: [['H', 0, -13], ['H', -13, 0], ['H', 13, 0], ['H', 0, 13], ['C', 0, 0]],
  NH3: [['H', 0, -13], ['H', -12, 8], ['H', 12, 8], ['N', 0, 0]],
};

const de = (nom) => (/^[aeiouéèh]/i.test(nom) ? `d’${nom}` : `de ${nom}`);

function Atome({ e, x, y, k = 1 }) {
  const r = RAYON[e] * k;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ELEMENTS[e].couleur} stroke={e === 'H' ? '#6b7480' : '#1d2433'} strokeWidth={e === 'H' ? 1.2 : 0.9} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" opacity={0.45} />
    </g>
  );
}

/** Une entité (molécule ou groupe d'atomes de la formule), centrée en (x, y). */
function Entite({ f, x, y, k = 1 }) {
  const atomes =
    MODELES[f] ||
    (() => {
      const liste = Object.entries(composition(f)).flatMap(([e, n]) => Array.from({ length: n }, () => e));
      const par = liste.length > 4 ? 3 : liste.length;
      const pas = 17;
      return liste.map((e, i) => [e, ((i % par) - (Math.min(par, liste.length) - 1) / 2) * pas, (Math.floor(i / par) - (Math.ceil(liste.length / par) - 1) / 2) * pas]);
    })();
  return (
    <g>
      {atomes.map(([e, a, b], i) => (
        <Atome key={i} e={e} x={x + a * k} y={y + b * k} k={k} />
      ))}
    </g>
  );
}

function Legende({ f }) {
  return (
    <div className="svt-barre" aria-label="Légende des couleurs">
      {Object.keys(composition(f)).map((e) => (
        <span key={e} className="svt-note" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <svg width={14} height={14} aria-hidden="true">
            <circle cx={7} cy={7} r={6} fill={ELEMENTS[e].couleur} stroke="#1d2433" strokeWidth={0.8} />
          </svg>
          {ELEMENTS[e].nom} ({e})
        </span>
      ))}
    </div>
  );
}

/* ---------- Formules et modèles ---------- */
function Reseau({ f }) {
  const ionique = CRISTAUX[f] === 'ionique';
  const elts = Object.keys(composition(f));
  return Array.from({ length: 4 }, (_, l) =>
    Array.from({ length: 7 }, (_, c) => {
      const e = ionique ? elts[(l + c) % 2] : elts[0];
      return <Atome key={`${l}-${c}`} e={e} x={98 + c * 24} y={62 + l * 24} />;
    }),
  ).flat();
}

function Formules({ especes }) {
  const [f, setF] = useState(especes[0]);
  const comp = composition(f);
  const cristal = CRISTAUX[f];
  let texte;
  if (f === 'NaCl') texte = 'Le chlorure de sodium n’est pas fait de molécules : c’est un cristal d’ions sodium Na⁺ et d’ions chlorure Cl⁻, en nombres égaux. La formule NaCl indique cette proportion : 1 pour 1.';
  else if (cristal === 'ionique') texte = `Le ${NOMS[f]} n’est pas fait de molécules : ses ions sont rangés régulièrement. Sa formule ${f} donne la proportion de chaque élément.`;
  else if (cristal === 'metal') texte = `Le ${NOMS[f]} est un métal : un empilement régulier d’atomes ${de(NOMS[f])}. Sa formule est son symbole, ${f}.`;
  else if (atomicite(f) === 1) texte = `Le ${NOMS[f]} solide est formé d’atomes ${de(NOMS[f])} : sa formule est son symbole, ${f}. Corps pur simple.`;
  else {
    const parts = Object.entries(comp).map(([e, n]) => `${n} atome${n > 1 ? 's' : ''} ${de(ELEMENTS[e].nom)}`);
    texte = `Molécule ${de(NOMS[f])} : ${atomicite(f)} atomes liés (${parts.join(' et ')}). ${corpsSimple(f) ? 'Un seul élément : corps pur simple.' : 'Plusieurs éléments : corps pur composé.'}`;
  }
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 340 200" role="img" aria-label={texte}>
        {cristal ? <Reseau f={f} /> : <Entite f={f} x={170} y={92} k={2.6} />}
        <text x={170} y={186} textAnchor="middle" className="pc-txt" style={{ fontSize: 16 }}>
          {ecrireFormule(f)}
        </text>
      </svg>
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Corps pur">
          {especes.map((x) => (
            <button key={x} type="button" className="chip" aria-pressed={f === x} onClick={() => setF(x)}>
              {ecrireFormule(x)} · {NOMS[x]}
            </button>
          ))}
        </div>
        <Legende f={f} />
        <p className="svt-bilan" data-ok="oui" aria-live="polite">
          {texte}
        </p>
        <p className="svt-note">Modèle compact vu à plat : chaque boule représente un atome, avec la couleur conventionnelle de son élément. Les tailles sont indicatives.</p>
      </div>
    </div>
  );
}

/* ---------- Quantité de matière ---------- */
function calculM(f) {
  const termes = Object.entries(composition(f));
  const lettre = termes.map(([e, n]) => (n > 1 ? `${n} × M(${e})` : `M(${e})`)).join(' + ');
  const chiffres = termes.map(([e, n]) => (n > 1 ? `${n} × ${ecrireFr(ELEMENTS[e].M)}` : ecrireFr(ELEMENTS[e].M))).join(' + ');
  return termes.length === 1 && termes[0][1] === 1 ? `M(${f}) = ${ecrireFr(masseMolaire(f))} g/mol` : `M(${ecrireFormule(f)}) = ${lettre} = ${chiffres} = ${ecrireFr(masseMolaire(f))} g/mol`;
}
const egalOuEnviron = (x, d) => (arrondi(x, d) === x ? `= ${ecrireFr(x)}` : `≈ ${ecrireFr(arrondi(x, d))}`);

function Mole({ especes }) {
  const [f, setF] = useState(especes[0]);
  const M = masseMolaire(f);
  const [m, setM] = useState(Math.round(2 * M));
  const [cond, setCond] = useState('normal');
  const n = m / M;
  const gaz = GAZ.has(f);
  const Vm = VOLUME_MOLAIRE[cond];
  const V = arrondi(n, 2) * Vm;
  const d = densiteGaz(f);
  const choisir = (x) => {
    setF(x);
    setM(Math.round(2 * masseMolaire(x)));
  };
  return (
    <div className="svt-paillasse">
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Corps pur">
          {especes.map((x) => (
            <button key={x} type="button" className="chip" aria-pressed={f === x} onClick={() => choisir(x)}>
              {ecrireFormule(x)} · {NOMS[x]}
            </button>
          ))}
        </div>
        <div className="svt-reglages">
          <label>
            Masse pesée : {m} g
            <input className="svt-curseur" type="range" min={1} max={250} step={1} value={m} onChange={(e) => setM(Number(e.target.value))} aria-valuetext={`${m} grammes`} />
          </label>
        </div>
        {gaz ? (
          <div className="geo-options" role="group" aria-label="Conditions">
            <button type="button" className="chip" aria-pressed={cond === 'normal'} onClick={() => setCond('normal')}>
              0 °C (Vm = 22,4 L/mol)
            </button>
            <button type="button" className="chip" aria-pressed={cond === 'ambiant'} onClick={() => setCond('ambiant')}>
              20 °C (Vm ≈ 24 L/mol)
            </button>
          </div>
        ) : null}
      </div>
      <div className="svt">
        <ol className="pc-calcul" aria-live="polite">
          <li>{calculM(f)}</li>
          <li>
            n = m ÷ M = {m} ÷ {ecrireFr(M)} {egalOuEnviron(n, 2)} mol
          </li>
          {gaz ? (
            <>
              <li>
                V = n × Vm {arrondi(n, 2) === n ? '=' : '≈'} {ecrireFr(arrondi(n, 2))} × {ecrireFr(Vm)} {egalOuEnviron(V, 1)} L
              </li>
              <li>
                d = M ÷ 29 = {ecrireFr(M)} ÷ 29 ≈ {ecrireFr(d)}
              </li>
            </>
          ) : null}
        </ol>
        <p className="svt-bilan" data-ok="oui">
          {m} g {de(NOMS[f])} contiennent {ecrireFr(arrondi(n, 2))} mol{gaz ? `, soit environ ${ecrireFr(arrondi(V, 1))} L de gaz ${cond === 'normal' ? 'à 0 °C' : 'à 20 °C'} sous la pression atmosphérique normale. Ce gaz est ${d > 1 ? 'plus dense que l’air : il s’accumule vers le bas' : 'moins dense que l’air : il monte'}.` : '.'}
        </p>
        <p className="svt-note">Masses molaires atomiques arrondies : H 1 ; C 12 ; N 14 ; O 16 ; Na 23 ; S 32 ; Cl 35,5 ; Fe 56 ; Cu 63,5 g/mol.</p>
      </div>
    </div>
  );
}

/* ---------- Équation-bilan ---------- */
function Pas({ valeur, changer, nom }) {
  return (
    <span className="pc-pas">
      <button type="button" aria-label={`Diminuer le coefficient de ${nom}`} disabled={valeur <= 1} onClick={() => changer(valeur - 1)}>
        −
      </button>
      <output aria-label={`Coefficient de ${nom}`}>{valeur}</output>
      <button type="button" aria-label={`Augmenter le coefficient de ${nom}`} disabled={valeur >= 9} onClick={() => changer(valeur + 1)}>
        +
      </button>
    </span>
  );
}

const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);

/** « 2 H₂ + O₂ → 2 H₂O » ; avecUn : écrire aussi les coefficients égaux à 1 (pendant l'équilibrage). */
function ecrireEquation(eq, coefs, avecUn) {
  const nr = eq.reactifs.length;
  const t = (f, c) => `${c === 1 && !avecUn ? '' : `${c} `}${ecrireFormule(f)}`;
  return `${eq.reactifs.map((f, i) => t(f, coefs[i])).join(' + ')} → ${eq.produits.map((f, i) => t(f, coefs[nr + i])).join(' + ')}`;
}

function Equation({ equations }) {
  const [cle, setCle] = useState(equations[0]);
  const eq = EQUATIONS[cle];
  const especes = [...eq.reactifs, ...eq.produits];
  const [coefs, setCoefs] = useState(() => especes.map(() => 1));
  const choisir = (k) => {
    setCle(k);
    setCoefs([...EQUATIONS[k].reactifs, ...EQUATIONS[k].produits].map(() => 1));
  };
  const changer = (i) => (v) => setCoefs((c) => c.map((x, j) => (j === i ? v : x)));
  const nr = eq.reactifs.length;
  const b = bilanEquation(
    eq.reactifs.map((f, i) => [f, coefs[i]]),
    eq.produits.map((f, i) => [f, coefs[nr + i]]),
  );
  const g = coefs.reduce(pgcd);
  const terme = (f, i) => (
    <span key={f} className="pc-coef">
      <b>{ecrireFormule(f)}</b>
      <Pas valeur={coefs[i]} changer={changer(i)} nom={f} />
    </span>
  );
  // Dessin : les entités de chaque côté, répétées autant de fois que leur coefficient.
  const cote = (liste, decal) =>
    liste.flatMap((f, j) =>
      Array.from({ length: coefs[decal + j] }, (_, r) => ({ f, cle: `${f}-${r}` })),
    );
  const gauche = cote(eq.reactifs, 0);
  const droite = cote(eq.produits, nr);
  const n = Math.max(gauche.length, droite.length);
  const lignes = Math.ceil(n / (n > 9 ? 4 : 3));
  const H = (n > 9 ? 30 : 44) + (lignes - 1) * (n > 9 ? 32 : 48) + 50;
  const place = (liste, x0) => {
    const serre = liste.length > 9;
    const par = serre ? 4 : 3;
    return liste.map((e, i) => <Entite key={e.cle} f={e.f} x={x0 + (i % par) * (serre ? 36 : 50)} y={(serre ? 30 : 44) + Math.floor(i / par) * (serre ? 32 : 48)} k={serre ? 0.8 : 1.25} />);
  };
  return (
    <div className="svt">
      <div className="geo-options" role="group" aria-label="Réaction">
        {equations.map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={cle === k} onClick={() => choisir(k)}>
            {EQUATIONS[k].nom}
          </button>
        ))}
      </div>
      <p className="pc-equation" aria-live="polite">
        {ecrireEquation(eq, coefs, true)}
      </p>
      <div className="pc-coefs" aria-label="Coefficients">
        {especes.map((f, i) => terme(f, i))}
      </div>
      <div className="svt-paillasse">
        <svg className="svt-schema" viewBox={`0 0 340 ${H}`} role="img" aria-label={`Réactifs à gauche, produits à droite, ${b.equilibree ? 'autant d’atomes de chaque élément des deux côtés' : 'les nombres d’atomes diffèrent'}`}>
          <line x1={170} y1={10} x2={170} y2={H - 18} stroke="var(--line)" strokeWidth={1.5} strokeDasharray="4 4" />
          {place(gauche, 32)}
          {place(droite, 202)}
          <text x={85} y={H - 6} textAnchor="middle" className="pc-txt-petit">
            réactifs
          </text>
          <text x={255} y={H - 6} textAnchor="middle" className="pc-txt-petit">
            produits
          </text>
        </svg>
        <div className="svt">
          <div className="svt-tableau-defile">
            <table className="svt-tableau" style={{ minWidth: 0 }}>
              <caption className="svt-note">Atomes de chaque élément</caption>
              <thead>
                <tr>
                  <th scope="col">Élément</th>
                  <th scope="col">Réactifs</th>
                  <th scope="col">Produits</th>
                </tr>
              </thead>
              <tbody>
                {b.elements.map((x) => (
                  <tr key={x.element}>
                    <th scope="row">
                      {ELEMENTS[x.element].nom} ({x.element})
                    </th>
                    <td>{x.gauche}</td>
                    <td style={{ color: x.gauche === x.droite ? 'var(--ok)' : 'var(--bad)', fontWeight: 700 }}>
                      {x.droite} {x.gauche === x.droite ? '✓' : '✗'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="svt-bilan" data-ok={b.equilibree ? 'oui' : 'non'} aria-live="polite">
            {b.equilibree
              ? `Équation équilibrée : chaque élément compte autant d’atomes des deux côtés. Avec les quantités de l’équation (en moles), masse des réactifs = masse des produits = ${ecrireFr(b.masseReactifs)} g : la masse se conserve. ${g > 1 ? `On l’écrit avec les plus petits coefficients entiers (divise-les tous par ${g}) : ` : 'On écrit : '}${ecrireEquation(eq, coefs.map((c) => c / g), false)}`
              : 'Pas encore équilibrée : modifie les coefficients (jamais les formules) jusqu’à avoir autant d’atomes de chaque élément des deux côtés.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Fer et soufre ---------- */
function FerSoufre() {
  const [mFe, setFe] = useState(7);
  const [mS, setS] = useState(4);
  const r = ferEtSoufre(mFe, mS);
  const apres = arrondi(r.mFeS + r.resteFe + r.resteS, 2);
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 340 200" role="img" aria-label={`Après chauffage : ${ecrireFr(r.mFeS)} g de sulfure de fer${r.resteFe ? `, ${ecrireFr(r.resteFe)} g de fer en excès` : ''}${r.resteS ? `, ${ecrireFr(r.resteS)} g de soufre en excès` : ''}`}>
        <text x={85} y={24} textAnchor="middle" className="pc-txt">
          Avant
        </text>
        <text x={255} y={24} textAnchor="middle" className="pc-txt">
          Après chauffage
        </text>
        <path d="M60 40 V150 a25 25 0 0 0 50 0 V40" fill="none" stroke="#5b6472" strokeWidth={2.2} />
        <path d="M62 150 V100 H108 V150 a23 23 0 0 1 -46 0 Z" fill="#8f8a7a" />
        {[70, 80, 90, 100, 75, 95, 85].map((x, i) => (
          <circle key={i} cx={x} cy={110 + (i % 4) * 12} r={2.6} fill={i % 2 ? '#e8c62e' : '#5b6472'} />
        ))}
        <path d="M230 40 V150 a25 25 0 0 0 50 0 V40" fill="none" stroke="#5b6472" strokeWidth={2.2} />
        <path d="M232 150 V112 H278 V150 a23 23 0 0 1 -46 0 Z" fill="#2c2c2c" />
        {r.resteS ? <rect x={232} y={100} width={46} height={12} fill="#e8c62e" /> : null}
        {r.resteFe ? [240, 252, 264].map((x) => <circle key={x} cx={x} cy={106} r={3} fill="#9aa0a6" />) : null}
        <text x={255} y={196} textAnchor="middle" className="pc-txt-petit">
          sulfure de fer (noir)
        </text>
        <text x={85} y={196} textAnchor="middle" className="pc-txt-petit">
          mélange fer + soufre
        </text>
      </svg>
      <div className="svt">
        <div className="svt-reglages">
          <label>
            Masse de fer en poudre : {ecrireFr(mFe)} g
            <input className="svt-curseur" type="range" min={1} max={14} step={0.5} value={mFe} onChange={(e) => setFe(Number(e.target.value))} />
          </label>
          <label>
            Masse de soufre en poudre : {ecrireFr(mS)} g
            <input className="svt-curseur" type="range" min={1} max={8} step={0.5} value={mS} onChange={(e) => setS(Number(e.target.value))} />
          </label>
        </div>
        <ol className="pc-calcul" aria-live="polite">
          <li>Fe + S → FeS : 56 g de fer réagissent avec 32 g de soufre, soit 7 g pour 4 g.</li>
          <li>Sulfure de fer formé : {ecrireFr(r.mFeS)} g</li>
          <li>Reste : {r.resteFe ? `${ecrireFr(r.resteFe)} g de fer` : r.resteS ? `${ecrireFr(r.resteS)} g de soufre` : 'rien'}</li>
          <li>
            Masse avant : {ecrireFr(mFe)} + {ecrireFr(mS)} = {ecrireFr(arrondi(mFe + mS, 2))} g ; masse après : {ecrireFr(apres)} g
          </li>
        </ol>
        <p className="svt-bilan" data-ok={r.limitant === 'aucun' ? 'oui' : 'non'}>
          {r.limitant === 'aucun' ? 'Proportions exactes : tout le fer et tout le soufre ont réagi.' : r.limitant === 'Fe' ? 'Le soufre est en excès : il en reste après la réaction (poudre jaune).' : 'Le fer est en excès : un aimant attire le fer qui reste ; le sulfure de fer, lui, n’est pas attiré.'} La masse totale se conserve.
        </p>
      </div>
    </div>
  );
}

export default function ChimieLabo({ mode = 'formule', especes = null, equations = null }) {
  const monte = useMonte();
  const defaut = mode === 'mole' ? ['H2O', 'CO2', 'O2', 'CH4', 'NaCl', 'Fe', 'Cu'] : ['H2', 'O2', 'N2', 'H2O', 'CO2', 'CH4', 'NH3', 'HCl', 'NaCl', 'Fe'];
  const liste = (especes || defaut).filter((f) => NOMS[f]);
  let contenu;
  if (mode === 'mole') contenu = <Mole especes={liste} />;
  else if (mode === 'equation') contenu = <Equation equations={(equations || Object.keys(EQUATIONS)).filter((k) => EQUATIONS[k])} />;
  else if (mode === 'fer-soufre') contenu = <FerSoufre />;
  else contenu = <Formules especes={liste} />;
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {contenu}
    </div>
  );
}
