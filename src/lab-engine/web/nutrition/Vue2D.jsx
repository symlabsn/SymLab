'use client';
// Vue 2D de l'atelier « besoins de l'organisme » : tubes et papier, menu et jauges, dessins des
// organes. Mêmes gestes et mêmes valeurs que la scène 3D.
import { useStore } from 'zustand';
import * as N from '@/lab-engine/models/nutrition/modele';
import { COULEUR_FAMILLE, COULEUR_NIVEAU, COURT_ECHANTILLON, COURT_REACTIF, NOM_NIVEAU, couleurEchantillon, teinteReaction, texteJauge } from './affichage';

/** Jauges de la journée : part du besoin, couleur et mot. */
export function Jauges({ bilan, detail = false }) {
  return (
    <ul className={`nu-jauges${detail ? ' nu-jauges--detail' : ''}`} aria-label="Apports de la journée comparés aux besoins indicatifs">
      {N.JAUGES.map((j) => {
        const b = bilan[j];
        const max = j === 'sucre' ? 'au plus' : 'besoin';
        return (
          <li key={j} data-jauge={j} data-niveau={b.niveau} title={`${N.INFO_JAUGE[j].nom} : ${texteJauge(j, b.apport)}, ${max} ${texteJauge(j, b.besoin)}`}>
            <span>{N.INFO_JAUGE[j].court}</span>
            <span className="nu-barre" aria-hidden="true">
              <i style={{ width: `${Math.min(100, (b.part / 150) * 100)}%`, background: COULEUR_NIVEAU[b.niveau] }} />
            </span>
            <b>{detail ? `${texteJauge(j, b.apport)} sur ${texteJauge(j, b.besoin)}` : `${b.part} %`}</b>
            <small style={{ color: { manque: '#8a4a08', juste: '#14682f', trop: '#9d2318' }[b.niveau] }}>
              {detail ? NOM_NIVEAU[b.niveau] : <span aria-hidden="true">{{ manque: '▼', juste: '✓', trop: '▲' }[b.niveau]}</span>}
              {!detail && <span className="sr-only">{NOM_NIVEAU[b.niveau]}</span>}
            </small>
          </li>
        );
      })}
    </ul>
  );
}

