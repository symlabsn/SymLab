'use client';
// Poste « surfaces d'échange » : quatre modèles géants (branchie, alvéoles, trachées, peau du ver).
// Les replis, l'épaisseur, le courant et le milieu changent la forme et le nombre de billes qui passent.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Etiquette, Exterieur, Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { useCommandes } from '../svt3d/commandes';
import { boyau } from '../svt3d/corps';
import { mergeSimple } from '../svt3d/faune';
import { bosseler } from '../svt3d/geometrie';
import { chitine, repeter, sol } from '../svt3d/textures';
import { useDouce } from '../nutrition/Effets3D';
import { Billes, Globules, fenetre, peindre, useVu } from './flux3d';

const { lerp, smoothstep, clamp } = THREE.MathUtils;
const VUES = {
  branchie: { dir: [0.34, 0.24, 0.9], cible: [-0.1, 0, 0], d: 8.5 },
  alveole: { dir: [0.16, 0.14, 0.97], cible: [0.1, 0.14, 0], d: 7.4 },
  trachee: { dir: [-0.12, 0.2, 0.97], cible: [0.05, 0.02, 0], d: 7.7 },
  peau: { dir: [0.18, 0.34, 0.92], cible: [0, 0.18, 0], d: 7.6 },
};
export const cadrageSurface = (s) => (aspect) => {
  const v = VUES[s];
  const etroit = aspect < 0.95;
  const d = v.d * (etroit ? 1.02 / aspect : Math.max(1, 1.12 / aspect));
  const n = Math.hypot(...v.dir);
  // Le panneau et ses curseurs couvrent le bas (et les commandes la droite sur téléphone).
  const cible = [v.cible[0] + d * (etroit ? 0.05 : -0.01), v.cible[1] - d * (etroit ? 0.09 : 0.1), v.cible[2]];
  return { position: cible.map((x, i) => x + (v.dir[i] / n) * d), cible };
};
export const LIMITES_SURFACE = { min: 1.4, max: 14, polaire: 2.1 };

