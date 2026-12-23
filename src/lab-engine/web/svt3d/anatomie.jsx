'use client';
// Anatomie des animaux sculptés : peau normale, peau de verre, peau ouverte par une fenêtre,
// muscles (écorché), squelette et organes internes. Les os et les organes sont des sculptures
// (sculpture/anatomie) rattachées au squelette d'animation : ils bougent avec l'animal. Les
// muscles sont dessinés sur le corps lui-même : chaque muscle est une zone (deux points, deux
// rayons) ; le point de la peau appartient au muscle le plus proche, avec ses fibres, ses tendons
// et le sillon qui le sépare du voisin. Toucher une partie donne son identifiant.
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TEMPS } from './Ambiance';
import { rythme } from './commandes';
import { chargerSculpture, lierOs, useSculpture } from './sculpture/charger';

/** Agrandissement de l'animal dans la scène : le relief fin calculé à l'écran en tient compte. */
const ECHELLE = { value: 1 };

export const COUCHES = [
  'entier',
  'transparent',
  'squelette',
  'muscles',
  'organes',
];

/** Ajoute une retouche de shader à un matériau, à la suite de celles qu'il porte déjà. */
export function retoucher(m, cle, f) {
  const avant = m.onBeforeCompile;
  const cleAvant = m.customProgramCacheKey?.bind(m);
  m.onBeforeCompile = (s, r) => {
    avant?.call(m, s, r);
    f(s);
  };
  m.customProgramCacheKey = () => `${cleAvant ? cleAvant() : ''}|${cle}`;
  return m;
}

const REPOS_VERTEX = (s) => {
  s.vertexShader = s.vertexShader
    .replace(
      '#include <common>',
      '#include <common>\nvarying vec3 vRepos;\nvarying vec3 vNorRepos;',
    )
    .replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\nvRepos = position;\nvNorRepos = normal;',
    );
};
const CAPSULE = /* glsl */ `
float capsuleA(vec3 p, vec4 a, vec4 b, out float h) {
  vec3 ba = b.xyz - a.xyz;
  vec3 pa = p - a.xyz;
  h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
  return length(pa - ba * h) - mix(a.w, b.w, h);
}
`;

// ——— Peau : zone touchée éclairée, fenêtre découpée ———
const N_ZONE = 4;
const N_FENETRE = 5;
const lot = (n) =>
  Array.from({ length: n }, () => new THREE.Vector4(0, -99, 0, 0));

/** Rend un matériau de peau « ouvrable » : fenêtre découpée et zone éclairée (userData.anatomie). */
export function ouvrable(m) {
  if (m.userData.anatomie) return m;
  const u = {
    uFen: { value: 0 },
    uFenHaut: { value: -1 },
    uFenA: { value: lot(N_FENETRE) },
    uFenB: { value: lot(N_FENETRE) },
    uBord: { value: 0.01 },
    uZone: { value: 0 },
    uZoneA: { value: lot(N_ZONE) },
    uZoneB: { value: lot(N_ZONE) },
    uTempsA: { value: 0 },
  };
  m.userData.anatomie = u;
  return retoucher(m, 'ouvrable', (s) => {
    Object.assign(s.uniforms, u);
    REPOS_VERTEX(s);
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vRepos;
uniform float uFen, uFenHaut, uBord, uTempsA;
uniform vec4 uFenA[${N_FENETRE}], uFenB[${N_FENETRE}];
uniform float uZone;
uniform vec4 uZoneA[${N_ZONE}], uZoneB[${N_ZONE}];
${CAPSULE}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
float bordFen = 0.0;
if (uFen > 0.0) {
  float dF = 1e3; float hF;
  for (int i = 0; i < ${N_FENETRE}; i++) dF = min(dF, capsuleA(uFenHaut > -0.5 ? vec3(vRepos.xz, 0.0) : vec3(vRepos.xy, 0.0), uFenA[i], uFenB[i], hF));
  dF += (1.0 - uFen) * uBord * 14.0;
  bool ouvert = uFenHaut > -0.5 ? vRepos.y > uFenHaut : vRepos.z > 0.0;
  if (ouvert && dF < 0.0) discard;
  if (ouvert) bordFen = 1.0 - smoothstep(uBord * 0.75, uBord, dF);
  if (!gl_FrontFacing) bordFen = 1.0;
}
if (bordFen > 0.0) {
  // Tranche et dedans de la paroi : graisse claire au bord, chair rosée à l'intérieur.
  vec3 chair = mix(vec3(0.52, 0.12, 0.09), vec3(0.62, 0.2, 0.15), 0.5 + 0.5 * sin(vRepos.x * 260.0 + vRepos.y * 90.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, gl_FrontFacing ? vec3(0.46, 0.24, 0.13) : chair * 0.6, bordFen);
}`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
if (uZone > 0.0) {
  float dZ = 1e3; float hZ;
  for (int i = 0; i < ${N_ZONE}; i++) dZ = min(dZ, capsuleA(vec3(vRepos.xy, abs(vRepos.z)), uZoneA[i], uZoneB[i], hZ));
  float dedans = smoothstep(0.0, -0.35 * uBord, dZ);
  float lisere = smoothstep(uBord * 0.35, 0.0, abs(dZ));
  totalEmissiveRadiance += vec3(0.05, 0.36, 0.95) * uZone * (dedans * (0.3 + 0.14 * sin(uTempsA * 4.0)) + lisere * 0.9);
}`,
      );
  });
}

