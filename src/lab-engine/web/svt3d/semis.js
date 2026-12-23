// Plantes qui poussent, calculées jour après jour : graine et plantule de niébé (radicule, crosse de
// la tigelle, cotylédons soulevés, feuilles simples puis à trois folioles, fleurs, gousses) et
// bouture de tige de manioc (racines, bourgeons, feuilles palmées à pétiole rouge). Chaque
// fonction renvoie des géométries en mètres, refaites quand le jour change : la croissance est
// continue. Tiges, graines et racines d'un côté, feuilles (nervurées, deux faces) de l'autre.
import * as THREE from 'three';
import { alea, perlin3 } from './bruit';

const V3 = THREE.Vector3;
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pente = (a, b, x) => {
  const t = borne((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const teinte = (h) => {
  const c = new THREE.Color(h);
  return [c.r, c.g, c.b];
};
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const HAUT = new V3(0, 1, 0);

const T = {
  ivoire: teinte('#ecdcb6'),
  hile: teinte('#fbf6ea'),
  oeil: teinte('#191210'),
  bouilli: teinte('#a98457'),
  creme: teinte('#f3e8c8'),
  racine: teinte('#f1e6cc'),
  racineAgee: teinte('#d4bb8c'),
  jaune: teinte('#e9d987'),
  tige: teinte('#6f9a3f'),
  tigeAgee: teinte('#55803a'),
  pourpre: teinte('#7c4a55'),
  jeune: teinte('#86b548'),
  vert: teinte('#33702a'),
  carence: teinte('#a3ad4c'),
  sec: teinte('#96753f'),
  cotyle: teinte('#b9c26a'),
  fletri: teinte('#a8813f'),
  petale: teinte('#e9dcf2'),
  etendard: teinte('#a98bd0'),
  gousse: teinte('#6fa044'),
  paille: teinte('#d8bd7a'),
  ecorce: teinte('#97826a'),
  ecorceS: teinte('#64523f'),
  lenticelle: teinte('#c9b79a'),
  bois: teinte('#e6dcb4'),
  moelle: teinte('#fbf7ea'),
  petiole: teinte('#a13c40'),
  pousse: teinte('#8d5a4a'),
  manioc: teinte('#2f6b34'),
  noirci: teinte('#33261c'),
};

/** Accumule des tubes, des lames et des grains dans une seule géométrie colorée. */
class Pate {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.uv = [];
    this.idx = [];
  }
  get n() {
    return this.pos.length / 3;
  }
  /** Tube le long de points : rayon r(t), couleur c(t, angle). */
  tube(pts, r, c, radial = 6, fermer = true) {
    if (pts.length < 2) return;
    const d = new V3();
    const N = new V3();
    const B = new V3();
    const base = this.n;
    let ref = null;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      d.subVectors(b, a);
      if (d.lengthSq() < 1e-14) d.set(0, 1, 0);
      d.normalize();
      if (!ref) {
        ref = Math.abs(d.y) < 0.9 ? HAUT.clone() : new V3(1, 0, 0);
        N.crossVectors(d, ref).normalize();
      } else N.addScaledVector(d, -N.dot(d)).normalize();
      B.crossVectors(d, N);
      const t = i / (pts.length - 1);
      for (let j = 0; j <= radial; j++) {
        const an = (j / radial) * Math.PI * 2;
        const x = Math.cos(an);
        const y = Math.sin(an);
        const R = typeof r === 'function' ? r(t, an) : r;
        const nx = N.x * x + B.x * y;
        const ny = N.y * x + B.y * y;
        const nz = N.z * x + B.z * y;
        this.pos.push(pts[i].x + nx * R, pts[i].y + ny * R, pts[i].z + nz * R);
        this.nor.push(nx, ny, nz);
        const k = typeof c === 'function' ? c(t, an) : c;
        this.col.push(k[0], k[1], k[2]);
        this.uv.push(j / radial, t);
      }
    }
    const w = radial + 1;
    for (let i = 0; i < pts.length - 1; i++)
      for (let j = 0; j < radial; j++) {
        const a = base + i * w + j;
        this.idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
      }
    if (fermer) {
      const p = pts[pts.length - 1];
      const i0 = base + (pts.length - 1) * w;
      const c0 = this.n;
      this.pos.push(p.x, p.y, p.z);
      this.nor.push(d.x, d.y, d.z);
      const k = typeof c === 'function' ? c(1, 0) : c;
      this.col.push(k[0], k[1], k[2]);
      this.uv.push(0.5, 1);
      for (let j = 0; j < radial; j++) this.idx.push(i0 + j, i0 + j + 1, c0);
    }
  }
  /** Grain : sphère déformée. `f(d)` renvoie le point local de la direction d, `c(d)` sa couleur. */
  grain(M, f, c, seg = 14) {
    const base = this.n;
    const L = Math.max(5, Math.round(seg * 0.6));
    const p = new V3();
    const e = 0.02;
    const NM = new THREE.Matrix3().getNormalMatrix(M);
    const a1 = new V3();
    const a2 = new V3();
    const point = (th, ph) => f(new V3(Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph)));
    for (let i = 0; i <= L; i++) {
      const th = (i / L) * Math.PI;
      for (let j = 0; j <= seg; j++) {
        const ph = (j / seg) * Math.PI * 2;
        p.copy(point(th, ph));
        const tt = borne(th, e, Math.PI - e);
        a1.copy(point(tt + e, ph)).sub(point(tt - e, ph));
        a2.copy(point(tt, ph + e)).sub(point(tt, ph - e));
        const n = a1.cross(a2).applyMatrix3(NM).normalize();
        const k = c(new V3(Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph)));
        p.applyMatrix4(M);
        this.pos.push(p.x, p.y, p.z);
        this.nor.push(n.x, n.y, n.z);
        this.col.push(k[0], k[1], k[2]);
        this.uv.push(j / seg, i / L);
      }
    }
    const w = seg + 1;
    for (let i = 0; i < L; i++)
      for (let j = 0; j < seg; j++) {
        const a = base + i * w + j;
        this.idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1);
      }
  }
  /**
   * Lame de feuille : base à l'origine de M, s'allonge vers +z, dessus vers +y. `w(v)` : demi-largeur
   * relative ; `chute` : retombée de la pointe ; `pli` : gouttière le long de la nervure.
   */
  lame(M, { L, l, w, chute = 0.2, pli = 0.18, segL = 7, segW = 4, onde = 0 }, c) {
    const base = this.n;
    const p = new V3();
    const q = (u, v) => {
      const demi = (w(v) * l) / 2;
      const a = v * chute * 1.6;
      const z = chute > 0.01 ? (Math.sin(a) / (chute * 1.6)) * L : v * L;
      const y = chute > 0.01 ? (-(1 - Math.cos(a)) / (chute * 1.6)) * L : 0;
      return p.set(u * demi, y + pli * Math.abs(u) * demi + onde * l * Math.sin(v * 9 + u * 2) * Math.abs(u), z);
    };
    const NM = new THREE.Matrix3().getNormalMatrix(M);
    const a1 = new V3();
    const a2 = new V3();
    for (let i = 0; i <= segL; i++)
      for (let j = 0; j <= segW; j++) {
        const v = i / segL;
        const u = (j / segW) * 2 - 1;
        const vm = borne(v, 0.05, 0.9);
        a1.copy(q(u, vm + 0.04)).sub(q(u, vm - 0.04));
        a2.copy(q(borne(u + 0.3, -1, 1), vm)).sub(q(borne(u - 0.3, -1, 1), vm));
        const n = a1.cross(a2).applyMatrix3(NM).normalize();
        q(u, v).applyMatrix4(M);
        this.pos.push(p.x, p.y, p.z);
        this.nor.push(n.x, n.y, n.z);
        const k = c(u, v);
        this.col.push(k[0], k[1], k[2]);
        this.uv.push((u + 1) / 2, v);
      }
    const W = segW + 1;
    for (let i = 0; i < segL; i++)
      for (let j = 0; j < segW; j++) {
        const a = base + i * W + j;
        this.idx.push(a, a + W, a + 1, a + W, a + W + 1, a + 1);
      }
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    // Souplesse au vent : nulle au sol, 1 vers 70 cm.
    const s = new Float32Array(this.n);
    for (let i = 0; i < s.length; i++) s[i] = borne(this.pos[i * 3 + 1] / 0.7);
    g.setAttribute('aSouple', new THREE.BufferAttribute(s, 1));
    g.setIndex(this.idx);
    return g;
  }
}

