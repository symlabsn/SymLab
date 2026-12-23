'use client';
// Animaux articulés pour l'étude du déplacement (bibliothèque SVT) : cheval, pigeon biset et
// tilapia du Nil, en vraie grandeur (mètres), tête vers +x. Chaque animal a un squelette d'os
// animés qui déforme sa peau (comme un modèle d'animation 3D) : allures du cheval calculées par
// cinématique inverse (les sabots restent posés au sol pendant l'appui), battements d'ailes et
// repli des plumes du pigeon, onde de nage du tilapia. Trois couches : corps entier, organes
// locomoteurs (segments en couleur : bras ou cuisse en bleu, avant-bras ou jambe en vert, main ou
// pied en orange) et squelette (os des membres colorés de même).
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from './Ambiance';
import { rythme } from './commandes';
import { corps, feuille, profil } from './geometrie';
import { ecailles, fabriquer, pelage, plumage, repeter } from './textures';
import { fbm3, lisse, perlin2 } from './bruit';
import { AV, AR, PATTES, PIVOT, champ as champCheval } from './sculpture/cheval';
import { useAnimal } from './animaux-legers';
import { grouper, lierOs, useSculpture } from './sculpture/charger';
import { irise as irisePigeon } from './sculpture/pigeon';
import { hauteur as hauteurTilapia } from './sculpture/tilapia';
import { attribuerReflet, materiauOeil, materiauPlumage, oeilOiseau } from './peaux';
import { draper, geoMeches, texMeches } from './poils';
import { ecorcherSur, ouvrable } from './anatomie';
import { Ossature } from './ossature';

export const COULEUR_SEGMENT = { 1: '#2f6fe0', 2: '#22a447', 3: '#f08a1c', 0: '#a7b0c2' };
const T2 = Math.PI * 2;
const frac = (x) => x - Math.floor(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const C = new THREE.Color();
const C2 = new THREE.Color();

// ——— Ossature : os, poids de peau, maillages déformés ——————————————————————————————————

function ecrirePoids(geo, f) {
  const pos = geo.attributes.position;
  const si = new Uint16Array(pos.count * 4);
  const sw = new Float32Array(pos.count * 4);
  const P = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    P.fromBufferAttribute(pos, i);
    const [a, wa, b, wb] = f(P);
    si[i * 4] = a;
    sw[i * 4] = wa;
    si[i * 4 + 1] = b;
    sw[i * 4 + 1] = wb;
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  return geo;
}
const rigide = (geo, i) => ecrirePoids(geo, () => [i, 1, i, 0]);

/**
 * Poids de peau le long d'une chaîne de jointures (positions de repos) : chaque sommet suit l'os du
 * segment le plus proche, avec un fondu de part et d'autre de chaque articulation. `base` : os
 * qui garde les sommets situés avant la première jointure (le corps, pour un membre).
 */
function chaine(geo, jointures, os, { base = null, fondu = 0.05 } = {}) {
  const J = jointures.map((p) => new THREE.Vector3(...p));
  const n = J.length - 1;
  const L = [];
  const Cu = [0];
  const D = [];
  for (let k = 0; k < n; k++) {
    const d = new THREE.Vector3().subVectors(J[k + 1], J[k]);
    L.push(d.length());
    D.push(d.normalize());
    Cu.push(Cu[k] + L[k]);
  }
  const F = typeof fondu === 'number' ? J.map(() => fondu) : fondu;
  const Q = new THREE.Vector3();
  return ecrirePoids(geo, (P) => {
    let best = Infinity;
    let s = 0;
    for (let k = 0; k < n; k++) {
      const u = Q.subVectors(P, J[k]).dot(D[k]);
      const uc = Math.max(0, Math.min(L[k], u));
      const d = Q.subVectors(P, J[k]).addScaledVector(D[k], -uc).length();
      if (d < best - 1e-9) {
        best = d;
        s = Cu[k] + (k === 0 ? Math.min(u, L[0]) : uc);
      }
    }
    if (base != null && s < F[0]) {
      const t = lisse(-F[0], F[0], s);
      return [base, 1 - t, os[0], t];
    }
    for (let m = 1; m < n; m++)
      if (Math.abs(s - Cu[m]) < F[m]) {
        const t = lisse(-F[m], F[m], s - Cu[m]);
        return [os[m - 1], 1 - t, os[m], t];
      }
    let k = 0;
    while (k < n - 1 && s >= Cu[k + 1]) k++;
    return [os[k], 1, os[k], 0];
  });
}

/** Fusion de géométries (position, normale, uv, couleur, poids de peau). */
function fusion(geos) {
  const att = ['position', 'normal', 'uv', 'color', 'skinIndex', 'skinWeight'].filter((k) => geos.every((g) => g.attributes[k]));
  const tailles = { position: 3, normal: 3, uv: 2, color: 3, skinIndex: 4, skinWeight: 4 };
  const total = geos.reduce((t, g) => t + g.attributes.position.count, 0);
  const tab = Object.fromEntries(att.map((k) => [k, k === 'skinIndex' ? new Uint16Array(total * 4) : new Float32Array(total * tailles[k])]));
  const idx = [];
  let base = 0;
  for (const g of geos) {
    const n = g.attributes.position.count;
    for (const k of att) tab[k].set(g.attributes[k].array.subarray(0, n * tailles[k]), base * tailles[k]);
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + base);
    else for (let i = 0; i < n; i++) idx.push(i + base);
    base += n;
    g.dispose();
  }
  const r = new THREE.BufferGeometry();
  for (const k of att) r.setAttribute(k, k === 'skinIndex' ? new THREE.Uint16BufferAttribute(tab[k], 4) : new THREE.BufferAttribute(tab[k], tailles[k]));
  r.setIndex(idx);
  return r;
}

function peindre(geo, f) {
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const c = f(p.getX(i), p.getY(i), p.getZ(i), i);
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}
const uni = (geo, couleur) => peindre(geo, () => C.set(couleur));

/** Copie d'une géométrie déformée dont la couleur indique le segment de membre de chaque sommet. */
function varianteSegments(geo, segmentDeOs) {
  const g = new THREE.BufferGeometry();
  for (const k of Object.keys(geo.attributes)) if (k !== 'color') g.setAttribute(k, geo.attributes[k]);
  g.setIndex(geo.index);
  const si = geo.attributes.skinIndex;
  const sw = geo.attributes.skinWeight;
  const col = new Float32Array(si.count * 3);
  for (let i = 0; i < si.count; i++) {
    C.setRGB(0, 0, 0);
    for (let j = 0; j < 4; j++) {
      const w = sw.getComponent(i, j);
      if (w <= 0) continue;
      C2.set(COULEUR_SEGMENT[segmentDeOs(si.getComponent(i, j)) ?? 0]);
      C.r += C2.r * w;
      C.g += C2.g * w;
      C.b += C2.b * w;
    }
    col.set([C.r, C.g, C.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/** Os long : tige effilée et deux têtes arrondies (épiphyses). */
function osLong(a, b, r, { tete = 1.7 } = {}) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const tige = new THREE.CylinderGeometry(r * 0.85, r, A.distanceTo(B), 10, 1);
  tige.translate(0, A.distanceTo(B) / 2, 0);
  tige.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
  tige.translate(A.x, A.y, A.z);
  const t1 = new THREE.SphereGeometry(r * tete, 10, 8).translate(A.x, A.y, A.z);
  const t2 = new THREE.SphereGeometry(r * tete * 0.9, 10, 8).translate(B.x, B.y, B.z);
  return [tige, t1, t2].map((g) => g.toNonIndexed());
}
function mergeNonIndexe(geos) {
  const total = geos.reduce((t, g) => t + g.attributes.position.count, 0);
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  let o = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
    g.dispose();
  }
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  r.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return r;
}
const ellipsoide = (c, r, seg = 14) => new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)).scale(...r).translate(...c).toNonIndexed();

// Matériaux partagés des couches.
const MAT = {};
function materiaux() {
  if (MAT.fantome) return MAT;
  MAT.fantome = new THREE.MeshStandardMaterial({ color: '#9dbcff', emissive: '#1d4fa8', emissiveIntensity: 0.45, transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.35, side: THREE.FrontSide });
  MAT.segments = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.02 });
  MAT.segmentsTransparent = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.92, alphaTest: 0.3 });
  MAT.os = new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: 0.55 });
  for (const k of [0, 1, 2, 3]) MAT[`os${k}`] = new THREE.MeshStandardMaterial({ color: k ? COULEUR_SEGMENT[k] : '#efe6cf', roughness: 0.5 });
  return MAT;
}

/**
 * Applique une couche à un ensemble de maillages : `peau` (corps), `organes` (organes
 * locomoteurs : maillage normal + variante colorée), `os` (os visibles).
 */
function appliquerCouche(parts, couche) {
  const M = materiaux();
  for (const { mesh, normal, fantomeSi } of parts.peau) {
    const f = fantomeSi.includes(couche);
    mesh.material = f ? M.fantome : normal;
    mesh.castShadow = !f;
  }
  for (const { mesh, couleur } of parts.organes) mesh.visible = couche === 'locomoteur' ? !!couleur : !couleur;
  for (const o of parts.os) o.visible = couche === 'squelette';
}

/** Distance du point (px, py) à l'angle « depuis la verticale vers +x ». */
const angleBas = (ax, ay, bx, by) => Math.atan2(bx - ax, ay - by);
const versBas = (phi, l) => [Math.sin(phi) * l, -Math.cos(phi) * l];

/** Cinématique inverse à deux segments dans le plan (x, y). Renvoie les angles des deux segments. */
function ik2(jx, jy, kx, ky, l1, l2, signe) {
  const dx = kx - jx;
  const dy = ky - jy;
  const d = Math.max(1e-6, Math.hypot(dx, dy));
  const dc = clamp(d, Math.abs(l1 - l2) + 1e-4, l1 + l2 - 1e-4);
  const base = Math.atan2(dx, -dy);
  const a = Math.acos(clamp((l1 * l1 + dc * dc - l2 * l2) / (2 * l1 * dc), -1, 1));
  const p1 = base + signe * a;
  const ex = jx + Math.sin(p1) * l1;
  const ey = jy - Math.cos(p1) * l1;
  const tx = jx + (dx / d) * dc;
  const ty = jy + (dy / d) * dc;
  return [p1, angleBas(ex, ey, tx, ty)];
}

// ——— Cheval ———————————————————————————————————————————————————————————————————————————————

const PIVOT_CHEVAL = PIVOT;

/** Allures du cheval : phases d'appui de chaque membre, part d'appui, lever du sabot, flexions. */
export const ALLURES_CHEVAL = {
  pas: { phases: { PG: 0, AG: 0.25, PD: 0.5, AD: 0.75 }, appui: 0.62, lever: 0.1, flexAv: 1.15, flexAr: 0.45, bob: 0.012, bobF: 2, tangage: 0.012, cou: 0.07, couF: 2 },
  trot: { phases: { AG: 0, PD: 0, AD: 0.5, PG: 0.5 }, appui: 0.42, lever: 0.16, flexAv: 1.6, flexAr: 0.6, bob: 0.035, bobF: 2, tangage: 0.01, cou: 0.025, couF: 2 },
  galop: { phases: { PG: 0, PD: 0.1, AG: 0.32, AD: 0.42 }, appui: 0.27, lever: 0.26, flexAv: 1.9, flexAr: 0.75, bob: 0.06, bobF: 1, tangage: 0.07, cou: 0.12, couF: 1 },
  nage: { phases: { AG: 0, PD: 0.08, AD: 0.5, PG: 0.58 }, appui: 0.5, lever: 0, flexAv: 1.2, flexAr: 0.9, bob: 0.02, bobF: 2, tangage: 0.02, cou: 0.04, couF: 2, nage: true },
};

const ROBE_BAI = { corps: '#7a4526', dos: '#5b321b', ventre: '#93603a', extremites: '#1b1512', crins: '#16110e', museau: '#2a1d16' };

