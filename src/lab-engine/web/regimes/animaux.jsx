'use client';
// Les sept animaux de l'atelier « régimes alimentaires » (SVT 5e, L3), sculptés dans la
// bibliothèque SVT. Chacun a trois états : vivant (peau, la bouche s'ouvre), crâne (peau de verre,
// dents ou pièces buccales visibles) et digestif (peau de verre, organes, bouchée qui avance). La
// mâchoire suit les curseurs de l'élève, puis mâche dix fois à chaque geste « mâcher ».
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { INFO } from '@/lab-engine/models/regimes/modele';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, lisse } from '../svt3d/bruit';
import { materiauVerre, poserPieces } from '../svt3d/anatomie';
import { useAnimal } from '../svt3d/animaux-legers';
import { criquetSculpte } from '../svt3d/especes';
import { CorpsTransparent } from '../svt3d/corps';
import { Habitant } from '../svt3d/habitants';
import { geoOreille } from '../svt3d/locomotion';
import { ANCRES_ANOPHELE, Anophele } from '../svt3d/moustiques';
import { Ossature } from '../svt3d/ossature';
import { attribuerReflet, materiauOeil, materiauPlumage, oeilOiseau } from '../svt3d/peaux';
import { geoMeches, texMeches } from '../svt3d/poils';
import { epervierSculpte, pouleSculptee } from '../svt3d/savane';
import { lierOs, useSculpture } from '../svt3d/sculpture/charger';
import { TRAJETS } from '../svt3d/sculpture/anatomie/trajets';
import { JOINTS as OS_HOMME } from '../svt3d/sculpture/anatomie/homme-crane';
import * as V from '../svt3d/sculpture/vache';
import * as L from '../svt3d/sculpture/lion';

// ——— Vache et lion ————————————————————————————————————————————————————————————————————————————

function ossature(J, parents) {
  const o = new Ossature();
  for (const [n, p] of Object.entries(J)) o.os(n, parents[n] ?? null, p);
  return o.finir();
}
/** Mèches rattachées à deux os : `poids(x, y, z)` = part du second. */
function lierMeches(g, a, b = a, poids = () => 0) {
  const p = g.attributes.position;
  const si = new Uint16Array(p.count * 4);
  const sw = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const w = poids(p.getX(i), p.getY(i), p.getZ(i));
    si[i * 4] = a;
    si[i * 4 + 1] = b;
    sw[i * 4] = 1 - w;
    sw[i * 4 + 1] = w;
  }
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  return g;
}
/**
 * Lèvres bien séparées : devant la commissure, la peau du haut suit le crâne et celle du bas la
 * mâchoire (le fichier fond les deux os sur quelques millimètres).
 */
function separerLevres(geo, A, iTete, iMach) {
  const p = geo.attributes.position;
  const si = geo.attributes.skinIndex;
  const sw = geo.attributes.skinWeight.clone();
  const { u0, v: ligne } = A.BOUCHE;
  for (let i = 0; i < p.count; i++) {
    const [x, y] = [p.getX(i) - A.O_TETE[0], p.getY(i) - A.O_TETE[1]];
    const u = x * A.U_TETE[0] + y * A.U_TETE[1];
    const v = x * A.V_TETE[0] + y * A.V_TETE[1];
    if (u < u0 - 0.03 || u > 0.6 || Math.abs(v) > 0.3) continue;
    const b = lisse(u0 - 0.03, u0 + 0.02, u);
    const bas = v < ligne(u) ? 1 : 0;
    const w = [0, 1, 2, 3].map((q) => sw.getComponent(i, q));
    const j = [0, 1, 2, 3].map((q) => si.getComponent(i, q));
    let [m, reste] = [0, 0];
    w.forEach((q, k) => (j[k] === iMach ? (m += q) : (reste += q)));
    if (m + reste <= 0) continue;
    m += (bas - m) * b;
    si.setXYZW(i, iTete, iMach, 0, 0);
    sw.setXYZW(i, 1 - m, m, 0, 0);
  }
  geo.setAttribute('skinWeight', sw);
  // Quelques triangles relient encore les deux lèvres au bout du museau : on les retire.
  const mach = (i) => (si.getY(i) === iMach && si.getX(i) === iTete ? sw.getY(i) : -1);
  const idx = Array.from(geo.index.array);
  const garde = [];
  for (let i = 0; i < idx.length; i += 3) {
    const w = [mach(idx[i]), mach(idx[i + 1]), mach(idx[i + 2])];
    const pont = Math.min(...w) >= 0 && Math.max(...w) - Math.min(...w) > 0.8;
    if (!pont) garde.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  geo.setIndex(garde);
}
const enTete = (oss, m, p) => {
  const t = oss.abs.tete;
  m.position.set(p[0] - t[0], p[1] - t[1], p[2]);
  oss.par.tete.add(m);
  return m;
};
const courbe3 = (pts, n = 7) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))).getPoints(n);
const matPoils = (reste) => new THREE.MeshStandardMaterial({ map: texMeches(11), alphaTest: 0.36, side: THREE.DoubleSide, roughness: 0.88, ...reste });