function remplirCapsules(uA, uB, zones) {
  uA.forEach((v, i) => {
    const z = zones[i];
    if (z) {
      v.set(z.a[0], z.a[1], z.a[2] ?? 0, z.ra);
      uB[i].set(z.b[0], z.b[1], z.b[2] ?? 0, z.rb);
    } else {
      v.set(0, -99, 0, 0);
      uB[i].set(0, -99, 0, 0);
    }
  });
}

/** Distance signée d'un point (repos, |z|) à une zone : même calcul que le shader. */
export function distanceZone(p, z) {
  const ba = [0, 1, 2].map((q) => (z.b[q] ?? 0) - (z.a[q] ?? 0));
  const pa = [0, 1, 2].map((q) => p[q] - (z.a[q] ?? 0));
  const l = ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2 || 1e-9;
  const h = Math.min(
    1,
    Math.max(0, (pa[0] * ba[0] + pa[1] * ba[1] + pa[2] * ba[2]) / l),
  );
  return (
    Math.hypot(pa[0] - ba[0] * h, pa[1] - ba[1] * h, pa[2] - ba[2] * h) -
    (z.ra + (z.rb - z.ra) * h)
  );
}
/** Identifiant de la zone la plus proche d'un point de la peau (position de repos). */
export function zoneDe(p, zones, seuil = Infinity) {
  const q = [p[0], p[1], Math.abs(p[2])];
  let id = null;
  let d = seuil;
  for (const z of zones) {
    const v = distanceZone(q, z);
    if (v < d) {
      d = v;
      id = z.id;
    }
  }
  return id;
}

