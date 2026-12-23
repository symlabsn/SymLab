'use client';
// L'étal de la vendeuse d'arachides : les boîtes ont exactement les dimensions du prisme de
// l'élève, la boîte ouverte se remplit de graines. 1 cm réel = 0,05 unité de la scène.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { nf } from '@/lab-engine/models/figures/modele';
import * as P from '@/lab-engine/models/prisme/modele';
import { Etiquette, Exterieur, avecVent } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { MurEnceinte } from '../svt3d/objets';
import { bois, repeter } from '../svt3d/textures';
import { Poutre, useAnime } from '../figures/Objets3D';
import { graine, imprimer, kraft } from './carton';

const U = 0.05;
const TABLE = 3.75;
const coul = new THREE.Color();
const BRUNS = ['#a5562c', '#b9683a', '#8f4622', '#c27a48', '#9c5230'];

/** Graines posées aux positions données (cm), orientées au hasard. */
function Graines({ places, taille = 1 }) {
  const ref = useRef();
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 }), []);
  useEffect(() => {
    const h = alea(17);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    places.forEach(([x, y, z], i) => {
      q.setFromEuler(new THREE.Euler(h() * 3, h() * 6, 1 + h()));
      ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3().setScalar(taille * (0.85 + h() * 0.3))));
      ref.current.setColorAt(i, coul.set(BRUNS[Math.floor(h() * BRUNS.length)]));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [places, taille]);
  return <instancedMesh key={places.length} ref={ref} args={[graine(), mat, places.length]} castShadow receiveShadow />;
}

const dedans = (S, x, y, marge) =>
  S.every((u, i) => {
    const v = S[(i + 1) % S.length];
    const l = Math.hypot(v.x - u.x, v.y - u.y);
    return ((v.x - u.x) * (y - u.y) - (v.y - u.y) * (x - u.x)) / l > marge;
  });

