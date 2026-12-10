'use client';
// Matériel virtuel : séparer les constituants d'un mélange (décantation, filtration,
// ampoule à décanter, évaporation, distillation) et reconnaître l'eau avec le sulfate de
// cuivre anhydre. Règles qualitatives : src/lib/pc/melanges.js.
import { useId, useState } from 'react';
import useMonte from '@/components/useMonte';
import { MELANGES, TECHNIQUES, separer, testSulfateCuivre } from '@/lib/pc/melanges';
import '@/components/svt/svt.css';
import './pc.css';

const C = { eau: '#cfe8fb', trouble: '#c4ab80', terre: '#7a5a3a', sable: '#d9b56c', huile: '#f2c94c', sel: '#ffffff', verre: '#5b6472' };

/** Couches d'un récipient, du fond vers le haut : [hauteur, couleur]. */
const COUCHES_DEPART = {
  boueuse: [[70, C.trouble]],
  salee: [[70, C.eau]],
  huileEau: [[70, C.eau]],
  sableEau: [[70, C.eau]],
};
const COUCHES_REPOS = {
  boueuse: [[10, C.terre], [60, C.trouble]],
  salee: [[70, C.eau]],
  huileEau: [[46, C.eau], [24, C.huile]],
  sableEau: [[12, C.sable], [58, C.eau]],
};

function Becher({ x, y, w = 90, h = 90, couches, grains = null }) {
  let bas = y + h;
  return (
    <g>
      {couches.map(([hc, f], k) => {
        bas -= hc;
        return <rect key={k} x={x + 2} y={bas} width={w - 4} height={hc} fill={f} />;
      })}
      {grains}
      <path d={`M${x - 4} ${y} H${x} V${y + h} H${x + w} V${y} H${x + w + 4}`} fill="none" stroke={C.verre} strokeWidth={2.5} strokeLinejoin="round" />
    </g>
  );
}

/** Mélange que l'on vient d'agiter : gouttes d'huile ou grains en suspension. */
function Agite({ melange, x, y }) {
  const pts = [
    [14, 30],
    [36, 52],
    [58, 26],
    [72, 60],
    [24, 70],
    [50, 78],
    [80, 40],
    [42, 38],
  ];
  if (melange === 'huileEau') return pts.map(([a, b], k) => <circle key={k} cx={x + a} cy={y + b} r={4 + (k % 3)} fill={C.huile} stroke="#c9a227" strokeWidth={0.8} />);
  if (melange === 'sableEau') return pts.map(([a, b], k) => <circle key={k} cx={x + a} cy={y + b} r={2} fill={C.sable} stroke="#a8843f" strokeWidth={0.6} />);
  return null;
}

function Depart({ melange }) {
  return (
    <g>
      <Becher x={125} y={70} couches={COUCHES_DEPART[melange]} grains={<Agite melange={melange} x={125} y={86} />} />
      <text x={170} y={186} textAnchor="middle" className="pc-txt">
        {MELANGES[melange].nom}, juste après avoir agité
      </text>
    </g>
  );
}

function Decantation({ melange }) {
  return (
    <g>
      <Becher x={125} y={70} couches={COUCHES_REPOS[melange]} />
      <text x={170} y={186} textAnchor="middle" className="pc-txt">
        Après 15 minutes de repos
      </text>
    </g>
  );
}