function geoCheval(oss) {
  const io = (n) => oss.i(n);
  // Tronc : lignes du dos et du ventre données point par point.
  const xs = [-1.0, -0.95, -0.85, -0.7, -0.5, -0.3, 0, 0.3, 0.5, 0.68, 0.82, 0.92, 0.97];
  const dos = [1.3, 1.42, 1.49, 1.51, 1.48, 1.44, 1.41, 1.44, 1.5, 1.51, 1.41, 1.26, 1.17];
  const ventre = [1.2, 0.98, 0.84, 0.79, 0.82, 0.84, 0.8, 0.8, 0.82, 0.86, 0.94, 1.04, 1.1];
  const larg = [0.05, 0.2, 0.27, 0.29, 0.29, 0.3, 0.32, 0.31, 0.29, 0.26, 0.21, 0.13, 0.04];
  const t = xs.map((x) => (x - xs[0]) / (xs.at(-1) - xs[0]));
  const tronc = corps({
    points: xs.map((x, i) => [x, (dos[i] + ventre[i]) / 2, 0]),
    rayons: profil(t.map((ti, i) => [ti, larg[i], (dos[i] - ventre[i]) / 2])),
    segments: 60,
    radial: 30,
    forme: (a) => 1 - 0.05 * Math.max(0, Math.sin(a)) ** 2,
  });
  rigide(tronc, io('corps'));
  // Encolure et tête.
  const couPts = [
    [0.55, 1.2, 0],
    [0.78, 1.47, 0],
    [0.94, 1.74, 0],
    [1.05, 1.91, 0],
  ];
  const cou = corps({
    points: couPts,
    rayons: profil([
      [0, 0.2, 0.33],
      [0.3, 0.15, 0.21],
      [0.7, 0.1, 0.16],
      [1, 0.088, 0.125],
    ]),
    segments: 26,
    radial: 22,
    haut: [-0.8, 0.6, 0],
  });
  chaine(cou, [couPts[0], [0.66, 1.39, 0], couPts[3], [1.1, 1.97, 0]], [io('cou'), io('cou'), io('tete')], { base: io('corps'), fondu: [0.16, 0.05, 0.08, 0.05] });
  const tetePts = [
    [1.03, 1.94, 0],
    [1.15, 1.88, 0],
    [1.3, 1.71, 0],
    [1.42, 1.56, 0],
    [1.48, 1.47, 0],
  ];
  const tete = corps({
    points: tetePts,
    rayons: profil([
      [0, 0.085, 0.11],
      [0.14, 0.105, 0.165],
      [0.32, 0.097, 0.125],
      [0.68, 0.07, 0.083],
      [0.88, 0.076, 0.09],
      [0.97, 0.064, 0.074],
      [1, 0.02, 0.02],
    ]),
    segments: 30,
    radial: 22,
    haut: [0.7, 0.7, 0],
    forme: (a, tt) => 1 + 0.18 * Math.max(0, -Math.sin(a)) * lisse(0.0, 0.18, tt) * lisse(0.45, 0.2, tt),
  });
  rigide(tete, io('tete'));
  const oreilles = [1, -1].map((s) => {
    const g = feuille({ longueur: 0.16, largeur: 0.07, forme: 'lanceolee', courbure: -0.05, pli: 0.5, segL: 6, segW: 4 });
    g.rotateX(-Math.PI / 2 + 0.25);
    g.rotateZ(-0.35);
    g.rotateY(s * 0.25);
    g.translate(1.03, 1.98, 0.055 * s);
    return rigide(g, io('tete'));
  });
  // Membres.
  const membres = [];
  const sabots = [];
  for (const p of PATTES) {
    const z = p.z;
    const P = (q) => [q[0], q[1], z];
    if (p.av) {
      const pts = [AV.epaule, AV.coude, [0.53, 0.67], AV.carpe, [0.54, 0.35], AV.boulet, [0.575, 0.1], [0.592, 0.065]].map(P);
      const g = corps({
        points: pts,
        rayons: profil([
          [0, 0.065, 0.085],
          [0.2, 0.075, 0.1],
          [0.34, 0.068, 0.085],
          [0.48, 0.05, 0.055],
          [0.56, 0.048, 0.05],
          [0.7, 0.031, 0.04],
          [0.82, 0.04, 0.048],
          [0.92, 0.032, 0.036],
          [1, 0.04, 0.045],
        ]),
        segments: 40,
        radial: 16,
        haut: [1, 0, 0],
      });
      chaine(g, [AV.epaule, AV.coude, AV.carpe, AV.boulet, AV.sol].map(P), ['hum', 'rad', 'can', 'pat'].map((n) => io(`${n}_${p.id}`)), { base: io(`scap_${p.id}`), fondu: [0.12, 0.06, 0.04, 0.035, 0.02] });
      membres.push(g);
      sabots.push(rigide(new THREE.CylinderGeometry(0.041, 0.056, 0.075, 18).translate(0.605, 0.0375, z), io(`pat_${p.id}`)));
    } else {
      const pts = [AR.hanche, AR.grasset, [-0.5, 0.68], AR.jarret, [-0.645, 0.37], AR.boulet, [-0.6, 0.1], [-0.585, 0.065]].map(P);
      const g = corps({
        points: pts,
        rayons: profil([
          [0, 0.1, 0.14],
          [0.22, 0.1, 0.13],
          [0.34, 0.072, 0.105],
          [0.48, 0.045, 0.07],
          [0.6, 0.032, 0.043],
          [0.76, 0.042, 0.05],
          [0.9, 0.033, 0.036],
          [1, 0.04, 0.045],
        ]),
        segments: 40,
        radial: 16,
        haut: [1, 0, 0],
      });
      chaine(g, [AR.hanche, AR.grasset, AR.jarret, AR.boulet, AR.sol].map(P), ['fem', 'tib', 'can', 'pat'].map((n) => io(`${n}_${p.id}`)), { base: io('corps'), fondu: [0.14, 0.06, 0.045, 0.035, 0.02] });
      membres.push(g);
      sabots.push(rigide(new THREE.CylinderGeometry(0.041, 0.056, 0.075, 18).translate(-0.578, 0.0375, z), io(`pat_${p.id}`)));
    }
  }
  // Crinière, toupet et queue.
  const criniere = corps({
    points: [
      [0.6, 1.5, 0],
      [0.8, 1.69, 0],
      [0.95, 1.86, 0],
      [1.04, 1.99, 0],
    ],
    rayons: profil([
      [0, 0.015, 0.04],
      [0.2, 0.03, 0.085],
      [0.8, 0.028, 0.08],
      [1, 0.015, 0.035],
    ]),
    segments: 20,
    radial: 10,
    haut: [-0.8, 0.6, 0],
  });
  criniere.translate(-0.05, 0.05, 0);
  chaine(criniere, [[0.55, 1.45, 0], [0.66, 1.39, 0], [1.05, 1.95, 0], [1.1, 2, 0]], [io('cou'), io('cou'), io('tete')], { base: io('corps'), fondu: [0.12, 0.05, 0.06, 0.04] });
  const toupet = corps({ points: [[1.06, 2.0, 0], [1.13, 1.97, 0], [1.19, 1.87, 0]], rayons: profil([[0, 0.02, 0.025], [0.5, 0.035, 0.02], [1, 0.01, 0.006]]), segments: 8, radial: 8, haut: [0.6, 0.8, 0] });
  rigide(toupet, io('tete'));
  const queuePts = [
    [-0.93, 1.43, 0],
    [-1.02, 1.3, 0],
    [-1.06, 1.05, 0],
    [-1.07, 0.8, 0],
    [-1.05, 0.55, 0],
  ];
  const queue = corps({
    points: queuePts,
    rayons: profil([
      [0, 0.05, 0.05],
      [0.15, 0.06, 0.055],
      [0.45, 0.1, 0.05],
      [0.8, 0.11, 0.045],
      [1, 0.04, 0.015],
    ]),
    segments: 24,
    radial: 14,
    haut: [1, 0, 0],
  });
  chaine(queue, [queuePts[0], [-1.03, 1.22, 0], [-1.07, 0.92, 0], queuePts[4]], ['q1', 'q2', 'q3'].map(io), { base: io('corps'), fondu: [0.05, 0.08, 0.08, 0.05] });

  // Couleurs : robe baie, extrémités noires, liste blanche, balzane postérieure droite.
  const robe = ROBE_BAI;
  const cCorps = new THREE.Color(robe.corps);
  const cDos = new THREE.Color(robe.dos);
  const cVentre = new THREE.Color(robe.ventre);
  const cNoir = new THREE.Color(robe.extremites);
  const blanc = new THREE.Color('#ece6da');
  const pelageCouleur = (x, y, z) => {
    C.copy(cCorps).lerp(cVentre, lisse(1.0, 0.82, y) * 0.6).lerp(cDos, lisse(1.32, 1.5, y) * 0.55);
    C.multiplyScalar(0.94 + 0.12 * fbm3(x * 4, y * 4, z * 4));
    return C;
  };
  const corpsGeo = fusion([tronc, cou, tete]);
  peindre(corpsGeo, (x, y, z) => {
    pelageCouleur(x, y, z);
    if (x > 1.33) C.lerp(new THREE.Color(robe.museau), lisse(1.33, 1.44, x) * 0.85);
    // Liste blanche sur le chanfrein.
    if (x > 1.12 && y > 1.5 && y < 1.92 && Math.abs(z) < 0.03 + 0.01 * Math.sin(y * 30)) C.lerp(blanc, lisse(0.035, 0.02, Math.abs(z)) * lisse(1.12, 1.18, x));
    return C;
  });
  const membresGeo = fusion([...membres]);
  peindre(membresGeo, (x, y, z) => {
    pelageCouleur(x, y, z);
    const limite = x > 0 ? 0.5 : 0.48;
    C.lerp(cNoir, lisse(limite + 0.12, limite - 0.06, y));
    if (x < 0 && z < 0 && y < 0.27) C.lerp(blanc, lisse(0.27, 0.2, y)); // balzane
    return C;
  });
  const crinsGeo = fusion([criniere, toupet, queue]);
  uni(crinsGeo, robe.crins);
  const oreillesGeo = fusion(oreilles);
  peindre(oreillesGeo, (x, y) => C.copy(cCorps).lerp(cNoir, lisse(2.04, 2.12, y)));
  const sabotsGeo = fusion(sabots);
  peindre(sabotsGeo, (x, y, z) => (x < 0 && z < 0 ? C.set('#6f6556') : C.set('#2a2622')));
  return { corpsGeo, membresGeo, crinsGeo, oreillesGeo, sabotsGeo };
}

function ossatureCheval() {
  const o = new Ossature();
  o.os('corps', null, [PIVOT_CHEVAL[0], PIVOT_CHEVAL[1], 0]);
  o.os('cou', 'corps', [0.66, 1.39, 0]);
  o.os('tete', 'cou', [1.05, 1.91, 0]);
  o.os('q1', 'corps', [-0.93, 1.43, 0]);
  o.os('q2', 'q1', [-1.03, 1.22, 0]);
  o.os('q3', 'q2', [-1.07, 0.92, 0]);
  for (const p of PATTES) {
    const z = p.z;
    if (p.av) {
      o.os(`scap_${p.id}`, 'corps', [AV.sommet[0], AV.sommet[1], z * 0.85]);
      o.os(`hum_${p.id}`, `scap_${p.id}`, [...AV.epaule, z]);
      o.os(`rad_${p.id}`, `hum_${p.id}`, [...AV.coude, z]);
      o.os(`can_${p.id}`, `rad_${p.id}`, [...AV.carpe, z]);
      o.os(`pat_${p.id}`, `can_${p.id}`, [...AV.boulet, z]);
    } else {
      o.os(`fem_${p.id}`, 'corps', [...AR.hanche, z]);
      o.os(`tib_${p.id}`, `fem_${p.id}`, [...AR.grasset, z]);
      o.os(`can_${p.id}`, `tib_${p.id}`, [...AR.jarret, z]);
      o.os(`pat_${p.id}`, `can_${p.id}`, [...AR.boulet, z]);
    }
  }
  return o.finir();
}

/** Squelette visible du cheval (crâne, colonne, côtes, ceintures, os des membres). */
function squeletteCheval(o) {
  const M = materiaux();
  const os = [];
  const ajoute = (nom, geos, mat = M.os) => os.push(o.visible(nom, mergeNonIndexe(geos), mat));
  // Crâne et mâchoire.
  ajoute('tete', [ellipsoide([1.12, 1.87, 0], [0.11, 0.09, 0.08]), ...osLong([1.12, 1.85, 0], [1.44, 1.52, 0], 0.035, { tete: 1.2 }), ellipsoide([1.25, 1.73, 0], [0.15, 0.04, 0.05])]);
  // Vertèbres du cou.
  const vc = [];
  for (let k = 0; k < 7; k++) {
    const f = k / 6;
    vc.push(ellipsoide([0.68 + 0.36 * f, 1.42 + 0.47 * f, 0], [0.045, 0.04, 0.035], 10));
  }
  ajoute('cou', vc);
  // Colonne, côtes, bassin et omoplates (os du tronc).
  const tronc = [];
  for (let k = 0; k < 24; k++) {
    const x = 0.62 - k * 0.064;
    const y = 1.36 + 0.04 * Math.sin((k / 23) * Math.PI) - (k > 18 ? (k - 18) * 0.012 : 0);
    tronc.push(ellipsoide([x, y, 0], [0.026, 0.03, 0.03], 8));
    if (k < 13) tronc.push(...osLong([x, y + 0.03, 0], [x, y + 0.09 - k * 0.003, 0], 0.01, { tete: 1 })); // apophyses (garrot)
  }
  for (let k = 0; k < 16; k++) {
    const x = 0.5 - k * 0.055;
    const h = 0.42 - Math.abs(k - 5) * 0.012;
    for (const s of [1, -1]) {
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 1.34, 0.03 * s),
        new THREE.Vector3(x - 0.02, 1.25, 0.25 * s),
        new THREE.Vector3(x - 0.05, 1.07, 0.29 * s),
        new THREE.Vector3(x - 0.06, 1.34 - h, 0.16 * s),
      ]);
      tronc.push(new THREE.TubeGeometry(c, 10, 0.011, 5).toNonIndexed());
    }
  }
  tronc.push(...osLong([0.62, 0.92, 0], [-0.25, 0.9, 0], 0.018, { tete: 1 })); // sternum et cartilages (simplifié)
  tronc.push(ellipsoide([-0.62, 1.28, 0], [0.18, 0.08, 0.17], 12)); // bassin
  ajoute('corps', tronc);
  const q = [];
  for (let k = 0; k < 8; k++) q.push(ellipsoide([-0.93 - k * 0.012, 1.42 - k * 0.03, 0], [0.018, 0.02, 0.018], 8));
  ajoute('q1', q);
  for (const p of PATTES) {
    const z = p.z;
    const P = (v) => [v[0], v[1], z];
    if (p.av) {
      ajoute(`scap_${p.id}`, [ellipsoide([(AV.sommet[0] + AV.epaule[0]) / 2, (AV.sommet[1] + AV.epaule[1]) / 2, z * 0.92], [0.07, 0.2, 0.02], 10)], M.os0);
      ajoute(`hum_${p.id}`, osLong(P(AV.epaule), P(AV.coude), 0.032), M.os1);
      ajoute(`rad_${p.id}`, [...osLong(P(AV.coude), P(AV.carpe), 0.026), ...osLong([AV.coude[0] - 0.05, AV.coude[1] + 0.05, z], P(AV.coude), 0.022, { tete: 1.3 })], M.os2);
      ajoute(`can_${p.id}`, [ellipsoide([AV.carpe[0], AV.carpe[1] - 0.02, z], [0.035, 0.035, 0.035], 10), ...osLong([AV.carpe[0], AV.carpe[1] - 0.04, z], P(AV.boulet), 0.018)], M.os3);
      ajoute(`pat_${p.id}`, [...osLong(P(AV.boulet), [0.585, 0.07, z], 0.017), new THREE.CylinderGeometry(0.03, 0.045, 0.06, 12).translate(0.603, 0.03, z).toNonIndexed()], M.os3);
    } else {
      ajoute(`fem_${p.id}`, osLong(P(AR.hanche), P(AR.grasset), 0.036), M.os1);
      ajoute(`tib_${p.id}`, osLong(P(AR.grasset), P(AR.jarret), 0.028), M.os2);
      ajoute(`can_${p.id}`, [...osLong([AR.jarret[0] - 0.06, AR.jarret[1] + 0.04, z], P(AR.jarret), 0.02, { tete: 1.2 }), ...osLong([AR.jarret[0], AR.jarret[1] - 0.04, z], P(AR.boulet), 0.019)], M.os3);
      ajoute(`pat_${p.id}`, [...osLong(P(AR.boulet), [-0.585, 0.07, z], 0.017), new THREE.CylinderGeometry(0.03, 0.045, 0.06, 12).translate(-0.575, 0.03, z).toNonIndexed()], M.os3);
    }
  }
  return os;
}

