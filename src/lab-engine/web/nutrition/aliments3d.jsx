'use client';
// Les aliments d'une journée, modelés à leur vraie taille (mètres) : céréales en grains, poisson,
// brochette, œufs, fruits, légumes, boissons. `n` : nombre de portions ; `servi` : dans le plat
// commun, sans récipient. Tout est calculé, rien n'est une image.
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { corps, revolution } from '../svt3d/geometrie';
import { TilapiaNageur } from '../svt3d/locomotion';
import { formeGraine } from '../svt3d/semis';
import { materiauLiquide, materiauVerre } from '../svt3d/verrerie';

const cache = new Map();
const unique = (cle, faire) => {
  if (!cache.has(cle)) cache.set(cle, faire());
  return cache.get(cle);
};
const C = new THREE.Color();
const C2 = new THREE.Color();
/** Couleur par sommet : f(x, y, z) renvoie une couleur. */
function teindre(g, f) {
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const c = f(p.getX(i), p.getY(i), p.getZ(i));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
/** Boule déformée : f(direction) renvoie la distance au centre selon chaque axe. */
function boule(f, seg = 40) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(v.fromBufferAttribute(p, i)));
  g.computeVertexNormals();
  return g;
}
const mat = (cle, o) => unique(`m-${cle}`, () => new THREE.MeshPhysicalMaterial(o));

// ——— Récipients ——————————————————————————————————————————————————————————————————————————————

const profilBol = (R, h) => [[0.001, 0.004], [R * 0.45, 0.004], [R * 0.5, 0], [R * 0.52, 0.006], [R * 0.86, h * 0.5], [R, h], [R + 0.003, h + 0.002], [R - 0.002, h + 0.001], [R * 0.83, h * 0.52], [R * 0.45, 0.011], [0.001, 0.01]];
/** Bol émaillé : blanc, bord bleu. */
export function Bol({ R = 0.09, h = 0.055, couleur = '#f4f5f2', bord = '#1f55a5' }) {
  const g = useMemo(() => revolution(profilBol(R, h), 56), [R, h]);
  return (
    <>
      <mesh geometry={g} castShadow receiveShadow>
        <meshPhysicalMaterial color={couleur} roughness={0.22} clearcoat={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, h + 0.001, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[R + 0.0005, 0.0026, 8, 64]} />
        <meshPhysicalMaterial color={bord} roughness={0.25} clearcoat={0.8} />
      </mesh>
    </>
  );
}
/** Demi-calebasse séchée. */
export function Calebasse({ R = 0.1, h = 0.065 }) {
  const g = useMemo(() => teindre(revolution(profilBol(R, h), 56), (x, y, z) => C.set('#b9833f').lerp(C2.set('#7a4c1f'), 0.45 + 0.5 * fbm3(x * 40, y * 60, z * 40))), [R, h]);
  return (
    <mesh geometry={g} castShadow receiveShadow material={mat('calebasse', { vertexColors: true, roughness: 0.5, clearcoat: 0.25, side: THREE.DoubleSide })} />
  );
}
export function Assiette({ R = 0.11, couleur = '#f6f6f3' }) {
  const g = useMemo(() => revolution([[0.001, 0.003], [R * 0.6, 0.003], [R * 0.66, 0.006], [R, 0.017], [R, 0.02], [R * 0.66, 0.0095], [R * 0.6, 0.007], [0.001, 0.007]], 64), [R]);
  return (
    <mesh geometry={g} castShadow receiveShadow>
      <meshPhysicalMaterial color={couleur} roughness={0.18} clearcoat={0.9} side={THREE.DoubleSide} />
    </mesh>
  );
}

// ——— Tas de grains ———————————————————————————————————————————————————————————————————————————