export function vacheSculptee(donnees) {
  const oss = ossature(V.JOINTS, { cou: 'corps', tete: 'cou', machoire: 'tete', q1: 'corps', q2: 'q1' });
  const geo = lierOs(donnees, (n) => oss.i(n));
  separerLevres(geo, V, oss.i('tete'), oss.i('machoire'));
  attribuerReflet(geo);
  const robe = materiauPlumage({ motif: 'poils', echelle: 3.2, force: 0.12, bosse: 0.22, roughness: 0.78, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color('#fff2dc') });
  const groupe = new THREE.Group();
  const peau = oss.peau(geo, robe);
  groupe.add(oss.liste[0], peau);
  const habits = [];
  const matOreille = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  for (const [s] of V.COTES) {
    const g = geoOreille({ longueur: 0.2, rayon: 0.05, robe: '#d9cdb8', bord: '#a3937c', creux: '#c9a596' });
    g.rotateZ(0.25);
    g.rotateX(s * 1.72);
    g.rotateY(-s * 0.3);
    const m = new THREE.Mesh(g, matOreille);
    m.castShadow = true;
    m.userData.oreille = s;
    habits.push(enTete(oss, m, V.T(0.045, -0.02, 0.088 * s)));
  }
  const oeil = new THREE.MeshPhysicalMaterial({ color: '#1c1009', roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 });
  const yeux = V.COTES.map(([s]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.021, 20, 16), oeil);
    m.scale.set(1.15, 0.92, 0.8);
    m.rotation.z = V.ROT_TETE;
    return enTete(oss, m, V.T(0.155, -0.002, 0.094 * s));
  });
  // Toupillon de la queue.
  const r = alea(5);
  const meches = Array.from({ length: 34 }, () => {
    const z = (r() - 0.5) * 0.05;
    const x = -0.835 + (r() - 0.5) * 0.04;
    return { points: courbe3([[x, 0.62, z], [x - 0.012, 0.5, z * 1.7], [x + 0.005, 0.38 - r() * 0.05, z * 1.5]]), largeur: 0.03, largeurFin: 0.012 };
  });
  const toupet = oss.peau(lierMeches(geoMeches(meches), oss.i('q2')), matPoils({ color: '#2b211b' }));
  groupe.add(toupet);
  habits.push(toupet);
  return { groupe, os: oss.par, oss, peaux: [{ mesh: peau, materiau: robe }], habits, yeux };
}

