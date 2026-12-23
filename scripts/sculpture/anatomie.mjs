// Génère l'anatomie interne d'un animal : node scripts/sculpture/anatomie.mjs cheval-squelette
// Lit src/lab-engine/web/svt3d/sculpture/anatomie/<nom>.js : une liste de pièces (os, organes),
// chacune faite de lots sculptés et maillés séparément (deux os voisins ne fondent pas l'un dans
// l'autre), rangées dans un seul public/modeles/animaux/<nom>.bin. Même format que generer.mjs ;
// l'en-tête donne en plus, pour chaque lot, sa pièce, l'os qui le porte et sa part des indices.
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { scene } from '../../src/lab-engine/web/svt3d/sculpture/sdf.js';
import { ecrire } from './ecrire.mjs';
import { grille, occlusion, projeter, surfaceNets } from './maillage.mjs';

const racine = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const nom = process.argv[2];
if (!nom) throw new Error('usage : anatomie.mjs <nom>');
const def = (await import(pathToFileURL(resolve(racine, `src/lab-engine/web/svt3d/sculpture/anatomie/${nom}.js`)).href)).default;
const t0 = Date.now();
await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lots = [];
let total = 0;
for (const piece of def.pieces)
  for (const lot of piece.lots) {
    const t1 = Date.now();
    const sdf = scene(lot.formes);
    const pas = (lot.pas ?? piece.pas ?? def.pas) / 1000;
    const surface = surfaceNets(grille(sdf, sdf.boite(), pas));
    projeter(sdf, surface.positions, pas);
    const erreur = lot.erreur ?? piece.erreur ?? def.erreur ?? 0.15;
    // Erreur de simplification en part du pas de la grille : les petits os gardent leur forme.
    const b = sdf.boite();
    const etendue = Math.max(b[3] - b[0], b[4] - b[1], b[5] - b[2]);
    const [idx] = MeshoptSimplifier.simplify(surface.indices, surface.positions, 3, 60, (erreur * pas) / etendue, []);
    const [remap, n] = MeshoptEncoder.reorderMesh(idx, true, true);
    const P = new Float32Array(n * 3);
    for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) P.set(surface.positions.subarray(i * 3, i * 3 + 3), remap[i] * 3);
    const N = projeter(sdf, P, pas * 0.5);
    const ao = occlusion(sdf, P, N, { pas: pas * 3, n: 5, force: 1, etalon: true, ...(lot.occlusion ?? piece.occlusion ?? {}) });
    const teinte = lot.couleur ?? piece.couleur ?? def.couleur;
    const C = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      const c = typeof teinte === 'function' ? teinte([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], [N[i * 3], N[i * 3 + 1], N[i * 3 + 2]]) : hex(teinte);
      for (let q = 0; q < 3; q++) C[i * 4 + q] = Math.round(Math.max(0, Math.min(1, c[q])) * 255);
      C[i * 4 + 3] = Math.round(ao[i] * 255);
    }
    lots.push({ id: piece.id, m: piece.matiere, os: lot.os ?? piece.os ?? def.os, P, N, C, idx, n });
    total += idx.length / 3;
    if (process.env.DETAIL) console.log(`${piece.id} : ${idx.length / 3} triangles, ${((Date.now() - t1) / 1000).toFixed(1)} s`);
  }
// Assemblage : un seul maillage, chaque lot garde sa part des indices.
const n = lots.reduce((s, l) => s + l.n, 0);
const ni = lots.reduce((s, l) => s + l.idx.length, 0);
const positions = new Float32Array(n * 3);
const normales = new Float32Array(n * 3);
const couleurs = new Uint8Array(n * 4);
const indices = new Uint32Array(ni);
const osNoms = [...new Set(lots.map((l) => l.os))];
const si = new Uint8Array(n * 4);
const sw = new Uint8Array(n * 4);
const pieces = [];
let v = 0;
let d = 0;
for (const l of lots) {
  positions.set(l.P, v * 3);
  normales.set(l.N, v * 3);
  couleurs.set(l.C, v * 4);
  for (let i = 0; i < l.n; i++) {
    si[(v + i) * 4] = osNoms.indexOf(l.os);
    sw[(v + i) * 4] = 255;
  }
  for (let i = 0; i < l.idx.length; i++) indices[d + i] = l.idx[i] + v;
  pieces.push({ id: l.id, os: l.os, d, n: l.idx.length, ...(l.m ? { m: l.m } : {}) });
  v += l.n;
  d += l.idx.length;
}
const taille = ecrire(resolve(racine, `public/modeles/animaux/${nom}.bin`), { positions, normales, couleurs, si, sw, indices, os: osNoms, plus: { pieces } });
console.log(`${nom}.bin : ${def.pieces.length} pièces, ${n} sommets, ${total} triangles, ${(taille / 1024).toFixed(0)} Ko, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
