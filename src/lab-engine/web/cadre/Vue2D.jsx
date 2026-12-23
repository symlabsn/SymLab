'use client';
// Plan 2D du cadre de vie (SVT 5e, L1) : le lieu vu du ciel, calculé à partir du même terrain que la
// maquette, avec les tas d'ordures, l'eau, les arbres et les aménagements du moment.
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { CRITERES, NOMS_MOIS, NOM_LIEU, REGLES, annee, arbresVisibles, bilan, moisCalendrier, noteJuste } from '@/lab-engine/models/cadre/modele';
import { COULEUR_NIVEAU, CREUX_PLEIN } from './affichage';
import { ARBRES, BACS, BATIMENTS, BORNE, CANAL, CHAMP, CREUX, DEMI_ROUTE, L, P, PUITS, REPERES, ROUTE, SERVICES, TAS, couleurSol, hauteur } from './terrains';

const K = 40;
const X = (x) => (x + L / 2) * K;
const Z = (z) => (z + P / 2) * K;
const cache = new Map();
function fond(lieu) {
  if (cache.has(lieu)) return cache.get(lieu);
  const w = 288;
  const h = 192;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const im = g.createImageData(w, h);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = ((i + 0.5) / w - 0.5) * L;
      const z = ((j + 0.5) / h - 0.5) * P;
      const y = hauteur(lieu, x, z, 0);
      const s = couleurSol(lieu, x, z, y, 0);
      const o = 1 + Math.max(-0.3, Math.min(0.3, (y - hauteur(lieu, x + 0.06, z + 0.06, 0)) * 3.2));
      for (let q = 0; q < 3; q++) im.data[(j * w + i) * 4 + q] = s[q] * 255 * o;
      im.data[(j * w + i) * 4 + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  const u = c.toDataURL('image/webp', 0.86);
  cache.set(lieu, u);
  return u;
}
const BATI = { maison: [0.52, 0.4, '#d9804f'], immeuble: [0.66, 0.52, '#8d97a5'], mosquee: [0.86, 0.66, '#3f9a78'], ecole: [1.5, 0.7, '#efd9a4'], poste: [0.85, 0.5, '#f7f7f4'], etal: [0.28, 0.2, '#c94f36'] };
const PARCOURS = Object.fromEntries(Object.entries(ROUTE).map(([l, f]) => [l, Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'}${X(-6 + i / 4)} ${Z(f(-6 + i / 4))}`).join(' ')]));

export function Plan({ m, lieu = m.lieu, choisi = null, onChoisir = null }) {
  const [image, setImage] = useState(null);
  useEffect(() => setImage(fond(lieu)), [lieu]);
  const e = m.etats[lieu];
  const b = bilan(lieu, e);
  const a = (x) => e.actifs.includes(x);
  const v = arbresVisibles(lieu, e);
  const n0 = ARBRES[lieu].length - 18;
  const c = CREUX[lieu];
  const plein = CREUX_PLEIN(lieu, e, b);
  const bati = (l) =>
    l.map(([type, x, z, , ech], i) => {
      if (type === 'case') return <circle key={i} cx={X(x)} cy={Z(z)} r={11} fill="#b7924c" stroke="#5d4520" />;
      const [w, h, f] = BATI[type];
      return (
        <g key={i}>
          <rect x={X(x - (w * ech) / 2)} y={Z(z - (h * ech) / 2)} width={w * ech * K} height={h * ech * K} fill={f} stroke="#4a3a33" strokeWidth="0.8" />
          {type === 'poste' && <path d={`M${X(x) - 6} ${Z(z)} h12 M${X(x)} ${Z(z) - 6} v12`} stroke="#1f9a5a" strokeWidth="4" />}
          {type === 'ecole' && (
            <text x={X(x)} y={Z(z) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0a2257">
              École
            </text>
          )}
        </g>
      );
    });
  return (
    <figure className="pg-carte" data-plan={lieu}>
      <svg viewBox={`0 0 ${L * K} ${P * K}`} role="img" aria-label={`Plan : ${NOM_LIEU[lieu].nom}, ${NOMS_MOIS[moisCalendrier(e)]}. ${b.tas} tas d’ordures, ${b.arbres} arbres, ${b.inonde} % de la zone basse sous l’eau.`}>
        <rect width={L * K} height={P * K} fill="#cdb78c" />
        {image && <image href={image} width={L * K} height={P * K} preserveAspectRatio="none" />}
        {lieu === 'village' && Array.from({ length: 10 }, (_, i) => <line key={i} x1={X(CHAMP.x - CHAMP.l / 2)} x2={X(CHAMP.x + CHAMP.l / 2)} y1={Z(CHAMP.z - CHAMP.p / 2 + 0.1 + i * 0.19)} y2={Z(CHAMP.z - CHAMP.p / 2 + 0.1 + i * 0.19)} stroke="#86903f" strokeWidth="3" strokeDasharray="2 5" />)}
        <ellipse cx={X(c.x)} cy={Z(c.z)} rx={c.rx * K} ry={c.rz * K} fill="none" stroke="#7a6137" strokeDasharray="5 5" />
        {plein > 0.02 && <ellipse data-eau={Math.round(plein * 100)} cx={X(c.x)} cy={Z(c.z)} rx={c.rx * K * Math.sqrt(plein)} ry={c.rz * K * Math.sqrt(plein)} fill={lieu === 'foret' ? '#5f93a0' : '#7f9a8c'} opacity="0.85" />}
        {a('route') && (
          <>
            <path d={PARCOURS[lieu]} fill="none" stroke="#4a4c51" strokeWidth={DEMI_ROUTE * 2 * K} />
            <path d={PARCOURS[lieu]} fill="none" stroke="#f3f1e8" strokeWidth="1.4" strokeDasharray="9 9" />
          </>
        )}
        {a('canal') && <line x1={X(CANAL[lieu].de)} x2={X(L / 2)} y1={Z(CANAL[lieu].z)} y2={Z(CANAL[lieu].z)} stroke="#3f87a6" strokeWidth="8" strokeDasharray="none" />}
        {bati(BATIMENTS[lieu])}
        {a('services') && bati(SERVICES[lieu])}
        {ARBRES[lieu].map((t, i) => {
          const adulte = i < n0 ? i >= n0 - v.debout : i - n0 < v.adultes;
          const jeune = i >= n0 && !adulte && i - n0 - v.adultes < v.jeunes.length;
          if (i < n0 && !adulte) return <circle key={i} cx={X(t.x)} cy={Z(t.z)} r="3" fill="#d9b27c" stroke="#5f4a38" />;
          return adulte || jeune ? <circle key={i} cx={X(t.x)} cy={Z(t.z)} r={adulte ? t.e * 9 : 4} fill={adulte ? '#5d8a3a' : '#9cc65a'} stroke="#2f4d22" strokeWidth="0.8" opacity="0.92" /> : null;
        })}
        {TAS[lieu].slice(0, b.tas).map(([x, z], i) => (
          <g key={i} data-tas="">
            <circle cx={X(x)} cy={Z(z)} r="8" fill="#4a3f36" stroke="#fff" strokeWidth="1" />
            <circle cx={X(x) - 2} cy={Z(z) - 2} r="2.4" fill="#4d86c4" />
            <circle cx={X(x) + 3} cy={Z(z) + 2} r="2.2" fill="#e6c54a" />
          </g>
        ))}
        {a('collecte') && BACS[lieu].map(([x, z]) => <rect key={x} x={X(x) - 6} y={Z(z) - 6} width="12" height="12" fill="#2f7d4a" stroke="#fff" />)}
        {PUITS[lieu] && <circle cx={X(PUITS[lieu][0])} cy={Z(PUITS[lieu][1])} r="6" fill="#23414f" stroke="#b8b0a0" strokeWidth="3" />}
        {a('eau') && <path d={`M${X(BORNE[lieu][0])} ${Z(BORNE[lieu][1]) - 10} q 9 12 0 16 q -9 -4 0 -16`} fill="#2f8fd0" stroke="#fff" />}
        {CRITERES.map((k, i) => {
          const [x, z] = REPERES[lieu][k];
          const n = m.grille[lieu][k];
          const juste = noteJuste(m, lieu, k);
          const geste = onChoisir ? { role: 'button', tabIndex: 0, 'aria-label': REGLES[k].nom, onClick: () => onChoisir(k), onKeyDown: (q) => (q.key === 'Enter' || q.key === ' ') && onChoisir(k), style: { cursor: 'pointer' } } : {};
          return (
            <g key={k} data-epingle={k} {...geste}>
              {choisi === k && <circle cx={X(x)} cy={Z(z)} r="22" fill="none" stroke="#ffcf3a" strokeWidth="5" />}
              <circle cx={X(x)} cy={Z(z)} r="14" fill={n ? COULEUR_NIVEAU[n.choix] : '#ffffff'} stroke="#0a2257" strokeWidth={n && !juste ? 4 : 2} strokeDasharray={n && !juste ? '5 4' : undefined} />
              <text x={X(x)} y={Z(z) + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={n ? '#fff' : '#0a2257'}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <strong>
          {NOM_LIEU[lieu].nom}, {NOMS_MOIS[moisCalendrier(e)]} (année {annee(e)})
        </strong>
        <span className="pg-legende">
          {[['#4a3f36', 'ordures'], ['#7f9a8c', 'eau au sol'], ['#5d8a3a', 'arbres'], ['#9cc65a', 'jeunes arbres']].map(([f, n]) => (
            <span key={n}>
              <i style={{ background: f }} aria-hidden="true" />
              {n}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Vue2D({ store, actions }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra?.critere ?? null);
  return (
    <div className="pg-vue">
      <Plan m={m} choisi={choisi} onChoisir={actions.choisirCritere} />
    </div>
  );
}