/** Deux pâtes : `corps` (tiges, graines, racines) et `limbes` (feuilles, pétales). */
export const pates = () => ({ corps: new Pate(), limbes: new Pate() });

/** Repère : origine P, axe z suivant `dir`, y au plus près du haut (ou de `haut`). */
function repere(P, dir, haut = HAUT) {
  const z = dir.clone().normalize();
  const x = new V3().crossVectors(haut, z);
  if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
  x.normalize();
  const y = new V3().crossVectors(z, x);
  return new THREE.Matrix4().makeBasis(x, y, z).setPosition(P);
}
const dirAz = (az, incl) => new V3(Math.sin(az) * Math.sin(incl), Math.cos(incl), Math.cos(az) * Math.sin(incl));

// ——— Graine de niébé ————————————————————————————————————————————————————————————————————

/** Forme en rein (x : longueur 9 mm, y : le hile est en bas, z : épaisseur). */
export function formeGraine(d, k = 1) {
  const creux = Math.exp(-((d.x / 0.42) ** 2)) * pente(-0.2, -1, d.y) * 0.26;
  const bout = 1 + 0.1 * d.x * (d.y > 0 ? 1 : 0.4);
  return new V3(d.x * 0.0045 * k, d.y * 0.0033 * k * bout * (1 - creux), d.z * 0.0026 * k);
}
function couleurGraine(d, bouilli) {
  // Œil noir autour du hile blanc, dans le creux.
  const r = Math.hypot((d.x - 0.05) / 0.62, d.z / 0.6);
  const bas = d.y < 0 ? 1 : 0;
  let c = bouilli ? T.bouilli : T.ivoire;
  c = mix(c, bouilli ? T.ecorceS : T.oeil, bas * pente(0.95, 0.78, r) * 0.95);
  c = mix(c, T.hile, bas * pente(0.36, 0.28, Math.hypot((d.x - 0.05) / 1.1, d.z / 0.75)));
  return c;
}
/**
 * Graine posée selon M. `gonfle` 0 à 1 ; sèche, sa peau est un peu ridée ; bouillie, elle est
 * brune et craquelée.
 */
export function graine(p, M, { gonfle = 0, bouilli = false, seg = 14 } = {}) {
  const k = 1 + gonfle * 0.28;
  p.corps.grain(
    M,
    (d) => {
      const f = formeGraine(d, k);
      const ride = (1 - gonfle) * 0.03 + (bouilli ? 0.06 : 0);
      return f.multiplyScalar(1 + ride * perlin3(d.x * 5 + 3, d.y * 5, d.z * 5));
    },
    (d) => {
      const c = couleurGraine(d, bouilli);
      return bouilli ? mix(c, T.ecorceS, borne(perlin3(d.x * 4, d.y * 4 + 7, d.z * 4) * 1.4) * 0.5) : c;
    },
    seg,
  );
}
/** Cotylédon : moitié de graine, base à l'origine de M, allongé vers +z, face plate vers -y. */
function cotyledon(p, M, k, c) {
  p.corps.grain(M, (d) => new V3(d.z * 0.0032 * k, Math.max(d.y, -0.06) * 0.0026 * k, (d.x + 0.92) * 0.0047 * k), (d) => mix(c, T.creme, d.y < 0 ? 0.35 : 0), 10);
}

