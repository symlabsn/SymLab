'use client';
// Matériel virtuel d'optique : ombre et pénombre (source, disque opaque, écran), réflexion
// sur un miroir plan, réfraction à la surface de l'eau ou du verre. Les rayons sont tracés
// en lignes droites ; les angles sont mesurés par rapport à la normale.
// Modèle : src/lib/pc/optique.js.
import { useId, useState } from 'react';
import useMonte from '@/components/useMonte';
import { MILIEUX, ombre, refraction } from '@/lib/pc/optique';
import { ecrireFr } from '@/lib/maths/nombres';
import '@/components/svt/svt.css';
import './pc.css';

const RAD = Math.PI / 180;

/** Rayon lumineux de a vers b, avec un chevron au milieu dans le sens de propagation. */
function Rayon({ a, b, faible = false, pointille = false }) {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const t = 6;
  const classe = faible || pointille ? 'pc-rayon-faible' : 'pc-rayon';
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className={classe} strokeDasharray={pointille ? '5 4' : undefined} />
      {pointille ? null : <path d={`M${mx - ux * t - uy * t * 0.7} ${my - uy * t + ux * t * 0.7} L${mx} ${my} L${mx - ux * t + uy * t * 0.7} ${my - uy * t - ux * t * 0.7}`} className={classe} />}
    </g>
  );
}

/** Arc d'angle de sommet c, de la direction u à la direction v, avec son étiquette. */
function Angle({ c, u, v, rho = 32, texte }) {
  const a1 = Math.atan2(u[1], u[0]);
  let d = Math.atan2(v[1], v[0]) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  if (Math.abs(d) < 0.01) return null;
  const pts = Array.from({ length: 13 }, (_, k) => {
    const t = a1 + (d * k) / 12;
    return `${c[0] + rho * Math.cos(t)} ${c[1] + rho * Math.sin(t)}`;
  });
  const tm = a1 + d / 2;
  const cote = Math.sign(v[0]);
  return (
    <g>
      <path d={`M${pts.join(' L')}`} fill="none" stroke="#0b5bd3" strokeWidth={1.4} />
      <text x={c[0] + (rho + 10) * Math.cos(tm) + cote * 4} y={c[1] + (rho + 10) * Math.sin(tm) + 4} textAnchor={cote < 0 ? 'end' : cote > 0 ? 'start' : 'middle'} className="pc-mesure">
        {texte}
      </text>
    </g>
  );
}

const direction = (t, sy = 1) => [Math.sin(t * RAD), sy * Math.cos(t * RAD)];
const plus = ([x, y], [dx, dy], k) => [x + k * dx, y + k * dy];

