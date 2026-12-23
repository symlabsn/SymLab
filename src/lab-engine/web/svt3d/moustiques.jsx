'use client';
// L'anophèle à tous ses stades (bibliothèque SVT) : femelle adulte posée, qui pique ou qui vole,
// abdomen qui se gonfle de sang, organes visibles en transparence (estomac, glandes salivaires,
// plasmodiums) ; œufs à flotteurs, larve couchée sous la surface, nymphe en virgule. Tout est
// AGRANDI 50 FOIS (1 mm = 0,05 m) : `scale` ramène à la taille voulue. Tête vers +x.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { PARTIES_ANOPHELE } from '@/lab-engine/models/quartier/chaine';
import { TEMPS, useAmbiance } from './Ambiance';
import { alea, lisse } from './bruit';
import { mergeSimple, tube } from './faune';
import { Ossature } from './ossature';
import { attribuerReflet, materiauPlumage } from './peaux';
import { lierOs, useSculpture } from './sculpture/charger';
import { CHAINE_LARVE, OS_LARVE } from './sculpture/larve';
import { MM, OS_MOUSTIQUE, v } from './sculpture/moustique';
import { OS_NYMPHE } from './sculpture/nymphe';

const COTES = [1, -1];
const V = (p) => new THREE.Vector3(...p);