// ——— Racines ———————————————————————————————————————————————————————————————————————————————

/**
 * Racine principale et radicelles. `vitre` : les racines descendent à plat derrière la vitre
 * (plan x-y) ; sinon elles rampent sur le coton (plan x-z) dans une boîte de rayon `boite`.
 */
function racines(p, { origine, longueur, R, r0 = 0.0011, age = 0, vitre = true, az = 0, boite = null, centre = null, demiLargeur = 0.15, poils = 0 }) {
  if (longueur < 0.0008) return;
  const n = Math.max(4, Math.min(22, Math.ceil(longueur / 0.012)));
  const pts = [origine.clone()];
  const dir = vitre ? new V3(Math.sin(az) * 0.4, -1, 0) : new V3(Math.sin(az), -0.25, Math.cos(az));
  for (let i = 1; i <= n; i++) {
    const s = longueur / n;
    if (vitre) {
      // Un point donné de la racine ne bouge plus quand elle s'allonge : le bruit suit la profondeur.
      const y = i * s;
      dir.set(Math.sin(az) * 0.5 * Math.exp(-y * 40) + 0.35 * perlin3(y * 60, R[3] * 9, 1), -1, 0.02 * perlin3(y * 50, R[4] * 9, 5));
    } else {
      const q = pts[i - 1];
      az += 0.35 * perlin3(i * 0.9, R[3] * 11, 2);
      const x = q.x + centre.x + Math.sin(az) * 0.01;
      const z = q.z + centre.z + Math.cos(az) * 0.01;
      if (Math.hypot(x, z) > boite) {
        const tangente = Math.atan2(z, -x);
        az += Math.sin(tangente - az) * 0.9 + 0.5;
      }
      dir.set(Math.sin(az), i < 3 ? -0.5 : 0.02, Math.cos(az));
    }
    dir.normalize();
    const q = pts[i - 1].clone().addScaledVector(dir, s);
    if (!vitre) q.y = Math.max(origine.y - 0.0018, q.y);
    pts.push(q);
  }
  const rr = r0 * (1 + age * 1.1);
  const coul = (t) => mix(mix(T.racineAgee, T.racine, pente(0, 0.6, t) * (1 - age * 0.4) + age * 0.05), T.creme, pente(0.85, 1, t));
  p.corps.tube(pts, (t) => rr * (1 - 0.72 * t) * (t > 0.96 ? 0.6 : 1), coul, 6);
  if (poils) {
    // Manchon de poils absorbants, juste derrière la pointe.
    for (let i = 0; i < 70; i++) {
      const t = 0.35 + 0.5 * R[(i * 3) % 90];
      const f = t * (pts.length - 1);
      const a = pts[Math.floor(f)].clone().lerp(pts[Math.min(pts.length - 1, Math.floor(f) + 1)], f % 1);
      const an = R[(i * 3 + 1) % 90] * Math.PI;
      const h = 0.0012 + 0.0013 * R[(i * 3 + 2) % 90];
      const b = a.clone().add(new V3(Math.cos(an + i) * h, Math.sin(an) * h, Math.sin(an + i) * h));
      p.corps.tube([a, b], (u) => 0.00006 * (1 - 0.6 * u), T.hile, 3, false);
    }
  }
  if (!vitre) return;
  // Radicelles : chacune naît quand la pointe l'a dépassée, puis s'allonge.
  const total = Math.floor(longueur / 0.0095);
  for (let i = 0; i < total; i++) {
    const y = 0.012 + i * 0.0095;
    if (y > longueur - 0.018) break;
    const f = (y / longueur) * n;
    const a = pts[Math.floor(f)].clone().lerp(pts[Math.min(n, Math.floor(f) + 1)], f % 1);
    const cote = i % 2 ? 1 : -1;
    const h = R[(i * 2 + 11) % 90];
    const L = Math.min(demiLargeur * 0.92, (longueur - y) * (0.35 + 0.45 * h));
    if (L < 0.004) continue;
    const m = Math.max(3, Math.min(9, Math.ceil(L / 0.012)));
    const l = [a];
    for (let k = 1; k <= m; k++) {
      const u = k / m;
      const q = l[k - 1].clone();
      q.x += (cote * L) / m;
      q.y -= (L / m) * (0.25 + 0.7 * u * h) + 0.004 * perlin3(q.x * 60, i, 3);
      q.z += 0.0006 * perlin3(q.x * 90, i * 2, 7);
      if (Math.abs(q.x) > demiLargeur) q.x = Math.sign(q.x) * demiLargeur;
      l.push(q);
    }
    p.corps.tube(l, (t) => 0.00055 * (1 + age * 0.5) * (1 - 0.7 * t), T.racine, 4);
    if (L > 0.05)
      for (let k = 2; k < m; k += 2) {
        const b = l[k];
        const s = 0.012 + 0.02 * R[(i + k * 5) % 90];
        const v = k % 4 ? 1 : -1;
        p.corps.tube([b, new V3(b.x + cote * s * 0.5, b.y - s * 0.4 * (v > 0 ? 1 : -0.5), b.z), new V3(b.x + cote * s * 0.7, b.y - s * (v > 0 ? 1 : 0.1), b.z)], (t) => 0.00032 * (1 - 0.6 * t), T.racine, 3);
      }
  }
}

// ——— Niébé ————————————————————————————————————————————————————————————————————————————————

