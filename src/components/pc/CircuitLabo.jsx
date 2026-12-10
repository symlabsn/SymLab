'use client';
// Matériel virtuel : circuits en série et en dérivation (générateur, interrupteur, lampes,
// ampèremètre, voltmètre), et test des conducteurs. Schémas normalisés dessinés en SVG.
// Modèle : src/lib/pc/electricite.js (générateur idéal, lampes de résistance constante).
import { useState } from 'react';
import useMonte from '@/components/useMonte';
import { ECLATS, GENERATEURS, MATERIAUX_TEST, circuitDerivation, circuitSerie, testConducteur } from '@/lib/pc/electricite';
import { ecrireFr } from '@/lib/maths/nombres';
import '@/components/svt/svt.css';
import './pc.css';

const LUMIERE = { normal: 1, faible: 0.6, 'tres-faible': 0.3, eteinte: 0 };
const COULEURS = { fer: '#8f969e', cuivre: '#c77b30', aluminium: '#d4d8dd', graphite: '#55585c', plastique: '#5b84d6', verre: '#cfe8f0', 'bois sec': '#d8b27a', caoutchouc: '#e58fa0' };
const article = (m) => (/^[aeiouéè]/i.test(m) ? `l’${m}` : `le ${m}`);

function Lampe({ x, y, eclat, nom, devissee, vertical = false }) {
  const l = LUMIERE[eclat] || 0;
  return (
    <g>
      {l ? <circle cx={x} cy={y} r={13 + 10 * l} fill="#ffd84d" opacity={0.25 + 0.3 * l} /> : null}
      <circle cx={x} cy={y} r={12} fill={l ? `rgba(255, 216, 77, ${0.4 + 0.6 * l})` : '#fff'} stroke="#1d2433" strokeWidth={2} strokeDasharray={devissee ? '4 3' : undefined} />
      {devissee ? null : <path d={`M${x - 8.5} ${y - 8.5} L${x + 8.5} ${y + 8.5} M${x - 8.5} ${y + 8.5} L${x + 8.5} ${y - 8.5}`} stroke="#1d2433" strokeWidth={1.6} />}
      <text x={vertical ? x + 18 : x} y={vertical ? y + 4 : y - 20} textAnchor={vertical ? 'start' : 'middle'} className="pc-txt">
        {nom}
      </text>
    </g>
  );
}

/** Générateur sur un fil vertical en x, plaques autour de y : grande plaque (+) en haut. */
function Generateur({ x, y, E }) {
  return (
    <g>
      <line x1={x - 16} x2={x + 16} y1={y - 5} y2={y - 5} stroke="#1d2433" strokeWidth={2.5} />
      <line x1={x - 8} x2={x + 8} y1={y + 5} y2={y + 5} stroke="#1d2433" strokeWidth={5} />
      <text x={x - 22} y={y - 8} textAnchor="end" className="pc-txt">
        +
      </text>
      <text x={x - 22} y={y + 14} textAnchor="end" className="pc-txt">
        −
      </text>
      <text x={x + 20} y={y + 4} className="pc-txt-petit">
        {ecrireFr(E)} V
      </text>
    </g>
  );
}

function Interrupteur({ x, y, ferme, vertical = true }) {
  // Sur un fil vertical : contacts en (x, y − 12) et (x, y + 12).
  return vertical ? (
    <g>
      <circle cx={x} cy={y - 12} r={2.5} fill="#1d2433" />
      <circle cx={x} cy={y + 12} r={2.5} fill="#1d2433" />
      <line x1={x} y1={y + 12} x2={ferme ? x : x + 14} y2={ferme ? y - 12 : y - 8} stroke="#1d2433" strokeWidth={2.2} />
    </g>
  ) : (
    <g>
      <circle cx={x - 12} cy={y} r={2.5} fill="#1d2433" />
      <circle cx={x + 12} cy={y} r={2.5} fill="#1d2433" />
      <line x1={x - 12} y1={y} x2={ferme ? x + 12 : x + 8} y2={ferme ? y : y - 14} stroke="#1d2433" strokeWidth={2.2} />
    </g>
  );
}

