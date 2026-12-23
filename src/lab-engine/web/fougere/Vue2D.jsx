'use client';
// Vue 2D de l'atelier « cycle de la fougère » : schémas annotés, mêmes gestes et mêmes valeurs qu'en 3D.
import { useStore } from 'zustand';
import * as F from '@/lab-engine/models/fougere/modele';
import { NOM_POSTE, longueur, pl } from './affichage';

const appui = (nom, f) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
const T = (p) => <text fontSize="12" fontWeight="700" fill="#0a2257" textAnchor="middle" {...p} />;

/** Fronde vers le haut, pied en (0, 0), hauteur ≈ 100. `sores` : vue de dessous. */
const Fronde = ({ sores = false, n = 11, ...props }) => (
  <g {...props}>
    <path d={`M0 0 V-${n * 8.4 + 8}`} stroke="#7a6a2a" strokeWidth="2.4" />
    {Array.from({ length: n }, (_, i) => {
      const y = -14 - i * 7.8;
      const l = 30 * Math.sin(Math.PI * Math.min(0.96, 0.2 + (i / n) * 0.8)) ** 0.8 + 3;
      return [1, -1].map((s) => (
        <g key={`${i}${s}`}>
          <path d={`M0 ${y} Q${s * l * 0.5} ${y - 8} ${s * l} ${y - 5} Q${s * l * 0.5} ${y + 2} 0 ${y + 2} Z`} fill={sores ? '#9cc665' : '#5f9f2c'} stroke="#3f6420" strokeWidth="0.7" />
          {sores && [0.25, 0.45, 0.65, 0.82].map((t) => <circle key={t} cx={s * l * t} cy={y - 2.2 - t * 2.4} r="1.5" fill="#8a4218" />)}
        </g>
      ));
    })}
  </g>
);
const Crosse = (p) => (
  <g {...p}>
    <path d="M0 0 V-34 C0 -52 24 -52 24 -36 C24 -24 9 -24 9 -35 C9 -42 18 -42 18 -36" fill="none" stroke="#7ba544" strokeWidth="5" strokeLinecap="round" />
  </g>
);
export function SchemaPlante({ f, actions = null }) {
  const a = (id, nom) => ({ ...appui(nom, actions && (() => actions.legende(id))), 'data-organe': id });
  const vu = (id) => (f.vus.includes(id) ? '#1f7a3d' : '#0a2257');
  return (
    <svg className="rs-schema" viewBox="0 0 320 230" role="img" aria-label="Fougère, mousse et fronde retournée" data-retournee={f.retournee ? 'oui' : 'non'}>
      <rect width="320" height="230" rx="14" fill="#e3f1d8" />
      <path d="M0 158 H320 V216 Q320 230 306 230 H14 Q0 230 0 216 Z" fill="#6b4a30" />
      <g {...a('racine', 'Racines')}>
        {[66, 78, 90, 104, 118, 130].map((x, i) => (
          <path key={x} d={`M${x} 178 q${i % 2 ? 5 : -5} 14 ${i % 2 ? -2 : 3} 32`} fill="none" stroke="#e0bd86" strokeWidth="2.4" />
        ))}
        <T x="100" y="224" fontSize="10" fill="#fff">Racines</T>
      </g>
      <g {...a('rhizome', 'Rhizome')}>
        <path d="M52 174 Q96 162 146 172" stroke="#c08a4e" strokeWidth="12" strokeLinecap="round" fill="none" />
        <T x="176" y="180" fontSize="10" fill="#fff">Rhizome</T>
      </g>
      <g {...a('fronde', 'Fronde')}>
        <Fronde transform="translate(86 166) rotate(-42) scale(1.1)" />
        <Fronde transform="translate(96 164) rotate(-8) scale(1.25)" />
        <Fronde transform="translate(106 166) rotate(34) scale(1.1)" />
        <T x="60" y="24" fill={vu('fronde')}>Fronde</T>
      </g>
      <g {...a('crosse', 'Crosse')}>
        <Crosse transform="translate(172 166)" />
        <T x="184" y="108" fill={vu('crosse')} fontSize="11">Crosse</T>
      </g>
      <g {...appui('Retourner la fronde', actions && actions.retourner)} data-organe="retourner">
        <rect x="206" y="6" width="108" height="104" rx="10" fill="#fff" stroke="#b9c7e0" />
        <Fronde sores={f.retournee} transform="translate(246 90) scale(0.86)" n={10} />
        <T x="260" y="104" fontSize="10.5">{f.retournee ? 'Vue de dessous' : 'Vue de dessus'}</T>
      </g>
      {f.retournee && (
        <g {...a('sore', 'Sores')}>
          <path d="M262 50 L290 32" stroke="#8a4218" strokeWidth="1.4" />
          <circle cx="296" cy="30" r="11" fill="#fff" stroke="#8a4218" />
          <circle cx="296" cy="30" r="6" fill="#8a4218" />
          <T x="294" y="54" fontSize="10" fill={vu('sore')}>Sores</T>
        </g>
      )}
      <g>
        <path d="M214 160 q12 -16 44 -14 q34 -2 44 14 Z" fill="#8d8a84" />
        <g {...a('mousse', 'Mousse')}>
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M${220 + i * 6.4} ${156 - 9 * Math.sin((i / 12) * 3.14)} l-3 -8 l3 3 l3 -5 l0 5 l3 -2 z`} fill="#7fae2c" stroke="#4f7a1c" strokeWidth="0.6" />
          ))}
          <T x="256" y="178" fontSize="10" fill="#fff">Mousse</T>
        </g>
        <g {...a('capsule', 'Capsule de mousse')}>
          {[238, 254, 272].map((x) => (
            <g key={x}>
              <path d={`M${x} 142 V126`} stroke="#b0522c" strokeWidth="1.4" />
              <ellipse cx={x + 2} cy="123" rx="4.4" ry="3" fill="#b06a2c" transform={`rotate(-30 ${x + 2} 123)`} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

export function SchemaSore({ f }) {
  const n = F.sporangesOuverts(f.airMin);
  return (
    <svg className="rs-schema" viewBox="0 0 320 210" role="img" aria-label={`Sore : ${n} sporanges ouverts sur 40`} data-ouverts={n}>
      <rect width="320" height="210" rx="14" fill="#fbf3e2" />
      <rect y="176" width="320" height="16" fill="#8dbb42" />
      {Array.from({ length: F.SPORANGES }, (_, i) => {
        const [x, y] = [26 + (i % 10) * 29.8, 30 + Math.floor(i / 10) * 36];
        const o = i < n;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M0 9 V17" stroke="#a8a050" strokeWidth="2.4" />
            {o ? (
              <>
                <path d="M-9 0 A9 9 0 0 0 9 0 Z" fill="#e6bd80" stroke="#8a4a1c" />
                <path d="M-9 0 A9 9 0 0 1 -1 -15" fill="none" stroke="#b5561f" strokeWidth="3.4" strokeDasharray="2.4 1" />
                {[[6, -10], [11, -6], [2, -13], [12, -13]].map(([a, b]) => (
                  <circle key={a} cx={a} cy={b} r="1.3" fill="#5a2f12" />
                ))}
              </>
            ) : (
              <>
                <circle r="9" fill="#d99a4e" stroke="#8a4a1c" />
                {[[-3, 1], [2, 3], [2, -2], [-2, -3], [5, 1]].map(([a, b]) => (
                  <circle key={`${a}${b}`} cx={a} cy={b} r="1.5" fill="#6a3a14" />
                ))}
                <path d="M-4 9 A9.6 9.6 0 1 1 7 -6" fill="none" stroke="#b5561f" strokeWidth="3.4" strokeDasharray="2.4 1" />
              </>
            )}
          </g>
        );
      })}
      <T x="160" y="206" fontSize="11">{`Air à ${f.air} % · ${n} / 40 ouverts · ${(n * F.SPORES_PAR_SPORANGE).toLocaleString('fr-FR')} spores`}</T>
    </svg>
  );
}

const Coeur = ({ fill = '#7fb93a', ...p }) => <path d="M0 -16 C-8 -46 -52 -38 -46 0 C-42 28 -18 40 0 42 C18 40 42 28 46 0 C52 -38 8 -46 0 -16 Z" fill={fill} stroke="#3f6420" strokeWidth="1.6" {...p} />;
export function SchemaSemis({ f, actions = null }) {
  const st = F.stade(f);
  const a = F.age(f.jour, f.sol);
  const L = F.largeurProthalle(a);
  const h = F.hauteurFougere(f);
  const lame = !['spore', 'filament'].includes(st.id);
  // Millimètres par unité : l'échelle suit la taille de l'être vivant.
  const [k, regle] = h > 0 ? (h > 20 ? [2.4, 20] : [6, 10]) : lame ? [15, 5] : st.id === 'spore' ? [560, 0.1] : [180, 0.5];
  const cellules = Math.max(1, Math.min(7, 1 + Math.floor((a - F.GERMINATION) / 2.6)));
  return (
    <svg className="rs-schema" viewBox="0 0 320 214" role="img" aria-label={`Semis au jour ${f.jour} : ${st.nom}`} data-stade={st.id}>
      <rect width="320" height="214" rx="14" fill="#e3f1d8" />
      <path d="M0 150 H320 V200 Q320 214 306 214 H14 Q0 214 0 200 Z" fill={f.sol < F.SOL.mort ? '#c9a878' : f.sol < F.SOL.lent ? '#8d6b4a' : '#5a3f2a'} />
      {st.id === 'spore' && <circle cx="160" cy="136" r={0.025 * k} fill="#a86428" stroke="#5a2f12" strokeWidth="2" />}
      {st.id === 'filament' && (
        <g transform={`translate(${160 - cellules * 9} 136)`}>
          <circle r="8" fill="#a86428" stroke="#5a2f12" />
          <path d="M-2 6 q-6 14 2 26" fill="none" stroke="#e6d7ae" strokeWidth="2" />
          {Array.from({ length: cellules }, (_, i) => (
            <rect key={i} x={6 + i * 16} y={-9 - i * 1.5} width="15" height="17" rx="5" fill="#a5d86a" stroke="#3f6420" />
          ))}
        </g>
      )}
      {lame && (
        <g transform={`translate(160 ${h > 0 ? 146 : 92}) scale(${(L * k) / 94} ${((L * k) / 94) * (h > 0 ? 0.35 : 1)})`} {...appui('Retourner le prothalle', actions && !h && actions.dessous)} data-organe="prothalle">
          <Coeur fill={st.id === 'fougere' ? '#a8764a' : f.dessous ? '#a5cf62' : '#7fb93a'} />
          {f.dessous && F.mature(f) && !h && (
            <>
              {[-5, 2, 7, -1].map((x, i) => (
                <rect key={x} x={x} y={-6 + i * 3.4} width="3.4" height="7" rx="1.6" fill="#f0e39a" stroke="#8a7a1c" strokeWidth="0.8" />
              ))}
              {[[-22, 14], [-14, 22], [16, 20], [24, 10], [-28, 2], [28, -2]].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="3" fill="#e59a3a" stroke="#8a4a1c" strokeWidth="0.8" />
              ))}
              {[-8, -4, 0, 4, 8].map((x) => (
                <path key={x} d={`M${x} 24 q${x / 2} 12 ${x * 0.8} 24`} fill="none" stroke="#a8804a" strokeWidth="1" />
              ))}
            </>
          )}
        </g>
      )}
      {h > 0 && (
        <g>
          <path d="M160 148 q-8 14 -4 30 M160 148 q8 12 6 28" fill="none" stroke="#e0bd86" strokeWidth="2" />
          {h < 10 ? (
            <g transform={`translate(160 148) scale(${Math.max(0.3, (h * k) / 40)})`}>
              <path d="M0 0 Q2 -16 0 -26" fill="none" stroke="#7ba544" strokeWidth="3" />
              <path d="M0 -26 C-22 -28 -20 -46 -4 -40 C0 -48 22 -46 18 -32 Q12 -24 0 -26 Z" fill="#7fb93a" stroke="#3f6420" />
            </g>
          ) : (
            [-28, 0, 30].map((r, i) => <Fronde key={r} n={6 + i} transform={`translate(160 148) rotate(${r}) scale(${(h * k * (i === 1 ? 1 : 0.75)) / 66})`} />)
          )}
        </g>
      )}
      <g transform={`translate(${160 - (regle * k) / 2} 44)`}>
        <rect width={regle * k} height="6" fill="#fff" stroke="#0a2257" />
        <T x={(regle * k) / 2} y="18" fontSize="10">
          {longueur(regle)}
        </T>
      </g>
      <T x="160" y="20">{`Jour ${f.jour} · ${st.nom}`}</T>
      <T x="160" y="36" fontSize="10.5">{h > 0 ? `Hauteur : ${longueur(h)}` : `Largeur : ${longueur(L)}`}</T>
    </svg>
  );
}

const Gamete = (p) => (
  <g {...p}>
    <path d="M-7 0 q2 -6 4 0 t4 0 t4 0" fill="none" stroke="#d07a18" strokeWidth="2.4" strokeLinecap="round" />
  </g>
);
export function SchemaFecondation({ f, actions = null }) {
  const mur = F.mature(f);
  const ok = F.feconde(f);
  const g = mur ? f.gouttes : 0;
  const a = (id, nom) => ({ ...appui(nom, actions && (() => actions.legende(id))), 'data-organe': id });
  const places = !g ? [[74, 112], [84, 104], [92, 114], [80, 122], [90, 124]] : g === 1 ? [[64, 84], [84, 72], [104, 82], [118, 96], [50, 100]] : [[150, 74], [184, 66], [206, 58], [222, 66], [240, 60]];
  return (
    <svg className="rs-schema" viewBox="0 0 320 210" role="img" aria-label={`Face inférieure du prothalle : ${ok ? 'fécondation' : 'pas de fécondation'}`} data-feconde={ok ? 'oui' : 'non'}>
      <rect width="320" height="210" rx="14" fill="#f2f7e6" />
      {f.gouttes === 1 && <path d="M26 138 A58 80 0 0 1 142 138 Z" fill="#9fd4ff" opacity="0.7" />}
      {f.gouttes >= 2 && <path d="M8 138 C20 40 80 30 160 30 C250 30 300 44 312 138 Z" fill="#9fd4ff" opacity="0.7" />}
      {Array.from({ length: 33 }, (_, i) => (
        <rect key={i} x={6 + (i % 11) * 28} y={138 + Math.floor(i / 11) * 19} width="27" height="18" rx="5" fill="#a5d86a" stroke="#5a8f2a" />
      ))}
      <g {...a('antheridie', 'Organe mâle')}>
        <path d="M58 138 V104 Q58 92 84 92 Q110 92 110 104 V138 Z" fill="#fbe2b4" stroke="#b5761c" strokeWidth="3" strokeDasharray={g ? '40 6' : undefined} transform={mur ? undefined : 'translate(42 69) scale(0.5)'} />
        <T x="84" y="204" fontSize="11">Organe mâle</T>
      </g>
      <g {...a('archegone', 'Organe femelle')}>
        <path d={`M210 138 V${mur ? 82 : 116} H${g ? 202 : 214} M238 138 V${mur ? 82 : 116} H${g ? 246 : 234}`} fill="none" stroke="#8fae3c" strokeWidth="7" />
        <circle cx="224" cy="158" r="24" fill="#f5f7d2" stroke="#8fae3c" strokeWidth="4" />
        <T x="224" y="204" fontSize="11">Organe femelle</T>
      </g>
      <g {...a('femelle', 'Gamète femelle')}>
        <circle cx="224" cy="160" r="14" fill={ok ? '#ffb42e' : '#f7d98a'} stroke={ok ? '#a86400' : '#c08a4e'} strokeWidth={ok ? 4 : 2} />
        <circle cx="224" cy="160" r="4" fill="#8e3f8c" />
        {ok && <circle cx="228" cy="152" r="3" fill="#8e3f8c" />}
      </g>
      {mur && (
        <g {...a('male', 'Gamètes mâles')}>
          {places.map(([x, y], i) => (
            <Gamete key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`} />
          ))}
        </g>
      )}
      <T x="160" y="20">{`${pl(f.gouttes, 'goutte')} · ${!mur ? 'organes pas mûrs' : ok ? 'cellule-œuf formée' : 'pas de fécondation'}`}</T>
    </svg>
  );
}

