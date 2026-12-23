// Outils des planches 2D tirées des sculptures : lecture d'un modèle, projection, contours SVG.
import { readFileSync } from 'node:fs';
import { MeshoptDecoder } from 'meshoptimizer';

await MeshoptDecoder.ready;
export const dossier = new URL('../../public/modeles/', import.meta.url).pathname;

export function lireBin(nom) {
  const f = readFileSync(`${dossier}animaux/${nom}.bin`);
  const buf = f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength);
  const dv = new DataView(buf);
  const lj = dv.getUint32(8, true);
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 12, lj)));
  let o = 12 + lj + ((4 - (lj % 4)) % 4);
  const flux = () => {
    const l = dv.getUint32(o, true);
    const x = new Uint8Array(buf, o + 4, l);
    o += 4 + l + ((4 - (l % 4)) % 4);
    return x;
  };
  const lire = (t) => {
    const s = new Uint8Array(h.n * t);
    MeshoptDecoder.decodeVertexBuffer(s, h.n, t, flux());
    return s;
  };
  const qp = new Uint16Array(lire(8).buffer);
  const nor = new Int8Array(lire(4).buffer);
  const col = lire(4);
  const si = lire(4);
  const sw = lire(4);
  const idx = new Uint32Array(h.ni);
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(idx.buffer), h.ni, 4, flux());
  const pos = new Float32Array(h.n * 3);
  for (let i = 0; i < h.n; i++) for (let q = 0; q < 3; q++) pos[i * 3 + q] = h.min[q] + (qp[i * 4 + q] / 65535) * (h.max[q] - h.min[q]);
  // Os dominant de chaque sommet.
  const os1 = Array.from({ length: h.n }, (_, i) => h.os[si[i * 4 + [0, 1, 2, 3].reduce((m, q) => (sw[i * 4 + q] > sw[i * 4 + m] ? q : m), 0)]]);
  return { ...h, pos, nor, col, idx, os1 };
}

export const L = 640;
/** Projection : [abscisse, ordonnée vers le bas, profondeur vers l'œil]. */
export const VUE = { cote: (x, y, z) => [x, -y, z], dessus: (x, y, z) => [x, z, y], face: (x, y, z) => [z, -y, x] };

/** Remplit la grille avec les triangles [d, d + n[ ; garde le point le plus proche de l'œil. */
export function tracer(m, vue, cadre, d, n, gauche) {
  const { w, h, e, x0, y0 } = cadre;
  const zt = new Float32Array(w * h).fill(-Infinity);
  const tri = new Int32Array(w * h).fill(-1);
  const P = (i) => {
    const [a, b, c] = vue(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]);
    return [(a - x0) * e, (b - y0) * e, c];
  };
  for (let t = d; t < d + n; t += 3) {
    const [A, B, C] = [P(m.idx[t]), P(m.idx[t + 1]), P(m.idx[t + 2])];
    if (gauche && A[2] < 0 && B[2] < 0 && C[2] < 0) continue;
    const det = (B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]);
    if (Math.abs(det) < 1e-9) continue;
    const [xa, xb] = [Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]) - 0.5)), Math.min(w - 1, Math.ceil(Math.max(A[0], B[0], C[0]) + 0.5))];
    const [ya, yb] = [Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]) - 0.5)), Math.min(h - 1, Math.ceil(Math.max(A[1], B[1], C[1]) + 0.5))];
    for (let y = ya; y <= yb; y++)
      for (let x = xa; x <= xb; x++) {
        const u = ((x + 0.5 - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (y + 0.5 - A[1])) / det;
        const v = ((B[0] - A[0]) * (y + 0.5 - A[1]) - (x + 0.5 - A[0]) * (B[1] - A[1])) / det;
        if (u < -0.02 || v < -0.02 || u + v > 1.02) continue;
        const z = A[2] + u * (B[2] - A[2]) + v * (C[2] - A[2]);
        if (z > zt[y * w + x]) {
          zt[y * w + x] = z;
          tri[y * w + x] = t;
        }
      }
  }
  return { zt, tri };
}

/** Contours fermés d'un masque (bords de pixels), simplifiés, en chemin SVG. */
export function contours(masque, w, h, tol = 0.8, aireMin = 10) {
  const suite = new Map();
  const lie = (a, b) => (suite.has(a) ? suite.get(a).push(b) : suite.set(a, [b]));
  const k = (x, y) => y * (w + 1) + x;
  const M = (x, y) => x >= 0 && y >= 0 && x < w && y < h && masque[y * w + x];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!M(x, y)) continue;
      if (!M(x, y - 1)) lie(k(x, y), k(x + 1, y));
      if (!M(x + 1, y)) lie(k(x + 1, y), k(x + 1, y + 1));
      if (!M(x, y + 1)) lie(k(x + 1, y + 1), k(x, y + 1));
      if (!M(x - 1, y)) lie(k(x, y + 1), k(x, y));
    }
  let d = '';
  let surface = 0;
  while (suite.size) {
    const [debut] = suite.keys();
    const pts = [];
    let p = debut;
    do {
      pts.push([p % (w + 1), Math.floor(p / (w + 1))]);
      const s = suite.get(p);
      const q = s.pop();
      if (!s.length) suite.delete(p);
      p = q;
    } while (p !== debut && suite.has(p));
    let a = 0;
    pts.forEach(([x, y], i) => {
      const [X, Y] = pts[(i + 1) % pts.length];
      a += (x * Y - X * y) / 2;
    });
    if (Math.abs(a) < aireMin) continue;
    surface += a;
    // Adoucit l'escalier des pixels, puis enlève les points inutiles (Douglas-Peucker).
    const n = pts.length;
    const doux = pts.map((_, i) => [0, 1].map((q) => (pts[(i + n - 1) % n][q] + 2 * pts[i][q] + pts[(i + 1) % n][q]) / 4));
    const r = simplifier([...doux, doux[0]], tol);
    if (r.length < 4) continue;
    d += `M${r.slice(0, -1).map(([x, y]) => `${+x.toFixed(1)} ${+y.toFixed(1)}`).join('L')}Z`;
  }
  return { d, surface };
}
export function simplifier(p, tol) {
  const garde = new Uint8Array(p.length);
  garde[0] = garde[p.length - 1] = 1;
  const milieu = Math.floor(p.length / 2);
  garde[milieu] = 1;
  const pile = [[0, milieu], [milieu, p.length - 1]];
  while (pile.length) {
    const [a, b] = pile.pop();
    const [dx, dy] = [p[b][0] - p[a][0], p[b][1] - p[a][1]];
    const l = Math.hypot(dx, dy) || 1e-9;
    let [m, im] = [0, -1];
    for (let i = a + 1; i < b; i++) {
      const e = l > 1e-6 ? Math.abs((p[i][0] - p[a][0]) * dy - (p[i][1] - p[a][1]) * dx) / l : Math.hypot(p[i][0] - p[a][0], p[i][1] - p[a][1]);
      if (e > m) [m, im] = [e, i];
    }
    if (m > tol) {
      garde[im] = 1;
      pile.push([a, im], [im, b]);
    }
  }
  return p.filter((_, i) => garde[i]);
}
export const hexa = (c) => `#${c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;
