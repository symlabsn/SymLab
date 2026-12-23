'use client';
// Sous le prothalle, en très grand et retourné pour bien voir : un organe mâle, un organe femelle coupé
// en long, et le film d'eau où nagent les gamètes. 1 unité ≈ 0,03 mm.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { age, feconde, mature } from '../../models/fougere/modele';
import { Suiveur } from '../anatomie/pieces';
import { Division, membrane } from '../reproduction/gametes3d';
import { FondFlou } from '../respiration/decors';
import { peindre } from '../respiration/flux3d';
import { TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { retoucher } from '../svt3d/anatomie';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { bosseler } from '../svt3d/geometrie';
import { antherozoide } from './geometrie';
import { useLiberer, useVers } from './pieces';

const XM = -1.95; // organe mâle
const XF = 1.75; // organe femelle
const COL = { bas: 0.55, haut: 1.95 };
const OEUF = [XF, -0.28, 0.12];
export const cadrageFecondation = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 9.9 * (etroit ? 1.3 / aspect : Math.max(1, 1.18 / aspect));
  const cible = [etroit ? 0.75 : -0.35, 0.55 - d * (etroit ? 0.12 : 0.055), 0];
  return { position: [cible[0] + d * 0.04, cible[1] + d * 0.27, d * 0.95], cible };
};
export const LIMITES_FECONDATION = { min: 1.4, max: 18, polaire: 1.56 };

/** Cellule de tissu : boîte arrondie (superellipsoïde), rayon 0,5. */
function geoCellule(seg = 18) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = [p.getX(i), p.getY(i), p.getZ(i)];
    const n = (v.reduce((s, x) => s + Math.abs(x) ** 5, 0)) ** (1 / 5);
    p.setXYZ(i, (v[0] / n) * 0.5, (v[1] / n) * 0.5, (v[2] / n) * 0.5);
  }
  g.computeVertexNormals();
  return g;
}
const dansVentre = (x, y, z) => Math.hypot(x - XF, (y - OEUF[1]) * 0.95, z - OEUF[2]) < 0.86;
/** Coussin de cellules vertes, coupé net sur la face avant (z = 0,6). */
function Tissu() {
  const { cel, chl } = useMemo(() => {
    const r = alea(3);
    const O = new THREE.Object3D();
    const c = [];
    const ch = [];
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 6; k++)
        for (let i = 0; i < 18; i++) {
          const dx = 0.6;
          const x = -5.0 + i * dx + (j % 2) * 0.3 + (r() - 0.5) * 0.08;
          const y = -0.32 - j * 0.56 + (r() - 0.5) * 0.05 - 0.012 * x * x * 0.5;
          const z = 0.3 - k * 0.6 + (r() - 0.5) * 0.06 - ((i + j) % 2) * 0.0;
          if (dansVentre(x, y, z)) continue;
          O.position.set(x, y, z);
          O.rotation.set((r() - 0.5) * 0.1, (r() - 0.5) * 0.14, (r() - 0.5) * 0.1);
          O.scale.set(0.61 + r() * 0.03, 0.56, 0.61);
          O.updateMatrix();
          c.push(O.matrix.clone());
          if (k < 3)
            for (let q = 0; q < 11; q++) {
              const u = [r() - 0.5, r() - 0.5, r() - 0.5];
              const m = Math.floor(r() * 3);
              u[m] = Math.sign(u[m]) * 0.42;
              O.position.set(x + u[0] * 0.55, y + u[1] * 0.5, z + u[2] * 0.55);
              O.rotation.set(r() * 3, r() * 3, 0);
              O.scale.set(0.075, 0.045, 0.06);
              O.updateMatrix();
              ch.push(O.matrix.clone());
            }
        }
    return { cel: c, chl: ch };
  }, []);
  const o = useMemo(() => ({ g: geoCellule(), b: new THREE.SphereGeometry(1, 10, 8), m: new THREE.MeshPhysicalMaterial({ color: '#a9d672', transparent: true, opacity: 0.55, roughness: 0.2, clearcoat: 0.8, emissive: '#4f8f22', emissiveIntensity: 0.15, depthWrite: false }), f: new THREE.MeshPhysicalMaterial({ color: '#6b9f3c', roughness: 0.5, side: THREE.BackSide }), v: new THREE.MeshStandardMaterial({ color: '#2c8420', roughness: 0.45, emissive: '#1a5a10', emissiveIntensity: 0.3 }) }), []);
  useLiberer(o);
  const poser = (l) => (x) => {
    if (!x || x.userData.ok) return;
    l.forEach((q, i) => x.setMatrixAt(i, q));
    x.instanceMatrix.needsUpdate = true;
    x.userData.ok = true;
    x.computeBoundingSphere();
  };
  return (
    <>
      <instancedMesh ref={poser(cel)} args={[o.g, o.f, cel.length]} receiveShadow />
      <instancedMesh ref={poser(chl)} args={[o.b, o.v, chl.length]} />
      <instancedMesh ref={poser(cel)} args={[o.g, o.m, cel.length]} renderOrder={2} castShadow receiveShadow />
    </>
  );
}

