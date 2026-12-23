// Pièces d'une fleur de flamboyant (Delonix regia) et d'une fleur de gombo, calculées : pétales à
// onglet et bord froissé, étendard blanc tacheté, sépales, étamines, pistil. 1 unité = 10 cm.
// Repère d'une pièce : attachée à l'origine, elle s'éloigne de l'axe de la fleur vers +x, +y vers le haut.
import * as THREE from 'three';
import { alea, fbm2, lisse, perlin2 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { corps } from '../svt3d/geometrie';
import { fabriquer, rgb } from '../svt3d/textures';

const RAD = Math.PI / 180;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** Ligne médiane : angle (degrés au-dessus de l'horizontale) le long de la pièce. */
function mediane(angles, longueur, n = 48, depart = [0.02, 0.0]) {
  const pts = [];
  let [x, y] = depart;
  for (let i = 0; i <= n; i++) {
    const v = i / n;
    const u = v * (angles.length - 1);
    const k = Math.min(angles.length - 2, Math.floor(u));
    const f = u - k;
    const a = (angles[k] + (angles[k + 1] - angles[k]) * f * f * (3 - 2 * f)) * RAD;
    pts.push([x, y, a]);
    x += (Math.cos(a) * longueur) / n;
    y += (Math.sin(a) * longueur) / n;
  }
  return pts;
}
/** Lame souple : largeur w(v), ondulation des bords, creux en gouttière. */
function lame({ angles, longueur, w, ride = 0, creux = 0, graine = 1, segL = 40, segW = 18, depart, fane = 0 }) {
  const m = mediane(angles, longueur, segL, depart);
  const pos = [];
  const uv = [];
  for (let i = 0; i <= segL; i++) {
    const v = i / segL;
    const [mx, my, a] = m[i];
    const demi = w(v) / 2;
    for (let j = 0; j <= segW; j++) {
      const u = (j / segW) * 2 - 1;
      const bord = Math.abs(u) ** 2.4;
      const o = ride * lisse(0.3, 0.6, v) * (bord * Math.sin(v * 27 + u * 3 + graine * 2.1) * 0.6 + bord * Math.sin(v * 51 + graine) * 0.35 + 0.55 * (fbm2(u * 2.2 + graine * 7, v * 5, { octaves: 3 }) - 0.5));
      const h = o + creux * u * u * demi + fane * 0.09 * Math.sin(u * 7 + v * 9 + graine) * lisse(0.2, 0.7, v);
      pos.push(mx - Math.sin(a) * h, my + Math.cos(a) * h, u * demi * (1 - 0.35 * fane * lisse(0.2, 0.8, v)));
      uv.push((u + 1) / 2, v);
    }
  }
  const idx = [];
  for (let i = 0; i < segL; i++)
    for (let j = 0; j < segW; j++) {
      const a = i * (segW + 1) + j;
      idx.push(a, a + 1, a + segW + 1, a + 1, a + segW + 2, a + segW + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const rond = (a, b, max) => (v) => {
  // Onglet étroit jusqu'à a, puis limbe arrondi.
  const t = (v - a) / (1 - a);
  const limbe = t <= 0 ? 0 : max * Math.sqrt(Math.max(0, 1 - (2 * t ** 0.82 - 1) ** 2)) * (1 - 0.06 * Math.max(0, 1 - Math.abs(t - 1) * 9));
  return Math.max(b * (1 - 0.3 * Math.min(1, v / a)) * (v < 0.97 ? 1 : 0.2), limbe);
};
export const petale = (graine = 1, fane = 0, fin = true) => lame({ angles: fane ? [66, 48, 4, -46] : [64, 38, 6, -16], longueur: 0.6, w: rond(0.3, 0.032, 0.4), ride: 0.05, creux: 0.24, graine, fane, segL: fin ? 44 : 14, segW: fin ? 22 : 7 });
export const etendard = (fane = 0, fin = true) => lame({ angles: fane ? [78, 66, 40, -10] : [80, 74, 58, 26], longueur: 0.58, w: rond(0.36, 0.045, 0.34), ride: 0.055, creux: 0.42, graine: 5, fane, segL: fin ? 44 : 14, segW: fin ? 22 : 7 });
export const sepale = (fin = true) => lame({ angles: [30, 6, -16, -24], longueur: 0.27, w: (v) => 0.1 * (1 - v ** 3.4) * (0.82 + 0.18 * Math.sin(Math.PI * v)) + 0.002, creux: 0.34, segL: fin ? 18 : 6, segW: fin ? 8 : 4, depart: [0.03, -0.01] });

/** Étamine n° i : filet arqué et rose à la base, anthère à deux loges au bout. */
export function etamine(i, fin = true) {
  const r = alea(20 + i);
  const L = 0.38 + r() * 0.09;
  const m = mediane([64 - (i % 2) * 14, 58 - (i % 2) * 12, 74, 102], L, 14, [0.022, 0.01]).map(([x, y]) => [x, y, (r() - 0.5) * 0.004]);
  const bout = m[m.length - 1];
  const filet = tube(m.map((p) => [p[0], p[1], p[2]]), 0.0088, 0.0042, fin ? 10 : 5, fin ? 28 : 8);
  return { filet, bout, incline: r() * 0.9 - 0.45 };
}
/** Anthère : deux loges séparées par un sillon, fendues, saupoudrées de pollen. */
export function anthere(fin = true) {
  const g = new THREE.SphereGeometry(1, fin ? 28 : 8, fin ? 20 : 6);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  const brun = new THREE.Color('#7a3420');
  const jaune = new THREE.Color('#e8b32c');
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const sillon = 1 - 0.42 * Math.exp(-((z / 0.2) ** 2)) * (y > -0.2 ? 1 : 0.5);
    p.setXYZ(i, x * 0.029, y * 0.0125 * sillon + 0.004, z * 0.0145 * (0.9 + 0.1 * Math.cos(x * 3)));
    const poudre = lisse(0.15, 0.75, y + 0.5 * perlin2(x * 9 + 3, z * 9));
    c.copy(brun).lerp(jaune, poudre * 0.95);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

export const OVAIRE = { long: 0.2, haut: 0.03, large: 0.018 };
/** Pistil dressé le long de +y : ovaire velouté en bas, style arqué, stigmate au bout. */
export function pistil(fin = true) {
  const o = OVAIRE;
  const ax = [[0, 0.0], [0.0, 0.05], [0.004, 0.12], [0.012, 0.2]];
  const ovaire = corps({
    points: ax.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    rayons: (t) => {
      const e = Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.86)) ** 0.7;
      return [o.large * (0.28 + 0.72 * e), o.haut * (0.22 + 0.78 * e)];
    },
    segments: fin ? 28 : 8,
    radial: fin ? 18 : 6,
    haut: [1, 0, 0],
  });
  const style = [[0.012, 0.19, 0], [0.026, 0.27, 0], [0.032, 0.34, 0], [0.024, 0.42, 0], [0.004, 0.475, 0]];
  const bout = style[style.length - 1];
  const s = new THREE.SphereGeometry(0.0115, fin ? 20 : 6, fin ? 14 : 5);
  s.scale(1, 0.6, 1);
  s.translate(...bout);
  return { ovaire, style: tube(style, 0.0085, 0.0052, fin ? 10 : 5, fin ? 28 : 8), stigmate: s, bout };
}

// ——— Matières ————————————————————————————————————————————————————————————————————————————————

const R = { vif: rgb('#c8180c'), sombre: rgb('#7d0a08'), orange: rgb('#de3a14'), blanc: rgb('#fbeedd'), jaune: rgb('#f4c842'), tache: rgb('#c5281a') };
/** Pétale écarlate : veines en éventail, base plus sombre. v = 0 en haut de l'image, au bout du pétale. */
export const texPetale = () =>
  fabriquer(
    'petale-flamboyant',
    (u, v0, o) => {
      const v = 1 - v0;
      const x = (u - 0.5) * 2;
      const veine = Math.abs(Math.sin(x * 19 * (1.15 - 0.4 * v) + 1.4 * perlin2(u * 5, v * 6)));
      const fine = lisse(0.16, 0.0, veine) * lisse(0.2, 0.5, v) * (1 - 0.5 * v);
      const n = fbm2(u * 9, v * 9, { octaves: 4 });
      let c = mix(R.vif, R.orange, 0.35 * lisse(0.55, 1, v) + 0.35 * (n - 0.5));
      c = mix(c, R.sombre, 0.55 * fine + 0.45 * lisse(0.42, 0.2, v));
      c = mix(c, R.jaune, 0.5 * lisse(0.12, 0.0, v));
      o.c = c;
      o.h = 0.5 - 0.35 * fine + 0.35 * fbm2(u * 26, v * 22, { octaves: 3 });
      o.r = 0.52 + 0.2 * n;
    },
    { repeter: false, relief: 1.6 },
  );
/** Étendard : crème, jaune au centre, taches et stries rouges. */
export const texEtendard = () =>
  fabriquer(
    'etendard-flamboyant',
    (u, v0, o) => {
      const v = 1 - v0;
      const x = (u - 0.5) * 2;
      const n = fbm2(u * 9 + 4, v * 9, { octaves: 4 });
      const veine = Math.abs(Math.sin(x * 17 + 1.8 * perlin2(u * 6, v * 7)));
      let c = mix(R.blanc, R.jaune, lisse(0.8, 0.1, Math.abs(x)) * lisse(1.05, 0.5, v));
      const bord = lisse(0.55, 0.95, Math.abs(x) + 0.6 * (n - 0.5)) * lisse(0.35, 0.6, v);
      const taches = lisse(0.54, 0.61, fbm2(u * 21, v * 13 + 2, { octaves: 2 })) * lisse(0.3, 0.5, v) * lisse(0.05, 0.5, Math.abs(x) + 0.25);
      c = mix(c, R.tache, Math.min(1, 0.85 * bord + 0.8 * taches + 0.55 * lisse(0.14, 0.0, veine) * lisse(0.25, 0.6, v)));
      c = mix(c, R.tache, 0.35 * lisse(0.4, 0.1, v));
      o.c = c;
      o.h = 0.5 - 0.25 * lisse(0.14, 0, veine) + 0.35 * fbm2(u * 26, v * 22, { octaves: 3 });
      o.r = 0.55;
    },
    { repeter: false, relief: 1.6 },
  );
let mats = null;
/** Matières partagées ; les pétales laissent passer un peu de lumière. */
export function matieres() {
  if (mats) return mats;
  const p = texPetale();
  const e = texEtendard();
  const chair = (o) => new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, sheen: 0.35, sheenRoughness: 0.6, ...o });
  mats = {
    petale: chair({ ...p, emissive: '#ffffff', emissiveMap: p.map, emissiveIntensity: 0.07, sheenColor: new THREE.Color('#c9523a'), normalScale: new THREE.Vector2(0.7, 0.7) }),
    etendard: chair({ ...e, emissive: '#ffffff', emissiveMap: e.map, emissiveIntensity: 0.12, sheenColor: new THREE.Color('#fff2dd'), normalScale: new THREE.Vector2(0.6, 0.6) }),
    calice: chair({ color: '#7f9a3c', roughness: 0.62, side: THREE.BackSide, sheenColor: new THREE.Color('#d8e4a0') }),
    rouge: chair({ color: '#a3231a', roughness: 0.55, side: THREE.FrontSide }),
    filet: chair({ color: '#c92a1c', roughness: 0.42, side: THREE.FrontSide, clearcoat: 0.25 }),
    anthere: chair({ vertexColors: true, roughness: 0.85, side: THREE.FrontSide }),
    ovaire: chair({ color: '#6f9a35', roughness: 0.85, side: THREE.FrontSide, sheen: 1, sheenColor: new THREE.Color('#e4efb4') }),
    style: chair({ color: '#d2683c', roughness: 0.45, side: THREE.FrontSide, clearcoat: 0.25 }),
    stigmate: chair({ color: '#e6d774', roughness: 0.18, side: THREE.FrontSide, clearcoat: 1 }),
    tige: chair({ color: '#7c9440', roughness: 0.7, side: THREE.FrontSide }),
  };
  return mats;
}

// ——— Fleurs entières fusionnées (scènes à plusieurs fleurs) ————————————————————————————————————

const tour = (g, i, n, dec = 0) => g.clone().rotateY(-((i + dec) / n) * Math.PI * 2 + Math.PI / 2);
let entiere = {};
/** { petales, etendard, calice, filets, antheres, ovaire, style, stigmate, bouts, bout } d'une fleur. */
export function fleurEntiere(fin = true, fane = 0) {
  const cle = `${fin}${fane}`;
  if (entiere[cle]) return entiere[cle];
  const s = sepale(fin);
  const pis = pistil(fin);
  const filets = [];
  const ants = [];
  const bouts = [];
  const a = anthere(fin);
  for (let i = 0; i < 10; i++) {
    const e = etamine(i, fin);
    filets.push(tour(e.filet, i, 10, 0.5));
    const an = a.clone().rotateY(e.incline).translate(...e.bout);
    ants.push(tour(an, i, 10, 0.5));
    bouts.push(new THREE.Vector3(...e.bout).applyAxisAngle(new THREE.Vector3(0, 1, 0), -((i + 0.5) / 10) * Math.PI * 2 + Math.PI / 2));
  }
  entiere[cle] = {
    petales: mergeSimple([1, 2, 3, 4].map((i) => tour(petale(i, fane, fin), i, 5))),
    etendard: tour(etendard(fane, fin), 0, 5),
    calice: mergeSimple([0, 1, 2, 3, 4].map((i) => tour(s, i, 5, 0.5))),
    filets: mergeSimple(filets),
    antheres: mergeSimple(ants),
    bouts,
    ...pis,
  };
  return entiere[cle];
}

// ——— Gombo ——————————————————————————————————————————————————————————————————————————————————————

let gombo = null;
export function fleurGombo() {
  if (gombo) return gombo;
  const tex = fabriquer(
    'petale-gombo',
    (u, v0, o) => {
      const v = 1 - v0;
      const x = (u - 0.5) * 2;
      const veine = lisse(0.12, 0, Math.abs(Math.sin(x * 13 * (1.2 - 0.5 * v))));
      let c = mix(rgb('#f2dc6c'), rgb('#e6c640'), fbm2(u * 7, v * 7, { octaves: 3 }));
      c = mix(c, rgb('#cfa92e'), veine * 0.5);
      c = mix(c, rgb('#4a1020'), lisse(0.36, 0.24, v + 0.05 * Math.sin(x * 22)));
      o.c = c;
      o.h = 0.5 - 0.3 * veine;
      o.r = 0.6;
    },
    { repeter: false, relief: 1.4 },
  );
  const p = [0, 1, 2, 3, 4].map((i) => tour(lame({ angles: [48, 40, 22, 2], longueur: 0.44, w: rond(0.02, 0.05, 0.46), ride: 0.02, creux: 0.2, graine: i + 11 }), i, 5).rotateX(0.02));
  const r = alea(3);
  const pts = [];
  const col = [];
  for (let i = 0; i < 46; i++) {
    const y = 0.06 + (i / 46) * 0.13;
    const a = i * 2.4;
    const g = new THREE.SphereGeometry(0.0095 + r() * 0.002, 10, 8);
    g.translate(Math.cos(a) * 0.028, y, Math.sin(a) * 0.028);
    pts.push(g);
  }
  col.push(tube([[0, 0, 0], [0, 0.1, 0], [0, 0.2, 0]], 0.019, 0.011, 12, 12));
  const st = Array.from({ length: 6 }, (_, i) => new THREE.SphereGeometry(0.013, 14, 10).translate(Math.cos(i * 1.047) * 0.018, 0.216, Math.sin(i * 1.047) * 0.018));
  gombo = {
    petales: mergeSimple(p),
    matPetale: new THREE.MeshPhysicalMaterial({ ...tex, side: THREE.DoubleSide, sheen: 0.4, roughness: 0.6, emissive: '#ffffff', emissiveMap: tex.map, emissiveIntensity: 0.14 }),
    colonne: mergeSimple(col),
    antheres: mergeSimple(pts),
    stigmate: mergeSimple(st),
    bouts: Array.from({ length: 10 }, (_, i) => new THREE.Vector3(Math.cos(i * 2.4) * 0.032, 0.08 + i * 0.011, Math.sin(i * 2.4) * 0.032)),
    bout: [0, 0.225, 0],
  };
  return gombo;
}
