// Planches 2D de l'atelier « régimes alimentaires » (SVT 5e), dessinées à partir des sculptures :
// pour chaque animal, la tête de près (peau, puis dents ou pièces buccales) et le corps de côté
// (peau, organes digestifs, trajet de la bouchée).
// Usage : node scripts/sculpture/planches-regimes.mjs [animal …]
// Sortie : public/modeles/regimes/<animal>.json, <animal>-tete.webp et <animal>-corps.webp.
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { VUE, contours, dossier, hexa, lireBin, tracer } from './planche-outils.mjs';
import { TRAJETS } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/trajets.js';
import { JOINTS as VACHE } from '../../src/lab-engine/web/svt3d/sculpture/vache.js';
import { JOINTS as LION } from '../../src/lab-engine/web/svt3d/sculpture/lion.js';
import { JOINTS as HOMME } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/homme-crane.js';
import { OS_POULE } from '../../src/lab-engine/web/svt3d/sculpture/poule.js';
import { OS_EPERVIER } from '../../src/lab-engine/web/svt3d/sculpture/epervier.js';
import { CHARNIERE_MANDIBULE } from '../../src/lab-engine/web/svt3d/sculpture/anatomie/criquet-organes.js';

// Cadre de la tête : [x min, x max, y min, y max] en mètres (vue de face : z puis y).
const PLANS = {
  vache: { corps: 'vache', crane: 'vache-crane', organes: 'vache-organes', tete: [0.72, 1.32, 0.92, 1.52], pivots: { machoire: VACHE.machoire } },
  lion: { corps: 'lion', crane: 'lion-crane', organes: 'lion-organes', tete: [0.62, 1.22, 0.78, 1.3], pivots: { machoire: LION.machoire } },
  homme: { corps: 'enfant', crane: 'homme-crane', tete: [-0.11, 0.13, 1.02, 1.27], pivots: { machoire: HOMME.machoire } },
  poule: { corps: 'poule', organes: 'poule-organes', tete: [0.08, 0.2, 0.31, 0.42], pivots: { bec: OS_POULE.bec } },
  epervier: { corps: 'epervier', organes: 'epervier-organes', tete: [-0.012, 0.07, 0.172, 0.243], pivots: { bec: OS_EPERVIER.bec } },
  criquet: { corps: 'criquet', crane: 'criquet-organes', garde: ['labre', 'mandibules', 'palpes', 'levre'], organes: 'criquet-organes', vue: 'face', tete: [-0.0062, 0.0062, 0, 0.0128], pivots: { mandG: CHARNIERE_MANDIBULE(1), mandD: CHARNIERE_MANDIBULE(-1) } },
  moustique: { corps: 'moustique', tete: null },
};
const DIGESTIFS = ['oesophage', 'jabot', 'estomac', 'gesier', 'grele', 'gros', 'panse', 'bonnet', 'feuillet', 'caillette', 'caecums', 'intestin'];