/** Crinière : mèches en rangs, des épaules à la face, par-dessus la masse sculptée. */
function crinsLion(oss, dense) {
  const h = alea(7);
  const pos = [];
  const teintes = [];
  const C = new THREE.Color();
  const clair = new THREE.Color('#b07a3c');
  const moyen = new THREE.Color('#6f4a20');
  const sombre = new THREE.Color('#2b1a0c');
  const RANGS = dense ? 11 : 7;
  const mechesT = [];
  for (let r = RANGS - 1; r >= 0; r--) {
    const a = r / (RANGS - 1);
    const cx = 0.81 - 0.38 * a;
    const cy = 1.1 - 0.18 * a;
    const R = 0.142 + 0.058 * Math.sin(a * Math.PI * 0.8) + 0.024 * a;
    const n = Math.round((dense ? 40 : 24) + a * 10);
    for (let i = 0; i < n; i++) {
      const g = ((i + h()) / n) * Math.PI * 2;
      const hy = Math.cos(g);
      const cz = Math.sin(g);
      const bas = lisse(0.3, -0.9, hy);
      const R1 = R * (0.92 + 0.14 * h());
      const p = [cx - 0.54 * hy * R1, cy + 0.84 * hy * R1, cz * R1 * 0.92];
      const l = (0.15 + 0.07 * h()) * (1 + 0.45 * bas);
      const d = [-0.84 * (0.9 - 0.5 * bas) - 0.54 * hy * 0.35, -0.75 - 0.45 * bas + Math.max(0, hy) * 0.75, cz * (0.55 + 0.25 * h())];
      const k = Math.hypot(...d);
      const q = d.map((x) => x / k);
      const o = 0.02 + 0.012 * h();
      const b = [p[0] + q[0] * l * 0.5 + q[0] * o, p[1] + q[1] * l * 0.45 + 0.012, p[2] + q[2] * l * 0.6];
      const e = [b[0] + q[0] * l * 0.4 - 0.01, b[1] + q[1] * l * 0.6 - 0.03, b[2] + q[2] * l * 0.18];
      mechesT.push({ points: courbe3([p, b, e], 6), largeur: 0.05, largeurFin: 0.02, cote: cz > 0 ? 1 : -1 });
      C.copy(clair).lerp(moyen, lisse(0, 0.3, a + 0.12 * h())).lerp(sombre, Math.min(1, lisse(0.45, 0.95, a) * 0.75 + bas * 0.45 + h() * 0.2));
      teintes.push(C.clone());
    }
  }
  // Collerette : poils courts dressés autour de la face, plus clairs.
  for (let i = 0; i < (dense ? 90 : 46); i++) {
    const g = ((i + h()) / (dense ? 90 : 46)) * Math.PI * 2;
    const [hy, cz] = [Math.cos(g), Math.sin(g)];
    const R = 0.118 + 0.012 * h();
    const p = [0.825 - 0.54 * hy * R + (hy < 0 ? 0.02 : 0), 1.108 + 0.84 * hy * R, cz * R * 0.95];
    const l = 0.075 + 0.05 * h() + 0.05 * Math.max(0, -hy);
    const b = [p[0] - 0.02 - 0.45 * hy * l * 0.4, p[1] + hy * l * 0.5 - 0.004, p[2] + cz * l * 0.55];
    const e = [b[0] - l * 0.45, b[1] + hy * l * 0.2 - 0.03, b[2] + cz * l * 0.2];
    mechesT.push({ points: courbe3([p, b, e], 6), largeur: 0.042, largeurFin: 0.014 });
    teintes.push(C.copy(clair).lerp(moyen, h() * 0.45).clone());
  }
  const g = geoMeches(mechesT, { cote: [0, 0, 1] });
  const parMeche = g.attributes.position.count / mechesT.length;
  for (let i = 0; i < g.attributes.position.count; i++) {
    const c = teintes[Math.floor(i / parMeche)];
    pos.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(pos, 3));
  return oss.peau(lierMeches(g, oss.i('cou'), oss.i('tete'), (x) => lisse(0.66, 0.8, x)), matPoils({ vertexColors: true, roughness: 0.7 }));
}

function lionSculpte(donnees, dense) {
  const oss = ossature(L.JOINTS, { cou: 'corps', tete: 'cou', machoire: 'tete', q1: 'corps', q2: 'q1', q3: 'q2' });
  const geo = lierOs(donnees, (n) => oss.i(n));
  separerLevres(geo, L, oss.i('tete'), oss.i('machoire'));
  attribuerReflet(geo);
  const robe = materiauPlumage({ motif: 'poils', echelle: 4, force: 0.16, bosse: 0.25, roughness: 0.8, sheen: 0.4, sheenRoughness: 0.5, sheenColor: new THREE.Color('#f3d7a4') });
  const groupe = new THREE.Group();
  const peau = oss.peau(geo, robe);
  groupe.add(oss.liste[0], peau);
  const crins = crinsLion(oss, dense);
  groupe.add(crins);
  const iris = materiauOeil('#e9c257', { pupille: 0.09, rayonIris: 0.3, anneau: '#f7e3a4' });
  const yeux = L.COTES.map(([s]) => {
    const e = oeilOiseau(0.0165, s, iris);
    // Le regard d'un félin est tourné vers l'avant.
    e.rotation.set(0, s * 0.95, 0);
    return enTete(oss, e, L.T(0.201, 0.008, 0.0665 * s));
  });
  // Moustaches.
  const r = alea(3);
  const pts = [];
  for (const [s] of L.COTES)
    for (let i = 0; i < 11; i++) {
      const p = L.T(0.29 + 0.03 * r(), -0.045 - 0.02 * r(), 0.066 * s);
      const c = courbe3([p, [p[0] - 0.02, p[1] - 0.005, p[2] + 0.06 * s], [p[0] - 0.06, p[1] - 0.03 - 0.02 * r(), p[2] + (0.12 + 0.04 * r()) * s]], 6);
      for (let k = 0; k < 6; k++) pts.push(c[k], c[k + 1]);
    }
  const gm = new THREE.BufferGeometry().setFromPoints(pts);
  gm.translate(-oss.abs.tete[0], -oss.abs.tete[1], 0);
  const moustaches = new THREE.LineSegments(gm, new THREE.LineBasicMaterial({ color: '#f5efe2', transparent: true, opacity: 0.8 }));
  oss.par.tete.add(moustaches);
  return { groupe, os: oss.par, oss, peaux: [{ mesh: peau, materiau: robe }], habits: [crins, moustaches], yeux };
}