/** Tube coloré selon sa longueur : f(t) renvoie une couleur. */
function tubeTeinte(points, r0, r1, f, radial = 7, segments = 24) {
  const g = tube(points, r0, r1, radial, segments);
  const p = g.attributes.position;
  const L = [0];
  for (let i = 1; i < points.length; i++) L.push(L[i - 1] + V(points[i]).distanceTo(V(points[i - 1])));
  const col = new Float32Array(p.count * 3);
  const q = new THREE.Vector3();
  const c = new THREE.Vector3();
  const seg = new THREE.Line3();
  for (let i = 0; i < p.count; i++) {
    q.fromBufferAttribute(p, i);
    let m = Infinity;
    let t = 0;
    for (let k = 1; k < points.length; k++) {
      seg.set(V(points[k - 1]), V(points[k]));
      const s = seg.closestPointToPointParameter(q, true);
      const d = seg.at(s, c).distanceTo(q);
      if (d < m) {
        m = d;
        t = (L[k - 1] + s * (L[k] - L[k - 1])) / L[L.length - 1];
      }
    }
    const k = f(t);
    col.set([k.r, k.g, k.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
const BRUN = new THREE.Color('#3b2d20');
const PALE = new THREE.Color('#d8c9a6');
/** Pattes mouchetées : anneaux pâles aux articulations, points clairs sur la cuisse. */
const tachete = (t) => {
  const c = BRUN.clone();
  if (t < 0.42) c.lerp(PALE, Math.sin(t * 90) > 0.72 ? 0.75 : 0);
  if ([0.24, 0.47, 0.66, 0.8, 0.9].some((a) => Math.abs(t - a) < 0.011)) c.lerp(PALE, 0.9);
  return c;
};

// ——— Aile tachetée ——————————————————————————————————————————————————————————————————————————

let texAile = null;
/** Aile d'anophèle : membrane irisée, nervures couvertes d'écailles sombres et claires, frange. */
function textureAile() {
  if (texAile || typeof document === 'undefined') return texAile;
  const W = 1024;
  const H = 272;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  // Contour : bord avant presque droit (en haut), bord arrière arrondi, base étroite à gauche.
  const contour = new Path2D();
  contour.moveTo(6, 96);
  contour.bezierCurveTo(200, 40, 560, 22, 830, 34);
  contour.bezierCurveTo(960, 42, 1012, 84, 1010, 118);
  contour.bezierCurveTo(1004, 190, 820, 246, 600, 246);
  contour.bezierCurveTo(400, 246, 220, 214, 120, 150);
  contour.bezierCurveTo(70, 124, 30, 116, 6, 110);
  contour.closePath();
  x.fillStyle = 'rgba(214,206,182,0.3)';
  x.fill(contour);
  const nervure = (pts, sombre, large = 6) => {
    const cu = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, b, 0)));
    const n = Math.round(cu.getLength() / 2.4);
    for (let i = 0; i <= n; i++) {
      const p = cu.getPointAt(i / n);
      const clair = sombre.some(([a, b]) => p.x > a && p.x < b);
      x.fillStyle = clair ? 'rgba(232,220,184,0.95)' : 'rgba(44,33,24,0.96)';
      x.beginPath();
      x.ellipse(p.x, p.y + ((i * 7) % 5) - 2, 4.6, large / 2.6, 0.5, 0, Math.PI * 2);
      x.fill();
    }
  };
  const taches = [[250, 300], [440, 492], [640, 706], [838, 880], [972, 1012]];
  nervure([[6, 98], [200, 60], [520, 36], [830, 38], [985, 78]], taches, 15);
  nervure([[40, 104], [240, 78], [560, 58], [900, 68]], taches, 11);
  nervure([[60, 108], [300, 100], [520, 88], [760, 84], [1000, 100]], [[330, 380], [560, 600], [780, 820]]);
  nervure([[520, 88], [660, 104], [840, 112], [1008, 120]], [[600, 650], [900, 940]]);
  nervure([[240, 104], [460, 128], [700, 132], [990, 142]], [[380, 420], [640, 690], [860, 900]]);
  nervure([[80, 112], [320, 146], [600, 172], [860, 186], [940, 182]], [[300, 350], [560, 620], [780, 820]]);
  nervure([[600, 172], [720, 200], [810, 214]], [[700, 740]]);
  nervure([[320, 146], [420, 196], [520, 240]], [[400, 440]]);
  nervure([[90, 118], [220, 170], [330, 216]], [[200, 240]]);
  nervure([[460, 92], [466, 128]], []);
  nervure([[540, 90], [536, 168]], []);
  // Frange d'écailles du bord arrière.
  x.lineWidth = 2;
  for (let i = 0; i < 260; i++) {
    const t = i / 259;
    const a = new THREE.CubicBezierCurve(new THREE.Vector2(1010, 118), new THREE.Vector2(1004, 190), new THREE.Vector2(820, 246), new THREE.Vector2(600, 246));
    const b = new THREE.CubicBezierCurve(new THREE.Vector2(600, 246), new THREE.Vector2(400, 246), new THREE.Vector2(220, 214), new THREE.Vector2(120, 150));
    const p = t < 0.5 ? a.getPoint(t * 2) : b.getPoint((t - 0.5) * 2);
    x.strokeStyle = Math.floor(t * 17) % 3 === 0 ? 'rgba(226,212,176,0.8)' : 'rgba(60,46,34,0.8)';
    x.beginPath();
    x.moveTo(p.x, p.y);
    x.lineTo(p.x - 5 + (t < 0.4 ? 12 : 0), p.y + (t < 0.12 ? 6 : 20));
    x.stroke();
  }
  texAile = new THREE.CanvasTexture(c);
  texAile.colorSpace = THREE.SRGBColorSpace;
  texAile.anisotropy = 8;
  return texAile;
}
/** Aile à plat : base à l'origine, longueur 3,9 mm vers -x, bord avant vers +z (côté gauche). */
function geoAile(s) {
  const L = 3.95 * MM;
  const l = 1.05 * MM;
  const g = new THREE.PlaneGeometry(L, l, 24, 8);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = 0.5 + p.getX(i) / L;
    const w = 0.5 - p.getY(i) / l;
    p.setXYZ(i, -u * L, 0.05 * MM * Math.sin(w * 15) * lisse(0, 0.3, u) + 0.1 * MM * Math.sin(u * 2.6), (0.38 - w) * l * s);
  }
  g.computeVertexNormals();
  return g;
}

// ——— Femelle adulte ——————————————————————————————————————————————————————————————————————————