// ——— Verre ———
export function materiauVerre(
  couleur = '#8fb6f2',
  { force = 0.55, fond = 0.05 } = {},
) {
  return retoucher(
    new THREE.MeshStandardMaterial({
      color: couleur,
      emissive: '#2a5fb0',
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      roughness: 0.3,
    }),
    `verre-${force}-${fond}`,
    (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>\nfloat fr = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.2);\ngl_FragColor.a = ${fond.toFixed(3)} + ${force.toFixed(3)} * fr;`,
      );
    },
  );
}

// ——— Écorché ———
const TYPES = { muscle: 0, tendon: 1, os: 2, fascia: 3, peau: 4, myomeres: 5 };

/**
 * Matériau des muscles. `zones` : [{ id, a, b, ra, rb, type, fibres, tendon: [ta, tb] }] en
 * position de repos, côté gauche (le côté droit est symétrique) ; `finesse` : fibres par mètre ;
 * `sillon` : largeur (m) du creux entre deux muscles ; `mince` : épaisseur de peau retirée (m).
 */
export function materiauMuscles(
  zones,
  { finesse = 260, sillon = 0.012, mince = 0.004, pale = 0 } = {},
) {
  const n = zones.length;
  const ids = [...new Set(zones.map((z) => z.id))];
  const A = zones.map(
    (z) => new THREE.Vector4(z.a[0], z.a[1], z.a[2] ?? 0, z.ra),
  );
  const B = zones.map(
    (z) => new THREE.Vector4(z.b[0], z.b[1], z.b[2] ?? 0, z.rb),
  );
  const T = zones.map(
    (z) =>
      new THREE.Vector4(
        TYPES[z.type ?? 'muscle'],
        ids.indexOf(z.id),
        z.tendon?.[0] ?? 0.08,
        z.tendon?.[1] ?? 0.12,
      ),
  );
  const m = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.46,
    clearcoat: 0.35,
    clearcoatRoughness: 0.32,
    sheen: 0,
  });
  const u = {
    uA: { value: A },
    uB: { value: B },
    uT: { value: T },
    uSel: { value: -1 },
    uFin: { value: finesse },
    uSil: { value: sillon },
    uMince: { value: mince },
    uPale: { value: pale },
    uEch: ECHELLE,
    uTempsA: { value: 0 },
  };
  m.userData.muscles = { u, ids };
  return retoucher(m, `muscles-${n}`, (s) => {
    Object.assign(s.uniforms, u);
    REPOS_VERTEX(s);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uMince;')
      .replace(
        'vRepos = position;',
        'vRepos = position;\ntransformed -= normal * uMince;',
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vRepos;
varying vec3 vNorRepos;
uniform vec4 uA[${n}], uB[${n}], uT[${n}];
uniform float uSel, uFin, uSil, uTempsA, uPale, uEch;
${CAPSULE}
float bruitM(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  #define HM(o) fract(sin(dot(i + o, vec3(127.1, 311.7, 74.7))) * 43758.5453)
  return mix(mix(mix(HM(vec3(0,0,0)), HM(vec3(1,0,0)), f.x), mix(HM(vec3(0,1,0)), HM(vec3(1,1,0)), f.x), f.y), mix(mix(HM(vec3(0,0,1)), HM(vec3(1,0,1)), f.x), mix(HM(vec3(0,1,1)), HM(vec3(1,1,1)), f.x), f.y), f.z);
}
float hMus = 0.0;
float selMus = 0.0;
float brilleMus = 0.0;`,
      )
      .replace(
        '#include <color_fragment>',
        `
vec3 qM = vec3(vRepos.xy, abs(vRepos.z));
vec3 nM = normalize(vec3(vNorRepos.xy, vNorRepos.z * (vRepos.z < 0.0 ? -1.0 : 1.0)));
float d1 = 1e3, d2 = 1e3, h1 = 0.0; int k1 = 0; int g2 = -1;
for (int i = 0; i < ${n}; i++) {
  float hh; float d = capsuleA(qM, uA[i], uB[i], hh);
  if (d < d1) { if (int(uT[i].y) != int(uT[k1].y)) d2 = d1; d1 = d; h1 = hh; k1 = i; }
  else if (d < d2 && int(uT[i].y) != int(uT[k1].y)) d2 = d;
}
vec4 T = uT[k1];
float ecart = (d2 - d1) * 0.5 + (bruitM(qM * uFin * 0.35) - 0.5) * uSil * 0.35;
// Position le long du muscle, ventre arrondi des bouts compris (0 : origine, 1 : terminaison).
vec3 baM = uB[k1].xyz - uA[k1].xyz;
float lM = length(baM);
h1 = (dot(qM - uA[k1].xyz, baM) / lM + uA[k1].w) / (lM + uA[k1].w + uB[k1].w);
float gros = bruitM(qM * uFin * 0.12);
vec3 axeM = normalize(uB[k1].xyz - uA[k1].xyz);
vec3 trM = normalize(cross(axeM, nM));
float traverse = dot(qM - uA[k1].xyz, trM);
float lelong = dot(qM, axeM);
// Fibres : faisceaux larges et fines stries, légèrement ondulés.
float ond = (bruitM(qM * uFin * 0.07) - 0.5) * 7.0;
float lar = fwidth(traverse * uFin);
float strie = 0.5 + 0.5 * sin(traverse * uFin * 6.2832 + ond * 1.6);
float faisceau = 0.5 + 0.5 * sin(traverse * uFin * 1.1 + ond);
strie = mix(strie, 0.5, smoothstep(0.35, 0.9, lar));
float creux = smoothstep(0.0, uSil, ecart);
float ten = max(1.0 - smoothstep(T.z * 0.4, T.z, h1), smoothstep(1.0 - T.w, 1.0 - T.w * 0.35, h1));
vec3 rouge = mix(vec3(0.15, 0.018, 0.014), vec3(0.33, 0.058, 0.042), 0.4 * strie + 0.35 * faisceau + 0.25 * gros);
rouge = mix(rouge, vec3(0.46, 0.2, 0.15), 0.16 * smoothstep(0.55, 0.9, bruitM(vec3(traverse * uFin * 0.9, lelong * uFin * 0.05, 3.0))));
rouge = mix(rouge, vec3(0.5, 0.25, 0.2) * (0.72 + 0.3 * strie + 0.22 * faisceau), uPale);
vec3 nacre = mix(vec3(0.42, 0.34, 0.27), vec3(0.6, 0.52, 0.43), strie);
vec3 ivoire = vec3(0.52, 0.43, 0.29) * (0.9 + 0.2 * gros);
vec3 cM;
if (T.x < 0.5) { cM = mix(rouge, nacre, clamp(ten * (0.55 + 0.45 * strie), 0.0, 1.0)); hMus = strie * 0.35 + faisceau * 0.7; }
else if (T.x < 1.5) { cM = nacre; hMus = strie * 0.5; }
else if (T.x < 2.5) { cM = ivoire; hMus = gros * 0.4; }
else if (T.x < 3.5) { cM = mix(nacre, rouge, 0.22 + 0.25 * gros); hMus = strie * 0.4; }
else if (T.x < 4.5) { cM = vColor.rgb; hMus = 0.0; creux = 1.0; }
else {
  // Muscles du poisson : feuillets en W (myomères) séparés par de fines cloisons blanches, bande
  // rouge le long de la ligne latérale. T.z : épaisseur d'un feuillet, T.w : hauteur d'un pli.
  float hy = (qM.y - mix(uA[k1].y, uB[k1].y, clamp(h1, 0.0, 1.0))) / T.w;
  float pli = abs(fract(hy * 0.5 + 0.25) - 0.5) * 2.0;
  float m = (qM.x - pli * T.w * 0.62) / T.z;
  float bord = abs(fract(m) - 0.5) * 2.0;
  float cloison = smoothstep(0.8 - fwidth(m), 0.96, bord);
  vec3 chairP = mix(vec3(0.47, 0.25, 0.2), vec3(0.62, 0.4, 0.33), 0.5 * gros + 0.5 * bruitM(vec3(floor(m + 0.5) * 7.3, hy * 2.0, 1.0)));
  chairP = mix(chairP, vec3(0.3, 0.06, 0.045), 0.75 * smoothstep(0.3, 0.12, abs(hy)));
  cM = mix(chairP, vec3(0.72, 0.64, 0.56), cloison * 0.85);
  hMus = -cloison * 1.4 + 0.3 * strie;
}
// Fin voile de tissu conjonctif clair dans les sillons, ombre au fond.
cM = mix(mix(cM * 0.42, vec3(0.4, 0.26, 0.2), 0.22), cM, creux);
hMus += creux * 1.6;
float aoM = dot(vColor.rgb, vec3(0.333));
diffuseColor.rgb = T.x > 3.5 && T.x < 4.5 ? cM : cM * (0.82 + 0.18 * smoothstep(0.0, 0.25, aoM));
brilleMus = T.x < 0.5 ? 0.0 : 0.1;
selMus = abs(T.y - uSel) < 0.5 ? 1.0 : 0.0;
if (uSel > -0.5 && selMus < 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.333))), 0.35) * 0.72;`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
{
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(hMus) * r1 + dFdy(hMus) * r2) / uFin * 0.5 * uEch;
  normal = normalize(abs(det) * normal - g);
}`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\nif (selMus > 0.5) totalEmissiveRadiance += vec3(0.04, 0.2, 0.55) * (0.55 + 0.2 * sin(uTempsA * 4.0) + 1.2 * (1.0 - creux));',
      );
  });
}

// ——— Os et organes ———
/** Os : ivoire mat, fines porosités, un peu translucide. */
function materiauOs() {
  return retoucher(
    new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.62,
      clearcoat: 0.08,
      clearcoatRoughness: 0.6,
      sheen: 0.25,
      sheenColor: new THREE.Color('#ffe9c4'),
      sheenRoughness: 0.7,
    }),
    'os',
    (s) => {
      REPOS_VERTEX(s);
      grain(s, 'diffuseColor.rgb *= 0.9 + 0.16 * nb;', 0.05);
    },
  );
}
/** Organe frais : humide, veiné, moucheté. */
function materiauOrgane() {
  return retoucher(
    new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.42,
      clearcoat: 0.75,
      clearcoatRoughness: 0.22,
    }),
    'organe',
    (s) => {
      REPOS_VERTEX(s);
      grain(
        s,
        'float vaisseau = smoothstep(0.045, 0.0, abs(bruitG(qG * 0.35 + 7.0) - 0.5)) * smoothstep(0.35, 0.6, bruitG(qG * 0.12));\ndiffuseColor.rgb = mix(diffuseColor.rgb * (0.86 + 0.26 * nb), diffuseColor.rgb * vec3(0.62, 0.3, 0.3), vaisseau * 0.4);',
        0.1,
      );
      // Lumière douce dans la cavité : l'organe reste lisible au fond du corps.
      s.fragmentShader = s.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.3;',
      );
    },
  );
}
function grain(s, code, relief) {
  s.uniforms.uGrain = { value: 1 };
  s.uniforms.uEch = ECHELLE;
  s.fragmentShader = s.fragmentShader
    .replace(
      '#include <common>',
      `#include <common>
varying vec3 vRepos;
uniform float uGrain, uEch;
float bruitG(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  #define HG(o) fract(sin(dot(i + o, vec3(127.1, 311.7, 74.7))) * 43758.5453)
  return mix(mix(mix(HG(vec3(0,0,0)), HG(vec3(1,0,0)), f.x), mix(HG(vec3(0,1,0)), HG(vec3(1,1,0)), f.x), f.y), mix(mix(HG(vec3(0,0,1)), HG(vec3(1,0,1)), f.x), mix(HG(vec3(0,1,1)), HG(vec3(1,1,1)), f.x), f.y), f.z);
}
float nb = 0.0;`,
    )
    .replace(
      '#include <color_fragment>',
      `#include <color_fragment>\nvec3 qG = vRepos * uGrain;\nnb = 0.65 * bruitG(qG) + 0.35 * bruitG(qG * 2.7);\n${code}`,
    )
    .replace(
      '#include <normal_fragment_maps>',
      `#include <normal_fragment_maps>
{
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(nb) * r1 + dFdy(nb) * r2) / uGrain * ${relief.toFixed(2)} * uEch;
  normal = normalize(abs(det) * normal - g);
}`,
    );
}
const avecGrain = (m, g) =>
  retoucher(m, 'g', (s) => (s.uniforms.uGrain.value = g));