const FOLIOLE = (v) => Math.pow(Math.sin(Math.PI * Math.pow(borne(v * 0.985 + 0.012), 0.72)), 0.85);
const COEUR = (v) => Math.pow(Math.sin(Math.PI * Math.pow(borne(v * 0.96 + 0.035), 0.62)), 0.7);
const LOBE = (v) => Math.pow(Math.sin(Math.PI * Math.pow(borne(v * 0.97 + 0.02), 1.05)), 0.95);

function couleurFeuille({ age, carence, fane, pale }) {
  const vive = mix(T.jeune, T.vert, age);
  const c = mix(mix(mix(vive, T.carence, carence), T.jaune, pale), T.sec, fane);
  return (u, v) => mix(c, T.jeune, 0.12 * v * (1 - fane) + 0.1 * (1 - Math.abs(u)) * (1 - pale));
}

/** Tirages fixes d'un pied : la même graine donne toujours la même plante. */
const tirages = new Map();
function R90(n) {
  if (!tirages.has(n)) {
    const r = alea(n * 37 + 5);
    tirages.set(n, Array.from({ length: 90 }, () => r()));
  }
  return tirages.get(n);
}

/**
 * Pied de niébé au jour j. `e` vient du modèle : hauteur et racines (cm), rangs, nouees, maturite,
 * fleurs, etiolee, fane, vig (vigueur). `prof` : profondeur du semis (m). `ou` : position. Dans une
 * boîte (`boite` : rayon), les racines rampent sur le coton.
 */
