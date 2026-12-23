// Formes de la fougère, de la mousse, du sporange, du prothalle et des gamètes, calculées sur le site.
import * as THREE from 'three';
import { alea, fbm2, fbm3, lisse, worley2 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { feuille } from '../svt3d/geometrie';
import { peindre } from '../respiration/flux3d';
import { fabriquer, rgb } from '../svt3d/textures';

const V = (p) => new THREE.Vector3(...p);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// ——— Fronde ————————————————————————————————————————————————————————————————————————————————————————
/** Longueur relative de la penne à la hauteur v de la fronde. */
export const enveloppe = (v) => (0.55 + 0.45 * lisse(0, 0.22, v)) * (1 - 0.97 * lisse(0.42, 1.02, v)) + 0.02;
/** Une penne de longueur 1 vers +z, découpée en lobes ; face supérieure vers +y. */
export function penne({ lobes = 11, fin = false } = {}) {
  const gs = [tube([[0, 0.004, 0], [0, 0.0, 0.5], [0, -0.05, 1]], 0.012, 0.004, 5, 10)];
  for (let i = 0; i < lobes; i++) {
    const v = (i + 0.6) / (lobes + 0.4);
    const w = (0.2 * (1 - v) ** 0.5 + 0.035) * (0.9 + 0.1 * lisse(0, 0.1, v));
    for (const s of [1, -1]) {
      const g = feuille({ longueur: w, largeur: 0.098, forme: 'ovale', courbure: 0.16, pli: 0.12, segL: fin ? 6 : 3, segW: fin ? 4 : 2 });
      g.rotateY(s * 1.18);
      g.translate(0, -0.05 * v * v, v);
      gs.push(g);
    }
  }
  // Bout de la penne.
  gs.push(feuille({ longueur: 0.1, largeur: 0.05, segL: 3, segW: 2 }).translate(0, -0.05, 0.95));
  // Limbe continu le long de la nervure : les lobes ne sont pas séparés jusqu'à elle.
  const l = feuille({ longueur: 1.0, largeur: 0.15, forme: 'lancette', courbure: 0.05, pli: 0.06, segL: 10, segW: 2 });
  gs.push(l);
  return mergeSimple(gs);
}
/** Sores de la même penne : deux rangées de petits amas sous chaque lobe. */
export function soresPenne({ lobes = 11 } = {}) {
  const gs = [];
  const dome = new THREE.SphereGeometry(1, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI);
  for (let i = 0; i < lobes - 1; i++) {
    const v = (i + 0.6) / (lobes + 0.4);
    const w = 0.2 * (1 - v) ** 0.5 + 0.035;
    for (const s of [1, -1])
      for (let k = 0; k < 3; k++)
        for (const c of [1, -1]) {
          const t = 0.36 + k * 0.2;
          const g = dome.clone().scale(0.0115, 0.009, 0.0115);
          g.translate(c * 0.021 * (1 - 0.4 * t), -0.16 * t * t * w - 0.001, t * w);
          g.rotateY(s * 1.18);
          g.translate(0, -0.05 * v * v, v);
          gs.push(g);
        }
  }
  dome.dispose();
  return mergeSimple(gs);
}
/**
 * Fronde : courbe du rachis et matrices des pennes. `points` : axe ; `L` : longueur des plus grandes
 * pennes ; `n` : nombre de paires ; `nu` : part du pied sans penne ; `haut` : dessus de la fronde.
 */
export function fronde({ points, L = 1.4, n = 20, nu = 0.24, haut = [0, 1, 0], graine = 1, retombe = 0.18 }) {
  const c = new THREE.CatmullRomCurve3(points.map(V), false, 'centripetal');
  const r = alea(graine);
  const m = [];
  const M = new THREE.Matrix4();
  const X = new THREE.Vector3();
  const up = V(haut);
  for (let i = 0; i < n; i++)
    for (const s of [1, -1]) {
      const v = (i + 0.3 + (s > 0 ? 0 : 0.35)) / n;
      const u = nu + (1 - nu) * v * 0.985;
      const p = c.getPointAt(u);
      const t = c.getTangentAt(u);
      const lat = new THREE.Vector3().crossVectors(t, up).normalize().multiplyScalar(s);
      const y = new THREE.Vector3().crossVectors(lat, t).multiplyScalar(s).normalize();
      const z = lat.clone().multiplyScalar(0.95).addScaledVector(t, 0.34 + 0.25 * v).addScaledVector(y, -retombe + 0.08 * (r() - 0.5)).normalize();
      X.crossVectors(y, z).normalize();
      const k = L * enveloppe(v) * (0.95 + 0.1 * r());
      const w = Math.max(k, L * 0.24);
      M.makeBasis(X, new THREE.Vector3().crossVectors(z, X), z).scale(new THREE.Vector3(w * 0.92, w, k)).setPosition(p);
      m.push(M.clone());
    }
  return { matrices: m, rachis: tube(points, 0.05, 0.012, 9, 40) };
}
/** Crosse : tige dressée, enroulée au sommet, couverte d'écailles. */
export function crosse({ h = 1.6, r = 0.05, tours = 2.1, R = 0.24, graine = 1 }) {
  const pts = [];
  for (let i = 0; i <= 6; i++) pts.push([0.05 * Math.sin((i / 6) * 2), (h * i) / 6, 0]);
  const cx = R;
  for (let i = 1; i <= 40; i++) {
    const t = i / 40;
    const a = Math.PI - t * tours * Math.PI * 2;
    const q = R * (1 - 0.82 * t);
    pts.push([pts[6][0] + cx + Math.cos(a) * q - (R - R) * t, h + Math.sin(a) * q * 1.0, 0.03 * t]);
  }
  const g = [tube(pts, r, r * 0.55, 12, 150)];
  const c = new THREE.CatmullRomCurve3(pts.map(V));
  const al = alea(graine);
  for (let i = 0; i < 170; i++) {
    const u = al();
    const p = c.getPointAt(u);
    const a = al() * 6.28;
    const e = feuille({ longueur: 0.09, largeur: 0.022, segL: 2, segW: 1 });
    e.rotateX(-0.5 - al() * 0.7);
    e.rotateY(a);
    e.translate(p.x + Math.sin(a) * r * 0.8, p.y, p.z + Math.cos(a) * r * 0.8);
    g.push(e);
  }
  return peindre(mergeSimple(g), (x, y, z) => new THREE.Color('#8bb04a').lerp(new THREE.Color('#8a6032'), lisse(0.4, 0.65, fbm3(x * 9, y * 9, z * 9) * 0.6 + 0.5 * al())));
}

// ——— Mousse ————————————————————————————————————————————————————————————————————————————————————————
/** Petite tige de mousse, hauteur 1. */
export function brinMousse() {
  const gs = [];
  for (let i = 0; i < 16; i++) {
    const v = i / 16;
    const g = feuille({ longueur: 0.36 * (1 - 0.35 * v), largeur: 0.1, courbure: 0.25, segL: 2, segW: 1 });
    g.rotateX(-0.5 - v * 0.55);
    g.rotateY(i * 2.4);
    g.translate(0, 0.12 + v * 0.75, 0);
    gs.push(g);
  }
  return mergeSimple(gs);
}
/** Filament et capsule de mousse, hauteur 1. */
export function capsuleMousse() {
  const soie = tube([[0, 0, 0], [0.03, 0.45, 0], [0, 0.8, 0.02], [0.05, 0.9, 0.03]], 0.014, 0.012, 6, 16);
  const c = new THREE.SphereGeometry(0.07, 14, 12).scale(0.8, 1.5, 0.8).rotateZ(-0.9).translate(0.12, 0.93, 0.03);
  const bec = new THREE.ConeGeometry(0.045, 0.1, 12).rotateZ(-0.9 - Math.PI / 2 + Math.PI / 2 - 0.0).translate(0.2, 0.99, 0.03);
  return peindre(mergeSimple([soie, c, bec]), (x, y) => (y > 0.84 ? new THREE.Color(x > 0.17 ? '#7a3f1c' : '#b06a2c') : new THREE.Color('#b0522c')));
}

// ——— Sporange (rayon 1) ————————————————————————————————————————————————————————————————————————————
const EP = 0.6;
/** Moitié de capsule : `dessus` ou dessous ; la bouche est vers +x, la charnière vers −x. */
export function demiCapsule(dessus) {
  const g = new THREE.SphereGeometry(1, 26, 10, 0, Math.PI * 2, dessus ? 0 : Math.PI / 2, Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k = 1 + 0.03 * fbm3(x * 4, y * 4, z * 4);
    p.setXYZ(i, x * k, y * k, z * EP * k);
  }
  g.computeVertexNormals();
  return peindre(g, (x, y, z) => new THREE.Color('#d99a4e').lerp(new THREE.Color('#a86428'), fbm3(x * 5 + 2, y * 5, z * 5)));
}
/** Anneau : cellules à parois épaisses, de l'angle a0 à a1 (degrés, 0 = bouche). */
export function anneau(a0, a1, n) {
  const gs = [];
  for (let i = 0; i < n; i++) {
    const a = ((a0 + ((a1 - a0) * (i + 0.5)) / n) * Math.PI) / 180;
    const l = (((a1 - a0) / n) * Math.PI) / 180;
    const c = new THREE.SphereGeometry(1, 10, 8).scale(0.13, l * 0.62, 0.23);
    c.rotateZ(a).translate(Math.cos(a) * 1.03, Math.sin(a) * 1.03, 0);
    const paroi = new THREE.BoxGeometry(0.2, 0.05, 0.4).rotateZ(a - l / 2).translate(Math.cos(a - l / 2) * 1.05, Math.sin(a - l / 2) * 1.05, 0);
    gs.push(peindre(c, () => new THREE.Color('#e08a34')), peindre(paroi, () => new THREE.Color('#5a2408')));
  }
  return mergeSimple(gs);
}

// ——— Prothalle ——————————————————————————————————————————————————————————————————————————————————————
/** Rayon du cœur dans la direction a (0 = échancrure, vers +z), pour une largeur totale de 2. */
export const rayonCoeur = (a, forme = 1) => {
  const x = Math.atan2(Math.sin(a), Math.cos(a));
  return (1 - 0.6 * forme * Math.exp(-((x / 0.42) ** 2))) * (1 - 0.22 * (1 - Math.cos(x)) * 0.5) + 0.12 * forme * Math.exp(-(((Math.abs(x) - 0.75) / 0.45) ** 2));
};
export const surfaceCoeur = (a, f, forme = 1) => {
  const r = rayonCoeur(a, forme) * f;
  const y = 0.05 + 0.13 * f ** 2.4 * (0.6 + 0.6 * Math.sin(a * 5 + 1)) + 0.05 * Math.exp(-(((Math.sin(a) * r) / 0.2) ** 2)) * (1 - f);
  return [Math.sin(a) * r, y, Math.cos(a) * r * 1.18];
};
export function prothalle(forme = 1, segA = 96, segR = 14) {
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= segR; i++)
    for (let j = 0; j <= segA; j++) {
      const a = (j / segA) * Math.PI * 2;
      const [x, y, z] = surfaceCoeur(a, i / segR, forme);
      pos.push(x, y, z);
      uv.push(x * 0.5 + 0.5, z * 0.5 + 0.5);
    }
  for (let i = 0; i < segR; i++)
    for (let j = 0; j < segA; j++) {
      const a = i * (segA + 1) + j;
      idx.push(a, a + segA + 1, a + 1, a + 1, a + segA + 1, a + segA + 2);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** Tissu d'une seule couche de cellules : parois claires, grains de chlorophylle. */
export const texCellules = (n = 26) =>
  fabriquer(
    `prothalle-${n}`,
    (u, v, o) => {
      const [d1, d2, id] = worley2(u * n, v * n, n, 4);
      const paroi = lisse(0.1, 0.02, d2 - d1);
      const [g1] = worley2(u * n * 5, v * n * 5, n * 5, 9);
      let c = mix(rgb('#8cc63f'), rgb('#6aa82c'), id);
      c = mix(c, rgb('#2f7a1c'), lisse(0.42, 0.2, g1) * 0.75 * (1 - paroi));
      c = mix(c, rgb('#dff0a8'), paroi * 0.8);
      o.c = c;
      o.h = 0.5 + 0.4 * lisse(0, 0.4, d2 - d1);
      o.r = 0.35 + 0.1 * fbm2(u * 9, v * 9, { octaves: 2 });
    },
    { relief: 1.6 },
  );
/** Petite fronde d'une jeune fougère, hauteur 1 : 0 = éventail à deux lobes, 1 ou 2 = plus découpée. */
export function petiteFronde(age = 0) {
  const gs = [age === 0 ? tube([[0, 0, 0], [0.03, 0.3, 0.02], [0, 0.66, 0.1]], 0.02, 0.012, 7, 16) : tube([[0, 0, 0], [0.02, 0.3, 0.02], [0, 0.62, 0.1], [0, 0.96, 0.26]], 0.017, 0.005, 7, 16)];
  if (age === 0)
    for (const s of [-1, 0, 1]) gs.push(feuille({ longueur: 0.44, largeur: 0.27, courbure: 0.25, segL: 8, segW: 4 }).rotateY(s * 0.62).rotateX(-0.62).translate(0, 0.65, 0.1));
  else {
    const n = 4 + age * 3;
    for (let i = 0; i < n; i++)
      for (const s of [1, -1]) {
        const v = 0.36 + (0.62 * i) / n;
        const l = 0.3 * (1 - 0.8 * ((i + 0.5) / n) ** 1.6) + 0.03;
        gs.push(feuille({ longueur: l, largeur: 0.11 + 0.03 / age, courbure: 0.22, segL: 5, segW: 3 }).rotateX(-0.25).rotateY(s * 1.3).translate(0, v * 0.98, 0.26 * lisse(0.3, 1, v)));
      }
  }
  return mergeSimple(gs);
}
/** Anthérozoïde : corps en tire-bouchon et touffe de flagelles, longueur ≈ 1, tête vers +x. */
export function antherozoide() {
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const a = t * Math.PI * 2 * 2.6;
    const r = 0.05 + 0.17 * (1 - t) ** 0.8;
    pts.push([-0.42 + t * 0.8, Math.cos(a) * r, Math.sin(a) * r]);
  }
  const gs = [tube(pts, 0.085, 0.02, 9, 90)];
  const c = new THREE.CatmullRomCurve3(pts.map(V));
  const r = alea(6);
  for (let i = 0; i < 26; i++) {
    const p = c.getPoint(0.5 + 0.48 * (i / 26));
    const a = Math.atan2(p.z, p.y) + (r() - 0.5);
    const o = [Math.cos(a), Math.sin(a)];
    gs.push(tube([p.toArray(), [p.x - 0.1, p.y + o[0] * 0.17, p.z + o[1] * 0.17], [p.x - 0.32, p.y + o[0] * 0.3, p.z + o[1] * 0.3], [p.x - 0.55, p.y + o[0] * 0.28, p.z + o[1] * 0.28]], 0.009, 0.004, 4, 10));
  }
  return mergeSimple(gs);
}
