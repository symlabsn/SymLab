'use client';
// Souimanga à longue queue : corps sculpté, ailes en plumes séparées qui se déploient, battent et se
// replient. Il vole vers `cible` et s'y pose ; `onArrive` est appelé à l'arrivée. 1 unité = 10 cm.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { useAnimal } from '../svt3d/animaux-legers';
import { lisse } from '../svt3d/bruit';
import { Ossature } from '../svt3d/ossature';
import { attribuerReflet, materiauOeil, materiauPlumage, oeilOiseau } from '../svt3d/peaux';
import { lierOs } from '../svt3d/sculpture/charger';
import { BEC_SOUIMANGA, EPAULE, OS_SOUIMANGA } from '../svt3d/sculpture/souimanga';

const N = 13;
/** Une plume : lame arrondie au bout, légèrement creusée ; elle part vers -x. */
function plume(L, l, teinte = [1.05, 0.92, 0.82], base = 0.022) {
  const g = new THREE.PlaneGeometry(1, 1, 10, 4);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const v = p.getX(i) + 0.5;
    const u = p.getY(i) * 2;
    const w = l * (0.55 + 0.45 * Math.sin(Math.min(1, v * 1.4) * 1.57)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (v - 0.8) / 0.2) ** 2));
    p.setXYZ(i, -v * L, 0.0009 * (1 - u * u) - v * v * L * 0.05, (u * w) / 2);
    const k = base * (1 + 0.8 * Math.exp(-((u / 0.16) ** 2)) + 7 * Math.max(0, Math.abs(u) - 0.78));
    col.set([k * teinte[0], k * teinte[1], k * teinte[2]], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
/** Aile : plumes en éventail autour de l'épaule ; `poser(0)` repliée, `poser(1)` déployée. */
function construireAile(s, mat) {
  const g = new THREE.Group();
  const plumes = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const m = new THREE.Mesh(plume(0.047 - 0.018 * t, 0.0085 + 0.002 * t), mat);
    m.castShadow = true;
    g.add(m);
    plumes.push({ m, t });
  }
  // Couvertures : petites plumes sombres à reflet vert, qui recouvrent la base des grandes.
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const m = new THREE.Mesh(plume(0.021 - 0.006 * t, 0.0085, [0.7, 1.5, 0.9], 0.03), mat);
    m.castShadow = true;
    g.add(m);
    plumes.push({ m, t, court: true });
  }
  const poser = (d) => {
    for (const { m, t, court } of plumes) {
      const sur = court ? 0.0011 : 0;
      const ouvert = 1.62 - t * 1.75; // angle autour de la verticale, grandes plumes vers l'extérieur
      const a = d * ouvert + (1 - d) * (0.2 - t * 0.06);
      m.rotation.set((1 - d) * s * 1.02, a * s, (1 - d) * (0.13 + t * 0.06));
      m.position.set(-t * 0.004 * (1 - d) + d * (0.004 - t * 0.012), -t * 0.0006 + d * sur + (1 - d) * (sur * 0.6 + 0.0015 - t * 0.004), s * (d * (0.014 - t * 0.01) + (1 - d) * (sur + 0.0036 + (1 - t) * 0.0004 + t * 0.0012)));
    }
  };
  return { g, poser };
}
let partage = null;
function preparer(donnees) {
  if (partage?.donnees === donnees) return partage;
  const geo = lierOs(donnees, (n) => Object.keys(OS_SOUIMANGA).indexOf(n) + 1);
  attribuerReflet(geo, (x, y) => [lisse(0.036, 0.05, y), Math.max(lisse(0.0335, 0.035, x) * lisse(0.0655, 0.064, y), lisse(0.0205, 0.0195, y))]);
  partage = {
    donnees,
    geo,
    plumage: materiauPlumage({ echelle: 9, force: 0.34, bosse: 0.4, roughness: 0.4, metalness: 0.4 }),
    oeil: materiauOeil('#1a100c', { anneau: '#2a1a14', rayonIris: 0.24 }),
    aile: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85, envMapIntensity: 0.4 }),
  };
  return partage;
}
export const ECHELLE_OISEAU = 10;

/**
 * `etapes` : [{ p: place des pattes, cap: angle autour de y, tangage }] ; l'oiseau vole d'une étape à
 * la suivante quand `vol` change, en s'arrêtant à chacune. `poudre` : pollen sur la gorge.
 */