export function niebe(p, j, e, { n = 1, prof = 0.03, ou = new V3(), vitre = true, boite = null, seg = 12 } = {}) {
  const R = R90(n);
  const O = ou.clone().add(new V3(0, -prof, 0));
  const vig = e.vig ?? 1;
  const fane = e.fane ?? 0;
  const cote = R[0] < 0.5 ? 1 : -1;
  const az = vitre ? (cote * Math.PI) / 2 : R[0] * Math.PI * 2;
  const gonfle = pente(0.1, 1.6, j);
  // Orientation de la graine couchée : le hile sur le côté, vers la future radicule.
  const Q0 = new THREE.Quaternion().setFromEuler(vitre ? new THREE.Euler(0, 0, cote * (0.5 + R[1])) : new THREE.Euler(R[1] < 0.5 ? 1.35 : -1.35, R[2] * 6.28, 0, 'YXZ'));
  const pose = (P, Q, s = 1) => new THREE.Matrix4().compose(P, Q, new V3(s, s, s));
  if (j < 2 || e.repos) {
    graine(p, pose(O, Q0), { gonfle: e.repos ? (e.gonfle ?? 0) : gonfle, bouilli: e.bouilli, seg });
    return;
  }
  racines(p, { origine: O, longueur: (e.racines ?? 0) / 100, R, age: pente(14, 50, j), vitre, az: vitre ? az : az + 0.4, boite, centre: ou, poils: vitre ? 0 : 1 });

  // ——— Tigelle sous les cotylédons : elle sort en crosse, puis se redresse.
  const H = (e.hauteur ?? 0) / 100;
  const HC = e.etiolee ? 0.6 * H : Math.min(H, 0.052);
  const monte = prof * pente(2.4, 4.1, j) * (H > 0.002 ? 1 : 0.9);
  const Lh = 0.004 + (H > 0.002 ? prof + HC : monte) * 1.02;
  const crosse = 1 - pente(4.3, 6.2, j) * (e.etiolee ? 0.8 : 1);
  const grosse = 1 + 1.15 * pente(12, 45, j) * Math.min(1.1, vig);
  const pale = e.etiolee ? 1 : 0;
  const pts = [O.clone()];
  const nh = 16;
  const L2 = Lh * (1 + 0.28 * crosse);
  const penche = 0.1 * (R[5] - 0.5);
  const d = new V3();
  for (let i = 1; i <= nh; i++) {
    const s = i / nh;
    const phi = penche + crosse * Math.PI * 0.93 * pente(0.5, 1, s) + fane * (e.etiolee ? 1.1 : 0.3) * s;
    d.copy(dirAz(az, phi));
    pts.push(pts[i - 1].clone().addScaledVector(d, L2 / nh));
  }
  const Y0 = ou.y;
  const vert = mix(mix(mix(T.tige, T.tigeAgee, pente(10, 40, j)), T.jaune, pale), T.sec, fane);
  const sousSol = mix(T.creme, vert, vitre ? 0 : 0.2);
  p.corps.tube(pts, (t) => (0.00125 + 0.0002 * (1 - t)) * grosse * (e.etiolee ? 0.85 : 1), (t) => {
    const y = O.y + (pts[Math.round(t * nh)].y - O.y);
    return mix(sousSol, vert, vitre ? pente(Y0 - 0.006, Y0 + 0.008, y) : pente(4, 6.5, j));
  }, 7);
  const P = pts[nh];
  const D = d.clone();

  // ——— Cotylédons : dans leur peau jusqu'à la levée, puis ouverts ; vidés, ils se flétrissent et tombent.
  const tombe = e.etiolee ? 99 : 12.5;
  const vide = pente(7, 12, j);
  if (j < 4.6) {
    const Qt = new THREE.Quaternion().setFromUnitVectors(new V3(1, 0, 0), D);
    const Q = Q0.clone().slerp(Qt, pente(2.6, 4, j));
    graine(p, pose(P.clone().addScaledVector(D, 0.0032 * pente(2.4, 3.6, j)), Q), { gonfle: 1, seg });
  } else {
    if (j < tombe) {
      const ouv = 0.12 + 1.15 * pente(5, 7.2, j) + 0.4 * vide;
      const cc = mix(mix(T.creme, T.cotyle, pente(5, 8, j) * (1 - pale)), T.fletri, Math.max(vide * (1 - pale) * 0.8, fane));
      const cotZ = new V3(Math.cos(az), 0, -Math.sin(az));
      for (const s of [1, -1]) {
        const dir = D.clone().applyAxisAngle(cotZ.clone().cross(D).normalize(), ouv * s);
        cotyledon(p, repere(P, dir, cotZ.clone().multiplyScalar(s)), (1.2 - 0.45 * vide) * (1 - 0.2 * fane), cc);
      }
    }
    // Peau de la graine, vide, restée au sol.
    if (j < 24) graine(p, new THREE.Matrix4().compose(vitre ? O.clone().add(new V3(-0.006 * cote, 0.001, 0)) : O.clone().add(new V3(0.006, -0.001, 0.004)), Q0, new V3(0.95, 0.9, 0.35)), { gonfle: 0.6, seg: 8 });
  }
  if (H < 0.02) return;

  // ——— Tige au-dessus des cotylédons : zigzag léger d'un nœud à l'autre.
  const haut = Math.max(0.004, H - HC);
  const rangs = Math.max(0, e.rangs ?? 0);
  const N1 = Math.min(haut, 0.034 * pente(5.5, 11, j) + 0.002);
  const m = Math.max(6, Math.ceil(haut / 0.02));
  const tige = [P.clone()];
  const dirs = [D.clone()];
  for (let i = 1; i <= m; i++) {
    const s = i / m;
    const y = s * haut;
    const phi = 0.1 * Math.sin(y * 26 + R[6] * 6) + 0.12 * perlin3(y * 7, R[7] * 9, 0) + fane * 1.6 * s * s + (e.etiolee ? fane * 1.2 : 0);
    const dd = dirAz(az + 0.9 * Math.sin(y * 17 + R[8] * 6), phi).lerp(D, Math.max(0, 1 - s * 4)).normalize();
    tige.push(tige[i - 1].clone().addScaledVector(dd, haut / m));
    dirs.push(dd);
  }
  p.corps.tube(tige, (t) => 0.0012 * grosse * (1 - 0.55 * t) * (e.etiolee ? 0.7 : 1), (t) => mix(vert, T.jeune, 0.5 * pente(0.7, 1, t) * (1 - fane) * (1 - pale)), 7);
  const surTige = (h) => {
    const f = borne(h / haut) * m;
    const i = Math.min(m - 1, Math.floor(f));
    return { P: tige[i].clone().lerp(tige[i + 1], f - i), D: dirs[i + 1] };
  };
  const carence = borne((1 - vig) * 1.1) * pente(12, 25, j) * 0.75;

  // ——— Deux feuilles simples opposées.
  const s1 = pente(5, 11, j) * (1 - 0.999 * pente(40, 46, j));
  if (s1 > 0.03) {
    const k = surTige(N1);
    for (const s of [0, Math.PI]) {
      const a = az + Math.PI / 2 + s;
      const incl = 0.9 + 0.35 * s1 + fane * 1.1;
      const dir = dirAz(a, incl);
      const L = (e.etiolee ? 0.014 : 0.018) * s1;
      const Q = k.P.clone().addScaledVector(dir, L);
      p.corps.tube([k.P, k.P.clone().addScaledVector(dir, L * 0.5), Q], 0.0007, vert, 5);
      const taille = (e.etiolee ? 0.016 : 0.055) * s1 * (0.8 + 0.2 * Math.min(1.1, vig));
      p.limbes.lame(repere(Q, dirAz(a, 1.35 + fane * 1.2)), { L: taille, l: taille * 0.72, w: COEUR, chute: 0.3 + fane * 0.5, pli: 0.14 }, couleurFeuille({ age: pente(7, 14, j), carence: Math.max(carence, pente(32, 42, j) * 0.9), fane, pale }));
    }
  }

  // ——— Feuilles composées de trois folioles, une par nœud.
  const nb = Math.ceil(rangs);
  const noeuds = [];
  for (let k = 0; k < nb; k++) {
    const age = rangs - k; // en rangs : 1 rang ≈ 3 à 4 jours
    const s = pente(0, 3.2, age);
    if (s < 0.02) continue;
    const place = N1 + (haut - N1) * Math.pow((k + 1) / Math.max(1, rangs), 0.92);
    const nd = surTige(Math.min(haut, place));
    const a = az + 0.6 + k * (Math.PI + 0.42) + (R[(k + 20) % 90] - 0.5) * 0.7;
    noeuds.push({ ...nd, a, age });
    const taille = s * (0.72 + 0.3 * Math.min(1.15, vig)) * (0.85 + 0.3 * R[(k + 40) % 90]) * Math.min(1, 0.7 + k * 0.08);
    const Lp = 0.085 * taille;
    const petiole = [nd.P.clone()];
    for (let i = 1; i <= 5; i++) petiole.push(petiole[i - 1].clone().addScaledVector(dirAz(a, 0.35 + 0.16 * i + fane * 0.4 * i), Lp / 5));
    const Q = petiole[5];
    p.corps.tube(petiole, (t) => 0.0011 * (0.6 + 0.4 * s) * (1 - 0.35 * t), mix(vert, T.jeune, 0.3 * (1 - fane)), 5);
    const vieux = pente(9, 14, age) * 0.35;
    const c = couleurFeuille({ age: pente(0.4, 3, age), carence: Math.min(1, carence + vieux), fane, pale: 0 });
    const L = 0.1 * taille;
    const plonge = 1.42 + 0.35 * R[(k + 60) % 90] + fane * 1.25;
    const bout = Q.clone().addScaledVector(dirAz(a, 1.1 + fane), 0.02 * taille);
    p.corps.tube([Q, bout], 0.0006, vert, 4, false);
    const opts = { L, l: L * 0.66, w: FOLIOLE, chute: 0.28 + 0.6 * fane, pli: 0.16 + 0.5 * (1 - s) };
    p.limbes.lame(repere(bout, dirAz(a, plonge)), opts, c);
    for (const v of [1, -1]) p.limbes.lame(repere(Q, dirAz(a + 1.3 * v, plonge + 0.08)), { ...opts, L: L * 0.9, l: L * 0.6 }, c);
  }

  // ——— Fleurs et gousses au bout de longs pédoncules, à l'aisselle des feuilles du haut.
  const nouees = e.nouees ?? 0;
  const portes = Math.ceil(nouees / 2);
  const total = Math.max(portes, Math.ceil((e.fleurs ?? 0) / 2));
  const libres = noeuds.filter((x) => x.age > 1.2);
  for (let i = 0; i < total && libres.length; i++) {
    const nd = libres[Math.max(0, libres.length - 1 - (i % libres.length))];
    const a = nd.a + 0.7 + Math.floor(i / libres.length) * 1.4;
    const charge = i < portes ? pente(0, 2, nouees - i * 2) : 0;
    const Lp = 0.13 + 0.05 * R[(i + 30) % 90];
    const ped = [nd.P.clone()];
    for (let k = 1; k <= 7; k++) ped.push(ped[k - 1].clone().addScaledVector(dirAz(a, 0.55 - 0.05 * k + charge * 0.13 * k), Lp / 7));
    p.corps.tube(ped, (t) => 0.0011 * (1 - 0.3 * t), mix(T.tige, T.paille, e.maturite * 0.6), 5);
    const B = ped[7];
    for (const v of [0, 1]) {
      const g = borne(nouees - (i * 2 + v));
      const ag = a + (v ? 0.8 : -0.8);
      if (g > 0.02) {
        // Gousse : tube un peu arqué, renflé à chaque graine.
        const Lg = 0.145 * Math.pow(g, 0.7) * (0.85 + 0.25 * R[(i * 2 + v + 50) % 90]);
        const q = [B.clone()];
        for (let k = 1; k <= 22; k++) q.push(q[k - 1].clone().addScaledVector(dirAz(ag, 0.9 + 0.075 * k), Lg / 22));
        const mur = borne((e.maturite ?? 0) * 1.3 - 0.15 * v);
        const bosse = 0.14 + 0.2 * mur;
        p.corps.tube(q, (t) => (0.0014 + 0.0024 * g) * Math.min(1, t * 14 + 0.35) * (t > 0.93 ? (1 - t) * 12 + 0.12 : 1) * (1 + bosse * Math.sin(t * Math.PI * 24)), (t) => mix(mix(T.gousse, T.paille, mur), T.pourpre, 0.35 * pente(0.9, 1, t) * (1 - mur)), 8);
      } else if (i * 2 + v < portes * 2 + (e.fleurs ?? 0)) fleur(p, B, dirAz(ag, 0.9), 1);
    }
  }
}