/**
 * Pièces sculptées (os ou organes) rattachées aux os de l'animal. Renvoie { meshes, parId, dispose,
 * montrer(oui), garder(ids), choisir(id), opacite }.
 */
export function poserPieces(
  donnees,
  oss,
  { genre = 'os', grainParMetre = 300 } = {},
) {
  const base = avecGrain(
    genre === 'os' ? materiauOs() : materiauOrgane(),
    grainParMetre,
  );
  const choisi = avecGrain(
    genre === 'os' ? materiauOs() : materiauOrgane(),
    grainParMetre,
  );
  choisi.emissive = new THREE.Color('#1f7bff');
  retoucher(choisi, 'choisi', (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight += emissive * 2.6 * pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.0);\n#include <opaque_fragment>',
    );
  });
  const efface = avecGrain(
    genre === 'os' ? materiauOs() : materiauOrgane(),
    grainParMetre,
  );
  Object.assign(efface, { transparent: true, opacity: 0.16, depthWrite: false });
  // Membrane mince (sacs aériens, poche d'air) : on voit les organes au travers.
  const voile = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.2,
    clearcoat: 0,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
  });
  const voileChoisi = voile.clone();
  voileChoisi.emissive = choisi.emissive;
  voileChoisi.opacity = 0.6;
  const meshes = [];
  const parId = {};
  const idx = donnees.geo.index.array;
  for (const p of donnees.pieces) {
    const g = new THREE.BufferGeometry();
    for (const k of ['position', 'normal', 'color'])
      g.setAttribute(k, donnees.geo.attributes[k]);
    const part = idx.subarray(p.d, p.d + p.n);
    g.setIndex(new THREE.BufferAttribute(part, 1));
    // Boîte et sphère du seul morceau (les attributs sont communs à toutes les pièces).
    const boite = new THREE.Box3();
    const v = new THREE.Vector3();
    const pos = donnees.geo.attributes.position;
    for (let i = 0; i < part.length; i += 3)
      boite.expandByPoint(v.fromBufferAttribute(pos, part[i]));
    g.boundingBox = boite.clone().expandByScalar(1e-4);
    g.boundingSphere = boite.getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(g, p.m === 'voile' ? voile : base);
    const abs = oss.abs[p.os];
    m.position.set(-abs[0], -abs[1], -abs[2]);
    m.castShadow = p.m !== 'voile';
    m.receiveShadow = true;
    m.userData = {
      voile: p.m === 'voile',
      piece: p.id,
      genre,
      partage: true,
      centre: boite.getCenter(new THREE.Vector3()),
      origine: m.position.clone(),
    };
    oss.par[p.os].add(m);
    meshes.push(m);
    (parId[p.id] ??= []).push(m);
  }
  let fort = 0.2;
  let nets = null;
  return {
    meshes,
    parId,
    materiau: base,
    montrer: (oui) => meshes.forEach((m) => (m.visible = oui)),
    /** Liste des pièces qui restent nettes ; les autres deviennent presque transparentes (null : toutes nettes). */
    garder: (liste) => (nets = liste),
    choisir: (id, isoler) => {
      // Isolée, la pièce choisie est dessinée après les autres, devenues transparentes : elle
      // reste nette même au fond du corps.
      fort = isoler ? 0.42 : 0.2;
      if (choisi.transparent !== !!isoler) {
        choisi.transparent = !!isoler;
        choisi.needsUpdate = true;
      }
      meshes.forEach((m) => {
        const oui = m.userData.piece === id;
        m.material = m.userData.voile
          ? oui
            ? voileChoisi
            : voile
          : oui
            ? choisi
            : (id && isoler) || (nets && !nets.includes(m.userData.piece))
              ? efface
              : base;
        m.renderOrder = m.material === efface ? 2 : m.userData.voile ? 3 : isoler && oui ? 4 : 0;
      });
    },
    /** Dilate une pièce autour de son centre (cœur qui bat, poumons qui se gonflent). */
    gonfler: (id, k) =>
      parId[id]?.forEach((m) => {
        const { centre, origine } = m.userData;
        m.scale.setScalar(k);
        m.position.copy(origine).addScaledVector(centre, 1 - k);
      }),
    battre: (t) => (choisi.emissiveIntensity = fort * (1 + 0.42 * Math.sin(t * 4))),
    dispose: () => {
      meshes.forEach((m) => {
        m.removeFromParent();
        m.geometry.dispose();
      });
      [base, choisi, efface, voile, voileChoisi].forEach((m) => m.dispose());
    },
  };
}