/** Fond dégradé et flou ; il prend la couleur du milieu. */
const FONDS = { branchie: ['#1f7f8f', '#0a3547', '#cfdde6', '#8da4b3'], alveole: ['#8d3a3c', '#3a1218', '#7a3a44', '#2c1420'], trachee: ['#a8834f', '#3f2a16', '#7c7a5c', '#2a2a20'], peau: ['#6b4a35', '#1d120c', '#a07c55', '#4a3423'] };
function Fond({ surface, vu }) {
  const m = useMemo(() => {
    const [a, b, c, d] = FONDS[surface].map((x) => new THREE.Color(x));
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      toneMapped: false,
      uniforms: { uA: { value: a }, uB: { value: b }, uC: { value: c }, uD: { value: d }, uK: { value: 0 }, uT: { value: 0 } },
      vertexShader: 'varying vec3 vP; void main() { vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vP; uniform vec3 uA, uB, uC, uD; uniform float uK, uT;
        float tache(vec2 p, vec2 c, float r) { return smoothstep(r, r * 0.55, length(p - c)); }
        void main() {
          float h = clamp(vP.y * 0.9 + 0.5, 0.0, 1.0);
          vec3 c = mix(mix(uB, uA, h), mix(uD, uC, h), uK);
          vec2 p = vec2(atan(vP.x, -vP.z), vP.y);
          float s = 0.0;
          for (int i = 0; i < 26; i++) { float f = float(i); s += tache(p, vec2(sin(f * 12.7 + uT * 0.02) * 1.3, sin(f * 5.3) * 0.75), 0.05 + 0.09 * fract(f * 0.37)) * 0.045; }
          gl_FragColor = vec4(c * (1.0 + s * 1.6), 1.0);
          #include <colorspace_fragment>
        }`,
    });
  }, [surface]);
  useEffect(() => () => m.dispose(), [m]);
  useFrame(() => {
    m.uniforms.uK.value = vu.current.autre;
    m.uniforms.uT.value = TEMPS.value;
  });
  return (
    <mesh material={m} renderOrder={-9} frustumCulled={false}>
      <sphereGeometry args={[60, 40, 24]} />
    </mesh>
  );
}
function Noms({ l, etroit }) {
  const legendes = useCommandes((s) => s.legendes);
  return l.filter(([, , court]) => !etroit || court || legendes).map(([texte, p]) => (
    <Etiquette key={texte} position={p} variante="cu-tag">
      {texte}
    </Etiquette>
  ));
}
const libere = (o) => () => Object.values(o).flat().forEach((x) => x.dispose?.());

// ——— Branchie ——————————————————————————————————————————————————————————————————————————————————————
const FILAMENTS = 7;
const LONG = 1.85;
const LAMELLES = 30;
/** Hauteur d'une lamelle le long du filament (u : 0 à la base, 1 au bout). */
const hautLamelle = (u) => (0.07 + 0.075 * smoothstep(u, 0, 0.5)) * (1 - 0.65 * smoothstep(u, 0.8, 1));
const attache = (k) => [-2.62 + 1.5 * Math.cos(k * 0.16), 1.5 * Math.sin(k * 0.16)];
const CHEMINS_EAU = [0.35, 0.7, 1.05, 1.4].flatMap((x) =>
  [1, -1].map((s) => ({
    passe: [[x + 0.1, s * 0.2, -1.5], [x + 0.03, s * 0.2, -0.6], [x, s * 0.16, -0.17], [x, s * 0.12, 0.02], [x - 0.02, s * 0.05, -0.05], [x - 0.12, 0.015, -0.115], [x * 0.5, 0.015, -0.115], [0.02, 0, -0.11]],
    rate: [[x + 0.1, s * 0.22, -1.5], [x + 0.03, s * 0.2, -0.6], [x, s * 0.19, -0.1], [x, s * 0.19, 0.2], [x + 0.05, s * 0.22, 0.8], [x + 0.18, s * 0.26, 1.5]],
  })),
);
const CHEMINS_CO2 = [0.4, 0.8, 1.2].map((x, i) => ({ passe: [[x + 0.2, 0.25, 1.4], [x + 0.05, 0.2, 0.6], [x, (i % 2 ? 1 : -1) * 0.13, 0.12], [x - 0.05, 0.02, 0.115], [0.02, 0, 0.11]] }));
const VAISSEAU_FILAMENT = [[[0, 0, 0.115], [LONG * 0.5, 0, 0.11], [LONG * 0.92, 0, 0.07], [LONG * 0.95, 0, 0], [LONG * 0.92, 0, -0.07], [LONG * 0.5, 0, -0.11], [0, 0, -0.115]]];
function geosBranchie() {
  const s = new THREE.Shape();
  s.moveTo(-0.17, 0);
  s.bezierCurveTo(-0.18, 0.62, -0.1, 1, 0, 1);
  s.bezierCurveTo(0.1, 1, 0.18, 0.62, 0.17, 0);
  const lamelle = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -0.5).rotateY(Math.PI / 2);
  const [veine, vif] = [new THREE.Color('#8a2340'), new THREE.Color('#f0402f')];
  peindre(lamelle, (x, y, z) => new THREE.Color().lerpColors(vif, veine, smoothstep(z, -0.17, 0.17)));
  const axe = boyau([[0, 0, 0], [LONG * 0.5, 0, 0], [LONG, 0, 0]], (u) => 0.044 * (1 - 0.6 * u) * Math.min(1, (1 - u) * 14 + 0.2), 40, 12).scale(1, 1, 3.1);
  const vaisseau = (z) => boyau([[0, 0, z], [LONG * 0.5, 0, z], [LONG * 0.96, 0, z * 0.5]], (u) => 0.036 * (1 - 0.5 * u), 40, 10);
  const A = (t) => [-2.62 + 1.42 * Math.cos(t), 1.42 * Math.sin(t), 0];
  const arc = boyau(Array.from({ length: 15 }, (_, i) => A(-0.86 + (i / 14) * 1.72)), (u) => 0.15 + 0.03 * Math.sin(u * Math.PI), 70, 18);
  bosseler(arc, 0.012, 6, 2);
  const dents = mergeSimple(
    Array.from({ length: 13 }, (_, i) => {
      const t = -0.72 + i * 0.12;
      const [x, y] = A(t);
      return boyau([[x, y, 0], [x - 0.2 * Math.cos(t), y - 0.2 * Math.sin(t), 0.02], [x - 0.34 * Math.cos(t + 0.12), y - 0.34 * Math.sin(t + 0.12), 0.05]], (u) => 0.05 * (1 - u * 0.85), 10, 8);
    }),
  );
  return { lamelle, axe, dents, arc, afferent: vaisseau(0.115), efferent: vaisseau(-0.115) };
}
const _o = new THREE.Object3D();
function Filament({ k, rang, vu, g, m }) {
  const grp = useRef();
  const lam = useRef();
  const n = useRef(-1);
  const [x, y] = attache(k);
  const tremble = k * 1.7 + rang;
  useFrame(() => {
    const v = vu.current;
    const colle = 1 - (1 - v.autre) * smoothstep(v.replis, 0.05, 1);
    // Écartés : en éventail. Collés : les bouts se rejoignent ; hors de l'eau, ils retombent.
    const ouvert = k * 0.16;
    const ferme = Math.asin(clamp((0.075 * k - y) / LONG, -0.9, 0.9)) - v.autre * 0.3;
    grp.current.rotation.set(0, (rang ? 0.24 : -0.16) * (1 - colle * 0.7), lerp(ouvert, ferme, colle) + Math.sin(TEMPS.value * 1.6 + tremble) * 0.012 * v.courant * (1 - v.autre));
    if (n.current === v.n) return;
    n.current = v.n;
    let i = 0;
    for (let j = 0; j < LAMELLES; j++)
      for (const s of [1, -1]) {
        const u = (j + 0.5) / LAMELLES;
        _o.position.set(0.08 + u * (LONG - 0.12), s * 0.018, 0);
        _o.rotation.set(s < 0 ? Math.PI : 0, 0, s * -colle * 0.95);
        _o.scale.set(0.014 + v.epaisseur * 0.04, hautLamelle(u) * 1.25, 1);
        _o.updateMatrix();
        lam.current.setMatrixAt(i++, _o.matrix);
      }
    lam.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group ref={grp} position={[x, y, rang ? -0.16 : 0.1]}>
      <mesh geometry={g.axe} material={m.axe} castShadow receiveShadow />
      <mesh geometry={g.afferent} material={m.veine} castShadow />
      <mesh geometry={g.efferent} material={m.artere} castShadow />
      <instancedMesh ref={lam} args={[g.lamelle, m.lamelle, LAMELLES * 2]} castShadow receiveShadow frustumCulled={false} />
      {!rang && (
        <>
          <Globules courbes={VAISSEAU_FILAMENT} nombre={16} vu={vu} rayon={0.034} />
          <Billes chemins={CHEMINS_EAU} nombre={18} vu={vu} rayon={0.034} vitesse={0.75} />
          <Billes chemins={CHEMINS_CO2} nombre={5} vu={vu} rayon={0.028} vitesse={0.6} retour />
        </>
      )}
    </group>
  );
}
function Branchie({ vu, etroit }) {
  const g = useMemo(geosBranchie, []);
  const m = useMemo(
    () => ({
      lamelle: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.25, side: THREE.DoubleSide, emissive: '#5a0d10', emissiveIntensity: 0.28 }),
      axe: new THREE.MeshPhysicalMaterial({ color: '#e2776a', roughness: 0.4, clearcoat: 0.6 }),
      veine: new THREE.MeshPhysicalMaterial({ color: '#7a2b52', roughness: 0.35, transparent: true, opacity: 0.6, clearcoat: 0.7 }),
      artere: new THREE.MeshPhysicalMaterial({ color: '#ee3a2a', roughness: 0.35, transparent: true, opacity: 0.6, clearcoat: 0.7 }),
      os: new THREE.MeshPhysicalMaterial({ color: '#efe3cb', roughness: 0.5, clearcoat: 0.35 }),
    }),
    [],
  );
  useEffect(() => libere({ ...g, ...m }), [g, m]);
  // Hors de l'eau, tout devient terne et poisseux.
  useFrame(() => {
    const a = vu.current.autre;
    m.lamelle.color.setRGB(1 - a * 0.35, 1 - a * 0.45, 1 - a * 0.45);
    m.lamelle.clearcoat = 0.8 - a * 0.6;
  });
  return (
    <group rotation={[0, -0.12, 0]}>
      <mesh geometry={g.arc} material={m.os} castShadow receiveShadow />
      <mesh geometry={g.dents} material={m.os} castShadow />
      {Array.from({ length: FILAMENTS }, (_, i) => i - 3).flatMap((k) => [0, 1].map((r) => <Filament key={`${k}${r}`} k={k} rang={r} vu={vu} g={g} m={m} />))}
      <Eau vu={vu} />
      <Noms etroit={etroit} l={[['Arc branchial', [-1.35, -1.36, 0.1]], ['Filament rouge', [1.35, 0.3, 0.2], true], ['Lamelles pleines de sang', [1.0, -1.22, 0.2]], ['L’eau entre par la bouche', [1.5, 1.05, -0.4]]]} />
    </group>
  );
}
/** Poussières emportées par le courant d'eau. */
function Eau({ vu }) {
  return (
    <Particules
      nombre={130}
      taille={0.035}
      couleur="#dff8ff"
      opacite={0.55}
      init={(i, p, r, debut) => Object.assign(p, { x: -2 + r() * 4, y: -1.7 + r() * 3.4, z: debut ? -2 + r() * 4 : -2, v: 0.5 + r() * 0.6 })}
      maj={(p, dt) => {
        p.z += p.v * dt * (0.06 + vu.current.courant) * (1 - vu.current.autre);
        if (vu.current.autre > 0.5) p.y = -50;
        else if (p.y < -10) return false;
        return p.z < 2;
      }}
    />
  );
}

// ——— Alvéoles ——————————————————————————————————————————————————————————————————————————————————————
/** [centre, rayon, ouverture vers l'œil (angle, 0 : fermée)] ; l'ordre est celui de la fermeture. */
const ALVEOLES = [
  [[0.42, -0.05, 0.36], 0.5, 1.02],
  [[1.12, -0.52, 0.2], 0.47, 0.95],
  [[-0.18, 0.02, 0.0], 0.44, 0],
  [[1.2, 0.3, 0.12], 0.46, 0.9],
  [[0.72, 0.62, -0.08], 0.45, 0],
  [[0.28, -0.75, 0.05], 0.45, 0],
  [[0.75, -0.12, -0.42], 0.5, 0],
  [[1.62, -0.12, -0.2], 0.42, 0],
  [[0.12, 0.42, -0.34], 0.42, 0],
];
const REGARD = new THREE.Vector3(0.12, 0.16, 1).normalize();
const versRegard = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), REGARD);
const BRONCHIOLE = [[-1.75, 1.42, -0.1], [-1.15, 1.02, -0.08], [-0.55, 0.62, -0.05], [0.0, 0.3, -0.05], [0.35, 0.12, 0.02]];
/** Réseau de capillaires : arcs sinueux d'une sphère de rayon r. */
function capillaires(r, ouverture, graine) {
  const h = alea(graine);
  const arcs = [];
  for (let i = 0; i < 15; i++) {
    const axe = new THREE.Vector3(h() - 0.5, h() - 0.5, h() - 0.5).normalize();
    const u = new THREE.Vector3(0.3, 1, 0.2).cross(axe).normalize();
    const w = axe.clone().cross(u);
    const pts = [];
    const [a0, ampl] = [h() * 6.28, 0.09 + h() * 0.1];
    for (let j = 0; j <= 34; j++) {
      const a = a0 + (j / 34) * Math.PI * 1.75;
      const p = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w, Math.sin(a)).addScaledVector(axe, ampl * Math.sin(a * 5 + i)).normalize();
      // L'arc s'arrête au bord de l'ouverture.
      if (ouverture && p.angleTo(REGARD) < ouverture + 0.1) {
        if (pts.length > 7) break;
        pts.length = 0;
        continue;
      }
      pts.push(p.multiplyScalar(r + 0.018).toArray());
    }
    if (pts.length > 7) arcs.push(pts);
  }
  return arcs;
}
function Alveole({ i, vu, m, epais }) {
  const [c, r, ouverture] = ALVEOLES[i];
  const grp = useRef();
  const liquide = useRef();
  const arcs = useMemo(() => capillaires(r, ouverture, 40 + i), [r, ouverture, i]);
  const g = useMemo(
    () => ({
      vaisseaux: mergeSimple(arcs.map((a) => boyau(a, 0.024, a.length * 2, 7))),
      paroi: new THREE.SphereGeometry(r, 52, 36, 0, Math.PI * 2, ouverture, Math.PI - ouverture).applyQuaternion(versRegard),
    }),
    [arcs, r, ouverture],
  );
  const bord = useMemo(() => {
    if (!ouverture) return null;
    const e = epais;
    const L = [];
    for (let k = 0; k <= 8; k++) {
      const a = (k / 8) * Math.PI;
      const q = r - e / 2 + Math.cos(a) * (e / 2);
      const t = ouverture - Math.sin(a) * (e / 2 / r);
      L.push(new THREE.Vector2(q * Math.sin(t), q * Math.cos(t)));
    }
    return new THREE.LatheGeometry(L, 60).applyQuaternion(versRegard);
  }, [ouverture, r, epais]);
  useEffect(() => libere(g), [g]);
  useEffect(() => () => bord?.dispose(), [bord]);
  useFrame(() => {
    const v = vu.current;
    // La première alvéole reste ouverte ; les autres se referment une à une.
    const o = clamp(v.replis * 9.9 - i, 0, 1);
    const s = lerp(0.52, 1, o * o * (3 - 2 * o));
    grp.current.scale.set(s, s * lerp(0.8, 1, o), s);
    if (liquide.current) {
      liquide.current.visible = v.autre > 0.02;
      liquide.current.material.opacity = 0.62 * v.autre;
    }
  });
  return (
    <group ref={grp} position={c}>
      <mesh geometry={g.paroi} material={m.dehors} castShadow receiveShadow />
      {ouverture > 0 && <mesh geometry={g.paroi} material={m.dedans} scale={1 - epais / r} receiveShadow />}
      {bord && <mesh geometry={bord} material={m.coupe} castShadow />}
      <mesh geometry={g.vaisseaux} material={m.vaisseau} castShadow />
      <Globules courbes={arcs} nombre={arcs.length * 3} vu={vu} rayon={0.03} vitesse={0.22} />
      {ouverture > 0 && (
        <mesh ref={liquide} material={m.eau} visible={false} renderOrder={3}>
          <sphereGeometry args={[r * 0.9, 32, 24]} />
        </mesh>
      )}
    </group>
  );
}
function cheminsAir() {
  const l = [];
  const h = alea(8);
  for (const i of [0, 1, 3, 0, 5, 4]) {
    const [c, r] = ALVEOLES[i];
    for (let k = 0; k < 3; k++) {
      const a = 0.7 + h() * 4.6;
      const d = new THREE.Vector3(Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0.25 * h()).normalize();
      const P = (t) => [c[0] + d.x * r * t, c[1] + d.y * r * t, c[2] + d.z * r * t];
      const glisse = (da) => [c[0] + Math.cos(a + da) * r * 1.05, c[1] + Math.sin(a + da) * r * 1.05, c[2] + 0.08];
      l.push({ passe: [...BRONCHIOLE, [c[0], c[1], c[2] + 0.05], P(0.75), P(1.04), glisse(0.25), glisse(0.6)], rate: [...BRONCHIOLE, [c[0], c[1], c[2] + 0.12], P(0.6), [c[0] - 0.08, c[1] + 0.08, c[2]], ...BRONCHIOLE.slice().reverse()] });
    }
  }
  return l;
}
function Alveoles({ vu, etroit, g: reglages }) {
  const { anime } = useAmbiance();
  const epais = 0.028 + useDouce((reglages.epaisseur - 1) / 9) * 0.15;
  const chemins = useMemo(cheminsAir, []);
  const amas = useRef();
  const m = useMemo(
    () => ({
      dehors: new THREE.MeshPhysicalMaterial({ color: '#eda79a', roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35, emissive: '#5c1512', emissiveIntensity: 0.22 }),
      dedans: new THREE.MeshPhysicalMaterial({ color: '#f8c6b8', roughness: 0.26, clearcoat: 0.9, clearcoatRoughness: 0.2, side: THREE.BackSide, emissive: '#6b1d18', emissiveIntensity: 0.25 }),
      coupe: new THREE.MeshPhysicalMaterial({ color: '#ffd9cd', roughness: 0.4, clearcoat: 0.6, side: THREE.DoubleSide }),
      vaisseau: new THREE.MeshPhysicalMaterial({ color: '#cf3340', roughness: 0.3, transparent: true, opacity: 0.5, clearcoat: 0.8, depthWrite: false }),
      eau: new THREE.MeshPhysicalMaterial({ color: '#4aa5dd', roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false }),
      tube: new THREE.MeshPhysicalMaterial({ color: '#e08f84', roughness: 0.42, clearcoat: 0.5, side: THREE.DoubleSide }),
      muscle: new THREE.MeshPhysicalMaterial({ color: '#b04c46', roughness: 0.5, clearcoat: 0.3 }),
    }),
    [],
  );
  const g = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(BRONCHIOLE.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
    const tube = fenetre(boyau(c, (u) => 0.24 - 0.06 * u, 80, 36), [0.1, 0.25, 1], 0.62);
    const anneaux = mergeSimple(
      Array.from({ length: 9 }, (_, i) => {
        const u = 0.06 + i * 0.085;
        const a = new THREE.TorusGeometry(0.252 - 0.06 * u, 0.022, 8, 30, Math.PI * 1.3);
        a.rotateZ(Math.PI * 0.85);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), c.getTangentAt(u));
        const p = c.getPointAt(u);
        return a.rotateZ(1.1).applyQuaternion(q).translate(p.x, p.y, p.z);
      }),
    );
    return { tube, anneaux };
  }, []);
  useEffect(() => libere({ ...g, ...m }), [g, m]);
  useFrame(() => {
    const v = vu.current;
    const t = anime ? TEMPS.value : 0;
    amas.current.scale.setScalar(1 + 0.05 * v.courant * Math.sin(t * 1.7) * (1 - v.autre * 0.8));
    // Mal oxygéné, le tissu bleuit.
    m.dehors.color.setRGB(0.93 - (1 - v.passage) * 0.13, 0.65 - (1 - v.passage) * 0.12, 0.6 + (1 - v.passage) * 0.03);
  });
  return (
    <group position={[-0.2, 0.1, 0]} scale={1.12}>
      <mesh geometry={g.tube} material={m.tube} castShadow receiveShadow />
      <group ref={amas}>
        {ALVEOLES.map((_, i) => (
          <Alveole key={i} i={i} vu={vu} m={m} epais={epais} />
        ))}
      </group>
      <Billes chemins={chemins} nombre={64} vu={vu} rayon={0.034} vitesse={0.62} devant />
      <Billes chemins={chemins} nombre={26} vu={vu} rayon={0.027} vitesse={0.5} retour devant />
      <Noms etroit={etroit} l={[['Bronchiole', [-1.25, 0.6, 0.1]], ['Alvéole ouverte', [0.42, -0.02, 0.9], true], ['Capillaires', [0.05, -1.12, 0.4]], ['Paroi très fine', [1.45, -1.05, 0.3]]]} />
    </group>
  );
}

// ——— Trachées du criquet ————————————————————————————————————————————————————————————————————————————
const TRONC = [[-1.62, 0.3, 0], [-1.2, 0.3, 0], [-0.75, 0.24, 0], [-0.35, 0.15, 0]];
const BRANCHES = [
  [[-0.38, 0.16, 0], [-0.1, 0.45, 0.02], [0.12, 0.85, 0.04]],
  [[-0.38, 0.15, 0], [0.0, 0.08, 0.05], [0.22, 0.0, 0.08]],
  [[-0.38, 0.14, 0], [-0.12, -0.25, 0.02], [0.08, -0.75, 0.05]],
];
const FIBRES = [[0.78, 0.05, 0.3], [1.36, -0.12, 0.3], [1.9, 0.04, 0.29], [1.08, -0.62, 0.3], [1.66, -0.66, 0.3]];
function tracheolesDe() {
  const l = [];
  const h = alea(21);
  for (let i = 0; i < 12; i++) {
    const b = BRANCHES[[1, 0, 2][i % 3]].at(-1);
    const [fx, fz, fr] = FIBRES[[0, 1, 0, 2][Math.floor(i / 3)]];
    const y = b[1] + ((i % 4) - 1.5) * 0.24 + (h() - 0.5) * 0.1;
    const devant = fz + fr + 0.03;
    l.push([b, [lerp(b[0], fx, 0.35), lerp(b[1], y, 0.4) + 0.04, lerp(b[2], devant, 0.7) + 0.05], [fx - fr * 0.55, y, fz + fr * 0.86 + 0.04], [fx, y + 0.05 * (h() - 0.5), devant], [fx + fr * 0.5, y - 0.07, fz + fr * 0.88 + 0.02], [fx + fr * 0.62, y - 0.11, fz + fr * 0.7]]);
  }
  return l;
}
/** Fibre musculaire striée. */
function texStries() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#c4574b';
  x.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 256; y += 16) {
    const g = x.createLinearGradient(0, y, 0, y + 16);
    g.addColorStop(0, 'rgba(110,26,26,0.75)');
    g.addColorStop(0.4, 'rgba(110,26,26,0.1)');
    g.addColorStop(0.72, 'rgba(255,190,170,0.42)');
    g.addColorStop(1, 'rgba(110,26,26,0.75)');
    x.fillStyle = g;
    x.fillRect(0, y, 128, 16);
  }
  for (let i = 0; i < 22; i++) {
    x.fillStyle = `rgba(90,20,20,${0.06 + (i % 3) * 0.05})`;
    x.fillRect((i * 37) % 128, 0, 2, 256);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 5);
  t.anisotropy = 8;
  return t;
}
function spirale(pts, r0, r1, pas) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  const tours = c.getLength() / pas;
  const f = c.computeFrenetFrames(200, false);
  const l = [];
  const n = Math.round(tours * 14);
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = u * tours * Math.PI * 2;
    const k = Math.min(200, Math.round(u * 200));
    const r = lerp(r0, r1, u);
    l.push(c.getPointAt(u).addScaledVector(f.normals[k], Math.cos(a) * r).addScaledVector(f.binormals[k], Math.sin(a) * r));
  }
  const q = new THREE.CatmullRomCurve3(l);
  return new THREE.TubeGeometry(q, n, pas * 0.17, 6, false);
}
function Trachees({ vu, etroit, g: reglages }) {
  const fines = useMemo(tracheolesDe, []);
  const epais = useDouce((reglages.epaisseur - 1) / 9);
  const ouvertes = Math.max(1, Math.round((reglages.replis / 100) * fines.length));
  const g = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1, -1.75);
    s.lineTo(1, -1.75);
    s.lineTo(1, 1.95);
    s.lineTo(-1, 1.95);
    const trou = new THREE.Path();
    trou.absellipse(0, 0.3, 0.27, 0.27, 0, Math.PI * 2);
    s.holes.push(trou);
    const plaque = (x0, e) => new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: false, curveSegments: 32 }).rotateY(-Math.PI / 2).translate(x0, 0, 0);
    const poils = alea(4);
    return {
      cuticule: plaque(-1.62, 0.16),
      dessous: plaque(-1.5, 0.11),
      soies: mergeSimple(
        Array.from({ length: 26 }, (_, i) => {
          const a = (i / 26) * 6.283;
          const [y, z] = [0.3 + Math.sin(a) * 0.3, Math.cos(a) * 0.3];
          const t = 0.6 + poils() * 0.4;
          return boyau([[-1.76, y, z], [-1.95, 0.3 + Math.sin(a) * 0.26 * t, Math.cos(a) * 0.26 * t], [-2.08, 0.3 + Math.sin(a) * 0.14 * t, Math.cos(a) * 0.14 * t]], (u) => 0.012 * (1 - u * 0.8), 8, 5);
        }),
      ),
      gros: mergeSimple([fenetre(boyau(TRONC, (u) => 0.225 - 0.045 * u, 60, 32), [0, 0.3, 1], 0.5), ...BRANCHES.map((b) => fenetre(boyau(b, (u) => 0.125 - 0.04 * u, 40, 24), [0, 0.3, 1], 0.55))]),
      fil: mergeSimple([spirale(TRONC, 0.222, 0.178, 0.062), ...BRANCHES.map((b) => spirale(b, 0.122, 0.084, 0.045))]),
      eau: mergeSimple([boyau(TRONC, (u) => 0.205 - 0.045 * u, 40, 20), ...BRANCHES.map((b) => boyau(b.slice(0, 2), 0.105, 20, 14))]),
      bulle: null,
    };
  }, []);
  const gf = useMemo(() => {
    const t = (l, r) => (l.length ? mergeSimple(l.map((p) => boyau(p, (u) => r * (1 - 0.45 * u), 46, 10))) : null);
    return { on: t(fines.slice(0, ouvertes), 0.032), off: t(fines.slice(ouvertes), 0.012), gaine: t(fines.slice(0, ouvertes), 0.04 + epais * 0.085) };
  }, [fines, ouvertes, epais]);
  useEffect(() => () => Object.values(gf).forEach((x) => x?.dispose()), [gf]);
  const m = useMemo(() => {
    const c = repeter(chitine(), 1.2, 1.8);
    return {
      cuticule: new THREE.MeshPhysicalMaterial({ ...c, color: '#b98a4a', roughness: 0.4, clearcoat: 0.6 }),
      dessous: new THREE.MeshPhysicalMaterial({ color: '#ecd3a2', roughness: 0.55 }),
      soie: new THREE.MeshStandardMaterial({ color: '#5a3a1a', roughness: 0.5 }),
      tube: new THREE.MeshPhysicalMaterial({ color: '#dfe8f2', roughness: 0.22, metalness: 0.35, clearcoat: 0.8, side: THREE.DoubleSide }),
      fil: new THREE.MeshPhysicalMaterial({ color: '#a7b4c4', roughness: 0.25, metalness: 0.55, clearcoat: 0.6 }),
      fine: new THREE.MeshPhysicalMaterial({ color: '#f2f7fd', roughness: 0.2, metalness: 0.2, clearcoat: 1, emissive: '#8fb8ea', emissiveIntensity: 0.25 }),
      fermee: new THREE.MeshStandardMaterial({ color: '#6d5a52', roughness: 0.8 }),
      gaine: new THREE.MeshPhysicalMaterial({ color: '#f1dcb0', roughness: 0.3, transparent: true, opacity: 0.34, clearcoat: 0.5, depthWrite: false }),
      eau: new THREE.MeshPhysicalMaterial({ color: '#3d9ad8', roughness: 0.03, transparent: true, opacity: 0, clearcoat: 1, depthWrite: false }),
      fibre: new THREE.MeshPhysicalMaterial({ map: texStries(), roughness: 0.45, clearcoat: 0.55, clearcoatRoughness: 0.4 }),
      noyau: new THREE.MeshStandardMaterial({ color: '#5c2447', roughness: 0.6 }),
    };
  }, []);
  useEffect(() => libere({ g: Object.values(g).filter(Boolean), m: Object.values(m) }), [g, m]);
  const chemins = useMemo(
    () =>
      fines.slice(0, ouvertes).map((f, i) => ({
        passe: [[-2.7, 0.35 + ((i % 5) - 2) * 0.22, 0.2], [-2.1, 0.32, 0.06], ...TRONC, ...BRANCHES[[1, 0, 2][i % 3]].slice(1), ...f.slice(1), [f[4][0] + 0.02, f[4][1] - 0.12, f[4][2] - 0.16]],
        rate: [[-2.7, 0.35 + ((i % 5) - 2) * 0.22, 0.2], [-2.1, 0.32, 0.06], [-1.62, 0.33, 0.02], [-1.25, 0.34, 0.03], [-1.12, 0.26, 0.05], [-1.6, 0.24, 0.05], [-2.2, 0.12, 0.1], [-2.7, -0.1, 0.25]],
      })),
    [fines, ouvertes],
  );
  const fibres = useRef([]);
  const eau = useRef();
  useFrame(() => {
    const v = vu.current;
    m.eau.opacity = 0.72 * v.autre;
    eau.current.visible = v.autre > 0.02;
    const t = TEMPS.value;
    fibres.current.forEach((f, i) => {
      if (!f) return;
      // Bien servie en dioxygène, la fibre se contracte ; privée, elle reste immobile.
      const k = Math.max(0, Math.sin(t * 2.4 - i * 0.7)) * 0.05 * v.passage;
      f.scale.set(1 + k, 1 - k * 0.8, 1 + k);
    });
    m.fibre.color.setScalar(0.62 + 0.38 * Math.min(1, v.passage * 1.3));
  });
  return (
    <group position={[0.05, 0, 0]}>
      <mesh geometry={g.cuticule} material={m.cuticule} castShadow receiveShadow />
      <mesh geometry={g.dessous} material={m.dessous} castShadow receiveShadow />
      <mesh geometry={g.soies} material={m.soie} castShadow />
      <mesh geometry={g.gros} material={m.tube} castShadow receiveShadow />
      <mesh geometry={g.fil} material={m.fil} castShadow />
      <mesh ref={eau} geometry={g.eau} material={m.eau} renderOrder={4} />
      {gf.on && <mesh geometry={gf.on} material={m.fine} castShadow />}
      {gf.gaine && <mesh geometry={gf.gaine} material={m.gaine} renderOrder={5} />}
      {gf.off && <mesh geometry={gf.off} material={m.fermee} />}
      {FIBRES.map(([x, z, r], i) => (
        <group key={i} position={[x, 0.05, z]} ref={(o) => (fibres.current[i] = o)}>
          <mesh material={m.fibre} castShadow receiveShadow rotation={[0, i, 0]}>
            <cylinderGeometry args={[r, r, 3.9, 44, 1]} />
          </mesh>
          {[-1.2, 0.35, 1.35].map((y, j) => (
            <mesh key={y} material={m.noyau} position={[Math.sin(0.6 - j * 0.5) * r * 0.97, y + i * 0.12, Math.cos(0.6 - j * 0.5) * r * 0.97]} scale={[0.4, 1, 0.35]} rotation={[0, 0.6 - j * 0.5, 0]}>
              <sphereGeometry args={[0.11, 18, 12]} />
            </mesh>
          ))}
        </group>
      ))}
      <Billes chemins={chemins} nombre={78} vu={vu} rayon={0.03} vitesse={0.75} devant />
      <Billes chemins={chemins} nombre={24} vu={vu} rayon={0.024} vitesse={0.6} retour devant />
      <Noms etroit={etroit} l={[['Stigmate', [-1.95, 0.82, 0.2], true], ['Cuticule', [-1.55, -0.95, 1.05]], ['Trachée et sa spirale', [-0.75, -0.18, 0.3]], ['Muscle', [1.36, 1.35, 0.35], true], ['Tubes les plus fins', [0.45, 1.42, 0.4]]]} />
    </group>
  );
}

// ——— Peau du ver ————————————————————————————————————————————————————————————————————————————————————
const LX = 3.7;
const LZ = 1.5;
const COLS = 24;
const RANGS = 10;
const ONDE = (x, z = 0) => 0.055 * Math.sin(x * 3.3 + 0.4) + 0.02 * Math.sin(z * 5 + x);
/** Bas de l'épiderme selon l'épaisseur (0 à 1). */
const basEpiderme = (e) => 0.02 - e * 0.5;
const HAUT = 0.4;
function Peau({ vu, etroit }) {
  const refs = { cellules: useRef(), noyaux: useRef(), boue: useRef(), film: useRef(), dessous: useRef() };
  const g = useMemo(() => {
    const film = new THREE.BoxGeometry(LX, 0.075, LZ, 70, 1, 20);
    const p = film.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + ONDE(p.getX(i), p.getZ(i)));
    film.computeVertexNormals();
    const h = alea(9);
    const grains = [];
    for (let i = 0; i < 150; i++) {
      const t = 0.09 + h() * h() * 0.26;
      const [x, z] = [(h() - 0.5) * 4.3, -LZ / 2 + h() * LZ * 0.95 - 0.1];
      const y = 1.06 + t * 0.8 + h() * 1.1;
      grains.push(bosseler(new THREE.IcosahedronGeometry(t, 3), t * 0.4, 5, i).rotateX(h() * 6).rotateZ(h() * 6).translate(x, y, z));
    }
    const vais = [0.52, 0.05, -0.4].map((z, k) => Array.from({ length: 40 }, (_, i) => { const x = -LX / 2 + (i / 39) * LX; return [x, -0.24 + 0.14 * Math.sin(x * 5.2 + k * 1.4) , z + 0.05 * Math.cos(x * 5.2)]; }));
    const fond = [0.52, 0.05, -0.4].map((z) => boyau([[-LX / 2, -0.52, z], [0, -0.5, z], [LX / 2, -0.52, z]], 0.075, 40, 14));
    const muscles = mergeSimple(Array.from({ length: 17 }, (_, i) => new THREE.CapsuleGeometry(0.1, LZ - 0.2, 6, 14).rotateX(Math.PI / 2).translate(-LX / 2 + 0.12 + i * ((LX - 0.24) / 16), -0.74 + ONDE(i) * 0.3, 0)));
    const longs = mergeSimple(Array.from({ length: 7 }, (_, i) => boyau([[-LX / 2, -0.96, -LZ / 2 + 0.1 + i * 0.216], [0, -0.94, -LZ / 2 + 0.1 + i * 0.216], [LX / 2, -0.96, -LZ / 2 + 0.1 + i * 0.216]], 0.105, 30, 12)));
    return { film, terre: mergeSimple(grains), courbes: vais, vaisseaux: mergeSimple([...vais.map((v) => boyau(v, 0.05, 150, 10)), ...fond]), muscles, longs, cellule: new THREE.CapsuleGeometry(0.5, 0.9, 6, 16).scale(1, 1 / 1.9, 1), motte: bosseler(new THREE.IcosahedronGeometry(0.16, 2), 0.05, 7, 3) };
  }, []);
  const m = useMemo(() => {
    const t = repeter(sol('terreau'), 1, 1);
    return {
      film: new THREE.MeshPhysicalMaterial({ color: '#cfeaf5', roughness: 0.02, transparent: true, opacity: 0.42, clearcoat: 1, envMapIntensity: 1.8, depthWrite: false }),
      cellule: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
      noyau: new THREE.MeshStandardMaterial({ color: '#6b2b56', roughness: 0.55 }),
      vaisseau: new THREE.MeshPhysicalMaterial({ color: '#d8323a', roughness: 0.3, transparent: true, opacity: 0.5, clearcoat: 0.8, depthWrite: false }),
      terre: new THREE.MeshStandardMaterial({ ...t, color: '#cdb190', roughness: 0.95 }),
      muscle: new THREE.MeshPhysicalMaterial({ color: '#a9514a', roughness: 0.5, clearcoat: 0.35 }),
      long: new THREE.MeshPhysicalMaterial({ color: '#8c4340', roughness: 0.5, clearcoat: 0.35 }),
    };
  }, []);
  useEffect(() => libere({ g: Object.values(g).filter((x) => x.dispose), m: Object.values(m) }), [g, m]);
  const n = useRef(-1);
  useFrame(() => {
    const v = vu.current;
    if (n.current === v.n) return;
    n.current = v.n;
    const bas = basEpiderme(v.epaisseur);
    const [pasX, pasZ] = [LX / COLS, LZ / RANGS];
    const c = new THREE.Color();
    let i = 0;
    for (let z = 0; z < RANGS; z++)
      for (let x = 0; x < COLS; x++) {
        const X = -LX / 2 + (x + 0.5) * pasX;
        const Z = LZ / 2 - (z + 0.5) * pasZ;
        const y1 = HAUT + ONDE(X, Z) - v.autre * (0.05 + 0.06 * fbm2(x * 0.7, z * 0.7, { octaves: 2 }));
        const glande = (x * 7 + z * 3) % 6 === 0;
        _o.rotation.set(0, 0, 0);
        _o.position.set(X, (y1 + bas) / 2, Z);
        // Sèche, chaque cellule se rétracte : des fentes s'ouvrent.
        _o.scale.set(pasX * (1.02 - v.autre * 0.22), y1 - bas, pasZ * (1.02 - v.autre * 0.22));
        _o.updateMatrix();
        refs.cellules.current.setMatrixAt(i, _o.matrix);
        c.set(glande ? '#f6e3b4' : (x + z) % 2 ? '#eda79c' : '#e59a92').lerp(new THREE.Color('#9b7458'), v.autre * 0.75);
        refs.cellules.current.setColorAt(i, c);
        _o.position.set(X, lerp(bas, y1, glande ? 0.2 : 0.36), Z + pasZ * 0.42);
        _o.scale.set(0.045, 0.07, 0.035);
        _o.updateMatrix();
        refs.noyaux.current.setMatrixAt(i, _o.matrix);
        i++;
      }
    for (const r of [refs.cellules, refs.noyaux]) r.current.instanceMatrix.needsUpdate = true;
    refs.cellules.current.instanceColor.needsUpdate = true;
    refs.dessous.current.position.y = bas - 0.02;
    m.film.opacity = 0.42 * (1 - v.autre);
    refs.film.current.visible = v.autre < 0.98;
    // Terre collée : elle cache la part de peau qui ne touche plus l'air.
    const h = alea(31);
    for (let k = 0; k < 150; k++) {
      const x = -LX / 2 + h() * LX;
      const z = -LZ / 2 + h() * LZ;
      const rangX = (x + LX / 2) / LX;
      const s = smoothstep(rangX + (h() - 0.5) * 0.06, v.replis - 0.02, v.replis + 0.04);
      _o.position.set(x, HAUT + 0.1 + ONDE(x, z) + h() * 0.06, z);
      _o.rotation.set(h() * 6, h() * 6, 0);
      _o.scale.setScalar(s * (0.75 + h() * 0.6));
      _o.updateMatrix();
      refs.boue.current.setMatrixAt(k, _o.matrix);
    }
    refs.boue.current.instanceMatrix.needsUpdate = true;
  });
  const chemins = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => {
        const x = -1.7 + i * 0.215;
        const z = 0.79;
        return { passe: [[x + 0.12, 1.75, z + 0.1], [x - 0.04, 1.15, z], [x, 0.7, z - 0.02], [x, 0.42, z - 0.01], [x, 0.12, z], [x + 0.04, -0.16, z - 0.12], [x + 0.35, -0.24, z - 0.16], [x + 0.7, -0.24, z - 0.16]], rate: [[x + 0.12, 1.75, z + 0.1], [x - 0.04, 1.15, z], [x, 0.72, z], [x + 0.03, 0.56, z + 0.02], [x + 0.14, 0.72, z + 0.04], [x + 0.2, 1.2, z + 0.08], [x + 0.1, 1.75, z + 0.14]] };
      }),
    [],
  );
  return (
    <group position={[0, -0.12, 0]}>
      <mesh geometry={g.terre} material={m.terre} castShadow receiveShadow />
      <instancedMesh ref={refs.boue} args={[g.motte, m.terre, 150]} castShadow receiveShadow frustumCulled={false} />
      <mesh ref={refs.film} geometry={g.film} material={m.film} position={[0, HAUT + 0.03, 0]} renderOrder={4} />
      <instancedMesh ref={refs.cellules} args={[g.cellule, m.cellule, COLS * RANGS]} castShadow receiveShadow frustumCulled={false} />
      <instancedMesh ref={refs.noyaux} args={[undefined, m.noyau, COLS * RANGS]} frustumCulled={false}>
        <sphereGeometry args={[1, 14, 10]} />
      </instancedMesh>
      <group ref={refs.dessous}>
        <mesh geometry={g.vaisseaux} material={m.vaisseau} renderOrder={2} />
        <Globules courbes={g.courbes} nombre={66} vu={vu} rayon={0.05} vitesse={0.4} />
        <mesh geometry={g.muscles} material={m.muscle} castShadow receiveShadow />
        <mesh geometry={g.longs} material={m.long} castShadow receiveShadow />
      </group>
      <Billes chemins={chemins} nombre={60} vu={vu} rayon={0.034} vitesse={0.5} devant />
      <Billes chemins={chemins} nombre={22} vu={vu} rayon={0.027} vitesse={0.42} retour devant />
      <Noms etroit={etroit} l={[['Terre et poches d’air', [0.55, 1.42, 0.8]], ['Mucus humide', [1.25, 0.62, 0.85], true], ['Peau du ver', [-1.5, 0.2, 0.95]], ['Petits vaisseaux', [1.2, -0.3, 0.95], true], ['Muscles', [-1.4, -0.85, 0.95]]]} />
    </group>
  );
}

const MODELE = { branchie: Branchie, alveole: Alveoles, trachee: Trachees, peau: Peau };
export default function Surfaces3D({ r, passage, etroit }) {
  const s = r.surface;
  const g = r.reglages[s];
  const vu = useVu(s, g, passage);
  const Modele = MODELE[s];
  return (
    <>
      <Exterieur soleil={[-0.42, 0.72, 0.62]} etendueOmbres={3} cible={[0, 0, 0]} intensite={3.1} brume={[40, 90]} solVisible={false} horizon={false} />
      <Fond surface={s} vu={vu} />
      <hemisphereLight args={['#ffffff', '#8a6a62', 0.5]} />
      <Modele vu={vu} etroit={etroit} g={g} />
    </>
  );
}
