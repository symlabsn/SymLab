'use client';
// Bac à érosion (SVT 6e, L12) : quatre bandes de roche taillées par la pluie et le vent. La surface
// de chaque bande suit la hauteur calculée par le modèle ; les ravines et les rides se creusent
// avec elle. L'arrosoir passe au-dessus du bac, l'eau descend vers le bassin, le ventilateur pousse
// le sable vers la dune. 1 unité = 10 cm environ (1 cm du modèle = 0,12).
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BANDES, HAUTEUR, NOM_ROCHE, texteCm } from '@/lab-engine/models/erosion/modele';
import { Etiquette, Interactif, Laboratoire, Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { clamp, fbm2, lisse } from '../svt3d/bruit';
import { Arrosoir } from '../svt3d/ferme';
import { Herbes } from '../svt3d/flore';
import { repeter, sol } from '../svt3d/textures';
import { fondre } from '../svt3d/village';

export const ECH = 0.12;
const LG = 1.14;
const PR = 1.9;
const X = (i) => (i - 1.5) * 1.24;
const PENTE = 0.15;
const TEX = { dure: 'basalte', argile: 'argile', sable: 'sable' };
const GRAIN = { dure: '#6a6b70', argile: '#b0653f', sable: '#e2c98f' };
export const cadrageBac = (aspect) => {
  const d = Math.max(8.6, 13.4 / Math.max(0.5, aspect));
  return { position: [d * 0.1, 0.6 + d * 0.5, d * 0.86], cible: [0.55, 0.15, 0.3] };
};
const etroit = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;

/** Bande de roche : dessus sculpté par l'érosion, quatre flancs. */
function Bande({ i, roche, vegetation, hauteur, averses, vents }) {
  const nx = 40;
  const nz = 62;
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const cible = useMemo(() => ({ h: hauteur * ECH, a: averses, w: vents }), [hauteur, averses, vents]);
  const etat = useRef(null);
  const geo = useMemo(() => {
    const m = (nx + 1) * (nz + 1);
    const g = new THREE.BufferGeometry();
    const bord = [];
    for (let a = 0; a <= nx; a++) bord.push([nz * (nx + 1) + a, 0, 1]);
    for (let b = nz; b >= 0; b--) bord.push([b * (nx + 1) + nx, 1, 0]);
    for (let a = nx; a >= 0; a--) bord.push([a, 0, -1]);
    for (let b = 0; b <= nz; b++) bord.push([b * (nx + 1), -1, 0]);
    const total = m + bord.length * 2;
    const pos = new Float32Array(total * 3);
    const uv = new Float32Array(total * 2);
    const col = new Float32Array(total * 3).fill(1);
    const idx = [];
    for (let b = 0; b <= nz; b++)
      for (let a = 0; a <= nx; a++) {
        const k = b * (nx + 1) + a;
        const x = (a / nx - 0.5) * LG;
        const z = (b / nz - 0.5) * PR;
        pos.set([x, 0, z], k * 3);
        uv.set([x * 0.8 + i * 0.37, z * 0.8], k * 2);
        if (a < nx && b < nz) idx.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2);
      }
    bord.forEach(([k], q) => {
      for (const s of [0, 1]) {
        const o = m + q * 2 + s;
        pos.set([pos[k * 3], 0, pos[k * 3 + 2]], o * 3);
        col.set(s ? [0.72, 0.72, 0.72] : [0.92, 0.92, 0.92], o * 3);
      }
      if (q < bord.length - 1) {
        const o = m + q * 2;
        idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
      }
    });
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    g.userData = { m, bord };
    return g;
  }, [i]);
  const bruit = useMemo(() => {
    const m = (nx + 1) * (nz + 1);
    const B = { rug: new Float32Array(m), rav: new Float32Array(m), ride: new Float32Array(m) };
    for (let b = 0; b <= nz; b++)
      for (let a = 0; a <= nx; a++) {
        const k = b * (nx + 1) + a;
        const x = (a / nx - 0.5) * LG;
        const z = (b / nz - 0.5) * PR;
        B.rug[k] = fbm2(x * 3 + i * 9, z * 3, { octaves: 5 });
        // Ravines : rigoles qui descendent la pente et se rejoignent vers le bas.
        const s = x * (4.6 - 1.2 * (z + 1)) + 0.55 * fbm2(x * 1.6 + i * 4, z * 1.5, { octaves: 3 }) * 2;
        B.rav[k] = Math.abs(Math.sin(s * 1.9 + i)) ** 0.7;
        B.ride[k] = Math.sin((x + 0.12 * fbm2(x * 3, z * 2.4 + i, { octaves: 2 })) * 48);
      }
    return B;
  }, [i]);
  const herbe = useMemo(() => (r) => [(r() - 0.5) * (LG - 0.1), (r() - 0.5) * (PR - 0.12)], []);
  const verdure = useRef();
  const appliquer = (e) => {
    const p = geo.attributes.position;
    const c = geo.attributes.color;
    const { m, bord } = geo.userData;
    const perdu = HAUTEUR * ECH - e.h;
    const fRug = roche === 'dure' ? 0.05 : 0.018;
    // Profondeur des ravines : liée à ce que la pluie a enlevé, jamais plus que la bande.
    const part = e.a + e.w > 0 ? e.a / (e.a + e.w) : 0;
    const fRav = Math.min(e.h * 0.55, perdu * part * (roche === 'dure' ? 0.5 : 0.75) + (vegetation ? 0 : 0.0001));
    const fRide = roche === 'sable' && !vegetation ? Math.min(0.022, e.w * 0.005) * (1 - 0.7 * part) : 0;
    for (let k = 0; k < m; k++) {
      const h = Math.max(0.004, e.h + (bruit.rug[k] * fRug + (bruit.rav[k] - 0.76) * fRav + bruit.ride[k] * fRide) * lisse(0, 0.06, e.h));
      p.setY(k, h);
      const q = clamp(0.86 + (bruit.rav[k] - 0.6) * Math.min(0.5, fRav * 2.2) + bruit.rug[k] * 0.12, 0.5, 1.1);
      c.setXYZ(k, q, q, q);
    }
    const u = geo.attributes.uv;
    bord.forEach(([k], q) => {
      const h = p.getY(k);
      p.setY(m + q * 2, h);
      p.setY(m + q * 2 + 1, 0);
      const l = (p.getX(k) + p.getZ(k)) * 0.8;
      u.setXY(m + q * 2, l, h * 0.8);
      u.setXY(m + q * 2 + 1, l, 0);
    });
    p.needsUpdate = true;
    c.needsUpdate = true;
    u.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    if (verdure.current) verdure.current.position.y = e.h - 0.02;
  };
  useEffect(() => {
    if (!etat.current || !anime) etat.current = { ...cible };
    appliquer(etat.current);
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cible, anime, roche, vegetation, geo]);
  useFrame((_, dt) => {
    const e = etat.current;
    if (!e || (e.h === cible.h && e.a === cible.a && e.w === cible.w)) return;
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 2.6);
    for (const n of ['h', 'a', 'w']) {
      e[n] += (cible[n] - e[n]) * k;
      if (Math.abs(e[n] - cible[n]) < 0.002) e[n] = cible[n];
    }
    appliquer(e);
  });
  const mat = useMemo(() => {
    const t = repeter(sol(TEX[roche]), 1);
    return new THREE.MeshStandardMaterial({ ...t, vertexColors: true, roughness: 1, side: THREE.DoubleSide, normalScale: new THREE.Vector2(1.3, 1.3) });
  }, [roche]);
  return (
    <>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      {vegetation && (
        <group ref={verdure} position={[0, hauteur * ECH - 0.02, 0]}>
          <Herbes zone={herbe} nombre={620} hauteur={[0.12, 0.34]} teintes="verte" graine={i + 3} largeur={0.014} force={0.03} />
        </group>
      )}
    </>
  );
}