/** Tas bombé couvert de grains : `R` rayon, `h` hauteur, `nombre` grains, `teintes` mêlées. */
function Tas({ cle, R, h, y = 0, nombre, geo, matiere, teintes, fond, taille = [0.9, 1.15], couche = 0.0012, dresse = 0.5, graine = 4 }) {
  const { qualite } = useAmbiance();
  const n = qualite === 'basse' ? Math.round(nombre * 0.45) : nombre;
  const ref = useRef();
  const hauteur = (r) => h * Math.max(0, 1 - (r / R) ** 2.4);
  useLayoutEffect(() => {
    const r = alea(graine);
    const M = new THREE.Matrix4();
    const Q = new THREE.Quaternion();
    const E = new THREE.Euler();
    const P = new THREE.Vector3();
    const S = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const d = Math.sqrt((i + 0.5) / n) * R * 0.985;
      const a = i * 2.39996 + r() * 0.5;
      P.set(Math.cos(a) * d, y + h * Math.max(0, 1 - (d / R) ** 2.4) + couche * (0.2 + r() * 1.3), Math.sin(a) * d);
      Q.setFromEuler(E.set((r() - 0.5) * 2 * dresse, r() * 6.28, (r() - 0.5) * 2 * dresse));
      ref.current.setMatrixAt(i, M.compose(P, Q, S.setScalar(taille[0] + r() * (taille[1] - taille[0]))));
      ref.current.setColorAt(i, C.set(teintes[Math.floor(r() * teintes.length)]).multiplyScalar(0.9 + r() * 0.14));
    }
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
    ref.current.computeBoundingSphere();
  });
  const dome = useMemo(() => revolution(Array.from({ length: 14 }, (_, i) => [R * (1 - i / 13) + 1e-4, hauteur(R * (1 - i / 13))]), 40), [R, h]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <mesh geometry={dome} position={[0, y, 0]} receiveShadow castShadow>
        <meshStandardMaterial color={fond} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <instancedMesh key={`${cle}${n}`} ref={ref} args={[geo, matiere, n]} castShadow receiveShadow />
    </>
  );
}
const grainRiz = () => unique('riz', () => new THREE.CapsuleGeometry(0.0011, 0.0052, 2, 6).rotateZ(Math.PI / 2));
const grainMil = () => unique('mil', () => new THREE.SphereGeometry(0.0021, 6, 4));
const grainNiebe = () =>
  unique('niebe', () => {
    const v = new THREE.Vector3();
    const g = boule((d) => formeGraine(v.copy(d), 1.35).toArray(), 14);
    // Peau brun clair, œil sombre autour du hile.
    return teindre(g, (x, y, z) => (y < -0.0012 && Math.hypot(x, z) < 0.0021 ? C.set('#4a2a1c') : C.set('#c89a68')));
  });
const grainArachide = () => unique('arachide', () => boule((d) => [d.x * 0.0085, d.y * 0.0052 * (1 - 0.12 * d.x), d.z * 0.0054 * (1 - 0.12 * d.x)], 16));
const feuilleCuite = () =>
  unique('nebeday', () => {
    const g = new THREE.CircleGeometry(0.0085, 9);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 0.72, p.getY(i), Math.sin(p.getY(i) * 260) * 0.0016 + p.getX(i) ** 2 * 90);
    g.rotateX(-Math.PI / 2);
    g.computeVertexNormals();
    return g;
  });