/** Segment (1, 2, 3) porté par chaque os du cheval, pour la couche « organes locomoteurs ». */
function segmentsCheval(o) {
  const t = {};
  for (const p of PATTES) {
    if (p.av) {
      t[o.i(`hum_${p.id}`)] = 1;
      t[o.i(`rad_${p.id}`)] = 2;
      t[o.i(`can_${p.id}`)] = 3;
      t[o.i(`pat_${p.id}`)] = 3;
      t[o.i(`scap_${p.id}`)] = 1;
    } else {
      t[o.i(`fem_${p.id}`)] = 1;
      t[o.i(`tib_${p.id}`)] = 2;
      t[o.i(`can_${p.id}`)] = 3;
      t[o.i(`pat_${p.id}`)] = 3;
    }
  }
  t[o.i('corps')] = 1;
  return (i) => t[i] ?? 0;
}

/** Repos des segments des membres (angles depuis la verticale). */
const REPOS_AV = {
  l: [AV.epaule, AV.coude, AV.carpe, AV.boulet].map((a, k) => Math.hypot(...[AV.coude, AV.carpe, AV.boulet, AV.sol][k].map((v, j) => v - a[j]))),
  phi: [AV.epaule, AV.coude, AV.carpe, AV.boulet].map((a, k) => angleBas(...a, ...[AV.coude, AV.carpe, AV.boulet, AV.sol][k])),
  scap: angleBas(...AV.sommet, ...AV.epaule),
  lScap: Math.hypot(AV.epaule[0] - AV.sommet[0], AV.epaule[1] - AV.sommet[1]),
};
const REPOS_AR = {
  l: [AR.hanche, AR.grasset, AR.jarret, AR.boulet].map((a, k) => Math.hypot(...[AR.grasset, AR.jarret, AR.boulet, AR.sol][k].map((v, j) => v - a[j]))),
  phi: [AR.hanche, AR.grasset, AR.jarret, AR.boulet].map((a, k) => angleBas(...a, ...[AR.grasset, AR.jarret, AR.boulet, AR.sol][k])),
};
REPOS_AV.ligne = angleBas(...AV.epaule, ...AV.sol);
REPOS_AR.ligne = angleBas(...AR.hanche, ...AR.sol);

/**
 * Pose le cheval pour la phase de cycle `c` (0 à 1) de l'allure `al` (null : debout au repos),
 * à la vitesse `v` (m/s) et à la cadence `f` (cycles/s). `t` : temps (s) pour les petits gestes.
 */
function poserCheval(os, al, c, v, f, t) {
  const A = al ? ALLURES_CHEVAL[al] : null;
  const bob = A ? A.bob * Math.cos(T2 * A.bobF * c) : 0.003 * Math.sin(t * 1.7);
  const tangage = A ? A.tangage * Math.sin(T2 * c + 0.6) : 0;
  os.corps.position.y = PIVOT_CHEVAL[1] + bob;
  os.corps.rotation.z = tangage;
  const cs = Math.cos(tangage);
  const sn = Math.sin(tangage);
  const T = (x, y) => [PIVOT_CHEVAL[0] + (x - PIVOT_CHEVAL[0]) * cs - (y - PIVOT_CHEVAL[1]) * sn, PIVOT_CHEVAL[1] + bob + (x - PIVOT_CHEVAL[0]) * sn + (y - PIVOT_CHEVAL[1]) * cs];
  // Encolure, tête et queue.
  const nage = A?.nage;
  const hoche = A ? A.cou * Math.sin(T2 * A.couF * c + 1.2) : 0.04 * Math.sin(t * 0.37) + 0.02 * Math.sin(t * 1.1);
  os.cou.rotation.z = (nage ? 0.32 : 0) + hoche - tangage * 0.5;
  os.tete.rotation.z = (nage ? -0.28 : 0) - hoche * 0.6;
  os.tete.rotation.y = A ? 0 : 0.12 * Math.sin(t * 0.21);
  const fouet = A ? 0 : 0.18 * Math.sin(t * 2.3) * (Math.sin(t * 0.4) > 0.4 ? 1 : 0.15);
  os.q1.rotation.z = al === 'galop' ? 0.45 : al === 'trot' ? 0.25 : nage ? 0.9 : 0.05;
  os.q1.rotation.x = fouet;
  os.q2.rotation.z = al === 'galop' ? -0.25 + 0.12 * Math.sin(T2 * c) : nage ? -0.5 : 0;
  os.q2.rotation.x = fouet * 0.8;
  os.q3.rotation.z = al === 'galop' ? -0.2 + 0.15 * Math.sin(T2 * c - 1) : 0;
  os.q3.rotation.x = fouet * 0.6;
  // Membres.
  for (const p of PATTES) {
    const R = p.av ? REPOS_AV : REPOS_AR;
    const x0 = p.av ? AV.sol[0] : AR.sol[0];
    let hx = x0;
    let hy = 0;
    let flex = 0;
    let ph = 0;
    if (A) {
      ph = frac(c - A.phases[p.id]);
      if (A.nage) {
        hx = x0 + 0.03 + 0.3 * Math.cos(T2 * ph);
        hy = 0.3 + 0.17 * Math.sin(T2 * ph);
        flex = (p.av ? A.flexAv : A.flexAr) * (0.35 + 0.65 * Math.max(0, Math.sin(T2 * ph + 0.4)));
      } else {
        const ls = Math.min(p.av ? 1.25 : 1.15, (v * A.appui) / Math.max(0.1, f));
        if (ph < A.appui) {
          const u = ph / A.appui;
          hx = x0 + ls * (0.5 - u);
        } else {
          const s = (ph - A.appui) / (1 - A.appui);
          const e = s * s * (3 - 2 * s);
          hx = x0 - ls / 2 + ls * e;
          hy = A.lever * Math.sin(Math.PI * s);
          flex = p.av ? A.flexAv * Math.sin(Math.PI * Math.min(1, s * 1.15)) ** 1.3 : A.flexAr * Math.sin(Math.PI * Math.min(1, s * 1.6));
        }
      }
    }
    let jx;
    let jy;
    let rScap = 0;
    if (p.av) {
      rScap = clamp(0.32 * (hx - x0), -0.22, 0.22);
      const [sx, sy] = T(...AV.sommet);
      const [dx, dy] = versBas(R.scap + tangage + rScap, R.lScap);
      jx = sx + dx;
      jy = sy + dy;
    } else [jx, jy] = T(...AR.hanche);
    const ligne = angleBas(jx, jy, hx, hy);
    const phi3 = ligne + (R.phi[2] - R.ligne) - flex;
    const phi4 = phi3 + (R.phi[3] - R.phi[2]) - flex * (p.av ? 0.55 : 0.45);
    const [d4x, d4y] = versBas(phi4, R.l[3]);
    const fx = hx - d4x;
    const fy = hy - d4y;
    const [d3x, d3y] = versBas(phi3, R.l[2]);
    const [p1, p2] = ik2(jx, jy, fx - d3x, fy - d3y, R.l[0], R.l[1], p.av ? -1 : 1);
    const a1 = p1 - R.phi[0];
    const a2 = p2 - R.phi[1];
    const a3 = phi3 - R.phi[2];
    const a4 = phi4 - R.phi[3];
    if (p.av) {
      os[`scap_${p.id}`].rotation.z = rScap;
      os[`hum_${p.id}`].rotation.z = a1 - (tangage + rScap);
      os[`rad_${p.id}`].rotation.z = a2 - a1;
    } else {
      os[`fem_${p.id}`].rotation.z = a1 - tangage;
      os[`tib_${p.id}`].rotation.z = a2 - a1;
    }
    os[`can_${p.id}`].rotation.z = a3 - a2;
    os[`pat_${p.id}`].rotation.z = a4 - a3;
  }
}

/** Pose statique d'une allure (moins de mouvement) : une phase parlante du cycle. */
const PHASE_FIXE = { pas: 0.12, trot: 0.2, galop: 0.55, nage: 0.25 };

/** Cheval de secours (formes simples) si le modèle sculpté ne peut pas être chargé. */
function chevalProcedural() {
  const oss = ossatureCheval();
  const g = geoCheval(oss);
  const p = repeter(pelage(), 6, 6);
  const crin = repeter(pelage(), 2, 10);
  const robe = new THREE.MeshPhysicalMaterial({ vertexColors: true, normalMap: p.normalMap, normalScale: new THREE.Vector2(0.7, 0.7), roughness: 0.78, sheen: 0.35, sheenRoughness: 0.6, sheenColor: new THREE.Color('#b97b4a') });
  const crins = new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: crin.normalMap, normalScale: new THREE.Vector2(1.2, 1.2), roughness: 0.5 });
  const corne = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 });
  const oreille = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 });
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0]);
  const corpsM = oss.peau(g.corpsGeo, robe);
  const membresM = oss.peau(g.membresGeo, robe);
  const membresC = oss.peau(varianteSegments(g.membresGeo, segmentsCheval(oss)), materiaux().segments);
  membresC.visible = false;
  const crinsM = oss.peau(g.crinsGeo, crins);
  const oreillesM = oss.peau(g.oreillesGeo, oreille);
  const sabotsM = oss.peau(g.sabotsGeo, corne);
  const sabotsC = oss.peau(uni(g.sabotsGeo.clone(), COULEUR_SEGMENT[3]), materiaux().segments);
  sabotsC.visible = false;
  groupe.add(corpsM, membresM, membresC, crinsM, oreillesM, sabotsM, sabotsC);
  // Yeux.
  const oeilMat = new THREE.MeshPhysicalMaterial({ color: '#1a0f08', roughness: 0.05, clearcoat: 1 });
  for (const s of [1, -1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), oeilMat);
    e.position.set(1.155 - 1.05, 1.865 - 1.91, 0.083 * s);
    oss.par.tete.add(e);
  }
  const os = squeletteCheval(oss);
  const parts = {
    peau: [
      { mesh: corpsM, normal: robe, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: crinsM, normal: crins, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: oreillesM, normal: oreille, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: membresM, normal: robe, fantomeSi: ['squelette'] },
      { mesh: sabotsM, normal: corne, fantomeSi: ['squelette'] },
    ],
    organes: [
      { mesh: membresM, couleur: null },
      { mesh: membresC, couleur: membresC },
      { mesh: sabotsM, couleur: null },
      { mesh: sabotsC, couleur: sabotsC },
    ],
    os,
  };
  return { groupe, os: oss.par, oss, materiaux: [robe, crins, corne, oreille, oeilMat], couche: (c) => appliquerCouche(parts, c) };
}

/** Os des membres du cheval (part de membre d'un sommet, pour la couche « organes locomoteurs »). */
const OS_MEMBRES_CHEVAL = new Set(PATTES.flatMap((p) => (p.av ? ['scap', 'hum', 'rad', 'can', 'pat'] : ['fem', 'tib', 'can', 'pat']).map((n) => `${n}_${p.id}`)));

