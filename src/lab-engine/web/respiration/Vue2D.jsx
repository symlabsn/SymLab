'use client';
// Vue 2D de l'atelier respiration : schéma de l'animal avec son trajet, surface d'échange en coupe,
// courbes de l'enceinte. Mêmes gestes et mêmes valeurs que la scène 3D.
import { useStore } from 'zustand';
import * as R from '@/lab-engine/models/respiration/modele';
import { COULEUR_BBT, COULEUR_GAZ, NOM_MILIEU, fr, indicateurDe, minutesTexte, uniteDe } from './affichage';

const D = {
  enfant: { fond: '#eaf3fb', corps: ['M150 24 a34 36 0 1 0 1 0 M118 100 C80 104 74 130 70 190 M182 100 C220 104 226 130 230 190 M132 88 V100 C96 104 92 122 98 200 V244 H202 V200 C208 122 204 104 168 100 V88'], organes: [['#e9b3aa', 'M144 122 C118 118 104 150 108 192 C122 200 142 194 144 178 Z M156 122 C182 118 196 150 192 192 C178 200 158 194 156 178 Z'], ['#b22a2a', 'M150 160 c16 -6 22 14 4 30 c-14 -8 -18 -26 -4 -30'], ['#dc7f70', 'M156 204 c24 -4 30 14 16 28 c-16 4 -28 -6 -16 -28']], p: { nez: [150, 66], trachee: [150, 104], bronches: [140, 132], alveoles: [120, 170], sang: [153, 172], estomac: [168, 218] } },
  pigeon: { fond: '#e6f0f8', corps: ['M262 78 L240 70 C232 44 196 46 192 76 C186 100 150 102 106 126 C70 146 44 178 18 196 L62 200 C100 214 160 214 190 186 C216 162 214 118 226 92 L240 84 Z'], organes: [['#e9b3aa', 'M140 128 q34 -10 40 6 q-6 16 -40 10 Z'], ['#cfe3f5', 'M92 160 q34 -24 60 -4 q-16 34 -60 4 M172 158 q22 -10 24 8 q-14 16 -24 -8'], ['#b22a2a', 'M176 146 q16 -2 12 14 q-14 8 -12 -14'], ['#8a5a48', 'M116 182 q18 -10 26 4 q-10 16 -26 -4']], p: { narines: [246, 72], trachee: [206, 104], sacs: [114, 156], poumons: [156, 132], sang: [184, 152], gesier: [128, 186] } },
  grenouille: { fond: '#e8f3e2', corps: ['M268 128 C250 92 214 84 190 88 C140 78 78 96 58 146 C36 160 34 186 58 194 L120 194 L84 176 C120 184 170 184 196 172 L206 198 L238 198 L222 168 C250 164 270 150 268 128 Z'], organes: [['#e9b3aa', 'M128 118 q34 -12 48 8 q-14 22 -48 6 Z'], ['#b22a2a', 'M182 136 q14 -4 12 12 q-12 8 -12 -12'], ['#dc7f70', 'M116 150 q30 -4 42 10 q-20 14 -42 -10']], p: { narines: [262, 116], gorge: [232, 152], poumons: [148, 122], sang: [188, 142], estomac: [134, 156] } },
  tilapia: { fond: '#cfe8ee', corps: ['M284 128 C262 84 200 62 140 72 C96 80 70 108 52 122 L14 88 C24 116 24 142 14 172 L52 138 C78 164 110 184 160 184 C216 182 262 164 284 128 Z'], organes: [['#c22a20', 'M214 100 q14 26 0 56 M224 102 q14 26 0 52 M204 100 q14 26 0 58'], ['#e8eef4', 'M118 112 q40 -14 66 4 q-28 18 -66 -4'], ['#b22a2a', 'M206 162 q14 2 8 12 q-12 0 -8 -12 M60 128 H200']], p: { bouche: [280, 128], branchies: [220, 126], ouies: [196, 146], sang: [100, 128], vessie: [150, 114] } },
  criquet: { fond: '#eef4dc', corps: ['M262 116 C262 92 236 88 226 100 C190 88 150 96 40 128 C30 134 34 144 46 146 C120 158 190 160 226 150 C250 158 266 144 262 116 Z M244 92 L282 62', 'M186 148 L120 74 L96 190', 'M216 152 L228 190 M200 152 L196 192'], organes: [['#9fb2c8', 'M60 140 C120 132 180 130 240 122 M200 138 L212 108 M176 142 L186 106 M150 144 L156 112 M124 146 L128 116 M98 146 L100 122'], ['#c05a4c', 'M196 106 l16 24 l-10 6 l-16 -24 Z'], ['#a98a5a', 'M206 124 q20 -8 30 2 q-10 12 -30 -2']], p: { stigmates: [150, 146], trachees: [118, 137], organes: [198, 118], bouche: [256, 146], jabot: [222, 126] } },
  ver: { fond: '#7a5a3e', corps: ['M276 118 C236 80 200 150 150 128 C104 108 70 158 22 134 C14 150 22 164 30 164 C76 184 110 140 150 158 C204 180 240 112 270 140 C284 138 284 126 276 118 Z'], organes: [['#c1201b', 'M34 146 C76 160 108 118 150 136 C202 158 238 92 268 124 M34 156 C76 172 108 132 150 150 C202 170 238 106 268 134'], ['#8a6a4a', 'M30 151 C76 166 108 126 150 143 C202 164 238 99 268 129']], p: { peau: [118, 122], sang: [84, 150], organes: [186, 144], bouche: [276, 128] } },
};
/** Schéma de l'animal : organes visibles si la peau est transparente, étapes numérotées. */
export function SchemaAnimal({ r, onLieu = null, choisi = null, periode = 0 }) {
  const a = r.animal;
  const d = D[a];
  const i = R.INFO[a];
  const fait = r.trajets[a];
  const lieux = [...i.trajet.map((l, k) => ({ ...l, rang: k })), ...i.pieges.map((l) => ({ ...l, rang: -1 }))];
  const chemin = i.trajet.slice(0, fait).map((l) => d.p[l.id]);
  return (
    <svg className="rs-schema" viewBox="0 0 300 260" role="img" aria-label={`${i.nom}, trajet du dioxygène : ${i.trajet.slice(0, fait).map((l) => l.nom).join(', ') || 'à trouver'}`} data-animal={a}>
      <rect width="300" height="260" rx="14" fill={d.fond} />
      <g className={periode ? 'rs-souffle' : undefined} style={periode ? { animationDuration: `${periode}s` } : undefined}>
        {d.corps.map((c, k) => (
          <path key={k} d={c} fill={k ? 'none' : r.transparent ? '#ffffffb0' : { enfant: '#8a5a3d', pigeon: '#8d99a8', grenouille: '#6f8f3a', tilapia: '#8fa0a0', criquet: '#c2a65a', ver: '#b8766a' }[a]} stroke="#2b3d5f" strokeWidth={k ? 5 : 2.4} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {r.transparent && d.organes.map(([c, p], k) => <path key={k} d={p} fill={/[HM] ?\d+ \d+ (q|C|L)?.*M/.test(p) && ['criquet', 'ver', 'tilapia'].includes(a) && k !== 1 ? 'none' : c} stroke={c} strokeWidth={a === 'criquet' && !k ? 3.4 : a === 'tilapia' || a === 'ver' ? 5 : 1.5} opacity="0.92" strokeLinecap="round" />)}
      </g>
      {chemin.length > 1 && <polyline points={chemin.map((p) => p.join()).join(' ')} fill="none" stroke={COULEUR_GAZ.o2} strokeWidth="4" strokeDasharray="2 7" strokeLinecap="round" />}
      {lieux.map((l) => {
        const [x, y] = d.p[l.id];
        const trouve = l.rang >= 0 && l.rang < fait;
        return (
          <g key={l.id} data-point={l.id} {...(onLieu ? { role: 'button', tabIndex: 0, 'aria-label': l.nom, onClick: () => onLieu(l.id), onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && onLieu(l.id), style: { cursor: 'pointer' } } : {})}>
            <circle cx={x} cy={y} r="17" fill="transparent" />
            <circle cx={x} cy={y} r={trouve ? 10 : 7} fill={trouve ? COULEUR_GAZ.o2 : l.id === choisi ? '#ffcf3a' : '#fff'} stroke="#0a2257" strokeWidth="2" />
            {trouve && (
              <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                {l.rang + 1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Coupe simple de la surface : replis, paroi, billes qui traversent. */
export function SchemaSurface({ r, passage }) {
  const s = r.surface;
  const g = r.reglages[s];
  const i = R.INFO_SURFACE[s];
  const n = Math.max(1, Math.round(g.replis / 14));
  const e = 4 + g.epaisseur * 2.6;
  const normal = g.milieu === i.milieux[0];
  const dehors = { eau: '#bfe3ee', air: '#eaf4fd', humide: '#d9e9df', sec: '#e8dcc6' }[g.milieu];
  const dedans = i.sang ? '#d9473c' : '#c9786a';
  return (
    <svg className="rs-schema" viewBox="0 0 300 200" role="img" aria-label={`${i.nom}, ${NOM_MILIEU[g.milieu].toLowerCase()} : ${passage} % du dioxygène maximal`}>
      <rect width="300" height="200" rx="14" fill={dehors} />
      <rect y="150" width="300" height="50" fill={dedans} />
      {Array.from({ length: n }, (_, k) => {
        const x = 24 + (k + 0.5) * (252 / n);
        const colle = normal ? 0 : (k % 2 ? -1 : 1) * Math.min(12, 90 / n);
        return <path key={k} d={`M${x - 9} 152 L${x - 8 + colle} 50 a8 8 0 0 1 16 0 L${x + 9} 152 Z`} fill={dedans} stroke={i.sang ? '#f7c9bd' : '#cfd8e3'} strokeWidth={e / 2} />;
      })}
      {Array.from({ length: 12 }, (_, k) => (
        <circle key={k} cx={18 + ((k * 53) % 270)} cy={20 + ((k * 29) % 90)} r="5" fill={COULEUR_GAZ.o2} opacity={g.courant / 160 + 0.35} />
      ))}
      {Array.from({ length: Math.round(passage / 9) }, (_, k) => (
        <circle key={`d${k}`} cx={20 + ((k * 67) % 262)} cy={166 + ((k * 13) % 26)} r="5" fill={COULEUR_GAZ.o2} stroke="#fff" />
      ))}
    </svg>
  );
}

/** Courbes du dioxygène et du dioxyde de carbone, avec le témoin en pointillés. */
export function Courbes({ r }) {
  const c = r.contenu;
  const air = R.INFO_CONTENU[c].milieu === 'air';
  const fin = r.minutes[c];
  const pts = (cle, temoin) => Array.from({ length: Math.floor(fin / 5) + 1 }, (_, k) => [k * 5, R.lecture(c, k * 5, r.temperature, temoin)[cle]]);
  const [bas, haut] = air ? [19, 21] : [0, 10];
  const maxC = air ? 1.5 : 10;
  const X = (m) => 46 + (m / R.MINUTES_MAX) * 236;
  const Y = (v, a, b, y0) => y0 + 74 - ((v - a) / (b - a)) * 74;
  const ligne = (l, a, b, y0) => l.map(([m, v]) => `${X(m)},${Y(v, a, b, y0)}`).join(' ');
  return (
    <svg className="rs-schema rs-courbes" viewBox="0 0 300 214" role="img" aria-label={`Dioxygène et dioxyde de carbone pendant ${minutesTexte(fin)}`}>
      <rect width="300" height="214" rx="14" fill="#fff" />
      {[['o2', bas, haut, 18, '#0f6fd6', 'O₂'], ['co2', 0, maxC, 118, '#5a6270', 'CO₂']].map(([cle, a, b, y0, col, nom]) => (
        <g key={cle}>
          <rect x="46" y={y0} width="236" height="74" fill="#f3f7fc" stroke="#c7d3e8" />
          {[a, (a + b) / 2, b].map((v) => (
            <text key={v} x="42" y={Y(v, a, b, y0) + 4} fontSize="10" textAnchor="end" fill="#33415f">
              {fr(v)}
            </text>
          ))}
          <text x="52" y={y0 - 5} fontSize="11" fontWeight="800" fill={col}>
            {nom} ({uniteDe(c)}
            {!air && cle === 'co2' ? ' ajoutés' : ''})
          </text>
          <polyline points={ligne(pts(cle, true), a, b, y0)} fill="none" stroke="#8a97ab" strokeWidth="2" strokeDasharray="4 4" />
          <polyline points={ligne(pts(cle, false), a, b, y0)} fill="none" stroke={col} strokeWidth="3" strokeLinejoin="round" />
        </g>
      ))}
      {[0, 60, 120, 180].map((m) => (
        <text key={m} x={X(m)} y="207" fontSize="10" textAnchor="middle" fill="#33415f">
          {m / 60} h
        </text>
      ))}
    </svg>
  );
}
function Flacons({ r, res }) {
  const air = R.INFO_CONTENU[r.contenu].milieu === 'air';
  const teinte = (x) => (air ? `rgb(${230 - 0 * x}, ${240 - 4 * x}, ${246 - 14 * x})` : `rgb(${COULEUR_BBT(x).join()})`);
  return (
    <div className="rs-flacons">
      {[['Avec les animaux', res.enceinte], ['Témoin', res.temoin]].map(([t, v]) => (
        <figure key={t}>
          <svg viewBox="0 0 80 90" aria-hidden="true">
            <path d="M28 6 V30 L10 74 a8 8 0 0 0 8 10 H62 a8 8 0 0 0 8 -10 L52 30 V6 Z" fill="#fff" stroke="#55728c" strokeWidth="3" />
            <path d="M20 52 L12 74 a7 7 0 0 0 6 8 H62 a7 7 0 0 0 6 -8 L60 52 Z" fill={teinte(v.indicateur)} opacity={air ? 0.35 + v.indicateur * 0.65 : 0.95} />
          </svg>
          <figcaption>
            <strong>{t}</strong>
            <br />
            {indicateurDe(r.contenu, v.indicateur)}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Vue2D({ store, actions }) {
  const r = useStore(store, (s) => s.montage);
  const res = useStore(store, (s) => s.resultat);
  const extra = useStore(store, (s) => s.extra ?? {});
  if (r.poste === 'surfaces')
    return (
      <div className="pg-vue">
        <SchemaSurface r={r} passage={res.passage} />
      </div>
    );
  if (r.poste === 'enceinte')
    return (
      <div className="pg-vue rs-enceinte">
        <Courbes r={r} />
        <Flacons r={r} res={res} />
      </div>
    );
  return (
    <div className="pg-vue">
      <SchemaAnimal r={r} onLieu={actions.lieu} choisi={extra.lieu ?? null} periode={res.rythme ? 60 / res.rythme : 0} />
    </div>
  );
}
