'use client';
// Vue 2D de l'atelier « plante à fleurs » : schémas annotés, mêmes gestes et mêmes valeurs qu'en 3D.
import { useStore } from 'zustand';
import * as F from '@/lab-engine/models/fleur/modele';
import { NOM_PIECE, NOM_POSTE, pl } from './affichage';

const appui = (nom, f) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
const T = (p) => <text fontSize="12" fontWeight="700" fill="#0a2257" textAnchor="middle" {...p} />;

// ——— Pièces de la fleur, pied en (0, 0), vers le haut ———
const Petale = ({ blanc = false }) => (
  <g>
    <path d="M-2 0 C-3 -14 -4 -20 -13 -29 C-23 -40 -17 -57 -6 -56 C-2 -60 4 -59 7 -55 C18 -56 23 -40 13 -29 C4 -20 3 -14 2 0 Z" fill={blanc ? '#fff3df' : '#d92818'} stroke={blanc ? '#c98a5a' : '#8f140c'} strokeWidth="1.2" />
    {[-7, -2.5, 2.5, 7].map((x) => (
      <path key={x} d={`M0 -14 Q${x * 0.7} -30 ${x} -50`} fill="none" stroke={blanc ? '#d8432c' : '#a51a10'} strokeWidth="0.9" />
    ))}
  </g>
);
const Sepale = () => <path d="M0 0 C-8 -6 -9 -22 0 -32 C9 -22 8 -6 0 0 Z" fill="#6f9a38" stroke="#3f6420" strokeWidth="1.2" />;
const Etamine = () => (
  <g>
    <path d="M0 0 Q3 -20 0 -38" fill="none" stroke="#c22a18" strokeWidth="2" />
    <ellipse cx="0" cy="-41" rx="5.4" ry="3" fill="#7a4a22" stroke="#4a2a10" />
    <path d="M-4 -41 h8" stroke="#f3bd25" strokeWidth="1.2" />
  </g>
);
const Pistil = ({ ouvert = false }) => (
  <g>
    <path d="M-1.6 -26 Q3 -50 0 -72 H3 Q6 -50 1.6 -26 Z" fill="#e08a4a" stroke="#8a4a1c" strokeWidth="0.8" />
    <ellipse cx="1.4" cy="-74" rx="4" ry="3" fill="#f1d25a" stroke="#8a6a14" />
    <path d="M0 0 C-9 -4 -8 -24 0 -28 C8 -24 9 -4 0 0 Z" fill={ouvert ? '#e8f0b8' : '#7fa83e'} stroke="#46681e" strokeWidth="1.4" />
    {ouvert && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={i % 2 ? -2.4 : 2.4} cy={-4 - i * 2.1} r="1.7" fill="#fff" stroke="#b0479a" strokeWidth="0.8" />)}
  </g>
);
const PIECE = { sepale: Sepale, petale: Petale, etamine: Etamine, pistil: Pistil };