export default function Souimanga({ repos, trajet = null, cle = 0, onEtape, poudre = false, ...props }) {
  const { anime } = useAmbiance();
  const { donnees } = useAnimal('souimanga');
  const ref = useRef();
  const vol = useRef(null);
  const pollen = useMemo(() => {
    const g = new THREE.SphereGeometry(0.00055, 8, 6);
    const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: '#f2c02e', roughness: 0.8 }), 60);
    const o = new THREE.Object3D();
    for (let i = 0; i < 60; i++) {
      const a = i * 2.39996;
      const q = Math.sqrt((i + 0.5) / 60);
      o.position.set(0.0335 + 0.003 * q * Math.cos(a) - 0.002, 0.0588 - 0.0035 * Math.abs(Math.cos(a)) * q, 0.0052 * q * Math.sin(a) - OS_SOUIMANGA.tete[2]);
      o.position.x -= OS_SOUIMANGA.tete[0];
      o.position.y -= OS_SOUIMANGA.tete[1];
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    return m;
  }, []);
  const m = useMemo(() => {
    if (!donnees) return null;
    const p = preparer(donnees);
    const oss = new Ossature();
    oss.os('racine', null, [0, 0, 0]);
    oss.os('corps', 'racine', OS_SOUIMANGA.corps);
    oss.os('tete', 'corps', OS_SOUIMANGA.tete);
    oss.os('queue', 'corps', OS_SOUIMANGA.queue);
    oss.finir();
    for (const s of [1, -1]) {
      const e = oeilOiseau(0.00175, s, p.oeil);
      e.position.set(0.0303 - OS_SOUIMANGA.tete[0], 0.0629 - OS_SOUIMANGA.tete[1], 0.0058 * s);
      oss.par.tete.add(e);
    }
    oss.par.tete.add(pollen);
    const ailes = [1, -1].map((s) => {
      const a = construireAile(s, p.aile);
      a.g.position.set(EPAULE[0] - OS_SOUIMANGA.corps[0], EPAULE[1] - OS_SOUIMANGA.corps[1], EPAULE[2] * s);
      oss.par.corps.add(a.g);
      a.poser(0);
      return { ...a, s };
    });
    const groupe = new THREE.Group();
    groupe.add(oss.liste[0], oss.peau(p.geo, p.plumage));
    return { groupe, os: oss.par, ailes };
  }, [donnees, pollen]);
  useEffect(() => {
    pollen.visible = poudre;
  }, [poudre, pollen]);
  useEffect(() => {
    vol.current = trajet && cle ? { liste: [repos, ...trajet, repos], i: 0, t: 0, dit: -1 } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  const suite = useRef(onEtape);
  suite.current = onEtape;
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g || !m) return;
    const t = anime ? TEMPS.value : 0;
    let ouvert = 0;
    let bat = 0;
    let boit = 0;
    const v = vol.current;
    const place = (e) => {
      g.position.set(...e.p);
      g.rotation.set(0, e.cap, e.tangage ?? 0, 'YXZ');
    };
    if (!v) place(repos);
    else {
      // Vol de 1,5 s, puis pose de 1,7 s ; sans animation, on saute directement.
      v.t += anime ? Math.min(dt, 0.05) : 3.3;
      const [a, b] = [v.liste[v.i], v.liste[v.i + 1]];
      const k = lisse(0, 1.5, v.t);
      const cap = b.cap - a.cap;
      const enVol = v.t < 1.5;
      g.position.set(a.p[0] + (b.p[0] - a.p[0]) * k, a.p[1] + (b.p[1] - a.p[1]) * k + Math.sin(Math.PI * k) * 0.3, a.p[2] + (b.p[2] - a.p[2]) * k + Math.sin(Math.PI * k) * 0.35);
      g.rotation.set(0, a.cap + Math.atan2(Math.sin(cap), Math.cos(cap)) * k, (a.tangage ?? 0) * (1 - k) + (b.tangage ?? 0) * k + (enVol ? 0.45 * Math.sin(Math.PI * k) : 0), 'YXZ');
      ouvert = lisse(0, 0.12, v.t) * lisse(1.62, 1.45, v.t);
      bat = ouvert;
      boit = b === repos ? 0 : lisse(1.6, 1.8, v.t) * lisse(3.2, 3.0, v.t);
      if (!enVol && v.dit !== v.i) {
        v.dit = v.i;
        suite.current?.(v.i);
      }
      if (v.t > 3.2) {
        v.i += 1;
        v.t = 0;
        if (v.i >= v.liste.length - 1) vol.current = null;
      }
    }
    const phase = Math.sin(t * 58);
    for (const a of m.ailes) {
      a.poser(ouvert);
      a.g.rotation.x = -a.s * bat * (0.15 + phase * 0.95);
    }
    m.os.queue.rotation.z = bat * -0.2 + Math.max(0, Math.sin(t * 1.7)) ** 8 * 0.16;
    const kk = Math.floor(t / 0.9);
    const dir = (i) => Math.sin(i * 12.9898) * 0.55;
    m.os.tete.rotation.y = (1 - boit) * (1 - bat) * (dir(kk - 1) + (dir(kk) - dir(kk - 1)) * lisse(0, 0.12, t / 0.9 - kk));
    m.os.tete.rotation.z = boit * (-0.35 + 0.12 * Math.sin(t * 7));
  });
  return (
    <group ref={ref} {...props}>
      {m && <primitive object={m.groupe} scale={ECHELLE_OISEAU} />}
    </group>
  );
}
export { BEC_SOUIMANGA };