const Appareil = ({ x, y, lettre }) => (
  <g>
    <circle cx={x} cy={y} r={11} fill="#fff" stroke="#1d2433" strokeWidth={2} />
    <text x={x} y={y + 4.5} textAnchor="middle" className="pc-txt" style={{ fontWeight: 800 }}>
      {lettre}
    </text>
  </g>
);

const Fleche = ({ x, y, sens = 1 }) => <path d={`M${x - 5 * sens} ${y - 5} L${x + 5 * sens} ${y} L${x - 5 * sens} ${y + 5}`} fill="none" stroke="#d64545" strokeWidth={2} />;

function Serie({ E, n, ferme, devissee }) {
  const c = circuitSerie({ E, n, ferme, devissee });
  const xs = Array.from({ length: n }, (_, i) => 70 + ((i + 1) * 220) / (n + 1));
  const passe = c.I > 0;
  return (
    <svg className="svt-schema" viewBox="0 0 340 220" role="img" aria-label={`Circuit en série : ${c.lampes.map((l, i) => `L${i + 1} ${i === devissee ? 'dévissée' : ECLATS[l.eclat]}`).join(', ')} ; ampèremètre ${ecrireFr(c.I)} A`}>
      <path d="M40 105 V40 H300 V98" className="pc-fil" />
      <path d="M300 122 V180 H40 V115" className="pc-fil" />
      <Generateur x={40} y={110} E={E} />
      <Interrupteur x={300} y={110} ferme={ferme} />
      <Appareil x={170} y={180} lettre="A" />
      {xs.map((x, i) => (
        <g key={i}>
          <Lampe x={x} y={40} eclat={c.lampes[i].eclat} nom={`L${i + 1}`} devissee={i === devissee} />
        </g>
      ))}
      {passe ? (
        <>
          <Fleche x={55} y={40} />
          <Fleche x={240} y={180} sens={-1} />
        </>
      ) : null}
    </svg>
  );
}

function Derivation({ E, n, ferme, devissee }) {
  const c = circuitDerivation({ E, n, ferme, devissee });
  const xs = Array.from({ length: n }, (_, i) => 150 + (i * 150) / Math.max(1, n - 1));
  return (
    <svg className="svt-schema" viewBox="0 0 340 220" role="img" aria-label={`Circuit en dérivation : ${c.branches.map((b, i) => `L${i + 1} ${i === devissee ? 'dévissée' : ECLATS[b.eclat]}`).join(', ')} ; intensité dans la branche principale ${ecrireFr(c.I)} A`}>
      <path d="M40 105 V40 H88" className="pc-fil" />
      <path d={`M112 40 H${xs[xs.length - 1]}`} className="pc-fil" />
      <path d={`M40 115 V180 H${xs[xs.length - 1]}`} className="pc-fil" />
      {xs.map((x) => (
        <path key={x} d={`M${x} 40 V180`} className="pc-fil" />
      ))}
      <Generateur x={40} y={110} E={E} />
      <Interrupteur x={100} y={40} ferme={ferme} vertical={false} />
      <Appareil x={100} y={180} lettre="A" />
      {xs.map((x, i) => (
        <g key={i}>
          <Lampe x={x} y={110} eclat={c.branches[i].eclat} nom={`L${i + 1}`} devissee={i === devissee} vertical />
        </g>
      ))}
      {c.I > 0 ? <Fleche x={60} y={40} /> : null}
    </svg>
  );
}