/**
 * Anime les couches d'un animal sculpté. `modele` (exposé par l'animal) : { oss, groupe, peaux:
 * [{ mesh, materiau }], habits: [objets montrés avec la peau seulement], yeux: [...] } ;
 * `plan` : { nom, fenetre, bord, zones (peau), muscles, opts }.
 */
export function useCouches(
  modele,
  plan,
  { couche = 'entier', selection = null, isoler = false, ouverture = 1, bpm = 0, souffle = 0, echelle = 1, sansOs = false, garder = null } = {},
) {
  const besoinOs = couche === 'squelette' || (couche === 'transparent' && !sansOs);
  const besoinOrganes = couche === 'organes' || couche === 'transparent';
  const osD = useSculptureSi(besoinOs, `${plan.nom}-squelette`);
  const organesD = useSculptureSi(besoinOrganes, `${plan.nom}-organes`);
  const corpsD = useSculptureSi(
    couche === 'muscles' && !!plan.corps,
    plan.corps,
  );
  const verre = useMemo(() => materiauVerre(), []);
  const os = useRef(null);
  const organes = useRef(null);
  const ecorche = useRef(null);

  useEffect(() => {
    if (!modele || !osD) return undefined;
    os.current = poserPieces(osD, modele.oss, {
      genre: 'os',
      grainParMetre: plan.grain,
    });
    return () => {
      os.current?.dispose();
      os.current = null;
    };
  }, [modele, osD, plan]);
  useEffect(() => {
    if (!modele || !organesD) return undefined;
    organes.current = poserPieces(organesD, modele.oss, {
      genre: 'organe',
      grainParMetre: plan.grain,
    });
    return () => {
      organes.current?.dispose();
      organes.current = null;
    };
  }, [modele, organesD, plan]);
  const muscles = useMemo(
    () =>
      couche === 'muscles' ? materiauMuscles(plan.muscles, plan.fibres) : null,
    [couche, plan],
  );
  useEffect(() => () => muscles?.dispose(), [muscles]);
  useEffect(() => {
    if (!modele || !corpsD || !muscles) return undefined;
    ecorche.current = modele.ecorcher(corpsD, muscles);
    return () => {
      ecorche.current?.removeFromParent();
      ecorche.current = null;
    };
  }, [modele, corpsD, muscles]);

  useEffect(() => {
    if (!modele) return undefined;
    const appliquer = () => {
      const { peaux, habits = [], yeux = [], gene = [] } = modele;
      ECHELLE.value = echelle;
      // Une nageoire posée devant la fenêtre cacherait les organes.
      for (const n of gene) modele.oss.par[n].scale.setScalar(couche === 'organes' ? 0.001 : 1);
      os.current?.montrer(couche === 'squelette' || couche === 'transparent');
      organes.current?.montrer(
        couche === 'organes' || couche === 'transparent',
      );
      os.current?.choisir(selection, isoler);
      organes.current?.garder(garder);
      organes.current?.choisir(selection, isoler);
      const peauVisible = couche === 'entier' || couche === 'organes';
      for (const { mesh, materiau } of peaux) {
        const mats = [materiau].flat();
        for (const m of mats) {
          const u = m.userData.anatomie;
          if (!u) continue;
          u.uBord.value = plan.bord;
          u.uFenHaut.value = plan.fenetreHaut ?? -1;
          u.uFen.value = couche === 'organes' ? ouverture : 0;
          remplirCapsules(u.uFenA.value, u.uFenB.value, plan.fenetre);
          const z =
            couche === 'entier'
              ? plan.zones.filter((x) => x.id === selection)
              : [];
          u.uZone.value = z.length ? 1 : 0;
          remplirCapsules(u.uZoneA.value, u.uZoneB.value, z);
          const side =
            couche === 'organes'
              ? THREE.DoubleSide
              : (m.userData.cote ?? THREE.FrontSide);
          if (m.side !== side) {
            m.side = side;
            m.needsUpdate = true;
          }
        }
        if (couche === 'muscles') mesh.material = plan.corps ? verre : muscles;
        else mesh.material = peauVisible ? materiau : verre;
        mesh.visible =
          !(couche === 'muscles' && plan.corps) &&
          (modele.portee?.(mesh) ?? true);
        mesh.castShadow = peauVisible || couche === 'muscles';
        mesh.renderOrder = peauVisible ? 0 : 5;
      }
      habits.forEach((o) => (o.visible = peauVisible));
      yeux.forEach((o) => (o.visible = peauVisible || couche === 'muscles'));
      if (muscles) {
        const { u, ids } = muscles.userData.muscles;
        u.uSel.value = ids.indexOf(selection);
      }
    };
    // L'animal qui change lui-même de plumage (ailes ouvertes ou pliées) rappelle la couche.
    modele.apres = appliquer;
    appliquer();
    return () => {
      modele.apres = null;
      for (const { materiau } of modele.peaux)
        for (const m of [materiau].flat())
          if (m.userData.anatomie) {
            m.userData.anatomie.uFen.value = 0;
            m.userData.anatomie.uZone.value = 0;
          }
    };
  }, [
    modele,
    plan,
    couche,
    selection,
    isoler,
    ouverture,
    osD,
    organesD,
    corpsD,
    muscles,
    verre,
    echelle,
    garder,
  ]);

  const pouls = useRef({ c: 0, s: 0 });
  useFrame((_, dt) => {
    const t = TEMPS.value;
    // Le cœur se contracte à la fréquence du modèle ; les poumons se gonflent.
    const d = Math.min(dt, 0.1) * rythme();
    pouls.current.c = (pouls.current.c + (d * bpm) / 60) % 1;
    pouls.current.s = (pouls.current.s + (d * souffle) / 60) % 1;
    if (organes.current) {
      const c = pouls.current.c;
      const contraction = Math.exp(-(((c - 0.12) / 0.07) ** 2)) * 0.45 + Math.exp(-(((c - 0.3) / 0.1) ** 2));
      organes.current.gonfler('coeur', bpm ? 1.05 - 0.13 * contraction : 1);
      if (souffle) for (const p of ['poumons', 'sacs']) organes.current.gonfler(p, 1 + 0.035 * Math.sin(pouls.current.s * Math.PI * 2));
    }
    os.current?.battre(t);
    organes.current?.battre(t);
    if (muscles) muscles.userData.muscles.u.uTempsA.value = t;
    for (const { materiau } of modele?.peaux ?? [])
      for (const m of [materiau].flat())
        if (m.userData.anatomie) m.userData.anatomie.uTempsA.value = t;
  });
  /**
   * Point de la scène où se trouve une partie (celle des deux côtés du corps qui est la plus
   * proche de l'œil), pour y accrocher une légende. Renvoie false si la partie n'est pas montrée.
   */
  const ancres = useRef(new Map());
  useEffect(() => ancres.current.clear(), [modele, couche, corpsD]);
  const ancre = useCallback(
    (id, oeil, sortie) => {
      if (!modele) return false;
      const pieces = organes.current?.parId[id] ?? os.current?.parId[id];
      if (pieces && couche !== 'entier' && couche !== 'muscles') {
        let d = Infinity;
        for (const m of pieces) {
          const v = m.localToWorld(_a.copy(m.userData.centre));
          const l = v.distanceToSquared(oeil);
          if (l < d) {
            d = l;
            sortie.copy(v);
          }
        }
        return true;
      }
      if (couche !== 'entier' && couche !== 'muscles') return false;
      if (couche === 'entier') {
        for (const o of modele.yeux ?? [])
          if (o.userData.piece === id) {
            o.getWorldPosition(sortie);
            if (sortie.distanceToSquared(oeil) < o.parent.getWorldPosition(_a).distanceToSquared(oeil) || !modele.yeux.some((x) => x !== o && x.userData.piece === id)) return true;
          }
        const poils = (modele.habits ?? []).find((o) => o.userData.piece === id);
        if (poils) {
          if (!poils.geometry.boundingBox) poils.geometry.computeBoundingBox();
          poils.localToWorld(poils.geometry.boundingBox.getCenter(sortie));
          return true;
        }
      }
      const mesh = (couche === 'muscles' && ecorche.current) || modele.peaux[0].mesh;
      let sommets = ancres.current.get(id);
      if (!sommets) {
        const z = (couche === 'muscles' ? plan.muscles : plan.zones).filter((x) => x.id === id).sort((x, y) => y.ra + y.rb - x.ra - x.rb)[0];
        if (!z) return false;
        const m = [0, 1, 2].map((q) => ((z.a[q] ?? 0) + (z.b[q] ?? 0)) / 2);
        sommets = [1, -1].map((s) => sommetProche(mesh.geometry, m[0], m[1], s * m[2], s, (z.ra + z.rb) / 2));
        ancres.current.set(id, sommets);
      }
      let d = Infinity;
      for (const i of sommets) {
        mesh.getVertexPosition(i, _a);
        const v = mesh.localToWorld(_a);
        const l = v.distanceToSquared(oeil);
        if (l < d) {
          d = l;
          sortie.copy(v);
        }
      }
      return true;
    },
    [modele, couche, plan],
  );
  return {
    os,
    organes,
    verre,
    ancre,
    pret:
      !!modele &&
      (!besoinOs || !!osD) &&
      (!besoinOrganes || !!organesD) &&
      (couche !== 'muscles' || !plan.corps || !!corpsD),
  };
}

