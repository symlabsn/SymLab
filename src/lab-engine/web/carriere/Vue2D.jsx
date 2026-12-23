'use client';
// Vue 2D de l'atelier « carrière de calcaire » : carte vue de dessus et coupe, mêmes gestes et mêmes valeurs.
import { useStore } from 'zustand';
import * as S from '@/lab-engine/models/carriere/modele';
import { NOM_POSTE, fr } from './affichage';

const appui = (nom, f) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
const T = (p) => <text fontSize="11" fontWeight="700" fill="#0a2257" textAnchor="middle" {...p} />;
const COULEUR = { calcaire: '#eadbb6', argile: '#858d94', phosphate: '#c3c6b4', sable: '#e3b965', sel: '#ffffff' };
function Icone({ id, x, y }) {
  const t = `translate(${x} ${y})`;
  if (id === 'ciment' || id === 'engrais') {
    const c = id === 'ciment' ? '#b5392a' : '#2f8f4c';
    return (
      <g transform={t}>
        <rect x="-17" y="-24" width="34" height="46" rx="6" fill={id === 'ciment' ? '#c9b089' : '#f4f4ee'} stroke="#6b5a42" />
        <rect x="-17" y="-15" width="34" height="11" fill={c} />
        <T fontSize="7" fill="#fff" y="-7">
          {id === 'ciment' ? 'CIMENT' : 'ENGRAIS'}
        </T>
      </g>
    );
  }
  if (id === 'beton') return <path transform={t} d="M-11 22 V-14 H11 V22 Z M-6 -14 V-26 M6 -14 V-26" fill="#a9adaf" stroke="#5a5f64" strokeWidth="2" />;
  if (id === 'briques') return <path transform={t} d="M-20 20 h16 v-9 h-16 z M-20 11 h16 v-9 h-16 z M0 20 q-6 -14 5 -24 h8 q11 10 5 24 z" fill="#b5532f" stroke="#6b2d15" strokeWidth="1.4" />;
  return <path transform={t} d="M20 0 q-14 -14 -30 -2 l-10 -8 v20 l10 -8 q16 12 30 -2 z M-22 14 h44" fill="#c99a5f" stroke="#7a5228" strokeWidth="1.6" />;
}
export function SchemaUsages({ s, actions = null }) {
  return (
    <svg className="rs-schema" viewBox="0 0 320 214" role="img" aria-label={`${S.usagesJustes(s)} roches sur 5 associées`}>
      <rect width="320" height="214" rx="14" fill="#eef4fb" />
      {S.ROCHES.map((r, i) => {
        const j = S.OBJETS.findIndex((o) => o.id === r.objet);
        return s.usages[r.id] === r.objet ? <path key={r.id} d={`M${36 + i * 62} 66 C${36 + i * 62} 112 ${36 + j * 62} 92 ${36 + j * 62} 134`} stroke={['#d42a1c', '#8c4f33', '#2f8f4c', '#e09a12', '#1b5fc1'][i]} strokeWidth="4" fill="none" /> : null;
      })}
      {S.ROCHES.map((r, i) => (
        <g key={r.id} data-roche={r.id} {...appui(r.nom, actions && (() => actions.roche(r.id)))}>
          <path d={`M${16 + i * 62} 60 l4 -26 l14 -12 l16 6 l8 22 l-6 12 z`} fill={COULEUR[r.id]} stroke={s.roche === r.id ? '#e09a12' : '#7c6a50'} strokeWidth={s.roche === r.id ? 3.6 : 1.4} />
          <T x={36 + i * 62} y="80" fontSize="9.6">
            {r.nom.split(' ')[0]}
          </T>
        </g>
      ))}
      {S.OBJETS.map((o, i) => (
        <g key={o.id} data-objet={o.id} {...appui(o.nom, actions && (() => actions.objet(o.id)))}>
          <rect x={7 + i * 62} y="130" width="58" height="72" rx="8" fill="#fff" stroke="#c5d2e2" />
          <Icone id={o.id} x={36 + i * 62} y={160} />
          <T x={36 + i * 62} y="196" fontSize="7.6">
            {o.nom.replace('Sac de ', '').replace('Sac d’', '').replace('Poteau en ', '').replace('Poisson salé-séché', 'poisson séché').replace('Briques et canari', 'briques')}
          </T>
        </g>
      ))}
    </svg>
  );
}
const PX = (x) => 160 + x * 0.245; // mètres vers pixels, en largeur
export function SchemaCarte({ s, res, actions = null }) {
  const Y = (z) => 150 + z * 0.245;
  const c = S.CHAMPS;
  return (
    <svg className="rs-schema" viewBox="0 0 320 214" role="img" aria-label={`Carte : site ${S.site(s.site).lettre} choisi`} data-site={s.site}>
      <rect width="320" height="214" rx="14" fill="#d9d5a0" />
      <path d="M0 40 q80 -14 160 0 t160 0 v11 q-80 14 -160 0 t-160 0 z" fill="#7dbfdd" />
      <T x="60" y="34" fontSize="9" fill="#1b6ea8">
        marigot
      </T>
      <rect x={PX(c.x0)} y={Y(c.z0)} width={(c.x1 - c.x0) * 0.245} height={(c.z1 - c.z0) * 0.245} fill="#c79a55" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${PX(c.x0) + 4 + i * 5} ${Y(c.z0)} V${Y(c.z1)}`} stroke="#6d8f3a" strokeWidth="2" strokeDasharray="3 2" />
      ))}
      <T x={PX(125)} y={Y(c.z1) - 5} fontSize="9">
        champs de mil
      </T>
      {[[-40, -20], [-10, -30], [20, -12], [-25, 6], [6, 4], [30, 20], [-46, 28], [-8, 30]].map(([x, z], i) => (
        <path key={i} d={`M${PX(S.VILLAGE.x) + x * 0.5 - 6} ${Y(S.VILLAGE.z) + z * 0.6} h12 v8 h-12 z m-1 0 l7 -6 l7 6 z`} fill={i % 2 ? '#f2ead8' : '#c9a464'} stroke="#7a5a34" />
      ))}
      <T x={PX(S.VILLAGE.x)} y={Y(S.VILLAGE.z) + 40} fontSize="9">
        village
      </T>
      {S.SITES.map((q) => {
        const on = q.id === s.site;
        const d = on ? res.bilan.cote : S.COTE_MAX;
        return (
          <g key={q.id} data-site-carte={q.id} {...appui(q.nom, actions && (() => actions.site(q.id)))}>
            <rect x={PX(q.x - 200)} y={Y(-200)} width={98} height={98} fill="#ffffff22" stroke="#fff" strokeDasharray="5 4" strokeWidth="1.6" />
            {on && <rect x={PX(q.x - d / 2)} y={Y(-d / 2)} width={d * 0.245} height={d * 0.245} fill="#d42a1c44" stroke="#d42a1c" strokeWidth="2.4" />}
            <circle cx={PX(q.x)} cy={Y(0)} r="11" fill={on ? '#d42a1c' : '#1b5fc1'} />
            <T x={PX(q.x)} y={Y(0) + 4} fill="#fff">
              {q.lettre}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
/** Coupe : 1 m vaut 0,245 px en largeur et 3 px en hauteur. */
export function SchemaCoupe({ s, res, actions = null, choisi = null }) {
  const b = res.bilan;
  const q = S.site(s.site);
  const [sol, ky] = [74, 3.05];
  const y = (m) => sol + m * ky;
  const apres = s.poste === 'apres';
  const r = res.remise;
  const doux = apres && s.avenir !== 'abandon' && s.apres > 0;
  const demi = (b.cote * 0.245) / 2;
  const cx = PX(q.x);
  const prof = b.extrait > 0 ? s.profondeur : 0;
  const fond = doux ? prof * (1 - r.comble) : prof;
  const n = Math.ceil(prof / 10);
  const pas = Math.min(5, demi / (n + 1));
  const gradins = [];
  for (let k = 0; k < n; k++) gradins.push([cx - demi + k * pas, k * 10], [cx - demi + k * pas, Math.min(prof, (k + 1) * 10)]);
  const trou = [...gradins, ...gradins.map(([x, p]) => [2 * cx - x, p]).reverse()];
  const doucement = [[cx - demi, 0], [cx - demi * 0.45, fond], [cx + demi * 0.45, fond], [cx + demi, 0]];
  const forme = (l) => `M${l.map(([x, p]) => `${x} ${y(p)}`).join(' L')} Z`;
  const baisse = apres ? 0 : b.sousNappe;
  const nappe = y(q.nappe + baisse);
  const lame = apres && s.apres > 0 && b.hectares ? (r.eau * 1000) / (b.hectares * 1e4) : 0;
  const puits = 14 + (apres ? 0 : b.baissePuits);
  const couche = (id, nom) => ({ 'data-couche': id, stroke: choisi === id ? '#e09a12' : 'none', strokeWidth: 3, ...appui(nom, actions && (() => actions.legende(id))) });
  const arbres = apres ? Math.round((r.vegetation / 100) * 16) : 0;
  return (
    <svg className="rs-schema" viewBox="0 0 320 224" role="img" aria-label={`Coupe de la carrière, site ${q.lettre}`} data-hectares={fr(b.hectares)}>
      <rect width="320" height="224" rx="14" fill="#e6f1fb" />
      <rect x="0" y={sol} width="320" height="5" fill="#5e4122" {...couche('terre', 'Terre fertile')} />
      <rect x="0" y={sol + 5} width="320" height={q.sterile * ky} fill="#b17f50" {...couche('sterile', 'Couche stérile')} />
      <rect x="0" y={sol + 5 + q.sterile * ky} width="320" height={204 - sol - 5 - q.sterile * ky} fill="#efe3c6" {...couche('calcaire', 'Calcaire')} />
      {[96, 112, 128, 144, 160, 176, 192].map((h) => (
        <path key={h} d={`M0 ${h + 6} H320`} stroke="#c8b283" strokeWidth="0.8" pointerEvents="none" />
      ))}
      <rect x="0" y={nappe} width="320" height={Math.max(0, 204 - nappe)} fill="#3f9cd066" {...couche('nappe', 'Nappe d’eau')} />
      {prof > 0 && <path d={forme(trou)} fill="#e6f1fb" />}
      {doux && r.comble > 0 && <path d={`${forme(trou)} ${forme(doucement)}`} fillRule="evenodd" fill={s.mesures.includes('terre') ? '#6b4a2c' : '#b98a5c'} />}
      {lame > 0.05 && <rect x={cx - demi * 0.62} y={y(fond - lame)} width={demi * 1.24} height={lame * ky} fill="#3f9cd0" />}
      {Array.from({ length: arbres }, (_, i) => {
        const x = cx - demi * 0.86 + ((((i * 7 + 3) % 16) + 0.5) / 16) * demi * 1.72;
        const e = Math.min(1, (demi - Math.abs(x - cx)) / (demi * 0.55));
        const h = y(Math.max(0, fond * e - (lame > 0 && e > 0.9 ? lame : 0)));
        return lame > 0 && e > 0.7 ? null : <path key={i} d={`M${x} ${h} v-9 m-5 0 a5 5 0 1 1 10 0 z`} fill="#4f8a2c" stroke="#4f3a22" strokeWidth="0.8" />;
      })}
      {/* Village et puits */}
      {[14, 34, 54].map((x) => (
        <path key={x} d={`M${x} ${sol} v-12 h14 v12 z m-2 -12 l9 -8 l9 8 z`} fill="#e9d6b0" stroke="#7a5a34" />
      ))}
      <rect x="76" y={sol - 6} width="8" height={18.5 * ky + 6} fill="#2a1d13" stroke="#b9b1a2" strokeWidth="1.6" />
      {puits < 18.5 && <rect x="77" y={y(puits)} width="6" height={(18.5 - puits) * ky} fill="#49b3e6" />}
      <T x="88" y={sol - 12} textAnchor="start" fontSize="8.6" fill={b.baissePuits > 3 && !apres ? '#b3200f' : '#0a2257'}>
        {b.baissePuits > 0 && !apres ? `puits −${fr(b.baissePuits)} m` : 'puits'}
      </T>
      {!apres && s.mesures.includes('ecran') && prof > 0 && <path d={`M${cx - 58} ${sol} q8 -16 16 0 z M${cx - 50} ${sol - 8} v-10 m-5 0 a5 5 0 1 1 10 0 z`} fill="#6f9540" stroke="#4f3a22" strokeWidth="0.8" />}
      {!apres && prof > 0 && (
        <g>
          <path d={`M${cx - 10} ${y(prof) - 9} h12 v6 h-12 z m12 -4 h6 v10 h-6 z`} fill="#f0b323" stroke="#6b4c10" />
          <circle cx={cx - 6} cy={y(prof) - 2} r="2.4" />
          <circle cx={cx + 5} cy={y(prof) - 2} r="2.4" />
          {Array.from({ length: Math.round(b.poussiere / 5) }, (_, i) => (
            <circle key={i} cx={cx - 14 - ((i * 37) % Math.max(20, cx - 60))} cy={sol - 16 - ((i * 17) % 28)} r={3 + (i % 3)} fill="#d8bd86" opacity="0.6" />
          ))}
        </g>
      )}
      <T x="160" y="218">{apres ? `${s.apres} ans après : ${Math.round(r.vegetation)} % de plantes${r.eau > 0.5 ? `, ${fr(r.eau, 0)} 000 m³ d’eau` : ''}` : `${s.ans} an${s.ans > 1 ? 's' : ''} : ${fr(b.hectares)} ha creusés, ${prof} m de profondeur`}</T>
    </svg>
  );
}
export const Schemas = ({ s, res, actions = null, extra = {} }) =>
  ({
    usages: <SchemaUsages s={s} actions={actions} />,
    carte: <SchemaCarte s={s} res={res} actions={actions} />,
    carriere: <SchemaCoupe s={s} res={res} actions={actions} choisi={extra.choisi} />,
    apres: <SchemaCoupe s={s} res={res} actions={actions} choisi={extra.choisi} />,
  })[s.poste];
export default function Vue2D({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const extra = useStore(store, (x) => x.extra ?? {});
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${NOM_POSTE[s.poste].toLowerCase()}`}>
      <Schemas s={s} res={res} actions={actions} extra={extra} />
    </div>
  );
}
