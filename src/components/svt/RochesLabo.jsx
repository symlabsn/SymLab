'use client';
// Matériel virtuel : roches sédimentaires.
// - Tests : choisir un échantillon, faire les tests (acide, acier, eau, loupe) et remplir le
//   tableau de résultats, puis en déduire la nature et l'origine de la roche.
// - Sables : observer des grains à la loupe et retrouver leur mode de transport.
// Modèle : src/lib/svt/roches.js.
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { ROCHES, SABLES, TESTS_ROCHE, TYPES_GRAINS, resultatTest } from '@/lib/svt/roches';
import { melanger } from '@/lib/svt/activites';
import './svt.css';

const TEINTES = { calcaire: '#e9dfc6', craie: '#f7f5ee', gres: '#d8b98a', argile: '#b7876a', 'sel-gemme': '#eef3f6', marne: '#cfc6b2' };
const COURT = { acide: 'Acide', acier: 'Acier', eau: 'Eau', loupe: 'Loupe' };

function Echantillon({ roche, test }) {
  const r = ROCHES[roche];
  const res = test ? resultatTest(roche, test) : null;
  return (
    <svg className="svt-schema" viewBox="0 0 240 170" role="img" aria-label={`${r.nom}${res ? ` ; ${COURT[test].toLowerCase()} : ${res.observation}` : ''}`}>
      <path d="M40 120 C 30 80 70 40 120 44 C 175 40 212 78 200 118 C 190 146 60 150 40 120 Z" fill={TEINTES[roche]} stroke="#6b6256" strokeWidth={2} />
      {roche === 'calcaire'
        ? [
            [80, 80],
            [130, 70],
            [160, 100],
            [105, 112],
          ].map(([x, y], i) => <path key={i} d={`M${x - 10} ${y} q10 -14 20 0 q-10 6 -20 0`} fill="none" stroke="#a8946b" strokeWidth={2} />)
        : null}
      {roche === 'gres'
        ? Array.from({ length: 26 }, (_, i) => <circle key={i} cx={60 + ((i * 37) % 130)} cy={62 + ((i * 23) % 64)} r={3} fill="#c49a5e" />)
        : null}
      {roche === 'sel-gemme'
        ? [
            [90, 80],
            [130, 96],
            [110, 66],
          ].map(([x, y], i) => <rect key={i} x={x} y={y} width={22} height={22} fill="#fff" stroke="#9fb3c2" transform={`rotate(${i * 12} ${x + 11} ${y + 11})`} />)
        : null}
      {test === 'acide' && r.effervescence !== 'aucune'
        ? Array.from({ length: r.effervescence === 'vive' ? 10 : 4 }, (_, i) => <circle key={i} cx={104 + (i % 5) * 8} cy={58 - Math.floor(i / 5) * 9 - (i % 2) * 3} r={3} fill="none" stroke="#5b7fa6" strokeWidth={1.3} />)
        : null}
      {test === 'acide' ? <ellipse cx={120} cy={66} rx={16} ry={6} fill="#cfe3f2" opacity={0.8} /> : null}
      {test === 'acier' ? (
        <g>
          <line x1={150} y1={20} x2={112} y2={84} stroke="#5b6472" strokeWidth={4} strokeLinecap="round" />
          {r.rayee ? <path d="M112 86 L150 104" stroke="#6b6256" strokeWidth={2} strokeDasharray="1 0" /> : null}
        </g>
      ) : null}
      {test === 'eau' ? <ellipse cx={120} cy={86} rx={roche === 'sel-gemme' || roche === 'craie' || roche === 'gres' ? 22 : 14} ry={8} fill="#8ec3ea" opacity={roche === 'craie' || roche === 'gres' ? 0.35 : 0.75} /> : null}
      {test === 'loupe' ? <circle cx={120} cy={92} r={40} fill="none" stroke="#1d2433" strokeWidth={5} /> : null}
    </svg>
  );
}

