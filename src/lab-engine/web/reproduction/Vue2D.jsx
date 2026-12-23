'use client';
// Vue 2D de l'atelier reproduction : mêmes gestes et mêmes valeurs que la scène 3D, avec des
// vignettes peintes à partir des sculptures.
import { useStore } from 'zustand';
import * as R from '@/lab-engine/models/reproduction/modele';
import { AVEC, COULEUR, NOM, NOM_PHASE, dureeTexte } from './affichage';
import { VIGNETTES } from './vignettes';

const appui = (nom, f) => ({ role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } });
/** Vignette posée dans un SVG : centre (x, y) et largeur ; `miroir` : tête à gauche. */
export function Bete({ nom, x, y, l, miroir = false, opacite = 1 }) {
  const [w, h] = VIGNETTES[nom];
  const ht = (l * h) / w;
  return <image href={`/modeles/vignettes/${nom}.webp`} x={-l / 2} y={-ht / 2} width={l} height={ht} opacity={opacite} transform={`translate(${x} ${y})${miroir ? ' scale(-1 1)' : ''}`} />;
}
const ADULTES = { poule: { a: 'poule', b: 'coq' }, vache: { a: 'taureau', b: 'vache' }, criquet: { a: 'criquet-femelle', b: 'criquet' } };
// Caractères à toucher, en mètres sur la sculpture (x vers la tête, y vers le haut).
const POINTS = {
  poule: { crete: [0.14, 0.43], faucilles: [-0.23, 0.42], ergots: [-0.022, 0.056], 'petite-crete': [0.146, 0.412], bec: [0.186, 0.361] },
  vache: { cou: [0.36, 1.46], bourses: [-0.545, 0.62], mamelle: [-0.42, 0.66], cornes: [0.86, 1.6] },
  criquet: { tariere: [-0.032, 0.0058], taille: [0.0, 0.0165], bout: [-0.026, 0.0068], antennes: [0.0378, 0.0207] },
};
export function SchemaCouple({ r, choisi = null, onIndice = null }) {
  const e = r.espece;
  const larg = { poule: [118, 128], vache: [138, 130], criquet: [138, 118] }[e];
  const sol = { poule: 134, vache: 150, criquet: 92 }[e];
  return (
    <svg className="rs-schema" viewBox={`0 0 300 ${sol + 34}`} role="img" aria-label={`Deux adultes : ${NOM[e]}`} data-couple={e}>
      <rect width="300" height={sol + 34} rx="14" fill="#e6f0f8" />
      <rect y={sol - 12} width="300" height="46" fill={e === 'criquet' ? '#b7cf8a' : '#e0c99a'} />
      {['a', 'b'].map((i, k) => {
        const nom = ADULTES[e][i];
        const [w, h, px, x0, y0] = VIGNETTES[nom];
        const l = larg[k];
        const cx = k ? 224 : 76;
        const cy = sol - (l * h) / w / 2;
        const note = r.sexes[`${e}-${i}`];
        return (
          <g key={i}>
            <Bete nom={nom} x={cx} y={cy} l={l} miroir={k === 1} />
            {R.COUPLES[e].indices
              .filter((d) => d.porteur === i)
              .map((d) => {
                const [mx, my] = POINTS[e][d.id];
                const u = (((mx - x0) * px) / w - 0.5) * l * (k ? -1 : 1);
                const v = ((-my - y0) * px * l) / w - (l * h) / w / 2;
                const vu = r.indices.includes(`${e}:${d.id}`);
                return (
                  <g key={d.id} data-point={d.id} transform={`translate(${cx + u} ${cy + v})`} {...(onIndice ? appui(d.nom, () => onIndice(d.id)) : {})}>
                    <circle r="15" fill="transparent" />
                    <circle r="6.5" fill={d.id === choisi ? '#ffcf3a' : vu ? '#1450c4' : '#fff'} stroke="#0a2257" strokeWidth="2" />
                  </g>
                );
              })}
            <text x={cx} y={sol + 24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0a2257">
              {`Animal ${k + 1}${note ? ` : ${note === 'male' ? 'mâle' : 'femelle'}` : ''}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const Sperme = ({ x, y, a = 0, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
    <ellipse rx="6" ry="3.4" fill="#eef3ff" stroke="#4a68b0" strokeWidth="1.2" />
    <path d="M-6 0 q-5 -5 -10 0 t-10 0 t-9 0" fill="none" stroke="#4a68b0" strokeWidth="1.5" />
  </g>
);
export function SchemaFecondation({ r, onGamete = null }) {
  const e = r.espece;
  const etape = r.etapes[e];
  const n = R.CELLULES(etape);
  const nage = Array.from({ length: 14 }, (_, i) => [28 + ((i * 37) % 62), 40 + ((i * 53) % 130), -20 + ((i * 29) % 40)]);
  const forme = e === 'criquet' ? [72, 27] : [58, 58];
  const places = { 1: [[0, 0]], 2: [[-0.4, 0], [0.4, 0]], 4: [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]], 8: [[-0.55, -0.2], [-0.2, -0.55], [0.22, -0.52], [0.56, -0.16], [0.5, 0.32], [0.12, 0.56], [-0.32, 0.5], [0, 0.02]] }[n];
  return (
    <svg className="rs-schema" viewBox="0 0 300 220" role="img" aria-label={n ? `${n === 1 ? 'Cellule-œuf' : `${n} cellules`}` : 'Ovule et spermatozoïdes séparés'} data-cellules={n}>
      <rect width="300" height="220" rx="14" fill="#5b1c26" />
      <g {...(onGamete ? appui('Cellules B', () => onGamete('spermatozoide')) : {})}>
        <rect x="12" y="24" width="100" height="170" fill="transparent" />
        {etape < 2 && nage.map(([x, y, a], i) => <Sperme key={i} x={x} y={y} a={a} k={0.8} />)}
      </g>
      <g transform="translate(200 108)" {...(onGamete ? appui('Cellule A', () => onGamete('ovule')) : {})}>
        <ellipse rx={forme[0] + 7} ry={forme[1] + 7} fill="#ffe3d2" opacity="0.35" stroke="#ffd9c8" strokeWidth="2" />
        <ellipse rx={forme[0]} ry={forme[1]} fill={{ poule: '#f0a321', vache: '#f1b591', criquet: '#efc65c' }[e]} />
        {!n && (e === 'poule' ? <circle cx="-20" cy="-22" r="11" fill="#fff3d8" /> : <circle cx={e === 'criquet' ? -28 : 10} r={e === 'criquet' ? 9 : 14} fill="#8a4796" />)}
        {places?.map(([x, y], i) =>
          e === 'criquet' ? (
            <circle key={i} cx={n === 1 ? -20 : -54 + (i * 108) / (n - 1)} cy={i % 2 ? 7 : -7} r="6" fill="#8a4796" />
          ) : (
            <g key={i} transform={e === 'poule' ? `translate(${-20 + x * 18} ${-22 + y * 18})` : `translate(${x * 50} ${y * 50})`}>
              <circle r={(e === 'poule' ? 16 : 52) / (n === 1 ? 1.1 : n === 2 ? 1.8 : n === 4 ? 2.1 : 2.7)} fill={e === 'poule' ? '#fff3d8' : '#f7cdb2'} stroke="#b9745a" strokeWidth="1.4" />
              <circle r={(e === 'poule' ? 5 : 14) / (n > 2 ? 1.8 : 1.2)} fill="#8a4796" />
            </g>
          ),
        )}
      </g>
      {etape >= 2 && [120, 150, 200, 235].map((a, i) => <Sperme key={a} x={200 + Math.cos((a * Math.PI) / 180) * (forme[0] + 16)} y={108 + Math.sin((a * Math.PI) / 180) * (forme[1] + 16)} a={a - 180} k={0.7 + (i % 2) * 0.1} />)}
      <text x="200" y="200" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">
        {n ? (n === 1 ? 'Cellule-œuf' : `${n} cellules`) : etape ? 'Ovule' : 'Cellule A'}
      </text>
      {etape < 2 && (
        <text x="62" y="212" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">
          {etape ? 'Spermatozoïdes' : 'Cellules B'}
        </text>
      )}
    </svg>
  );
}

const OEUF = 'M-66 0 C-66 -34 -30 -50 6 -50 C44 -50 66 -28 66 0 C66 28 44 50 6 50 C-30 50 -66 34 -66 0 Z';
function Oeuf2D({ x, n, r, id }) {
  const j = r.jours.poule;
  const vivant = n === 1 && R.couveuseBonne(r.temperature);
  const jj = n === 2 ? 0 : vivant ? j : Math.min(j, R.JOUR_ARRET);
  const uc = 55 - (j / 21) * 26;
  if (n === 1 && vivant && j >= R.COUVAISON) return <Bete nom="poussin" x={x} y={92} l={120} />;
  const mirage = r.vue === 'mirage';
  const k = jj < 2 ? 0 : jj < 8 ? 16 + jj * 4 : jj < 14 ? 48 + (jj - 8) * 4 : 88 + (jj - 14) * 3;
  const nom = jj < 8 ? 'embryon' : jj < 14 ? 'embryon-poulet' : 'poussin-replie';
  return (
    <g transform={`translate(${x} 96)`}>
      <clipPath id={`${id}-${n}`}>
        <path d={OEUF} />
      </clipPath>
      <path d={OEUF} fill={r.vue === 'dehors' ? '#e6c9a0' : mirage ? '#f0892a' : '#fbf3df'} stroke="#9c7a52" strokeWidth="3" />
      {r.vue !== 'dehors' && (
        <g clipPath={`url(#${id}-${n})`}>
          {jj < 20 && <circle cx="-8" cy={jj > 12 ? 20 : 2} r={jj > 14 ? 22 : 34} fill={mirage ? '#d5560d' : '#f3a51f'} opacity={mirage ? 0.55 : 1} />}
          {jj >= 3 && jj < 18 && Array.from({ length: 9 }, (_, i) => <path key={i} d="M0 0 q12 -6 22 2 t20 -2" transform={`translate(-8 -2) rotate(${i * 40}) scale(${Math.min(1, jj / 9)})`} fill="none" stroke="#9c1410" strokeWidth="2.4" />)}
          {mirage && jj >= 10 && <rect x="-70" y="-52" width={70 + uc} height="104" fill="#2c0704" opacity={Math.min(0.95, (jj - 9) / 7)} />}
          {k > 0 && (mirage ? jj < 11 && <ellipse cx="-8" cy="-2" rx={k * 0.24} ry={k * 0.2} fill="#2c0704" /> : <Bete nom={nom} x={-6} y={jj < 8 ? -6 : 0} l={k} />)}
          <path d={`M${uc + 4} -60 Q${uc - 6} 0 ${uc + 4} 60 H80 V-60 Z`} fill={mirage ? '#ffd98a' : '#e8f1f8'} stroke="#9c7a52" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}
export function SchemaDeveloppement({ r, id = 'dv' }) {
  const e = r.espece;
  const j = r.jours[e];
  if (e === 'poule')
    return (
      <svg className="rs-schema" viewBox="0 0 300 190" role="img" aria-label={`Œufs au jour ${j}`} data-jour={j}>
        <rect width="300" height="190" rx="14" fill={r.vue === 'mirage' ? '#1c2230' : '#e6f0f8'} />
        <Oeuf2D x={76} n={1} r={r} id={id} />
        <Oeuf2D x={224} n={2} r={r} id={id} />
        {[1, 2].map((n) => (
          <text key={n} x={n === 1 ? 76 : 224} y="174" textAnchor="middle" fontSize="13" fontWeight="700" fill={r.vue === 'mirage' ? '#fff' : '#0a2257'}>
            {n === 2 && r.designe === 2 ? 'Œuf 2 : non fécondé' : `Œuf ${n}`}
          </text>
        ))}
      </svg>
    );
  if (e === 'vache') {
    const l = R.longueurFoetus(j);
    const q = Math.max(0.16, Math.min(1, l / 95));
    const ne = j >= R.GESTATION;
    return (
      <svg className="rs-schema" viewBox="0 0 300 230" role="img" aria-label={`Vache au jour ${j}`} data-jour={j}>
        <rect width="300" height="230" rx="14" fill="#e6f0f8" />
        <rect y="196" width="300" height="34" fill="#e0c99a" />
        <Bete nom="vache" x={150} y={108} l={204} opacite={r.vue === 'dedans' && !ne ? 0.42 : 1} />
        {r.vue === 'dedans' && !ne && (
          <g transform={`translate(${112 + 14 * q} ${124 + 4 * q})`}>
            <ellipse rx={12 + 36 * q} ry={10 + 28 * q} fill="#f7c3c6" stroke="#c4525a" strokeWidth="3" />
            {j >= 25 && Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.524) * (10 + 35 * q)} cy={Math.sin(i * 0.524) * (8 + 27 * q)} r={1.6 + 3 * q} fill="#8e2230" />)}
            {j >= 15 && <Bete nom={j < 45 ? 'embryon' : 'foetus-veau'} x={0} y={0} l={14 + 60 * q} />}
          </g>
        )}
        {ne && <Bete nom="veau" x={196} y={164} l={88} miroir />}
      </svg>
    );
  }
  const c = R.etatCriquet(j, r.sol);
  const enSol = c.phase === 'oeuf' || c.phase === 'arrete';
  const ponte = c.phase === 'oeuf' && c.part < 0.12;
  const t = c.phase === 'adulte' ? 55 : R.TAILLES_CRIQUET[Math.max(0, c.larve - 1)];
  return (
    <svg className="rs-schema" viewBox="0 0 300 220" role="img" aria-label={`Criquet au jour ${j}`} data-jour={j}>
      <rect width="300" height="220" rx="14" fill="#e6f0f8" />
      <rect y="92" width="300" height="128" fill="#d9b98a" />
      <rect y="126" width="300" height="94" fill="#a98056" opacity="0.7" />
      <path d="M120 92 q-4 50 4 96 q14 12 26 0 q-10 -48 -8 -96 Z" fill="#6b4a30" />
      {!ponte && <path d="M121 92 q-3 28 0 48 h21 q-2 -24 0 -48 Z" fill="#f1e6cb" />}
      {Array.from({ length: 22 }, (_, i) => (
        <ellipse key={i} cx={126 + (i % 3) * 8 + Math.floor(i / 6)} cy={146 + Math.floor(i / 3) * 6} rx={2.4 + (enSol ? c.part : 1) * 0.9} ry="6" transform={`rotate(${-18 + (i % 3) * 16} ${126 + (i % 3) * 8} ${146 + Math.floor(i / 3) * 6})`} fill={enSol ? '#efbb45' : '#cdb79a'} stroke="#8a5a1c" strokeWidth="0.8" />
      ))}
      {ponte && <Bete nom="criquet-ponte" x={164} y={116} l={112} />}
      {!enSol && <Bete nom={c.phase === 'adulte' ? 'criquet-femelle' : c.larve <= 3 ? 'criquet-larve1' : 'criquet-larve5'} x={212} y={84 - t * 0.28} l={30 + t * 2.1} />}
      {!enSol && c.larve > 1 && Array.from({ length: c.larve - 1 }, (_, i) => <Bete key={i} nom="criquet-larve1" x={30 + i * 26} y={82} l={18 + i * 4} opacite={0.35} />)}
    </svg>
  );
}

const VIGNETTE_CARTE = {
  poule: { ponte: null, embryon: ['embryon-poulet', 52], eclosion: ['poussin', 56], jeune: ['poule', 52], adulte: ['coq', 66] },
  vache: { embryon: ['embryon', 42], foetus: ['foetus-veau', 58], naissance: ['veau', 58], tetee: ['veau', 72], adulte: ['taureau', 74] },
  criquet: { ponte: ['criquet-ponte', 42], larve: ['criquet-larve1', 44], mue: ['criquet-larve5', 62], imago: ['criquet', 74], adulte: ['criquet-femelle', 78] },
};
export function MiniCarte({ espece, id }) {
  const v = VIGNETTE_CARTE[espece][id];
  return (
    <svg viewBox="0 0 84 66" aria-hidden="true">
      {id === 'fecondation' ? (
        <>
          <circle cx="52" cy="33" r="21" fill={{ poule: '#f0a321', vache: '#f1b591', criquet: '#efc65c' }[espece]} stroke="#b9745a" strokeWidth="2" />
          <Sperme x={26} y={26} a={8} k={0.75} />
          <Sperme x={24} y={42} a={-10} k={0.75} />
        </>
      ) : v ? (
        <Bete nom={v[0]} x={42} y={33} l={v[1]} />
      ) : (
        <ellipse cx="42" cy="34" rx="25" ry="19" fill="#ecd3b0" stroke="#9c7a52" strokeWidth="2" />
      )}
    </svg>
  );
}
/** Trois cycles à la même échelle de temps. */
export function BandesTemps() {
  const X = (j) => 12 + (j / 1015) * 276;
  return (
    <svg className="rs-schema" viewBox="0 0 300 200" role="img" aria-label={R.ESPECES.map((e) => `${NOM[e]} : ${dureeTexte(R.dureeCycle(e))}`).join(' ; ')} data-bandes>
      <rect width="300" height="200" rx="14" fill="#f4f8fd" />
      {R.ESPECES.map((e, i) => {
        let j = 0;
        return (
          <g key={e} transform={`translate(0 ${20 + i * 44})`}>
            <text x="12" y="0" fontSize="12" fontWeight="700" fill="#0a2257">{`${NOM[e]} : ${dureeTexte(R.dureeCycle(e))}`}</text>
            {['mere', 'oeuf', 'jeune'].map((p) => {
              const d = R.PHASES[e][p];
              if (!d) return null;
              const x = X(j);
              j += d;
              return <rect key={p} x={x} y="6" width={Math.max(1.5, X(j) - x)} height="16" fill={COULEUR[p]} />;
            })}
          </g>
        );
      })}
      {['mere', 'oeuf', 'jeune'].map((p, i) => (
        <g key={p} transform={`translate(12 ${152 + i * 16})`}>
          <rect width="12" height="10" fill={COULEUR[p]} />
          <text x="18" y="9" fontSize="11" fill="#33415f">
            {NOM_PHASE[p]}
          </text>
        </g>
      ))}
    </svg>
  );
}
export function Frise2D({ r, actions = null }) {
  if (r.echelle) return <BandesTemps />;
  const e = r.espece;
  const n = r.ordre[e];
  return (
    <div className="rp-frise" data-ordre={n}>
      <ol>
        {R.CYCLES[e].map((c, i) => (
          <li key={c.id} className={i < n ? 'is-place' : i === n ? 'is-suivante' : ''}>
            <span className="rp-rang">{i + 1}</span>
            {i < n && (
              <>
                <MiniCarte espece={e} id={c.id} />
                <span>{c.nom}</span>
              </>
            )}
          </li>
        ))}
      </ol>
      {actions && n < 6 && (
        <div className="rp-cartes" role="group" aria-label="Étapes à ranger">
          {R.MELANGE[e]
            .filter((i) => i >= n)
            .map((i) => R.CYCLES[e][i])
            .map((c) => (
              <button key={c.id} type="button" data-carte2d={c.id} onClick={() => actions.carte(c.id)}>
                <MiniCarte espece={e} id={c.id} />
                <span>{c.nom}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

export default function Vue2D({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${AVEC[r.espece]}`}>
      {r.poste === 'couples' && <SchemaCouple r={r} choisi={extra.choisi ?? null} onIndice={actions.indice} />}
      {r.poste === 'fecondation' && <SchemaFecondation r={r} onGamete={actions.gamete} />}
      {r.poste === 'developpement' && (
        <>
          <SchemaDeveloppement r={r} />
          {res.visibles.length > 0 && (
            <div className="rp-structures" role="group" aria-label="Structures visibles">
              {res.visibles.map((id) => (
                <button key={id} type="button" data-structure={id} className={`pg-bouton${r.structures.includes(`${r.espece}:${id}`) ? ' is-juste' : ''}`} onClick={() => actions.structure(id)}>
                  {R.STRUCTURES[r.espece].find((s) => s.id === id).nom}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      {r.poste === 'frise' && <Frise2D r={r} actions={actions} />}
    </div>
  );
}