/** Boîte ouverte : fond et parois, graines qui montent, filet de graines qui tombe. */
function BoiteOuverte({ S, h, mat, etiquette, ...props }) {
  const niveau = useRef();
  const chute = useRef();
  const n = S.length;
  const xs = S.map((u) => u.x);
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  const ym = Math.max(...S.map((u) => u.y));
  const c = { x: S.reduce((s, u) => s + u.x, 0) / n, y: S.reduce((s, u) => s + u.y, 0) / n };
  const places = useMemo(() => {
    const g = alea(5);
    const l = [];
    for (let i = 0; i < 6000 && l.length < 420; i++) {
      const x = x0 + g() * (x1 - x0);
      const y = g() * ym;
      if (dedans(S, x, y, 0.5)) l.push([x, -0.5 + g() * 0.8, -y]);
    }
    return l;
  }, [S, x0, x1, ym]);
  const fond = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(S.map((u) => new THREE.Vector2(u.x, u.y)))).rotateX(-Math.PI / 2), [S]);
  const filet = useMemo(() => {
    const g = alea(9);
    return Array.from({ length: 46 }, (_, i) => ({ p: i / 46, x: (g() - 0.5) * 1.6, z: (g() - 0.5) * 1.6, r: g() * 6 }));
  }, []);
  const manche = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6b4526', roughness: 0.7 }), []);
  const outil = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    // Une boîte se remplit en 7 secondes, puis reste pleine 4 secondes.
    const k = t ? Math.min(1, (t % 11) / 7) : 1;
    const y = 0.4 + (h - 1) * k;
    if (niveau.current) niveau.current.position.y = y;
    if (chute.current) {
      chute.current.visible = k < 1;
      filet.forEach((f, i) => {
        const q = (f.p + t * 1.7) % 1;
        const haut = h + 13;
        outil.position.set(c.x + f.x * (0.4 + q * 0.6), haut - (haut - y) * q * q, -c.y + f.z * (0.4 + q * 0.6));
        outil.rotation.set(f.r + t * 5, f.r, t * 4);
        outil.updateMatrix();
        chute.current.setMatrixAt(i, outil.matrix);
      });
      chute.current.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group {...props}>
      <mesh geometry={fond} material={mat} position={[0, 0.1, 0]} receiveShadow />
      {S.map((u, i) => {
        const v = S[(i + 1) % n];
        const l = Math.hypot(v.x - u.x, v.y - u.y);
        return (
          <mesh key={i} position={[(u.x + v.x) / 2, h / 2, -(u.y + v.y) / 2]} rotation={[0, Math.atan2(v.y - u.y, v.x - u.x), 0]} material={mat} castShadow receiveShadow>
            <boxGeometry args={[l, h, 0.18]} />
          </mesh>
        );
      })}
      {etiquette}
      <group ref={niveau}>
        <Graines places={places} />
        <mesh geometry={fond} position={[0, -0.5, 0]} scale={0.98}>
          <meshStandardMaterial color="#6d3519" roughness={0.9} />
        </mesh>
      </group>
      <instancedMesh ref={chute} args={[graine(), undefined, 46]} frustumCulled={false} castShadow>
        <meshStandardMaterial color="#b0622f" roughness={0.6} />
      </instancedMesh>
      {/* La louche qui verse. */}
      <group position={[c.x + 2.4, h + 14.2, -c.y]} rotation={[0, 0, 0.75]}>
        <mesh castShadow>
          <sphereGeometry args={[3, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color="#b9c0c6" metalness={0.85} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <Poutre a={[c.x + 2.6, h + 14.4, -c.y - 2.6]} b={[7.4 + x0, 29, -24]} l={0.8} h={0.8} rond mat={manche} />
    </group>
  );
}

/** Calebasse ou cuvette remplie de graines en tas. */
function Tas({ rayon = 14, haut = 7, couleur = '#c08b4a', emaille = false, ...props }) {
  const places = useMemo(() => {
    const g = alea(23 + rayon);
    return Array.from({ length: 900 }, () => {
      const a = g() * Math.PI * 2;
      const r = Math.sqrt(g()) * rayon * 0.93;
      return [Math.cos(a) * r, haut * 0.82 + (1 - (r / rayon) ** 2) * haut * 0.75, Math.sin(a) * r];
    });
  }, [rayon, haut]);
  const profil = useMemo(() => {
    const l = [];
    for (let i = 0; i <= 14; i++) {
      const t = (i / 14) * (Math.PI / 2);
      l.push(new THREE.Vector2(rayon * (0.35 + 0.65 * Math.sin(t)), haut * (1 - Math.cos(t))));
    }
    return new THREE.LatheGeometry([new THREE.Vector2(0, 0), ...l], 48);
  }, [rayon, haut]);
  return (
    <group {...props}>
      <mesh geometry={profil} castShadow receiveShadow>
        <meshPhysicalMaterial color={couleur} roughness={emaille ? 0.2 : 0.65} clearcoat={emaille ? 0.8 : 0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, haut * 0.8, 0]} scale={[1, (haut * 0.72) / rayon, 1]}>
        <sphereGeometry args={[rayon * 0.93, 36, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#8a4724" roughness={0.9} />
      </mesh>
      <Graines places={places} />
    </group>
  );
}

function Toit() {
  const mat = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 64;
    const x = c.getContext('2d');
    for (let i = 0; i < 16; i++) {
      x.fillStyle = ['#d8a31c', '#1f5fa8', '#f3ead2', '#b3261e'][i % 4];
      x.fillRect(i * 64, 0, 64, 64);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return avecVent(new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, side: THREE.DoubleSide }), 0.03, 'etal');
  }, []);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(9.4, 5.4, 40, 20);
    const p = g.attributes.position;
    const s = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      s[i] = 1;
      p.setZ(i, -0.28 * Math.cos((p.getX(i) / 9.4) * Math.PI) * Math.cos((p.getY(i) / 5.4) * Math.PI));
    }
    g.setAttribute('aSouple', new THREE.BufferAttribute(s, 1));
    g.computeVertexNormals();
    return g.rotateX(-Math.PI / 2 + 0.09);
  }, []);
  return <mesh geometry={geo} material={mat} position={[0, 10.1, -0.5]} castShadow />;
}