async function peindre(m, vue, cadre, sortie) {
  const { w, h } = cadre;
  const r = tracer(m, vue, cadre, 0, m.idx.length);
  const img = Buffer.alloc(w * h * 4);
  const masque = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) {
    const t = r.tri[p];
    if (t < 0) continue;
    masque[p] = 1;
    const s = [0, 1, 2].map((q) => m.idx[t + q]);
    const nr = [0, 1, 2].map((q) => s.reduce((a, i) => a + m.nor[i * 4 + q], 0));
    const l = Math.hypot(...nr) || 1;
    const lum = vue === VUE.face ? [0.75, 0.6, 0.3] : [0.35, 0.75, 0.56];
    const lam = Math.max(0, (nr[0] * lum[0] + nr[1] * lum[1] + nr[2] * lum[2]) / l);
    const ao = s.reduce((a, i) => a + m.col[i * 4 + 3], 0) / 765;
    for (let q = 0; q < 3; q++) img[p * 4 + q] = Math.min(255, (s.reduce((a, i) => a + m.col[i * 4 + q], 0) / 3) * (0.5 + 0.35 * ao + 0.55 * lam));
    img[p * 4 + 3] = 255;
  }
  await sharp(img, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 80, alphaQuality: 80 }).toFile(sortie);
  return contours(masque, w, h, 0.8, 30).d;
}
function pieces(m, vue, cadre, ids) {
  const { w, h } = cadre;
  return m.pieces
    .filter((p) => ids.includes(p.id))
    .map((l) => {
      const r = tracer(m, vue, cadre, l.d, l.n, false);
      const mq = new Uint8Array(w * h);
      const c = [0, 0, 0];
      let [nb, prof] = [0, 0];
      for (let p = 0; p < w * h; p++) {
        const t = r.tri[p];
        if (t < 0) continue;
        mq[p] = 1;
        nb++;
        prof += r.zt[p];
        for (let q = 0; q < 3; q++) c[q] += m.col[m.idx[t] * 4 + q];
      }
      return { id: l.id, os: l.os, d: contours(mq, w, h, 0.6, 5).d, c: hexa(c.map((v) => v / Math.max(1, nb))), prof: prof / Math.max(1, nb) };
    })
    .filter((p) => p.d)
    .sort((x, y) => x.prof - y.prof)
    .map(({ prof, ...p }) => p);
}
/** Bec du bas des oiseaux : triangles portés par l'os « bec », comme une pièce à part. */
function becBas(m) {
  const idx = [];
  for (let t = 0; t < m.idx.length; t += 3) if ([0, 1, 2].every((q) => m.os1[m.idx[t + q]] === 'bec')) idx.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  return { ...m, idx: Uint32Array.from(idx), pieces: [{ id: 'bec', os: 'bec', d: 0, n: idx.length }] };
}
const cadrer = ([x0, x1, y0, y1], L) => {
  const e = L / (x1 - x0);
  return { w: L, h: Math.round((y1 - y0) * e), e, x0, y0: -y1 };
};

async function planche(nom) {
  const plan = PLANS[nom];
  const corps = lireBin(plan.corps);
  mkdirSync(`${dossier}regimes`, { recursive: true });
  const sortie = {};
  // Corps de côté.
  const b = [Infinity, -Infinity, Infinity, -Infinity];
  for (let i = 0; i < corps.n; i++) {
    const [x, y] = [corps.pos[i * 3], corps.pos[i * 3 + 1]];
    b[0] = Math.min(b[0], x);
    b[1] = Math.max(b[1], x);
    b[2] = Math.min(b[2], y);
    b[3] = Math.max(b[3], y);
  }
  // L'enfant est debout : on ne garde que la tête et le tronc.
  if (nom === 'homme') b[2] = 0.55;
  const m = (b[1] - b[0]) * 0.03;
  const cc = cadrer([b[0] - m, b[1] + m, b[2] - m, b[3] + m], nom === 'homme' ? 320 : 640);
  const P = (vue, cadre, p) => {
    const [x, y] = vue(...p);
    return [+((x - cadre.x0) * cadre.e).toFixed(1), +((y - cadre.y0) * cadre.e).toFixed(1)];
  };
  sortie.corps = { w: cc.w, h: cc.h, silhouette: await peindre(corps, VUE.cote, cc, `${dossier}regimes/${nom}-corps.webp`), organes: plan.organes ? pieces(lireBin(plan.organes), VUE.cote, cc, DIGESTIFS) : [], trajet: (TRAJETS[nom]?.trajet ?? []).map((t) => ({ p: P(VUE.cote, cc, t.p), organe: t.organe })) };
  if (plan.tete) {
    const vue = VUE[plan.vue ?? 'cote'];
    const ct = cadrer(plan.tete, 520);
    const crane = plan.crane ? lireBin(plan.crane) : null;
    sortie.tete = {
      w: ct.w,
      h: ct.h,
      silhouette: await peindre(corps, vue, ct, `${dossier}regimes/${nom}-tete.webp`),
      pieces: plan.pivots.bec ? pieces(becBas(corps), vue, ct, ['bec']) : crane ? pieces(crane, vue, ct, plan.garde ?? [...new Set(crane.pieces.map((p) => p.id))]) : [],
      pivots: Object.fromEntries(Object.entries(plan.pivots).map(([k, p]) => [k, P(vue, ct, p)])),
    };
  }
  const j = JSON.stringify(sortie);
  writeFileSync(`${dossier}regimes/${nom}.json`, j);
  console.log(`${nom} : ${Math.round(j.length / 1024)} Ko, tête ${sortie.tete?.pieces.length ?? 0} pièces, corps ${sortie.corps.organes.length} organes`);
}
for (const n of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(PLANS)) await planche(n);
