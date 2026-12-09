'use client';
// Matériel virtuel : les aliments.
// - Tests : choisir un échantillon, verser un réactif et remplir le tableau de résultats
//   (amidon, sucres, lipides, protides, chlorures), avec l'eau distillée comme témoin.
// - Énergie : calculer la valeur énergétique des portions d'un repas à partir de leurs
//   masses de glucides, de lipides et de protides (17, 38 et 17 kJ par gramme).
// Modèle : src/lib/svt/aliments.js.
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { ALIMENTS, ENERGIE_KJ_PAR_G, REACTIFS, enKilocalories, observationTest, testPositif, valeurRepas } from '@/lib/svt/aliments';
import { ecrireFr } from '@/lib/maths/nombres';

// Première lettre en minuscule seulement : « Liqueur de Fehling » → « liqueur de Fehling ».
const minusculeInitiale = (s) => s.charAt(0).toLowerCase() + s.slice(1);
import './svt.css';

const COURT = { 'eau-iodee': 'Eau iodée', fehling: 'Fehling', papier: 'Papier', biuret: 'Biuret', 'nitrate-argent': 'Nitrate d’argent' };
const AVANT = { 'eau-iodee': '#c9a650', fehling: '#3c6fd1', papier: '#ffffff', biuret: '#7fa7e6', 'nitrate-argent': '#eef3f6' };
const APRES = { 'eau-iodee': '#1d2140', fehling: '#b4532a', papier: '#ffffff', biuret: '#7b4bb3', 'nitrate-argent': '#f7f7f7' };

function Resultat({ aliment, reactif }) {
  const positif = testPositif(aliment, reactif);
  const obs = observationTest(aliment, reactif);
  if (reactif === 'papier') {
    return (
      <svg className="svt-schema" viewBox="0 0 220 150" role="img" aria-label={`Papier après séchage : ${obs}`}>
        <rect x={30} y={20} width={160} height={110} fill="#fffdf6" stroke="#c8ced8" />
        {positif ? <ellipse cx={110} cy={75} rx={34} ry={22} fill="#f3e6b4" opacity={0.6} stroke="#d9c37a" /> : null}
        <text x={110} y={142} textAnchor="middle" className="svt-txt">
          papier regardé par transparence
        </text>
      </svg>
    );
  }
  const couleur = positif ? APRES[reactif] : AVANT[reactif];
  const precipite = positif && (reactif === 'fehling' || reactif === 'nitrate-argent');
  return (
    <svg className="svt-schema" viewBox="0 0 220 150" role="img" aria-label={`Tube à essai : ${obs}`}>
      <path d="M90 10 V110 a20 20 0 0 0 40 0 V10" fill="#fff" stroke="#5b6472" strokeWidth={2} />
      <path d="M92 50 V110 a18 18 0 0 0 36 0 V50 Z" fill={reactif === 'nitrate-argent' && positif ? '#e9eef2' : couleur} opacity={0.9} />
      {precipite ? <ellipse cx={110} cy={122} rx={14} ry={6} fill={reactif === 'fehling' ? '#b4532a' : '#ffffff'} stroke={reactif === 'fehling' ? 'none' : '#c8ced8'} /> : null}
      {reactif === 'fehling' ? (
        <text x={150} y={130} className="svt-txt">
          chauffé
        </text>
      ) : null}
    </svg>
  );
}