function Circuits({ mode, E: E0, n: n0 }) {
  const [E, setE] = useState(E0);
  const [n, setN] = useState(n0);
  const [ferme, setFerme] = useState(true);
  const [devissee, setDevissee] = useState(null);
  const serie = mode === 'serie';
  const c = serie ? circuitSerie({ E, n, ferme, devissee }) : circuitDerivation({ E, n, ferme, devissee });
  const elements = serie ? c.lampes : c.branches;
  const nombres = serie ? [1, 2, 3] : [2, 3];
  const changerN = (k) => {
    setN(k);
    setDevissee(null);
  };
  let bilan;
  if (serie) {
    if (c.I === 0) bilan = `Le circuit est ouvert (${!ferme ? 'interrupteur ouvert' : `L${devissee + 1} dévissée`}) : le courant ne passe plus, aucune lampe ne brille.`;
    else bilan = `Même intensité en tout point du circuit : I = ${ecrireFr(c.I)} A. Les tensions s’ajoutent : U(générateur) = ${c.lampes.map((l) => `${ecrireFr(l.U)} V`).join(' + ')} = ${ecrireFr(E)} V.`;
  } else if (!ferme) bilan = 'L’interrupteur de la branche principale est ouvert : aucune lampe ne brille.';
  else {
    const allumees = c.branches.filter((b) => b.I > 0);
    bilan = `Même tension ${ecrireFr(E)} V aux bornes de chaque branche. L’intensité de la branche principale est la somme de celles des branches : I = ${allumees.map((b) => `${ecrireFr(b.I)} A`).join(' + ') || '0 A'} = ${ecrireFr(c.I)} A.${devissee !== null ? ` L${devissee + 1} est dévissée : les autres lampes brillent toujours.` : ''}`;
  }
  return (
    <div className="svt-paillasse">
      {serie ? <Serie E={E} n={n} ferme={ferme} devissee={devissee} /> : <Derivation E={E} n={n} ferme={ferme} devissee={devissee} />}
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Générateur">
          {Object.entries(GENERATEURS).map(([v, nom]) => (
            <button key={v} type="button" className="chip" aria-pressed={E === Number(v)} onClick={() => setE(Number(v))}>
              {nom}
            </button>
          ))}
        </div>
        <div className="geo-options" role="group" aria-label="Nombre de lampes">
          {nombres.map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={n === k} onClick={() => changerN(k)}>
              {k} lampe{k > 1 ? 's' : ''}
            </button>
          ))}
        </div>
        <div className="geo-options" role="group" aria-label="Interrupteur et lampes">
          <button type="button" className="chip" aria-pressed={ferme} onClick={() => setFerme((f) => !f)}>
            Interrupteur {ferme ? 'fermé' : 'ouvert'}
          </button>
          {elements.map((_, i) => (
            <button key={i} type="button" className="chip" aria-pressed={devissee === i} onClick={() => setDevissee((d) => (d === i ? null : i))}>
              Dévisser L{i + 1}
            </button>
          ))}
        </div>
        <p className="svt-bilan" data-ok={c.I > 0 ? 'oui' : 'non'} aria-live="polite">
          {bilan}
        </p>
        <div className="svt-tableau-defile">
          <table className="svt-tableau" style={{ minWidth: 0 }}>
            <caption className="svt-note">Mesures (ampèremètre en série, voltmètre en dérivation)</caption>
            <thead>
              <tr>
                <th scope="col">Appareil et position</th>
                <th scope="col">Mesure</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Ampèremètre {serie ? 'dans la boucle' : 'dans la branche principale'}</th>
                <td>{ecrireFr(c.I)} A</td>
              </tr>
              {serie
                ? null
                : elements.map((b, i) => (
                    <tr key={`i${i}`}>
                      <th scope="row">Ampèremètre dans la branche de L{i + 1}</th>
                      <td>{ecrireFr(b.I)} A</td>
                    </tr>
                  ))}
              <tr>
                <th scope="row">Voltmètre aux bornes du générateur</th>
                <td>{ecrireFr(E)} V</td>
              </tr>
              {elements.map((b, i) => (
                <tr key={`u${i}`}>
                  <th scope="row">Voltmètre aux bornes de {i === devissee ? `la douille vide de L${i + 1}` : `L${i + 1}`}</th>
                  <td>{serie && i === devissee ? `${ecrireFr(ferme ? E : 0)} V` : `${ecrireFr(b.U)} V`}</td>
                </tr>
              ))}
              {serie && !ferme ? (
                <tr>
                  <th scope="row">Voltmètre aux bornes de l’interrupteur ouvert</th>
                  <td>{ecrireFr(devissee === null ? E : 0)} V</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Conducteurs({ materiaux }) {
  const [id, setId] = useState(materiaux[0]);
  const [testes, setTestes] = useState([]);
  const brille = testConducteur(id);
  const tester = (x) => {
    setId(x);
    setTestes((t) => (t.includes(x) ? t : [...t, x]));
  };
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 340 200" role="img" aria-label={`${MATERIAUX_TEST[id].nom} entre les pinces : la lampe ${brille ? 'brille' : 'ne brille pas'}`}>
        <path d="M40 95 V40 H300 V160 H230" className="pc-fil" />
        <path d="M40 105 V160 H110" className="pc-fil" />
        <Generateur x={40} y={100} E={4.5} />
        <Lampe x={170} y={40} eclat={brille ? 'normal' : 'eteinte'} nom="Lampe" />
        <path d="M110 160 l10 -6 l0 12 z M230 160 l-10 -6 l0 12 z" fill="#d64545" />
        <rect x={120} y={152} width={100} height={16} rx={4} fill={COULEURS[MATERIAUX_TEST[id].matiere] || '#c8ccd2'} stroke="#1d2433" />
        <text x={170} y={190} textAnchor="middle" className="pc-txt">
          {MATERIAUX_TEST[id].nom}
        </text>
      </svg>
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Objet placé entre les pinces">
          {materiaux.map((x) => (
            <button key={x} type="button" className="chip" aria-pressed={id === x} onClick={() => tester(x)}>
              {MATERIAUX_TEST[x].nom}
            </button>
          ))}
        </div>
        <p className="svt-bilan" data-ok={brille ? 'oui' : 'non'} aria-live="polite">
          {brille ? `La lampe brille : ${article(MATERIAUX_TEST[id].matiere)} laisse passer le courant, c’est un conducteur.` : `La lampe ne brille pas : ${article(MATERIAUX_TEST[id].matiere)} ne laisse pas passer le courant, c’est un isolant.`}
        </p>
        <div className="svt-tableau-defile">
          <table className="svt-tableau" style={{ minWidth: 0 }}>
            <caption className="svt-note">Objets testés</caption>
            <thead>
              <tr>
                <th scope="col">Objet</th>
                <th scope="col">Matière</th>
                <th scope="col">Lampe</th>
                <th scope="col">Conducteur ?</th>
              </tr>
            </thead>
            <tbody>
              {(testes.length ? testes : [id]).map((x) => (
                <tr key={x}>
                  <th scope="row">{MATERIAUX_TEST[x].nom}</th>
                  <td>{MATERIAUX_TEST[x].matiere}</td>
                  <td>{testConducteur(x) ? 'brille' : 'éteinte'}</td>
                  <td>{testConducteur(x) ? 'oui' : 'non (isolant)'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function CircuitLabo({ mode = 'serie', E = 6, n = 2, materiaux = null }) {
  const monte = useMonte();
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {mode === 'conducteurs' ? (
        <Conducteurs materiaux={(materiaux || Object.keys(MATERIAUX_TEST)).filter((x) => MATERIAUX_TEST[x])} />
      ) : (
        <Circuits mode={mode === 'derivation' ? 'derivation' : 'serie'} E={E} n={mode === 'derivation' ? Math.max(2, Math.min(3, n)) : Math.max(1, Math.min(3, n))} />
      )}
      <p className="svt-note">Modèle simplifié : générateur idéal et lampes « 6 V ; 0,3 A » de résistance constante (20 Ω). Les valeurs sont indicatives ; les lois des intensités et des tensions sont celles que tu vérifieras en classe.</p>
    </div>
  );
}