// ——— Réglages par animal ——————————————————————————————————————————————————————————————————————

const zRot = (n, amp) => (os, o) => (os[n].rotation.z = -amp * o);
/**
 * `k` : agrandissement dans la scène ; `tete` / `dTete` : point regardé et distance pour la bouche ;
 * `corps` / `dCorps` : pour le tube digestif ; `mange` : où se tient l'aliment (offert, broyé) et sa
 * taille ; `ancres` : outils à identifier, avec l'os qui les porte ; `bouche(os, ouverture, côté)`.
 */
export const REGLAGES = {
  vache: {
    k: 1,
    tete: [1.14, 1.17, 0],
    dTete: 2.05,
    corps: [0.1, 1.0, 0],
    dCorps: 3.75,
    mange: { offert: V.T(0.47, -0.12), broye: V.T(0.2, -0.1), taille: 0.17 },
    pieces: ['incisives', 'bourrelet', 'langue'],
    ancres: { incisives: [V.T(0.395, -0.115, 0.012), 'machoire'], bourrelet: [V.T(0.395, -0.075, 0.0), 'tete'], barre: [V.T(0.31, -0.11, 0.03), 'machoire'], molaires: [V.T(0.19, -0.095, 0.06), 'tete'] },
    bouche: (os, o, l, oss) => {
      os.machoire.rotation.set(0, l * 0.1, -0.34 * o);
      os.machoire.position.z = oss.abs.machoire[2] + l * 0.014;
    },
  },
  lion: {
    k: 1.1,
    tete: [0.92, 1.03, 0],
    dTete: 1.55,
    corps: [0.05, 0.75, 0],
    dCorps: 3.2,
    mange: { offert: L.T(0.42, -0.1), broye: L.T(0.24, -0.09, 0.03), taille: 0.15 },
    pieces: ['canines', 'incisives', 'langue'],
    ancres: { canines: [L.T(0.3, -0.115, 0.035), 'tete'], incisives: [L.T(0.33, -0.068, 0), 'tete'], premolaires: [L.T(0.262, -0.118, 0.045), 'machoire'], carnassieres: [L.T(0.215, -0.07, 0.055), 'tete'] },
    bouche: zRot('machoire', 0.85),
  },
  homme: {
    k: 1.5,
    tete: [0.03, 1.13, 0],
    dTete: 0.62,
    corps: [0, 0.9, 0],
    dCorps: 1.05,
    mange: { offert: [0.115, 1.117, 0], broye: [0.045, 1.114, 0.012], taille: 0.034 },
    pieces: [],
    ancres: { incisives: [[0.068, 1.112, 0.0], 'machoire'], canines: [[0.062, 1.133, 0.017], 'tete'], premolaires: [[0.048, 1.108, 0.021], 'machoire'], molaires: [[0.032, 1.132, 0.026], 'tete'] },
    bouche: (os, o, l, oss) => {
      os.machoire.rotation.set(0, l * 0.06, -0.42 * o);
      os.machoire.position.z = oss.abs.machoire[2] - oss.abs.tete[2] + l * 0.0035;
    },
  },
  poule: {
    k: 3.2,
    tete: [0.13, 0.355, 0],
    dTete: 0.44,
    corps: [0.02, 0.25, 0],
    dCorps: 0.8,
    mange: { offert: [0.205, 0.36, 0], broye: [0.183, 0.3605, 0], taille: 0.022 },
    ancres: { bec: [[0.205, 0.368, 0], 'tete'] },
    bouche: zRot('bec', 0.42),
  },
  epervier: {
    k: 4.6,
    tete: [0.03, 0.2, 0],
    dTete: 0.27,
    corps: [0.01, 0.13, 0],
    dCorps: 0.5,
    mange: { offert: [0.075, 0.212, 0], broye: [0.058, 0.2145, 0], taille: 0.016 },
    ancres: { bec: [[0.074, 0.221, 0], 'tete'] },
    bouche: zRot('bec', 0.5),
  },
  criquet: {
    k: 26,
    tete: [0.0275, 0.0046, 0],
    dTete: 0.032,
    corps: [0.003, 0.0095, 0],
    dCorps: 0.105,
    mange: { offert: [0.0315, 0.0022, 0], broye: [0.0296, 0.0037, 0], taille: 0.0046 },
    pieces: 'toutes',
    ancres: { mandibules: [[0.0299, 0.0052, 0.0011], 'tete'], palpes: [[0.0298, 0.0024, 0.0022], 'tete'] },
    bouche: (os, o) => {
      os.mandG.rotation.x = -0.62 * o;
      os.mandD.rotation.x = 0.62 * o;
    },
  },
  moustique: {
    k: 2.6,
    tete: [0.075, 0.085, 0],
    dTete: 0.42,
    corps: [0, 0.1, 0],
    dCorps: 0.7,
    mange: null,
    ancres: { trompe: [ANCRES_ANOPHELE.trompe, null] },
    bouche: () => {},
  },
};
/** Pièces buccales du criquet et organes digestifs montrés pour chaque étape du trajet. */
const BUCCALES = ['labre', 'mandibules', 'palpes', 'levre'];
const ORGANE = { oesophage2: 'oesophage', descente: 'oesophage', remontee: 'oesophage', bonnet2: 'bonnet' };
export const organeDe = (id, animal) => (animal === 'poule' && id === 'estomac' ? 'proventricule' : (ORGANE[id] ?? id));