/** Organe mâle : paroi de cellules en anneau, couvercle, gamètes serrés à l'intérieur. */
function Antheridie({ ouvert, taille }) {
  const g = useMemo(() => {
    const cel = geoCellule(14);
    const mur = [];
    for (let e = 0; e < 3; e++)
      for (let i = 0; i < 11; i++) {
        const a = ((i + (e % 2) / 2) / 11) * Math.PI * 2;
        const r = [0.74, 0.86, 0.68][e];
        mur.push(cel.clone().scale(0.2, 0.46, 0.52).rotateY(-a).translate(Math.cos(a) * r, 0.24 + e * 0.42, Math.sin(a) * r));
      }
    const couv = [cel.clone().scale(1.12, 0.2, 1.12)];
    return { mur: mergeSimple(mur), couv: mergeSimple(couv) };
  }, []);
  const m = useMemo(() => ({ mur: new THREE.MeshPhysicalMaterial({ color: '#f2c987', transparent: true, opacity: 0.4, roughness: 0.15, clearcoat: 1, depthWrite: false, emissive: '#c08030', emissiveIntensity: 0.18 }), couv: new THREE.MeshPhysicalMaterial({ color: '#f0b45c', transparent: true, opacity: 0.6, roughness: 0.2, clearcoat: 1, depthWrite: false }) }), []);
  useLiberer(g);
  useLiberer(m);
  const c = useRef();
  useVers(ouvert ? 1 : 0, 2.6, (k) => {
    if (!c.current) return;
    c.current.position.set(-0.62 - 0.35 * k, 1.42 + 0.42 * k, 0);
    c.current.rotation.z = 1.35 * k;
  });
  return (
    <group position={[XM, -0.08, 0.05]} scale={taille}>
      <mesh geometry={g.mur} material={m.mur} renderOrder={5} castShadow />
      <group ref={c}>
        <mesh geometry={g.couv} material={m.couv} position={[0.62, 0, 0]} renderOrder={5} />
      </group>
    </group>
  );
}
/** Organe femelle : col à quatre files de cellules (les files avant sont coupées), ventre creux. */
function Archegone({ ouvert, taille }) {
  const g = useMemo(() => {
    const cel = geoCellule(16);
    const col = [];
    const levres = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      if (Math.sin(a) > 0.75) continue; // file avant enlevée : on voit le canal
      for (let e = 0; e < 5; e++) {
        const r = 0.36 - e * 0.012;
        const c = cel.clone().scale(0.26, 0.3, 0.36).rotateY(-a);
        if (e < 4) col.push(c.translate(Math.cos(a) * r, 0.18 + e * 0.29, Math.sin(a) * r));
        else levres.push([c, a]);
      }
    }
    // Ventre : demi-coupe creuse, ouverte vers l'avant.
    const ventre = new THREE.SphereGeometry(0.82, 48, 32, Math.PI, Math.PI, 0.28, Math.PI - 0.28);
    return { col: mergeSimple(col), levres: levres.map(([c]) => c), angles: levres.map(([, a]) => a), ventre: peindre(ventre, (x, y, z) => new THREE.Color('#e9f2b4').lerp(new THREE.Color('#bcd36c'), fbm3(x * 5, y * 5, z * 5))) };
  }, []);
  const m = useMemo(() => ({ col: new THREE.MeshPhysicalMaterial({ color: '#dfeaa0', transparent: true, opacity: 0.78, roughness: 0.22, clearcoat: 0.8, emissive: '#8fae3c', emissiveIntensity: 0.15 }), ventre: new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.3, clearcoat: 0.6 }) }), []);
  useLiberer(useMemo(() => ({ l: [g.col, g.ventre, ...g.levres] }), [g]));
  useLiberer(m);
  const refs = useRef([]);
  useVers(ouvert ? 1 : 0, 2.2, (k) => {
    refs.current.forEach((x, i) => {
      if (!x) return;
      const a = g.angles[i];
      const r = 0.29 + 0.22 * k;
      x.position.set(Math.cos(a) * r - (k < 0.02 ? Math.cos(a) * 0.06 : 0), 1.36 - 0.06 * k, Math.sin(a) * r);
      x.quaternion.setFromAxisAngle(new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)), 0.55 * k);
    });
  });
  return (
    <group position={[XF, 0, 0]}>
      <group position={[0, 0.02, 0]} scale={[1, taille, 1]}>
        <mesh geometry={g.col} material={m.col} castShadow receiveShadow />
        {g.levres.map((x, i) => (
          <mesh key={i} ref={(q) => (refs.current[i] = q)} geometry={x} material={m.col} castShadow />
        ))}
      </group>
      <mesh geometry={g.ventre} material={m.ventre} position={[0, OEUF[1], OEUF[2] + 0.2]} receiveShadow />
    </group>
  );
}