/** Attitudes : inclinaison du corps (tête en bas), hauteur du thorax (mm), chemins des pattes (mm, repère du sol, côté gauche). */
const ATTITUDES = {
  // Posture typique : corps en biais, tête en bas, abdomen relevé.
  posee: {
    incl: 0.68,
    h: 2.45,
    pattes: [
      [[0.95, 2.35, 0.75], [1.35, 2.75, 1.55], [2.2, 1.0, 2.15], [2.9, 0.2, 2.5], [3.75, 0.04, 2.95]],
      [[0.0, 2.35, 0.8], [0.1, 3.0, 1.95], [-0.1, 1.15, 3.2], [-0.25, 0.22, 3.85], [-0.5, 0.04, 4.9]],
      [[-0.55, 2.5, 0.65], [-1.6, 3.6, 1.35], [-3.0, 1.75, 2.15], [-3.9, 0.35, 2.6], [-5.1, 0.04, 3.15]],
    ],
    aile: { lacet: 0.13, roulis: 0.5, tangage: 0.02 },
  },
  vol: {
    incl: 0.1,
    h: 0,
    pattes: [
      [[0.75, -0.75, 0.55], [1.7, -0.7, 0.85], [1.1, -1.8, 1.05], [0.4, -2.3, 1.1], [-0.9, -2.6, 1.2]],
      [[0.05, -0.8, 0.65], [-0.2, -0.7, 1.75], [-1.4, -1.9, 2.2], [-2.2, -2.3, 2.3], [-3.4, -2.5, 2.4]],
      [[-0.4, -0.75, 0.6], [-1.7, -0.5, 1.35], [-3.4, -1.0, 1.8], [-4.4, -0.7, 1.95], [-5.8, -0.1, 2.0]],
    ],
    aile: { lacet: 1.3, roulis: 0.05, tangage: 0 },
  },
};
const HANCHES = [v(0.36, -0.64, 0.22), v(0.02, -0.7, 0.25), v(-0.32, -0.66, 0.23)];

const VERTEX_ABDOMEN = 'vAbd = 1.0 - smoothstep(-0.05, -0.032, position.x);\nvBas = position.y;';
let partage = null;
function preparer(donnees) {
  if (partage?.donnees === donnees) return partage;
  const noms = Object.keys(OS_MOUSTIQUE);
  const geo = lierOs(donnees, (n) => noms.indexOf(n) + 1);
  const b = donnees.base;
  // Yeux lisses et brillants (repérés à leur teinte presque noire, à l'avant).
  attribuerReflet(geo, (x, y, z, i) => [0, x > 0.75 * MM && b[i * 4] < 60 ? 1 : 0]);
  const fins = [];
  // Trompe droite et sombre (labium) ; palpes AUSSI LONGS que la trompe : signe de l'anophèle femelle.
  const trompe = mergeSimple([tubeTeinte([v(1.28, -0.28, 0), v(1.9, -0.42, 0), v(2.85, -0.62, 0)], 0.055 * MM, 0.04 * MM, (t) => new THREE.Color(t > 0.93 ? '#8d6b45' : '#2a1f16'), 8, 20)]);
  const palpes = mergeSimple(COTES.map((s) => tubeTeinte([v(1.24, -0.2, 0.12 * s), v(1.9, -0.32, 0.2 * s), v(2.78, -0.5, 0.17 * s)], 0.045 * MM, 0.055 * MM, (t) => (t > 0.94 || Math.abs(t - 0.78) < 0.02 || Math.abs(t - 0.58) < 0.02 ? PALE : BRUN), 8, 40)));
  const antennes = [];
  const poils = [];
  const r = alea(8);
  for (const s of COTES) {
    const pts = [v(1.24, 0.03, 0.09 * s), v(1.7, 0.22, 0.3 * s), v(2.25, 0.22, 0.56 * s), v(2.7, 0.08, 0.78 * s)];
    antennes.push(tubeTeinte(pts, 0.024 * MM, 0.014 * MM, () => new THREE.Color('#4a3a2a'), 6, 30));
    const c = new THREE.CatmullRomCurve3(pts.map(V));
    for (let k = 1; k < 14; k++) {
      const p = c.getPointAt(k / 14);
      for (let j = 0; j < 7; j++) {
        const a = (j / 7) * Math.PI * 2 + r();
        poils.push(p.x, p.y, p.z, p.x + 0.14 * MM, p.y + Math.sin(a) * 0.24 * MM, p.z + Math.cos(a) * 0.24 * MM);
      }
    }
    // Balanciers.
    fins.push(tubeTeinte([v(-0.42, 0.08, 0.24 * s), v(-0.52, 0.02, 0.42 * s)], 0.02 * MM, 0.02 * MM, () => PALE, 6, 4));
    const tete = new THREE.SphereGeometry(0.06 * MM, 10, 8);
    tete.translate(...v(-0.54, 0.0, 0.46 * s));
    const n = tete.attributes.position.count;
    tete.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0.12), 3));
    fins.push(tete);
  }
  // Poils du bord des anneaux de l'abdomen.
  for (let i = 0; i < 260; i++) {
    const x = -0.7 - r() * 2.9;
    const a = r() * Math.PI * 2;
    const R = 0.3 * lisse(-3.9, -2.4, x) + 0.05;
    poils.push(...v(x, -0.05 + Math.sin(a) * R, Math.cos(a) * R), ...v(x - 0.12, -0.05 + Math.sin(a) * (R + 0.14), Math.cos(a) * (R + 0.14)));
  }
  const geoPoils = new THREE.BufferGeometry();
  geoPoils.setAttribute('position', new THREE.Float32BufferAttribute(poils, 3));
  partage = { donnees, geo, trompe, palpes, antennes: mergeSimple([...antennes, ...fins]), poils: geoPoils, ailes: COTES.map(geoAile), pattes: {} };
  for (const [nom, att] of Object.entries(ATTITUDES)) {
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -att.incl);
    partage.pattes[nom] = mergeSimple(
      COTES.flatMap((s) =>
        att.pattes.map((pts, i) => {
          const h = V(HANCHES[i]).applyQuaternion(q);
          h.y += att.h * MM;
          const reste = pts.map(([x, y, z]) => v(x, y, z * s));
          return tubeTeinte([[h.x, h.y, h.z * s], ...reste], 0.062 * MM, 0.026 * MM, tachete, 7, 46);
        }),
      ),
    );
  }
  return partage;
}