// ——— Mouvements de mâchoire ———————————————————————————————————————————————————————————————————

/** Durée d'un geste « dix coups » (s) et forme du mouvement, x de 0 à 1. */
export const DUREE_MACHE = 3.4;
const N = 6;
function coup(x, mouvement) {
  const a = x * N * Math.PI * 2;
  const env = lisse(0, 0.05, x) * lisse(1, 0.94, x);
  if (mouvement === 'lateral') return { o: (0.16 + 0.14 * Math.cos(a)) * env, l: Math.sin(a) * env };
  return { o: (0.32 - 0.32 * Math.cos(a)) * env, l: 0 };
}
/** Broyage latéral du criquet : les mandibules s'écartent et se referment. */
const coupCriquet = (x) => ({ o: (0.5 - 0.5 * Math.cos(x * N * Math.PI * 2)) * lisse(1, 0.94, x), l: 0 });

/**
 * État de la mâchoire, commun à l'animal et à son aliment : `mache.current` = { x: avancée du geste
 * (0 à 1, 1 : fini), o, l }. Un nouveau nombre de coups relance le geste.
 */
export function useMache({ coups, mouvement, ouverture, lateral, animal, rumine = false }) {
  const { anime } = useAmbiance();
  const etat = useRef({ x: 1, o: 0, l: 0, coups: 0, mouvement: null });
  useEffect(() => {
    const e = etat.current;
    if (coups > 0 && (coups !== e.coups || mouvement !== e.mouvement)) e.x = anime ? 0 : 1;
    e.coups = coups;
    e.mouvement = mouvement;
  }, [coups, mouvement, anime]);
  useFrame((_, dt) => {
    const e = etat.current;
    const d = Math.min(dt, 0.06);
    if (e.x < 1) e.x = Math.min(1, e.x + d / DUREE_MACHE);
    let c = { o: ouverture, l: lateral };
    if (e.x < 1) c = animal === 'criquet' ? coupCriquet(e.x) : coup(e.x, e.mouvement);
    else if (rumine && anime) c = coup(0.1 + ((TEMPS.value * 0.22) % 1) * 0.8, 'lateral');
    const k = anime ? 1 - Math.exp(-d * (e.x < 1 ? 26 : 9)) : 1;
    e.o += (c.o - e.o) * k;
    e.l += (c.l - e.l) * k;
  });
  return etat;
}