const TAS = {
  riz: { geo: grainRiz, matiere: () => mat('riz', { color: '#ffffff', roughness: 0.42, clearcoat: 0.3 }), teintes: ['#fdfaf0', '#f6f0df', '#fffdf6'], fond: '#efe8d5', nombre: 900, couche: 0.0018 },
  mil: { geo: grainMil, matiere: () => mat('mil', { color: '#ffffff', roughness: 0.9 }), teintes: ['#b69a6e', '#a08256', '#c8ae82', '#8d7049'], fond: '#9d8057', nombre: 1300, couche: 0.001 },
  niebe: { geo: grainNiebe, matiere: () => mat('niebe', { vertexColors: true, roughness: 0.35, clearcoat: 0.5 }), teintes: ['#ffffff', '#f3dcc2', '#e6c49f'], fond: '#7a4e2e', nombre: 260, couche: 0.004, dresse: 1.4 },
  arachide: { geo: grainArachide, matiere: () => mat('arachide', { color: '#ffffff', roughness: 0.5, clearcoat: 0.2 }), teintes: ['#b5603a', '#a5502e', '#c98a56', '#d8b083'], fond: '#7d4427', nombre: 130, couche: 0.006, dresse: 1.2 },
  nebeday: { geo: feuilleCuite, matiere: () => mat('nebeday', { color: '#ffffff', roughness: 0.38, clearcoat: 0.45, side: THREE.DoubleSide }), teintes: ['#2f5a1f', '#3c6d28', '#264a1a', '#4b7d33'], fond: '#21401a', nombre: 420, couche: 0.004, dresse: 0.8 },
};
const TasDe = ({ de, R, h, y = 0, part = 1 }) => {
  const t = TAS[de];
  return <Tas cle={de} R={R} h={h} y={y} nombre={Math.round(t.nombre * part)} geo={t.geo()} matiere={t.matiere()} teintes={t.teintes} fond={t.fond} couche={t.couche} dresse={t.dresse} />;
};

// ——— Aliments à la pièce —————————————————————————————————————————————————————————————————————