export { PARTIES_ANOPHELE };
const poser = (p, a = ATTITUDES.posee) => {
  const q = V(v(...p)).applyAxisAngle(new THREE.Vector3(0, 0, 1), -a.incl);
  return [q.x, q.y + a.h * MM, q.z];
};
/** Points d'accroche des étiquettes (femelle posée, repère du modèle). */
export const ANCRES_ANOPHELE = {
  trompe: poser([2.4, -0.75, 0]),
  palpes: poser([2.0, -0.05, 0.25]),
  antennes: poser([2.3, 0.5, 0.6]),
  yeux: poser([1.1, 0.35, 0]),
  thorax: poser([-0.05, 0.85, 0]),
  ailes: poser([-2.6, 0.9, 0.9]),
  pattes: v(0.1, 3.3, 2.1),
  abdomen: poser([-3.6, -0.55, 0.2]),
};

/** Organes visibles en transparence : estomac, glandes salivaires, plasmodiums qui passent de l'un aux autres. */
function Organes({ infection }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const geos = useMemo(() => {
    const estomac = tube([v(0.3, -0.05, 0), v(-0.4, -0.05, 0), v(-0.9, -0.05, 0), v(-2.2, -0.08, 0), v(-3.0, -0.1, 0)], 0.08 * MM, 0.2 * MM, 14, 40);
    const glandes = [];
    for (const s of COTES)
      for (const [dy, dz] of [[0.02, 0.1], [0.1, 0.16], [-0.06, 0.2]]) glandes.push(tube([v(0.75, -0.12, 0.03 * s), v(0.45, dy - 0.05, dz * s), v(0.1, dy, (dz + 0.03) * s)], 0.028 * MM, 0.06 * MM, 10, 14));
    return { estomac, glandes: mergeSimple(glandes), bille: new THREE.SphereGeometry(0.055 * MM, 14, 10), brin: new THREE.CapsuleGeometry(0.014 * MM, 0.16 * MM, 4, 8) };
  }, []);
  const mats = useMemo(() => ({
    estomac: new THREE.MeshPhysicalMaterial({ color: '#a8433a', roughness: 0.45, transparent: true, opacity: 0.8 }),
    glandes: new THREE.MeshPhysicalMaterial({ color: '#efd98a', roughness: 0.4 }),
    parasite: new THREE.MeshStandardMaterial({ color: '#7b3fc4', emissive: '#5a1fb0', emissiveIntensity: 0.55, roughness: 0.4 }),
  }), []);
  const grains = useMemo(() => {
    const r = alea(31);
    return Array.from({ length: 34 }, () => ({ x: -1.0 - r() * 1.9, a: r() * 6.28, d: r(), f: r() * 6.28 }));
  }, []);
  useFrame(() => {
    if (!ref.current) return;
    const t = anime ? TEMPS.value : 0;
    // 0 : dans l'estomac ; 0,35 à 0,75 : billes sur la paroi ; 1 : brins dans les glandes.
    ref.current.children.forEach((m, i) => {
      const g = grains[i % grains.length];
      const bille = i < grains.length;
      if (bille) {
        const taille = lisse(0.05, 0.6, infection) * lisse(1.02, 0.8, infection);
        m.visible = infection > 0.05 && taille > 0.02 && i % 2 === 0;
        const R = 0.26 * lisse(-3.6, -2.2, g.x) + 0.02;
        m.position.set(...v(g.x, -0.06 + Math.sin(g.a) * R, Math.cos(g.a) * R));
        m.scale.setScalar(0.4 + taille * 1.1);
      } else {
        const k = lisse(0.68, 1, infection + (g.d - 0.5) * 0.12);
        m.visible = infection > 0.62 || (infection > 0.01 && infection < 0.3);
        const s = i % 2 ? 1 : -1;
        const dep = infection < 0.3 ? 0 : k;
        const gl = 0.15 + g.d * 0.4;
        const x = g.x + (gl - g.x) * dep;
        const y = -0.05 + Math.sin(t * 1.3 + g.f) * 0.05 * (1 - dep) + Math.sin(g.a) * 0.06;
        const z = Math.cos(g.a) * 0.1 * (1 - dep) + s * (0.1 + 0.08 * Math.abs(Math.sin(g.a))) * dep;
        m.position.set(...v(x, y, z));
        m.rotation.set(g.a + t * 0.4, t * 0.6 + g.f, 1.2 + Math.sin(t + g.f) * 0.5);
      }
    });
  });
  return (
    <>
      <mesh geometry={geos.estomac} material={mats.estomac} renderOrder={2} />
      <mesh geometry={geos.glandes} material={mats.glandes} renderOrder={2} />
      <group ref={ref}>
        {grains.map((_, i) => <mesh key={i} geometry={geos.bille} material={mats.parasite} renderOrder={3} />)}
        {grains.map((_, i) => <mesh key={`b${i}`} geometry={geos.brin} material={mats.parasite} renderOrder={3} />)}
      </group>
    </>
  );
}

