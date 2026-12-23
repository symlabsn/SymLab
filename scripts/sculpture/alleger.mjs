// Version légère d'un animal déjà sculpté, pour les appareils modestes :
//   node scripts/sculpture/alleger.mjs            (tous les animaux de la liste)
//   node scripts/sculpture/alleger.mjs mouton 5000
// Lit public/modeles/animaux/<nom>.bin, simplifie le maillage en respectant couleurs, normales et
// os, écrit <nom>-leger.bin. À relancer après chaque nouvelle génération d'un animal.
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { LEGERS } from '../../src/lab-engine/web/svt3d/sculpture/legers.js';
import { ecrire } from './ecrire.mjs';

const dossier = resolve(dirname(fileURLToPath(import.meta.url)), '../../public/modeles/animaux');
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
MeshoptSimplifier.useExperimentalFeatures = true;

function lire(nom) {
  const f = readFileSync(resolve(dossier, `${nom}.bin`));
  const lj = f.readUInt32LE(8);
  const h = JSON.parse(f.subarray(12, 12 + lj).toString());
  let o = 12 + lj + ((4 - (lj % 4)) % 4);
  const flux = () => {
    const l = f.readUInt32LE(o);
    const b = new Uint8Array(f.subarray(o + 4, o + 4 + l));
    o += 4 + l + ((4 - (l % 4)) % 4);
    return b;
  };
  const sommets = (taille) => {
    const t = new Uint8Array(h.n * taille);
    MeshoptDecoder.decodeVertexBuffer(t, h.n, taille, flux());
    return t;
  };
  const qp = new Uint16Array(sommets(8).buffer);
  const qn = new Int8Array(sommets(4).buffer);
  const couleurs = sommets(4);
  const si = sommets(4);
  const sw = sommets(4);
  const indices = new Uint32Array(h.ni);
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(indices.buffer), h.ni, 4, flux());
  const positions = new Float32Array(h.n * 3);
  const normales = new Float32Array(h.n * 3);
  for (let i = 0; i < h.n; i++)
    for (let q = 0; q < 3; q++) {
      positions[i * 3 + q] = h.min[q] + (qp[i * 4 + q] / 65535) * (h.max[q] - h.min[q]);
      normales[i * 3 + q] = qn[i * 4 + q] / 127;
    }
  return { ...h, positions, normales, couleurs, si, sw, indices };
}

function alleger(nom, triangles) {
  const m = lire(nom);
  // Attributs suivis par la simplification : couleur, normale et occlusion.
  const attr = new Float32Array(m.n * 7);
  for (let i = 0; i < m.n; i++) {
    for (let q = 0; q < 3; q++) {
      attr[i * 7 + q] = m.couleurs[i * 4 + q] / 255;
      attr[i * 7 + 3 + q] = m.normales[i * 3 + q];
    }
    attr[i * 7 + 6] = m.couleurs[i * 4 + 3] / 255;
  }
  const [s, err] = MeshoptSimplifier.simplifyWithAttributes(m.indices, m.positions, 3, attr, 7, [0.6, 0.6, 0.6, 0.12, 0.12, 0.12, 0.2], null, triangles * 3, 1);
  const indices = Uint32Array.from(s);
  const [remap, n] = MeshoptEncoder.reorderMesh(indices, true, true);
  const trier = (t, k) => {
    const r = new t.constructor(n * k);
    for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) r.set(t.subarray(i * k, i * k + k), remap[i] * k);
    return r;
  };
  const octets = ecrire(resolve(dossier, `${nom}-leger.bin`), { positions: trier(m.positions, 3), normales: trier(m.normales, 3), couleurs: trier(m.couleurs, 4), si: trier(m.si, 4), sw: trier(m.sw, 4), indices, os: m.os });
  console.log(`${nom}-leger : ${m.ni / 3} -> ${indices.length / 3} triangles (erreur ${err.toFixed(4)}), ${(octets / 1024).toFixed(0)} Ko`);
}

const [seul, nb] = process.argv.slice(2);
for (const [nom, t] of Object.entries(LEGERS)) if (!seul || seul === nom) alleger(nom, Number(nb) || t);