// ——— Animal articulé ——————————————————————————————————————————————————————————————————————————

const CONSTRUIRE = { vache: vacheSculptee, lion: lionSculpte, poule: pouleSculptee, epervier: epervierSculpte, criquet: criquetSculpte };
const CRANES = { vache: 'vache-crane', lion: 'lion-crane', criquet: 'criquet-organes' };
const ORGANES = { vache: 'vache-organes', lion: 'lion-organes', poule: 'poule-organes', epervier: 'epervier-organes', criquet: 'criquet-organes' };
/** Finesse du grain des os et des organes (motifs par mètre). */
const GRAIN = { vache: 60, lion: 70, poule: 260, epervier: 420, criquet: 2600 };

function Sculpte({ id, couche, mache, choisi, organe, dense }) {
  const { anime } = useAmbiance();
  const { donnees } = useAnimal(id);
  const digestif = couche === 'digestif';
  const { donnees: craneD } = useSculpture(CRANES[id] ?? null);
  const { donnees: organesD } = useSculpture(digestif ? ORGANES[id] : null);
  const modele = useMemo(() => (donnees ? CONSTRUIRE[id](donnees, dense) : null), [donnees, id, dense]);
  const verre = useMemo(() => materiauVerre(digestif ? '#4f7fd0' : '#8fb6f2', digestif ? { force: 0.8, fond: 0.07 } : undefined), [digestif]);
  const crane = useRef(null);
  const organes = useRef(null);
  useEffect(() => {
    if (!modele || !craneD) return undefined;
    crane.current = poserPieces(craneD, modele.oss, { genre: 'os', grainParMetre: GRAIN[id] * 1.5 });
    return () => {
      crane.current?.dispose();
      crane.current = null;
    };
  }, [modele, craneD, id]);
  useEffect(() => {
    if (!modele || !organesD) return undefined;
    organes.current = poserPieces(organesD, modele.oss, { genre: 'organe', grainParMetre: GRAIN[id] });
    return () => {
      organes.current?.dispose();
      organes.current = null;
    };
  }, [modele, organesD, id]);
  useEffect(() => {
    if (!modele) return;
    const nu = couche === 'vivant';
    for (const { mesh, materiau } of modele.peaux) {
      mesh.material = nu ? materiau : verre;
      mesh.castShadow = nu;
      mesh.renderOrder = nu ? 0 : 5;
    }
    for (const o of [...(modele.habits ?? []), ...modele.yeux]) o.visible = nu;
    const garde = REGLAGES[id].pieces;
    crane.current?.meshes.forEach((m) => {
      const p = m.userData.piece;
      m.userData.sousPeau = nu && id !== 'criquet';
      m.visible = id === 'criquet' ? BUCCALES.includes(p) : !nu || garde.includes(p);
    });
    crane.current?.choisir(choisi, false);
    const utiles = INFO[id].digestion.map((d) => organeDe(d.id, id)).concat('caecums');
    organes.current?.meshes.forEach((m) => {
      m.visible = utiles.includes(m.userData.piece);
    });
    organes.current?.choisir(organe, false);
  }, [modele, craneD, organesD, couche, choisi, organe, id, verre]);
  useFrame(() => {
    if (!modele) return;
    const { os, oss } = modele;
    REGLAGES[id].bouche(os, mache.current.o, mache.current.l, oss);
    // Sous la peau, les dents se cachent derrière les lèvres fermées.
    crane.current?.meshes.forEach((m) => {
      if (m.userData.sousPeau) m.visible = mache.current.o > 0.12 && REGLAGES[id].pieces.includes(m.userData.piece);
    });
    const t = TEMPS.value;
    crane.current?.battre(t);
    organes.current?.battre(t);
    if (!anime) return;
    // Petits mouvements de vie : respiration, oreilles, queue, antennes.
    const calme = digestif ? 0 : 1;
    if (id === 'vache' || id === 'lion') {
      const q = Math.sin(t * 1.1) + 0.5 * Math.sin(t * 2.7);
      os.q1.rotation.x = q * 0.16;
      os.q2.rotation.x = q * 0.2;
      if (os.q3) os.q3.rotation.x = q * 0.25;
      os.cou.rotation.z = Math.sin(t * 0.7) * 0.012 * calme;
      modele.habits.forEach((h) => {
        if (h.userData.oreille) h.rotation.x = Math.max(0, Math.sin(t * 0.9 + h.userData.oreille)) ** 14 * 0.35 * Math.sin(t * 24);
      });
    } else if (id === 'criquet') {
      os.antenneG.rotation.set(0, Math.sin(t * 1.7) * 0.15, Math.sin(t * 2.9) * 0.1);
      os.antenneD.rotation.set(0, Math.sin(t * 1.7 + 1) * 0.15, Math.sin(t * 2.6 + 2) * 0.1);
    } else os.queue.rotation.z = Math.sin(t * 0.8) * 0.03;
  });
  useEffect(
    () => () => {
      modele?.groupe.traverse((o) => o.isMesh && !o.userData.partage && o !== modele.peaux[0].mesh && o.geometry.dispose());
    },
    [modele],
  );
  return modele ? <primitive object={modele.groupe} /> : null;
}