/** Bac en plastique incliné, cloisons, pieds, gouttière et bassin. */
const pieceBac = () => {
  const p = [];
  const b = (l, h, d) => new THREE.BoxGeometry(l, h, d);
  p.push([b(5.16, 0.06, PR + 0.12), '#9fb0c2', [0, -0.03, 0]]);
  for (let i = 0; i <= 4; i++) p.push([b(0.04, 0.34, PR + 0.1), '#c4d0dc', [(i - 2) * 1.24, 0.17, 0]]);
  p.push([b(5.1, 0.5, 0.05), '#c4d0dc', [0, 0.25, -PR / 2 - 0.05]]);
  return fondre(p);
};
function Bassin({ epaisseur, trouble }) {
  const h = 0.36;
  const depot = Math.min(h * 0.8, epaisseur * 0.075);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(5.0, 0.72, 90, 14);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) p.setY(k, 0.5 + 0.5 * fbm2(p.getX(k) * 2.2, p.getZ(k) * 2.2, { octaves: 3 }) + 0.35 * lisse(0.3, -0.36, p.getZ(k)));
    g.computeVertexNormals();
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 6, 1), color: '#c79f70', roughness: 1 }), []);
  const eau = useMemo(() => new THREE.Color('#6fb4d8').lerp(new THREE.Color('#a48259'), trouble), [trouble]);
  return (
    <group position={[0, 0, PR / 2 + 0.52]}>
      {[[0, 0.02, 0, 5.16, 0.04, 0.84], [0, h / 2, 0.41, 5.16, h, 0.03], [0, h / 2, -0.41, 5.16, h, 0.03], [2.57, h / 2, 0, 0.03, h, 0.84], [-2.57, h / 2, 0, 0.03, h, 0.84]].map(([x, y, z, l, hh, p], i) => (
        <mesh key={i} position={[x, y, z]} receiveShadow castShadow={i === 0}>
          <boxGeometry args={[l, hh, p]} />
          <meshPhysicalMaterial color="#dbe8f2" transparent opacity={i ? 0.38 : 1} roughness={0.12} clearcoat={0.6} depthWrite={!i} />
        </mesh>
      ))}
      {depot > 0.002 && <mesh geometry={geo} material={mat} position={[0, 0.04, 0]} scale={[1, depot, 1]} receiveShadow />}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, h * 0.8, 0]} renderOrder={2}>
        <planeGeometry args={[5.1, 0.8]} />
        <meshPhysicalMaterial color={eau} transparent opacity={0.5 + 0.35 * trouble} roughness={0.08} clearcoat={1} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Ventilateur de table : pied, grille et pales ; tourne pendant un coup de vent. */
