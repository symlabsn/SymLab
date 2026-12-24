'use client';
// Habitants du quartier (bibliothèque SVT) : femme, homme et enfant sculptés d'une seule peau,
// articulés, habillés de tissus unis ou à motifs. Chaque habitant a son teint, ses couleurs, sa
// taille et une attitude (debout, marche, assis, couché, gestes d'hygiène) ; il passe de l'une à
// l'autre en douceur. De loin ou sur un appareil modeste, un maillage léger prend le relais.
import { createPortal, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from './Ambiance';
import { Ossature } from './ossature';
import { lierOs, useSculpture } from './sculpture/charger';
import ENFANT from './sculpture/enfant';
import FEMME from './sculpture/femme';
import HOMME from './sculpture/homme';
import { PARENTS } from './sculpture/personne';

const MODELES = { femme: FEMME, homme: HOMME, enfant: ENFANT };
/** Place des yeux au repos (centre du globe, rayon) : lunettes, larmes, masque. */
export const yeuxDe = (qui) => MODELES[qui].yeux;
export const TEINTS = ['#754a31', '#8a5a3d', '#633c27', '#976548', '#7d5036'];
/** Étoffes : couleur du haut, du bas, couleur et numéro du motif (0 : uni). */
export const TENUES = {
  femme: [
    ['#1f6f8b', '#c9582a', '#f2c14a', 1],
    ['#8c2f5a', '#2f5e3a', '#f3dfa8', 2],
    ['#d8a127', '#5a2a6b', '#fbeec2', 3],
    ['#2f7d5b', '#23407c', '#f0b429', 1],
    ['#b8412f', '#1f4e5f', '#f6d889', 2],
    ['#5c6fb1', '#a8432e', '#ffe2a6', 3],
  ],
  homme: [
    ['#dfe5ea', '#cdd5dc', '#b5c0ca', 0],
    ['#6f8fb0', '#5f7d9c', '#a9bfd4', 0],
    ['#c7b48d', '#b3a07a', '#e6d9b8', 0],
    ['#4d6b57', '#3f594a', '#8ba594', 0],
    ['#7b5a7a', '#67496a', '#b497b4', 0],
  ],
  enfant: [
    ['#d3452f', '#2c4470', '#ffffff', 4],
    ['#2f86c5', '#4a4f57', '#f7f7f2', 4],
    ['#efb52e', '#30507e', '#b5521f', 0],
    ['#3f9b57', '#5b4632', '#f4f1dc', 4],
    ['#e3e6ea', '#37598c', '#d3452f', 4],
    ['#8a53a6', '#3b3f46', '#f0dff7', 0],
  ],
};

/** Tenue de sport (allure 'sport') : maillot rayé, bas uni. */
const SPORT = ['#1d8a4e', '#1f3a63', '#f2c93a', 4];

// ——— Matériau : peau, étoffes à motifs ————————————————————————————————————————————————————————

let materiau = null;
/** Un seul matériau pour tous : les teintes sont dans les sommets, le motif dans l'attribut `etoffe`. */
function materiauHabitant() {
  if (materiau) return materiau;
  materiau = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.86, sheen: 0.25, sheenRoughness: 0.7, sheenColor: new THREE.Color('#cfc7bb') });
  materiau.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 etoffe;\nattribute vec2 aspect;\nvarying vec4 vEtoffe;\nvarying vec2 vAspect;\nvarying vec3 vRepos;\nvarying vec3 vNorR;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvEtoffe = etoffe;\nvAspect = aspect;\nvRepos = position;\nvNorR = normal;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