export function SchemaFleur({ f, actions = null }) {
  const reste = (p) => F.NOMBRE[p] - f.detachees[p];
  const eventail = (p, ouverture) => Array.from({ length: reste(p) }, (_, i) => (reste(p) === 1 ? 0 : -ouverture + (2 * ouverture * i) / (reste(p) - 1)));
  const e = f.eclat / 100;
  return (
    <svg className="rs-schema" viewBox="0 0 320 230" role="img" aria-label="Fleur de flamboyant et ses pièces" data-detachees={F.PIECES.map((p) => f.detachees[p]).join('-')}>
      <rect width="320" height="230" rx="14" fill="#eef4fb" />
      <path d="M96 226 Q92 190 92 160" fill="none" stroke="#6f9a38" strokeWidth="6" />
      <g transform="translate(92 158)">
        {eventail('sepale', 112).map((a, i) => (
          <g key={`s${i}`} transform={`translate(0 ${e * 26}) rotate(${a}) scale(1.15)`} {...appui('Sépale', actions && (() => actions.piece('sepale', 'sepale')))}>
            <Sepale />
          </g>
        ))}
        {eventail('petale', 78).map((a, i, l) => (
          <g key={`p${i}`} transform={`rotate(${a}) translate(0 ${-4 - e * 18}) scale(1.35)`} {...appui('Pétale', actions && (() => actions.piece('petale', 'petale')))}>
            <Petale blanc={i === Math.floor(l.length / 2) && l.length === 5} />
          </g>
        ))}
        {eventail('etamine', 46).map((a, i) => (
          <g key={`e${i}`} transform={`rotate(${a}) translate(0 ${-e * 46}) scale(1.3)`} {...appui('Étamine', actions && (() => actions.piece('etamine', 'anthere')))}>
            <Etamine />
          </g>
        ))}
        <g transform={`translate(0 ${-e * 56}) scale(${f.detachees.etamine >= 10 ? 1.8 : 1})`} {...appui('Pistil', actions && (() => (F.demontee(f) ? actions.ouvrir() : actions.organe('ovaire'))))}>
          <Pistil ouvert={f.ouvert} />
        </g>
      </g>
      <g transform="translate(196 12)">
        {F.PIECES.map((p, k) => {
          const P = PIECE[p];
          const n = p === 'pistil' ? 0 : f.detachees[p];
          return (
            <g key={p} transform={`translate(0 ${k * 53})`}>
              <rect width="116" height="49" rx="8" fill="#fff" stroke="#b9c7e0" />
              <T x="6" y="13" textAnchor="start" fontSize="11">{`${NOM_PIECE[p]} : ${p === 'pistil' ? 1 : n}${p === 'pistil' ? '' : ` / ${F.NOMBRE[p]}`}`}</T>
              {Array.from({ length: n }, (_, i) => (
                <g key={i} transform={`translate(${12 + (i * 98) / Math.max(4, F.NOMBRE[p] - 1)} 46) scale(${p === 'petale' ? 0.5 : p === 'sepale' ? 0.8 : 0.62})`}>
                  <P />
                </g>
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

const Fleur2D = ({ gombo = false }) =>
  gombo ? (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-20" rx="15" ry="20" transform={`rotate(${a})`} fill="#f2dc6c" stroke="#b89422" />
      ))}
      <circle r="10" fill="#5a1626" />
    </g>
  ) : (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a}) scale(0.72)`}>
          <Petale blanc={a === 0} />
        </g>
      ))}
    </g>
  );
export function SchemaPollen({ f, actions = null }) {
  const places = { A: [62, 74], B: [256, 74], C: [160, 150] };
  return (
    <svg className="rs-schema" viewBox="0 0 320 220" role="img" aria-label="Trois fleurs et le trajet du pollen" data-depots={f.depots.length}>
      <defs>
        <marker id="fl-fleche" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="#c08a00" />
        </marker>
      </defs>
      <rect width="320" height="220" rx="14" fill="#e3f1d8" />
      {F.FLEURS.map((x) => {
        const [cx, cy] = places[x];
        const n = f.depots.filter((d) => d.vers === x).length;
        return (
          <g key={x} transform={`translate(${cx} ${cy})`}>
            <Fleur2D gombo={x === 'C'} />
            <g {...appui(`Fleur ${x} : étamines`, actions && (() => actions.prendre(x)))} data-etamines={x}>
              <circle cx="-15" cy="8" r="13" fill="#fff" opacity="0.85" stroke={f.pinceau === x ? '#c08a00' : '#7a4a22'} strokeWidth={f.pinceau === x ? 4 : 1.5} />
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx={-15 + 6 * Math.cos(i * 1.257)} cy={8 + 6 * Math.sin(i * 1.257)} r="2.6" fill="#f3bd25" stroke="#7a4a22" />
              ))}
            </g>
            <g {...appui(`Fleur ${x} : stigmate`, actions && (() => actions.stigmate(x)))} data-stigmate={x}>
              <circle cx="15" cy="8" r="13" fill="#fff" opacity="0.85" stroke="#46681e" strokeWidth="1.5" />
              <circle cx="15" cy="8" r="5" fill="#f1d25a" stroke="#8a6a14" />
              {Array.from({ length: Math.min(n, 6) }, (_, i) => (
                <circle key={i} cx={15 + 6.5 * Math.cos(i)} cy={8 + 6.5 * Math.sin(i)} r="2" fill="#e09a00" />
              ))}
            </g>
            <T y={x === 'C' ? 62 : 58}>{`${x} · ${F.ESPECE[x]}`}</T>
          </g>
        );
      })}
      {f.depots.slice(-3).map((d, i) => {
        const [a, b] = [places[d.de], places[d.vers]];
        const c = d.de === d.vers ? `M${a[0] - 14} ${a[1] - 8} q14 -40 28 0` : `M${a[0] + (b[0] > a[0] ? 34 : -34)} ${a[1] - 4 - i * 9} Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 26 - i * 9} ${b[0] + (b[0] > a[0] ? 2 : 28)} ${b[1] - 6}`;
        return <path key={i} d={c} fill="none" stroke="#c08a00" strokeWidth="2.6" strokeDasharray={d.agent === 'souimanga' ? '6 4' : undefined} markerEnd="url(#fl-fleche)" />;
      })}
    </svg>
  );
}

const X = (mm) => (mm <= F.TUBE.style ? 34 + mm * 4.4 : 144 + ((mm - F.TUBE.style) / F.TUBE.ovaire) * 146);
const ovule2D = (i) => [X(F.TUBE.style + (F.TUBE.ovaire * (i + 1)) / F.OVULES), i % 2 ? 122 : 78];
export function SchemaTube({ f }) {
  const n = F.fecondes(f);
  const l = f.etranger ? 0 : Math.max(0, f.heures - F.TUBE.germination) * F.TUBE.vitesse;
  return (
    <svg className="rs-schema" viewBox="0 0 320 190" role="img" aria-label={`Pistil ouvert : ${n} ovules fécondés`} data-fecondes={n}>
      <rect width="320" height="190" rx="14" fill="#fbeee6" />
      <path d="M22 78 Q30 72 40 88 H138 C150 60 180 54 226 54 C290 54 308 76 308 100 C308 124 290 146 226 146 C180 146 150 140 138 112 H40 Q30 128 22 122 Z" fill="#a9c866" stroke="#46681e" strokeWidth="2" />
      <path d="M34 93 H142 C156 70 184 65 226 65 C280 65 297 82 297 100 C297 118 280 135 226 135 C184 135 156 130 142 107 H34 Z" fill="#f5f3d2" />
      {Array.from({ length: f.grains }, (_, i) => {
        const y = 80 + ((i * 17) % 41);
        const k = Math.min(i, F.OVULES - 1);
        const [ox, oy] = ovule2D(k);
        const fin = F.TUBE.style + (F.TUBE.ovaire * (k + 1)) / F.OVULES;
        const m = Math.min(l, fin);
        const cy = 95 + ((i * 7) % 11);
        const bout = m >= fin && i < F.OVULES ? [ox, oy + (k % 2 ? -5 : 5)] : [X(m), cy];
        return (
          <g key={i}>
            {m > 0 && <polyline points={`24,${y} 36,${cy} ${m < fin || i >= F.OVULES ? '' : `${Math.max(140, ox - 9)},${cy} `}${bout.join(',')}`} fill="none" stroke="#4a9fd0" strokeWidth="0.9" />}
            <circle cx={22 - ((i * 5) % 9)} cy={y} r="3" fill={f.etranger ? '#fff3bd' : '#f0b51e'} stroke="#8a6a14" strokeWidth="0.6" />
          </g>
        );
      })}
      {Array.from({ length: F.OVULES }, (_, i) => {
        const [x, y] = ovule2D(i);
        return <ellipse key={i} cx={x} cy={y} rx="3.2" ry="5.4" fill={i < n ? '#ffb42e' : '#fff'} stroke={i < n ? '#a86400' : '#b0479a'} strokeWidth="1.1" />;
      })}
      <T x="40" y="60" fontSize="11">Stigmate</T>
      <T x="92" y="78" fontSize="11">Style</T>
      <T x="226" y="46" fontSize="11">Ovaire et ovules</T>
      <T x="160" y="172">{`${f.heures} h · ${n} / ${F.OVULES} ovules fécondés`}</T>
    </svg>
  );
}

export function SchemaFruit({ f }) {
  const st = F.stadeFruit(f.semaine, f.graines);
  const L = F.longueurFruit(f.semaine, f.graines);
  const k = L > 24 ? 5.2 : L > 9 ? 10.4 : 24;
  const max = Math.floor(270 / k);
  const pas = k > 20 ? 1 : k > 8 ? 2 : 5;
  const fruit = f.graines > 0 && f.semaine >= 1;
  const mur = st.id === 'mure' || st.id === 'plantule';
  const ouvert = f.coupe || mur;
  const w = L * k;
  const h = Math.min(44, 8 + L * 0.8);
  return (
    <svg className="rs-schema" viewBox="0 0 320 200" role="img" aria-label={`${st.nom} contre une règle`} data-stade={st.id}>
      <rect width="320" height="200" rx="14" fill="#eef1f5" />
      <path d="M6 76 Q16 92 26 90" fill="none" stroke={mur ? '#6b4a2b' : '#6f9a38'} strokeWidth="4" />
      {!fruit && f.semaine < 2 && (
        <g transform="translate(26 90) rotate(90)" opacity={f.semaine < 1 ? 1 : 0.55}>
          {[-60, -30, 0, 30, 60].map((a, i) => (
            <g key={a} transform={`rotate(${a})`}>
              <Petale blanc={i === 2} />
            </g>
          ))}
          <Pistil />
        </g>
      )}
      {fruit && (
        <g transform="translate(26 90)">
          <path d={`M0 0 C4 ${-h * 0.62} ${w * 0.1} ${-h / 2} ${w * 0.2} ${-h / 2} H${w * 0.88} Q${w * 0.97} ${-h / 2} ${w} 0 Q${w * 0.97} ${h / 2} ${w * 0.88} ${h / 2} H${w * 0.2} C${w * 0.1} ${h / 2} 4 ${h * 0.62} 0 0 Z`} fill={ouvert ? (mur ? '#cfa876' : '#e8efbe') : f.semaine >= 20 ? '#5a3820' : '#79a53c'} stroke={mur ? '#4a2c18' : '#3f6420'} strokeWidth="2.4" />
          {ouvert &&
            Array.from({ length: F.OVULES }, (_, i) => {
              const ok = i < f.graines;
              return <ellipse key={i} cx={w * (0.93 - (0.85 * i) / (F.OVULES - 1))} cy="0" rx={ok ? Math.max(0.8, w * 0.0088) : 0.7} ry={ok ? h * 0.33 : h * 0.08 + 0.8} fill={ok ? (mur ? '#8b7a5c' : '#a9c46a') : '#7a5a34'} />;
            })}
        </g>
      )}
      <g transform="translate(26 126)">
        <rect x="-10" width="290" height="26" rx="3" fill="#f0d9a4" stroke="#a9823c" />
        {Array.from({ length: max + 1 }, (_, i) => (
          <g key={i} transform={`translate(${i * k} 0)`}>
            <path d={`M0 0 V${i % pas ? 5 : 9}`} stroke="#2a1c10" />
            {i % pas === 0 && (
              <T y="21" fontSize="9">
                {i}
              </T>
            )}
          </g>
        ))}
      </g>
      <T x="160" y="180">{`Semaine ${f.semaine} · ${st.nom}`}</T>
    </svg>
  );
}

export function SchemaLots({ f, choisi = 0, actions = null }) {
  return (
    <svg className="rs-schema" viewBox="0 0 320 196" role="img" aria-label="Deux lots de dix fleurs" data-recolte={f.recolte ? f.recolte.map((x) => x.fruits).join('-') : ''}>
      <rect width="320" height="196" rx="14" fill="#e3f1d8" />
      {f.lots.map((l, i) => (
        <g key={i} transform={`translate(0 ${i * 96})`} {...appui(`Lot ${i + 1}`, actions && (() => actions.choisirLot(i)))}>
          <rect x="6" y="6" width="308" height="88" rx="10" fill={choisi === i ? '#fff6d8' : '#fff'} stroke={choisi === i ? '#c08a00' : '#b9c7e0'} strokeWidth="1.6" />
          <T x="14" y="22" textAnchor="start">{`Lot ${i + 1}${f.recolte ? ` : ${pl(f.recolte[i].fruits, 'fruit')}` : ''}`}</T>
          <path d="M14 34 H306" stroke="#7a5a3a" strokeWidth="4" />
          {Array.from({ length: F.FLEURS_LOT }, (_, k) => (
            <g key={k} transform={`translate(${28 + k * 29.4} 60)`}>
              <path d="M0 -26 V-6" stroke="#6f9a38" strokeWidth="2" />
              {f.recolte ? (
                k < f.recolte[i].fruits ? <rect x="-4" y="-8" width="8" height="38" rx="4" fill="#79a53c" stroke="#3f6420" /> : <circle cy="-5" r="2.4" fill="#6b4a2b" />
              ) : (
                <>
                  <g transform="translate(0 4) scale(0.3)">
                    <Fleur2D />
                  </g>
                  {!l.castre && <circle cy="4" r="3.4" fill="#f3bd25" stroke="#7a4a22" />}
                  {l.sachet && <ellipse cy="5" rx="14" ry="18" fill="#fff" opacity="0.55" stroke="#7d8aa3" strokeDasharray="2 2" />}
                  {l.apport !== 'aucun' && <rect x="-5" y="24" width="10" height="7" fill={l.apport === 'meme' ? '#f5bf1d' : '#fff3c9'} stroke="#8a6a14" />}
                </>
              )}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
export const Schemas = ({ f, actions = null, lot = 0 }) => ({ fleur: <SchemaFleur f={f} actions={actions} />, pollen: <SchemaPollen f={f} actions={actions} />, tube: <SchemaTube f={f} />, fruit: <SchemaFruit f={f} />, essai: <SchemaLots f={f} choisi={lot} actions={actions} /> })[f.poste];

export default function Vue2D({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const extra = useStore(store, (s) => s.extra ?? {});
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${NOM_POSTE[f.poste].toLowerCase()}`}>
      <Schemas f={f} actions={actions} lot={extra.lot ?? 0} />
      {f.poste === 'fleur' && (
        <div className="rp-structures" role="group" aria-label="Organes">
          {F.ORGANES.map((o) => (
            <button key={o.id} type="button" data-structure={o.id} disabled={o.id === 'ovule' && !f.ouvert} className={`pg-bouton${f.vus.includes(o.id) ? ' is-juste' : ''}`} onClick={() => actions.organe(o.id)}>
              {o.nom}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