function Ventilateur({ marche, ...props }) {
  const pales = useRef();
  const v = useRef(0);
  const geos = useMemo(() => {
    const anneaux = [];
    for (let k = 1; k <= 5; k++) anneaux.push([new THREE.TorusGeometry(k * 0.145, 0.009, 6, 44), '#e8edf2', [0, 0, 0.1]]);
    for (let k = 0; k < 12; k++) anneaux.push([new THREE.CylinderGeometry(0.007, 0.007, 1.45, 6), '#e8edf2', [0, 0, 0.1], [0, 0, (k / 12) * Math.PI]]);
    anneaux.push([new THREE.TorusGeometry(0.73, 0.028, 10, 50), '#2f6fa8', [0, 0, 0.06]], [new THREE.TorusGeometry(0.73, 0.02, 10, 50), '#2f6fa8', [0, 0, -0.1]], [new THREE.CylinderGeometry(0.15, 0.17, 0.36, 22), '#2f6fa8', [0, 0, -0.24], [Math.PI / 2, 0, 0]], [new THREE.CylinderGeometry(0.11, 0.11, 0.03, 22), '#2f6fa8', [0, 0, 0.115], [Math.PI / 2, 0, 0]]);
    const pied = [[new THREE.CylinderGeometry(0.045, 0.055, 0.75, 14), '#d5dde5', [0, 0.38, -0.2]], [new THREE.CylinderGeometry(0.42, 0.47, 0.08, 32), '#2f6fa8', [0, 0.04, -0.12]], [new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12), '#e24b3a', [0.18, 0.09, 0.08]]];
    // Pales vrillées.
    const l = [];
    for (let k = 0; k < 3; k++) {
      const g = new THREE.PlaneGeometry(0.3, 0.56, 8, 8);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i) + 0.38;
        const x = p.getX(i) * (0.55 + y * 0.85);
        p.setXYZ(i, x, y, x * (0.62 - y * 0.35));
      }
      l.push([g, '#8fc1e6', [0, 0, 0], [0, 0, (k * Math.PI * 2) / 3]]);
    }
    const f = fondre(l);
    f.computeVertexNormals();
    return { grille: fondre(anneaux), pied: fondre(pied), pales: f };
  }, []);
  useFrame((_, dt) => {
    v.current += ((marche ? 26 : 0) - v.current) * Math.min(1, dt * 2.5);
    if (pales.current) pales.current.rotation.z += v.current * dt;
  });
  return (
    <group {...props}>
      <mesh geometry={geos.pied} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.5} />
      </mesh>
      <group position={[0, 1.42, 0]}>
        <mesh geometry={geos.grille} castShadow>
          <meshPhysicalMaterial vertexColors roughness={0.35} metalness={0.2} clearcoat={0.4} />
        </mesh>
        <mesh ref={pales} geometry={geos.pales} castShadow>
          <meshPhysicalMaterial vertexColors roughness={0.25} transparent opacity={0.86} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh position={[0, 0.72, -0.2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 12]} />
        <meshStandardMaterial color="#d5dde5" />
      </mesh>
    </group>
  );
}