/** Crinière, toupet et queue en mèches posées sur la peau, avec leurs poids de peau. */
function crinsCheval(oss, sdf) {
  const io = (n) => oss.i(n);
  const meches = [];
  // Crinière : du garrot à la nuque, mèches tombant sur le côté gauche (+z), plus longues au milieu.
  const A = [0.5, 1.5];
  const B = [1.02, 1.97];
  const N = 70;
  for (let k = 0; k < N; k++) {
    const t = (k + 0.5) / N;
    const x = A[0] + (B[0] - A[0]) * t;
    const y = A[1] + (B[1] - A[1]) * t;
    // Racine sur le bord supérieur de la crête.
    let ry = y + 0.03;
    while (sdf.d(x, ry, 0) > 0.002 && ry > y - 0.2) ry -= 0.004;
    const long = 0.11 + 0.13 * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.7;
    for (const dz of [-0.008, 0.008]) {
      const pts = draper(sdf, [x, ry + 0.004, dz], [-0.1, 0.55, 1], { longueur: long, segments: 9, souplesse: 0.32, pesanteur: [-0.12, -1, 0.15], marge: 0.007, ondulation: 0.25, graine: k * 7 + (dz > 0 ? 1 : 2) });
      meches.push({ points: pts, largeur: 0.03, largeurFin: 0.016, os: 'criniere' });
    }
  }
  // Toupet : de la nuque sur le front.
  for (let k = 0; k < 10; k++) {
    const z = (k / 9 - 0.5) * 0.06;
    const pts = draper(sdf, [1.04, 2.0, z], [1, 0.2, z * 4], { longueur: 0.16, segments: 7, souplesse: 0.28, pesanteur: [0.6, -1, z * 3], marge: 0.006, graine: 300 + k });
    meches.push({ points: pts, largeur: 0.028, largeurFin: 0.012, os: 'toupet' });
  }
  // Queue : du tronçon de la queue jusqu'au-dessous du jarret.
  for (let k = 0; k < 80; k++) {
    const r = Math.sin(k * 12.9898) * 43758.5453;
    const f = r - Math.floor(r);
    const t = (k % 8) / 7;
    const racine = [-0.9 - 0.07 * t, 1.41 - 0.14 * t, (f - 0.5) * 0.07];
    const pts = draper(sdf, racine, [-0.7, 0.1, (f - 0.5) * 0.6], { longueur: 0.78 + 0.18 * f - 0.25 * t, segments: 12, souplesse: 0.22, pesanteur: [-0.05, -1, (f - 0.5) * 0.25], marge: 0.008, ondulation: 0.18, graine: 500 + k });
    meches.push({ points: pts, largeur: 0.045, largeurFin: 0.03, os: 'queue' });
  }
  const parOs = (cle) => meches.filter((m) => m.os === cle);
  const gCrin = geoMeches(parOs('criniere'), { cote: [0, 0, 1] });
  chaine(gCrin, [[0.45, 1.5, 0], [0.66, 1.39, 0], [1.05, 1.91, 0], [1.12, 2.0, 0]], [io('cou'), io('cou'), io('tete')], { base: io('corps'), fondu: [0.12, 0.05, 0.06, 0.04] });
  const gToupet = rigide(geoMeches(parOs('toupet'), { cote: [0, 0, 1] }), io('tete'));
  const gQueue = geoMeches(parOs('queue'), { cote: [0, 0, 1] });
  chaine(gQueue, [[-0.93, 1.43, 0], [-1.03, 1.22, 0], [-1.07, 0.92, 0], [-1.07, 0.3, 0]], ['q1', 'q2', 'q3'].map(io), { base: io('corps'), fondu: [0.04, 0.1, 0.12, 0.05] });
  return fusion([gCrin, gToupet, gQueue]);
}

/**
 * Oreille de cheval : cornet effilé ouvert vers l'avant (axe +y, ouverture vers +x). Deux
 * feuillets : dos de l'oreille couleur de robe (bords et pointe noirs), creux pâle et poilu.
 */
function geoOreille({ longueur = 0.15, rayon = 0.042, robe = '#6f3418', bord = '#1c1714', creux = '#7d6150' } = {}) {
  const sL = 14;
  const sA = 16;
  const ouverture = 2.35;
  const feuillets = [];
  const cR = new THREE.Color(robe);
  const cB = new THREE.Color(bord);
  const cC = new THREE.Color(creux);
  for (const interieur of [false, true]) {
    const pos = [];
    const col = [];
    const idx = [];
    for (let i = 0; i <= sL; i++) {
      const u = i / sL;
      const w = rayon * Math.sin(Math.PI * (0.2 + 0.8 * u)) ** 0.75 * (interieur ? 0.86 : 1);
      for (let j = 0; j <= sA; j++) {
        const th = -ouverture + (2 * ouverture * j) / sA;
        const prof = interieur ? 0.8 : 1;
        pos.push(-Math.cos(th) * w * prof + 0.025 * u * u, u * longueur, Math.sin(th) * w);
        const bordure = lisse(ouverture - 0.5, ouverture, Math.abs(th));
        if (interieur) C.copy(cC).lerp(cB, lisse(0.7, 0.95, u) * 0.7);
        else C.copy(cR).lerp(cB, Math.max(bordure, lisse(0.6, 0.85, u)) * 0.9);
        col.push(C.r, C.g, C.b);
      }
    }
    for (let i = 0; i < sL; i++)
      for (let j = 0; j < sA; j++) {
        const a = i * (sA + 1) + j;
        const b = a + sA + 1;
        if (interieur) idx.push(a, a + 1, b, b, a + 1, b + 1);
        else idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    feuillets.push(g);
  }
  return fusion(feuillets);
}

/** Cheval sculpté : peau continue (os, muscles, sabots) chargée de public/modeles/animaux. */
function chevalSculpte(donnees) {
  const oss = ossatureCheval();
  const io = (n) => oss.i(n);
  const geo = lierOs(donnees, io);
  const si = geo.attributes.skinIndex;
  const sw = geo.attributes.skinWeight;
  const membre = new Set([...OS_MEMBRES_CHEVAL].map(io));
  const partMembre = (v) => {
    let m = 0;
    for (let j = 0; j < 4; j++) if (membre.has(si.getComponent(v, j))) m += sw.getComponent(v, j);
    return m;
  };
  grouper(geo, partMembre);
  const M = materiaux();
  const robe = ouvrable(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.58, sheen: 0.55, sheenRoughness: 0.45, sheenColor: new THREE.Color('#c98a55'), clearcoat: 0.12, clearcoatRoughness: 0.5 }));
  const cache = new THREE.MeshBasicMaterial({ visible: false });
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0]);
  const peau = oss.peau(geo, [robe, robe]);
  const segGeo = varianteSegments(geo, segmentsCheval(oss));
  segGeo.groups = geo.groups.map((g) => ({ ...g }));
  const peauSeg = oss.peau(segGeo, [cache, M.segments]);
  peauSeg.visible = false;
  // Crins.
  const sdf = champCheval();
  const crinGeo = crinsCheval(oss, sdf);
  const tex = texMeches(11);
  const crins = new THREE.MeshStandardMaterial({ color: '#1a1410', map: tex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.42, metalness: 0 });
  const crinsM = oss.peau(crinGeo, crins);
  crinsM.castShadow = true;
  // Oreilles et yeux, portés par l'os de la tête.
  const oreille = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
  const oreilles = [1, -1].map((s) => {
    const g = geoOreille();
    g.rotateY(-s * 0.2);
    g.rotateZ(-0.15);
    g.rotateX(s * 0.22);
    g.translate(1.035 - 1.05, 1.965 - 1.91, 0.052 * s);
    const m = new THREE.Mesh(g, oreille);
    m.castShadow = true;
    oss.par.tete.add(m);
    return m;
  });
  const oeilMat = new THREE.MeshPhysicalMaterial({ color: '#160c07', roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02 });
  const yeux = [1, -1].map((s) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.021, 18, 14), oeilMat);
    e.scale.set(1.15, 0.9, 0.85);
    e.rotation.z = -0.5;
    e.position.set(1.128 - 1.05, 1.898 - 1.91, 0.086 * s);
    oss.par.tete.add(e);
    return e;
  });
  const os = squeletteCheval(oss);
  const couche = (c) => {
    peau.material = c === 'entier' ? [robe, robe] : c === 'locomoteur' ? [M.fantome, cache] : [M.fantome, M.fantome];
    peau.castShadow = c === 'entier';
    peauSeg.visible = c === 'locomoteur';
    crinsM.visible = c === 'entier';
    oreilles.forEach((o) => (o.visible = c === 'entier'));
    yeux.forEach((o) => (o.visible = c === 'entier'));
    for (const o of os) o.visible = c === 'squelette';
  };
  groupe.add(peau, peauSeg, crinsM);
  crinsM.userData.piece = 'criniere';
  oreilles.forEach((o) => (o.userData.piece = 'oreille'));
  yeux.forEach((o) => (o.userData.piece = 'oeil'));
  return { groupe, os: oss.par, oss, materiaux: [robe, crins, oreille, oeilMat, cache], couche, peaux: [{ mesh: peau, materiau: [robe, robe] }], habits: [crinsM, ...oreilles], yeux };
}

/**
 * Cheval bai (robe baie, crins et extrémités noirs) articulé. `allure` : null (debout), 'pas',
 * 'trot', 'galop' ou 'nage' ; `vitesse` (m/s) et `cadence` (cycles/s) viennent du modèle ;
 * `ralenti` : facteur de temps (1 = temps réel) ; `couche` : 'entier', 'locomoteur', 'squelette'.
 */
export function Cheval({ allure = null, vitesse = 0, cadence = 1, ralenti = 1, couche = 'entier', onOs, onModele, ...props }) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useAnimal('cheval');
  const modele = useMemo(() => (donnees ? chevalSculpte(donnees) : erreur ? chevalProcedural() : null), [donnees, erreur]);
  useEffect(() => {
    modele?.couche(couche);
  }, [modele, couche]);
  useEffect(() => {
    if (modele) onOs?.(modele.os);
  }, [modele, onOs]);
  useEffect(() => {
    onModele?.(modele);
  }, [modele, onModele]);
  useEffect(
    () => () => {
      modele?.groupe.traverse((o) => {
        if (o.isMesh && !o.userData.partage) o.geometry.dispose();
      });
      modele?.materiaux.forEach((m) => m.dispose());
    },
    [modele],
  );
  const cycle = useRef(0);
  useFrame((_, dt) => {
    if (!modele) return;
    const d = Math.min(dt, 0.05);
    if (anime && allure) cycle.current = frac(cycle.current + d * rythme() * cadence * ralenti);
    const c = anime ? cycle.current : PHASE_FIXE[allure] ?? 0;
    poserCheval(modele.os, allure, c, vitesse, cadence, anime ? TEMPS.value : 0);
  });
  if (!modele) return null;
  return <primitive object={modele.groupe} {...props} />;
}


// ——— Pigeon biset ————————————————————————————————————————————————————————————————————————

/** Rémige ou rectrice : rachis, barbes fines ; la forme vient de la géométrie. */
function texRemige() {
  return fabriquer('remige', (u, v, o) => {
    const rachis = lisse(0.035, 0.0, Math.abs(u - 0.3));
    const barbes = 0.5 + 0.5 * Math.sin((v * 90 + (u - 0.3) * 40 * Math.sign(u - 0.3)) * Math.PI);
    const grain = perlin2(u * 40, v * 160, 40, 160);
    const l = 0.86 + barbes * 0.08 + grain * 0.05 - rachis * 0.25;
    o.c = [l, l, l];
    o.h = 0.5 + barbes * 0.25 + rachis * 0.4;
    o.r = 0.75;
  }, { relief: 1.6, taille: 128 });
}

/**
 * Plume plate : base B, direction d (dans le plan horizontal), longueur L, largeur w ; `avant` :
 * part de la largeur du côté du bord d'attaque. Normale vers le haut. Renvoie une géométrie.
 */
