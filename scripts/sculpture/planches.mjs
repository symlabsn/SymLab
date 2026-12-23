// Planches 2D de l'atelier d'anatomie, dessinées à partir des sculptures : pour chaque animal, le
// corps vu de côté (la grenouille vue de dessus), puis le contour de chaque partie touchable (os,
// organes, muscles, zones du corps). Sert à la vue 2D des téléphones modestes.
// Usage : node scripts/sculpture/planches.mjs [animal …]
// Sortie : public/modeles/anatomie/<animal>.json et <animal>.webp.
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { L, VUE, contours, dossier, hexa, lireBin, tracer } from './planche-outils.mjs';
import { PLANS } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/plans.js';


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
