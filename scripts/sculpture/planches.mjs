// Planches 2D de l'atelier d'anatomie, dessinées à partir des sculptures : pour chaque animal, le
// corps vu de côté (la grenouille vue de dessus), puis le contour de chaque partie touchable (os,
// organes, muscles, zones du corps). Sert à la vue 2D des téléphones modestes.
// Usage : node scripts/sculpture/planches.mjs [animal …]
// Sortie : public/modeles/anatomie/<animal>.json et <animal>.webp.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import { PLANS } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/plans.js';

await MeshoptDecoder.ready;
const dossier = new URL('../../public/modeles/', import.meta.url).pathname;

function lireBin(nom) {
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
  lire(4);
  lire(4);
  const idx = new Uint32Array(h.ni);
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(idx.buffer), h.ni, 4, flux());
  const pos = new Float32Array(h.n * 3);
  for (let i = 0; i < h.n; i++) for (let q = 0; q < 3; q++) pos[i * 3 + q] = h.min[q] + (qp[i * 4 + q] / 65535) * (h.max[q] - h.min[q]);
  return { ...h, pos, nor, col, idx };
}

const L = 640;
/** Projection : [abscisse, ordonnée vers le bas, profondeur vers l'œil]. */
const VUE = { cote: (x, y, z) => [x, -y, z], dessus: (x, y, z) => [x, z, y] };

