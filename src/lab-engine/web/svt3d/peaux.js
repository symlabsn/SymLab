// Matériaux des animaux sculptés (sans coordonnées de texture) : plumage projeté sur trois plans
// à partir de la position de repos (le motif suit l'animal quand il bouge), relief des plumes,
// reflets irisés et parties nues plus brillantes choisis sommet par sommet ; yeux d'oiseau.
import * as THREE from 'three';
import { chitine, ecaillesImbriquees, peauTachetee, pelage, plumage } from './textures';
import { fbm2, lisse, perlin2 } from './bruit';

const VERTEX_DECL = /* glsl */ `
attribute vec2 reflet;
varying vec2 vReflet;
varying vec3 vPosP;
varying vec3 vNorP;
`;
const FRAG_DECL = /* glsl */ `
uniform sampler2D tPlume;
uniform float echellePlume;
uniform float forcePlume;
uniform float bossePlume;
uniform vec2 anisoPlume;
uniform vec3 axeBarre;
uniform vec3 couleurBarre;
uniform vec4 reglageBarre;
varying vec2 vReflet;
varying vec3 vPosP;
varying vec3 vNorP;
float plumeTri() {
  vec3 n = pow(abs(normalize(vNorP)), vec3(4.0));
  n /= (n.x + n.y + n.z);
  vec3 p = vPosP * echellePlume;
  // Rangs de plumes empilés le long du corps (axe x), pointes vers l'arrière.
  vec2 a = anisoPlume;
  return texture2D(tPlume, vec2(p.z, p.y) * a).r * n.x + texture2D(tPlume, vec2(p.z, -p.x) * a).r * n.y + texture2D(tPlume, vec2(p.y, -p.x) * a).r * n.z;
}
vec3 perturbePlume(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd) {
  vec3 sx = normalize(dFdx(surf_pos));
  vec3 sy = normalize(dFdy(surf_pos));
  vec3 r1 = cross(sy, surf_norm);
  vec3 r2 = cross(surf_norm, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surf_norm - g);
}
`;

/**
 * Plumage (ou écailles, poils, peau tachetée d'amphibien, cuticule granuleuse d'arthropode) d'un animal sculpté. `echelle` : nombre de motifs par mètre (un
 * motif = 18 rangs de plumes) ; `aniso` étire le motif ; la géométrie doit porter l'attribut
 * `reflet` (x : irisation, y : partie nue). `barres` : fines barres colorées en travers du
 * plumage clair (poitrine barrée des rapaces), nettes à toute distance quel que soit le maillage :
 * { axe (perpendiculaire aux barres), periode (m), couleur (multiplie la teinte), largeur (0..1),
 * onde (ondulation, en périodes) } ; l'attribut reflet.x marque alors les zones sans barres.
 */
