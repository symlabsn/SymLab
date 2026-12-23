// Écrit un maillage sculpté au format lu par src/lab-engine/web/svt3d/sculpture/charger.js.
// Format (petit-boutiste) : « SYMA », version (u32), longueur de l'en-tête JSON (u32), JSON,
// puis des flux compressés par meshoptimizer, chacun précédé de sa longueur (u32) et aligné sur 4 :
// positions (u16 × 4, quantifiées dans la boîte), normales (i8 × 4), couleur sRGB + occlusion
// (u8 × 4), os (u8 × 4), poids (u8 × 4), indices.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { MeshoptEncoder } from 'meshoptimizer';

export function ecrire(sortie, { positions, normales, couleurs, si, sw, indices, os, plus = {} }) {
  const n = positions.length / 3;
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
  const entete = Buffer.from(JSON.stringify({ n, ni: indices.length, min, max, os, ...plus }));
  const morceaux = [Buffer.from('SYMA'), u32(1), u32(entete.length), entete, pad(entete.length)];
  for (const f of flux) morceaux.push(u32(f.length), Buffer.from(f), pad(f.length));
  mkdirSync(dirname(sortie), { recursive: true });
  const tout = Buffer.concat(morceaux);
  writeFileSync(sortie, tout);
  return tout.length;
}

function u32(v) {
  const b = Buffer.alloc(4);
  b.writeUInt32LE(v);
  return b;
}
function pad(l) {
  return Buffer.alloc((4 - (l % 4)) % 4);
}
