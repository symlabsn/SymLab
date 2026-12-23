'use client';
// Vue 2D de l'atelier des sols : schémas annotés, mêmes gestes et mêmes valeurs qu'en 3D.
import { useStore } from 'zustand';
import * as S from '@/lab-engine/models/sols/modele';
import { ECHANTILLONS } from '@/lab-engine/models/sols/moteur';
import { DETAILS, NOM_ECHANTILLON, NOM_POSTE, duree, fr } from './affichage';

const appui = (nom, f) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
const T = (p) => <text fontSize="12" fontWeight="700" fill="#0a2257" textAnchor="middle" {...p} />;
/** Suite de nombres fixe entre 0 et 1. */
const hasard = (g) => () => ((g = (g * 16807) % 2147483647) - 1) / 2147483646;
const melange = (a, b, t) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`;
const teinte = (h, vue) => (vue === 'eau' ? melange('#e9dfc9', '#1c6fc4', Math.min(1, h.eau / 36)) : vue === 'humus' ? melange('#ece4d2', '#3a1f0a', Math.min(1, h.humus / 8) ** 0.8) : h.couleur);
const COUL = { sable: '#d9b778', limon: '#b08d63', argile: '#9c6b4e' };

const Plante = ({ id, x }) =>
  id === 'dior' ? (
    <g transform={`translate(${x} 48)`} stroke="#4f8a2c" strokeWidth="3" fill="none" strokeLinecap="round">
      <path d="M0 0 V-34 M0 -8 Q-12 -22 -20 -16 M0 -14 Q12 -28 20 -22 M0 -22 Q-8 -36 -15 -34 M0 -26 Q8 -40 14 -38" />
    </g>
  ) : id === 'hollalde' ? (
    <path transform={`translate(${x} 48)`} d="M-8 0 L-12 -16 M-4 0 L-5 -20 M0 0 V-18 M4 0 L6 -21 M8 0 L13 -15" stroke="#c8a94e" strokeWidth="2" />
  ) : (
    <g transform={`translate(${x} 46)`}>
      <ellipse rx="20" ry="9" fill="#5f9f2c" />
      <ellipse cy="-4" rx="13" ry="7" fill="#8dc04a" />
      <ellipse cy="-7" rx="6" ry="4" fill="#cfe08a" />
    </g>
  );
export function SchemaProfil({ s, actions = null, choisi = null }) {
  const t = S.SOLS[s.sol];
  const y = (cm) => 48 + cm * 1.18;
  const r = hasard(7);
  const LR = { dior: 118, hollalde: 26, niayes: 34 }[s.sol];
  return (
    <svg className="rs-schema" viewBox="0 0 320 236" role="img" aria-label={`Profil du ${t.nom}`} data-sol={s.sol}>
      <rect width="320" height="236" rx="14" fill="#e6f1fb" />
      {t.horizons.map((h) => (
        <g key={h.id} {...appui(h.nom, actions && (() => actions.legende(h.id)))} data-couche={h.id}>
          <rect x="44" y={y(h.de)} width="152" height={y(h.a) - y(h.de)} fill={teinte(h, s.vue)} stroke={choisi === h.id ? '#f2b705' : '#fff'} strokeWidth={choisi === h.id ? 4 : 1} />
          <path d={`M196 ${y((h.de + h.a) / 2)} H206`} stroke="#0a2257" />
          <T x="209" y={y((h.de + h.a) / 2) + 4} fontSize="9.6" textAnchor="start" fill={s.vus.includes(h.id) ? '#1f7a3d' : '#0a2257'}>
            {h.nom}
          </T>
          {s.vue !== 'naturel' && <T x="209" y={y((h.de + h.a) / 2) + 17} fontSize="9.6" textAnchor="start" fill="#33507f">{`${s.vue} : ${fr(h[s.vue])} %`}</T>}
        </g>
      ))}
      <g pointerEvents="none">
        {s.vue === 'naturel' && Array.from({ length: 120 }, (_, i) => <circle key={i} cx={46 + r() * 148} cy={y(r() * 148)} r={0.6 + r()} fill={r() < 0.5 ? '#0003' : '#fff5'} />)}
        {s.sol === 'niayes' && s.vue === 'naturel' && [104, 118, 132, 144].map((d) => <path key={d} d={`M46 ${y(d)} q9 -5 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0`} fill="none" stroke="#7fc0e8" strokeWidth="1.6" />)}
        {s.sol === 'hollalde' && [66, 104, 141, 178].map((x, i) => <path key={x} d={`M${x - 3} 48 L${x + 1} ${y(30 + (i % 2) * 18)} L${x + 3} 48 Z`} fill="#1d1712" />)}
        {[78, 122, 164].map((x) => (
          <g key={x}>
            {[-9, -4, 1, 6, 10].map((d) => (
              <path key={d} d={`M${x} 48 q${d * 0.4} ${LR * 0.5} ${d * 1.3} ${LR * (1.05 - Math.abs(d) / 30)}`} fill="none" stroke="#efe0c0" strokeWidth="1.2" />
            ))}
            <Plante id={s.sol} x={x} />
          </g>
        ))}
        {[0, 50, 100, 150].map((cm) => (
          <g key={cm}>
            <path d={`M36 ${y(cm)} H44`} stroke="#0a2257" strokeWidth="1.6" />
            <T x="33" y={y(cm) + 4} fontSize="9.5" textAnchor="end">
              {cm}
            </T>
          </g>
        ))}
        <T x="18" y="24" fontSize="9.5">cm</T>
      </g>
    </svg>
  );
}
export function SchemaBocaux({ s, res, actions = null }) {
  return (
    <svg className="rs-schema" viewBox="0 0 320 214" role="img" aria-label={`Bocaux, ${S.INSTANTS_BOCAL[s.instant].nom}`} data-instant={s.instant}>
      <rect width="320" height="214" rx="14" fill="#eef4fb" />
      {ECHANTILLONS.map((id, i) => {
        const b = res.bocaux[id];
        let y = 176;
        const x = 14 + i * 76;
        return (
          <g key={id} {...appui(NOM_ECHANTILLON[id], actions && (() => actions.echantillon(id)))} data-bocal={id}>
            <rect x={x} y="26" width="56" height="150" fill="#d8ecf8" />
            <rect x={x} y="26" width="56" height="150" fill="#a5794f" opacity={b.trouble * 0.9} />
            {['sable', 'limon', 'argile'].map((f) => {
              const h = b[f] * 1.6;
              y -= h;
              return <rect key={f} x={x} y={y} width="56" height={h} fill={COUL[f]} />;
            })}
            {Array.from({ length: Math.round(S.composition(s, id).humus * 1.5) }, (_, k) => (
              <path key={k} d={`M${x + 4 + ((k * 17) % 46)} ${27 + (k % 3)} h5`} stroke="#3a2412" strokeWidth="2" />
            ))}
            <rect x={x} y="16" width="56" height="160" rx="5" fill="none" stroke={s.echantillon === id ? '#e09a12' : '#6f86ab'} strokeWidth={s.echantillon === id ? 3.4 : 1.8} />
            <rect x={x + 4} y="8" width="48" height="9" rx="2" fill="#c8452f" />
            {[0, 10, 20, 30, 40].map((mm) => (
              <path key={mm} d={`M${x} ${176 - mm * 1.6} h7`} stroke="#10224a" />
            ))}
            <T x={x + 28} y="190" fontSize="10">
              {NOM_ECHANTILLON[id]}
            </T>
          </g>
        );
      })}
      {['sable', 'limon', 'argile'].map((f, i) => (
        <g key={f}>
          <rect x={62 + i * 70} y="198" width="11" height="11" fill={COUL[f]} stroke="#6b5336" strokeWidth="0.6" />
          <T x={77 + i * 70} y="207" fontSize="10" textAnchor="start">
            {f}
          </T>
        </g>
      ))}
    </svg>
  );
}
export function SchemaTexture({ s, res }) {
  const c = res.terre;
  const r = hasard(31);
  const q = S.retenue(c) / 250;
  const coul = `rgb(${[0, 1, 2].map((i) => Math.round((['sable', 'limon', 'argile'].reduce((t, f) => t + (parseInt(COUL[f].slice(1 + i * 2, 3 + i * 2), 16) * c[f]) / 100, 0) * (1 - c.humus * 0.07) + [43, 30, 19][i] * c.humus * 0.07) * 0.75)).join(',')})`;
  return (
    <svg className="rs-schema" viewBox="0 0 320 200" role="img" aria-label={`Terre ${res.texture}`} data-toucher={res.toucher}>
      <rect width="320" height="200" rx="14" fill="#f3f6fb" />
      <clipPath id="loupe-sol">
        <circle cx="92" cy="92" r="78" />
      </clipPath>
      <g clipPath="url(#loupe-sol)">
        <rect x="10" y="10" width="166" height="166" fill={melange('#fffaf0', '#9c6b4e', Math.min(1, c.argile / 45))} />
        <rect x="10" y="10" width="166" height="166" fill="#4aa3e0" opacity={q * 0.35} />
        {Array.from({ length: Math.round(c.sable * 0.62) }, (_, i) => {
          const n = (i * 29) % 72;
          const [x, y, k] = [16 + (n % 9) * 19 + r() * 8, 16 + Math.floor(n / 9) * 21 + r() * 7, 7 + r() * 4];
          return <ellipse key={`s${i}`} cx={x} cy={y} rx={k} ry={k * 0.86} fill="#e2bd7e" stroke="#2f8fdc" strokeWidth={0.6 + q * 1.6} />;
        })}
        {Array.from({ length: Math.round(c.limon * 2.2) }, (_, i) => (
          <circle key={`l${i}`} cx={12 + r() * 160} cy={12 + r() * 160} r="2.3" fill="#b08d63" stroke="#7a5d38" strokeWidth="0.4" />
        ))}
        {Array.from({ length: Math.round(c.argile * 3) }, (_, i) => (
          <path key={`a${i}`} d={`M${12 + r() * 160} ${12 + r() * 160} h4`} stroke="#7a4a34" strokeWidth="1.3" />
        ))}
        {Array.from({ length: Math.round(c.humus * 3) }, (_, i) => {
          const [x, y] = [14 + r() * 156, 14 + r() * 156];
          return <path key={`h${i}`} d={`M${x} ${y} l5 -3 l4 4 l-3 5 l-6 -1 Z`} fill="#2b1a0d" />;
        })}
      </g>
      <circle cx="92" cy="92" r="78" fill="none" stroke="#5c7299" strokeWidth="6" />
      <T x="92" y="190" fontSize="10.5">Terre très grossie</T>
      <g transform="translate(246 92)">
        <rect x="-60" y="34" width="120" height="8" rx="2" fill="#d9b27a" stroke="#a87c42" />
        {res.toucher === 'coule' && <path d="M-46 34 Q-30 14 -6 12 Q22 10 44 34 Z M-54 34 l5 -5 l5 5 Z M48 34 l4 -4 l4 4 Z" fill={coul} />}
        {res.toucher === 'boule' && <circle cy="11" r="23" fill={coul} />}
        {res.toucher === 'casse' && <path d="M-52 27 L-16 18 M-6 16 L20 22 M28 27 L46 40" stroke={coul} strokeWidth="13" strokeLinecap="round" transform="translate(0 -4)" />}
        {res.toucher === 'anneau' && <ellipse cy="10" rx="34" ry="19" fill="none" stroke={coul} strokeWidth="12" />}
        <T y="62" fontSize="11">
          {S.TOUCHERS[res.toucher].nom}
        </T>
        <T y="-46" fontSize="12">
          {res.texture}
        </T>
      </g>
    </svg>
  );
}
export function SchemaEau({ s, res, actions = null }) {
  return (
    <svg className="rs-schema" viewBox="0 -16 320 226" role="img" aria-label={s.verse ? `Colonnes après ${duree(S.minutes(s))}` : 'Colonnes de terre sèche'} data-temps={S.minutes(s)}>
      <rect y="-16" width="320" height="226" rx="14" fill="#eef4fb" />
      {ECHANTILLONS.map((id, i) => {
        const k = res.colonnes[id];
        const x = 20 + i * 76;
        const c = S.composition(s, id);
        const sec = id === 'melange' ? melange(melange('#cda56b', '#7d5f4c', c.argile / 100), '#2b1e13', c.humus / 11) : melange(S.SOLS[id].horizons[0].couleur, '#ffffff', 0.18);
        const haut = (s.verse ? k.surface / 250 : 0) * 34;
        const bas = (k.becher / 250) * 50;
        return (
          <g key={id} {...appui(NOM_ECHANTILLON[id], actions && (() => actions.echantillon(id)))} data-colonne={id}>
            <rect x={x} y={52 - haut} width="44" height={haut} fill="#7cc0ec" />
            <rect x={x} y="52" width="44" height="76" fill={sec} />
            <rect x={x} y="52" width="44" height={76 * k.front} fill="#1a120a" opacity="0.45" />
            <path d={`M${x} 12 V128 h44 V12`} fill="none" stroke="#6f86ab" strokeWidth="1.8" />
            <rect x={x} y="128" width="44" height="5" fill="#fff" stroke="#b9c7e0" />
            {k.front >= 1 && !k.finie && <circle cx={x + 22} cy="140" r="2.6" fill="#3f9be0" />}
            <rect x={x - 3} y={204 - bas} width="50" height={bas} fill="#7cc0ec" />
            <path d={`M${x - 3} 148 V204 h50 V148`} fill="none" stroke={s.echantillon === id ? '#e09a12' : '#6f86ab'} strokeWidth={s.echantillon === id ? 3.2 : 1.8} />
            {[50, 100, 150, 200, 250].map((v) => (
              <path key={v} d={`M${x - 3} ${204 - v / 5} h7`} stroke="#10224a" />
            ))}
            <T x={x + 22} y="180" fontSize="10.5">{`${Math.round(k.becher)} mL`}</T>
            <T x={x + 22} y="3" fontSize="10">
              {NOM_ECHANTILLON[id]}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
export const Schemas = ({ s, res, actions = null, choisi = null }) => ({ profil: <SchemaProfil s={s} actions={actions} choisi={choisi} />, bocal: <SchemaBocaux s={s} res={res} actions={actions} />, texture: <SchemaTexture s={s} res={res} />, eau: <SchemaEau s={s} res={res} actions={actions} /> })[s.poste];

export default function Vue2D({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const res = useStore(store, (x) => x.resultat);
  const choisi = useStore(store, (x) => x.extra?.choisi ?? null);
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${NOM_POSTE[s.poste].toLowerCase()}`}>
      <Schemas s={s} res={res} actions={actions} choisi={choisi} />
      {s.poste === 'profil' && (
        <div className="rp-structures" role="group" aria-label="Autres détails">
          {DETAILS[s.sol].map((o) => (
            <button key={o.id} type="button" data-structure={o.id} className={`pg-bouton${choisi === o.id ? ' is-juste' : ''}`} onClick={() => actions.legende(o.id)}>
              {o.nom}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