function plume(B, d, L, w, { avant = 0.3, cote = 1, courbe = 0.06, nl = 8 } = {}) {
  const n = new THREE.Vector3(d.z, 0, -d.x).multiplyScalar(cote);
  const pos = [];
  const uv = [];
  const idx = [];
  const largeur = (u) => w * (0.3 + 0.7 * lisse(0, 0.3, u)) * (u > 0.8 ? Math.sqrt(Math.max(0.02, 1 - ((u - 0.8) / 0.2) ** 2)) : 1);
  for (let i = 0; i <= nl; i++) {
    const u = i / nl;
    const P = B.clone().addScaledVector(d, u * L);
    P.y -= courbe * u * u * L;
    const l = largeur(u);
    for (const [k, v] of [
      [0, avant],
      [1, 0],
      [2, -(1 - avant)],
    ]) {
      const Q = P.clone().addScaledVector(n, v * l);
      Q.y += Math.abs(v) * l * 0.12;
      pos.push(Q.x, Q.y, Q.z);
      uv.push([0, 0.3, 1][k], u);
    }
  }
  for (let i = 0; i < nl; i++)
    for (let j = 0; j < 2; j++) {
      const a = i * 3 + j;
      idx.push(a, a + 3, a + 1, a + 3, a + 4, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const P_EPAULE = [0.03, 0.024, 0.024];
const P_COUDE = [0.03, 0.024, 0.069];
const P_POIGNET = [0.03, 0.024, 0.124];
const P_BOUT = [0.027, 0.023, 0.182];
const P_GENOU = [0.016, -0.034, 0.015];
const P_CHEVILLE = [-0.004, -0.06, 0.016];
const P_PIED = [0.002, -0.084, 0.016];
const sz = (p, s) => [p[0], p[1], p[2] * s];
const COTES = [
  ['G', 1],
  ['D', -1],
];
// Plumes de l'aile : [groupe, os, nombre, z début, z fin, angle ouvert début, fin (degrés), longueurs].
const REMIGES = [
  ['ter', 'hum', 3, 0.03, 0.06, 112, 100, [0.07, 0.078, 0.084]],
  ['sec', 'ulna', 10, 0.071, 0.121, 93, 84, Array(10).fill(0.09)],
  ['pri', 'main', 10, 0.126, 0.18, 68, 6, [0.1, 0.105, 0.11, 0.117, 0.124, 0.13, 0.136, 0.14, 0.14, 0.132]],
];
// Repli de l'aile : lacet absolu (rad) de chaque os et des plumes quand l'aile est fermée.
const REPLI = { hum: -1.15, ulna: 1.57, main: -1.5, ter: -1.66, sec: -1.6, pri: -1.52 };

function ossaturePigeon() {
  const o = new Ossature();
  o.os('corps', null, [0, 0, 0]);
  o.os('cou', 'corps', [0.058, 0.022, 0]);
  o.os('tete', 'cou', [0.092, 0.056, 0]);
  o.os('queue', 'corps', [-0.072, 0.006, 0]);
  for (let k = 0; k < 12; k++) o.os(`rec${k}`, 'queue', [-0.075, 0.006, (k - 5.5) * 0.0022]);
  for (const [c, s] of COTES) {
    o.os(`epaule${c}`, 'corps', sz(P_EPAULE, s));
    o.os(`hum${c}`, `epaule${c}`, sz(P_EPAULE, s));
    o.os(`ulna${c}`, `hum${c}`, sz(P_COUDE, s));
    o.os(`main${c}`, `ulna${c}`, sz(P_POIGNET, s));
    for (const [g, parent, n, z0, z1] of REMIGES)
      for (let k = 0; k < n; k++) o.os(`${g}${c}${k}`, `${parent}${c}`, [0.025, 0.024, (z0 + ((z1 - z0) * k) / Math.max(1, n - 1)) * s]);
    o.os(`cuisse${c}`, 'corps', [0.006, -0.02, 0.013 * s]);
    o.os(`jambe${c}`, `cuisse${c}`, sz(P_GENOU, s));
    o.os(`tarse${c}`, `jambe${c}`, sz(P_CHEVILLE, s));
    o.os(`doigts${c}`, `tarse${c}`, sz(P_PIED, s));
  }
  return o.finir();
}

function geoPigeon(o) {
  const io = (n) => o.i(n);
  const corpsG = corps({
    points: [
      [-0.086, 0.007, 0],
      [-0.06, 0.004, 0],
      [-0.02, 0.0, 0],
      [0.02, 0.002, 0],
      [0.05, 0.012, 0],
      [0.068, 0.024, 0],
    ],
    rayons: profil([
      [0, 0.008, 0.005],
      [0.1, 0.021, 0.015],
      [0.3, 0.037, 0.033],
      [0.55, 0.044, 0.042],
      [0.78, 0.039, 0.041],
      [0.92, 0.027, 0.029],
      [1, 0.016, 0.018],
    ]),
    segments: 36,
    radial: 22,
    forme: (a, t) => 1 + 0.12 * Math.max(0, -Math.sin(a)) * lisse(0.4, 0.7, t),
  });
  rigide(corpsG, io('corps'));
  const couG = corps({
    points: [
      [0.05, 0.018, 0],
      [0.074, 0.037, 0],
      [0.093, 0.056, 0],
    ],
    rayons: profil([
      [0, 0.022, 0.024],
      [0.5, 0.017, 0.018],
      [1, 0.013, 0.014],
    ]),
    segments: 12,
    radial: 16,
    haut: [-0.6, 0.8, 0],
  });
  chaine(couG, [[0.055, 0.02, 0], [0.092, 0.056, 0], [0.1, 0.064, 0]], [io('cou'), io('tete')], { base: io('corps'), fondu: [0.012, 0.01, 0.01] });
  const teteG = corps({
    points: [
      [0.084, 0.057, 0],
      [0.099, 0.064, 0],
      [0.114, 0.062, 0],
      [0.124, 0.057, 0],
    ],
    rayons: profil([
      [0, 0.012, 0.013],
      [0.35, 0.0155, 0.0165],
      [0.75, 0.012, 0.012],
      [1, 0.005, 0.005],
    ]),
    segments: 14,
    radial: 16,
  });
  rigide(teteG, io('tete'));
  const bec = corps({ points: [[0.12, 0.057, 0], [0.132, 0.055, 0], [0.143, 0.0505, 0]], rayons: profil([[0, 0.0045, 0.004], [0.6, 0.0028, 0.0026], [1, 0.0008, 0.0008]]), segments: 8, radial: 10 });
  rigide(bec, io('tete'));
  const cire = rigide(new THREE.SphereGeometry(1, 10, 8).scale(0.006, 0.0035, 0.0045).translate(0.124, 0.0605, 0), io('tete'));
  // Ailes : couvertures (peau déformée par les trois os) et plumes (une par os).
  const membranes = [];
  const plumes = [];
  for (const [c, s] of COTES) {
    const pts = [
      [0.004, 0.024, 0.016 * s],
      [0.0105, 0.024, 0.069 * s],
      [0.018, 0.023, 0.124 * s],
      [0.0265, 0.022, 0.182 * s],
    ];
    const m = corps({
      points: pts,
      rayons: profil([
        [0, 0.036, 0.008],
        [0.3, 0.028, 0.006],
        [0.65, 0.02, 0.0045],
        [1, 0.007, 0.0015],
      ]),
      segments: 30,
      radial: 14,
      haut: [0, 1, 0],
    });
    chaine(m, [sz(P_EPAULE, s), sz(P_COUDE, s), sz(P_POIGNET, s), sz(P_BOUT, s)], [io(`hum${c}`), io(`ulna${c}`), io(`main${c}`)], { base: io(`epaule${c}`), fondu: [0.012, 0.012, 0.01, 0.01] });
    membranes.push(m);
    for (const [g, , n, z0, z1, a0, a1, Ls] of REMIGES)
      for (let k = 0; k < n; k++) {
        const f = k / Math.max(1, n - 1);
        const a = ((a0 + (a1 - a0) * f) * Math.PI) / 180;
        const z = (z0 + (z1 - z0) * f) * s;
        const d = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a) * s);
        const pl = plume(new THREE.Vector3(0.025, 0.0222 - f * 0.0005 - (g === 'pri' ? 0.001 : g === 'sec' ? 0.0005 : 0), z), d, Ls[k], g === 'pri' ? 0.022 - f * 0.004 : 0.025, { avant: g === 'pri' ? 0.25 : 0.35, cote: s, courbe: 0.05, nl: g === 'pri' ? 8 : 20 });
        const bande = g !== 'pri';
        peindre(pl, (x, y, zz, i) => {
          const u = pl.attributes.uv.getY(i);
          if (g === 'pri') C.set('#6b7179').lerp(C2.set('#2a2d33'), lisse(0.35, 0.85, u));
          else {
            // Gris des couvertures, bout sombre ; deux barres noires juste derrière les couvertures
            // (pointe des grandes couvertures et des secondaires, chez le biset).
            C.set('#9aa1ab').lerp(C2.set('#4a4f57'), lisse(0.75, 1, u) * 0.8);
            const b = Math.max(lisse(0.38, 0.41, u) * lisse(0.51, 0.48, u), lisse(0.58, 0.61, u) * lisse(0.71, 0.68, u));
            if (bande) C.lerp(C2.set('#17181c'), b * (g === 'ter' ? 0.9 : 1 - f * 0.55));
          }
          return C;
        });
        rigide(pl, io(`${g}${c}${k}`));
        plumes.push(pl);
      }
  }
  // Queue : 12 rectrices en éventail.
  for (let k = 0; k < 12; k++) {
    const a = ((k - 5.5) / 5.5) * 0.42;
    const pl = plume(new THREE.Vector3(-0.075, 0.007 - Math.abs(k - 5.5) * 0.0003, (k - 5.5) * 0.0022), new THREE.Vector3(-Math.cos(a), 0, Math.sin(a)), 0.112, 0.026, { avant: 0.5, courbe: -0.02 });
    peindre(pl, (x, y, z, i) => {
      const u = pl.attributes.uv.getY(i);
      C.set('#7e848d');
      if (u > 0.76 && u < 0.93) C.lerp(C2.set('#1d1f23'), lisse(0.76, 0.8, u) * lisse(0.93, 0.89, u));
      if (u >= 0.93) C.set('#5d626a');
      return C;
    });
    rigide(pl, io(`rec${k}`));
    plumes.push(pl);
  }
  // Pattes : jambe emplumée en haut, tarse et doigts rouges.
  const pattes = [];
  for (const [c, s] of COTES) {
    const j = corps({ points: [sz(P_GENOU, s), [0.006, -0.047, 0.0155 * s], sz(P_CHEVILLE, s), [-0.001, -0.072, 0.016 * s], sz(P_PIED, s)], rayons: profil([[0, 0.0085, 0.0095], [0.3, 0.006, 0.0065], [0.5, 0.0038, 0.0042], [1, 0.0032, 0.0034]]), segments: 16, radial: 10, haut: [1, 0, 0] });
    chaine(j, [sz(P_GENOU, s), sz(P_CHEVILLE, s), sz(P_PIED, s)], [io(`jambe${c}`), io(`tarse${c}`)], { base: io(`cuisse${c}`), fondu: [0.006, 0.006, 0.004] });
    pattes.push(j);
    const doigts = [];
    for (const [dx, dz, l] of [
      [1, 0.4, 0.028],
      [1, 0, 0.033],
      [1, -0.4, 0.027],
      [-1, 0, 0.018],
    ]) {
      const dir = new THREE.Vector3(dx * Math.cos(dz), 0, Math.sin(dz) * s).normalize();
      const a = new THREE.Vector3(...sz(P_PIED, s));
      const b = a.clone().addScaledVector(dir, l);
      b.y = -0.0855;
      doigts.push(corps({ points: [a.toArray(), a.clone().lerp(b, 0.5).setY(-0.0845).toArray(), b.toArray()], rayons: profil([[0, 0.0026, 0.0024], [0.85, 0.0016, 0.0016], [1, 0.0006, 0.0006]]), segments: 8, radial: 6 }));
    }
    const dg = fusion(doigts);
    rigide(dg, io(`doigts${c}`));
    pattes.push(dg);
  }
  // Couleurs : gris bleuté, cou irisé, croupion clair, pattes rouges.
  const corpsGeo = fusion([corpsG, teteG]);
  peindre(corpsGeo, (x, y, z) => {
    C.set('#8c939d').lerp(C2.set('#6f7681'), lisse(0.0, 0.035, y) * 0.5);
    if (x < -0.035 && x > -0.07 && y > 0.01) C.lerp(C2.set('#c6cad0'), 0.55); // croupion
    if (x > 0.08) C.set('#838a95');
    return C.multiplyScalar(0.95 + 0.1 * fbm3(x * 60, y * 60, z * 60));
  });
  uni(couG, '#5f7268');
  const becGeo = fusion([bec, cire]);
  peindre(becGeo, (x) => (x < 0.129 ? C.set('#e4e0d6') : C.set('#3a3836')));
  const membranesGeo = fusion(membranes);
  peindre(membranesGeo, (x, y, z) => {
    C.set('#a3a9b2');
    if (Math.abs(z) < 0.118 && x < 0.0 && x > -0.016) C.lerp(C2.set('#1d1f23'), lisse(-0.016, -0.012, x) * lisse(0.0, -0.004, x));
    if (x > 0.034) C.lerp(C2.set('#80868f'), 0.6);
    return C;
  });
  const plumesGeo = fusion(plumes);
  const pattesGeo = fusion(pattes);
  peindre(pattesGeo, (x, y) => (y > -0.048 ? C.set('#7c838d') : C.set('#c25a5c')));
  return { corpsGeo, couGeo: couG, becGeo, membranesGeo, plumesGeo, pattesGeo };
}

function segmentsPigeon(o) {
  const t = {};
  for (const [c] of COTES) {
    t[o.i(`hum${c}`)] = 1;
    t[o.i(`ulna${c}`)] = 2;
    t[o.i(`main${c}`)] = 3;
    t[o.i(`epaule${c}`)] = 1;
    for (const [g, , n] of REMIGES) for (let k = 0; k < n; k++) t[o.i(`${g}${c}${k}`)] = g === 'pri' ? 3 : g === 'sec' ? 2 : 1;
    t[o.i(`cuisse${c}`)] = 1;
    t[o.i(`jambe${c}`)] = 2;
    t[o.i(`tarse${c}`)] = 3;
    t[o.i(`doigts${c}`)] = 3;
  }
  return (i) => t[i] ?? 0;
}

function squelettePigeon(o) {
  const M = materiaux();
  const os = [];
  const ajoute = (nom, geos, mat = M.os) => os.push(o.visible(nom, mergeNonIndexe(geos), mat));
  ajoute('tete', [ellipsoide([0.103, 0.062, 0], [0.014, 0.012, 0.011]), ...osLong([0.115, 0.06, 0], [0.142, 0.051, 0], 0.0025, { tete: 1.2 })]);
  const v = [];
  for (let k = 0; k < 6; k++) v.push(ellipsoide([0.058 + k * 0.007, 0.022 + k * 0.0068, 0], [0.004, 0.0035, 0.0035], 8));
  ajoute('cou', v);
  const tr = [];
  for (let k = 0; k < 10; k++) tr.push(ellipsoide([0.05 - k * 0.012, 0.02 - k * 0.0012, 0], [0.005, 0.004, 0.004], 8));
  tr.push(ellipsoide([0.025, -0.022, 0], [0.04, 0.02, 0.003], 12)); // bréchet
  tr.push(ellipsoide([-0.045, 0.012, 0], [0.03, 0.008, 0.016], 10)); // bassin
  for (const s of [1, -1]) {
    tr.push(...osLong([0.045, 0.018, 0.01 * s], [0.03, 0.024, 0.024 * s], 0.003)); // coracoïde
    tr.push(...osLong([0.03, 0.026, 0.02 * s], [-0.03, 0.02, 0.012 * s], 0.0022)); // omoplate
    for (let k = 0; k < 5; k++) tr.push(...osLong([0.035 - k * 0.012, 0.016, 0.006 * s], [0.03 - k * 0.012, -0.012, 0.03 * s], 0.0015, { tete: 1 }));
  }
  ajoute('corps', tr, M.os);
  ajoute('queue', [ellipsoide([-0.078, 0.007, 0], [0.008, 0.004, 0.005], 8)]);
  for (const [c, s] of COTES) {
    ajoute(`hum${c}`, osLong(sz(P_EPAULE, s), sz(P_COUDE, s), 0.0035), M.os1);
    ajoute(`ulna${c}`, [...osLong(sz(P_COUDE, s), sz(P_POIGNET, s), 0.0028), ...osLong([0.034, 0.024, 0.07 * s], [0.034, 0.024, 0.122 * s], 0.0018)], M.os2);
    ajoute(`main${c}`, [...osLong(sz(P_POIGNET, s), sz(P_BOUT, s), 0.0025), ...osLong([0.03, 0.024, 0.13 * s], [0.03, 0.024, 0.15 * s], 0.0018)], M.os3);
    ajoute(`cuisse${c}`, osLong([0.006, -0.02, 0.013 * s], sz(P_GENOU, s), 0.003), M.os1);
    ajoute(`jambe${c}`, osLong(sz(P_GENOU, s), sz(P_CHEVILLE, s), 0.0026), M.os2);
    ajoute(`tarse${c}`, osLong(sz(P_CHEVILLE, s), sz(P_PIED, s), 0.0022), M.os3);
  }
  return os;
}

const R_JAMBE = { l1: Math.hypot(P_CHEVILLE[0] - P_GENOU[0], P_CHEVILLE[1] - P_GENOU[1]), l2: Math.hypot(P_PIED[0] - P_CHEVILLE[0], P_PIED[1] - P_CHEVILLE[1]), p1: angleBas(P_GENOU[0], P_GENOU[1], P_CHEVILLE[0], P_CHEVILLE[1]), p2: angleBas(P_CHEVILLE[0], P_CHEVILLE[1], P_PIED[0], P_PIED[1]) };
/** Hauteur du sol sous le pigeon posé (repère du modèle). */
export const SOL_PIGEON = -0.078;

/**
 * Pose du pigeon. `allure` : null (posé, ailes repliées), 'battu', 'plane' ou 'marche'.
 */
function poserPigeon(os, allure, c, v, f, t, deploye = false) {
  const vol = allure === 'battu' || allure === 'plane';
  // Posé et observé (organes, squelette) : il étire ses ailes pour qu'on voie les trois segments.
  const etire = !allure && deploye;
  let repli = vol ? 0.04 : etire ? 0.06 : 1;
  let psi = etire ? 0.55 : 0;
  if (allure === 'battu') {
    psi = 0.12 + 0.88 * Math.sin(T2 * c);
    repli = 0.42 * Math.max(0, Math.cos(T2 * c)) ** 1.5;
  } else if (allure === 'plane') psi = 0.1 + 0.03 * Math.sin(t * 1.3);
  const tangage = vol ? -0.04 : 0.33;
  os.corps.rotation.z = tangage;
  os.corps.position.set(0, vol ? -0.008 * Math.sin(T2 * c) : 0, 0);
  for (const [cc, s] of COTES) {
    os[`epaule${cc}`].rotation.x = s * (-psi + 0.32 * repli);
    os[`epaule${cc}`].rotation.z = vol ? 0 : -0.15;
    os[`hum${cc}`].rotation.y = s * REPLI.hum * repli;
    os[`ulna${cc}`].rotation.y = s * (REPLI.ulna - REPLI.hum) * repli;
    os[`main${cc}`].rotation.y = s * (REPLI.main - REPLI.ulna) * repli;
    // Torsion de la main pendant la remontée : les rémiges s'ouvrent comme des persiennes.
    os[`main${cc}`].rotation.x = allure === 'battu' ? s * 0.25 * Math.max(0, Math.cos(T2 * c)) : 0;
    for (const [g, parent, n, , , a0, a1] of REMIGES) {
      const parentAbs = parent === 'hum' ? REPLI.hum : parent === 'ulna' ? REPLI.ulna : REPLI.main;
      for (let k = 0; k < n; k++) {
        const fk = k / Math.max(1, n - 1);
        const a = ((a0 + (a1 - a0) * fk) * Math.PI) / 180;
        const b = os[`${g}${cc}${k}`];
        b.rotation.y = s * (REPLI[g] - parentAbs + a) * repli;
        b.position.y = repli * (g === 'ter' ? 0.0045 : g === 'sec' ? 0.0022 + k * 0.0002 : k * 0.00025);
      }
    }
  }
  // Queue : éventail ouvert en vol, fermé au sol.
  const ouverture = allure === 'plane' ? 1.15 : vol ? 0.9 : 0.12;
  for (let k = 0; k < 12; k++) os[`rec${k}`].rotation.y = (ouverture - 1) * ((k - 5.5) / 5.5) * 0.42;
  os.queue.rotation.z = vol ? 0.05 * Math.sin(t * 2) : -tangage * 0.6 + 0.12;
  // Tête et cou.
  let avance = 0;
  if (allure === 'marche') {
    const q = frac(2 * c);
    avance = q < 0.75 ? 0.026 * (0.5 - q / 0.75) : 0.026 * (-0.5 + (q - 0.75) / 0.25);
  }
  os.cou.position.x = 0.058 + avance;
  os.cou.rotation.z = vol ? -0.25 : -tangage * 0.7 + 0.15;
  os.tete.rotation.z = vol ? 0.05 : -0.1;
  os.tete.rotation.y = allure ? 0 : 0.5 * Math.sin(t * 0.7) * (Math.sin(t * 0.23) > 0 ? 1 : 0);
  // Pattes.
  for (const [cc, s, ph] of [
    ['G', 1, 0],
    ['D', -1, 0.5],
  ]) {
    if (vol) {
      os[`jambe${cc}`].rotation.z = -0.9;
      os[`tarse${cc}`].rotation.z = -1.5;
      os[`doigts${cc}`].rotation.z = -0.9;
      continue;
    }
    // Genou dans le repère du modèle.
    const cs = Math.cos(tangage);
    const sn = Math.sin(tangage);
    const kx = P_GENOU[0] * cs - P_GENOU[1] * sn;
    const ky = P_GENOU[0] * sn + P_GENOU[1] * cs + os.corps.position.y;
    let px = 0.012;
    let py = SOL_PIGEON;
    let curl = 0;
    if (allure === 'marche') {
      const p = frac(c - ph);
      const appui = 0.6;
      const ls = (v * appui) / Math.max(0.1, f);
      if (p < appui) px += ls * (0.5 - p / appui);
      else {
        const u = (p - appui) / (1 - appui);
        px += -ls / 2 + ls * u * u * (3 - 2 * u);
        py += 0.014 * Math.sin(Math.PI * u);
        curl = 0.8 * Math.sin(Math.PI * u);
      }
    }
    const [p1, p2] = ik2(kx, ky, px, py, R_JAMBE.l1, R_JAMBE.l2, -1);
    os[`jambe${cc}`].rotation.z = p1 - R_JAMBE.p1 - tangage;
    os[`tarse${cc}`].rotation.z = p2 - R_JAMBE.p2 - (p1 - R_JAMBE.p1);
    os[`doigts${cc}`].rotation.z = -(p2 - R_JAMBE.p2) - curl;
    void s;
  }
}

/** Pigeon de secours, tout en géométrie simple (modèle sculpté introuvable). */
function pigeonProcedural() {
  const oss = ossaturePigeon();
  const g = geoPigeon(oss);
  const pl = repeter(plumage(), 9, 9);
  const rem = texRemige();
  const plumageM = new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: pl.normalMap, normalScale: new THREE.Vector2(0.3, 0.3), roughness: 0.85 });
  const couM = new THREE.MeshPhysicalMaterial({ vertexColors: true, normalMap: pl.normalMap, roughness: 0.45, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [250, 650] });
  const plumesM = new THREE.MeshStandardMaterial({ vertexColors: true, map: rem.map, normalMap: rem.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.75, side: THREE.DoubleSide });
  const corneM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0]);
  const segment = segmentsPigeon(oss);
  const corpsM = oss.peau(g.corpsGeo, plumageM);
  const couMs = oss.peau(g.couGeo, couM);
  const becM = oss.peau(g.becGeo, corneM);
  const membranesM = oss.peau(g.membranesGeo, plumageM);
  const membranesC = oss.peau(varianteSegments(g.membranesGeo, segment), materiaux().segments);
  const plumesMs = oss.peau(g.plumesGeo, plumesM);
  const plumesC = oss.peau(varianteSegments(g.plumesGeo, (i) => segment(i) || null), new THREE.MeshStandardMaterial({ vertexColors: true, map: rem.map, roughness: 0.6, side: THREE.DoubleSide }));
  const pattesM = oss.peau(g.pattesGeo, corneM);
  const pattesC = oss.peau(varianteSegments(g.pattesGeo, segment), materiaux().segments);
  for (const m of [membranesC, plumesC, pattesC]) m.visible = false;
  groupe.add(corpsM, couMs, becM, membranesM, membranesC, plumesMs, plumesC, pattesM, pattesC);
  const oeilM = new THREE.MeshPhysicalMaterial({ color: '#e0761c', roughness: 0.1, clearcoat: 1 });
  const pupilleM = new THREE.MeshBasicMaterial({ color: '#080808' });
  for (const s of [1, -1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 12, 8), oeilM);
    e.position.set(0.107 - 0.092, 0.066 - 0.056, 0.0118 * s);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 8, 6), pupilleM);
    p.position.set(0.0006, 0.0002, 0.0032 * s);
    e.add(p);
    oss.par.tete.add(e);
  }
  const os = squelettePigeon(oss);
  const parts = {
    peau: [
      { mesh: corpsM, normal: plumageM, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: couMs, normal: couM, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: becM, normal: corneM, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: membranesM, normal: plumageM, fantomeSi: ['squelette'] },
      { mesh: plumesMs, normal: plumesM, fantomeSi: ['squelette'] },
      { mesh: pattesM, normal: corneM, fantomeSi: ['squelette'] },
    ],
    organes: [
      { mesh: membranesM, couleur: null },
      { mesh: membranesC, couleur: membranesC },
      { mesh: plumesMs, couleur: null },
      { mesh: plumesC, couleur: plumesC },
      { mesh: pattesM, couleur: null },
      { mesh: pattesC, couleur: pattesC },
    ],
    os,
  };
  return { groupe, os: oss.par, materiaux: [plumageM, couM, plumesM, corneM, oeilM, pupilleM, plumesC.material], couche: (c) => appliquerCouche(parts, c) };
}