function Tableau({ titre, colonnes, lignes }) {
  if (!lignes.length) return null;
  return (
    <div className="svt-tableau-defile">
      <table className="svt-tableau" style={{ minWidth: 0 }}>
        <caption className="svt-note">{titre}</caption>
        <thead>
          <tr>
            {colonnes.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.join('|')}>
              {l.map((x, k) =>
                k ? (
                  <td key={k}>{x}</td>
                ) : (
                  <th key={k} scope="row">
                    {x}
                  </th>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Ombre et pénombre ---------- */
const BANC = { D2: 80, d: 8, sources: { ponctuelle: { nom: 'Petite lampe (source ponctuelle)', s: 0 }, etendue: { nom: 'Lampe à globe de 6 cm (source étendue)', s: 6 } } };

function Ombre() {
  const id = useId().replace(/:/g, '');
  const [source, setSource] = useState('ponctuelle');
  const [D1, setD1] = useState(30);
  const [lignes, setLignes] = useState([]);
  const { D2, d } = BANC;
  const s = BANC.sources[source].s;
  const o = ombre({ s, d, D1, D2 });
  const x0 = 30;
  const kx = 3.4;
  const ky = 3;
  const yc = 105;
  const xD = x0 + D1 * kx;
  const xE = x0 + D2 * kx;
  const hu = (o.ombre / 2) * ky;
  const hp = (o.penombre / 2) * ky;
  const hd = (d / 2) * ky;
  const hs = (s / 2) * ky;
  const noter = () => setLignes((l) => [...l.filter((x) => !(x.source === source && x.D1 === D1)), { source, D1, ...o }]);
  const avecPenombre = o.penombre > o.ombre;
  const bilan = avecPenombre
    ? `Source étendue : au centre de l’écran, une ombre de ${ecrireFr(o.ombre)} cm de diamètre ; autour, une pénombre jusqu’à ${ecrireFr(o.penombre)} cm, éclairée par une partie seulement de la lampe.`
    : `Source ponctuelle : l’écran montre une ombre nette de ${ecrireFr(o.ombre)} cm de diamètre, sans pénombre. Ses bords sont donnés par les rayons qui frôlent le disque.`;
  const fe = 1.8;
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 340 210" role="img" aria-label={`Banc d’optique : disque à ${D1} cm de la source, écran à ${D2} cm. Ombre de ${ecrireFr(o.ombre)} cm${avecPenombre ? `, pénombre jusqu’à ${ecrireFr(o.penombre)} cm` : ''}.`}>
        <polygon points={`${xD},${yc - hd} ${xE},${yc - hp} ${xE},${yc + hp} ${xD},${yc + hd}`} fill="#c9ced6" />
        <polygon points={`${xD},${yc - hd} ${xE},${yc - hu} ${xE},${yc + hu} ${xD},${yc + hd}`} fill="#5b6472" />
        {s ? (
          <>
            <Rayon a={[x0, yc - hs]} b={[xE, yc - hu]} />
            <Rayon a={[x0, yc + hs]} b={[xE, yc - hp]} faible />
            <Rayon a={[x0, yc + hs]} b={[xE, yc + hu]} />
            <Rayon a={[x0, yc - hs]} b={[xE, yc + hp]} faible />
          </>
        ) : (
          <>
            <Rayon a={[x0, yc]} b={[xE, yc - hp]} />
            <Rayon a={[x0, yc]} b={[xE, yc + hp]} />
          </>
        )}
        <circle cx={x0} cy={yc} r={s ? hs : 4} fill="#ffd84d" stroke="#b58500" strokeWidth={1.5} />
        <line x1={xD} y1={yc - hd} x2={xD} y2={yc + hd} stroke="#1d2433" strokeWidth={4} />
        <rect x={xE} y={8} width={6} height={194} fill="#eef1f5" stroke="#5b6472" />
        <text x={x0} y={200} textAnchor="middle" className="pc-txt-petit">
          source
        </text>
        <text x={xD} y={yc + hd + 16} textAnchor="middle" className="pc-txt-petit">
          disque
        </text>
        <text x={xE - 4} y={200} textAnchor="end" className="pc-txt-petit">
          écran
        </text>
        <text x={xE - 6} y={yc + 4} textAnchor="end" className="pc-txt" style={{ fill: '#fff' }}>
          ombre
        </text>
        {hp - hu > 14 ? (
          <text x={xE - 6} y={yc - hu - 4} textAnchor="end" className="pc-txt-petit" style={{ fill: '#1d2433' }}>
            pénombre
          </text>
        ) : null}
      </svg>
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Source de lumière">
          {Object.entries(BANC.sources).map(([k, v]) => (
            <button key={k} type="button" className="chip" aria-pressed={source === k} onClick={() => setSource(k)}>
              {v.nom}
            </button>
          ))}
        </div>
        <div className="svt-reglages">
          <label>
            Distance source–disque : {D1} cm (écran à {D2} cm)
            <input className="svt-curseur" type="range" min={20} max={65} step={5} value={D1} onChange={(e) => setD1(Number(e.target.value))} aria-valuetext={`${D1} centimètres`} />
          </label>
        </div>
        <svg viewBox="0 0 140 140" width={140} height={140} role="img" aria-label="L’écran vu de face" style={{ display: 'block', margin: '0 auto' }}>
          <defs>
            <radialGradient id={`penombre-${id}`}>
              <stop offset={`${(100 * o.ombre) / o.penombre}%`} stopColor="#8a929d" />
              <stop offset="100%" stopColor="#e9ecf0" />
            </radialGradient>
          </defs>
          <rect x={2} y={2} width={136} height={136} rx={6} fill="#fff8d6" stroke="#5b6472" />
          {avecPenombre ? <circle cx={70} cy={70} r={(o.penombre / 2) * fe} fill={`url(#penombre-${id})`} /> : null}
          <circle cx={70} cy={70} r={(o.ombre / 2) * fe} fill="#5b6472" />
          <text x={70} y={134} textAnchor="middle" className="pc-txt-petit">
            l’écran vu de face
          </text>
        </svg>
        <p className="svt-bilan" data-ok="oui" aria-live="polite">
          {bilan}
        </p>
        <div className="svt-barre">
          <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={noter}>
            Noter la mesure
          </button>
        </div>
        <Tableau
          titre="Mesures sur l’écran (diamètres)"
          colonnes={['Source', 'Disque–source', 'Ombre', 'Pénombre']}
          lignes={lignes.map((l) => [l.source === 'etendue' ? 'étendue' : 'ponctuelle', `${l.D1} cm`, `${ecrireFr(l.ombre)} cm`, l.penombre > l.ombre ? `jusqu’à ${ecrireFr(l.penombre)} cm` : 'aucune'])}
        />
        {lignes.filter((l) => l.source === source).length >= 2 ? (
          <p className="svt-note">Plus le disque est proche de la source, plus son ombre sur l’écran est grande : c’est la propagation rectiligne de la lumière.</p>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- Miroir plan ---------- */
function Miroir() {
  const [i, setI] = useState(40);
  const [image, setImage] = useState(false);
  const [lignes, setLignes] = useState([]);
  const I = [170, 110];
  const L = 95;
  const A = plus(I, direction(-i, -1), L);
  const R = plus(I, direction(i, -1), L);
  const Aimage = [A[0], 2 * I[1] - A[1]];
  const angleLaser = Math.atan2(I[1] - A[1], I[0] - A[0]) / RAD;
  const noter = () => setLignes((l) => [...l.filter((x) => x !== i), i].sort((a, b) => a - b));
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 340 220" role="img" aria-label={`Miroir plan : angle d’incidence ${i}°, angle de réflexion ${i}°`}>
        <line x1={30} y1={110} x2={310} y2={110} stroke="#5b6472" strokeWidth={3} />
        {Array.from({ length: 23 }, (_, k) => 40 + k * 12).map((x) => (
          <line key={x} x1={x} y1={112} x2={x - 8} y2={122} stroke="#9aa3ad" strokeWidth={1} />
        ))}
        <line x1={170} y1={14} x2={170} y2={110} className="pc-normale" />
        <text x={176} y={22} className="pc-txt-petit">
          normale
        </text>
        <text x={308} y={104} textAnchor="end" className="pc-txt-petit">
          miroir
        </text>
        {image ? (
          <>
            <line x1={A[0]} y1={A[1]} x2={Aimage[0]} y2={Aimage[1]} stroke="#9aa3ad" strokeWidth={1} strokeDasharray="2 3" />
            <Rayon a={I} b={Aimage} pointille />
            <circle cx={Aimage[0]} cy={Aimage[1]} r={3.5} fill="#0b5bd3" />
            <text x={Aimage[0] - 8} y={Aimage[1] + 4} textAnchor="end" className="pc-txt">
              A′
            </text>
          </>
        ) : null}
        <Rayon a={A} b={I} />
        <Rayon a={I} b={R} />
        <g transform={`translate(${A[0]} ${A[1]}) rotate(${angleLaser})`}>
          <rect x={-22} y={-5} width={22} height={10} rx={2} fill="#1d2433" />
        </g>
        <text x={A[0] - 14 * Math.cos(i * RAD) - 2} y={A[1] + 14 * Math.sin(i * RAD) + 6} textAnchor="end" className="pc-txt">
          A
        </text>
        <ellipse cx={R[0]} cy={R[1]} rx={9} ry={5.5} fill="#fff" stroke="#1d2433" strokeWidth={1.4} />
        <circle cx={R[0]} cy={R[1]} r={2.6} fill="#1d2433" />
        <Angle c={I} u={[0, -1]} v={direction(-i, -1)} texte={`i = ${i}°`} />
        <Angle c={I} u={[0, -1]} v={direction(i, -1)} texte={`r = ${i}°`} rho={42} />
      </svg>
      <div className="svt">
        <div className="svt-reglages">
          <label>
            Angle d’incidence : {i}°
            <input className="svt-curseur" type="range" min={0} max={80} step={5} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={`${i} degrés`} />
          </label>
        </div>
        <div className="geo-options" role="group" aria-label="Options">
          <button type="button" className="chip" aria-pressed={image} onClick={() => setImage((v) => !v)}>
            Image A′ de la source A
          </button>
        </div>
        <p className="svt-bilan" data-ok="oui" aria-live="polite">
          {i === 0 ? 'Le rayon arrive le long de la normale (i = 0°) : il repart sur lui-même.' : `Le rayon réfléchi repart de l’autre côté de la normale, avec un angle de réflexion r = ${i}°, égal à l’angle d’incidence i.`}
          {image ? ' Prolongé derrière le miroir, le rayon réfléchi passe par A′, symétrique de A par rapport au miroir : l’œil voit la source en A′.' : ''}
        </p>
        <div className="svt-barre">
          <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={noter}>
            Noter la mesure
          </button>
        </div>
        <Tableau titre="Mesures au rapporteur" colonnes={['Angle d’incidence i', 'Angle de réflexion r']} lignes={lignes.map((x) => [`${x}°`, `${x}°`])} />
        {lignes.length >= 3 ? <p className="svt-note">Pour chaque mesure, r = i. Le rayon incident, la normale et le rayon réfléchi sont dans un même plan : ce sont les lois de la réflexion.</p> : null}
      </div>
    </div>
  );
}

/* ---------- Réfraction ---------- */
const PASSAGES = {
  'air-eau': { nom: 'Air → eau', m1: 'air', m2: 'eau' },
  'air-verre': { nom: 'Air → verre', m1: 'air', m2: 'verre' },
  'eau-air': { nom: 'Eau → air', m1: 'eau', m2: 'air' },
};
const TEINTE = { eau: '#d6ecfb', verre: '#dff1ec' };

function Refraction({ passage: p0 }) {
  const [passage, setPassage] = useState(PASSAGES[p0] ? p0 : 'air-eau');
  const [i, setI] = useState(40);
  const [lignes, setLignes] = useState([]);
  const { m1, m2 } = PASSAGES[passage];
  const r = refraction(i, MILIEUX[m1].n, MILIEUX[m2].n);
  const dense = m1 === 'air' ? m2 : m1;
  const sy = m1 === 'air' ? 1 : -1; // la lumière descend (air en haut) ou monte (sort de l'eau)
  const I = [170, 110];
  const L = 95;
  const S = plus(I, direction(-i, -sy), L);
  const Rf = plus(I, direction(i, -sy), L);
  const T = r === null ? null : plus(I, direction(r, sy), L);
  const noter = () => setLignes((l) => [...l.filter((x) => !(x.passage === passage && x.i === i)), { passage, i, r }]);
  let bilan;
  if (i === 0) bilan = 'Sous incidence normale (i = 0°), le rayon traverse la surface sans être dévié.';
  else if (r === null) bilan = `Réflexion totale : au-delà d’environ 49°, la lumière ne sort plus de l’eau ; elle est entièrement réfléchie.`;
  else if (m1 === 'air') bilan = `En entrant dans ${m2 === 'eau' ? 'l’eau' : 'le verre'}, le rayon est dévié : il se rapproche de la normale (r = ${ecrireFr(r)}° est plus petit que i = ${i}°).`;
  else bilan = `En sortant de l’eau, le rayon est dévié : il s’écarte de la normale (r = ${ecrireFr(r)}° est plus grand que i = ${i}°). C’est pour cela qu’un bâton plongé dans l’eau paraît brisé.`;
  const mesures = lignes.filter((l) => l.passage === passage && l.i > 0 && l.r !== null);
  return (
    <div className="svt-paillasse">
      <svg className="svt-schema" viewBox="0 0 340 220" role="img" aria-label={`${PASSAGES[passage].nom} : angle d’incidence ${i}°, ${r === null ? 'pas de rayon réfracté' : `angle de réfraction ${ecrireFr(r)}°`}`}>
        <rect x={0} y={110} width={340} height={110} fill={TEINTE[dense]} />
        <line x1={0} y1={110} x2={340} y2={110} stroke="#6a8fb0" strokeWidth={1.5} />
        <line x1={170} y1={12} x2={170} y2={208} className="pc-normale" />
        <text x={12} y={26} className="pc-txt">
          air
        </text>
        <text x={12} y={206} className="pc-txt">
          {dense}
        </text>
        <text x={176} y={22} className="pc-txt-petit">
          normale
        </text>
        <Rayon a={S} b={I} />
        <Rayon a={I} b={Rf} faible={r !== null} />
        {T ? <Rayon a={I} b={T} /> : null}
        <circle cx={S[0]} cy={S[1]} r={4} fill="#e0a100" />
        <Angle c={I} u={[0, -sy]} v={direction(-i, -sy)} texte={`i = ${i}°`} />
        {T ? <Angle c={I} u={[0, sy]} v={direction(r, sy)} texte={`r = ${ecrireFr(r)}°`} /> : null}
      </svg>
      <div className="svt">
        <div className="geo-options" role="group" aria-label="Passage de la lumière">
          {Object.entries(PASSAGES).map(([k, v]) => (
            <button key={k} type="button" className="chip" aria-pressed={passage === k} onClick={() => setPassage(k)}>
              {v.nom}
            </button>
          ))}
        </div>
        <div className="svt-reglages">
          <label>
            Angle d’incidence : {i}°
            <input className="svt-curseur" type="range" min={0} max={80} step={5} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={`${i} degrés`} />
          </label>
        </div>
        <p className="svt-bilan" data-ok={r === null ? 'non' : 'oui'} aria-live="polite">
          {bilan}
        </p>
        <div className="svt-barre">
          <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={noter}>
            Noter la mesure
          </button>
        </div>
        <Tableau titre="Mesures" colonnes={['Passage', 'i', 'r']} lignes={lignes.map((l) => [PASSAGES[l.passage].nom, `${l.i}°`, l.r === null ? 'pas de rayon réfracté' : `${ecrireFr(l.r)}°`])} />
        {mesures.length >= 3 ? (
          <p className="svt-note">
            {m1 === 'air' ? `${PASSAGES[passage].nom} : r est toujours plus petit que i, et r augmente quand i augmente.` : 'Eau → air : r est toujours plus grand que i ; au-delà d’un certain angle, il n’y a plus de rayon réfracté.'}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default function OptiqueLabo({ mode = 'reflexion', passage = 'air-eau' }) {
  const monte = useMonte();
  return (
    <div className="svt" data-pret={monte ? '' : undefined}>
      {mode === 'ombre' ? <Ombre /> : mode === 'refraction' ? <Refraction passage={passage} /> : <Miroir />}
      <p className="svt-note">
        {mode === 'refraction' ? 'Indices utilisés : air 1,00 ; eau 1,33 ; verre 1,50. Les angles de réfraction sont calculés avec la loi de Snell-Descartes, que tu étudieras au lycée.' : 'Rayons tracés en lignes droites : dans un milieu transparent et homogène, la lumière se propage en ligne droite.'}
      </p>
    </div>
  );
}
