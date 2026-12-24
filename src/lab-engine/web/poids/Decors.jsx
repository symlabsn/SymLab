'use client';
// Décors des lieux où l'on pèse : banquise, Lune, Mars, nuages de Jupiter, cabine sans fenêtre.
// Tout est calculé sur place (reliefs, ciels, bandes de nuages) ; Dakar est la salle de classe.
import { useMemo } from 'react';
import * as THREE from 'three';
import { EnvironnementCalcule, Particules, Soleil } from '../svt3d/Ambiance';
import { alea, fbm2, lisse, perlin2 } from '../svt3d/bruit';
import { rocher, terrain } from '../svt3d/geometrie';
import { fabriquer, repeter, rgb, sol, tole } from '../svt3d/textures';

const SOL = -2.6;
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
/** Ciel : dégradé vertical, d'un horizon à un zénith. */
function useCiel(zenith, horizon) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 256;
    const g = c.getContext('2d');
    const d = g.createLinearGradient(0, 0, 0, 256);
    d.addColorStop(0, zenith);
    d.addColorStop(0.32, zenith);
    d.addColorStop(0.5, horizon);
    d.addColorStop(1, horizon);
    g.fillStyle = d;
    g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [zenith, horizon]);
}
function Ciel({ zenith, horizon }) {
  const t = useCiel(zenith, horizon);
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[180, 32, 20]} />
      <meshBasicMaterial map={t} side={THREE.BackSide} depthWrite={false} fog={false} toneMapped={false} />
    </mesh>
  );
}
const lointain = (x, z) => lisse(9, 26, Math.hypot(x, z));
const SOLS = {
  pole: (x, z) => fbm2(x * 0.16, z * 0.16, { octaves: 3 }) * 0.5 * (0.25 + lointain(x, z)) + Math.max(0, perlin2(x * 0.09 + 5, z * 0.09)) * 7 * lointain(x, z),
  mars: (x, z) => fbm2(x * 0.2, z * 0.2, { octaves: 4 }) * 0.45 * (0.3 + lointain(x, z)) + Math.max(0, perlin2(x * 0.06 + 2, z * 0.06 + 1)) * 13 * lointain(x, z),
  lune: null,
};
/** Relief lunaire : cratères ronds à bord relevé. */
const CRATERES = (() => {
  const r = alea(11);
  const l = [];
  while (l.length < 46) {
    const [x, z, q] = [(r() - 0.5) * 76, (r() - 0.62) * 76, 0.5 + r() ** 3 * 5.5];
    if (Math.hypot(x, z - 3) > q * 1.7 + 4) l.push([x, z, q]);
  }
  return l;
})();
SOLS.lune = (x, z) => {
  let h = fbm2(x * 0.25, z * 0.25, { octaves: 4 }) * 0.22 + Math.max(0, perlin2(x * 0.05 + 7, z * 0.05)) * 9 * lointain(x, z);
  for (const [a, b, q] of CRATERES) {
    const d = Math.hypot(x - a, z - b) / q;
    if (d < 1.7) h += q * 0.2 * (d < 1 ? d * d * 1.35 - 1 : 0.35 * (1 - (d - 1) / 0.7) ** 2);
  }
  return h;
};
function Terrain({ lieu, texture, couleur, relief = 1, rug = 1 }) {
  const geo = useMemo(() => terrain({ l: 80, p: 80, seg: 110, relief: SOLS[lieu], repetition: 22 }), [lieu]);
  const tex = useMemo(() => sol(texture), [texture]);
  return (
    <mesh geometry={geo} position={[0, SOL, 0]} receiveShadow>
      <meshStandardMaterial normalMap={tex.normalMap} normalScale={[relief, relief]} color={couleur} roughness={rug} />
    </mesh>
  );
}
function Rochers({ lieu, nombre, couleur, graine, taille = 1, glace = false }) {
  const blocs = useMemo(() => {
    const r = alea(graine);
    const geos = [1, 2, 3].map((k) => rocher(1, graine + k, { aplati: glace ? 1.1 : 0.7, detail: 2, rugosite: glace ? 0.22 : 0.34 }));
    return Array.from({ length: nombre }, () => {
      const [a, d] = [r() * Math.PI * 2, 5 + r() ** 1.4 * 24];
      const [x, z] = [Math.cos(a) * d, Math.sin(a) * d - 3];
      const t = (0.16 + r() ** 3 * 1.3) * taille;
      return { x, z, t, y: SOL + SOLS[lieu](x, z), a: r() * 6, geo: geos[Math.floor(r() * 3)] };
    }).filter((b) => !(Math.abs(b.x) < 4 && b.z > -3));
  }, [lieu, nombre, graine, taille, glace]);
  const tex = useMemo(() => sol('basalte'), []);
  return blocs.map((b, i) => (
    <mesh key={i} geometry={b.geo} position={[b.x, b.y, b.z]} rotation={[0, b.a, 0]} scale={b.t} castShadow receiveShadow>
      {glace ? <meshPhysicalMaterial color="#cfeafa" roughness={0.18} clearcoat={0.8} /> : <meshStandardMaterial normalMap={tex.normalMap} color={couleur} roughness={0.95} />}
    </mesh>
  ));
}
/** Table de campagne en aluminium, posée sur le sol du lieu. */
function TableCampagne() {
  const tex = useMemo(() => repeter(tole(), 3, 2), []);
  return (
    <>
      <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[8.6, 0.16, 4]} />
        <meshStandardMaterial normalMap={tex.normalMap} color="#aab2bb" metalness={0.55} roughness={0.42} normalScale={[0.25, 0.25]} />
      </mesh>
      {[[-4, -1.7], [4, -1.7], [-4, 1.7], [4, 1.7]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, -1.45, z]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 2.7, 14]} />
          <meshStandardMaterial color="#7c858f" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}
    </>
  );
}
function Etoiles() {
  const pos = useMemo(() => {
    const r = alea(4);
    const p = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const [a, y] = [r() * Math.PI * 2, r()];
      const q = Math.sqrt(1 - y * y);
      p.set([Math.cos(a) * q * 150, y * 150 - 4, Math.sin(a) * q * 150], i * 3);
    }
    return p;
  }, []);
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.6} sizeAttenuation={false} color="#ffffff" fog={false} />
    </points>
  );
}
function ClairDeTerre() {
  const tex = useMemo(
    () =>
      fabriquer('terre-vue', (u, v, o) => {
        const a = u * Math.PI * 2;
        const n = fbm2(Math.cos(a) * 1.6 + 3, Math.sin(a) * 1.6 + v * 4, { octaves: 5 });
        const nu = fbm2(Math.cos(a) * 2.6 + 9, Math.sin(a) * 2.6 + v * 9, { octaves: 5 });
        const c = n > 0.08 ? mix(rgb('#4f7a3c'), rgb('#b08a4e'), lisse(0.1, 0.45, n)) : mix(rgb('#0f3f86'), rgb('#1c62b5'), lisse(-0.5, 0.08, n));
        o.c = mix(c, [1, 1, 1], Math.max(lisse(0.05, 0.4, nu), lisse(0.42, 0.48, Math.abs(v - 0.5))) * 0.9);
        o.h = 0.5;
        o.r = 0.7;
      }),
    [],
  );
  return (
    <mesh position={[-13, 15, -46]} rotation={[0.2, 1.2, 0.35]}>
      <sphereGeometry args={[3.2, 48, 32]} />
      <meshStandardMaterial map={tex.map} roughness={0.8} fog={false} emissive="#ffffff" emissiveMap={tex.map} emissiveIntensity={0.18} />
    </mesh>
  );
}
function Jupiter() {
  const tex = useMemo(
    () =>
      fabriquer(
        'jupiter-bandes',
        (u, v, o) => {
          const a = u * Math.PI * 2;
          const [cx, cz] = [Math.cos(a), Math.sin(a)];
          const t = fbm2(cx * 3 + v * 2, cz * 3 + v * 14, { octaves: 5 });
          const b = Math.sin(v * 62 + t * 3.4) * 0.5 + Math.sin(v * 23 + t * 2) * 0.5;
          const c = b > 0 ? mix(rgb('#e8d3b0'), rgb('#f8efdc'), b) : mix(rgb('#d9a874'), rgb('#9c5f38'), -b);
          o.c = mix(c, rgb('#f6e6cc'), lisse(0.25, 0.6, t) * 0.6);
          o.h = 0.5;
          o.r = 1;
        },
        { largeur: 1024, hauteur: 512 },
      ),
    [],
  );
  const grille = useMemo(() => repeter(tole(), 8, 8), []);
  return (
    <>
      <mesh frustumCulled={false} renderOrder={-10} rotation={[0.05, 0.6, 0.06]}>
        <sphereGeometry args={[150, 48, 32]} />
        <meshBasicMaterial map={tex.map} side={THREE.BackSide} depthWrite={false} fog={false} toneMapped={false} />
      </mesh>
      {/* plate-forme imaginée : Jupiter n'a pas de sol */}
      <mesh position={[0, SOL - 0.2, 0]} receiveShadow>
        <cylinderGeometry args={[8.5, 8, 0.5, 64]} />
        <meshStandardMaterial normalMap={grille.normalMap} color="#8c8478" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, SOL + 1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8.2, 0.06, 10, 90]} />
        <meshStandardMaterial color="#d8b24a" metalness={0.4} roughness={0.4} />
      </mesh>
      {Array.from({ length: 28 }, (_, i) => (
        <mesh key={i} position={[8.2 * Math.cos((i / 28) * Math.PI * 2), SOL + 0.8, 8.2 * Math.sin((i / 28) * Math.PI * 2)]}>
          <cylinderGeometry args={[0.045, 0.045, 1.6, 8]} />
          <meshStandardMaterial color="#d8b24a" metalness={0.4} roughness={0.4} />
        </mesh>
      ))}
    </>
  );
}
function Cabine() {
  const tex = useMemo(() => repeter(tole(), 6, 3), []);
  return (
    <>
      <color attach="background" args={['#1b2027']} />
      <mesh position={[0, 1.6, 0]} receiveShadow>
        <boxGeometry args={[15, 8.8, 13]} />
        <meshStandardMaterial normalMap={tex.normalMap} color="#8c96a3" side={THREE.BackSide} metalness={0.35} roughness={0.55} />
      </mesh>
      {[-3, 3].map((x) => (
        <mesh key={x} position={[x, 5.9, -1]}>
          <boxGeometry args={[2.6, 0.06, 0.5]} />
          <meshBasicMaterial color="#fffbe8" toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}
const neige = {
  init(_i, p, r, debut) {
    p.x = (r() - 0.5) * 22;
    p.z = (r() - 0.5) * 16 - 2;
    p.y = debut ? r() * 9 - 2.5 : 6.5;
    p.vx = 0.5 + r() * 0.6;
    p.vy = -(0.5 + r() * 0.5);
  },
  maj(p, dt) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    return p.y > SOL && p.x < 12;
  },
};
const DIRS = { pole: [-0.7, 0.28, 0.5], lune: [-0.75, 0.42, 0.45], mars: [-0.55, 0.55, 0.5], jupiter: [-0.5, 0.6, 0.6], cache: [-0.35, 0.85, 0.5] };

export default function Decor({ lieu }) {
  return (
    <>
      <EnvironnementCalcule type="salle" intensite={{ lune: 0.22, cache: 0.5 }[lieu] ?? 0.6} />
      <Soleil direction={DIRS[lieu]} etendue={6} intensite={{ lune: 4.4, pole: 2.6, mars: 2.7, jupiter: 2.4, cache: 1.9 }[lieu]} couleur={{ mars: '#ffdcb8', jupiter: '#ffe9c9', pole: '#fff1dd', lune: '#ffffff', cache: '#fff6e8' }[lieu]} />
      <hemisphereLight args={{ pole: ['#d5e9ff', '#dcebf5', 0.8], lune: ['#26303f', '#4a4a4a', 0.25], mars: ['#e8b78c', '#7c3d20', 0.55], jupiter: ['#fff0d8', '#b98a5c', 0.6], cache: ['#dfe8f3', '#59606a', 0.4] }[lieu]} />
      {lieu === 'pole' && (
        <>
          <Ciel zenith="#6fa7d9" horizon="#eaf3f8" />
          <fog attach="fog" args={['#e4eff6', 16, 60]} />
          <Terrain lieu="pole" texture="sable" couleur="#f1f8fc" relief={0.5} rug={0.6} />
          <Rochers lieu="pole" nombre={26} graine={5} taille={1.3} glace />
          <Particules nombre={260} taille={0.07} init={neige.init} maj={neige.maj} opacite={0.9} />
        </>
      )}
      {lieu === 'lune' && (
        <>
          <color attach="background" args={['#020308']} />
          <Etoiles />
          <ClairDeTerre />
          <Terrain lieu="lune" texture="boue" couleur="#8f8f90" relief={0.8} />
          <Rochers lieu="lune" nombre={30} graine={8} couleur="#7d7d7f" taille={0.75} />
        </>
      )}
      {lieu === 'mars' && (
        <>
          <Ciel zenith="#c79a6c" horizon="#e7c49b" />
          <fog attach="fog" args={['#dfb98e', 14, 62]} />
          <Terrain lieu="mars" texture="laterite" couleur="#b8623a" relief={1.1} />
          <Rochers lieu="mars" nombre={60} graine={3} couleur="#8a4a2e" />
        </>
      )}
      {lieu === 'jupiter' && <Jupiter />}
      {lieu === 'cache' && <Cabine />}
      <TableCampagne />
    </>
  );
}