/** Rémiges, membranes et rectrices séparées (vol) ; corps sculpté ; ailes repliées sculptées. */
function pigeonSculpte(corpsD, plisD, aileD) {
  const oss = ossaturePigeon();
  const io = (n) => oss.i(n);
  const g = geoPigeon(oss);
  const M = materiaux();
  const geo = lierOs(corpsD, io);
  const jambes = new Set(COTES.flatMap(([c]) => ['cuisse', 'jambe', 'tarse', 'doigts'].map((n) => io(`${n}${c}`))));
  const si = geo.attributes.skinIndex;
  const sw = geo.attributes.skinWeight;
  const partJambe = (v) => {
    let m = 0;
    for (let j = 0; j < 4; j++) if (jambes.has(si.getComponent(v, j))) m += sw.getComponent(v, j);
    return m;
  };
  // Reflets : cou irisé ; bec, cire, cercle de l'œil et pattes nus (plus lisses, sans plumes).
  attribuerReflet(geo, (x, y, z) => {
    const bec = lisse(0.112, 0.116, x) * lisse(0.07, 0.064, y);
    const oeil = lisse(0.0068, 0.0052, Math.hypot(x - 0.1055, y - 0.0655)) * lisse(0.008, 0.011, Math.abs(z));
    const patte = lisse(-0.0575, -0.0595, y);
    return [irisePigeon(x, y), Math.max(bec, oeil, patte)];
  });
  grouper(geo, partJambe);
  const plumageM = ouvrable(materiauPlumage({ echelle: 20, force: 0.14, bosse: 0.22, irisation: true }));
  const cache = new THREE.MeshBasicMaterial({ visible: false });
  const peau = oss.peau(geo, [plumageM, plumageM]);
  const segGeo = varianteSegments(geo, segmentsPigeon(oss));
  segGeo.groups = geo.groups.map((x) => ({ ...x }));
  const peauSeg = oss.peau(segGeo, [cache, M.segments]);
  peauSeg.visible = false;
  // Ailes repliées et queue fermée.
  const plisGeo = attribuerReflet(lierOs(plisD, io));
  const plisM = ouvrable(materiauPlumage({ echelle: 11, force: 0.25, bosse: 0.3 }));
  const plis = oss.peau(plisGeo, plisM);
  // Plumes de vol (séparées), comme le pigeon simple.
  const rem = texRemige();
  const plumesM = new THREE.MeshStandardMaterial({ vertexColors: true, map: rem.map, normalMap: rem.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.75, side: THREE.DoubleSide });
  // Dessous des rémiges (face avant des plumes) plus pâle, gris argenté, comme chez le vrai pigeon.
  // L'ordre des sommets diffère d'une aile à l'autre : le dessous se repère à la normale de repos.
  plumesM.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vDessous;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDessous = normal.y < 0.0 ? 1.0 : 0.0;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vDessous;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nif (gl_FrontFacing == (vDessous > 0.5)) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.74, 0.77), 0.6);');
  };
  plumesM.customProgramCacheKey = () => 'remiges-dessous';
  const segment = segmentsPigeon(oss);
  // Ailes déployées : bord d'attaque et couvertures sculptés.
  const aileGeo = attribuerReflet(lierOs(aileD, io));
  const aileM = materiauPlumage({ echelle: 13, force: 0.22, bosse: 0.28, side: THREE.DoubleSide });
  const membranesM = oss.peau(aileGeo, aileM);
  const membranesC = oss.peau(varianteSegments(aileGeo, segment), M.segments);
  const plumesMs = oss.peau(g.plumesGeo, plumesM);
  const plumesCM = new THREE.MeshStandardMaterial({ vertexColors: true, map: rem.map, roughness: 0.6, side: THREE.DoubleSide });
  const plumesC = oss.peau(varianteSegments(g.plumesGeo, (i) => segment(i) || null), plumesCM);
  for (const x of [g.corpsGeo, g.couGeo, g.becGeo, g.pattesGeo, g.membranesGeo]) x.dispose();
  // Yeux : iris orange strié, pupille noire, vernis.
  const oeilM = materiauOeil('#e2681a', { anneau: '#f0b040' });
  const yeux = [1, -1].map((s) => {
    const e = oeilOiseau(0.0042, s, oeilM);
    e.position.set(0.1055 - 0.092, 0.0655 - 0.056, 0.0102 * s);
    oss.par.tete.add(e);
    return e;
  });
  const os = squelettePigeon(oss);
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0], peau, peauSeg, plis, membranesM, membranesC, plumesMs, plumesC);
  let etat = { c: 'entier', plie: true };
  const appliquer = () => {
    const { c, plie } = etat;
    const entier = c === 'entier';
    peau.material = entier ? [plumageM, plumageM] : c === 'locomoteur' ? [M.fantome, cache] : [M.fantome, M.fantome];
    peau.castShadow = entier;
    peauSeg.visible = c === 'locomoteur';
    plis.visible = entier && plie;
    membranesM.visible = (entier && !plie) || c === 'squelette';
    plumesMs.visible = membranesM.visible;
    membranesM.material = entier ? aileM : M.fantome;
    plumesMs.material = entier ? plumesM : M.fantome;
    membranesC.visible = c === 'locomoteur';
    plumesC.visible = c === 'locomoteur';
    yeux.forEach((o) => (o.visible = entier));
    for (const o of os) o.visible = c === 'squelette';
  };
  appliquer();
  yeux.forEach((o) => (o.userData.piece = 'oeil'));
  aileM.userData.cote = plumesM.userData.cote = THREE.DoubleSide;
  const modele = {
    oss,
    peaux: [{ mesh: peau, materiau: [plumageM, plumageM] }, { mesh: plis, materiau: plisM }, { mesh: membranesM, materiau: aileM }, { mesh: plumesMs, materiau: plumesM }],
    portee: (m) => (m === plis ? etat.plie : m === membranesM || m === plumesMs ? !etat.plie : true),
    yeux,
    ecorcher: ecorcherSur(groupe, oss),
    groupe,
    os: oss.par,
    materiaux: [plumageM, plisM, aileM, plumesM, plumesCM, oeilM, cache],
    couche: (c) => {
      etat = { ...etat, c };
      appliquer();
    },
    plier: (plie) => {
      if (plie === etat.plie) return;
      etat = { ...etat, plie };
      appliquer();
      modele.apres?.();
    },
  };
  return modele;
}