function Filtration({ melange }) {
  const m = MELANGES[melange];
  const residu = m.solide ? (melange === 'boueuse' ? C.terre : C.sable) : null;
  const filtrat = m.liquides ? [[22, C.eau], [12, C.huile]] : [[34, C.eau]];
  return (
    <g>
      <path d="M120 40 H220 L178 88 V112 H162 V88 Z" fill="#f3f6fa" stroke={C.verre} strokeWidth={2} strokeLinejoin="round" />
      <path d="M128 44 L170 90 L212 44" fill="#fff" stroke="#9aa3ad" strokeWidth={1.4} />
      {residu ? <path d="M150 68 L170 90 L190 68 Q170 62 150 68 Z" fill={residu} /> : null}
      {m.liquides ? <path d="M138 54 L170 90 L202 54 Q170 48 138 54 Z" fill={C.huile} opacity={0.55} /> : null}
      <circle cx={170} cy={124} r={2.6} fill="#8cc2ea" />
      <Becher x={130} y={132} w={80} h={48} couches={filtrat} />
      <text x={226} y={70} className="pc-txt-petit">
        papier filtre
      </text>
      <text x={216} y={170} className="pc-txt-petit">
        filtrat
      </text>
    </g>
  );
}

function Ampoule({ melange }) {
  const id = useId().replace(/:/g, '');
  const couches = melange === 'huileEau' ? [[34, C.eau], [26, C.huile]] : COUCHES_REPOS[melange];
  const corps = 'M164 28 V40 C130 52 122 96 166 120 L166 120 H174 L174 120 C218 96 210 52 176 40 V28 Z';
  let bas = 122;
  return (
    <g>
      <clipPath id={`ampoule-${id}`}>
        <path d={corps} />
      </clipPath>
      <g clipPath={`url(#ampoule-${id})`}>
        {couches.map(([hc, f], k) => {
          bas -= hc;
          return <rect key={k} x={120} y={bas} width={100} height={hc} fill={f} />;
        })}
      </g>
      <path d={corps} fill="none" stroke={C.verre} strokeWidth={2.2} />
      <rect x={167} y={120} width={6} height={30} fill="#f3f6fa" stroke={C.verre} strokeWidth={1.4} />
      <rect x={158} y={130} width={24} height={6} rx={2} fill="#1d2433" />
      {melange === 'huileEau' ? (
        <>
          <circle cx={170} cy={156} r={2.4} fill="#8cc2ea" />
          <Becher x={140} y={162} w={60} h={34} couches={[[14, C.eau]]} />
        </>
      ) : null}
      <text x={214} y={90} className="pc-txt-petit">
        ampoule à décanter
      </text>
      <text x={186} y={136} className="pc-txt-petit">
        robinet
      </text>
    </g>
  );
}

function Evaporation({ melange }) {
  const reste = { boueuse: C.terre, salee: C.sel, huileEau: C.huile, sableEau: C.sable }[melange];
  return (
    <g>
      <path d="M110 110 Q170 150 230 110 Z" fill="#f3f6fa" stroke={C.verre} strokeWidth={2} />
      <path d="M134 120 Q170 138 206 120 Z" fill={reste} stroke={melange === 'salee' ? '#9aa3ad' : 'none'} strokeWidth={0.8} />
      {melange === 'salee'
        ? [140, 152, 164, 176, 188, 198].map((x, k) => <rect key={x} x={x} y={120 + (k % 2) * 3} width={5} height={5} fill="#fff" stroke="#9aa3ad" strokeWidth={0.7} transform={`rotate(${k * 17} ${x + 2.5} ${122 + (k % 2) * 3})`} />)
        : null}
      {[150, 170, 190].map((x) => (
        <path key={x} d={`M${x} 100 q-6 -10 0 -20 q6 -10 0 -20`} fill="none" stroke="#9aa3ad" strokeWidth={1.4} />
      ))}
      <rect x={120} y={136} width={100} height={8} fill="#5b6472" />
      <path d="M160 176 q-10 -14 4 -30 q2 12 8 8 q8 10 -2 22 Z" fill="#f08a24" />
      <rect x={150} y={176} width={40} height={14} rx={3} fill="#3b4250" />
      <text x={236} y={82} className="pc-txt-petit">
        vapeur d’eau
      </text>
      <text x={240} y={124} className="pc-txt-petit">
        capsule
      </text>
    </g>
  );
}