function Tests({ aliments }) {
  const [aliment, setAliment] = useState(aliments[0]);
  const [reactif, setReactif] = useState(null);
  const [faits, setFaits] = useState({});
  const verser = (r) => {
    setReactif(r);
    setFaits((f) => ({ ...f, [`${aliment}|${r}`]: true }));
  };
  return (
    <div className="svt">
      <div className="geo-options" role="group" aria-label="Échantillon">
        {aliments.map((a) => (
          <button
            key={a}
            type="button"
            className="chip"
            aria-pressed={aliment === a}
            onClick={() => {
              setAliment(a);
              setReactif(null);
            }}
          >
            {ALIMENTS[a].nom}
          </button>
        ))}
      </div>
      <div className="svt-paillasse">
        {reactif ? <Resultat aliment={aliment} reactif={reactif} /> : <p className="svt-note">Choisis un réactif à verser sur l’échantillon.</p>}
        <div className="svt">
          <div className="svt-barre" role="group" aria-label="Réactif">
            {Object.entries(REACTIFS).map(([id, r]) => (
              <button key={id} type="button" className={`btn-sym btn-sym-sm ${reactif === id ? 'btn-sym-primary' : 'btn-sym-ghost'}`} onClick={() => verser(id)}>
                {r.nom}
              </button>
            ))}
          </div>
          {reactif ? (
            <div className="svt-carte" aria-live="polite">
              <b>
                {ALIMENTS[aliment].nom} + {minusculeInitiale(REACTIFS[reactif].nom)} : {observationTest(aliment, reactif)}.
              </b>
              <span className="svt-note">
                {testPositif(aliment, reactif) ? `Test positif : l’échantillon contient des ${REACTIFS[reactif].cherche}.` : `Test négatif : pas de ${REACTIFS[reactif].cherche} détectés par ce réactif.`}
              </span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="svt-tableau-defile">
        <table className="svt-tableau">
          <caption className="svt-note">Tableau de résultats (+ positif, − négatif) : il se remplit à mesure que tu fais les tests.</caption>
          <thead>
            <tr>
              <th scope="col">Échantillon</th>
              {Object.keys(REACTIFS).map((r) => (
                <th key={r} scope="col">
                  {COURT[r]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {aliments.map((a) => (
              <tr key={a}>
                <th scope="row">{ALIMENTS[a].nom}</th>
                {Object.keys(REACTIFS).map((r) => (
                  <td key={r}>{faits[`${a}|${r}`] ? (testPositif(a, r) ? '+' : '−') : '?'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const CHAMPS = [
  ['glucides', 'Glucides (g)'],
  ['lipides', 'Lipides (g)'],
  ['protides', 'Protides (g)'],
];
const MAX_G = 500;

function Energie({ portions: depart }) {
  const [portions, setPortions] = useState(depart);
  const changer = (i, k, v) => {
    const n = Number(String(v).replace(',', '.'));
    setPortions((ps) => ps.map((p, j) => (j === i ? { ...p, [k]: Number.isFinite(n) && n >= 0 ? Math.min(MAX_G, n) : 0 } : p)));
  };
  const r = valeurRepas(portions);
  const k = ENERGIE_KJ_PAR_G;
  return (
    <div className="svt">
      <p className="svt-note">
        Énergie libérée par gramme : glucides {k.glucides} kJ, lipides {k.lipides} kJ, protides {k.protides} kJ. Les masses de départ sont des valeurs d’exemple : remplace-les par celles de tes étiquettes.
      </p>
      {r.detail.map((p, i) => (
        <fieldset key={i} className="svt-portion">
          <legend>{p.nom}</legend>
          <div className="svt-champs">
            {CHAMPS.map(([c, lib]) => (
              <label key={c}>
                {lib}
                <input className="input-sym" inputMode="decimal" value={String(portions[i][c]).replace('.', ',')} onChange={(e) => changer(i, c, e.target.value)} />
              </label>
            ))}
          </div>
          <p className="svt-note">
            E = {k.glucides} × {ecrireFr(p.glucides)} + {k.lipides} × {ecrireFr(p.lipides)} + {k.protides} × {ecrireFr(p.protides)} = <b>{ecrireFr(p.energie)} kJ</b>
          </p>
        </fieldset>
      ))}
      <p className="svt-bilan" data-ok="oui" aria-live="polite">
        Total du repas : {ecrireFr(r.total)} kJ, soit environ {ecrireFr(enKilocalories(r.total))} kcal.
      </p>
    </div>
  );
}

const REPAS = [
  { nom: 'Plat (riz et poisson)', glucides: 80, lipides: 15, protides: 30 },
  { nom: 'Fruit', glucides: 20, lipides: 0, protides: 1 },
];

export default function AlimentsLabo({ mode = 'tests', aliments = Object.keys(ALIMENTS), portions = REPAS }) {
  const monte = useMonte();
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {mode === 'energie' ? <Energie portions={portions} /> : <Tests aliments={aliments.filter((a) => ALIMENTS[a])} />}
    </div>
  );
}