/**
 * Pigeon biset (gris bleuté, deux barres noires sur l'aile, cou irisé). `allure` : null (posé),
 * 'battu' (vol battu), 'plane' (vol plané) ou 'marche'. Repère : corps à l'origine, sol posé à
 * y = SOL_PIGEON.
 */
export function Pigeon({ allure = null, vitesse = 0, cadence = 1, ralenti = 1, couche = 'entier', onOs, onModele, ...props }) {
  const { anime } = useAmbiance();
  const corpsS = useSculpture('pigeon');
  const plisS = useSculpture('pigeon-plis');
  const aileS = useSculpture('pigeon-aile');
  const pret = corpsS.donnees && plisS.donnees && aileS.donnees;
  const rate = corpsS.erreur || plisS.erreur || aileS.erreur;
  const modele = useMemo(
    () => (pret ? pigeonSculpte(corpsS.donnees, plisS.donnees, aileS.donnees) : rate ? pigeonProcedural() : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [corpsS.donnees, plisS.donnees, aileS.donnees, rate],
  );
  const vol = allure === 'battu' || allure === 'plane';
  useEffect(() => {
    modele?.couche(couche);
    modele?.plier?.(!vol);
  }, [modele, couche, vol]);
  useEffect(() => {
    if (modele) onOs?.(modele.os);
  }, [modele, onOs]);
  useEffect(() => {
    onModele?.(modele);
  }, [modele, onModele]);
  useEffect(
    () => () => {
      modele?.groupe.traverse((o) => {
        if (o.isMesh && !o.userData.partage) o.geometry.dispose();
      });
      modele?.materiaux.forEach((m) => m.dispose());
    },
    [modele],
  );
  const cycle = useRef(0);
  useFrame((_, dt) => {
    if (!modele) return;
    const d = Math.min(dt, 0.05);
    if (anime && allure) cycle.current = frac(cycle.current + d * rythme() * (cadence || 0.5) * ralenti);
    const c = anime ? cycle.current : allure === 'battu' ? 0.45 : 0.3;
    poserPigeon(modele.os, allure, c, vitesse, cadence, anime ? TEMPS.value : 0, couche !== 'entier');
  });
  if (!modele) return null;
  return <primitive object={modele.groupe} {...props} />;
}


// ——— Tilapia du Nil ——————————————————————————————————————————————————————————————————————

/** Membrane de nageoire : rayons fins, transparence. */
function texNageoire() {
  return fabriquer('nageoire-rayons', (u, v, o) => {
    const r = 0.5 + 0.5 * Math.cos(u * 26 * Math.PI * 2);
    const rayon = lisse(0.82, 1, r);
    const grain = perlin2(u * 30, v * 30, 30, 30);
    const l = 0.85 + rayon * 0.15 + grain * 0.04;
    o.c = [l, l, l];
    o.h = 0.4 + rayon * 0.5;
    o.r = 0.4;
    o.a = 0.72 + rayon * 0.26;
  }, { relief: 1.4, taille: 128 });
}

/** Nageoire : bande entre une ligne de base et un bord (points [x, y, z]), u le long des rayons. */
function nageoire(base, bord, { rayons = 14, rangs = 4 } = {}) {
  const cb = new THREE.CatmullRomCurve3(base.map((p) => new THREE.Vector3(...p)));
  const ce = new THREE.CatmullRomCurve3(bord.map((p) => new THREE.Vector3(...p)));
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= rayons; i++) {
    const u = i / rayons;
    const a = cb.getPointAt(u);
    const b = ce.getPointAt(u);
    for (let j = 0; j <= rangs; j++) {
      const v = j / rangs;
      const p = a.clone().lerp(b, v);
      pos.push(p.x, p.y, p.z);
      uv.push(u, v);
    }
  }
  for (let i = 0; i < rayons; i++)
    for (let j = 0; j < rangs; j++) {
      const a = i * (rangs + 1) + j;
      const b = a + rangs + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return { g, cb, ce };
}

const CHAINE_POISSON = [[0.04, 0, 0], [0.02, 0, 0], [-0.02, 0, 0], [-0.055, 0, 0], [-0.085, 0, 0], [-0.103, 0, 0], [-0.165, 0, 0]];
const OS_QUEUE = ['corps', 'q1', 'q2', 'q3', 'q4', 'q5'];
const NAGEOIRES = {
  dorsale: [
    [[0.066, 0.05, 0], [0.04, 0.056, 0], [0.0, 0.057, 0], [-0.04, 0.047, 0], [-0.07, 0.029, 0], [-0.089, 0.018, 0]],
    [[0.062, 0.063, 0], [0.036, 0.08, 0], [-0.004, 0.086, 0], [-0.046, 0.087, 0], [-0.088, 0.07, 0], [-0.118, 0.038, 0]],
  ],
  anale: [
    [[-0.018, -0.041, 0], [-0.05, -0.032, 0], [-0.084, -0.017, 0]],
    [[-0.026, -0.058, 0], [-0.07, -0.066, 0], [-0.11, -0.034, 0]],
  ],
  caudale: [
    [[-0.101, 0.017, 0], [-0.104, 0.008, 0], [-0.105, 0, 0], [-0.104, -0.008, 0], [-0.101, -0.017, 0]],
    [[-0.146, 0.04, 0], [-0.153, 0.02, 0], [-0.155, 0, 0], [-0.153, -0.02, 0], [-0.146, -0.04, 0]],
  ],
};

function ossatureTilapia() {
  const o = new Ossature();
  o.os('corps', null, [0.04, 0, 0]);
  o.os('tete', 'corps', [0.04, 0, 0]);
  o.os('q1', 'corps', [0.02, 0, 0]);
  o.os('q2', 'q1', [-0.02, 0, 0]);
  o.os('q3', 'q2', [-0.055, 0, 0]);
  o.os('q4', 'q3', [-0.085, 0, 0]);
  o.os('q5', 'q4', [-0.103, 0, 0]);
  for (const [c, s] of COTES) {
    o.os(`pect${c}`, 'tete', [0.064, -0.012, 0.021 * s]);
    o.os(`pelv${c}`, 'corps', [0.053, -0.043, 0.007 * s]);
  }
  return o.finir();
}

function geoTilapia(o) {
  const io = (n) => o.i(n);
  const tronc = corps({
    points: [
      [-0.106, 0.0, 0],
      [-0.085, 0.002, 0],
      [-0.05, 0.006, 0],
      [0.0, 0.008, 0],
      [0.05, 0.006, 0],
      [0.095, 0.0, 0],
      [0.13, -0.006, 0],
      [0.153, -0.011, 0],
    ],
    rayons: profil([
      [0, 0.005, 0.014],
      [0.08, 0.009, 0.021],
      [0.22, 0.017, 0.041],
      [0.42, 0.022, 0.056],
      [0.6, 0.023, 0.055],
      [0.78, 0.02, 0.044],
      [0.9, 0.0145, 0.031],
      [0.97, 0.009, 0.018],
      [1, 0.004, 0.007],
    ]),
    segments: 56,
    radial: 26,
    forme: (a, t) => 1 + 0.07 * Math.sin(a) * lisse(0.6, 0.85, t) - 0.04 * Math.max(0, -Math.sin(a)) * lisse(0.85, 0.97, t),
  });
  const poidsCorps = (g) => chaine(g, CHAINE_POISSON, OS_QUEUE.map(io), { base: io('tete'), fondu: 0.016 });
  poidsCorps(tronc);
  const levres = rigide(new THREE.TorusGeometry(0.0065, 0.0026, 8, 16).rotateY(Math.PI / 2).scale(1, 0.75, 1).translate(0.151, -0.011, 0), io('tete'));
  const ecaillesTex = repeter(ecailles(14), 4, 4);
  const corpsGeo = fusion([tronc, levres]);
  peindre(corpsGeo, (x, y, z) => {
    C.set('#a7aea2').lerp(C2.set('#5c6850'), lisse(0.0, 0.05, y)).lerp(C2.set('#dedfd5'), lisse(-0.012, -0.045, y) * 0.85);
    const barre = 0.5 + 0.5 * Math.cos(x * 190 + 2 * fbm3(x * 30, y * 30, 1));
    if (x < 0.075 && x > -0.1) C.multiplyScalar(1 - 0.09 * lisse(0.6, 0.95, barre) * lisse(-0.035, 0.015, y));
    const arc = Math.hypot((x - 0.112) / 0.028, (y - 0.0) / 0.034);
    if (arc > 0.92 && arc < 1.04 && x < 0.115) C.multiplyScalar(0.72); // bord de l'opercule
    if (x > 0.075 && x < 0.088 && y > 0.002 && y < 0.018) C.lerp(C2.set('#2b2a25'), 0.55); // tache operculaire
    if (x > 0.145) C.set('#6f6a5c');
    return C.multiplyScalar(0.95 + 0.1 * fbm3(x * 80, y * 80, z * 80));
  });
  // Nageoires impaires (déformées avec le corps) et paires (os propres).
  const impaires = [];
  const rayonsOs = [];
  for (const [nom, [b, e]] of Object.entries(NAGEOIRES)) {
    const { g, cb, ce } = nageoire(b, e, { rayons: nom === 'dorsale' ? 26 : nom === 'caudale' ? 16 : 12, rangs: nom === 'caudale' ? 28 : 10 });
    poidsCorps(g);
    peindre(g, (x, y, z, i) => {
      const u = g.attributes.uv.getX(i);
      const v = g.attributes.uv.getY(i);
      C.set('#8d8f7f');
      // Caudale à bandes verticales régulières (signe du tilapia du Nil), dorsale tachetée en biais.
      if (nom === 'caudale') C.lerp(C2.set('#2f2e28'), 0.62 * lisse(0.2, 0.6, Math.sin(v * Math.PI * 9 + 0.6)));
      else if (nom === 'dorsale' && Math.sin(u * 40 + v * 9) > 0.55) C.lerp(C2.set('#3d3b33'), 0.55);
      if (v > 0.85) C.lerp(C2.set(nom === 'caudale' || nom === 'dorsale' ? '#b8554a' : '#8d7d6c'), 0.6);
      g.userData.role = nom;
      return C;
    });
    g.userData.role = nom;
    impaires.push(g);
    const n = nom === 'dorsale' ? 24 : nom === 'caudale' ? 14 : 10;
    for (let k = 0; k <= n; k++) {
      const u = k / n;
      const a = cb.getPointAt(u);
      const b2 = ce.getPointAt(u);
      const r = new THREE.TubeGeometry(new THREE.LineCurve3(a, b2), 2, nom === 'dorsale' && u < 0.45 ? 0.0011 : 0.0007, 4);
      rayonsOs.push(poidsCorps(r));
    }
  }
  const paires = [];
  for (const [c, s] of COTES) {
    const pe = nageoire(
      [[0.066, -0.006, 0.022 * s], [0.0645, -0.011, 0.023 * s], [0.063, -0.016, 0.022 * s]],
      [[0.036, 0.003, 0.03 * s], [0.027, -0.012, 0.033 * s], [0.037, -0.027, 0.029 * s]],
      { rayons: 10, rangs: 3 },
    );
    rigide(pe.g, io(`pect${c}`));
    pe.g.userData.role = 'paire';
    paires.push(pe.g);
    const pv = nageoire([[0.056, -0.042, 0.006 * s], [0.05, -0.045, 0.007 * s]], [[0.02, -0.058, 0.014 * s], [0.024, -0.068, 0.011 * s]], { rayons: 6, rangs: 3 });
    rigide(pv.g, io(`pelv${c}`));
    pv.g.userData.role = 'paire';
    paires.push(pv.g);
    for (const [nage, os] of [
      [pe, `pect${c}`],
      [pv, `pelv${c}`],
    ])
      for (let k = 0; k <= 6; k++) rayonsOs.push(rigide(new THREE.TubeGeometry(new THREE.LineCurve3(nage.cb.getPointAt(k / 6), nage.ce.getPointAt(k / 6)), 2, 0.0006, 4), io(os)));
  }
  for (const g of paires) peindre(g, (x, y, z, i) => C.set('#9a9688').lerp(C2.set('#c07a66'), lisse(0.6, 1, g.attributes.uv.getY(i)) * 0.5));
  // Couleur de rôle de chaque nageoire (couche « organes locomoteurs »).
  const ROLE = { caudale: '#f08a1c', dorsale: '#2f6fe0', anale: '#2f6fe0', paire: '#22a447' };
  const roles = [...impaires, ...paires].map((g) => {
    const r = g.clone();
    uni(r, ROLE[g.userData.role]);
    return r;
  });
  const nageoiresGeo = fusion([...impaires, ...paires]);
  const nageoiresRole = fusion(roles);
  // Squelette : crâne, vertèbres, côtes, épines, rayons des nageoires.
  const os = [...rayonsOs];
  os.push(rigide(new THREE.SphereGeometry(1, 14, 10).scale(0.032, 0.022, 0.011).translate(0.108, 0.006, 0), io('tete')));
  for (let k = 0; k < 26; k++) {
    const x = 0.075 - k * 0.0068;
    const v = new THREE.SphereGeometry(1, 8, 6).scale(0.0032, 0.0034, 0.0034).translate(x, 0.004, 0);
    os.push(poidsCorps(v));
    const haut = x > -0.09 ? 0.04 * Math.min(1, (x + 0.12) / 0.1) : 0.012;
    os.push(poidsCorps(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x, 0.006, 0), new THREE.Vector3(x - 0.008, 0.006 + haut, 0)), 2, 0.0007, 4)));
    if (x < -0.005) os.push(poidsCorps(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x, 0.002, 0), new THREE.Vector3(x - 0.008, 0.002 - haut * 0.85, 0)), 2, 0.0007, 4)));
    else if (x < 0.07)
      for (const s2 of [1, -1])
        os.push(poidsCorps(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x, 0.002, 0.002 * s2), new THREE.Vector3(x - 0.004, -0.018, 0.017 * s2), new THREE.Vector3(x - 0.01, -0.036, 0.008 * s2)]), 6, 0.0007, 4)));
  }
  const osGeo = fusion(os);
  return { corpsGeo, nageoiresGeo, nageoiresRole, osGeo, ecaillesTex };
}