export function materiauPlumage({ echelle = 14, force = 0.5, bosse = 0.5, irisation = false, aniso = [1, 1], motif = 'plumes', barres = null, ...reste } = {}) {
  const tex = (motif === 'ecailles' ? ecaillesImbriquees() : motif === 'poils' ? pelage() : motif === 'peau' ? peauTachetee() : motif === 'chitine' ? chitine() : plumage()).map;
  const m = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.82,
    sheen: 0.15,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color('#c4cad3'),
    ...(irisation ? { iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [260, 680] } : {}),
    ...reste,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.tPlume = { value: tex };
    s.uniforms.echellePlume = { value: echelle };
    s.uniforms.forcePlume = { value: force };
    s.uniforms.bossePlume = { value: bosse };
    s.uniforms.anisoPlume = { value: new THREE.Vector2(...aniso) };
    if (barres) {
      const a = new THREE.Vector3(...barres.axe).normalize();
      s.uniforms.axeBarre = { value: a.divideScalar(barres.periode) };
      s.uniforms.couleurBarre = { value: new THREE.Color(barres.couleur ?? '#d9874f') };
      s.uniforms.reglageBarre = { value: new THREE.Vector4(barres.largeur ?? 0.4, barres.onde ?? 0.15, barres.seuil ?? 0.3, barres.force ?? 0.85) };
    }
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${VERTEX_DECL}`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvReflet = reflet;\nvPosP = position;\nvNorP = normal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${FRAG_DECL}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>\nfloat hP = plumeTri();\nfloat plumeP = 1.0 - vReflet.y;\ndiffuseColor.rgb *= mix(1.0, hP * 1.4, forcePlume * plumeP);${barres ? BARRES : ''}`,
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.38, vReflet.y);\nroughnessFactor = mix(roughnessFactor, 0.5, vReflet.x);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = perturbePlume(-vViewPosition, normal, vec2(dFdx(hP), dFdy(hP)) * bossePlume * plumeP, faceDirection);')
      .replace(
        '#include <lights_physical_fragment>',
        '#include <lights_physical_fragment>\n#ifdef USE_IRIDESCENCE\nmaterial.iridescence *= vReflet.x;\n#endif\n#ifdef USE_SHEEN\nmaterial.sheenColor *= plumeP;\n#endif',
      );
  };
  m.customProgramCacheKey = () => `plumage-${irisation ? 1 : 0}-${barres ? 1 : 0}`;
  m.userData.motif = motif;
  return m;
}

// Barres : seulement sur le plumage clair (la teinte de base dit où), légèrement ondulées, au
// bord adouci selon la taille du pixel (pas de moiré au loin).
const BARRES = /* glsl */ `
{
  float lumB = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
  float cB = dot(vPosP, axeBarre) + sin(vPosP.z * 700.0 + vPosP.x * 300.0) * reglageBarre.y;
  float fB = fract(cB);
  float wB = max(fwidth(cB) * 1.2, 0.04);
  // Largeur variable d'un rang à l'autre (barres irrégulières, comme de vraies plumes).
  float lB = reglageBarre.x * (0.7 + 0.6 * fract(sin(floor(cB) * 12.9898) * 43758.5453));
  float barre = smoothstep(0.0, wB, fB) * smoothstep(lB, lB - wB, fB);
  barre *= smoothstep(0.02, 0.3, hP) * smoothstep(reglageBarre.z, reglageBarre.z + 0.2, lumB) * plumeP * (1.0 - vReflet.x) * (1.0 - smoothstep(0.35, 0.8, fwidth(cB)));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * couleurBarre, barre * reglageBarre.w);
}
`;

/** Ajoute l'attribut `reflet` : f(x, y, z, i) renvoie [irisation, nu] (position de repos). */
export function attribuerReflet(g, f = () => [0, 0]) {
  const p = g.attributes.position;
  const r = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) r.set(f(p.getX(i), p.getY(i), p.getZ(i), i), i * 2);
  g.setAttribute('reflet', new THREE.BufferAttribute(r, 2));
  return g;
}

const yeux = new Map();

/**
 * Texture d'œil d'oiseau pour une sphère dont le pôle (+y avant rotation) regarde dehors :
 * pupille, iris strié de la couleur donnée, liseré sombre, reste sombre.
 */