// ——— Homme : la peau sculptée des habitants, le crâne dessiné à part ———————————————————————————

function Homme({ couche, mache, choisi, organe }) {
  const verre = useMemo(() => materiauVerre('#8fb6f2'), []);
  const { donnees } = useSculpture(couche === 'digestif' ? null : 'homme-crane');
  const piece = useRef(null);
  const ref = useRef();
  const oss = useMemo(() => {
    const o = new Ossature();
    o.os('tete', null, OS_HOMME.tete);
    o.os('machoire', 'tete', OS_HOMME.machoire);
    return o.finir();
  }, []);
  useEffect(() => {
    if (!donnees) return undefined;
    piece.current = poserPieces(donnees, oss, { genre: 'os', grainParMetre: 220 });
    return () => {
      piece.current?.dispose();
      piece.current = null;
    };
  }, [donnees, oss]);
  useEffect(() => {
    piece.current?.montrer(couche === 'crane');
    piece.current?.choisir(choisi, false);
  }, [donnees, couche, choisi]);
  useFrame(() => {
    REGLAGES.homme.bouche(oss.par, mache.current.o, mache.current.l, oss);
    piece.current?.battre(TEMPS.value);
  });
  if (couche === 'digestif') return <CorpsTransparent organe={organe === 'grele' ? 'intestin' : organe} />;
  return (
    <group ref={ref}>
      <Habitant key={couche} qui="enfant" pose="debout" detail="proche" fige matiere={couche === 'crane' ? verre : null} />
      <primitive object={oss.liste[0]} />
    </group>
  );
}

// ——— Moustique : posé, il pique ———————————————————————————————————————————————————————————————

function Moustique({ couche, choisi, plein, onPiece }) {
  const Partie = useMemo(
    () =>
      function Partie({ id, children }) {
        return (
          <group
            onClick={(e) => {
              if (id !== 'trompe') return;
              e.stopPropagation();
              onPiece?.('trompe');
            }}
          >
            {children}
          </group>
        );
      },
    [onPiece],
  );
  return <Anophele pose="posee" plein={plein} interieur={couche !== 'vivant'} choisie={choisi} Partie={Partie} />;
}

/**
 * Un animal de l'atelier, en vraie grandeur (l'agrandissement se fait autour, avec REGLAGES[id].k).
 * `couche` : 'vivant', 'crane' ou 'digestif' ; `mache` : état de useMache ; `choisi` : outil
 * surligné ; `organe` : organe surligné ; `onPiece(id)` : partie touchée.
 */
export function Animal({ id, couche = 'vivant', mache, choisi = null, organe = null, plein = 0, dense = true, onPiece }) {
  if (id === 'moustique') return <Moustique couche={couche} choisi={choisi} plein={plein} onPiece={onPiece} />;
  const Corps = id === 'homme' ? Homme : Sculpte;
  // Les oiseaux n'ont pas de dents : leur outil est le bec, visible sur l'animal vivant.
  if (couche === 'crane' && INFO[id].groupe === 'oiseau') couche = 'vivant';
  return (
    <group
      onClick={(e) => {
        const p = e.intersections.map((x) => x.object.userData.piece).find((x) => x && x !== 'oeil');
        if (p && onPiece) {
          e.stopPropagation();
          onPiece(p);
        }
      }}
    >
      <Corps id={id} couche={couche} mache={mache} choisi={choisi} organe={organe} dense={dense} />
    </group>
  );
}

