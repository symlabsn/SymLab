// Vignettes 2D des animaux de l'atelier reproduction, peintes à partir des sculptures (vue de côté).
// Usage : node scripts/sculpture/vignettes.mjs [nom …]
// Sortie : public/modeles/vignettes/<nom>.webp et leur cadre dans web/reproduction/vignettes.js.
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { VUE, dossier, lireBin, tracer } from './planche-outils.mjs';

const NOMS = ['poule', 'coq', 'vache', 'taureau', 'veau', 'foetus-veau', 'criquet', 'criquet-femelle', 'criquet-ponte', 'criquet-larve1', 'criquet-larve5', 'poussin', 'poussin-replie', 'embryon-poulet', 'embryon'];
const LARGEUR = 460;
const LUM = [0.35, 0.75, 0.56];
/** Yeux ajoutés par la scène 3D (absents de la sculpture) : centre et rayon, en mètres. */
const cadres = {};
mkdirSync(`${dossier}vignettes`, { recursive: true });
for (const nom of NOMS) {
  const m = lireBin(nom);
  const vue = VUE.cote;
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (let i = 0; i < m.n; i++) {
    const [x, y] = vue(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]);
    b[0] = Math.min(b[0], x);
    b[1] = Math.min(b[1], y);
    b[2] = Math.max(b[2], x);
    b[3] = Math.max(b[3], y);
  }
  const e = (LARGEUR - 12) / Math.max(b[2] - b[0], b[3] - b[1]);
  const cadre = { w: Math.ceil((b[2] - b[0]) * e) + 12, h: Math.ceil((b[3] - b[1]) * e) + 12, e, x0: b[0] - 6 / e, y0: b[1] - 6 / e };
  const { w, h } = cadre;
  const img = Buffer.alloc(w * h * 4);
  const r = tracer(m, vue, cadre, 0, m.idx.length);
  for (let p = 0; p < w * h; p++) {
    const t = r.tri[p];
    if (t < 0) continue;
    const s = [0, 1, 2].map((q) => m.idx[t + q]);
    const nr = [0, 1, 2].map((q) => s.reduce((a, i) => a + m.nor[i * 4 + q], 0));
    const l = Math.hypot(...nr) || 1;
    const lam = Math.max(0, (nr[0] * LUM[0] + nr[1] * LUM[1] + nr[2] * LUM[2]) / l);
    const ao = s.reduce((a, i) => a + m.col[i * 4 + 3], 0) / 765;
    for (let q = 0; q < 3; q++) img[p * 4 + q] = Math.min(255, (s.reduce((a, i) => a + m.col[i * 4 + q], 0) / 3) * (0.55 + 0.35 * ao + 0.5 * lam));
    img[p * 4 + 3] = 255;
  }
  await sharp(img, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 80, alphaQuality: 80 }).toFile(`${dossier}vignettes/${nom}.webp`);
  // Largeur, hauteur (px), pixels par mètre, coin haut gauche (mètres, y vers le bas).
  cadres[nom] = [w, h, Number(e.toPrecision(5)), Number(cadre.x0.toPrecision(5)), Number(cadre.y0.toPrecision(5))];
}
writeFileSync(new URL('../../src/lab-engine/web/reproduction/vignettes.js', import.meta.url), `// Écrit par scripts/sculpture/vignettes.mjs : [largeur, hauteur, pixels par mètre, x et y du coin].\nexport const VIGNETTES = ${JSON.stringify(cadres, null, 2)};\n`);
console.log(Object.entries(cadres).map(([n, c]) => `${n} ${c[0]}x${c[1]}`).join(', '));
