// Génère le maillage d'un animal sculpté : node scripts/sculpture/generer.mjs cheval [pas_mm]
// Lit src/lab-engine/web/svt3d/sculpture/<animal>.js, écrit public/modeles/animaux/<animal>.bin.
// Format (petit-boutiste) : « SYMA », version (u32), longueur de l'en-tête JSON (u32), JSON,
// puis des flux compressés par meshoptimizer, chacun précédé de sa longueur (u32) et aligné sur 4 :
// positions (u16 × 4, quantifiées dans la boîte), normales (i8 × 4), couleur sRGB + occlusion
// (u8 × 4), os (u8 × 4), poids (u8 × 4), indices.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { scene } from '../../src/lab-engine/web/svt3d/sculpture/sdf.js';
import { grille, surfaceNets, projeter, occlusion, influences } from './maillage.mjs';

const ici = dirname(fileURLToPath(import.meta.url));
const racine = resolve(ici, '../..');
const nom = process.argv[2];
if (!nom) throw new Error('usage : generer.mjs <animal>');
const def = (await import(pathToFileURL(resolve(racine, `src/lab-engine/web/svt3d/sculpture/${nom}.js`)).href)).default;
const pas = (Number(process.argv[3]) || def.pas) / 1000;
const t0 = Date.now();
const sdf = scene(def.formes());
const boite = sdf.boite();
const G = grille(sdf, boite, pas);
console.log(`grille ${G.nx}×${G.ny}×${G.nz}, ${G.exacts} points exacts, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
let { positions, indices } = surfaceNets(G);
console.log(`surface : ${positions.length / 3} sommets, ${indices.length / 3} triangles`);
projeter(sdf, positions, pas);
// Pièce posée sur un autre maillage (ailes repliées sur le corps) : triangles cachés dedans retirés.
if (def.occulteurs && def.cacher !== false) {
  const dedans = scene(def.occulteurs());
  const cache = new Uint8Array(positions.length / 3);
  for (let i = 0; i < cache.length; i++) cache[i] = dedans.d(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]) < -(def.enfoui ?? 0.0006) ? 1 : 0;
  const garde = [];
  for (let t = 0; t < indices.length; t += 3) if (!(cache[indices[t]] && cache[indices[t + 1]] && cache[indices[t + 2]])) garde.push(indices[t], indices[t + 1], indices[t + 2]);
  indices = Uint32Array.from(garde);
  console.log(`cachés retirés : ${indices.length / 3} triangles gardés`);
}

await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;
if (def.triangles && indices.length / 3 > def.triangles) {
  let s;
  let err;
  if (def.poidsCouleur) {
    // Petits animaux aux motifs fins (taches, bords clairs) : la simplification tient compte des
    // couleurs du maillage dense (sans les matières), sinon les taches deviennent des triangles.
    const nd = projeter(sdf, positions, pas * 0.5);
    const nv = positions.length / 3;
    const cols = new Float32Array(nv * 3);
    for (let i = 0; i < nv; i++) {
      const c = def.couleur([positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]], {}, [nd[i * 3], nd[i * 3 + 1], nd[i * 3 + 2]]);
      cols.set(c.slice(0, 3), i * 3);
    }
    MeshoptSimplifier.useExperimentalFeatures = true;
    const w = def.poidsCouleur;
    [s, err] = MeshoptSimplifier.simplifyWithAttributes(indices, positions, 3, cols, 3, [w, w, w], null, def.triangles * 3, def.erreur ?? 0.0015);
  } else [s, err] = MeshoptSimplifier.simplify(indices, positions, 3, def.triangles * 3, def.erreur ?? 0.0015, []);
  indices = s;
  console.log(`simplifié : ${indices.length / 3} triangles (erreur ${err.toFixed(5)})`);
}
// Ordre optimisé pour la carte graphique et la compression, sommets inutiles retirés.
const [remap, n] = MeshoptEncoder.reorderMesh(indices, true, true);
const P = new Float32Array(n * 3);
for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) P.set(positions.subarray(i * 3, i * 3 + 3), remap[i] * 3);
positions = P;
const normales = projeter(sdf, positions, pas * 0.5);
// Occlusion : l'animal lui-même, plus d'éventuelles formes voisines (le corps sous une aile repliée).
const voisins = def.occulteurs ? scene(def.occulteurs()) : null;
const sdfOmbre = voisins ? { d: (x, y, z) => Math.min(sdf.d(x, y, z), voisins.d(x, y, z)) } : sdf;
const ao = occlusion(sdfOmbre, positions, normales, def.occlusion ?? {});
const { si, sw, mats } = influences(sdf.elements, positions, def.os, def.matieres, def.influences ?? {});

// Couleurs (sRGB 0..1) données par l'animal.
const couleurs = new Uint8Array(n * 4);
const poidsMat = {};
for (let i = 0; i < n; i++) {
  for (let m = 0; m < def.matieres.length; m++) poidsMat[def.matieres[m]] = mats[m][i];
  const p = [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
  const nn = [normales[i * 3], normales[i * 3 + 1], normales[i * 3 + 2]];
  const c = def.couleur(p, poidsMat, nn);
  couleurs[i * 4] = Math.round(Math.max(0, Math.min(1, c[0])) * 255);
  couleurs[i * 4 + 1] = Math.round(Math.max(0, Math.min(1, c[1])) * 255);
  couleurs[i * 4 + 2] = Math.round(Math.max(0, Math.min(1, c[2])) * 255);
  couleurs[i * 4 + 3] = Math.round(ao[i] * 255);
}

// Quantification.
const min = [Infinity, Infinity, Infinity];
const max = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < n; i++)
  for (let q = 0; q < 3; q++) {
    min[q] = Math.min(min[q], positions[i * 3 + q]);
    max[q] = Math.max(max[q], positions[i * 3 + q]);
  }
const qpos = new Uint16Array(n * 4);
const qnor = new Int8Array(n * 4);
for (let i = 0; i < n; i++)
  for (let q = 0; q < 3; q++) {
    qpos[i * 4 + q] = Math.round(((positions[i * 3 + q] - min[q]) / (max[q] - min[q])) * 65535);
    qnor[i * 4 + q] = Math.round(normales[i * 3 + q] * 127);
  }
const flux = [
  MeshoptEncoder.encodeVertexBuffer(new Uint8Array(qpos.buffer), n, 8),
  MeshoptEncoder.encodeVertexBuffer(new Uint8Array(qnor.buffer), n, 4),
  MeshoptEncoder.encodeVertexBuffer(couleurs, n, 4),
  MeshoptEncoder.encodeVertexBuffer(si, n, 4),
  MeshoptEncoder.encodeVertexBuffer(sw, n, 4),
  MeshoptEncoder.encodeIndexBuffer(new Uint8Array(indices.buffer), indices.length, 4),
];
const entete = Buffer.from(JSON.stringify({ n, ni: indices.length, min, max, os: def.os }));
const morceaux = [Buffer.from('SYMA'), u32(1), u32(entete.length), entete, pad(entete.length)];
for (const f of flux) morceaux.push(u32(f.length), Buffer.from(f), pad(f.length));
const sortie = resolve(racine, `public/modeles/animaux/${nom}.bin`);
mkdirSync(dirname(sortie), { recursive: true });
const tout = Buffer.concat(morceaux);
writeFileSync(sortie, tout);
console.log(`${nom}.bin : ${n} sommets, ${indices.length / 3} triangles, ${(tout.length / 1024).toFixed(0)} Ko, ${((Date.now() - t0) / 1000).toFixed(1)} s`);

function u32(v) {
  const b = Buffer.alloc(4);
  b.writeUInt32LE(v);
  return b;
}
function pad(l) {
  return Buffer.alloc((4 - (l % 4)) % 4);
}
