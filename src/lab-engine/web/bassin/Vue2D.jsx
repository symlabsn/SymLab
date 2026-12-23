'use client';
// Carte 2D du bassin versant (SVT 5e, L2) : relief, rivière colorée par l'état de l'eau, sources,
// protections et stations ; puis fiche des analyses de l'échantillon.
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import * as B from '@/lab-engine/models/bassin/modele';
import { TRACEUR, couleurEau, css, texteValeur } from './affichage';
import { ARBRES, BATIMENTS, ECOLE, EPURATION, FILTRE, L, P, REPLATS, ROSEAUX, TAS, USINE, bergeStation, couleurSol, demiLargeur, hauteur, pointKm } from './terrains';

const K = 40;
const X = (x) => (x + L / 2) * K;
const Z = (z) => (z + P / 2) * K;
let image2 = null;
function fond() {
  if (image2) return image2;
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
      const y = hauteur(x, z);
      const s = y < 0 && x > 2.8 ? [0.36, 0.6, 0.68] : couleurSol(x, z, y);
      const o = 1 + Math.max(-0.35, Math.min(0.35, (y - hauteur(x + 0.06, z + 0.06)) * 2.6));
      for (let q = 0; q < 3; q++) im.data[(j * w + i) * 4 + q] = s[q] * 255 * o;
      im.data[(j * w + i) * 4 + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  image2 = c.toDataURL('image/webp', 0.86);
  return image2;
}
const TRONCONS = Array.from({ length: 40 }, (_, i) => i / 2);
const BATI = { maison: [0.45, 0.35, '#d9804f'], ecole: [1.4, 0.65, '#efd9a4'] };

export function Plan({ b, onStation = null, onSource = null }) {
  const [image, setImage] = useState(null);
  useEffect(() => setImage(fond()), []);
  const geste = (f, nom) => (f ? { role: 'button', tabIndex: 0, 'aria-label': nom, onClick: f, onKeyDown: (q) => (q.key === 'Enter' || q.key === ' ') && f(), style: { cursor: 'pointer' } } : {});
  const place = { champ: [REPLATS.champ.x, REPLATS.champ.z], quartier: [REPLATS.quartier.x, REPLATS.quartier.z + 0.75], usine: USINE, decharge: [REPLATS.decharge.x, REPLATS.decharge.z] };
  return (
    <figure className="pg-carte" data-plan="bassin">
      <svg viewBox={`0 0 ${L * K} ${P * K}`} role="img" aria-label={`Carte du bassin versant, heure ${b.heure}. Sources actives : ${B.SOURCES.filter((s) => b.sources[s].active).map((s) => B.INFO_SOURCE[s].nom).join(', ') || 'aucune'}.`}>
        <rect width={L * K} height={P * K} fill="#b9a878" />
        {image && <image href={image} width={L * K} height={P * K} preserveAspectRatio="none" />}
        {TRONCONS.map((km) => {
          const p = pointKm(km);
          const q = pointKm(km + 0.52);
          return <line key={km} x1={X(p.x)} y1={Z(p.z)} x2={X(q.x)} y2={Z(q.z)} stroke={css(couleurEau(b, km))} strokeWidth={demiLargeur(p.x) * 2.4 * K} strokeLinecap="round" />;
        })}
        <ellipse cx={X(4.7)} cy={Z(2.3)} rx={52} ry={42} fill={css(couleurEau(b, 20))} opacity="0.75" />
        {/* Traceurs : un point par kilomètre atteint, une ligne par polluant. */}
        {B.SOURCES.map((s, i) =>
          Array.from({ length: 20 }, (_, k) => k + 0.5)
            .filter((km) => km >= B.INFO_SOURCE[s].km && B.rejetPresent(b, s, km) > 0)
            .map((km) => {
              const p = pointKm(km);
              const e = (i - 1.5) * 4.4;
              return <circle key={`${s}${km}`} data-trace={s} cx={X(p.x) - p.dz * e} cy={Z(p.z) + p.dx * e} r={B.rejetPresent(b, s, km) > 0.3 ? 3.4 : 1.6} fill={TRACEUR[s].couleur} stroke="#1c2636" strokeWidth="0.6" />;
            }),
        )}
        {ARBRES.map((t, i) => (
          <circle key={i} cx={X(t.x)} cy={Z(t.z)} r={t.e * 9} fill="#5d8a3a" stroke="#2f4d22" strokeWidth="0.8" opacity="0.92" />
        ))}
        {BATIMENTS.map(([t, x, z], i) => (t === 'case' ? <circle key={i} cx={X(x)} cy={Z(z)} r="9" fill="#b7924c" stroke="#5d4520" /> : <rect key={i} x={X(x - BATI[t][0] / 2)} y={Z(z - BATI[t][1] / 2)} width={BATI[t][0] * K} height={BATI[t][1] * K} fill={BATI[t][2]} stroke="#4a3a33" strokeWidth="0.8" />))}
        <text x={X(ECOLE[0])} y={Z(ECOLE[1]) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0a2257">
          École
        </text>
        <rect x={X(USINE[0] - 0.52)} y={Z(USINE[1] - 0.33)} width={1.04 * K} height={0.66 * K} fill="#8d959b" stroke="#333" />
        {b.sources.decharge.active && !b.sources.decharge.protegee && TAS.map(([x, z], i) => <circle key={i} cx={X(x)} cy={Z(z)} r="7" fill="#4a3f36" stroke="#fff" />)}
        {b.sources.champ.protegee && ROSEAUX.filter((_, i) => i % 3 === 0).map((r, i) => <path key={i} d={`M${X(r.x)} ${Z(r.z)} v-9`} stroke="#3f7a2f" strokeWidth="2.4" />)}
        {b.sources.quartier.protegee && [-0.24, 0.24].map((d) => <circle key={d} cx={X(EPURATION[0] + d)} cy={Z(EPURATION[1])} r="8" fill="#6aa7bb" stroke="#fff" strokeWidth="2" />)}
        {b.sources.usine.protegee && <rect x={X(FILTRE[0]) - 9} y={Z(FILTRE[1]) - 6} width="18" height="12" fill="#6f9fae" stroke="#fff" strokeWidth="2" />}
        {B.SOURCES.map((s) => {
          const [x, z] = place[s];
          const e = b.sources[s];
          return (
            <g key={s} data-source={s} {...geste(onSource && (() => onSource(s)), B.INFO_SOURCE[s].nom)}>
              <rect x={X(x) - 15} y={Z(z) - 15} width="30" height="30" rx="8" fill={e.active ? (e.protegee ? '#2f9e55' : '#d23b2f') : '#ffffff'} stroke="#0a2257" strokeWidth="2" />
              <circle cx={X(x)} cy={Z(z)} r="7" fill={TRACEUR[s].couleur} stroke="#0a2257" />
            </g>
          );
        })}
        {B.STATIONS.map((s, i) => {
          const [x, z] = bergeStation(B.INFO_STATION[s].km);
          return (
            <g key={s} data-station={s} {...geste(onStation && (() => onStation(s)), B.INFO_STATION[s].nom)}>
              {b.station === s && <circle cx={X(x)} cy={Z(z)} r="20" fill="none" stroke="#ffcf3a" strokeWidth="5" />}
              <circle cx={X(x)} cy={Z(z)} r="13" fill={b.station === s ? '#ffc527' : '#ffffff'} stroke="#0a2257" strokeWidth="2" />
              <text x={X(x)} y={Z(z) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0a2257">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <strong>
          Heure {b.heure}, {b.temps === 'pluie' ? 'hivernage' : 'saison sèche'}
        </strong>
        <span className="pg-legende">
          {B.SOURCES.map((s) => (
            <span key={s}>
              <i style={{ background: TRACEUR[s].couleur, border: '1px solid #55647a' }} aria-hidden="true" />
              {TRACEUR[s].nom}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Vue2D({ store, actions }) {
  const b = useStore(store, (s) => s.montage);
  if (b.vue === 'analyses')
    return (
      <div className="pg-vue">
        <div className="bv-analyses">
          <strong>{b.echantillon ? `${B.INFO_STATION[b.echantillon.station].nom}, heure ${b.echantillon.heure}` : 'Aucun échantillon : va prélever'}</strong>
          {B.ANALYSES.map((a) => (
            <p key={a} data-resultat={a} className={b.faites.includes(a) ? 'is-fait' : ''}>
              <span>{B.INFO_ANALYSE[a].nom}</span>
              <b>{b.faites.includes(a) ? texteValeur(a, b.echantillon.valeurs[a]) : 'à analyser'}</b>
            </p>
          ))}
        </div>
      </div>
    );
  return (
    <div className="pg-vue">
      <Plan b={b} onStation={actions.station} onSource={actions.basculer} />
    </div>
  );
}