/** Fleur de niébé : grand étendard mauve dressé, deux ailes et carène pâles. */
function fleur(p, P, dir, s) {
  const M = repere(P, dir);
  const l = (rx, ry, L, w, c1, c2) => {
    const m = M.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0)));
    p.limbes.lame(m, { L: L * s, l: w * s, w: COEUR, chute: 0.1, pli: 0.35, segL: 5 }, (u, v) => mix(c1, c2, v));
  };
  p.corps.tube([P, P.clone().addScaledVector(dir, 0.004 * s)], 0.0014 * s, T.tige, 6);
  l(-0.95, 0, 0.021, 0.026, T.hile, T.etendard);
  l(-0.15, 0.4, 0.016, 0.01, T.petale, T.etendard);
  l(-0.15, -0.4, 0.016, 0.01, T.petale, T.etendard);
  l(0.15, 0, 0.014, 0.007, T.hile, T.petale);
}

// ——— Manioc ———————————————————————————————————————————————————————————————————————————————

/** Tronçon de tige planté : `L` longueur (m), `enterre` partie sous la terre. */
export const BOUTURE = { L: 0.2, enterre: 0.1, r: 0.0098, noeuds: 9 };
const penteTige = (y) => new V3(0.006 * Math.sin(y * 14), y, 0);
const azNoeud = (k) => Math.PI / 2 + k * ((Math.PI * 4) / 5);
const yNoeud = (k) => -BOUTURE.enterre + 0.012 + (k * (BOUTURE.L - 0.024)) / (BOUTURE.noeuds - 1);