function Tests({ roches }) {
  const [roche, setRoche] = useState(roches[0]);
  const [test, setTest] = useState(null);
  const [faits, setFaits] = useState({});
  const faire = (t) => {
    setTest(t);
    setFaits((f) => ({ ...f, [`${roche}|${t}`]: true }));
  };
  const res = test ? resultatTest(roche, test) : null;
  return (
    <div className="svt">
      <div className="geo-options" role="group" aria-label="Échantillon">
        {roches.map((r) => (
          <button
            key={r}
            type="button"
            className="chip"
            aria-pressed={roche === r}
            onClick={() => {
              setRoche(r);
              setTest(null);
            }}
          >
            {ROCHES[r].nom}
          </button>
        ))}
      </div>
      <div className="svt-paillasse">
        <Echantillon roche={roche} test={test} />
        <div className="svt">
          <div className="svt-barre" role="group" aria-label="Test à faire">
            {TESTS_ROCHE.map((t) => (
              <button key={t.id} type="button" className={`btn-sym btn-sym-sm ${test === t.id ? 'btn-sym-primary' : 'btn-sym-ghost'}`} onClick={() => faire(t.id)}>
                {t.nom}
              </button>
            ))}
          </div>
          {res ? (
            <div className="svt-carte" aria-live="polite">
              <b>{res.observation}</b>
              <span className="svt-note">{res.interpretation}</span>
              {test === 'acide' && ROCHES[roche].nuance ? <span className="svt-note"> {ROCHES[roche].nuance}</span> : null}
            </div>
          ) : (
            <p className="svt-note">Choisis un test pour cet échantillon.</p>
          )}
        </div>
      </div>
      <div className="svt-tableau-defile">
        <table className="svt-tableau">
          <caption className="svt-note">Tableau de résultats : il se remplit à mesure que tu fais les tests.</caption>
          <thead>
            <tr>
              <th scope="col">Roche</th>
              {TESTS_ROCHE.map((t) => (
                <th key={t.id} scope="col">
                  {COURT[t.id]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roches.map((r) => (
              <tr key={r}>
                <th scope="row">{ROCHES[r].nom}</th>
                {TESTS_ROCHE.map((t) => (
                  <td key={t.id}>{faits[`${r}|${t.id}`] ? resultatTest(r, t.id).observation : '?'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Grains({ type, graine = 3 }) {
  const pts = melanger(Array.from({ length: 14 }, (_, i) => i), graine);
  return (
    <svg className="svt-schema" viewBox="0 0 220 220" role="img" aria-label={`Grains vus à la loupe : ${TYPES_GRAINS[type].aspect}`}>
      <circle cx={110} cy={110} r={104} fill="#f4efe4" stroke="#1d2433" strokeWidth={6} />
      {pts.map((k, i) => {
        const x = 50 + (i % 4) * 40 + ((k * 7) % 11);
        const y = 52 + Math.floor(i / 4) * 40 + ((k * 5) % 9);
        if (type === 'non-use') {
          const d = `M${x - 12} ${y + 6} L${x - 4} ${y - 12} L${x + 12} ${y - 7} L${x + 9} ${y + 10} L${x - 2} ${y + 13} Z`;
          return <path key={i} d={d} fill="#e3d2ad" stroke="#8b7a55" strokeWidth={1.5} transform={`rotate(${k * 26} ${x} ${y})`} />;
        }
        if (type === 'emousse-luisant') {
          return (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={13} ry={9} fill="#e8d7b0" stroke="#8b7a55" strokeWidth={1.5} transform={`rotate(${k * 26} ${x} ${y})`} />
              <ellipse cx={x - 4} cy={y - 3} rx={4} ry={2} fill="#fff" opacity={0.9} />
            </g>
          );
        }
        return <circle key={i} cx={x} cy={y} r={11} fill="#d9c39a" stroke="#a08a62" strokeWidth={1.5} />;
      })}
    </svg>
  );
}

function Sables({ sables }) {
  const [s, setS] = useState(sables[0]);
  const [choix, setChoix] = useState({});
  const type = SABLES[s].type;
  const reponse = choix[s];
  return (
    <div className="svt-paillasse">
      <Grains type={type} graine={sables.indexOf(s) + 2} />
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Échantillon de sable">
          {sables.map((x) => (
            <button key={x} type="button" className="chip" aria-pressed={s === x} onClick={() => setS(x)}>
              {SABLES[x].nom}
            </button>
          ))}
        </div>
        <p className="svt-note">Regarde la forme et l’éclat des grains. Comment ce sable a-t-il été transporté ?</p>
        <div className="svt-barre" role="group" aria-label="Type de grains">
          {Object.entries(TYPES_GRAINS).map(([id, g]) => (
            <button key={id} type="button" className="chip" aria-pressed={reponse === id} onClick={() => setChoix((c) => ({ ...c, [s]: id }))}>
              {g.nom}
            </button>
          ))}
        </div>
        {reponse ? (
          <p className="svt-bilan" data-ok={reponse === type ? 'oui' : 'non'} aria-live="polite">
            {reponse === type
              ? `Oui : ${TYPES_GRAINS[type].nom.toLowerCase()}, ${TYPES_GRAINS[type].aspect}. Ils ont été ${TYPES_GRAINS[type].transport}.`
              : `Pas tout à fait : ces grains sont ${TYPES_GRAINS[type].aspect}. Compare avec la description de chaque type.`}
          </p>
        ) : null}
        <ul className="svt-etapes">
          {Object.values(TYPES_GRAINS).map((g) => (
            <li key={g.nom}>
              <b>{g.nom}</b> : {g.aspect}.
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function RochesLabo({ mode = 'tests', roches = Object.keys(ROCHES), sables = Object.keys(SABLES) }) {
  const monte = useMonte();
  const r = roches.filter((x) => ROCHES[x]);
  const s = sables.filter((x) => SABLES[x]);
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {mode === 'sables' ? <Sables sables={s} /> : <Tests roches={r} />}
    </div>
  );
}