const MINI = {
  sores: <Fronde sores n={6} transform="translate(0 26) scale(0.8)" />,
  spores: (
    <g>
      <path d="M-14 4 A14 14 0 0 0 14 4 Z" fill="#e6bd80" stroke="#8a4a1c" />
      <path d="M-14 4 A14 14 0 0 1 -2 -20" fill="none" stroke="#b5561f" strokeWidth="4" />
      {[[8, -12], [16, -8], [6, -20], [18, -18], [22, -2]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill="#5a2f12" />
      ))}
    </g>
  ),
  filament: (
    <g>
      <circle cx="-20" r="6" fill="#a86428" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-14 + i * 12} y={-7 - i} width="11" height="13" rx="4" fill="#a5d86a" stroke="#3f6420" />
      ))}
    </g>
  ),
  prothalle: <Coeur transform="scale(0.5)" />,
  fecondation: (
    <g>
      <circle r="23" fill="#9fd4ff" opacity="0.7" />
      <circle r="10" fill="#f7b85c" stroke="#a86400" />
      {[0, 120, 240].map((a) => (
        <Gamete key={a} transform={`rotate(${a}) translate(16 0) scale(0.8)`} />
      ))}
    </g>
  ),
  jeune: (
    <g>
      <Coeur transform="translate(0 18) scale(0.3 0.16)" />
      <Fronde n={4} transform="translate(0 18) rotate(-24) scale(0.7)" />
      <Fronde n={5} transform="translate(0 18) rotate(20) scale(0.8)" />
    </g>
  ),
};
export function SchemaCycle({ f, actions = null }) {
  const place = (i) => [160 + 92 * Math.sin((i / 6) * 2 * Math.PI), 96 - 62 * Math.cos((i / 6) * 2 * Math.PI)];
  return (
    <svg className="rs-schema" viewBox="0 0 320 262" role="img" aria-label={`Cycle de la fougère : ${f.ordre} étapes rangées sur 6`} data-ordre={f.ordre}>
      <rect width="320" height="262" rx="14" fill="#eef4fb" />
      <ellipse cx="160" cy="96" rx="92" ry="62" fill="none" stroke="#1f7a3d" strokeWidth="2.4" strokeDasharray="6 4" />
      {F.CYCLE.map((c, i) => {
        const [x, y] = place(i);
        const la = i < f.ordre;
        return (
          <g key={c.id} transform={`translate(${x} ${y})`}>
            <circle r="29" fill={la ? '#fff' : i === f.ordre ? '#ffe9a6' : '#dfe6f0'} stroke="#8fa3c4" />
            {la ? MINI[c.id] : <T y="5">{i + 1}</T>}
          </g>
        );
      })}
      {F.MELANGE.map((i, k) => {
        const c = F.CYCLE[i];
        if (i < f.ordre) return null;
        return (
          <g key={c.id} transform={`translate(${28 + k * 53} 218)`} {...appui(c.nom, actions && (() => actions.carte(c.id)))} data-carte={c.id}>
            <rect x="-25" y="-29" width="50" height="68" rx="8" fill="#fff" stroke="#b9c7e0" />
            <g transform="scale(0.78)">{MINI[c.id]}</g>
            <T y="34" fontSize="7.4">
              {c.court}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
export const Schemas = ({ f, actions = null }) => ({ plante: <SchemaPlante f={f} actions={actions} />, sore: <SchemaSore f={f} />, prothalle: <SchemaSemis f={f} actions={actions} />, fecondation: <SchemaFecondation f={f} actions={actions} />, cycle: <SchemaCycle f={f} actions={actions} /> })[f.poste];

export default function Vue2D({ store, actions }) {
  const f = useStore(store, (s) => s.montage);
  const liste = f.poste === 'plante' ? F.STRUCTURES : f.poste === 'fecondation' ? F.ORGANES : [];
  return (
    <div className="pg-vue rp-vue" aria-label={`Vue 2D : ${NOM_POSTE[f.poste].toLowerCase()}`}>
      <Schemas f={f} actions={actions} />
      {liste.length > 0 && (
        <div className="rp-structures" role="group" aria-label="Structures">
          {liste.map((o) => (
            <button key={o.id} type="button" data-structure={o.id} disabled={!F.visible(f, o.id)} className={`pg-bouton${f.vus.includes(o.id) ? ' is-juste' : ''}`} onClick={() => actions.legende(o.id)}>
              {o.nom}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