/** Règle graduée en centimètres, posée debout devant la bande lue. */
function RegleCm(props) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 720;
    const x = c.getContext('2d');
    x.fillStyle = '#f6cf63';
    x.fillRect(0, 0, 96, 720);
    x.fillStyle = '#1c2540';
    x.font = 'bold 34px sans-serif';
    for (let k = 0; k <= 120; k++) {
      const y = 720 - k * 6;
      x.fillRect(0, y - 1, k % 10 === 0 ? 40 : k % 5 === 0 ? 27 : 16, 2);
      if (k % 10 === 0 && k > 0 && k < 120) x.fillText(String(k / 10), 46, y + 12);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  return (
    <mesh castShadow {...props}>
      <boxGeometry args={[0.19, 12 * ECH, 0.02]} />
      <meshStandardMaterial map={tex} roughness={0.5} />
    </mesh>
  );
}

/** Dune poussée par le vent : pente douce au vent, raide sous le vent, rides de sable. */
function Dune({ hauteur }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(2, 2, 70, 70);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k);
      const z = p.getZ(k);
      const c = 0.22 - 0.55 * z * z;
      const u = x - c;
      const f = (u < 0 ? Math.exp(-((u / 0.52) ** 2)) : Math.exp(-((u / 0.2) ** 2))) * lisse(1, 0.35, Math.abs(z)) * lisse(1, 0.7, Math.abs(x));
      p.setY(k, f * (1 + 0.025 * Math.sin((x + z * 0.12) * 44) * (u < 0 ? 1 : 0)) - 0.004);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 2), roughness: 1 }), []);
  const ref = useRef();
  const v = useRef(hauteur);
  useFrame((_, dt) => {
    v.current += (hauteur - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 2.2));
    const h = Math.max(0.0005, v.current * ECH);
    ref.current.visible = v.current > 0.02;
    ref.current.scale.set(0.32 + v.current * 0.095, h, 0.36 + v.current * 0.11);
  });
  return <mesh ref={ref} geometry={geo} material={mat} castShadow receiveShadow />;
}

/** Vrai pendant quelques secondes après chaque augmentation de `n`. */
function usePasse(n, duree) {
  const avant = useRef(n);
  const [actif, setActif] = useState(false);
  useEffect(() => {
    const plus = n > avant.current;
    avant.current = n;
    if (!plus) {
      setActif(false);
      return undefined;
    }
    setActif(true);
    const t = setTimeout(() => setActif(false), duree);
    return () => clearTimeout(t);
  }, [n, duree]);
  return actif;
}