const Nue = ({ children }) => children;
/**
 * Femelle anophèle. `pose` : 'posee' (au repos ou en train de piquer) ou 'vol' ; `plein` (0 à 1) :
 * abdomen gorgé de sang ; `interieur` : corps transparent, organes visibles ; `infection` (0 à 1) :
 * avancée des plasmodiums dans le moustique ; `Partie` : enveloppe chaque partie pour la toucher.
 * `suivre(groupe, temps)` peut déplacer le moustique à chaque image.
 */
export function Anophele({ pose = 'posee', plein = 0, interieur = false, infection = 0, choisie = null, Partie = Nue, suivre = null, ombre = true, ...props }) {
  const { anime } = useAmbiance();
  const { donnees } = useSculpture('moustique');
  const racine = useRef();
  const ailes = useRef([]);
  const flou = useRef([]);
  const cible = useRef(plein);
  const att = ATTITUDES[pose];
  const mats = useMemo(() => {
    const sang = { value: 0 };
    const clair = { value: 0 };
    const corps = materiauPlumage({ motif: 'poils', echelle: 5, force: 0.3, bosse: 0.35, roughness: 0.72, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color('#c7b491') });
    const base = corps.onBeforeCompile;
    corps.onBeforeCompile = (s) => {
      base(s);
      s.uniforms.uSang = sang;
      s.uniforms.uClair = clair;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vAbd;\nvarying float vBas;').replace('vPosP = position;', `vPosP = position;\n${VERTEX_ABDOMEN}`);
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vAbd;\nvarying float vBas;\nuniform float uSang;\nuniform float uClair;')
        .replace('#include <roughnessmap_fragment>', 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.012, 0.01), uSang * vAbd * (0.86 - 0.4 * smoothstep(0.0, 0.016, vBas)));\ndiffuseColor.a = mix(1.0, 0.24, uClair);\n#include <roughnessmap_fragment>');
    };
    corps.customProgramCacheKey = () => 'anophele';
    const fin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 });
    return {
      sang,
      clair,
      corps,
      trompe: fin.clone(),
      palpes: fin.clone(),
      antennes: fin.clone(),
      pattes: fin.clone(),
      poils: new THREE.LineBasicMaterial({ color: '#b7a27c', transparent: true, opacity: 0.55 }),
      ailes: new THREE.MeshPhysicalMaterial({ map: textureAile(), transparent: true, side: THREE.DoubleSide, roughness: 0.32, iridescence: 0.7, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 480], depthWrite: false }),
      flou: new THREE.MeshBasicMaterial({ color: '#cfc4a6', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }),
    };
  }, []);
  useEffect(() => {
    mats.corps.transparent = interieur;
    mats.corps.depthWrite = !interieur;
    mats.clair.value = interieur ? 1 : 0;
    mats.corps.needsUpdate = true;
  }, [interieur, mats]);
  useEffect(() => {
    for (const k of ['trompe', 'palpes', 'antennes', 'pattes', 'ailes']) {
      mats[k].emissive.set(choisie === k ? '#1f6bff' : '#000000');
      mats[k].emissiveIntensity = 0.7;
    }
  }, [choisie, mats]);
  const modele = useMemo(() => {
    if (!donnees) return null;
    const p = preparer(donnees);
    const o = new Ossature();
    o.os('racine', null, [0, 0, 0]);
    o.os('thorax', 'racine', OS_MOUSTIQUE.thorax);
    o.os('tete', 'thorax', OS_MOUSTIQUE.tete);
    o.os('abdomen', 'thorax', OS_MOUSTIQUE.abdomen);
    o.finir();
    const peau = o.peau(p.geo, mats.corps);
    const g = new THREE.Group();
    g.add(o.liste[0], peau);
    return { p, groupe: g, os: o.par };
  }, [donnees, mats]);
  useFrame((etat, dt) => {
    if (!modele) return;
    const t = anime ? TEMPS.value : 0;
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.1) * 2) : 1;
    cible.current += (plein - cible.current) * k;
    const e = cible.current;
    mats.sang.value = e * 0.95;
    modele.os.abdomen.scale.set(1 + 0.06 * e, 1 + 0.75 * e, 1 + 0.65 * e);
    if (pose === 'posee') modele.os.abdomen.rotation.z = Math.sin(t * 1.7) * 0.015 * (plein ? 2 : 1);
    // Ailes : au repos couchées sur l'abdomen ; en vol, battement (image floue).
    ailes.current.forEach((a, i) => {
      if (!a) return;
      const s = COTES[i];
      const bat = pose === 'vol' && anime ? Math.sin(t * 60 + i * 0.0) * 0.75 : 0;
      a.rotation.set(s * (att.aile.roulis + bat), -s * att.aile.lacet * -1, att.aile.tangage, 'YXZ');
      if (flou.current[i]) flou.current[i].visible = pose === 'vol' && anime;
    });
    if (racine.current && suivre) suivre(racine.current, t, etat);
  });
  if (!modele) return <group {...props} />;
  const { p } = modele;
  const partie = (id, x) => (
    <Partie id={id} key={id}>
      {x}
    </Partie>
  );
  return (
    <group {...props}>
      <group ref={racine}>
        {partie('pattes', <mesh geometry={p.pattes[pose]} material={mats.pattes} castShadow={ombre} />)}
        <group position={[0, att.h * MM, 0]} rotation={[0, 0, -att.incl]}>
          {partie('corps', <primitive object={modele.groupe} />)}
          {partie('trompe', <mesh geometry={p.trompe} material={mats.trompe} castShadow={ombre} />)}
          {partie('palpes', <mesh geometry={p.palpes} material={mats.palpes} castShadow={ombre} />)}
          {partie('antennes', <mesh geometry={p.antennes} material={mats.antennes} castShadow={ombre} />)}
          <lineSegments geometry={p.poils} material={mats.poils} />
          {interieur && <Organes infection={infection} />}
          {partie(
            'ailes',
            COTES.map((s, i) => (
              <group key={s} position={v(-0.12, 0.42, 0.24 * s)}>
                <mesh ref={(m) => (ailes.current[i] = m)} geometry={p.ailes[i]} material={mats.ailes} castShadow={ombre && pose === 'posee'} renderOrder={4} />
                <mesh ref={(m) => (flou.current[i] = m)} visible={false} rotation={[0, s * 0.27, 0]} material={mats.flou}>
                  <sphereGeometry args={[2.2 * MM, 20, 12, s > 0 ? -Math.PI * 0.9 : Math.PI * 0.1, Math.PI * 0.8, Math.PI * 0.3, Math.PI * 0.4]} />
                </mesh>
              </group>
            )),
          )}
        </group>
      </group>
    </group>
  );
}