/** Tilapia de secours, tout en géométrie simple (modèle sculpté introuvable). */
function tilapiaProcedural() {
  const oss = ossatureTilapia();
  const g = geoTilapia(oss);
  const peauM = new THREE.MeshPhysicalMaterial({ vertexColors: true, normalMap: g.ecaillesTex.normalMap, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.38, clearcoat: 0.3, clearcoatRoughness: 0.35, iridescence: 0.3 });
  const nag = texNageoire();
  const nageoiresM = new THREE.MeshStandardMaterial({ vertexColors: true, map: nag.map, normalMap: nag.normalMap, roughness: 0.45, transparent: true, side: THREE.DoubleSide, depthWrite: false });
  const roleM = new THREE.MeshStandardMaterial({ vertexColors: true, map: nag.map, roughness: 0.45, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0]);
  const corpsM = oss.peau(g.corpsGeo, peauM);
  const nageoiresMs = oss.peau(g.nageoiresGeo, nageoiresM);
  const nageoiresC = oss.peau(g.nageoiresRole, roleM);
  nageoiresC.visible = false;
  nageoiresMs.castShadow = false;
  const osM = oss.peau(g.osGeo, materiaux().os);
  osM.visible = false;
  groupe.add(corpsM, nageoiresMs, nageoiresC, osM);
  const oeilM = new THREE.MeshPhysicalMaterial({ color: '#0c0c0a', roughness: 0.05, clearcoat: 1 });
  const irisM = new THREE.MeshStandardMaterial({ color: '#c9a84a', roughness: 0.4 });
  for (const s of [1, -1]) {
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 14, 10), irisM);
    iris.position.set(0.124 - 0.04, 0.012, 0.0115 * s);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.0048, 12, 8), oeilM);
    p.position.set(0.0012, 0, 0.0042 * s);
    iris.add(p);
    oss.par.tete.add(iris);
  }
  const parts = {
    peau: [
      { mesh: corpsM, normal: peauM, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: nageoiresMs, normal: nageoiresM, fantomeSi: ['squelette'] },
    ],
    organes: [
      { mesh: nageoiresMs, couleur: null },
      { mesh: nageoiresC, couleur: nageoiresC },
    ],
    os: [osM],
  };
  return { groupe, os: oss.par, materiaux: [peauM, nageoiresM, roleM, oeilM, irisM], couche: (c) => appliquerCouche(parts, c) };
}

/** Corps sculpté (écailles, opercule, lèvres) ; nageoires à rayons et squelette du modèle simple. */
function tilapiaSculpte(donnees) {
  const oss = ossatureTilapia();
  const g = geoTilapia(oss);
  g.corpsGeo.dispose();
  const geo = lierOs(donnees, (n) => oss.i(n));
  // Reflet argenté des flancs ; museau et lèvres sans écailles.
  attribuerReflet(geo, (x, y) => {
    const h = hauteurTilapia(x, y);
    return [0.45 * lisse(0.7, 0.1, h) * lisse(-0.9, -0.3, h) * lisse(0.13, 0.1, x), lisse(0.128, 0.14, x)];
  });
  const peauM = ouvrable(materiauPlumage({ motif: 'ecailles', echelle: 13, aniso: [1, 1], force: 0.3, bosse: 0.7, irisation: true, roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.3, sheen: 0 }));
  const nag = texNageoire();
  const nageoiresM = new THREE.MeshStandardMaterial({ vertexColors: true, map: nag.map, normalMap: nag.normalMap, roughness: 0.45, transparent: true, side: THREE.DoubleSide, depthWrite: false });
  const roleM = new THREE.MeshStandardMaterial({ vertexColors: true, map: nag.map, roughness: 0.45, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0]);
  const corpsM = oss.peau(geo, peauM);
  const nageoiresMs = oss.peau(g.nageoiresGeo, nageoiresM);
  const nageoiresC = oss.peau(g.nageoiresRole, roleM);
  nageoiresC.visible = false;
  nageoiresMs.castShadow = false;
  const osM = oss.peau(g.osGeo, materiaux().os);
  osM.visible = false;
  groupe.add(corpsM, nageoiresMs, nageoiresC, osM);
  // Œil de poisson : grande pupille noire, iris doré.
  const oeilM = materiauOeil('#c9a24a', { pupille: 0.13, rayonIris: 0.34, anneau: '#e6cf78' });
  const yeux = [1, -1].map((s) => {
    const e = oeilOiseau(0.0068, s, oeilM);
    e.position.set(0.124 - 0.04, 0.012, 0.0106 * s);
    oss.par.tete.add(e);
    return e;
  });
  const parts = {
    peau: [
      { mesh: corpsM, normal: peauM, fantomeSi: ['locomoteur', 'squelette'] },
      { mesh: nageoiresMs, normal: nageoiresM, fantomeSi: ['squelette'] },
    ],
    organes: [
      { mesh: nageoiresMs, couleur: null },
      { mesh: nageoiresC, couleur: nageoiresC },
    ],
    os: [osM],
  };
  yeux.forEach((o) => (o.userData.piece = 'oeil'));
  return {
    oss,
    peaux: [{ mesh: corpsM, materiau: peauM }],
    yeux: [...yeux, nageoiresMs],
    gene: ['pectG'],
    groupe,
    os: oss.par,
    materiaux: [peauM, nageoiresM, roleM, oeilM],
    couche: (c) => {
      appliquerCouche(parts, c);
      yeux.forEach((o) => (o.visible = c === 'entier'));
    },
  };
}

/**
 * Tilapia du Nil (≈ 30 cm). `allure` : null (immobile, nageoires qui frémissent), 'lente' ou
 * 'rapide'. Tête vers +x, centré sur l'origine. `fige` : aucun mouvement (poisson cuit).
 */
export function TilapiaNageur({ allure = null, cadence = 2.5, ralenti = 1, couche = 'entier', fige = false, onOs, onModele, ...props }) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useSculpture('tilapia');
  const modele = useMemo(() => (donnees ? tilapiaSculpte(donnees) : erreur ? tilapiaProcedural() : null), [donnees, erreur]);
  useEffect(() => {
    modele?.couche(couche);
  }, [modele, couche]);
  useEffect(() => {
    if (modele) onOs?.(modele.os);
  }, [modele, onOs]);
  useEffect(() => {
    onModele?.(modele);
  }, [modele, onModele]);
  useEffect(
    () => () => {
      modele?.groupe.traverse((o) => {
        if (o.isMesh && !o.userData.partage) o.geometry.dispose();
      });
      modele?.materiaux.forEach((m) => m.dispose());
    },
    [modele],
  );
  const cycle = useRef(0);
  useFrame((_, dt) => {
    if (!modele || fige) return;
    const d = Math.min(dt, 0.05);
    const f = allure ? cadence : 0.6;
    if (anime) cycle.current = frac(cycle.current + d * rythme() * f * ralenti);
    const c = anime ? cycle.current : 0.2;
    const os = modele.os;
    const ampl = allure === 'rapide' ? 1 : allure === 'lente' ? 0.55 : 0.12;
    const A = [0.02, 0.05, 0.09, 0.14, 0.2, 0.26];
    OS_QUEUE.forEach((n, i) => {
      os[n].rotation.y = A[i] * ampl * Math.sin(T2 * c - i * 0.7);
    });
    os.tete.rotation.y = -0.05 * ampl * Math.sin(T2 * c + 0.4);
    const t = anime ? TEMPS.value : 0;
    for (const [cc, s] of COTES) {
      const rame = allure === 'rapide' ? -0.55 : allure === 'lente' ? -0.1 + 0.45 * Math.sin(T2 * c * 0.5 + (s > 0 ? 0 : Math.PI)) : 0.25 * Math.sin(t * 2.2 + s);
      os[`pect${cc}`].rotation.y = s * rame;
      os[`pelv${cc}`].rotation.x = s * (allure === 'rapide' ? 0.3 : 0.1 * Math.sin(t * 1.7));
    }
  });
  if (!modele) return null;
  return <primitive object={modele.groupe} {...props} />;
}

/** Position de repos d'un os du cheval (pour poser des étiquettes). */
export const POINTS_CHEVAL = {
  bras: [(AV.epaule[0] + AV.coude[0]) / 2, (AV.epaule[1] + AV.coude[1]) / 2, 0.17],
  avantBras: [(AV.coude[0] + AV.carpe[0]) / 2, (AV.coude[1] + AV.carpe[1]) / 2, 0.17],
  main: [AV.carpe[0], (AV.carpe[1] + AV.sol[1]) / 2, 0.17],
  sabot: [AV.sol[0], 0.04, 0.17],
};
export { geoOreille, Ossature, chaine, rigide, fusion, peindre, uni, varianteSegments, osLong, mergeNonIndexe, ellipsoide, materiaux, appliquerCouche, ik2, angleBas, versBas };