const _a = new THREE.Vector3();
/** Sommet de la peau qui affleure au milieu d'une zone, du côté s (1 : gauche, -1 : droite). */
function sommetProche(geo, x, y, z, s, r) {
  const p = geo.attributes.position;
  let i0 = 0;
  let d = Infinity;
  for (let i = 0; i < p.count; i++) {
    const c = p.getZ(i) * s;
    if (c < -0.1 * r) continue;
    // À distance égale, on préfère le point le plus à l'extérieur du corps.
    const l = (p.getX(i) - x) ** 2 + (p.getY(i) - y) ** 2 + (p.getZ(i) - z) ** 2 * 0.25 - c * r * 0.2;
    if (l < d) {
      d = l;
      i0 = i;
    }
  }
  return i0;
}

/** Sculpture chargée seulement quand elle sert (squelette, organes : à la demande). */
function useSculptureSi(actif, nom) {
  const { donnees, nom: charge } = useSculpture(actif ? nom : null);
  return actif && charge === nom ? donnees : null;
}

const _v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
/** Point de la peau touché, ramené à la position de repos de l'animal. */
export function pointRepos(e) {
  const p = e.object.geometry.attributes.position;
  const { a, b, c } = e.face;
  const w = e.barycoord;
  if (!w) return null;
  [a, b, c].forEach((i, k) => _v[k].fromBufferAttribute(p, i));
  return [0, 1, 2].map(
    (q) =>
      _v[0].getComponent(q) * w.x +
      _v[1].getComponent(q) * w.y +
      _v[2].getComponent(q) * w.z,
  );
}

/** Partie touchée (os, organe, muscle ou zone de la peau) selon la couche affichée. */
export function partieTouchee(e, plan, couche) {
  if (e.object.userData.piece) return e.object.userData.piece;
  if (couche !== 'entier' && couche !== 'muscles') return null;
  const p = pointRepos(e);
  if (!p) return null;
  return couche === 'muscles'
    ? zoneDe(p, plan.muscles)
    : zoneDe(p, plan.zones, plan.bord * 1.5);
}
export { chargerSculpture };

/** Pose un corps sans plumes (ou sans peau) sur le squelette de l'animal, pour la couche muscles. */
export const ecorcherSur = (groupe, oss) => (donnees, materiau) => {
  const m = oss.peau(
    lierOs(donnees, (n) => oss.i(n)),
    materiau,
  );
  groupe.add(m);
  return m;
};