// ——— Stades aquatiques ————————————————————————————————————————————————————————————————————————

let larvePartagee = null;
function preparerLarve(donnees) {
  if (larvePartagee?.donnees === donnees) return larvePartagee;
  const noms = Object.keys(OS_LARVE);
  const geo = lierOs(donnees, (n) => noms.indexOf(n));
  // Soies latérales plumeuses, regroupées par os (elles suivent les ondulations).
  const r = alea(4);
  const soies = CHAINE_LARVE.map((x0, i) => {
    const pts = [];
    const n = i === 1 ? 16 : i < 4 ? 9 : 5;
    for (const s of COTES)
      for (let k = 0; k < n; k++) {
        const x = x0 + (k / n - 0.5) * 0.9;
        const L = (i === 1 ? 0.95 : i < 4 ? 0.7 : 0.35) * (0.7 + 0.5 * r());
        const z0 = i === 1 ? 0.48 : 0.28;
        const a = [x, -0.35, z0 * s];
        const b = [x - 0.12 + r() * 0.24, -0.22 - r() * 0.15, (z0 + L) * s];
        pts.push(...v(...a), ...v(...b));
        for (let j = 1; j < 5; j++) {
          const q = a.map((u, m) => u + (b[m] - u) * (j / 5));
          for (const w of COTES) pts.push(...v(...q), ...v(q[0] + 0.13 * w, q[1], q[2] + 0.14 * s));
        }
      }
    if (i === 6) for (let k = 0; k < 12; k++) pts.push(...v(-3.2, -0.45, 0), ...v(-3.9 - r() * 0.25, -0.35 - k * 0.055, (r() - 0.5) * 0.3));
    if (i === 0) for (const s of COTES) for (let k = 0; k < 14; k++) pts.push(...v(2.9, -0.4, 0.12 * s), ...v(3.2 + 0.1 * r(), -0.44 - r() * 0.1, (0.04 + k * 0.025) * s));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const o = OS_LARVE[`l${i}`];
    g.translate(-o[0], -o[1], -o[2]);
    return g;
  });
  larvePartagee = {
    donnees,
    geo,
    soies,
    peau: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.35, transparent: true, opacity: 0.94 }),
    soie: new THREE.LineBasicMaterial({ color: '#574a2c', transparent: true, opacity: 0.7 }),
  };
  return larvePartagee;
}

