'use client';
// Carte d'observation (SVT 6e, L12) : le paysage vu du ciel, calculé à partir du même terrain que
// la maquette 3D, avec les éléments numérotés et la légende que l'élève remplit.
import { useEffect, useState } from 'react';
import { CATEGORIES, NOM_CATEGORIE, NOM_EPOQUE, PAYSAGES, releveJuste, visible } from '@/lab-engine/models/erosion/paysages';
import { ARBRES, BATIMENTS, CASIERS, COULEUR_EAU, L, P, couleurSol, hauteur } from './terrains';

const K = 40;
export const COULEUR_CATEGORIE = { relief: '#b8683a', eau: '#2f8fd0', vegetation: '#4c9a3f', humain: '#8a52b8' };
const X = (x) => (x + L / 2) * K;
const Z = (z) => (z + P / 2) * K;
const cache = new Map();
/** Fond de carte : couleur du sol, eau et ombrage du relief. */
function fond(lieu, t) {
  const cle = `${lieu}-${t}`;
  if (cache.has(cle)) return cache.get(cle);
  const w = 288;
  const h = 192;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const im = g.createImageData(w, h);
  const eau = [1, 3, 5].map((i) => parseInt(COULEUR_EAU[lieu].slice(i, i + 2), 16));
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = ((i + 0.5) / w - 0.5) * L;
      const z = ((j + 0.5) / h - 0.5) * P;
      const y = hauteur(lieu, x, z, t);
      const k = (j * w + i) * 4;
      const s = couleurSol(lieu, x, z, y, t);
      const o = 1 + Math.max(-0.4, Math.min(0.35, (y - hauteur(lieu, x + 0.06, z + 0.06, t)) * 3.2));
      const e = y < 0 ? Math.min(0.92, 0.55 - y * 1.1) : 0;
      for (let q = 0; q < 3; q++) im.data[k + q] = s[q] * 255 * o * (1 - e) + eau[q] * e;
      im.data[k + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  const u = c.toDataURL('image/webp', 0.86);
  cache.set(cle, u);
  return u;
}
const BATI = { maison: [0.52, 0.4, '#d9804f'], immeuble: [0.66, 0.52, '#8d97a5'], mosquee: [0.86, 0.66, '#3f9a78'], phare: [0.3, 0.3, '#f4f4f0'], forage: [0.5, 0.5, '#dfe5ea'], case: [0.5, 0.5, '#b7924c'] };

export default function CarteObservation({ m, lieu, choisi = null, onChoisir = null, legende = true }) {
  const t = m.epoque === 'avant' ? 0 : 1;
  const [image, setImage] = useState(null);
  useEffect(() => {
    setImage(fond(lieu, t));
  }, [lieu, t]);
  const p = PAYSAGES[lieu];
  const ici = (o) => (t ? o.apres : o.avant) > 0.3;
  return (
    <figure className="pg-carte" data-carte={lieu}>
      <svg viewBox={`0 0 ${L * K} ${P * K}`} role="img" aria-label={`Carte d’observation : ${p.nom}, ${NOM_EPOQUE[m.epoque].toLowerCase()}`}>
        <rect width={L * K} height={P * K} fill="#d8c9a3" />
        {image && <image href={image} width={L * K} height={P * K} preserveAspectRatio="none" />}
        {lieu === 'vallee' && t === 1 && (
          <>
            {CASIERS.map(([x, z, l, q]) => (
              <rect key={`${x}${z}`} x={X(x - l / 2)} y={Z(z - q / 2)} width={l * K} height={q * K} fill="#8fbf6a" stroke="#f2ead0" strokeWidth="2" />
            ))}
            <rect x={X(4.63)} y={Z(-0.55)} width={0.24 * K} height={1.9 * K} fill="#e9e6dc" stroke="#55606b" />
          </>
        )}
        {ARBRES[lieu].filter(ici).map((a, i) => (
          <circle key={i} cx={X(a.x)} cy={Z(a.z)} r={a.e * (a.type === 'buisson' ? 5 : 9)} fill={a.type === 'filao' ? '#3f6b3d' : '#5d8a3a'} stroke="#2f4d22" strokeWidth="0.8" opacity="0.9" />
        ))}
        {BATIMENTS[lieu].filter((b) => (t ? b[6] : b[5]) > 0).map(([type, x, z, , e], i) => {
          const [l, q, c] = BATI[type];
          return type === 'case' ? <circle key={i} cx={X(x)} cy={Z(z)} r={10} fill={c} stroke="#5d4520" /> : <rect key={i} x={X(x - (l * e) / 2)} y={Z(z - (q * e) / 2)} width={l * e * K} height={q * e * K} fill={c} stroke="#4a3a33" strokeWidth="0.8" />;
        })}
        {p.elements.map((e, i) => {
          if (!visible(e, m.epoque)) return null;
          const c = m.releves[lieu]?.[e.id];
          const geste = onChoisir ? { role: 'button', tabIndex: 0, 'aria-label': `Élément ${i + 1}`, onClick: () => onChoisir(e.id), onKeyDown: (k) => (k.key === 'Enter' || k.key === ' ') && onChoisir(e.id), style: { cursor: 'pointer' } } : {};
          return (
            <g key={e.id} data-epingle={e.id} {...geste}>
              {choisi === e.id && <circle cx={X(e.pos[0])} cy={Z(e.pos[1])} r="25" fill="none" stroke="#ffcf3a" strokeWidth="5" />}
              <circle cx={X(e.pos[0])} cy={Z(e.pos[1])} r="16" fill={c ? COULEUR_CATEGORIE[c] : '#ffffff'} stroke={c && !releveJuste(m, lieu, e.id) ? '#d23b2f' : '#0a2257'} strokeWidth={c && !releveJuste(m, lieu, e.id) ? 4 : 2} strokeDasharray={c && !releveJuste(m, lieu, e.id) ? '5 4' : undefined} />
              <text x={X(e.pos[0])} y={Z(e.pos[1]) + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={c ? '#ffffff' : '#0a2257'}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      {legende && (
        <figcaption>
          <strong>
            {p.nom}, {NOM_EPOQUE[m.epoque].toLowerCase()}
          </strong>
          <span className="pg-legende">
            {CATEGORIES.map((c) => (
              <span key={c}>
                <i style={{ background: COULEUR_CATEGORIE[c] }} aria-hidden="true" />
                {NOM_CATEGORIE[c]}
              </span>
            ))}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