export default function Bac3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const bande = useStore(store, (s) => s.extra?.bande ?? null);
  const regard = useStore(store, (s) => s.extra?.regardBac ?? null);
  const pluie = usePasse(m.averses, 3200);
  const vent = usePasse(m.coupsDeVent, 3200);
  const arrosoir = useRef();
  const geoBac = useMemo(pieceBac, []);
  const { anime } = useAmbiance();
  useFrame(() => {
    if (!arrosoir.current) return;
    const cx = pluie && anime ? -0.9 + Math.sin(TEMPS.value * 1.7) * 1.7 : -3.35;
    const cy = pluie ? 2.35 : 0;
    const p = arrosoir.current.position;
    p.x += (cx - p.x) * 0.06;
    p.y += (cy - p.y) * 0.07;
    p.z += ((pluie ? -0.4 : 1.75) - p.z) * 0.06;
  });
  useEffect(() => {
    if (!api?.current) return;
    const k = etroit() ? 1.45 : 1;
    if (regard === 'ventilateur') api.current.viser([-3.0, 1.2, -0.3], 4.6 * k, [0.55, 0.4, 1]);
    else if (regard === 'dune') api.current.viser([3.3, 0.5, 0.2], 3.6 * k, [0.2, 0.55, 1]);
    else if (regard === 'arrosoir') api.current.viser([-2.7, 0.8, 1.6], 4.4 * k, [0.15, 0.5, 1]);
    else if (bande !== null) api.current.viser([X(BANDES.indexOf(bande)), 0.85, 0.25], 3.8 * k, [0.08, 0.6, 1]);
  }, [regard, bande, api]);
  const surface = (x) => {
    const i = Math.max(0, Math.min(3, Math.round(x / 1.24 + 1.5)));
    return 0.35 + m.hauteurs[BANDES[i]] * ECH;
  };
  const sables = BANDES.map((b, i) => (m.bandes[b].roche === 'sable' && !m.bandes[b].vegetation && m.hauteurs[b] > 0.3 ? i : null)).filter((x) => x !== null);
  const trouble = Math.min(1, m.bassin * 0.28);
  return (
    <>
      <Laboratoire table={[11.5, 6.8]} etendueOmbres={6} soleil={[-0.4, 0.85, 0.5]} />
      <group rotation={[PENTE, 0, 0]} position={[0, 0.34, -0.12]}>
        <mesh geometry={geoBac} castShadow receiveShadow>
          <meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.3} />
        </mesh>
        {BANDES.map((b, i) => (
          <Interactif key={b} position={[X(i), 0, 0]} onSelect={() => actions.choisirBande(b)} nom={`Bande ${b} : ${NOM_ROCHE[m.bandes[b].roche]}`} hauteurNom={1.75} halo={false} actif={bande === b}>
            <Bande i={i} roche={m.bandes[b].roche} vegetation={m.bandes[b].vegetation} hauteur={m.hauteurs[b]} averses={m.averses} vents={m.coupsDeVent} />
            <Etiquette position={[0, HAUTEUR * ECH + 0.42, -0.5]} variante={bande === b ? 'cu-tag cu-tag--choisi' : 'cu-tag'}>
              <strong>{b}</strong> · {texteCm(m.hauteurs[b])}
            </Etiquette>
          </Interactif>
        ))}
        <RegleCm position={[bande ? X(BANDES.indexOf(bande)) + 0.4 : -2.72, 6 * ECH, PR / 2 + (bande ? 0.02 : -0.4)]} rotation={[0, bande ? 0 : 0.35, 0]} />
        {/* Ruissellement : l'eau et la terre descendent vers le bassin. */}
        <Particules
          nombre={170}
          taille={0.045}
          couleur={trouble > 0.1 ? '#c9a77a' : '#bfe0f5'}
          opacite={0.8}
          actif={pluie}
          init={(i, p, r) => {
            p.x = (r() - 0.5) * 4.9;
            p.z = (r() - 0.5) * PR;
            p.y = 0;
            p.vz = 0.7 + r() * 0.7;
          }}
          maj={(p, dt) => {
            p.z += p.vz * dt;
            const bord = p.z > PR / 2;
            if (!bord) p.y = m.hauteurs[BANDES[Math.max(0, Math.min(3, Math.round(p.x / 1.24 + 1.5)))]] * ECH + 0.02;
            else p.y -= dt * 3.2;
            return p.y > -0.3 && p.z < PR / 2 + 0.6;
          }}
        />
      </group>
      {[-2.3, 2.3].map((x) => (
        <mesh key={x} position={[x, 0.24, -1.0]} castShadow>
          <boxGeometry args={[0.3, 0.5, 0.24]} />
          <meshStandardMaterial color="#8496a8" roughness={0.6} />
        </mesh>
      ))}
      <Bassin epaisseur={m.bassin} trouble={trouble} />
      <Etiquette position={[-1.7, 0.12, PR / 2 + 1.2]} variante="cu-tag">
        bassin : {texteCm(m.bassin)} de dépôts
      </Etiquette>
      {/* Averse : gouttes sur tout le bac. */}
      <Particules
        nombre={m.pluieForte ? 420 : 230}
        taille={m.pluieForte ? 0.05 : 0.036}
        couleur="#cfe6f7"
        opacite={0.8}
        actif={pluie}
        init={(i, p, r) => {
          p.x = (r() - 0.5) * 4.9;
          p.z = (r() - 0.5) * PR;
          p.y = r() * 2.8 + 0.4;
        }}
        maj={(p, dt) => {
          p.y -= dt * 5.2;
          return p.y > surface(p.x);
        }}
      />
      <group ref={arrosoir} position={[-3.35, 0, 1.75]}>
        <Interactif onSelect={() => actions.averse(1)} nom="Arrosoir : une averse" rayon={0.75} hauteurNom={1.7} halo={!pluie}>
          <Arrosoir verse={pluie} debit={m.pluieForte ? 2 : 1} scale={3.4} />
        </Interactif>
      </group>
      <Interactif position={[-3.75, 0, -0.55]} rotation={[0, Math.PI / 2 - 0.12, 0]} onSelect={() => actions.vent()} nom="Ventilateur : un coup de vent" rayon={0.7} hauteurNom={2.4}>
        <Ventilateur marche={vent} />
      </Interactif>
      {/* Grains de sable emportés par le vent jusqu'à la dune. */}
      <Particules
        nombre={260}
        taille={0.03}
        couleur={GRAIN.sable}
        opacite={0.95}
        actif={vent && sables.length > 0}
        init={(i, p, r) => {
          const b = sables[i % Math.max(1, sables.length)] ?? 2;
          p.x = X(b) + (r() - 0.5) * LG;
          p.z = (r() - 0.5) * PR * 0.9;
          p.y = surface(p.x) + r() * 0.05;
          p.vx = 1.6 + r() * 1.6;
          p.vy = 0.3 + r() * 0.7;
        }}
        maj={(p, dt) => {
          p.vy -= 1.1 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < 2.6) p.y = Math.max(p.y, surface(p.x) + 0.01);
          return p.y > 0 && p.x < 4.2;
        }}
      />
      <Interactif position={[3.45, 0.004, 0.1]} onSelect={() => actions.regarderBac('dune')} nom="Dune" rayon={0.6} hauteurNom={0.9} halo={false}>
        <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.55, 2.1]} />
          <meshStandardMaterial color="#cfd8e2" roughness={0.6} />
        </mesh>
        <Dune hauteur={m.dune} />
        <Etiquette position={[0, 0.55 + m.dune * ECH, 0]} variante="cu-tag">
          {m.dune > 0 ? `dune : ${texteCm(m.dune)}` : 'plateau sous le vent'}
        </Etiquette>
      </Interactif>
    </>
  );
}
