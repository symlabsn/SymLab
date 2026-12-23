// Textures réalistes fabriquées sur place (aucune image téléchargée : tout marche hors ligne).
// Chaque texture donne trois cartes : couleur (map), relief (normalMap) et rugosité
// (roughnessMap). Les textures « tuiles » se raccordent sans couture (bruit périodique).
// Elles sont mises en cache : une texture n'est calculée qu'une fois par page.
import * as THREE from 'three';
import { alea, clamp, crete2, fbm2, lisse, perlin2, worley2 } from './bruit';

const cache = new Map();

/** Taille des textures selon l'appareil : 512 px sur ordinateur, 256 px sur un téléphone modeste. */
export function tailleTextures() {
  if (typeof window === 'undefined') return 256;
  const petit = window.matchMedia?.('(max-width: 899px)').matches;
  const faible = (navigator.hardwareConcurrency ?? 4) <= 4 || (navigator.deviceMemory ?? 4) <= 3;
  return petit || faible ? 256 : 512;
}

export const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function texture(canvas, { couleur = false, repeter = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (couleur) t.colorSpace = THREE.SRGBColorSpace;
  if (repeter) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function toile(n, m = n) {
  const c = document.createElement('canvas');
  c.width = n;
  c.height = m;
  return c;
}

/**
 * Fabrique une texture pixel par pixel. `peindre(u, v, o)` remplit o.c ([r, g, b] de 0 à 1),
 * o.h (hauteur, 0 à 1) et o.r (rugosité, 0 à 1). u, v dans [0, 1[ ; v = 0 en haut de l'image.
 */
export function fabriquer(cle, peindre, { taille, relief = 2.2, repeter = true, largeur, hauteur } = {}) {
  const n = largeur ?? taille ?? tailleTextures();
  const m = hauteur ?? taille ?? n;
  const k = `${cle}@${n}x${m}`;
  if (cache.has(k)) return cache.get(k);
  const H = new Float32Array(n * m);
  const cC = toile(n, m);
  const cR = toile(n, m);
  const cN = toile(n, m);
  const imC = cC.getContext('2d').createImageData(n, m);
  const imR = cR.getContext('2d').createImageData(n, m);
  const imN = cN.getContext('2d').createImageData(n, m);
  const o = { c: [1, 1, 1], h: 0.5, r: 0.8, a: 1 };
  for (let y = 0; y < m; y++)
    for (let x = 0; x < n; x++) {
      o.a = 1;
      peindre(x / n, y / m, o);
      const i = y * n + x;
      const p = i * 4;
      imC.data[p] = clamp(o.c[0]) * 255;
      imC.data[p + 1] = clamp(o.c[1]) * 255;
      imC.data[p + 2] = clamp(o.c[2]) * 255;
      imC.data[p + 3] = clamp(o.a) * 255;
      const r = clamp(o.r) * 255;
      imR.data[p] = imR.data[p + 1] = imR.data[p + 2] = r;
      imR.data[p + 3] = 255;
      H[i] = o.h;
    }
  // Carte de relief (convention OpenGL de three.js : +v vers le haut de la texture).
  const h = (x, y) => {
    const xx = repeter ? (x + n) % n : Math.min(n - 1, Math.max(0, x));
    const yy = repeter ? (y + m) % m : Math.min(m - 1, Math.max(0, y));
    return H[yy * n + xx];
  };
  const s = relief * (n / 256);
  for (let y = 0; y < m; y++)
    for (let x = 0; x < n; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * s;
      const dy = (h(x, y + 1) - h(x, y - 1)) * s;
      const l = Math.hypot(dx, dy, 1);
      const p = (y * n + x) * 4;
      imN.data[p] = (-dx / l) * 127.5 + 127.5;
      imN.data[p + 1] = (dy / l) * 127.5 + 127.5;
      imN.data[p + 2] = (1 / l) * 127.5 + 127.5;
      imN.data[p + 3] = 255;
    }
  cC.getContext('2d').putImageData(imC, 0, 0);
  cR.getContext('2d').putImageData(imR, 0, 0);
  cN.getContext('2d').putImageData(imN, 0, 0);
  const res = { map: texture(cC, { couleur: true, repeter }), roughnessMap: texture(cR, { repeter }), normalMap: texture(cN, { repeter }) };
  cache.set(k, res);
  return res;
}

/** Copie d'une texture du cache avec sa propre répétition (les images restent partagées). */
export function repeter(t, rx, ry = rx) {
  const c = {};
  for (const [nom, tex] of Object.entries(t)) {
    const x = tex.clone();
    x.repeat.set(rx, ry);
    x.needsUpdate = true;
    c[nom] = x;
  }
  return c;
}

// ——— Sols ———————————————————————————————————————————————————————————————————————————————

export const SOLS = {
  sable: { a: '#e3c99a', b: '#c29c6a', grain: '#f4e4c2', sombre: '#8f6c43', cailloux: 0.035, rug: 0.96 },
  savane: { a: '#d2b07a', b: '#a98552', grain: '#ead5a6', sombre: '#7a5c37', cailloux: 0.03, rug: 0.96 },
  laterite: { a: '#bd6a3d', b: '#8f4524', grain: '#d99268', sombre: '#5c2a16', cailloux: 0.08, rug: 0.93 },
  terreau: { a: '#5c4330', b: '#382819', grain: '#7d5e41', sombre: '#1f150d', cailloux: 0.02, rug: 0.92 },
  boue: { a: '#7a6045', b: '#5a4530', grain: '#8c7354', sombre: '#3a2c1d', cailloux: 0, rug: 0.32 },
  argile: { a: '#b7704a', b: '#9a5535', grain: '#c98a64', sombre: '#6e3a22', cailloux: 0, rug: 0.7 },
  basalte: { a: '#55575c', b: '#3a3c41', grain: '#6c6e73', sombre: '#232428', cailloux: 0.25, rug: 0.85 },
};

export function sol(type = 'sable') {
  const p = SOLS[type] ?? SOLS.sable;
  const A = rgb(p.a);
  const B = rgb(p.b);
  const G = rgb(p.grain);
  const S = rgb(p.sombre);
  const humide = type === 'boue';
  return fabriquer(`sol-${type}`, (u, v, o) => {
    const n1 = fbm2(u * 4, v * 4, { periode: 4, octaves: 5 });
    const n2 = fbm2(u * 16 + 3.3, v * 16 + 1.7, { periode: 16, octaves: 3 });
    const g = perlin2(u * 96, v * 96, 96, 96);
    let c = mix(A, B, lisse(-0.6, 0.6, n1) * 0.7 + lisse(-0.4, 0.4, n2) * 0.3);
    c = mix(c, S, lisse(0.3, 0.65, -n2) * 0.25);
    if (g > 0.42) c = mix(c, G, 0.55);
    else if (g < -0.48) c = mix(c, S, 0.45);
    let h = 0.5 + n1 * 0.35 + n2 * 0.18 + g * 0.06;
    let r = p.rug;
    if (p.cailloux > 0) {
      // Petits cailloux de formes irrégulières, de la couleur du sol en plus sombre ou plus clair.
      const bord = fbm2(u * 40 + 2, v * 40, { periode: 40, octaves: 2 }) * 0.08;
      const [d1, , id] = worley2(u * 14, v * 14, 14, 3);
      if (id < p.cailloux) {
        const k = lisse(0.2 + bord, 0.1 + bord, d1);
        if (k > 0) {
          const t = id / p.cailloux;
          const pierre = t < 0.5 ? mix(S, [0.45, 0.42, 0.4], 0.5) : mix(G, [0.8, 0.76, 0.7], 0.4);
          c = mix(c, mix(pierre, c, 0.25 + 0.3 * (1 - k)), k);
          h += k * 0.7;
          r -= k * 0.12;
        }
      }
    }
    if (humide) {
      const flaque = lisse(0.15, 0.4, n1);
      r = 0.32 - flaque * 0.2;
      c = mix(c, S, flaque * 0.3);
    }
    o.c = c;
    o.h = h;
    o.r = r;
  });
}

// ——— Végétaux ——————————————————————————————————————————————————————————————————————————

/** Écorce : u autour du tronc, v le long du tronc. */
export function ecorce(type = 'brune') {
  if (type === 'baobab') {
    const A = rgb('#94857a');
    const B = rgb('#6f6158');
    const C = rgb('#a99486');
    const L = rgb('#b9b598');
    return fabriquer('ecorce-baobab', (u, v, o) => {
      const rides = crete2(u * 3, v * 22, { periode: 3, octaves: 3 }) * 0.6 + crete2(u * 14, v * 3, { periode: 3, octaves: 3 }) * 0.4;
      const n = fbm2(u * 4, v * 4, { periode: 4 });
      const t = fbm2(u * 12 + 5, v * 12, { periode: 12, octaves: 3 });
      let c = mix(A, B, lisse(-0.3, 0.4, n));
      c = mix(c, C, lisse(0.2, 0.5, t) * 0.5);
      c = mix(c, L, lisse(0.45, 0.62, fbm2(u * 9 + 11, v * 9, { periode: 9, octaves: 3 })) * 0.6);
      c = mix(c, B, Math.pow(rides, 6) * 0.5);
      o.c = c;
      o.h = 0.5 + n * 0.3 - Math.pow(rides, 5) * 0.45;
      o.r = 0.78;
    });
  }
  const A = rgb('#5a4330');
  const B = rgb('#3a2a1d');
  return fabriquer('ecorce-brune', (u, v, o) => {
    const fissure = crete2(u * 10, v * 2, { periode: 2, octaves: 4 });
    const n = fbm2(u * 6, v * 6, { periode: 6 });
    o.c = mix(mix(A, B, lisse(-0.3, 0.3, n)), [0.12, 0.08, 0.05], Math.pow(fissure, 8) * 0.8);
    o.h = 0.6 - Math.pow(fissure, 6) * 0.6 + n * 0.1;
    o.r = 0.9;
  });
}

/** Feuille (u en travers, v le long ; nervure principale au milieu). Couleur blanche : la teinte vient du matériau. */
export function feuilleNervures() {
  return fabriquer(
    'feuille-nervures',
    (u, v, o) => {
      const x = Math.abs(u - 0.5);
      const prin = lisse(0.018, 0.004, x);
      const sec = lisse(0.06, 0.0, Math.abs(((v - x * 1.4) * 9) % 1 - 0.5) * 2 - 0.92) * lisse(0.48, 0.1, x);
      const n = fbm2(u * 8, v * 8, { periode: 8, octaves: 3 });
      const l = 0.86 + n * 0.12 - prin * 0.05 + sec * 0.08;
      o.c = [l + prin * 0.25, l + prin * 0.3, l * 0.92 + prin * 0.2];
      o.h = 0.5 + prin * 0.4 + sec * 0.25 + n * 0.05;
      o.r = 0.55;
    },
    { relief: 1.4, repeter: false, taille: 256 },
  );
}

// ——— Matériaux de construction et de laboratoire ———————————————————————————————————————

/** Planches de bois (table, banc, bacs). u en travers des planches, v le long. */
export function bois(teinte = 'clair') {
  const pal = teinte === 'fonce' ? ['#7a4f2c', '#5d3a1f', '#8d5e36'] : teinte === 'gris' ? ['#9b8f80', '#7c7164', '#ada293'] : ['#c08b55', '#9c6a3c', '#cf9e66'];
  const [A, B, C] = pal.map(rgb);
  return fabriquer(`bois-${teinte}`, (u, v, o) => {
    const planches = 4;
    const k = Math.floor(u * planches);
    const r = alea(k + 11);
    const dec = r() * 10;
    const t = u * planches - k;
    const veine = Math.sin((v * 2 + fbm2(u * 3 + dec, v * 2, { periode: 2, octaves: 3 }) * 0.6 + t * 0.3) * Math.PI * 14);
    const n = fbm2(u * 2 + dec, v * 6, { periode: 6, octaves: 4 });
    let c = mix(A, B, lisse(-0.5, 0.9, veine) * 0.45 + r() * 0.25);
    c = mix(c, C, lisse(0.1, 0.5, n) * 0.4);
    const joint = lisse(0.035, 0, Math.min(t, 1 - t));
    c = mix(c, [0.16, 0.1, 0.06], joint * 0.8);
    o.c = c;
    o.h = 0.6 + veine * 0.04 + n * 0.05 - joint * 0.6;
    o.r = 0.62 + joint * 0.3;
  });
}

/** Relief, taches, salissures et fissures de l'enduit : calculés une fois, repris pour chaque couleur. */
const motifs = new Map();
function motifEnduit(t) {
  if (motifs.has(t)) return motifs.get(t);
  const m = new Float32Array(t * t * 4);
  for (let y = 0; y < t; y++)
    for (let x = 0; x < t; x++) {
      const u = x / t;
      const v = y / t;
      const p = (y * t + x) * 4;
      m[p] = fbm2(u * 6, v * 6, { periode: 6, octaves: 5 });
      m[p + 1] = lisse(-0.1, 0.7, fbm2(u * 3 + 7, v * 3, { periode: 3, octaves: 4 }));
      m[p + 2] = lisse(0.55, 1, v) * (0.6 + 0.4 * fbm2(u * 10, v * 2, { periode: 10, octaves: 3 }));
      m[p + 3] = Math.pow(crete2(u * 5 + 2, v * 5, { periode: 5, octaves: 3 }), 60);
    }
  motifs.set(t, m);
  return m;
}

/** Mur enduit et peint (u horizontal, v vertical : v = 0 en haut, salissures en bas). */
export function enduit(couleur = '#ead9b6') {
  const A = rgb(couleur);
  const S = mix(A, [0.45, 0.36, 0.25], 0.55);
  const T = tailleTextures();
  const M = motifEnduit(T);
  return fabriquer(
    `enduit-${couleur}`,
    (u, v, o) => {
      const p = (Math.round(v * T) * T + Math.round(u * T)) * 4;
      const n = M[p];
      const tache = M[p + 1];
      const bas = M[p + 2];
      const fissure = M[p + 3];
      let c = mix(A, mix(A, S, 0.3), tache * 0.3);
      c = mix(c, S, bas * 0.5 + fissure * 0.22);
      c = mix(c, [c[0] * 1.05, c[1] * 1.05, c[2] * 1.05], lisse(0, 0.4, n) * 0.3);
      o.c = c;
      o.h = 0.5 + n * 0.12 - fissure * 0.15;
      o.r = 0.93;
    },
    { relief: 1.5 },
  );
}

/** Tôle ondulée galvanisée, en partie rouillée (u en travers des ondes). */
export function tole() {
  const G = rgb('#a9b0b5');
  const R = rgb('#8a4a25');
  const R2 = rgb('#b06a35');
  return fabriquer(
    'tole',
    (u, v, o) => {
      const onde = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 12);
      const rouille = lisse(0.15, 0.55, fbm2(u * 4, v * 4, { periode: 4, octaves: 5 }) + (1 - v) * 0.15);
      const coulure = lisse(0.6, 0.9, fbm2(u * 24, v * 2, { periode: 2, octaves: 3 }) * 0.5 + 0.5) * 0.4;
      let c = mix(G, mix(R, R2, onde), clamp(rouille + coulure));
      c = mix(c, [c[0] * 0.8, c[1] * 0.8, c[2] * 0.8], 1 - onde);
      o.c = c;
      o.h = onde * 0.9 + rouille * 0.05;
      o.r = 0.35 + rouille * 0.6;
    },
    { relief: 3 },
  );
}

/** Métal brossé ou émaillé (instruments). Gris neutre : la teinte vient du matériau. */
export function metalBrosse() {
  return fabriquer('metal-brosse', (u, v, o) => {
    const s = perlin2(u * 4, v * 256, 4, 256) * 0.5 + perlin2(u * 8, v * 128, 8, 128) * 0.5;
    const l = 0.86 + s * 0.08;
    o.c = [l, l, l];
    o.h = 0.5 + s * 0.05;
    o.r = 0.32 + s * 0.08;
  });
}

// ——— Peaux et téguments (gris : la couleur vient du matériau) ————————————————————————————

/** Écailles de reptile. */
export function ecailles(periode = 14) {
  return fabriquer(`ecailles-${periode}`, (u, v, o) => {
    const [d1, d2, id] = worley2(u * periode, v * periode * 1.6, 0, 5);
    const bord = lisse(0, 0.12, d2 - d1);
    const bombe = 1 - clamp(d1 * 1.3);
    const l = 0.72 + 0.22 * bord * bombe + id * 0.08;
    o.c = [l, l, l];
    o.h = bord * bombe;
    o.r = 0.5 - bord * 0.15;
  }, { relief: 3, repeter: false });
}

/**
 * Écailles imbriquées de poisson, raccordables : en quinconce, chaque écaille recouvre celle qui la
 * suit vers la queue (+v) ; on voit sa partie arrière bombée, liseré sombre au bord. Motif de
 * 10 rangs (le long de v) sur 8 écailles (le long de u).
 */
export function ecaillesImbriquees() {
  const NU = 8;
  const NV = 10;
  const R = 0.78;
  return fabriquer('ecailles-imbriquees', (u, v, o) => {
    const x = u * NU;
    const y = v * NV;
    let best = null;
    for (let dj = -2; dj <= 1; dj++) {
      const j = Math.floor(y) + dj;
      const dec = ((j % 2) + 2) % 2 ? 0.5 : 0;
      for (let di = -1; di <= 1; di++) {
        const i = Math.floor(x - dec) + di;
        const cx = i + dec + 0.5;
        const cy = j + 0.5;
        // Écaille un peu plus large que haute ; décalée vers l'arrière (partie cachée devant).
        const d = Math.hypot((x - cx) / 0.95, y - cy) / R;
        if (d < 1 && (!best || cy < best.cy)) {
          // Teinte propre à chaque écaille (même valeur d'un bord à l'autre du motif).
          const h = Math.sin((((i % NU) + NU) % NU) * 127.1 + (((j % NV) + NV) % NV) * 311.7) * 43758.5453;
          best = { d, cy, cx, id: h - Math.floor(h) };
        }
      }
    }
    if (!best) {
      o.c = [0.6, 0.6, 0.6];
      o.h = 0;
      return;
    }
    const arriere = lisse(-0.2, 0.6, y - best.cy);
    const bord = lisse(0.78, 0.97, best.d) * arriere;
    const dome = 1 - best.d * best.d;
    const l = 0.86 + 0.08 * dome - 0.3 * bord + (best.id - 0.5) * 0.07;
    o.c = [l, l, l];
    o.h = 0.35 + 0.45 * dome - 0.4 * bord;
    o.r = 0.4 + 0.2 * bord;
  }, { relief: 1.8, taille: 256 });
}

/** Peau humide et tachetée (grenouille, têtard). */
export function peauTachetee() {
  return fabriquer('peau-tachetee', (u, v, o) => {
    const n = fbm2(u * 6, v * 6, { periode: 6, octaves: 4 });
    const [d1] = worley2(u * 9, v * 9, 9, 13);
    const tache = lisse(0.3, 0.18, d1) * lisse(-0.1, 0.2, n);
    const grain = perlin2(u * 64, v * 64, 64, 64);
    const l = 0.92 - tache * 0.55 + grain * 0.04;
    o.c = [l, l, l];
    o.h = 0.5 + grain * 0.25 + n * 0.1;
    o.r = 0.28;
  }, { relief: 1.6 });
}

/** Pelage court (souris, cheval, chien) : fines mèches dans le sens v. */
export function pelage() {
  return fabriquer('pelage', (u, v, o) => {
    const meche = perlin2(u * 180, v * 14, 180, 14) * 0.6 + perlin2(u * 90, v * 7, 90, 7) * 0.4;
    const n = fbm2(u * 4, v * 4, { periode: 4, octaves: 3 });
    const l = 0.84 + meche * 0.14 + n * 0.06;
    o.c = [l, l, l];
    o.h = 0.5 + meche * 0.4;
    o.r = 0.85;
  }, { relief: 1.2 });
}

/** Plumage : rangées d'écailles arrondies (plumes de couverture). */
export function plumage() {
  return fabriquer('plumage', (u, v, o) => {
    const rangs = 18;
    const y = v * rangs;
    const k = Math.floor(y);
    const x = u * rangs * 0.7 + (k % 2) * 0.5;
    const fx = x - Math.floor(x) - 0.5;
    const fy = y - k;
    const arc = Math.sqrt(fx * fx * 1.6 + (fy - 0.15) * (fy - 0.15));
    const bord = lisse(0.42, 0.5, arc);
    const barbes = perlin2(u * 160, v * 30, 160, 30);
    const l = 0.9 - bord * 0.25 + barbes * 0.05 - fy * 0.08;
    o.c = [l, l, l];
    o.h = 0.6 - bord * 0.5 + barbes * 0.1;
    o.r = 0.8;
  }, { relief: 1.4 });
}

/** Chitine d'insecte ou de crustacé (cloporte, criquet) : brillante, granuleuse. */
export function chitine() {
  return fabriquer('chitine', (u, v, o) => {
    const g = perlin2(u * 48, v * 48, 48, 48);
    const n = fbm2(u * 5, v * 5, { periode: 5, octaves: 3 });
    const l = 0.85 + g * 0.08 + n * 0.08;
    o.c = [l, l, l];
    o.h = 0.5 + g * 0.3;
    o.r = 0.42;
  }, { relief: 1.5 });
}

// ——— Eau, coton, papier ————————————————————————————————————————————————————————————————

/** Relief de vaguelettes (carte de normales seulement utile). */
export function vaguelettes() {
  return fabriquer('vaguelettes', (u, v, o) => {
    const T = Math.PI * 2;
    const h = 0.35 * Math.sin(T * (3 * u + 2 * v)) + 0.25 * Math.sin(T * (-2 * u + 5 * v) + 1.3) + 0.2 * Math.sin(T * (7 * u - 3 * v) + 0.4) + 0.35 * fbm2(u * 8, v * 8, { periode: 8, octaves: 4 });
    o.c = [1, 1, 1];
    o.h = 0.5 + h * 0.5;
    o.r = 0.05;
  }, { relief: 2.5 });
}

export function coton() {
  return fabriquer('coton', (u, v, o) => {
    const f = fbm2(u * 16, v * 16, { periode: 16, octaves: 5 });
    const fibres = perlin2(u * 120, v * 40, 120, 40) * 0.5 + perlin2(u * 40, v * 120, 40, 120) * 0.5;
    const l = 0.9 + f * 0.08 + fibres * 0.04;
    o.c = [l, l, l * 0.985];
    o.h = 0.5 + f * 0.45 + fibres * 0.15;
    o.r = 1;
  }, { relief: 2.5 });
}

export function papierFiltre() {
  return fabriquer('papier-filtre', (u, v, o) => {
    const f = perlin2(u * 80, v * 80, 80, 80) * 0.5 + fbm2(u * 10, v * 10, { periode: 10, octaves: 3 }) * 0.5;
    const l = 0.93 + f * 0.05;
    o.c = [l, l, l * 0.98];
    o.h = 0.5 + f * 0.3;
    o.r = 0.95;
  }, { relief: 1 });
}

// ——— Mini-ferme : sol craquelé, palissade en tiges de mil (crinting), fane, filet d'ombrage ———

/** Sol sableux desséché, fendillé en plaques (parcelle jamais arrosée). */
export function solCraquele() {
  const A = rgb('#d9bd8e');
  const B = rgb('#c4a170');
  const S = rgb('#6d5234');
  return fabriquer('sol-craquele', (u, v, o) => {
    const n = fbm2(u * 5, v * 5, { periode: 5, octaves: 4 });
    const [d1, d2] = worley2(u * 9 + fbm2(u * 20, v * 20, { periode: 20, octaves: 2 }) * 0.25, v * 9, 9, 11);
    const fente = lisse(0.09, 0.02, d2 - d1);
    const g = perlin2(u * 110, v * 110, 110, 110);
    let c = mix(A, B, lisse(-0.5, 0.5, n));
    c = mix(c, [c[0] * 1.06, c[1] * 1.05, c[2] * 1.03], lisse(0.25, 0.0, d1) * 0.4);
    c = mix(c, S, fente * 0.85);
    if (g > 0.45) c = mix(c, [0.95, 0.9, 0.8], 0.35);
    o.c = c;
    o.h = 0.55 + n * 0.15 - fente * 0.5 + lisse(0.5, 0, d1) * 0.08;
    o.r = 0.97;
  }, { relief: 2.6 });
}

/** Palissade en tiges de mil serrées (crinting), liées par des cordes horizontales. u : le long. */
export function crinting() {
  const T = rgb('#c9ad74');
  const S = rgb('#8c703f');
  const C = rgb('#6b5434');
  return fabriquer('crinting', (u, v, o) => {
    const x = u * 64;
    const k = Math.floor(x);
    const f = x - k;
    const id = (Math.sin(k * 12.9898) * 43758.5453) % 1;
    const tige = Math.sin(Math.PI * f);
    const noeud = lisse(0.06, 0.0, Math.abs(((v * 3 + Math.abs(id) * 0.7) % 1) - 0.5) - 0.42);
    let c = mix(T, S, 0.25 + Math.abs(id) * 0.5 - tige * 0.25);
    c = mix(c, S, noeud * 0.5 + lisse(0.25, 0, tige) * 0.6);
    const corde = [0.22, 0.75].some((y) => Math.abs(v - y) < 0.012 + 0.004 * Math.sin(u * 300));
    if (corde) c = C;
    c = mix(c, [c[0] * 0.8, c[1] * 0.78, c[2] * 0.75], lisse(0.6, 1, v) * 0.35);
    o.c = c;
    o.h = corde ? 0.95 : 0.3 + tige * 0.5 - noeud * 0.1;
    o.r = 0.85;
  }, { relief: 3 });
}

/** Fane d'arachide séchée (tiges et feuilles emmêlées) ; `riche` ajoute son et tourteau. */
export function fane(riche = false) {
  const V = rgb('#8a8a4a');
  const J = rgb('#b49a5c');
  const B = rgb('#6e5534');
  const SON = rgb('#d8c08e');
  const TOU = rgb('#7a5432');
  return fabriquer(`fane-${riche ? 'ration' : 'seule'}`, (u, v, o) => {
    const a = perlin2(u * 26 + v * 9, v * 26 - u * 11, 26, 26);
    const b = perlin2(u * 34 - v * 13, v * 30 + u * 7, 34, 30);
    const brins = Math.max(lisse(0.05, 0.0, Math.abs(a)), lisse(0.05, 0.0, Math.abs(b)) * 0.8);
    const f = fbm2(u * 8, v * 8, { periode: 8, octaves: 4 });
    let c = mix(V, J, lisse(-0.4, 0.5, f));
    c = mix(c, B, (1 - brins) * 0.45);
    let h = 0.35 + brins * 0.5 + f * 0.1;
    if (riche) {
      const [d1, , id] = worley2(u * 22, v * 22, 22, 4);
      if (id < 0.55) {
        const k = lisse(0.32, 0.18, d1);
        c = mix(c, id < 0.25 ? TOU : SON, k);
        h += k * 0.4;
      }
    }
    o.c = c;
    o.h = h;
    o.r = 0.9;
  }, { relief: 2.4 });
}

/** Filet d'ombrage vert tissé (transparent entre les mailles). */
export function filetOmbrage() {
  return fabriquer('filet-ombrage', (u, v, o) => {
    const x = (u * 96) % 1;
    const y = (v * 96) % 1;
    const fil = Math.max(lisse(0.32, 0.12, Math.abs(x - 0.5)), lisse(0.32, 0.12, Math.abs(y - 0.5)));
    const n = fbm2(u * 6, v * 6, { periode: 6, octaves: 3 });
    o.c = [0.12 + n * 0.03, 0.32 + n * 0.05, 0.16];
    o.a = 0.25 + fil * 0.7;
    o.h = 0.4 + fil * 0.5;
    o.r = 0.8;
  }, { relief: 1.2 });
}

// ——— Toiles de fond peintes (flou de profondeur, comme une photo) ——————————————————————

/**
 * Fond de salle de sciences, déjà flou : fenêtres lumineuses, étagères, flacons, tableau.
 * Placé loin derrière la paillasse, il donne la profondeur d'une photographie.
 */
export function fondSalle() {
  const k = 'fond-salle';
  if (cache.has(k)) return cache.get(k);
  const W = 1024;
  const H = 512;
  const c = toile(W, H);
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#dfe5ea');
  g.addColorStop(0.62, '#cdd5dc');
  g.addColorStop(0.63, '#b9a58a');
  g.addColorStop(1, '#9f8a6e');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  // Fenêtres baignées de soleil.
  for (const fx of [40, 300, 560]) {
    const gl = x.createLinearGradient(fx, 40, fx + 200, 300);
    gl.addColorStop(0, '#ffffff');
    gl.addColorStop(1, '#f6efd9');
    x.fillStyle = gl;
    x.fillRect(fx, 40, 200, 250);
    x.fillStyle = '#c4cdd6';
    x.fillRect(fx + 96, 40, 8, 250);
    x.fillRect(fx, 160, 200, 8);
    x.fillStyle = 'rgba(120, 160, 90, 0.35)';
    x.beginPath();
    x.ellipse(fx + 60, 250, 70, 45, 0, 0, Math.PI * 2);
    x.ellipse(fx + 150, 255, 60, 40, 0, 0, Math.PI * 2);
    x.fill();
  }
  // Étagère avec flacons et bocaux.
  x.fillStyle = '#8b6a48';
  x.fillRect(800, 70, 210, 12);
  x.fillRect(800, 170, 210, 12);
  x.fillRect(800, 270, 210, 12);
  const r = alea(9);
  const teintes = ['#4f7fbf', '#d9a43c', '#7fb77e', '#c4573a', '#e7e2d3', '#6c5a8e'];
  for (const y of [70, 170, 270])
    for (let i = 0; i < 7; i++) {
      const h = 30 + r() * 40;
      x.fillStyle = teintes[Math.floor(r() * teintes.length)];
      x.globalAlpha = 0.75;
      x.fillRect(808 + i * 29, y - h, 20, h);
      x.globalAlpha = 1;
    }
  // Tableau et affiche.
  x.fillStyle = '#2f4a3c';
  x.fillRect(560, 300, 220, 90);
  x.fillStyle = '#f1e3b6';
  x.fillRect(250, 305, 70, 80);
  // Squelette et globe estompés.
  x.fillStyle = 'rgba(240, 236, 226, 0.8)';
  x.beginPath();
  x.arc(470, 150, 18, 0, Math.PI * 2);
  x.fill();
  x.fillRect(466, 168, 8, 120);
  x.fillStyle = 'rgba(60, 120, 190, 0.6)';
  x.beginPath();
  x.arc(720, 250, 26, 0, Math.PI * 2);
  x.fill();
  // Flou de profondeur.
  const c2 = toile(W, H);
  const y = c2.getContext('2d');
  y.filter = 'blur(10px)';
  y.drawImage(c, 0, 0);
  y.filter = 'none';
  const t = texture(c2, { couleur: true, repeter: false });
  cache.set(k, t);
  return t;
}

/**
 * Fond de laboratoire moderne, flou : murs bleu clair, rayonnages éclairés, verrerie colorée,
 * vitrages et reflets ronds (mise au point sur la paillasse).
 */
export function fondLaboratoire() {
  const k = 'fond-laboratoire';
  if (cache.has(k)) return cache.get(k);
  const W = 1536;
  const H = 768;
  const c = toile(W, H);
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#9cc4ee');
  g.addColorStop(0.55, '#c4dcf5');
  g.addColorStop(0.72, '#a9c6e8');
  g.addColorStop(1, '#6f97c9');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const r = alea(21);
  // Vitrages lumineux.
  for (const fx of [30, 1180]) {
    const gl = x.createLinearGradient(fx, 60, fx + 320, 420);
    gl.addColorStop(0, '#ffffff');
    gl.addColorStop(1, '#d9ebff');
    x.fillStyle = gl;
    x.fillRect(fx, 60, 320, 400);
    x.fillStyle = '#7fa6d6';
    for (const q of [104, 212]) x.fillRect(fx + q, 60, 9, 400);
    x.fillRect(fx, 230, 320, 9);
  }
  // Rayonnages rétroéclairés et verrerie.
  const teintes = ['#2f7fe0', '#35b7d8', '#4fc08a', '#f0a63c', '#d8574f', '#ffffff', '#8f7fe0'];
  for (let q = 0; q < 3; q++) {
    const bx = 400 + q * 262;
    x.fillStyle = '#e9f3fe';
    x.fillRect(bx, 70, 236, 440);
    for (let e = 0; e < 4; e++) {
      const y = 170 + e * 108;
      const l = x.createLinearGradient(0, y - 96, 0, y);
      l.addColorStop(0, '#f8fcff');
      l.addColorStop(1, '#bcd8f6');
      x.fillStyle = l;
      x.fillRect(bx + 6, y - 96, 224, 96);
      x.fillStyle = '#5b86bd';
      x.fillRect(bx, y, 236, 9);
      let u = bx + 16;
      while (u < bx + 205) {
        const w = 13 + r() * 22;
        const h = 28 + r() * 46;
        x.globalAlpha = 0.45;
        x.fillStyle = '#ffffff';
        x.fillRect(u, y - h, w, h);
        x.globalAlpha = 0.85;
        x.fillStyle = teintes[Math.floor(r() * teintes.length)];
        x.fillRect(u, y - h * (0.35 + r() * 0.35), w, h * 0.5);
        x.globalAlpha = 1;
        u += w + 6 + r() * 12;
      }
    }
  }
  // Paillasse du fond.
  x.fillStyle = '#eef5fd';
  x.fillRect(0, 540, W, 34);
  x.fillStyle = '#5f8ac2';
  x.fillRect(0, 574, W, H - 574);
  const c2 = toile(W, H);
  const y = c2.getContext('2d');
  y.filter = 'blur(6px)';
  y.drawImage(c, -10, -10, W + 20, H + 20);
  y.filter = 'none';
  // Reflets ronds.
  for (let q = 0; q < 26; q++) {
    const [cx, cy, rr] = [r() * W, 40 + r() * 470, 9 + r() * 24];
    y.fillStyle = `rgba(255,255,255,${(0.08 + r() * 0.2).toFixed(2)})`;
    y.beginPath();
    y.arc(cx, cy, rr, 0, Math.PI * 2);
    y.fill();
  }
  const t = texture(c2, { couleur: true, repeter: false });
  t.wrapS = THREE.MirroredRepeatWrapping;
  t.repeat.set(4, 1);
  cache.set(k, t);
  return t;
}

/** Brume d'horizon : silhouettes floues d'arbres de savane (acacias, rôniers, baobabs). */
export function fondSavane() {
  const k = 'fond-savane';
  if (cache.has(k)) return cache.get(k);
  const W = 2048;
  const H = 256;
  const c = toile(W, H);
  const x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  const r = alea(21);
  const ligne = (y0, couleur, densite, taille) => {
    x.fillStyle = couleur;
    x.beginPath();
    x.moveTo(0, H);
    for (let i = 0; i <= W; i += 8) x.lineTo(i, y0 + Math.sin(i * 0.004) * 6 + Math.sin(i * 0.013) * 3);
    x.lineTo(W, H);
    x.fill();
    for (let i = 0; i < densite; i++) {
      const px = r() * W;
      const s = taille * (0.6 + r() * 0.8);
      const forme = r();
      if (forme < 0.45) {
        // acacia en parasol
        x.fillRect(px - s * 0.03, y0 - s * 0.6, s * 0.06, s * 0.6);
        x.beginPath();
        x.ellipse(px, y0 - s * 0.65, s * 0.55, s * 0.16, 0, 0, Math.PI * 2);
        x.fill();
      } else if (forme < 0.7) {
        // rônier
        x.fillRect(px - s * 0.02, y0 - s * 1.1, s * 0.04, s * 1.1);
        x.beginPath();
        x.arc(px, y0 - s * 1.12, s * 0.2, 0, Math.PI * 2);
        x.fill();
      } else {
        // buisson ou baobab
        x.beginPath();
        x.ellipse(px, y0 - s * 0.3, s * 0.35, s * 0.3, 0, 0, Math.PI * 2);
        x.fill();
      }
    }
  };
  ligne(170, 'rgba(150, 160, 150, 0.55)', 60, 60);
  ligne(205, 'rgba(118, 128, 102, 0.75)', 70, 70);
  const c2 = toile(W, H);
  const y = c2.getContext('2d');
  y.filter = 'blur(3px)';
  y.drawImage(c, 0, 0);
  const t = texture(c2, { couleur: true, repeter: true });
  t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(k, t);
  return t;
}