/** Larve : respire à plat sous la surface ; de temps en temps elle plonge en se tortillant. */
export function Larve({ phase = 0, vive = true, plonge = 0.35, ...props }) {
  const { anime } = useAmbiance();
  const { donnees } = useSculpture('larve');
  const ref = useRef();
  const modele = useMemo(() => {
    if (!donnees) return null;
    const p = preparerLarve(donnees);
    const o = new Ossature();
    CHAINE_LARVE.forEach((_, i) => o.os(`l${i}`, i ? `l${i - 1}` : null, OS_LARVE[`l${i}`]));
    o.finir();
    const g = new THREE.Group();
    g.add(o.liste[0], o.peau(p.geo, p.peau));
    p.soies.forEach((s, i) => o.liste[i].add(new THREE.LineSegments(s, p.soie)));
    return { groupe: g, os: o.liste };
  }, [donnees]);
  useFrame(() => {
    if (!modele || !ref.current) return;
    const t = (anime ? TEMPS.value : 0) + phase * 11;
    // Cycle de 14 s : dix secondes au repos à la surface, puis une plongée en zigzag.
    const c = (t % 14) / 14;
    const p = vive ? lisse(0.68, 0.74, c) * lisse(1, 0.9, c) : 0;
    modele.os.forEach((b, i) => {
      if (i) b.rotation.y = Math.sin(t * 11 - i * 0.5) * 0.42 * p + Math.sin(t * 0.8 + i) * 0.012;
    });
    ref.current.position.y = -p * plonge;
    ref.current.rotation.z = -0.5 * p;
  });
  return (
    <group {...props}>
      <group ref={ref}>{modele && <primitive object={modele.groupe} />}</group>
    </group>
  );
}

