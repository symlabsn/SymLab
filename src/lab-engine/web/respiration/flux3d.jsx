'use client';
// Flux des surfaces d'échange géantes : valeurs lissées des réglages, billes de gaz qui traversent
// ou repartent selon le passage calculé par le modèle, globules rouges qui se chargent.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { INFO_SURFACE } from '@/lab-engine/models/respiration/modele';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { globule } from '../svt3d/loupe';
import { COULEUR_GAZ } from './affichage';

/** Réglages entre 0 et 1, rejoints en douceur (ref partagée par toutes les pièces du modèle). */
export function useVu(surface, g, passage) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const cible = useRef(null);
  cible.current = { replis: g.replis / 100, epaisseur: (g.epaisseur - 1) / 9, courant: g.courant / 100, autre: g.milieu === INFO_SURFACE[surface].milieux[0] ? 0 : 1, passage: passage / 100 };
  const vu = useRef(null);
  vu.current ??= { ...cible.current, n: 0 };
  useFrame((_, dt) => {
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.1) * 3) : 1;
    let bouge = false;
    for (const c of Object.keys(cible.current)) {
      const d = cible.current[c] - vu.current[c];
      if (!d) continue;
      vu.current[c] = Math.abs(d) < 2e-3 ? cible.current[c] : vu.current[c] + d * k;
      bouge = true;
    }
    if (bouge) {
      // `n` change à chaque mouvement : les pièces savent quand recalculer leur forme.
      vu.current.n++;
      invalidate();
    }
  });
  return vu;
}

const N = 48;
/** Points réguliers d'une courbe, pour y lire une position sans la recalculer. */
function table(pts) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  return { L: c.getLength(), t: c.getSpacedPoints(N) };
}
function lire({ t }, u, sortie) {
  const x = Math.min(0.9999, Math.max(0, u)) * N;
  const i = Math.floor(x);
  return sortie.lerpVectors(t[i], t[i + 1], x - i);
}
const O = new THREE.Object3D();
const sphere = new THREE.SphereGeometry(1, 18, 12);
const hasard = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Billes de gaz. `chemins` : [{ passe, rate }] ; une bille prend `passe` (elle traverse la paroi)
 * avec la probabilité du passage, sinon `rate`. Pour le dioxyde de carbone, `retour` : sens inverse.
 */
export function Billes({ chemins, nombre, vu, rayon = 0.035, vitesse = 0.5, retour = false, devant = false }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const l = useMemo(() => chemins.map((c) => ({ passe: table(c.passe), rate: c.rate ? table(c.rate) : null })), [chemins]);
  const etat = useMemo(() => Array.from({ length: nombre }, (_, i) => ({ u: hasard(i, 1), k: 0, passe: null })), [nombre]);
  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: retour ? '#8f96a3' : COULEUR_GAZ.o2, emissive: retour ? '#343a45' : '#0f6fd6', emissiveIntensity: retour ? 0.4 : 0.7, roughness: 0.2, clearcoat: 1, transparent: devant, depthTest: !devant }),
    [retour, devant],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const v = vu.current;
    const d = anime ? Math.min(dt, 0.1) * rythme() * vitesse * (0.1 + 0.9 * v.courant) : 0;
    etat.forEach((b, i) => {
      const c = l[i % l.length];
      if (b.passe === null) b.passe = hasard(i, b.k + 7) < v.passage;
      const t = b.passe || !c.rate ? c.passe : c.rate;
      b.u += (d / t.L) * (0.8 + 0.4 * hasard(i, 3));
      if (b.u >= 1) {
        b.u %= 1;
        b.k++;
        b.passe = hasard(i, b.k + 7) < v.passage;
      }
      const cache = retour && !b.passe;
      const w = b.passe || !c.rate ? c.passe : c.rate;
      lire(w, retour ? 1 - b.u : b.u, O.position);
      O.position.x += (hasard(i, 11) - 0.5) * rayon * 1.6;
      O.position.y += (hasard(i, 12) - 0.5) * rayon * 1.6;
      O.scale.setScalar(cache ? 0 : rayon * Math.min(1, Math.min(b.u, 1 - b.u) * 12));
      O.rotation.set(0, 0, 0);
      O.updateMatrix();
      ref.current.setMatrixAt(i, O.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[sphere, mat, nombre]} frustumCulled={false} renderOrder={devant ? 12 : 0} />;
}

const SOMBRE = new THREE.Color('#6b1c3c');
const CLAIR = new THREE.Color('#ee2a1c');
const _c = new THREE.Color();
/** Globules rouges qui suivent des vaisseaux ; ils deviennent rouge vif en prenant du dioxygène. */
export function Globules({ courbes, nombre, vu, rayon = 0.06, vitesse = 0.35 }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const l = useMemo(() => courbes.map(table), [courbes]);
  const t = useRef(0);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.4 }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (anime) t.current += Math.min(dt, 0.1) * rythme() * vitesse;
    for (let i = 0; i < nombre; i++) {
      const c = l[i % l.length];
      const u = (t.current / c.L + Math.floor(i / l.length) / Math.ceil(nombre / l.length) + hasard(i, 5) * 0.03) % 1;
      lire(c, u, O.position);
      O.scale.setScalar(rayon * Math.min(1, Math.min(u, 1 - u) * 20));
      O.rotation.set(hasard(i, 1) * 6 + t.current * 0.8, hasard(i, 2) * 6 + t.current * 0.6, 0);
      O.updateMatrix();
      ref.current.setMatrixAt(i, O.matrix);
      ref.current.setColorAt(i, _c.lerpColors(SOMBRE, CLAIR, THREE.MathUtils.smoothstep(u, 0.25, 0.7) * Math.min(1, vu.current.passage * 1.25)));
    }
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[globule(), mat, nombre]} frustumCulled={false} castShadow />;
}

/** Ouvre une fenêtre dans un tube : retire les facettes tournées vers `dir`. */
export function fenetre(g, dir = [0, 0.15, 1], seuil = 0.35) {
  const n = g.attributes.normal;
  const d = new THREE.Vector3(...dir).normalize();
  const garde = [];
  const { array } = g.index;
  for (let i = 0; i < array.length; i += 3) {
    let s = 0;
    for (let j = 0; j < 3; j++) s += n.getX(array[i + j]) * d.x + n.getY(array[i + j]) * d.y + n.getZ(array[i + j]) * d.z;
    if (s / 3 < seuil) garde.push(array[i], array[i + 1], array[i + 2]);
  }
  g.setIndex(garde);
  return g;
}
/** Peint chaque sommet : `f(x, y, z)` renvoie une couleur THREE. */
export function peindre(g, f) {
  const p = g.attributes.position;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) f(p.getX(i), p.getY(i), p.getZ(i)).toArray(c, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}