varying vec4 vEtoffe; varying vec2 vAspect; varying vec3 vRepos; varying vec3 vNorR;
// Motif du tissu en deux dimensions : 1 médaillons, 2 losanges, 3 feuilles, 4 rayures.
float motif(vec2 p, float n) {
  float w = fwidth(p.x) + fwidth(p.y);
  if (n < 0.5) return 0.0;
  if (n < 1.5) { vec2 c = fract(p * 9.0 + vec2(0.0, 0.5 * mod(floor(p.x * 9.0), 2.0))) - 0.5; float r = length(c); float e = w * 9.0; return smoothstep(0.36 + e, 0.36 - e, r) * smoothstep(0.24 - e, 0.24 + e, r) + smoothstep(0.13 + e, 0.13 - e, r); }
  if (n < 2.5) { vec2 c = abs(fract(p * vec2(11.0, 7.0)) - 0.5); float r = c.x + c.y; float e = w * 9.0; return smoothstep(0.4 + e, 0.4 - e, r) * smoothstep(0.27 - e, 0.27 + e, r) + smoothstep(0.12 + e, 0.12 - e, r); }
  if (n < 3.5) { vec2 q = p * 8.0; q.x += 0.5 * mod(floor(q.y), 2.0); vec2 c = fract(q) - 0.5; float a = 0.7; c = mat2(cos(a), -sin(a), sin(a), cos(a)) * c; float r = length(c * vec2(1.0, 2.6)); float e = w * 12.0; return smoothstep(0.42 + e, 0.42 - e, r) * smoothstep(0.0, 0.03 + e, abs(c.y)); }
  float y = fract(p.y * 9.0); float e = w * 9.0; return smoothstep(0.32 - e, 0.32 + e, y) * smoothstep(0.55 + e, 0.55 - e, y);
}`,
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `#include <color_fragment>
{
  vec3 n = abs(normalize(vNorR));
  vec2 p = n.x > n.z ? vRepos.zy : vRepos.xy;
  float g = floor(vAspect.x + 0.5);
  float m = mix(motif(vRepos.xy, g), motif(vRepos.zy, g), smoothstep(-0.06, 0.06, n.x - n.z)) * smoothstep(0.5, 0.75, vEtoffe.w);
  // Fil du tissu : très fin damier, visible de près seulement.
  float fil = 1.0 - 0.06 * vEtoffe.w * (sin(p.x * 2600.0) * sin(p.y * 2600.0)) * clamp(1.0 - fwidth(p.x) * 900.0, 0.0, 1.0);
  float ombre = max(max(vColor.r, vColor.g), vColor.b);
  diffuseColor.rgb = mix(diffuseColor.rgb, vEtoffe.rgb * clamp(ombre * 1.6, 0.35, 1.0), m) * fil;
}`,
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.5, vAspect.y);');
  };
  return materiau;
}

let oeilPartage = null;
/** Œil humain : blanc à peine teinté, iris brun sombre, pupille, regard vers +x. */
function oeil() {
  if (oeilPartage) return oeilPartage;
  const geo = new THREE.SphereGeometry(1, 20, 14);
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  geo.rotateZ(-Math.PI / 2); // pôle vers +x : cercles réguliers autour de la pupille
  for (let i = 0; i < p.count; i++) {
    const a = Math.acos(Math.min(1, Math.max(-1, p.getX(i))));
    c.set(a < 0.24 ? '#070403' : a < 0.62 ? '#2f190d' : '#d9d0c4');
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  oeilPartage = { geo, mat: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }) };
  return oeilPartage;
}

const teintes = new Map();
/** Géométrie coloriée pour une allure donnée (partagée entre habitants identiques). */
function habiller(donnees, nom, i, teint, manches = false) {
  const cle = `${nom}|${i}|${teint}|${manches}`;
  const q = teintes.get(cle);
  if (q?.donnees === donnees) return q.geo;
  const type = nom.split('-')[0];
  const def = MODELES[type];
  const [haut, bas, motifC, motifN] = i === 'sport' ? SPORT : TENUES[type][i % TENUES[type].length];
  const ordre = ['racine', ...def.os];
  const geo = lierOs(donnees, (n) => ordre.indexOf(n));
  const lin = (h) => new THREE.Color(h);
  const peau = lin(TEINTS[teint % TEINTS.length]);
  // Peau, haut, bas, cheveux, cuir, lèvres (ordre de ZONES).
  const pal = [peau, lin(haut), lin(bas), lin('#100c0a'), lin('#4c3020'), peau.clone().lerp(lin('#7c3b36'), 0.45)];
  // Foulard et bonnet assortis au bas (femme) ou au haut (homme).
  const { base, ao } = donnees;
  const n = ao.length;
  const col = new Float32Array(n * 3);
  const eto = new Float32Array(n * 4);
  const asp = new Float32Array(n * 2);
  const c = new THREE.Color();
  const mc = lin(motifC);
  // Vêtements longs : la peau des bras et des jambes prend la couleur de l'étoffe (pas les mains ni les pieds).
  const membres = { brasG: 1, brasD: 1, avbG: 1, avbD: 1, cuisseG: 2, cuisseD: 2, jambeG: 2, jambeD: 2 };
  const couvrir = (z, k) => {
    if (!manches || z !== 0) return z;
    let m = 0;
    for (let q = 1; q < 4; q++) if (geo.attributes.skinWeight.getComponent(k, q) > geo.attributes.skinWeight.getComponent(k, m)) m = q;
    return membres[ordre[geo.attributes.skinIndex.getComponent(k, m)]] ?? 0;
  };
  for (let k = 0; k < n; k++) {
    const a = couvrir(Math.round(base[k * 4] / 32), k);
    const b = couvrir(Math.round(base[k * 4 + 1] / 32), k);
    const t = base[k * 4 + 2] / 255;
    c.copy(pal[a]).lerp(pal[b], t);
    const f = 0.32 + 0.68 * ao[k];
    col.set([c.r * f, c.g * f, c.b * f], k * 3);
    const tissu = (a === 1 || a === 2 ? 1 - t : 0) + (b === 1 || b === 2 ? t : 0);
    eto.set([mc.r, mc.g, mc.b, tissu], k * 4);
    asp.set([type === 'enfant' && a === 2 ? 0 : motifN, a === 0 || a === 5 ? 1 : 0], k * 2);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('etoffe', new THREE.BufferAttribute(eto, 4));
  geo.setAttribute('aspect', new THREE.BufferAttribute(asp, 2));
  teintes.set(cle, { donnees, geo });
  return geo;
}

// ——— Attitudes ————————————————————————————————————————————————————————————————————————————————

/**
 * Attitude : rotations des os (x, y, z) ; `bas` : descente du bassin (part de la taille) ;
 * `couche` : corps à plat sur le dos. Avancer un membre : rotation z positive.
 */
const bras = (g, d = g) => ({ brasG: g[0], avbG: g[1], brasD: d[0], avbD: d[1] });
const assis = { cuisseG: [0.06, 0, 1.45], cuisseD: [-0.06, 0, 1.45], jambeG: [0, 0, -1.42], jambeD: [0, 0, -1.42], jupe: [0, 0, 1.42], jupe2: [0, 0, -1.38] };
export const ATTITUDES = {
  debout: { ...bras([[0.02, 0, 0.02], [0, 0, 0.14]]) },
  assis: { bas: 0.225, ...assis, ...bras([[0.1, 0, 0.55], [0, 0, 0.75]], [[-0.1, 0, 0.55], [0, 0, 0.75]]) },
  // Malade au repos : assis, tête basse, une main sur le front ou le ventre.
  las: { bas: 0.225, ...assis, torse: [0, 0, -0.22], cou: [0, 0, -0.2], tete: [0, 0, -0.18], ...bras([[0.15, 0, 0.5], [0.5, 0, 1.1]], [[-0.15, 0, 0.45], [-0.5, 0, 1.2]]) },
  sol: { bas: 0.47, cuisseG: [0.16, 0, 1.42], cuisseD: [-0.16, 0, 1.42], jambeG: [0, 0, -0.12], jambeD: [0, 0, -0.12], jupe: [0, 0, 1.4], jupe2: [0, 0, -0.04], piedG: [0, 0, 0.15], piedD: [0, 0, 0.15], ...bras([[0.1, 0, 0.5], [0, 0, 0.6]], [[-0.1, 0, 0.5], [0, 0, 0.6]]) },
  // Assis par terre, une main à la bouche.
  manger: { bas: 0.47, cuisseG: [0.2, 0, 1.42], cuisseD: [-0.2, 0, 1.42], jambeG: [0, 0, -0.35], jambeD: [0, 0, -0.35], jupe: [0, 0, 1.4], jupe2: [0, 0, -0.1], piedG: [0, 0, 0.15], piedD: [0, 0, 0.15], tete: [0, 0, -0.1], torse: [0, 0, -0.08], ...bras([[0.1, 0, 0.55], [0, 0, 0.6]], [[0.15, 0, 0.8], [0.35, 0, 1.9]]) },
  repos: { couche: true, ...bras([[0.03, 0, -0.03], [0, 0, 0.02]]), piedG: [0.2, 0, -0.3], piedD: [-0.2, 0, -0.3] },
  couche: { couche: true, ...bras([[-0.03, 0, 0.05], [0, 0, 0.25]]), piedG: [0.2, 0, -0.3], piedD: [-0.2, 0, -0.3] },
  accroupi: { bas: 0.36, cuisseG: [0.2, 0, 2.05], cuisseD: [-0.2, 0, 2.05], jambeG: [0, 0, -2.35], jambeD: [0, 0, -2.35], piedG: [0, 0, 0.35], piedD: [0, 0, 0.35], jupe: [0, 0, 1.75], jupe2: [0, 0, -1.75], torse: [0, 0, -0.35], ...bras([[0.05, 0, 0.9], [0, 0, 0.35]], [[-0.05, 0, 0.9], [0, 0, 0.35]]) },
  laver: { torse: [0, 0, -0.2], tete: [0, 0, -0.25], ...bras([[-0.2, 0, 0.75], [-0.35, 0, 0.75]], [[0.2, 0, 0.75], [0.35, 0, 0.75]]) },
  boire: { tete: [0, 0, 0.12], ...bras([[0.02, 0, 0.04], [0, 0, 0.15]], [[0.15, 0, 0.75], [0.35, 0, 1.95]]) },
  puiser: { torse: [0, 0, -0.32], tete: [0, 0, -0.1], ...bras([[-0.05, 0, 0.9], [0, 0, 0.35]], [[0.05, 0, 1.05], [0, 0, 0.2]]) },
  porter: { ...bras([[0.02, 0, 0.03], [0, 0, 0.15]], [[-0.35, 0, 2.55], [-0.2, 0, 0.55]]) },
  // À moto : assis, cuisses écartées, mains au guidon.
  conduire: { bas: 0.225, cuisseG: [0.3, 0, 1.02], cuisseD: [-0.3, 0, 1.02], jambeG: [-0.12, 0, -1.3], jambeD: [0.12, 0, -1.3], piedG: [0, 0, 0.25], piedD: [0, 0, 0.25], jupe: [0, 0, 1], jupe2: [0, 0, -1], torse: [0, 0, -0.12], ...bras([[0.12, 0, 0.95], [-0.05, 0, 0.35]], [[-0.12, 0, 0.95], [0.05, 0, 0.35]]) },
  montrer: { ...bras([[0.02, 0, 0.03], [0, 0, 0.15]], [[-0.25, 0, 1.35], [0, 0, 0.12]]) },
  // Tendre la main droite pour saluer ; tenir un nourrisson contre soi.
  saluer: { ...bras([[0.02, 0, 0.03], [0, 0, 0.15]], [[0.12, 0, 0.7], [0.1, 0, 0.62]]) },
  bercer: { tete: [0, 0, -0.16], ...bras([[-0.08, 0, 0.42], [-0.8, 0, 1.25]], [[0.08, 0, 0.42], [0.8, 0, 1.25]]) },
  // Main levée à hauteur d'épaule, pied levé (droite) ; jambe gauche : pied posé devant, retrait, tir.
  mainLevee: { ...bras([[0.02, 0, 0.02], [0, 0, 0.14]], [[-0.3, 0, 0.7], [-0.15, 0, 1.75]]) },
  piedLeve: { cuisseD: [-0.05, 0, 0.75], jambeD: [0, 0, -0.55], piedD: [0, 0, 0.1], ...bras([[0.02, 0, 0.02], [0, 0, 0.14]]) },
  pas: { cuisseG: [0.03, 0, 0.3], jambeG: [0, 0, -0.12], piedG: [0, 0, -0.18], cuisseD: [0, 0, -0.16], jambeD: [0, 0, -0.06], piedD: [0, 0, 0.22], ...bras([[0.02, 0, -0.18], [0, 0, 0.25]], [[-0.02, 0, 0.3], [0, 0, 0.35]]) },
  retrait: { cuisseG: [0.05, 0, 1.25], jambeG: [0, 0, -1.6], piedG: [0, 0, 0.1], cuisseD: [0, 0, -0.04], torse: [0, 0, -0.1], ...bras([[0.25, 0, 0.3], [0, 0, 0.9]], [[-0.25, 0, 0.35], [0, 0, 0.9]]) },
  elan: { cuisseG: [0.03, 0, -0.5], jambeG: [0, 0, -0.75], piedG: [0, 0, -0.2], cuisseD: [0, 0, 0.06], jambeD: [0, 0, -0.08], torse: [0, 0, -0.06], ...bras([[0.2, 0, 0.45], [0, 0, 0.4]], [[-0.3, 0, -0.45], [0, 0, 0.3]]) },
  tir: { cuisseG: [0.03, 0, 0.95], jambeG: [0, 0, -0.05], piedG: [0, 0, -0.35], cuisseD: [0, 0, -0.05], torse: [0, 0, 0.08], ...bras([[0.35, 0, -0.45], [0, 0, 0.3]], [[-0.3, 0, 0.6], [0, 0, 0.4]]) },
  // Tirer une corde qui descend d'une poulie, une main après l'autre.
  tirer: { torse: [0, 0, 0.1], cuisseG: [0, 0, 0.25], jambeG: [0, 0, -0.2], cuisseD: [0, 0, -0.2], ...bras([[0.02, 0, 2.15], [0, 0, 0.35]], [[-0.02, 0, 1.0], [0, 0, 1.15]]) },
  tirer2: { torse: [0, 0, 0.16], cuisseG: [0, 0, 0.25], jambeG: [0, 0, -0.2], cuisseD: [0, 0, -0.2], ...bras([[0.02, 0, 1.0], [0, 0, 1.15]], [[-0.02, 0, 2.15], [0, 0, 0.35]]) },
  // Bras tendus vers l'avant, corps penché, une jambe en arrière.
  pousser: { torse: [0, 0, -0.3], tete: [0, 0, 0.2], cuisseG: [0, 0, 0.35], jambeG: [0, 0, -0.3], cuisseD: [0, 0, -0.45], jambeD: [0, 0, -0.12], piedD: [0, 0, -0.3], jupe: [0, 0, 0.2], jupe2: [0, 0, -0.2], ...bras([[0.06, 0, 1.62], [0, 0, 0.2]], [[-0.06, 0, 1.62], [0, 0, 0.2]]) },
};
/** Éléments entraînés par un os, donnés dans le repère de repos du corps. */
const SurOs = ({ os, abs, children }) => createPortal(<group position={abs.map((x) => -x)}>{children}</group>, os);
/** Hauteur du corps couché : rayon du dos (m, pour une taille de 1,7 m). */
const DOS = 0.115;

/**
 * Un habitant. `qui` : femme, homme ou enfant ; `allure` : numéro de tenue et de teint ; `pose` :
 * nom d'attitude ou 'marche' ; `taille` : échelle ; `detail` : 'proche', 'loin' ou 'auto' ;
 * `matiere` : matériau de remplacement (corps transparent d'une maquette) ;
* `fige` : ni respiration ni regard qui bouge (des organes sont posés dedans) ;
 * `manches` : vêtements longs qui couvrent bras et jambes ;
 * `onModele` : reçoit { groupe, os, abs } quand la sculpture est prête ;
 * `surOs` : { os: éléments } dessinés dans le repère de repos du corps et entraînés par cet os ;
 * `suivre(groupe, temps)` : déplacement, renvoie la vitesse de marche (m/s) s'il y en a une.
 */
export function Habitant({ qui = 'femme', allure = 0, teint = allure, pose = 'debout', taille = 1, detail = 'auto', manches = false, matiere = null, fige = false, phase = 0, suivre = null, surOs = null, raideur = 5, onModele = null, children = null, ...props }) {
  const { anime, qualite } = useAmbiance();
  const { invalidate } = useThree();
  const loin = detail === 'loin' || (detail === 'auto' && qualite === 'basse');
  const nom = loin ? `${qui}-loin` : qui;
  const { donnees } = useSculpture(nom);
  const ref = useRef();
  const etat = useRef({ poids: null, marche: 0, cycle: phase });
  const def = MODELES[qui];
  const modele = useMemo(() => {
    if (!donnees) return null;
    const o = new Ossature();
    o.os('racine', null, [0, 0, 0]);
    const faits = new Set(['racine']);
    const reste = Object.keys(def.articulations);
    while (reste.length) {
      const k = reste.findIndex((n) => faits.has(PARENTS[n] ?? 'racine'));
      const [n] = reste.splice(k, 1);
      o.os(n, PARENTS[n] ?? 'racine', def.articulations[n]);
      faits.add(n);
    }
    // Le squelette suit l'ordre des os du fichier.
    o.liste = ['racine', ...def.os].map((n) => o.par[n]);
    o.finir();
    const g = new THREE.Group();
    const peau = o.peau(habiller(donnees, nom, allure, teint, manches), matiere ?? materiauHabitant());
    if (matiere) peau.renderOrder = 7;
    g.add(o.liste[0], peau);
    // Yeux : globes texturés entre les paupières, sur l'os de la tête.
    const { centre, rayon } = def.yeux;
    // De loin, les yeux ne se voient pas : deux objets de moins par personne.
    for (const s of loin || matiere ? [] : [1, -1]) {
      const m = new THREE.Mesh(oeil().geo, oeil().mat);
      m.scale.setScalar(rayon);
      m.position.set(centre[0] - o.abs.tete[0], centre[1] - o.abs.tete[1], centre[2] * s);
      m.rotation.y = -0.16 * s;
      o.par.tete.add(m);
    }
    return { groupe: g, os: o.par, abs: o.abs, base: def.articulations.bassin[1] };
  }, [donnees, nom, allure, teint, manches, matiere, def, loin]);
  useEffect(() => invalidate(), [pose, modele, invalidate]);
  useEffect(() => { onModele?.(modele); }, [modele, onModele]);
  useFrame((_, dt) => {
    if (!modele || !ref.current) return;
    const t = (anime ? TEMPS.value : 0) + phase * 7;
    const e = etat.current;
    const v = suivre ? (suivre(ref.current, t) ?? 0) : pose === 'marche' ? 0.9 : 0;
    const att = ATTITUDES[pose] ?? ATTITUDES.debout;
    const k = anime && e.poids ? 1 - Math.exp(-Math.min(dt, 0.1) * raideur) : 1;
    e.poids ??= {};
    e.marche += ((v > 0.05 ? 1 : 0) - e.marche) * k;
    e.cycle += v * Math.min(dt, 0.1) * (4.4 / def.H);
    const s = Math.sin(e.cycle) * e.marche;
    const c = Math.cos(e.cycle) * e.marche;
    const w = e.poids;
    for (const n of def.os) {
      const r = att[n] ?? [0, 0, 0];
      w[n] ??= [...r];
      for (let i = 0; i < 3; i++) w[n][i] += (r[i] - w[n][i]) * k;
      modele.os[n].rotation.set(...w[n]);
    }
    // Pas : jambes et bras en opposition, genou plié quand la jambe avance ; la jupe suit.
    // Course (au-delà de 2 m/s) : grandes foulées, talon qui remonte, coudes pliés, buste penché, temps de suspension.
    e.course = (e.course ?? 0) + (Math.min(1, Math.max(0, (v - 1.8) / 0.5)) - (e.course ?? 0)) * k;
    const q = e.course * e.marche;
    const am = (qui === 'femme' ? 0.3 : 0.45) + 0.27 * q;
    const { os } = modele;
    os.cuisseG.rotation.z += s * am;
    os.cuisseD.rotation.z -= s * am;
    os.jambeG.rotation.z -= Math.max(0, c) * am * 1.3;
    os.jambeD.rotation.z -= Math.max(0, -c) * am * 1.3;
    // Mains posées sur ce que l'on pousse : les bras ne balancent pas.
    const ba = pose === 'pousser' ? 0 : 0.32;
    os.brasG.rotation.z -= s * ba;
    os.brasD.rotation.z += s * ba;
    if (q > 0.001) {
      os.cuisseG.rotation.z += 0.16 * q;
      os.cuisseD.rotation.z += 0.16 * q;
      os.jambeG.rotation.z -= q * (0.22 + 0.55 * Math.max(0, c));
      os.jambeD.rotation.z -= q * (0.22 + 0.55 * Math.max(0, -c));
      os.torse.rotation.z -= 0.13 * q;
      for (const [b, a, w2] of [[os.brasG, os.avbG, -s], [os.brasD, os.avbD, s]]) { b.rotation.z += w2 * 0.3 * q; a.rotation.z += 1.4 * q; }
    }
    os.jupe.rotation.x += s * 0.04;
    os.jupe2.rotation.z += Math.abs(s) * 0.05;
    // Respiration, regard.
    if (!fige) os.torse.rotation.z += Math.sin(t * 1.5) * 0.008;
    if (!fige) os.tete.rotation.y += Math.sin(t * 0.37 + phase * 3) * 0.18 * (att.couche ? 0.2 : 1);
    e.bas = (e.bas ?? att.bas ?? 0) + ((att.bas ?? 0) - (e.bas ?? 0)) * k;
    e.couche = (e.couche ?? (att.couche ? 1 : 0)) + ((att.couche ? 1 : 0) - (e.couche ?? 0)) * k;
    const r = os.racine;
    r.rotation.z = (Math.PI / 2) * e.couche;
    r.position.set(modele.base * e.couche, -e.bas * def.H + DOS * (def.H / 1.7) * e.couche + Math.abs(c) * (0.012 + 0.05 * q) * e.marche - 0.03 * q, 0);
  });
  return (
    <group {...props}>
      <group ref={ref} scale={taille}>
        {modele && <primitive object={modele.groupe} />}
        {modele && surOs && Object.entries(surOs).map(([n, c]) => <SurOs key={n} os={modele.os[n]} abs={modele.abs[n]}>{c}</SurOs>)}
        {children}
      </group>
    </group>
  );
}