let nymphePartagee = null;
/** Nymphe en virgule, suspendue par ses deux trompettes ; elle donne des coups d'abdomen. */
export function Nymphe({ phase = 0, vive = true, ...props }) {
  const { anime } = useAmbiance();
  const { donnees } = useSculpture('nymphe');
  const ref = useRef();
  const modele = useMemo(() => {
    if (!donnees) return null;
    if (nymphePartagee?.donnees !== donnees)
      nymphePartagee = {
        donnees,
        geo: lierOs(donnees, (n) => Object.keys(OS_NYMPHE).indexOf(n)),
        peau: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
      };
    const o = new Ossature();
    o.os('corps', null, OS_NYMPHE.corps);
    o.os('queue', 'corps', OS_NYMPHE.queue);
    o.os('bout', 'queue', OS_NYMPHE.bout);
    o.finir();
    const g = new THREE.Group();
    g.add(o.liste[0], o.peau(nymphePartagee.geo, nymphePartagee.peau));
    return { groupe: g, os: o.par };
  }, [donnees]);
  useFrame(() => {
    if (!modele || !ref.current) return;
    const t = (anime ? TEMPS.value : 0) + phase * 9;
    const c = (t % 12) / 12;
    const p = vive ? lisse(0.8, 0.84, c) * lisse(1, 0.93, c) : 0;
    const b = Math.sin(t * 13) * p;
    modele.os.queue.rotation.z = 0.35 * b + 0.02 * Math.sin(t);
    modele.os.bout.rotation.z = 0.45 * b;
    ref.current.position.y = -0.1 * p;
    ref.current.rotation.z = 0.15 * b;
  });
  return (
    <group {...props}>
      <group ref={ref}>{modele && <primitive object={modele.groupe} />}</group>
    </group>
  );
}

/** Œufs d'anophèle, posés un par un sur l'eau : petites barques sombres à flotteurs clairs (0,5 mm). */
export function Oeufs({ nombre = 40, rayon = 0.1, graine = 3, taille = 1 }) {
  const { geo, mat, places } = useMemo(() => {
    const coque = new THREE.SphereGeometry(1, 20, 14);
    const p = coque.attributes.position;
    const col = [];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      p.setXYZ(i, x * 0.27 * MM, (Math.min(y, 0.35) * 0.075 + 0.05 * x * x) * MM, z * 0.075 * MM);
      const strie = Math.sin(x * 26) > 0.5 ? 0.05 : 0;
      col.push(0.055 + strie, 0.045 + strie, 0.04 + strie);
    }
    coque.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    coque.computeVertexNormals();
    const flotteurs = COTES.map((s) => {
      const f = new THREE.SphereGeometry(1, 14, 8);
      const q = f.attributes.position;
      const c = [];
      for (let i = 0; i < q.count; i++) {
        const k = 0.85 + 0.15 * Math.sin(q.getX(i) * 22);
        q.setXYZ(i, q.getX(i) * 0.13 * MM, q.getY(i) * 0.035 * MM + 0.004 * MM, q.getZ(i) * 0.04 * MM + 0.085 * MM * s);
        c.push(0.62 * k, 0.64 * k, 0.6 * k);
      }
      f.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      f.computeVertexNormals();
      return f;
    });
    const r = alea(graine);
    const m = new THREE.Matrix4();
    return {
      geo: mergeSimple([coque, ...flotteurs]),
      mat: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.6 }),
      places: Array.from({ length: nombre }, () => {
        const a = r() * 6.28;
        const d = Math.sqrt(r()) * rayon;
        return m.clone().compose(new THREE.Vector3(Math.cos(a) * d, 0, Math.sin(a) * d), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.28), new THREE.Vector3(taille, taille, taille));
      }),
    };
  }, [nombre, rayon, graine, taille]);
  const ref = useRef();
  useEffect(() => {
    places.forEach((m, i) => ref.current?.setMatrixAt(i, m));
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  }, [places]);
  return <instancedMesh ref={ref} args={[geo, mat, nombre]} castShadow />;
}