export function texOeil(iris = '#e0701c', { pupille = 0.075, rayonIris = 0.2, anneau = '#f2c14a' } = {}) {
  const cle = `${iris}-${pupille}-${rayonIris}-${anneau}`;
  if (yeux.has(cle)) return yeux.get(cle);
  const L = 128;
  const H = 128;
  const cv = document.createElement('canvas');
  cv.width = L;
  cv.height = H;
  const ctx = cv.getContext('2d');
  const im = ctx.createImageData(L, H);
  const ci = new THREE.Color(iris);
  const ca = new THREE.Color(anneau);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < L; x++) {
      const t = (y + 0.5) / H;
      const u = x / L;
      let c;
      if (t < pupille) c = [0.02, 0.02, 0.025];
      else if (t < rayonIris) {
        const r = (t - pupille) / (rayonIris - pupille);
        const stries = 0.82 + 0.18 * perlin2(u * 64, r * 3, 64, 3) + 0.08 * Math.sin(u * 2 * Math.PI * 40);
        const k = lisse(0.0, 0.25, r);
        c = [ca.r + (ci.r - ca.r) * k, ca.g + (ci.g - ca.g) * k, ca.b + (ci.b - ca.b) * k].map((v) => v * stries * (1 - 0.35 * lisse(0.75, 1, r)));
      } else c = [0.06, 0.05, 0.05].map((v) => v * (1 - lisse(rayonIris, rayonIris + 0.03, t) * 0.4));
      const p = (y * L + x) * 4;
      im.data[p] = Math.min(255, c[0] * 255);
      im.data[p + 1] = Math.min(255, c[1] * 255);
      im.data[p + 2] = Math.min(255, c[2] * 255);
      im.data[p + 3] = 255;
    }
  ctx.putImageData(im, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  yeux.set(cle, tex);
  return tex;
}

/** Œil d'oiseau (sphère vernie) de rayon r, regardant vers +z (s = 1) ou -z (s = -1). */
export function oeilOiseau(r, s, materiau) {
  const g = new THREE.SphereGeometry(r, 28, 20);
  g.rotateX((s * Math.PI) / 2);
  return new THREE.Mesh(g, materiau);
}

export function materiauOeil(iris, options) {
  return new THREE.MeshPhysicalMaterial({ map: texOeil(iris, options), roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 });
}

const pupilles = new Map();
/**
 * Œil de reptile ou d'amphibien (même sphère que `oeilOiseau`) : iris moucheté, pupille en fente
 * verticale (vipère) ou horizontale (grenouille).
 */
export function texOeilPupille(iris = '#b48d4c', { axe = 'v', rayonIris = 0.24 } = {}) {
  const cle = `${iris}-${axe}-${rayonIris}`;
  if (pupilles.has(cle)) return pupilles.get(cle);
  const L = 256;
  const cv = document.createElement('canvas');
  cv.width = L;
  cv.height = L;
  const ctx = cv.getContext('2d');
  const im = ctx.createImageData(L, L);
  const ci = new THREE.Color(iris);
  const [ax, ay] = axe === 'v' ? [0.028, 0.17] : [0.15, 0.06];
  for (let y = 0; y < L; y++)
    for (let x = 0; x < L; x++) {
      const t = (y + 0.5) / L;
      const a = (x / L) * Math.PI * 2;
      // Sur la sphère tournée, cos(a) suit l'horizontale et sin(a) la verticale.
      const X = t * Math.cos(a);
      const Yv = t * Math.sin(a);
      let c;
      if ((X / ax) ** 2 + (Yv / ay) ** 2 < 1) c = [0.02, 0.02, 0.02];
      else if (t < rayonIris) {
        // Bruit en coordonnées cartésiennes (pas de grille polaire) : marbrure
        // douce et fin réseau de veines sombres, comme un iris d'amphibien.
        const k = 9 / rayonIris;
        const m = 0.82 + 0.18 * fbm2(X * k, Yv * k, { octaves: 3 });
        const veine = 1 - 0.4 * (1 - lisse(0.015, 0.055, Math.abs(perlin2(X * k * 1.7 + 5.3, Yv * k * 1.7 - 2.1))));
        const bord = 1 - 0.45 * lisse(rayonIris - 0.06, rayonIris, t);
        c = [ci.r * m * veine * bord, ci.g * m * veine * bord, ci.b * m * veine * bord];
      } else c = [0.1, 0.08, 0.05];
      const p = (y * L + x) * 4;
      im.data[p] = Math.min(255, c[0] * 255);
      im.data[p + 1] = Math.min(255, c[1] * 255);
      im.data[p + 2] = Math.min(255, c[2] * 255);
      im.data[p + 3] = 255;
    }
  ctx.putImageData(im, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  pupilles.set(cle, tex);
  return tex;
}