/** Tiers de baguette : croûte grignée, mie au bout coupé. */
function Pain() {
  const g = useMemo(() => {
    const x = corps({ points: [[-0.1, 0.03, 0], [0, 0.034, 0], [0.09, 0.031, 0], [0.105, 0.03, 0]], rayons: (t) => (t < 0.02 ? [0.026, 0.024] : t > 0.86 ? [0.034 * Math.sqrt(Math.max(0.001, 1 - ((t - 0.86) / 0.14) ** 2)), 0.029 * Math.sqrt(Math.max(0.001, 1 - ((t - 0.86) / 0.14) ** 2))] : [0.034, 0.029]), segments: 70, radial: 36, forme: (a, t) => 1 - 0.14 * Math.max(0, Math.sin(a)) ** 6 * Math.max(0, Math.cos((t * 4.2 + Math.cos(a) * 0.55) * Math.PI * 2)) ** 6 });
    return teindre(x, (px, py, pz) => {
      const h = (py - 0.008) / 0.052;
      const n = fbm3(px * 60, py * 60, pz * 60);
      C.set('#e3b56a').lerp(C2.set('#a8601f'), Math.min(1, Math.max(0, h * 1.05 + n * 0.5)));
      const grigne = Math.max(0, Math.cos(((px + 0.1) / 0.205) * 4.2 * Math.PI * 2 + pz * 70)) ** 5 * (h > 0.72 ? 1 : 0);
      return C.lerp(C2.set('#f1d29a'), grigne * 0.75);
    });
  }, []);
  return (
    <group>
      <mesh geometry={g} castShadow receiveShadow material={mat('pain', { vertexColors: true, roughness: 0.72, clearcoat: 0.08 })} />
      <mesh position={[-0.1005, 0.03, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[1, 0.9, 1]}>
        <circleGeometry args={[0.0262, 30]} />
        <meshStandardMaterial color="#fbf0d5" roughness={1} />
      </mesh>
    </group>
  );
}
function Bouteille({ liquide, bouchon = '#c8202a', haut = 0.21, etiquette = '#ffffff', niveau = 0.72 }) {
  const verre = unique('verre', () => materiauVerre({ opacite: 0.14, bord: 0.6 }));
  const g = useMemo(() => {
    const p = [[0.001, 0.002], [0.026, 0], [0.029, 0.006], [0.029, haut * 0.55], [0.024, haut * 0.68], [0.0125, haut * 0.84], [0.0115, haut * 0.97], [0.013, haut * 0.98]];
    const lq = p.filter(([, y]) => y < haut * niveau).map(([r, y]) => [Math.max(0.001, r - 0.0018), y + 0.002]);
    return { v: revolution(p, 40), l: revolution([...lq, [lq.at(-1)[0] * 0.86, haut * niveau], [0.001, haut * niveau]], 36) };
  }, [haut, niveau]);
  return (
    <group>
      <mesh geometry={g.l} renderOrder={2} castShadow>
        <meshPhysicalMaterial color={liquide} roughness={0.08} clearcoat={1} transparent opacity={0.93} />
      </mesh>
      <mesh geometry={g.v} material={verre} renderOrder={6} />
      <mesh position={[0, haut * 0.3, 0]}>
        <cylinderGeometry args={[0.0296, 0.0296, haut * 0.24, 40, 1, true]} />
        <meshStandardMaterial color={etiquette} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, haut * 0.99, 0]} castShadow>
        <cylinderGeometry args={[0.0145, 0.0155, 0.013, 21]} />
        <meshStandardMaterial color={bouchon} roughness={0.35} metalness={0.4} />
      </mesh>
    </group>
  );
}
function Sucre() {
  return [[-0.012, 0.0075, 0, 0.2], [0.012, 0.0075, 0.004, -0.3]].map(([x, y, z, r], i) => (
    <mesh key={i} position={[x, y, z]} rotation={[0, r, 0]} castShadow receiveShadow material={mat('sucre', { color: '#ffffff', roughness: 0.6, sheen: 0.4 })}>
      <boxGeometry args={[0.02, 0.014, 0.014]} />
    </mesh>
  ));
}
/** Tilapia grillé, couché sur le flanc. */
function Poisson() {
  const griller = (m) => {
    if (!m || m.grille) return;
    m.grille = true;
    m.materiaux.forEach((x, i) => {
      x.color.set(i === 3 ? '#cfc6b4' : i ? '#8c5a30' : '#c98a4e');
      if (i === 0) x.roughness = 0.55;
    });
  };
  return (
    <group position={[0, 0.024, 0]} rotation={[-Math.PI / 2 + 0.05, 0, 0]} scale={0.86}>
      <TilapiaNageur fige onModele={griller} />
    </group>
  );
}
function Viande() {
  const g = useMemo(
    () =>
      [1, 2, 3].map((k) =>
        teindre(
          boule((d) => {
            const c = 1 + 0.2 * fbm3(d.x * 1.8 + k * 5, d.y * 1.8, d.z * 1.8);
            const q = (v) => Math.sign(v) * Math.abs(v) ** 0.62;
            return [q(d.x) * 0.0145 * c, q(d.y) * 0.013 * c, q(d.z) * 0.0155 * c];
          }, 28),
          (x, y, z) => C.set('#7c3d20').lerp(C2.set('#331509'), Math.max(0, Math.min(1, 0.35 + 1.6 * fbm3(x * 130 + k, y * 130, z * 130) + y * 14))),
        ),
      ),
    [],
  );
  const m = mat('viande', { vertexColors: true, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35 });
  return (
    <group position={[0, 0.013, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.0014, 0.0014, 0.21, 8]} />
        <meshStandardMaterial color="#c9a163" roughness={0.8} />
      </mesh>
      {[-0.058, -0.028, 0.004, 0.036, 0.066].map((x, i) => (i === 2 ? (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 0.55, 1]} castShadow>
          <sphereGeometry args={[0.014, 24, 14]} />
          <meshPhysicalMaterial color="#c9a4b8" roughness={0.35} clearcoat={0.5} />
        </mesh>
      ) : (
        <mesh key={x} geometry={g[i % 3]} material={m} position={[x, 0, 0]} rotation={[i * 1.3, 0, 0]} castShadow receiveShadow />
      )))}
    </group>
  );
}
const formeOeuf = (d, k = 1) => [d.x * 0.0285 * k * (d.x > 0 ? 1 : 0.86), d.y * 0.0215 * k * (1 - 0.1 * d.x), d.z * 0.0215 * k * (1 - 0.1 * d.x)];
/** Œuf dur écalé, coupé en deux : le blanc et le jaune. */
function Oeuf() {
  const g = useMemo(() => {
    const demi = boule((d) => formeOeuf(d), 40);
    const p = demi.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, 0);
    demi.computeVertexNormals();
    return { demi, jaune: boule((d) => [d.x * 0.0128, d.y * 0.0022, d.z * 0.0128], 28) };
  }, []);
  const blanc = mat('blanc-oeuf', { color: '#fdfbf3', roughness: 0.3, clearcoat: 0.6 });
  return [[-0.026, 0.004, 0.5], [0.027, -0.004, -0.4]].map(([x, z, r], i) => (
    <group key={i} position={[x, 0.0215, z]} rotation={[0.05, r, 0]}>
      <mesh geometry={g.demi} material={blanc} castShadow receiveShadow />
      <mesh geometry={g.jaune} position={[-0.001, 0.0003, 0]} material={mat('jaune', { color: '#f2a91c', roughness: 0.75 })} receiveShadow />
    </group>
  ));
}
function Tomate() {
  const g = useMemo(
    () =>
      boule((d) => {
        const a = Math.atan2(d.z, d.x);
        const r = 0.031 * (1 + 0.035 * Math.cos(a * 5) * (1 - Math.abs(d.y)));
        return [d.x * r, d.y * 0.026 - 0.005 * Math.exp(-(((1 - d.y) * 7) ** 2)), d.z * r];
      }, 44),
    [],
  );
  const s = useMemo(() => {
    const f = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const r = i % 2 ? 0.0035 : 0.015;
      f[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    const q = new THREE.ShapeGeometry(f);
    const p = q.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, -((Math.hypot(p.getX(i), p.getY(i)) / 0.015) ** 2) * 0.004);
    q.rotateX(-Math.PI / 2);
    q.computeVertexNormals();
    return q;
  }, []);
  return (
    <group position={[0, 0.026, 0]}>
      <mesh geometry={g} material={mat('tomate', { color: '#d5271c', roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.12 })} castShadow receiveShadow />
      <mesh geometry={s} position={[0, 0.0235, 0]} material={mat('calice', { color: '#3f7a2a', roughness: 0.7, side: THREE.DoubleSide })} castShadow />
      <mesh position={[0, 0.026, 0]} castShadow>
        <cylinderGeometry args={[0.0014, 0.002, 0.008, 8]} />
        <meshStandardMaterial color="#4d7a30" />
      </mesh>
    </group>
  );
}
function Carotte() {
  const g = useMemo(() => {
    const x = corps({ points: [[-0.082, 0.004, 0], [-0.02, 0.013, 0.004], [0.075, 0.018, 0]], rayons: (t) => { const r = 0.0012 + 0.0165 * Math.pow(t, 0.62) * (t > 0.95 ? 1 - ((t - 0.95) / 0.05) ** 2 * 0.65 : 1); return [r, r]; }, segments: 90, radial: 20, forme: (a, t) => 1 - 0.05 * Math.max(0, Math.sin(t * 130 + 2 * Math.sin(t * 37))) ** 8 });
    return teindre(x, (px, py, pz) => C.set('#ee7a1c').lerp(C2.set('#c95a10'), Math.max(0, fbm3(px * 220, py * 40, pz * 40) * 1.3)));
  }, []);
  return (
    <group>
      <mesh geometry={g} material={mat('carotte', { vertexColors: true, roughness: 0.42, clearcoat: 0.35 })} castShadow receiveShadow />
      {[-0.5, -0.2, 0.1, 0.4].map((a, i) => (
        <mesh key={i} position={[0.095, 0.021 + (i % 2) * 0.004, a * 0.02]} rotation={[0, -a, Math.PI / 2 - 0.12]} castShadow>
          <cylinderGeometry args={[0.0009, 0.0017, 0.045, 6]} />
          <meshStandardMaterial color="#5f9a38" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}
function Mangue() {
  const g = useMemo(() => {
    const x = boule((d) => [d.x * 0.056 * (1 + 0.1 * d.y), d.y * 0.037 * (1 + 0.16 * d.x) + 0.006 * d.x * d.x, d.z * 0.034], 48);
    return teindre(x, (px, py, pz) => {
      const t = Math.min(1, Math.max(0, 0.45 + px * 9 + py * 6 + 0.35 * fbm3(px * 30, py * 30, pz * 30)));
      C.set('#7f9a2c').lerp(C2.set('#f0a822'), Math.min(1, t * 1.7));
      return t > 0.68 ? C.lerp(C2.set('#d0431f'), (t - 0.68) * 2.6) : C;
    });
  }, []);
  return (
    <group position={[0, 0.035, 0]} rotation={[0.15, 0, 0.05]}>
      <mesh geometry={g} material={mat('mangue', { vertexColors: true, roughness: 0.3, clearcoat: 0.55, clearcoatRoughness: 0.25 })} castShadow receiveShadow />
      <mesh position={[0.057, 0.016, 0]} rotation={[0, 0, -1]}>
        <cylinderGeometry args={[0.0016, 0.002, 0.01, 8]} />
        <meshStandardMaterial color="#5b4a2a" />
      </mesh>
    </group>
  );
}
/** Coupe d'orange : dix quartiers et leurs membranes. */
const texOrange = () =>
  unique('tex-orange', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const disque = (r, f) => {
      g.fillStyle = f;
      g.beginPath();
      g.arc(128, 128, r, 0, 7);
      g.fill();
    };
    disque(128, '#ef8a1a');
    disque(119, '#fdf0cf');
    const r = alea(5);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      g.save();
      g.translate(128, 128);
      g.rotate(a);
      const d = g.createRadialGradient(0, 0, 10, 0, 0, 112);
      d.addColorStop(0, '#ffc454');
      d.addColorStop(1, '#f7941e');
      g.fillStyle = d;
      g.beginPath();
      g.moveTo(9, 0);
      g.arc(0, 0, 110, -0.285, 0.285);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(255,226,150,0.6)';
      for (let k = 0; k < 14; k++) {
        const b = (r() - 0.5) * 0.5;
        const l = 30 + r() * 55;
        g.lineWidth = 1 + r() * 1.6;
        g.beginPath();
        g.moveTo(Math.cos(b) * l, Math.sin(b) * l);
        g.lineTo(Math.cos(b) * (l + 16), Math.sin(b) * (l + 16));
        g.stroke();
      }
      g.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  });
function Orange({ coupee = false }) {
  const g = useMemo(() => {
    const x = boule((d) => {
      const r = 0.036 * (1 + 0.012 * fbm3(d.x * 22, d.y * 22, d.z * 22));
      return [d.x * r, d.y * r * 0.95, d.z * r];
    }, 56);
    if (coupee) {
      const p = x.attributes.position;
      for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, 0);
      x.computeVertexNormals();
    }
    return teindre(x, (px, py, pz) => C.set('#f08c1e').lerp(C2.set('#8ea333'), Math.max(0, Math.min(0.75, fbm3(px * 26 + 2, py * 26, pz * 26) * 1.8))));
  }, [coupee]);
  const m = mat('orange', { vertexColors: true, roughness: 0.42, clearcoat: 0.35 });
  return (
    <group position={[0, 0.034, 0]}>
      <mesh geometry={g} material={m} castShadow receiveShadow />
      {coupee && (
        <mesh position={[0, 0.0006, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[0.0358, 48]} />
          <meshPhysicalMaterial map={texOrange()} roughness={0.25} clearcoat={0.6} />
        </mesh>
      )}
    </group>
  );
}
function VerreEau() {
  const g = useMemo(() => ({ v: revolution([[0.001, 0.003], [0.028, 0.002], [0.03, 0.008], [0.035, 0.105], [0.0355, 0.106]], 40), l: revolution([[0.001, 0.006], [0.0275, 0.006], [0.0325, 0.084], [0.001, 0.084]], 36) }), []);
  return (
    <group>
      <mesh geometry={g.l} material={unique('eau', () => materiauLiquide('#9fd3ea', 0.5))} renderOrder={3} />
      <mesh geometry={g.v} material={unique('verre', () => materiauVerre({ opacite: 0.14, bord: 0.6 }))} renderOrder={6} />
    </group>
  );
}
/** Lait caillé : surface ferme, un peu bosselée. */
function Lait({ R = 0.09, h = 0.055 }) {
  const g = useMemo(() => {
    const x = new THREE.CircleGeometry(R * 0.93, 48, 0, Math.PI * 2);
    const p = new THREE.RingGeometry(0.0005, R * 0.93, 48, 14);
    x.dispose();
    const q = p.attributes.position;
    for (let i = 0; i < q.count; i++) q.setZ(i, 0.0035 * fbm3(q.getX(i) * 45, q.getY(i) * 45, 1));
    p.rotateX(-Math.PI / 2);
    p.computeVertexNormals();
    return p;
  }, [R]);
  return <mesh geometry={g} position={[0, h * 0.82, 0]} receiveShadow material={mat('lait', { color: '#fffdf4', roughness: 0.28, clearcoat: 0.6 })} />;
}

const PIECES = { pain: Pain, sucre: Sucre, poisson: Poisson, viande: Viande, oeuf: Oeuf, tomate: Tomate, carotte: Carotte, mangue: Mangue };
/** Présentation au marché : [x, z, tour] de chaque pièce posée sur son plat. */
const ETALAGE = {
  pain: [[0, -0.034, 0.1], [0, 0.036, 0.02]],
  sucre: [[-0.02, -0.02, 0.4], [0.022, -0.012, 1.5], [-0.008, 0.022, 2.4], [0.026, 0.026, 0.8]],
  poisson: [[0, 0, 0.35]],
  viande: [[0, -0.034, 0.05], [0, 0.002, -0.04], [0, 0.038, 0.06]],
  oeuf: [[0, -0.03, 0.3], [0, 0.03, -0.2]],
  tomate: [[-0.034, -0.02, 0], [0.034, -0.016, 1], [0, 0.036, 2]],
  carotte: [[0, -0.036, 0.15], [0.004, 0, -0.08], [0, 0.036, 0.1]],
  mangue: [[-0.01, -0.038, 0.2], [0.01, 0.042, -0.3]],
};

/** Un aliment présenté dans son récipient, à choisir. */
export function Etal({ type }) {
  if (type === 'huile') return <Bouteille liquide="#e2b01c" bouchon="#e8c21f" haut={0.24} etiquette="#f7e7a8" niveau={0.76} />;
  if (type === 'soda') return <Bouteille liquide="#a3123a" haut={0.2} etiquette="#f4f1ea" />;
  if (type === 'eau')
    return (
      <>
        <group position={[-0.035, 0, -0.02]} scale={1.15}>
          <Bouteille liquide="#bfe3f2" bouchon="#2467c2" haut={0.25} etiquette="#dcefff" niveau={0.8} />
        </group>
        <group position={[0.045, 0, 0.03]}>
          <VerreEau />
        </group>
      </>
    );
  if (type === 'lait')
    return (
      <>
        <Calebasse />
        <Lait R={0.1} h={0.065} />
      </>
    );
  if (type === 'orange')
    return (
      <>
        <Assiette R={0.1} couleur="#dcebdc" />
        {[[-0.036, 0.004, -0.02, false], [0.04, 0.004, -0.026, false], [0.004, 0.004, 0.044, true]].map(([x, y, z, c], i) => (
          <group key={i} position={[x, y, z]} rotation={[0.1 * i, i, 0]}>
            <Orange coupee={c} />
          </group>
        ))}
      </>
    );
  if (TAS[type])
    return (
      <>
        {type === 'riz' || type === 'nebeday' ? <Bol R={0.1} h={0.06} bord={type === 'riz' ? '#1f55a5' : '#2f7d3a'} /> : <Calebasse />}
        <TasDe de={type} R={0.092} h={0.03} y={0.05} />
      </>
    );
  const P = PIECES[type];
  return (
    <>
      <Assiette R={type === 'poisson' ? 0.145 : type === 'sucre' ? 0.07 : 0.115} couleur={type === 'viande' || type === 'poisson' ? '#dfe8f2' : '#f6f3ea'} />
      {ETALAGE[type].map(([x, z, r], i) => (
        <group key={i} position={[x, 0.007, z]} rotation={[0, r, 0]}>
          <P />
        </group>
      ))}
    </>
  );
}

/** Rayon occupé (m) par les portions servies, pour les ranger dans le plat. */
export const ENCOMBREMENT = { riz: 0.1, mil: 0.1, niebe: 0.08, nebeday: 0.07, arachide: 0.05, pain: 0.1, poisson: 0.12, viande: 0.1, oeuf: 0.055, tomate: 0.04, carotte: 0.08, mangue: 0.06, orange: 0.045, sucre: 0.03 };
export const A_COTE = ['eau', 'lait', 'soda', 'huile'];
/** Portions servies dans le plat commun (sans récipient), ou boissons posées à côté. */
export function Servi({ type, n }) {
  if (type === 'eau' || type === 'soda')
    return Array.from({ length: n }, (_, i) => (
      <group key={i} position={[(i % 2) * 0.078, 0, Math.floor(i / 2) * 0.078]}>
        {type === 'eau' ? <VerreEau /> : <Bouteille liquide="#a3123a" haut={0.2} etiquette="#f4f1ea" />}
      </group>
    ));
  if (type === 'lait')
    return Array.from({ length: n }, (_, i) => (
      <group key={i} position={[(i % 2) * 0.15, 0, Math.floor(i / 2) * 0.15]}>
        <Bol R={0.07} h={0.05} bord="#b3261e" />
        <Lait R={0.07} h={0.05} />
      </group>
    ));
  if (type === 'huile')
    return (
      <>
        <Bol R={0.045} h={0.026} bord="#d8a41c" />
        <mesh position={[0, 0.01 + 0.0035 * n, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.028 + n * 0.0028, 32]} />
          <meshPhysicalMaterial color="#e0ac18" roughness={0.05} clearcoat={1} transparent opacity={0.9} />
        </mesh>
      </>
    );
  if (TAS[type]) {
    const k = Math.cbrt(n);
    return <TasDe de={type} R={ENCOMBREMENT[type] * (0.72 + 0.2 * k)} h={0.022 * k + 0.006} part={0.62 + 0.22 * k} />;
  }
  const P = PIECES[type];
  const e = { pain: 0.066, poisson: 0.09, viande: 0.036, oeuf: 0.05, tomate: 0.06, carotte: 0.036, mangue: 0.075, orange: 0.07, sucre: 0.03 }[type];
  return Array.from({ length: n }, (_, i) => (
    <group key={i} position={[(i % 2) * 0.012, i > 1 && (type === 'poisson' || type === 'pain') ? 0.045 : 0, (i - (n - 1) / 2) * e * (i > 1 && n > 2 ? 0.8 : 1)]} rotation={[0, 0.12 * (i % 2 ? 1 : -1), 0]}>
      {type === 'orange' ? <Orange coupee={i % 2 === 1} /> : <P />}
    </group>
  ));
}