export function boutureNue(p, ou = new V3(), fane = 0, pourrie = 0) {
  const n = 90;
  const pts = Array.from({ length: n + 1 }, (_, i) => penteTige(-BOUTURE.enterre + (i / n) * BOUTURE.L).add(ou));
  const bosse = (t, a) => {
    const y = -BOUTURE.enterre + t * BOUTURE.L;
    let b = 0;
    for (let k = 0; k < BOUTURE.noeuds; k++) {
      const dy = (y - yNoeud(k)) / 0.0045;
      const da = Math.atan2(Math.sin(a - azNoeud(k)), Math.cos(a - azNoeud(k))) / 0.55;
      b += Math.exp(-dy * dy - da * da);
    }
    return b;
  };
  p.corps.tube(
    pts,
    (t, a) => BOUTURE.r * (1 + 0.26 * bosse(t, a) + 0.025 * perlin3(t * 30, Math.cos(a) * 2, Math.sin(a) * 2)) * (1 - 0.08 * fane),
    (t, a) => {
      const b = bosse(t, a);
      const g = perlin3(t * 46, Math.cos(a) * 3.2, Math.sin(a) * 3.2);
      let c = mix(T.ecorce, T.ecorceS, borne(0.45 + g * 0.9) * 0.75);
      c = mix(c, T.lenticelle, pente(0.32, 0.5, perlin3(t * 90, Math.cos(a) * 7, Math.sin(a) * 7)) * 0.8);
      c = mix(c, T.ecorceS, pente(0.35, 0.75, b) * 0.6);
      return mix(mix(c, T.sec, fane * 0.5), T.noirci, pourrie * pente(0.75, 0.3, t));
    },
    20,
    false,
  );
  // Coupes franches aux deux bouts : bois clair et moelle.
  for (const [i, s] of [
    [0, -1],
    [n, 1],
  ]) {
    const P = pts[i];
    const anneaux = [1, 0.72, 0.4, 0].map((k) => k * BOUTURE.r);
    const pc = p.corps;
    const base = pc.n;
    for (const r of anneaux)
      for (let j = 0; j <= 20; j++) {
        const a = (j / 20) * Math.PI * 2;
        pc.pos.push(P.x + Math.cos(a) * r, P.y + s * 0.0002, P.z + Math.sin(a) * r);
        pc.nor.push(0, s, 0);
        const c = mix(r > BOUTURE.r * 0.9 ? T.ecorceS : r > BOUTURE.r * 0.5 ? T.bois : T.moelle, s < 0 ? T.noirci : T.sec, Math.max(s < 0 ? pourrie * 0.8 : 0, fane * 0.5));
        pc.col.push(...c);
        pc.uv.push(0, 0);
      }
    for (let q = 0; q < 3; q++)
      for (let j = 0; j < 20; j++) {
        const a = base + q * 21 + j;
        if (s > 0) pc.idx.push(a, a + 21, a + 1, a + 1, a + 21, a + 22);
        else pc.idx.push(a, a + 1, a + 21, a + 1, a + 22, a + 21);
      }
  }
}

/** Feuille palmée de manioc au bout d'un pétiole rouge. */
function feuilleManioc(p, P, a, { s, age, Lp, L, lobes, carence = 0, fane = 0, pale = 0 }) {
  const pts = [P.clone()];
  for (let i = 1; i <= 6; i++) pts.push(pts[i - 1].clone().addScaledVector(dirAz(a, 0.55 + 0.11 * i + fane * 0.3 * i), Lp / 6));
  const rouge = mix(mix(T.petiole, T.jaune, pale * 0.8), T.sec, fane);
  p.corps.tube(pts, (t) => (0.0009 + 0.0009 * s) * (1 - 0.3 * t), rouge, 6);
  const Q = pts[6];
  const c0 = mix(mix(mix(mix(T.pousse, T.jeune, pente(0.2, 1, age)), T.manioc, pente(0.8, 3, age)), T.carence, carence), T.jaune, pale);
  const c1 = mix(c0, T.sec, fane);
  const axe = dirAz(a, 1.35 + fane * 0.9);
  const M = repere(Q, axe, dirAz(a, 1.35 - Math.PI / 2 + fane * 0.9));
  for (let k = 0; k < lobes; k++) {
    const u = lobes === 1 ? 0 : (k / (lobes - 1)) * 2 - 1;
    const taille = L * (1 - 0.42 * Math.abs(u) ** 1.6);
    const m = M.clone().multiply(new THREE.Matrix4().makeRotationY(u * 2.05));
    p.limbes.lame(m, { L: taille, l: taille * 0.27, w: LOBE, chute: 0.38 + 0.5 * fane + (1 - s) * 0.9, pli: 0.22, segL: 8, segW: 2 }, (uu, v) => mix(c1, T.petiole, 0.35 * pente(0.12, 0, v) * (1 - fane)));
  }
}

/** Pousses (tiges feuillées) d'une bouture ou d'un pied adulte. */
function pousse(p, P, a, H, rangs, { n = 1, vig = 1, etiolee = false, fane = 0, r0 = 0.0032, ecart = 0.45, taille = 1 }) {
  const R = R90(n);
  const m = Math.max(5, Math.ceil(H / 0.02));
  const pts = [P.clone()];
  for (let i = 1; i <= m; i++) {
    const s = i / m;
    const phi = ecart * Math.exp(-i * 0.5) + 0.12 * perlin3((i * H) / m / 0.05, n, 0) + fane * (etiolee ? 2 : 1.2) * s * s;
    pts.push(pts[i - 1].clone().addScaledVector(dirAz(a, phi), H / m));
  }
  const pale = etiolee ? 1 : 0;
  const c = mix(mix(mix(T.tige, T.pourpre, 0.35), T.jaune, pale), T.sec, fane);
  const ep = r0 * (0.55 + 0.45 * pente(0.02, 0.3, H)) * (etiolee ? 0.6 : 1);
  p.corps.tube(pts, (t) => ep * (1 - 0.5 * t) * (t > 0.985 ? 0.5 : 1), (t) => mix(c, T.pousse, 0.5 * pente(0.75, 1, t) * (1 - fane) * (1 - pale)), 8);
  const nb = Math.ceil(rangs);
  for (let k = 0; k < nb; k++) {
    const age = rangs - k;
    const s = pente(0, 2.6, age);
    if (s < 0.04) continue;
    const f = Math.pow((k + 1) / Math.max(1, rangs), 0.85);
    const i = Math.min(m - 1, Math.floor(borne(f) * m));
    const Q = pts[i].clone().lerp(pts[i + 1], borne(f) * m - i);
    const ordre = Math.min(1, 0.45 + k * 0.09);
    const g = s * ordre * (0.75 + 0.25 * Math.min(1.1, vig)) * taille * (etiolee ? 0.35 : 1);
    feuilleManioc(p, Q, a + k * 2.4 + (R[(k + 9) % 90] - 0.5) * 0.4, { s, age, Lp: 0.095 * g, L: 0.105 * g, lobes: k < 1 ? 3 : k < 4 ? 5 : 7, carence: borne((1 - vig) * 0.8), fane, pale });
  }
}