/** Film d'eau : une goutte bombée autour de l'organe mâle, puis une nappe qui couvre les deux organes. */
function FilmEau({ gouttes }) {
  const g = useMemo(() => {
    const goutte = new THREE.SphereGeometry(1, 64, 40, 0, Math.PI * 2, 0, Math.PI / 2);
    const nappe = goutte.clone();
    return { goutte, nappe };
  }, []);
  const m = useMemo(() => {
    const x = new THREE.MeshPhysicalMaterial({ color: '#9fd4ff', transparent: true, roughness: 0.02, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 });
    return { eau: retoucher(x, 'film-eau', (s) => {
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\nfloat frE = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.4);\ngl_FragColor.a = 0.10 + 0.62 * frE;');
    }) };
  }, []);
  useLiberer(g);
  useLiberer(m);
  const [a, b] = [useRef(), useRef()];
  useVers(gouttes === 1 ? 1 : 0, 3, (k) => {
    if (!a.current) return;
    a.current.visible = k > 0.01;
    a.current.scale.set(1.75 * k + 1e-3, 2.05 * k + 1e-3, 1.35 * k + 1e-3);
  });
  useVers(gouttes >= 2 ? gouttes - 1 : 0, 2.4, (k) => {
    if (!b.current) return;
    b.current.visible = k > 0.01;
    const q = Math.min(1, k);
    b.current.scale.set(1.8 + 3.0 * q, 2.0 * q + 0.42 * k + 1e-3, 1.3 + 0.75 * q);
    b.current.position.x = XM + (XM + XF) * -0.5 * 0 + q * ((XM + XF) / 2 - XM);
  });
  return (
    <>
      <mesh ref={a} geometry={g.goutte} material={m.eau} position={[XM, -0.06, 0.05]} renderOrder={8} />
      <mesh ref={b} geometry={g.nappe} material={m.eau} position={[0, -0.06, 0.1]} renderOrder={8} />
    </>
  );
}