const melange = (n, r) => n.notes[n.echantillon]?.[r] !== undefined || n.reactif === r;
/** Portoir dessiné : quatre tubes et un papier pour l'échantillon choisi. */
export function Portoir({ n, onReactif = null }) {
  const e = n.echantillon;
  return (
    <svg className="nu-portoir" viewBox="0 0 500 210" role="img" aria-label={`Tests de : ${N.INFO_ECHANTILLON[e].nom}`}>
      <rect width="500" height="210" rx="12" fill="#f6efe2" />
      <rect x="12" y="150" width="376" height="16" rx="4" fill="#c79a5e" />
      {N.REACTIFS.map((r, i) => {
        const x = 58 + i * 95;
        const vu = melange(n, r);
        const c = vu ? teinteReaction(e, r) : couleurEchantillon(e);
        const plus = N.positif(e, r);
        const note = n.notes[e]?.[r];
        const depot = vu && plus && (r === 'fehling' || r === 'nitrate-argent');
        return (
          <g key={r} data-tube={r} {...(onReactif ? { role: 'button', tabIndex: 0, 'aria-label': `Verser : ${COURT_REACTIF[r]}`, onClick: () => onReactif(r), onKeyDown: (q) => (q.key === 'Enter' || q.key === ' ') && onReactif(r), style: { cursor: 'pointer' } } : {})}>
            {r === 'papier' ? (
              <>
                <rect x={x - 36} y="84" width="72" height="62" fill="#fffdf6" stroke="#b9a981" />
                {vu && <ellipse cx={x} cy="115" rx="20" ry="15" fill={plus ? '#e6d9a6' : '#fbf7ea'} stroke={plus ? '#b59d52' : '#e5dcc2'} strokeDasharray={plus ? '0' : '3 3'} />}
              </>
            ) : (
              <>
                <path d={`M${x - 13} 96 V148 a13 13 0 0 0 26 0 V96 Z`} fill={c} opacity="0.92" />
                {depot && <path d={`M${x - 12} 146 a12 14 0 0 0 24 0 Z`} fill={r === 'fehling' ? '#8f2a14' : '#ffffff'} stroke="#777" strokeWidth="0.5" />}
                <path d={`M${x - 13} 40 V148 a13 13 0 0 0 26 0 V40`} fill="none" stroke="#55728c" strokeWidth="2.4" />
              </>
            )}
            <text x={x} y="188" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0a2257">
              {COURT_REACTIF[r]}
            </text>
            {note !== undefined && (
              <>
                <circle cx={x} cy="22" r="13" fill={note === plus ? '#1f7a43' : '#b3261e'} />
                <text x={x} y="28" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">
                  {note ? '+' : '−'}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const DESSIN = {
  fer: (k) => Array.from({ length: 24 }, (_, i) => ((i * 7) % 24) / 24 >= k * 0.5 && <ellipse key={i} cx={34 + (i % 6) * 34 + (Math.floor(i / 6) % 2) * 12} cy={44 + Math.floor(i / 6) * 38} rx={14 * (1 - k * 0.2)} ry={11 * (1 - k * 0.2)} fill={k > 0.6 ? '#eaa398' : k > 0.3 ? '#de6f63' : '#c92f27'} stroke="#7b1512" transform={`rotate(${i * 40} ${34 + (i % 6) * 34} ${44 + Math.floor(i / 6) * 38})`} />),
  calcium: (k) => [30, 75, 120, 165, 205].flatMap((x, i) => [<path key={`v${x}`} d={`M${x} 10 C${x + 18} 70 ${x - 18} 130 ${x + 6} 200`} stroke="#ecdcb8" strokeWidth={15 - 11 * k} fill="none" />, <path key={`h${x}`} d={`M0 ${20 + i * 42} C70 ${40 + i * 42} 150 ${4 + i * 42} 220 ${24 + i * 42}`} stroke="#ecdcb8" strokeWidth={13 - 10 * k} strokeDasharray={k > 0.6 ? '52 16' : '0'} fill="none" />]),
  iode: (k) => [<rect key="t" x="93" y="0" width="34" height="210" fill="#efe6d6" stroke="#b7a68b" />, ...[-1, 1].map((s) => <ellipse key={s} cx={110 + s * (30 + 14 * k)} cy="118" rx={19 + 21 * k} ry={38 + 18 * k} fill="#a23c2b" stroke="#6d2015" />), <ellipse key="i" cx="110" cy="138" rx="26" ry={9 + 9 * k} fill="#a23c2b" />],
  vitA: (k) => [<rect key="c" width="220" height="110" fill="#e39a68" />, <rect key="s" y="105" width="220" height="105" fill="#8a7146" />, <path key="p" d="M80 210 C90 160 130 140 118 105 L128 105 C146 140 134 160 140 210 Z" fill="#d9bd88" />, <path key="a" d="M44 105 V60 M44 60 C20 60 18 34 44 32 C72 34 70 60 44 60" stroke="#3d2c1c" strokeWidth="9" fill="#4d5a2c" />, <rect key="n" width="220" height="210" fill="#04060d" opacity={0.96 * k ** 0.8} />],
  vitC: (k) => [...[22, 66, 110, 154, 198].map((x) => <rect key={x} x={x - 19} y="66" width="38" height="92" rx="13" fill="#fbf4e2" stroke="#c9bb95" />), <path key="g" d={`M0 0 H220 V${76 + 18 * k} ${[198, 154, 110, 66, 22].map((x) => `Q${x + 22} ${96 + 26 * k} ${x + 18} ${84 + 14 * k} Q${x} ${58 + 16 * k} ${x - 18} ${84 + 14 * k}`).join(' ')} L0 ${90 + 20 * k} Z`} fill={k > 0.6 ? '#a3202a' : k > 0.3 ? '#c4555a' : '#e08d86'} />, ...(k > 0.6 ? [44, 130, 175].map((x) => <circle key={`s${x}`} cx={x} cy="124" r="6" fill="#8f0d13" />) : [])],
  protides: (k) => [14, 40, 66, 92, 118, 144, 170, 196].map((y) => <rect key={y} x="-4" y={y - 11 + 7 * k} width="228" height={22 - 14 * k} rx="6" fill={k > 0.6 ? '#c98a7a' : '#c0382e'} stroke="#7d1d17" />),
  sucre: (k) => [<rect key="o" y="140" width="220" height="70" fill="#d9c29a" />, <path key="e" d="M50 120 C36 60 50 26 78 30 C96 34 100 46 110 46 C120 46 124 34 142 30 C170 26 184 60 170 120 L160 196 L140 196 L124 146 H96 L80 196 H60 Z" fill="#fffdf6" stroke="#b9b09a" />, <path key="d" d="M64 120 C54 76 62 52 80 52 C96 54 124 54 140 52 C158 52 166 76 156 120 L148 190 L142 190 L126 140 H94 L78 190 H72 Z" fill="#ecd08e" />, <path key="p" d="M82 112 C78 84 90 82 110 92 C130 82 142 84 138 112 L144 186 L138 186 L124 128 H96 L82 186 H76 Z" fill={k > 0.8 ? '#e8261a' : '#c63d36'} />, k > 0 && <ellipse key="c" cx="112" cy="44" rx={5 + 12 * k} ry={4 + 46 * k} fill="#2f1d10" />],
  graisses: (k) => [<rect key="p" y="30" width="220" height="150" fill="#c9574e" />, <rect key="l" y="52" width="220" height="106" fill="#8a1f1c" />, <path key="h" d={`M0 52 C70 52 70 ${52 + 42 * k} 112 ${52 + 42 * k} C154 ${52 + 42 * k} 154 52 220 52 Z`} fill="#edc75f" />, <path key="b" d={`M0 158 C70 158 70 ${158 - 38 * k} 112 ${158 - 38 * k} C154 ${158 - 38 * k} 154 158 220 158 Z`} fill="#edc75f" />, ...[20, 62, 110, 158, 200].map((x, i) => <circle key={x} cx={x} cy={105 + (i % 2 ? 8 : -6) * (1 - k * 0.7)} r="8" fill="#e2453a" />)],
};
/** Dessin de l'organe au stade choisi. */
export function Organe({ effet, stade }) {
  const i = N.INFO_EFFET[effet];
  return (
    <svg className="nu-organe" viewBox="0 0 220 210" role="img" aria-label={`${i.organe} : ${stade ? i.signes : i.normal}`} data-organe={effet} data-stade={stade}>
      <defs>
        <clipPath id="nu-rond">
          <circle cx="110" cy="105" r="101" />
        </clipPath>
      </defs>
      <g clipPath="url(#nu-rond)">
        <rect width="220" height="210" fill={{ sucre: '#cfe0f2', iode: '#f0d3c2', vitC: '#6b2226', fer: '#f6d9d2', calcium: '#8c2f26' }[effet] ?? '#f0d3c2'} />
        {DESSIN[effet](stade / N.STADES)}
      </g>
      <circle cx="110" cy="105" r="101" fill="none" stroke="#0a2257" strokeWidth="6" />
    </svg>
  );
}

export default function Vue2D({ store, actions }) {
  const n = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  if (n.poste === 'tests')
    return (
      <div className="pg-vue nu-vue">
        <div className="nu-puces" role="group" aria-label="Échantillons">
          {N.ECHANTILLONS.map((e) => (
            <button key={e} type="button" data-pot={e} aria-pressed={n.echantillon === e} className={`rg-puce${n.echantillon === e ? ' rg-puce--on' : ''}`} onClick={() => actions.echantillon(e)}>
              {COURT_ECHANTILLON[e]}
            </button>
          ))}
        </div>
        <Portoir n={n} onReactif={actions.verser} />
      </div>
    );
  if (n.poste === 'corps')
    return (
      <div className="pg-vue nu-vue">
        <Organe effet={n.effet} stade={n.stade} />
      </div>
    );
  const pl = n.journee[n.repas];
  return (
    <div className="pg-vue nu-vue">
      <div className="nu-menu">
        <strong>
          {N.NOM_REPAS[n.repas]} · {r.repas.energie.toLocaleString('fr-FR')} kJ
        </strong>
        <div className="nu-etal">
          {N.ALIMENTS.map((a) => (
            <button key={a} type="button" data-ajouter={a} style={{ borderColor: COULEUR_FAMILLE[N.INFO_ALIMENT[a].famille] }} className={pl[a] ? 'is-on' : ''} onClick={() => actions.portion(a, 1)}>
              {N.INFO_ALIMENT[a].nom}
              {pl[a] ? <b> × {pl[a]}</b> : null}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