export default function Etal({ p, r }) {
  const S = useMemo(() => P.polygone({ base: p.base, a: p.a, b: p.b }), [p.base, p.a, p.b]);
  const xs = S.map((u) => u.x);
  const [x0, large] = [Math.min(...xs), Math.max(...xs) - Math.min(...xs)];
  const prof = Math.max(...S.map((u) => u.y));
  const mats = useMemo(
    () => ({
      carton: new THREE.MeshStandardMaterial({ ...repeter(kraft(), 0.12, 0.12), roughness: 0.92, side: THREE.DoubleSide }),
      planche: new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 0.5, 2.4), roughness: 0.8 }),
      pied: new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.3, 2), roughness: 0.85 }),
    }),
    [],
  );
  const boite = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(S.map((u) => new THREE.Vector2(u.x, u.y))), { depth: p.h, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.04, bevelSegments: 2 });
    return g.rotateX(-Math.PI / 2);
  }, [S, p.h]);
  const masse = P.masseArachides(r.volume);
  const image = useMemo(() => imprimer(p.a, p.h, [`${masse} g`, `${nf(r.volume)} cm³`]), [p.a, p.h, masse, r.volume]);
  useEffect(() => () => image.dispose(), [image]);
  const matImage = useMemo(() => new THREE.MeshPhysicalMaterial({ map: image, roughness: 0.42, clearcoat: 0.25 }), [image]);
  const etiquette = (
    <mesh position={[p.a / 2, p.h / 2, 0.14]} material={matImage}>
      <planeGeometry args={[p.a * 0.94, p.h * 0.96]} />
    </mesh>
  );
  // Rangées de boîtes : autant qu'il en tient à gauche de la boîte ouverte.
  const pas = large + 1.2;
  const range = Math.max(2, Math.min(6, Math.floor(58 / pas)));
  const places = [];
  for (let j = 0; j < 2; j++) for (let i = 0; i < range; i++) places.push([-8 - (i + 1) * pas, 0, 14 - j * (prof + 1.6)]);
  for (let i = 0; i < Math.max(1, range - 2); i++) places.push([-8 - (i + 1.5) * pas, p.h + 0.12, 14 - prof - 1.6]);
  return (
    <>
      <Exterieur etendueOmbres={11} soleil={[-0.35, 0.6, 0.72]} />
      <MurEnceinte longueur={60} hauteur={9} position={[0, 0, -16]} />
      <Neem position={[-9, 0, -10]} scale={3.2} />
      {[[-4.4, 2], [4.4, 2], [-4.4, -2.9], [4.4, -2.9]].map(([x, z]) => (
        <Poutre key={`${x}${z}`} a={[x, 0, z]} b={[x, z > 0 ? 9.75 : 10.35, z]} l={0.22} h={0.22} rond mat={mats.pied} />
      ))}
      <Toit />
      <Habitant qui="femme" allure={1} pose="laver" taille={5} position={[2.1, 0, -2.3]} rotation={[0, -Math.PI / 2, 0]} />
      <group position={[0, TABLE, 0]}>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[0, -0.09, 1.35 - i * 0.56]} rotation={[0, Math.PI / 2, 0]} material={mats.planche} castShadow receiveShadow>
            <boxGeometry args={[0.54, 0.16, 8.9]} />
          </mesh>
        ))}
        {[-4, 4].map((x) => [-1.4, 1.3].map((z) => <Poutre key={`${x}${z}`} a={[x, -TABLE, z]} b={[x, -0.15, z]} l={0.24} h={0.24} mat={mats.pied} />))}
        <group scale={U}>
          {places.map((q, i) => (
            <group key={i} position={[q[0] - x0, q[1], q[2]]} rotation={[0, ((i * 37) % 7) * 0.012 - 0.04, 0]}>
              <mesh geometry={boite} material={mats.carton} castShadow receiveShadow />
              {etiquette}
            </group>
          ))}
          <BoiteOuverte S={S} h={p.h} mat={mats.carton} etiquette={etiquette} position={[2 - x0, 0, 14]} />
          <Tas position={[50, 0, 4]} rayon={17} haut={8} />
          <Tas position={[66, 0, -14]} rayon={13} haut={9} couleur="#e9eef2" emaille />
        </group>
        <Etiquette position={[-2.3, -0.25, 1.75]} variante="fg-aire">
          {`${nf(r.volume)} cm³ : environ ${masse} g d’arachides`}
        </Etiquette>
      </group>
    </>
  );
}