function Distillation({ melange }) {
  const id = useId().replace(/:/g, '');
  const couches = COUCHES_REPOS[melange];
  let bas = 156;
  return (
    <g>
      <clipPath id={`ballon-${id}`}>
        <circle cx={70} cy={126} r={30} />
      </clipPath>
      <g clipPath={`url(#ballon-${id})`}>
        {couches.map(([hc, f], k) => {
          bas -= hc * 0.5;
          return <rect key={k} x={40} y={bas} width={60} height={hc * 0.5} fill={f} />;
        })}
      </g>
      <circle cx={70} cy={126} r={30} fill="none" stroke={C.verre} strokeWidth={2.2} />
      <path d="M64 97 V48 M76 97 V48" stroke={C.verre} strokeWidth={2.2} />
      <line x1={70} y1={30} x2={70} y2={66} stroke="#d64545" strokeWidth={2} />
      <circle cx={70} cy={68} r={3} fill="#d64545" />
      <text x={56} y={36} textAnchor="end" className="pc-mesure">
        100 °C
      </text>
      <path d="M76 58 L236 128" stroke={C.verre} strokeWidth={2.2} />
      <path d="M110 64 L224 114 L218 128 L104 78 Z" fill="#e3f0fb" stroke={C.verre} strokeWidth={1.6} />
      <path d="M118 82 l-6 14 M210 112 l6 -14" stroke={C.verre} strokeWidth={1.6} />
      <circle cx={238} cy={140} r={2.4} fill="#8cc2ea" />
      <path d="M224 150 L224 168 L208 196 H272 L256 168 V150" fill="none" stroke={C.verre} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M212 190 L215 184 H265 L268 190 L270 194 H210 Z" fill={C.eau} />
      <rect x={44} y={160} width={52} height={10} rx={3} fill="#3b4250" />
      <text x={160} y={56} className="pc-txt-petit">
        réfrigérant (eau froide)
      </text>
      <text x={282} y={186} className="pc-txt-petit">
        distillat
      </text>
      <text x={70} y={186} textAnchor="middle" className="pc-txt-petit">
        chauffage
      </text>
    </g>
  );
}

const DESSINS = { decantation: Decantation, filtration: Filtration, ampoule: Ampoule, evaporation: Evaporation, distillation: Distillation };

const GOUTTES = { distillat: { nom: 'une goutte de distillat', eau: true }, salee: { nom: 'une goutte d’eau salée', eau: true }, huile: { nom: 'une goutte d’huile', eau: false } };

function TestEau() {
  const [goutte, setGoutte] = useState(null);
  const couleur = goutte ? testSulfateCuivre(GOUTTES[goutte].eau) : 'blanc';
  return (
    <section className="svt" aria-label="Test de l’eau au sulfate de cuivre anhydre">
      <b>Test de l’eau : sulfate de cuivre anhydre (poudre blanche)</b>
      <svg viewBox="0 0 220 70" width={220} height={70} role="img" aria-label={`Poudre ${couleur === 'bleu' ? 'devenue bleue' : 'restée blanche'}`} style={{ display: 'block' }}>
        <ellipse cx={110} cy={46} rx={70} ry={12} fill="#f3f6fa" stroke={C.verre} strokeWidth={1.6} />
        <ellipse cx={110} cy={42} rx={34} ry={7} fill={couleur === 'bleu' ? '#2f7fd8' : '#f7f7f2'} stroke="#9aa3ad" strokeWidth={0.8} />
        {goutte === 'huile' ? <ellipse cx={110} cy={40} rx={10} ry={3} fill={C.huile} /> : null}
      </svg>
      <div className="geo-options" role="group" aria-label="Goutte à déposer sur la poudre">
        {Object.entries(GOUTTES).map(([k, v]) => (
          <button key={k} type="button" className="chip" aria-pressed={goutte === k} onClick={() => setGoutte(k)}>
            Déposer {v.nom}
          </button>
        ))}
      </div>
      {goutte ? (
        <p className="svt-bilan" data-ok="oui" aria-live="polite">
          {couleur === 'bleu' ? 'La poudre blanche devient bleue : le liquide contient de l’eau.' : 'La poudre reste blanche : l’huile ne contient pas d’eau.'}
        </p>
      ) : null}
      <p className="svt-note">Ce test montre la présence d’eau ; il ne dit pas si l’eau est pure. Pour cela, on mesure une constante : l’eau pure bout à 100 °C et gèle à 0 °C (à la pression atmosphérique normale).</p>
    </section>
  );
}