/** Bouture de manioc au jour j (origine à la surface du sol). `e` : état donné par le modèle. */
export function manioc(p, j, e, { n = 1, ou = new V3(), demiLargeur = 0.15 } = {}) {
  const R = R90(n + 3);
  const fane = e.fane ?? 0;
  const vig = e.vig ?? 1;
  boutureNue(p, ou, e.pourrie ? 0 : fane, e.pourrie ? fane : 0);
  if (e.pourrie || e.sechee) return;
  // Racines sur la coupe du bas et les nœuds enterrés.
  const LR = (e.racines ?? 0) / 100;
  for (let k = 0; k < 11; k++) {
    const retard = R[k] * 0.35;
    const L = Math.max(0, LR * (0.55 + 0.5 * R[k + 12]) - retard * 0.03);
    if (L < 0.002) continue;
    const nd = k < 6 ? 0 : 1 + ((k - 6) % 3);
    const y = k < 6 ? -BOUTURE.enterre + 0.002 : yNoeud(nd);
    const cote = k % 2 ? 1 : -1;
    const m = Math.max(4, Math.min(16, Math.ceil(L / 0.012)));
    const pts = [penteTige(y).add(ou).add(new V3(cote * BOUTURE.r * (k < 6 ? 0.7 : 1), 0, BOUTURE.r * 0.55))];
    const ouvert = (k < 6 ? 0.25 + 0.2 * k : 1.25) + 0.3 * R[k + 30];
    for (let i = 1; i <= m; i++) {
      const s = (i * L) / m;
      const an = Math.max(0.12, ouvert * Math.exp(-s * 7)) + 0.35 * perlin3(s * 45, k * 3, 4);
      const q = pts[i - 1].clone().add(new V3(cote * Math.sin(an), -Math.cos(an), 0).multiplyScalar(L / m));
      q.x = borne(q.x, ou.x - demiLargeur, ou.x + demiLargeur);
      q.z = Math.max(q.z - 0.0008, ou.z + 0.0038);
      pts.push(q);
    }
    const age = pente(20, 60, j);
    p.corps.tube(pts, (t) => (0.0009 + 0.0009 * age) * (1 - 0.65 * t), (t) => mix(mix(T.racine, T.racineAgee, age * 0.7), T.creme, t), 5);
    for (let i = 2; i < m; i++) {
      const b = pts[i];
      const l = Math.min(0.028, (m - i) * 0.006) * (0.5 + R[(k * 7 + i) % 90]);
      const v = (i + k) % 2 ? 1 : -1;
      if (l > 0.003 && Math.abs(b.x - ou.x + v * l) < demiLargeur) p.corps.tube([b, new V3(b.x + v * l * 0.6, b.y - l * 0.35, b.z), new V3(b.x + v * l, b.y - l * 0.9, b.z)], (t) => 0.0004 * (1 - 0.6 * t), T.racine, 3);
    }
  }
  // Bourgeons du haut : ils gonflent, s'ouvrent, puis donnent deux pousses.
  const H = (e.hauteur ?? 0) / 100;
  [
    [BOUTURE.noeuds - 1, 1, 0.62, 1],
    [BOUTURE.noeuds - 2, 0.72, 0.38, 2],
  ].forEach(([k, h, part, g]) => {
    const a = azNoeud(k);
    const P = penteTige(yNoeud(k)).add(ou).add(new V3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(BOUTURE.r * 1.1));
    const az = Math.atan2(Math.cos(a), Math.sin(a));
    const bourgeon = pente(5.5, 9, j) * (1 - 0.5 * pente(16, 24, j));
    if (bourgeon > 0.02) p.corps.grain(new THREE.Matrix4().compose(P, new THREE.Quaternion().setFromUnitVectors(HAUT, dirAz(az, 0.8)), new V3(1, 1, 1).multiplyScalar(0.6 + 0.4 * bourgeon)), (d) => new V3(d.x * 0.0032, d.y * 0.0052 + 0.002, d.z * 0.0032), (d) => mix(T.pourpre, T.tige, pente(-0.2, 1, d.y)), 9);
    if (H * h > 0.004) pousse(p, P, az, H * h, (e.rangs || e.feuilles || 0) * part, { n: n * 7 + g, vig, etiolee: e.etiolee, fane, ecart: 0.75 });
  });
}

/** Pied mère de manioc (≈ 1,6 m) pour le décor du jardin. */
export function maniocAdulte(n = 1) {
  const p = pates();
  const R = R90(n + 40);
  for (let k = 0; k < 3; k++) {
    const a = R[k] * 6.28;
    const H = 0.85 + 0.35 * R[k + 5];
    const bois = Array.from({ length: 12 }, (_, i) => new V3(Math.sin(a) * 0.05 * (1 + i * 0.22), (i / 11) * H * 0.7, Math.cos(a) * 0.05 * (1 + i * 0.22)));
    p.corps.tube(bois, (t) => 0.014 * (1 - 0.25 * t) * (1 + 0.1 * Math.sin(t * 90)), (t, an) => mix(T.ecorce, T.ecorceS, borne(0.5 + perlin3(t * 20, Math.cos(an) * 2, k))), 9);
    pousse(p, bois[11], a, H * 0.55, 15, { n: n * 11 + k, r0: 0.011, ecart: 0.2, taille: 1.9 });
  }
  return { corps: p.corps.geo(), limbes: p.limbes.geo() };
}
