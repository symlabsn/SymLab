// Bruits procéduraux sans dépendance, pour fabriquer textures, reliefs et formes organiques.
// Tout est reproductible : même entrée, même sortie (aucun Math.random).
//  - alea(graine) : nombres pseudo-aléatoires (mulberry32) ;
//  - perlin2 / perlin3 : bruit de gradient « amélioré » de Ken Perlin, périodique en 2D si on
//    donne une période entière (textures qui se raccordent sans couture) ;
//  - fbm2 / fbm3 : sommes fractales (plusieurs octaves) ;
//  - worley2 : bruit cellulaire (distances aux deux points les plus proches), pour les écailles,
//    les cailloux, les cellules.

export function alea(graine = 1) {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Table de permutation fixe (graine 1337), doublée pour éviter les modulos.
const P = new Uint8Array(512);
{
  const r = alea(1337);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
}

const fondu = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;

function grad2(h, x, y) {
  switch (h & 7) {
    case 0: return x + y;
    case 1: return -x + y;
    case 2: return x - y;
    case 3: return -x - y;
    case 4: return x;
    case 5: return -x;
    case 6: return y;
    default: return -y;
  }
}

/** Bruit de gradient 2D, environ dans [-1, 1]. Périodique de période (px, py) si > 0. */
export function perlin2(x, y, px = 0, py = 0) {
  let X = Math.floor(x);
  let Y = Math.floor(y);
  const xf = x - X;
  const yf = y - Y;
  let X1 = X + 1;
  let Y1 = Y + 1;
  if (px > 0) {
    X = ((X % px) + px) % px;
    X1 = ((X1 % px) + px) % px;
  }
  if (py > 0) {
    Y = ((Y % py) + py) % py;
    Y1 = ((Y1 % py) + py) % py;
  }
  X &= 255; X1 &= 255; Y &= 255; Y1 &= 255;
  const u = fondu(xf);
  const v = fondu(yf);
  const aa = P[P[X] + Y];
  const ab = P[P[X] + Y1];
  const ba = P[P[X1] + Y];
  const bb = P[P[X1] + Y1];
  return 1.41 * lerp(lerp(grad2(aa, xf, yf), grad2(ba, xf - 1, yf), u), lerp(grad2(ab, xf, yf - 1), grad2(bb, xf - 1, yf - 1), u), v);
}

function grad3(h, x, y, z) {
  const g = h & 15;
  const u = g < 8 ? x : y;
  const v = g < 4 ? y : g === 12 || g === 14 ? x : z;
  return ((g & 1) === 0 ? u : -u) + ((g & 2) === 0 ? v : -v);
}

/** Bruit de gradient 3D, environ dans [-1, 1]. */
export function perlin3(x, y, z) {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  const Z = Math.floor(z) & 255;
  x -= Math.floor(x);
  y -= Math.floor(y);
  z -= Math.floor(z);
  const u = fondu(x);
  const v = fondu(y);
  const w = fondu(z);
  const A = P[X] + Y;
  const AA = P[A] + Z;
  const AB = P[A + 1] + Z;
  const B = P[X + 1] + Y;
  const BA = P[B] + Z;
  const BB = P[B + 1] + Z;
  return lerp(
    lerp(lerp(grad3(P[AA], x, y, z), grad3(P[BA], x - 1, y, z), u), lerp(grad3(P[AB], x, y - 1, z), grad3(P[BB], x - 1, y - 1, z), u), v),
    lerp(lerp(grad3(P[AA + 1], x, y, z - 1), grad3(P[BA + 1], x - 1, y, z - 1), u), lerp(grad3(P[AB + 1], x, y - 1, z - 1), grad3(P[BB + 1], x - 1, y - 1, z - 1), u), v),
    w,
  );
}

/**
 * Somme fractale 2D. Avec `periode` (entier), la texture se raccorde : chaque octave garde une
 * période entière (periode × 2^k).
 */
export function fbm2(x, y, { octaves = 5, gain = 0.5, lacunarite = 2, periode = 0, decalage = 0 } = {}) {
  let s = 0;
  let a = 0.5;
  let f = 1;
  let norme = 0;
  for (let o = 0; o < octaves; o++) {
    const p = periode ? periode * f : 0;
    s += a * perlin2(x * f + decalage * (o + 1) * 17.3, y * f + decalage * (o + 1) * 9.1, p, p);
    norme += a;
    a *= gain;
    f *= lacunarite;
  }
  return s / norme;
}

export function fbm3(x, y, z, octaves = 4, gain = 0.5) {
  let s = 0;
  let a = 0.5;
  let f = 1;
  let norme = 0;
  for (let o = 0; o < octaves; o++) {
    s += a * perlin3(x * f, y * f, z * f);
    norme += a;
    a *= gain;
    f *= 2;
  }
  return s / norme;
}

/** Bruit « arêtes » (1 - |bruit|) : fissures d'écorce, nervures, rides. */
export const crete2 = (x, y, o = {}) => 1 - Math.abs(fbm2(x, y, o));

/**
 * Bruit cellulaire 2D (Worley) : renvoie [d1, d2, id] (distances au premier et au second point,
 * identifiant de la cellule la plus proche dans [0, 1)). Périodique si `periode` > 0.
 */
export function worley2(x, y, periode = 0, graine = 7) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  let d1 = 9;
  let d2 = 9;
  let id = 0;
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      let cx = xi + i;
      let cy = yi + j;
      const wx = periode ? ((cx % periode) + periode) % periode : cx;
      const wy = periode ? ((cy % periode) + periode) % periode : cy;
      const h = P[(P[(wx & 255) + graine] + (wy & 255)) & 511];
      const h2 = P[(h + 101) & 511];
      cx += h / 255;
      cy += h2 / 255;
      const d = Math.hypot(cx - x, cy - y);
      if (d < d1) {
        d2 = d1;
        d1 = d;
        id = P[(h + h2) & 511] / 256;
      } else if (d < d2) d2 = d;
    }
  return [d1, d2, id];
}

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lisse = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const melange = lerp;