const NB = 18;
/** Gamètes mâles : serrés dans l'organe, puis en nage dans l'eau, attirés vers le col. */
function Gametes({ gouttes, mur, dejaFaite }) {
  const { anime } = useAmbiance();
  const geo = useMemo(() => ({ g: antherozoide() }), []);
  const m = useMemo(() => ({ m: new THREE.MeshPhysicalMaterial({ color: '#ffd98a', roughness: 0.25, clearcoat: 1, emissive: '#d07a18', emissiveIntensity: 0.35 }) }), []);
  useLiberer(geo);
  useLiberer(m);
  const refs = useRef([]);
  const t = useRef({ mode: null, u: 0 });
  const parts = useMemo(() => {
    const r = alea(21);
    return Array.from({ length: NB }, (_, i) => {
      const a = i * 2.4;
      const h = (i + 0.5) / NB;
      return { nid: [Math.cos(a) * 0.36 * Math.sqrt(1 - (2 * h - 1) ** 2 * 0.6), 0.28 + 0.86 * h, Math.sin(a) * 0.36], ph: r() * 6.28, v: 0.75 + r() * 0.5, r: 0.5 + r() * 0.5, z: r() - 0.5, y: r() };
    });
  }, []);
  const mode = !mur || !gouttes ? 'nid' : gouttes === 1 ? 'goutte' : 'nage';
  const cible = useMemo(() => new THREE.Vector3(), []);
  const avant = useMemo(() => new THREE.Vector3(), []);
  const X = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  useFrame((_, dt) => {
    const e = t.current;
    if (e.mode !== mode) {
      e.u = e.mode === null && (dejaFaite || !anime) ? 60 : 0;
      e.mode = mode;
    }
    const pas = anime ? Math.min(dt, 0.05) * (TEMPS.vitesse ?? 1) : 0;
    e.u += pas;
    parts.forEach((p, i) => {
      const o = refs.current[i];
      if (!o) return;
      const w = TEMPS.value * p.v;
      const place = (u) => {
        if (mode === 'nid') return cible.set(XM + p.nid[0], -0.08 + p.nid[1], 0.05 + p.nid[2]);
        if (mode === 'goutte') return cible.set(XM + Math.cos(w * 0.7 + p.ph) * 1.25 * p.r, 1.35 + 0.35 * Math.sin(w * 0.9 + p.ph * 2) + 0.15 * p.y, 0.1 + Math.sin(w * 0.7 + p.ph) * 0.95 * p.r);
        // Nage vers le col : une file large, puis un seul gamète descend jusqu'à l'oosphère.
        const s = Math.min(1, Math.max(0, (u - 0.25 * i) / (6.5 / p.v)));
        const k = lisse(0, 1, s);
        const x = XM + (XF - XM) * k;
        const y = 1.45 + 0.42 * Math.sin(Math.PI * k) * (0.4 + p.y * 0.5) + 0.12 * Math.sin(w * 2 + p.ph);
        cible.set(x, y, 0.2 + p.z * 1.5 * Math.sin(Math.PI * Math.min(1, k * 1.02)) + 0.1 * Math.cos(w * 2.3 + p.ph));
        if (s >= 1) {
          const v = u - 0.25 * i - 6.5 / p.v;
          if (i === 0) {
            const d = lisse(0, 3.2, v);
            cible.set(XF + 0.03 * Math.sin(w * 3), 1.5 - (1.5 - (OEUF[1] + 0.36)) * d, 0.1 + 0.05 * d);
          } else cible.set(XF + Math.cos(w * 0.8 + p.ph) * (0.5 + 0.45 * p.r), 1.75 + 0.18 * Math.sin(w + p.ph), 0.1 + Math.sin(w * 0.8 + p.ph) * (0.4 + 0.35 * p.r));
        }
        return cible;
      };
      place(e.u);
      const f = anime && e.u < 59 ? 1 - Math.exp(-Math.min(dt, 0.05) * 5) : 1;
      avant.copy(o.position);
      o.position.lerp(cible, f);
      const dir = avant.subVectors(o.position, avant);
      if (mode !== 'nid' && dir.lengthSq() > 1e-8) {
        q.setFromUnitVectors(X, dir.normalize());
        o.quaternion.slerp(q, 0.12);
      }
      o.children[0].rotation.x = mode === 'nid' ? p.ph : w * 7;
      // Le gamète arrivé dans l'oosphère fusionne avec elle.
      const fin = mode === 'nage' && i === 0 ? lisse(3.2, 4.2, e.u - 6.5 / p.v) : 0;
      o.scale.setScalar((mode === 'nid' ? 0.36 : 0.52) * (1 - fin) + 1e-4);
    });
  });
  return parts.map((p, i) => (
    <group key={i} ref={(x) => (refs.current[i] = x)}>
      <mesh geometry={geo.g} material={m.m} castShadow renderOrder={4} />
    </group>
  ));
}
/** Oosphère, puis cellule-œuf qui se divise. */
function Oosphere({ faite, cellules }) {
  const g = useMemo(() => ({ c: peindre(bosseler(new THREE.IcosahedronGeometry(0.5, 20), 0.015, 3, 4), (x, y, z) => new THREE.Color('#f7d98a').lerp(new THREE.Color('#e08a5a'), fbm3(x * 7, y * 7, z * 7))) }), []);
  const m = useMemo(() => ({ c: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.9, transparent: true, opacity: 0.8 }), n: new THREE.MeshPhysicalMaterial({ color: '#8e3f8c', roughness: 0.35, emissive: '#8e3f8c', emissiveIntensity: 0.3 }), b: membrane('#ffe9a8', { force: 0.9, fond: 0.04 }) }), []);
  useLiberer(g);
  useLiberer(m);
  const [n2, coque] = [useRef(), useRef()];
  useVers(faite ? 1 : 0, 0.28, (k) => {
    const v = lisse(0.72, 0.98, k); // le noyau mâle arrive après la descente du gamète
    if (n2.current) {
      n2.current.position.set(0.02, 0.36 - 0.24 * v, 0.26);
      n2.current.scale.setScalar(0.085 * lisse(0.7, 0.78, k) + 1e-4);
    }
    coque.current?.scale.setScalar(0.5 + 0.09 * v);
  });
  if (cellules > 1)
    return (
      <group position={OEUF}>
        <Division cellules={cellules} rayon={0.55} couleur="#f2c47a" noyau="#8e3f8c" />
      </group>
    );
  return (
    <group position={OEUF}>
      <mesh geometry={g.c} material={m.c} castShadow renderOrder={3} />
      <mesh material={m.n} position={[0, 0.02, 0.22]} scale={0.15} renderOrder={2}>
        <sphereGeometry args={[1, 28, 20]} />
      </mesh>
      <mesh ref={n2} material={m.n} renderOrder={2}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      <mesh ref={coque} material={m.b} renderOrder={6}>
        <sphereGeometry args={[1, 40, 28]} />
      </mesh>
    </group>
  );
}
function Rhizoides() {
  const g = useMemo(() => {
    const r = alea(14);
    return { g: mergeSimple([-3.75, -3.45, -3.2, 3.7, 4.1, 4.5].map((x, i) => tube([[x, -0.1, -0.6 + 0.3 * (i % 3)], [x + 0.1, 0.7, -0.5 + 0.2 * r()], [x + (r() - 0.5) * 0.8, 1.5, -0.4], [x + (r() - 0.5) * 1.4, 2.3 + r() * 0.5, -0.3]], 0.085, 0.05, 12, 30))) };
  }, []);
  useLiberer(g);
  return (
    <mesh geometry={g.g} castShadow>
      <meshPhysicalMaterial color="#d8ba84" transparent opacity={0.85} roughness={0.35} clearcoat={0.4} />
    </mesh>
  );
}
const LIEUX = { antheridie: [XM - 0.5, 0.9, 0.6], male: [XM + 0.1, 0.55, 0.45], archegone: [XF + 0.42, 1.0, 0.2], femelle: [XF + 0.12, -0.3, 0.6], rhizoide: [-3.3, 1.3, -0.4] };
export default function Fecondation3D({ f, choisi, calque }) {
  const { size } = useThree();
  const mur = mature(f);
  const faite = feconde(f);
  const d = f.fecondeLe === null ? 0 : age(f.jour, f.sol) - f.fecondeLe;
  const cellules = !faite || d < 1 ? 1 : d < 4 ? 2 : d < 8 ? 4 : 8;
  const ids = useMemo(() => {
    const l = ['antheridie', 'male', 'archegone', 'femelle', 'rhizoide'];
    if (size.width >= 600) return l;
    const rang = (id) => (id === choisi ? 0 : f.vus.includes(id) ? 2 : 1);
    return [...l].sort((a, b) => rang(a) - rang(b)).slice(0, 3);
  }, [size.width, choisi, f.vus]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      sortie.set(...LIEUX[id]);
      if (id === 'male' && f.gouttes === 1 && mur) sortie.set(XM + 0.5, 1.4, 0.6);
      if (id === 'male' && f.gouttes >= 2 && mur) sortie.set(XF - 0.4, 1.75, 0.5);
      return true;
    },
    [f.gouttes, mur],
  );
  const taille = mur ? 1 : 0.5;
  return (
    <>
      <FondFlou nom="sousbois" y={-6} />
      <hemisphereLight args={['#f4ffe0', '#56683a', 1.0]} />
      <directionalLight position={[-6, 11, 8]} intensity={2.7} color="#fff4dc" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-bias={-0.0006} />
      <directionalLight position={[7, 5, -8]} intensity={1.8} color="#d8f0ff" />
      <Tissu />
      <Rhizoides />
      <Antheridie ouvert={mur && f.gouttes > 0} taille={taille} />
      <Archegone ouvert={mur && f.gouttes > 0} taille={taille} />
      <Oosphere faite={faite} cellules={cellules} />
      {mur && <Gametes gouttes={f.gouttes} mur={mur} dejaFaite={faite} />}
      <FilmEau gouttes={f.gouttes} />
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