// ——— Bouchée qui avance dans le tube digestif —————————————————————————————————————————————————

/** Courbe du trajet et position (0 à 1) de la fin de chaque étape de INFO[id].digestion. */
export function trajetDe(id) {
  if (!TRAJETS[id]) return null;
  // Deux organes voisins partagent leur point de jonction : on ne le garde qu'une fois.
  const t = TRAJETS[id].trajet.filter((x, i, l) => !i || Math.hypot(...x.p.map((v, q) => v - l[i - 1].p[q])) > 1e-6);
  const courbe = new THREE.CatmullRomCurve3(t.map((x) => new THREE.Vector3(...x.p)), false, 'centripetal');
  const l = courbe.getLengths((t.length - 1) * 8);
  const fins = INFO[id].digestion.map((d) => l[t.reduce((m, x, i) => (x.organe === d.id ? i : m), 0) * 8] / l.at(-1));
  return { courbe, fins, n: t.length };
}
const COULEUR_BOUCHEE = { herbe: '#7fae2f', viande: '#c2412f', graines: '#e0b23c' };
/** Bouchée : une bille brillante, la trace jaune de son chemin, animée d'une étape à la suivante. */
export function Bouchee({ id, etape, aliment = 'herbe', rayon }) {
  const { anime } = useAmbiance();
  const t = useMemo(() => trajetDe(id), [id]);
  const bille = useRef();
  const u = useRef(0);
  const geo = useMemo(() => new THREE.TubeGeometry(t.courbe, t.n * 6, rayon * 0.22, 6, false), [t, rayon]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd23c', toneMapped: false, transparent: true, opacity: 0.9, depthTest: false }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  useEffect(() => {
    u.current = 0;
  }, [id]);
  const cible = t.fins[etape];
  useFrame((_, dt) => {
    // Un organe long se parcourt plus vite : chaque étape dure à peu près trois secondes.
    const pas = Math.max(1.4 / t.n, Math.abs(cible - (t.fins[etape - 1] ?? 0)) / 3);
    const d = cible - u.current;
    u.current = anime ? u.current + Math.sign(d) * Math.min(Math.abs(d), pas * Math.min(dt, 0.06) * (d < 0 ? 4 : 1)) : cible;
    // Le tube de TubeGeometry suit la longueur d'arc ; la bille aussi (getPointAt).
    const w = u.current;
    geo.setDrawRange(0, Math.floor(w * t.n * 6) * 36);
    if (!bille.current) return;
    t.courbe.getPointAt(Math.min(1, w), bille.current.position);
    bille.current.scale.setScalar(rayon * (1 + (anime ? 0.08 * Math.sin(TEMPS.value * 6) : 0)));
  });
  return (
    <>
      <mesh geometry={geo} material={mat} renderOrder={9} />
      <mesh ref={bille} renderOrder={10}>
        <icosahedronGeometry args={[1, 3]} />
        <meshStandardMaterial color={COULEUR_BOUCHEE[aliment] ?? COULEUR_BOUCHEE.herbe} emissive={COULEUR_BOUCHEE[aliment] ?? COULEUR_BOUCHEE.herbe} emissiveIntensity={0.55} depthTest={false} transparent roughness={0.4} />
      </mesh>
    </>
  );
}

/** Repère qui suit un os : `children` est posé au point `p` (repos, mètres) de l'animal. */
export function SurOs({ p, os, id, mache, children }) {
  const ref = useRef();
  const pivot = useMemo(() => {
    if (os === 'machoire') return id === 'homme' ? OS_HOMME.machoire : id === 'vache' ? V.JOINTS.machoire : L.JOINTS.machoire;
    return null;
  }, [os, id]);
  useFrame(() => {
    if (!ref.current) return;
    if (!pivot) return void ref.current.position.set(...p);
    const a = { vache: -0.34, lion: -0.85, homme: -0.42 }[id] * mache.current.o;
    const x = p[0] - pivot[0];
    const y = p[1] - pivot[1];
    ref.current.position.set(pivot[0] + x * Math.cos(a) - y * Math.sin(a), pivot[1] + x * Math.sin(a) + y * Math.cos(a), p[2]);
  });
  return <group ref={ref}>{children}</group>;
}