export default function SeparationLabo({ melanges = Object.keys(MELANGES), techniques = Object.keys(TECHNIQUES), test = true }) {
  const monte = useMonte();
  const liste = melanges.filter((m) => MELANGES[m]);
  const [melange, setMelange] = useState(liste[0]);
  const [technique, setTechnique] = useState(null);
  const [essais, setEssais] = useState([]);
  const r = technique ? separer(melange, technique) : null;
  const Dessin = technique ? DESSINS[technique] : null;
  const essayer = (t) => {
    setTechnique(t);
    setEssais((e) => [...e.filter((x) => !(x.melange === melange && x.technique === t)), { melange, technique: t, ...separer(melange, t) }]);
  };
  const m = MELANGES[melange];
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      <div className="svt-paillasse">
        <svg className="svt-schema" viewBox="0 0 340 210" role="img" aria-label={technique ? `${TECHNIQUES[technique]} sur ${m.nom.toLowerCase()} : ${r.phrase}` : `${m.nom}, juste après avoir agité`}>
          {Dessin ? <Dessin melange={melange} /> : <Depart melange={melange} />}
        </svg>
        <div className="svt">
          <div className="geo-options" role="group" aria-label="Mélange">
            {liste.map((k) => (
              <button
                key={k}
                type="button"
                className="chip"
                aria-pressed={melange === k}
                onClick={() => {
                  setMelange(k);
                  setTechnique(null);
                }}
              >
                {MELANGES[k].nom}
              </button>
            ))}
          </div>
          <p className="svt-note">
            {m.homogene ? 'Mélange homogène : à l’œil nu, on ne distingue qu’une seule phase.' : 'Mélange hétérogène : à l’œil nu, on distingue plusieurs constituants.'}
          </p>
          <div className="geo-options" role="group" aria-label="Technique de séparation">
            {techniques
              .filter((t) => TECHNIQUES[t])
              .map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={technique === t} onClick={() => essayer(t)}>
                  {TECHNIQUES[t]}
                </button>
              ))}
          </div>
          {r ? (
            <p className="svt-bilan" data-ok={r.separe ? 'oui' : 'non'} aria-live="polite">
              {r.separe ? 'Séparation réussie. ' : 'Séparation incomplète. '}
              {r.phrase}
            </p>
          ) : (
            <p className="svt-note">Choisis une technique pour l’essayer sur ce mélange.</p>
          )}
          {essais.length ? (
            <div className="svt-tableau-defile">
              <table className="svt-tableau" style={{ minWidth: 0 }}>
                <caption className="svt-note">Essais</caption>
                <thead>
                  <tr>
                    <th scope="col">Mélange</th>
                    <th scope="col">Technique</th>
                    <th scope="col">Séparés ?</th>
                    <th scope="col">On récupère</th>
                  </tr>
                </thead>
                <tbody>
                  {essais.map((e) => (
                    <tr key={`${e.melange}|${e.technique}`}>
                      <th scope="row">{MELANGES[e.melange].nom}</th>
                      <td>{TECHNIQUES[e.technique].split(' (')[0]}</td>
                      <td>{e.separe ? 'oui' : 'non'}</td>
                      <td>{e.recupere.length ? e.recupere.join(', ') : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </div>
      {test ? <TestEau /> : null}
    </div>
  );
}