/** Remplit la grille avec les triangles [d, d + n[ ; garde le point le plus proche de l'œil. */
function tracer(m, vue, cadre, d, n, gauche) {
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
function contours(masque, w, h, tol = 0.8, aireMin = 10) {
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
function simplifier(p, tol) {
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
/** Réunit plusieurs peaux (le pigeon a ses ailes pliées à part) en un seul maillage. */
function reunir(l) {
  if (l.length === 1) return l[0];
  const n = l.reduce((a, m) => a + m.n, 0);
  const pos = new Float32Array(n * 3);
  const idx = [];
  let o = 0;
  for (const m of l) {
    pos.set(m.pos, o * 3);
    for (const i of m.idx) idx.push(i + o);
    o += m.n;
  }
  return { n, pos, idx };
}
const hexa = (c) => `#${c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;

function distance(p, z) {
  const ba = [0, 1, 2].map((q) => (z.b[q] ?? 0) - (z.a[q] ?? 0));
  const pa = [0, 1, 2].map((q) => p[q] - (z.a[q] ?? 0));
  const h = Math.min(1, Math.max(0, (pa[0] * ba[0] + pa[1] * ba[1] + pa[2] * ba[2]) / (ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2 || 1e-9)));
  return Math.hypot(...[0, 1, 2].map((q) => pa[q] - ba[q] * h)) - (z.ra + (z.rb - z.ra) * h);
}
const COULEUR_MUSCLE = { muscle: '#a8402f', tendon: '#d8cbb4', os: '#d9c9a0', fascia: '#cbb7a2', peau: null, myomeres: '#d79a88' };

async function planche(nom) {
  const plan = PLANS[nom];
  const dessus = nom === 'grenouille';
  const vue = VUE[dessus ? 'dessus' : 'cote'];
  const corps = lireBin(nom === 'pigeon' ? 'pigeon-corps' : nom);
  const peaux = nom === 'pigeon' ? [lireBin('pigeon'), lireBin('pigeon-plis')] : [corps];
  const os = lireBin(`${nom}-squelette`);
  const organes = lireBin(`${nom}-organes`);
  // Cadre commun à toutes les couches.
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const m of [...peaux, os])
    for (let i = 0; i < m.n; i++) {
      const [x, y] = vue(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]);
      // Pigeon : les os de l'aile sont sculptés étendus vers les côtés, ils restent dans le cadre du corps.
      b[0] = Math.min(b[0], x);
      b[1] = Math.min(b[1], y);
      b[2] = Math.max(b[2], x);
      b[3] = Math.max(b[3], y);
    }
  const e = (L - 20) / (b[2] - b[0]);
  const cadre = { w: L, h: Math.ceil((b[3] - b[1]) * e) + 20, e, x0: b[0] - 10 / e, y0: b[1] - 10 / e };
  const { w, h } = cadre;

  // Corps entier : couleur de la peau ombrée, comme une planche peinte.
  const img = Buffer.alloc(w * h * 4);
  const lum = dessus ? [0.35, 0.8, -0.45] : [0.35, 0.75, 0.56];
  const zt = new Float32Array(w * h).fill(-Infinity);
  const masque = new Uint8Array(w * h);
  for (const m of peaux) {
    const r = tracer(m, vue, cadre, 0, m.idx.length);
    for (let p = 0; p < w * h; p++) {
      const t = r.tri[p];
      if (t < 0 || r.zt[p] < zt[p]) continue;
      zt[p] = r.zt[p];
      masque[p] = 1;
      const s = [0, 1, 2].map((q) => m.idx[t + q]);
      const nr = [0, 1, 2].map((q) => s.reduce((a, i) => a + m.nor[i * 4 + q], 0));
      const l = Math.hypot(...nr) || 1;
      const lam = Math.max(0, (nr[0] * lum[0] + nr[1] * lum[1] + nr[2] * lum[2]) / l);
      const ao = s.reduce((a, i) => a + m.col[i * 4 + 3], 0) / 765;
      const blanc = nom === 'grenouille' && nr[1] > 0 ? [0.55, 0.66, 0.3] : [1, 1, 1];
      for (let q = 0; q < 3; q++) img[p * 4 + q] = Math.min(255, (s.reduce((a, i) => a + m.col[i * 4 + q], 0) / 3) * blanc[q] * (0.5 + 0.35 * ao + 0.55 * lam));
      img[p * 4 + 3] = 255;
    }
  }
  mkdirSync(`${dossier}anatomie`, { recursive: true });
  await sharp(img, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 82, alphaQuality: 80 }).toFile(`${dossier}anatomie/${nom}.webp`);

  // Os et organes : du plus profond au plus proche.
  const pieces = (m) => {
    const ids = [...new Set(m.pieces.map((p) => p.id))];
    return ids
      .map((id) => {
        const lots = m.pieces.filter((p) => p.id === id);
        const mq = new Uint8Array(w * h);
        const c = [0, 0, 0];
        let [nb, prof] = [0, 0];
        for (const l of lots) {
          const r = tracer(m, vue, cadre, l.d, l.n, !dessus);
          for (let p = 0; p < w * h; p++) {
            const t = r.tri[p];
            if (t < 0) continue;
            mq[p] = 1;
            nb++;
            prof += r.zt[p];
            for (let q = 0; q < 3; q++) c[q] += m.col[m.idx[t] * 4 + q];
          }
        }
        const { d } = contours(mq, w, h, 0.7, 6);
        return { id, d, c: hexa(c.map((v) => v / Math.max(1, nb))), prof: prof / Math.max(1, nb), ...(lots[0].m ? { voile: 1 } : {}) };
      })
      .filter((p) => p.d)
      .sort((x, y) => x.prof - y.prof)
      .map(({ prof, ...p }) => p);
  };

  // Muscles et zones du corps : chaque point visible appartient à la zone la plus proche.
  const zones = (m, liste, seuil, mince) => {
    const r = tracer(m, vue, cadre, 0, m.idx.length);
    const cases = new Map();
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const p = y * w + x;
        if (r.tri[p] < 0) continue;
        const [a, bb] = [(x + 0.5) / e + cadre.x0, (y + 0.5) / e + cadre.y0];
        const q = dessus ? [a, r.zt[p], Math.abs(bb)] : [a, -bb, Math.abs(r.zt[p])];
        let [d, z] = [seuil, null];
        for (const u of liste) {
          const v = distance(q, u);
          if (v < d) [d, z] = [v, u];
        }
        if (!z) continue;
        const cle = `${z.id}|${z.type ?? 'muscle'}`;
        if (!cases.has(cle)) cases.set(cle, new Uint8Array(w * h));
        cases.get(cle)[p] = 1;
      }
    return [...cases].map(([cle, mq]) => {
      const [id, type] = cle.split('|');
      return { id, d: contours(mq, w, h, 0.7, 14).d, ...(mince ? { c: COULEUR_MUSCLE[type] } : {}) };
    }).filter((p) => p.d);
  };
  const sortie = {
    w,
    h,
    silhouette: contours(masque, w, h, 0.8, 30).d,
    entier: zones(reunir(peaux), plan.zones, 0),
    muscles: zones(corps, plan.muscles, Infinity, true),
    squelette: pieces(os),
    organes: pieces(organes),
  };
  const j = JSON.stringify(sortie);
  writeFileSync(`${dossier}anatomie/${nom}.json`, j);
  console.log(`${nom} : ${w} × ${h}, ${Math.round(j.length / 1024)} Ko, zones ${sortie.entier.length}/${sortie.muscles.length}/${sortie.squelette.length}/${sortie.organes.length}`);
}
for (const n of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(PLANS)) await planche(n);
