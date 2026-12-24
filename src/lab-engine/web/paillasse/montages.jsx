'use client';
// Verrerie de chimie : entonnoir filtrant, ampoule à décanter, ballon, réfrigérant, chauffe-ballon.
// Le liquide épouse la vraie forme du récipient et son niveau vient du volume réel (1 unité = 10 cm).
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { revolution } from '../svt3d/geometrie';
import { materiauLiquide, useVerre } from '../svt3d/verrerie';
import { inox, plastiqueNoir } from './verres';

/** Rayon intérieur r(y) lu dans un profil [[r, y], …] croissant en y. */
export const rayonDe = (profil) => (y) => {
  if (y <= profil[0][1]) return profil[0][0];
  for (let i = 1; i < profil.length; i++) {
    const [[a, u], [b, v]] = [profil[i - 1], profil[i]];
    if (y <= v) return a + ((b - a) * (y - u)) / Math.max(1e-6, v - u);
  }
  return profil[profil.length - 1][0];
};
/** Renvoie une fonction volume (mL) → hauteur, pour un profil donné. */
export function jauge(profil, n = 220) {
  const r = rayonDe(profil);
  const [y0, y1] = [profil[0][1], profil[profil.length - 1][1]];
  const V = [0];
  for (let i = 1; i <= n; i++) V.push(V[i - 1] + Math.PI * r(y0 + ((i - 0.5) / n) * (y1 - y0)) ** 2 * ((y1 - y0) / n) * 1000);
  return (v) => {
    let i = V.findIndex((x) => x >= v);
    if (i < 0) i = n;
    const k = i ? (v - V[i - 1]) / (V[i] - V[i - 1]) : 0;
    return y0 + ((Math.max(0, i - 1) + (i ? k : 0)) / n) * (y1 - y0);
  };
}
const [RANGS, TOUR] = [18, 40];
/** Tranche de liquide entre y0 et y1 dans un récipient de rayon intérieur r(y) ; suit les niveaux en douceur. */
export function Tranche({ rayon, y0, y1, couleur = '#cfe8f5', opacite = 0.5, vitesse = 5, ordre = 3 }) {
  const { anime } = useAmbiance();
  const mat = useMemo(() => {
    const m = materiauLiquide(couleur, opacite);
    m.side = THREE.DoubleSide;
    return m;
  }, [couleur, opacite]);
  useEffect(() => () => mat.dispose(), [mat]);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const n = (RANGS + 3) * (TOUR + 1);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const id = [];
    for (let i = 0; i < RANGS + 2; i++)
      for (let j = 0; j < TOUR; j++) {
        const a = i * (TOUR + 1) + j;
        id.push(a, a + TOUR + 1, a + 1, a + 1, a + TOUR + 1, a + TOUR + 2);
      }
    g.setIndex(id);
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  const ref = useRef();
  const v = useRef(null);
  const poser = () => {
    const [a, b] = v.current;
    if (ref.current) ref.current.visible = b - a > 0.0015;
    const p = geo.attributes.position.array;
    let k = 0;
    // disque du bas, paroi, disque du haut
    for (let i = 0; i < RANGS + 3; i++) {
      const t = Math.max(0, Math.min(1, (i - 1) / RANGS));
      const y = a + (b - a) * t;
      const r = i === 0 || i === RANGS + 2 ? 0 : rayon(y);
      for (let j = 0; j <= TOUR; j++) {
        const f = (j / TOUR) * Math.PI * 2;
        p[k++] = Math.cos(f) * r;
        p[k++] = y;
        p[k++] = Math.sin(f) * r;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  };
  useEffect(() => {
    if (!v.current || !anime) v.current = [y0, y1];
    poser();
  });
  useFrame(({ invalidate }, dt) => {
    const c = v.current;
    if (!c || (Math.abs(c[0] - y0) < 5e-4 && Math.abs(c[1] - y1) < 5e-4)) return;
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * vitesse);
    v.current = [c[0] + (y0 - c[0]) * k, c[1] + (y1 - c[1]) * k];
    if (Math.abs(v.current[0] - y0) < 6e-4 && Math.abs(v.current[1] - y1) < 6e-4) v.current = [y0, y1];
    poser();
    invalidate();
  });
  return <mesh ref={ref} geometry={geo} material={mat} renderOrder={ordre} frustumCulled={false} />;
}
/** Filet ou gouttes qui tombent de y = 0 à y = -h. `debit` 0 : rien ; < 1 : gouttes ; sinon filet. */
export function Filet({ h, debit = 1, couleur = '#cfe8f5', r = 0.02, ...props }) {
  const ref = useRef();
  const t = useRef(0);
  const { anime } = useAmbiance();
  useFrame(({ invalidate }, dt) => {
    if (!debit || debit >= 1 || !ref.current || !anime) return;
    t.current = (t.current + Math.min(dt, 0.05) * rythme() * 1.7) % 1;
    ref.current.children.forEach((g, i) => {
      const k = (t.current + i / 3) % 1;
      g.position.y = -h * k * k;
    });
    invalidate();
  });
  if (!debit) return null;
  return (
    <group {...props}>
      {debit >= 1 ? (
        <mesh position={[0, -h / 2, 0]} renderOrder={4}>
          <cylinderGeometry args={[r, r * 0.8, h, 12]} />
          <meshPhysicalMaterial color={couleur} transparent opacity={0.75} roughness={0.05} clearcoat={1} />
        </mesh>
      ) : (
        <group ref={ref}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, (-h * i) / 3, 0]} scale={[1, 1.35, 1]}>
              <sphereGeometry args={[r * 1.5, 12, 10]} />
              <meshPhysicalMaterial color={couleur} transparent opacity={0.85} roughness={0.05} clearcoat={1} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

// ——— Entonnoir et papier filtre —————————————————————————————————————————————————————————————————
const CONE = [[0.03, 0], [0.62, 0.68]];
const vCone = jauge(CONE);
/** Bout de la tige en y = 0. `v` : mL dans le filtre ; `depot` 0 à 1 : boue retenue. */
export function Entonnoir({ v = 0, couleur = '#cfe8f5', depot = 0, papier = true, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.6 });
  const geo = useMemo(() => revolution([[0.028, 0], [0.04, 0.02], [0.045, 0.62], [0.06, 0.68], [0.7, 1.42], [0.72, 1.42], [0.075, 0.66], [0.055, 0.6], [0.05, 0]], 56), []);
  const filtre = useMemo(() => revolution([[0.012, 0], [0.655, 0.75]], 56), []);
  const boue = useMemo(() => revolution([[0.01, 0.004], [0.63, 0.725]], 40), []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      {papier && (
        <mesh geometry={filtre} position={[0, 0.7, 0]} renderOrder={2}>
          <meshStandardMaterial color="#f7f4ea" roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
      )}
      {depot > 0.02 && (
        <mesh geometry={boue} position={[0, 0.708, 0]} scale={[0.35 + depot * 0.6, 0.35 + depot * 0.6, 0.35 + depot * 0.6]} renderOrder={2}>
          <meshStandardMaterial color="#7a4d2a" roughness={0.98} side={THREE.DoubleSide} />
        </mesh>
      )}
      <group position={[0, 0.715, 0]}>
        <Tranche rayon={rayonDe(CONE)} y0={0} y1={v > 0 ? vCone(Math.min(v, 190)) : 0} couleur={couleur} opacite={0.6} />
      </group>
    </group>
  );
}

// ——— Ampoule à décanter —————————————————————————————————————————————————————————————————————————
const POIRE = [[0.04, 0], [0.05, 0.1], [0.12, 0.26], [0.22, 0.46], [0.31, 0.68], [0.365, 0.88], [0.375, 1.02], [0.34, 1.16], [0.24, 1.28], [0.14, 1.36], [0.115, 1.44], [0.115, 1.6]].map(([r, y], i) => [i < 2 ? r : r * 0.8, y * 0.9]);
const vPoire = jauge(POIRE);
const rPoire = rayonDe(POIRE);
/** Bec en y = 0, robinet à y = 0,42, poire au-dessus. Couches : bas puis haut (mL) ; `agite` : aspect trouble. */
export function AmpouleDecanter({ bas, haut, agite = 0, robinet = 0, couleurBas = '#2f7fd6', couleurHaut = '#e8bf2c', bouchon = false, onRobinet, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.65 });
  const geo = useMemo(() => revolution([[0.026, 0], [0.038, 0.02], [0.045, 0.34], [0.045, 0.54], ...POIRE.map(([r, y]) => [r + 0.014, y + 0.56]), [0.125, 2.01], [0.125, 2.03]], 60), []);
  const hb = vPoire(bas);
  const ht = vPoire(bas + haut);
  const cle = useRef();
  useFrame(({ invalidate }, dt) => {
    const c = [Math.PI / 2, Math.PI / 4, 0][robinet];
    if (!cle.current || Math.abs(cle.current.rotation.z - c) < 1e-3) return;
    cle.current.rotation.z = THREE.MathUtils.damp(cle.current.rotation.z, c, 12, Math.min(dt, 0.05));
    invalidate();
  });
  const trouble = Math.min(1, agite * 1.4);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={7} />
      <group position={[0, 0.56, 0]}>
        <group visible={trouble < 0.98}>
          <Tranche rayon={rPoire} y0={0} y1={hb} couleur={couleurBas} opacite={0.62} ordre={3} />
          <Tranche rayon={rPoire} y0={hb} y1={ht} couleur={couleurHaut} opacite={0.66} ordre={4} />
        </group>
        {trouble > 0.02 && <Emulsion n={Math.round(26 + trouble * 150)} r={rPoire} y0={0.05} y1={ht} hb={hb} trouble={trouble} />}
        {trouble > 0.02 && <Tranche rayon={(y) => rPoire(y) * 0.995} y0={0} y1={ht} couleur="#a9b06a" opacite={0.72 * trouble} ordre={5} />}
      </group>
      {/* robinet */}
      <group position={[0, 0.42, 0]} onClick={onRobinet}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={verre} renderOrder={6}>
          <cylinderGeometry args={[0.075, 0.075, 0.22, 24]} />
        </mesh>
        <group ref={cle} rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0.16]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.06, 0.12, 20]} />
            <meshStandardMaterial color="#1f5fae" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.05]} castShadow>
            <boxGeometry args={[0.075, 0.36, 0.05]} />
            <meshStandardMaterial color="#1f5fae" roughness={0.45} />
          </mesh>
        </group>
      </group>
      {bouchon && (
        <mesh position={[0, 2.09, 0]} castShadow>
          <cylinderGeometry args={[0.125, 0.09, 0.2, 28]} />
          <meshStandardMaterial color="#1f5fae" roughness={0.5} />
        </mesh>
      )}
    </group>
  );
}
/** Gouttelettes en suspension : l'huile monte, l'eau descend. */
function Emulsion({ n, r, y0, y1, trouble }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const g = useMemo(() => Array.from({ length: 180 }, (_, i) => [((i * 0.618) % 1) * Math.PI * 2, Math.sqrt((i * 0.383) % 1), (i * 0.7548) % 1, 0.012 + ((i * 0.27) % 1) * 0.02, i % 5 < 2]), []);
  const t = useRef(0);
  const { anime } = useAmbiance();
  const poser = () => {
    if (!ref.current) return;
    for (let i = 0; i < 180; i++) {
      const [a, d, k, s, huile] = g[i];
      const u = (((k + t.current * (huile ? 0.05 : -0.05)) % 1) + 1) % 1;
      const y = y0 + (y1 - y0) * u;
      const R = Math.max(0, r(y) - 0.02) * d;
      o.position.set(Math.cos(a) * R, y, Math.sin(a) * R);
      o.scale.setScalar(i < n ? s : 0.0001);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
      ref.current.setColorAt(i, couleurs[huile ? 0 : 1]);
    }
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  };
  useEffect(poser);
  useFrame(({ invalidate }, dt) => {
    if (!anime || trouble <= 0) return;
    t.current += Math.min(dt, 0.05) * rythme();
    poser();
    invalidate();
  });
  return (
    <instancedMesh ref={ref} args={[null, null, 180]} frustumCulled={false} renderOrder={4}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshPhysicalMaterial roughness={0.1} clearcoat={1} />
    </instancedMesh>
  );
}
const couleurs = [new THREE.Color('#e8bf2c'), new THREE.Color('#2f7fd6')];

// ——— Ballon, chauffe-ballon et réfrigérant ———————————————————————————————————————————————————————
const RB = 0.4;
const SPHERE = Array.from({ length: 33 }, (_, i) => {
  const y = -RB + (i / 32) * 2 * RB;
  return [Math.max(0.004, Math.sqrt(Math.max(0, RB * RB - y * y)) - 0.012), y + RB];
});
export const vBallon = jauge(SPHERE);
export const rBallon = rayonDe(SPHERE);
/** Ballon à fond rond de 250 mL, fond en y = 0, col jusqu'à y = 1,45. */
export function Ballon({ v, couleur = '#d8ecf5', sel = 0, children, ...props }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.65 });
  const geo = useMemo(() => {
    const p = [];
    for (let i = 0; i <= 26; i++) {
      const a = -Math.PI / 2 + (i / 26) * (Math.PI / 2 + 1.23);
      p.push([Math.max(0.001, Math.cos(a) * RB), Math.sin(a) * RB + RB]);
    }
    return revolution([...p, [0.125, 0.86], [0.12, 1.42], [0.15, 1.43], [0.15, 1.46]], 56);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={7} />
      <Tranche rayon={rBallon} y0={0.01} y1={Math.max(0.01, vBallon(v))} couleur={couleur} opacite={0.5} />
      {sel > 0 && (
        <mesh position={[0, 0.012, 0]} scale={[1, 0.3, 1]} renderOrder={2}>
          <sphereGeometry args={[0.1 + sel * 0.12, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>
      )}
      {children}
    </group>
  );
}
export function ChauffeBallon({ marche, ...props }) {
  const geo = useMemo(() => revolution([[0, 0], [0.62, 0], [0.66, 0.05], [0.66, 0.32], [0.6, 0.38], [0.36, 0.38], [0.31, 0.3], [0.2, 0.2], [0, 0.16]], 56), []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color="#d7dce1" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.375, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.385, 0.028, 10, 48]} />
        <meshStandardMaterial color="#5a2a1c" emissive={marche ? '#ff4a1a' : '#000000'} emissiveIntensity={marche ? 1.6 : 0} roughness={0.8} />
      </mesh>
      <mesh position={[0.34, 0.2, 0.55]} rotation={[Math.PI / 2, 0, -0.5]} material={plastiqueNoir()} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.08, 24]} />
      </mesh>
      <mesh position={[-0.12, 0.2, 0.655]}>
        <sphereGeometry args={[0.03, 14, 10]} />
        <meshStandardMaterial color={marche ? '#ff3b1f' : '#5a1d14'} emissive={marche ? '#ff3b1f' : '#000000'} emissiveIntensity={marche ? 2.4 : 0} />
      </mesh>
    </group>
  );
}
/** Réfrigérant droit de longueur l, axe +x à partir de l'origine ; `eau` : circulation dans le manchon. */
export function Refrigerant({ l = 2.3, eau, vapeur = false, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.6 });
  const manchon = useMemo(() => revolution([[0.05, 0.16], [0.13, 0.2], [0.13, l - 0.2], [0.05, l - 0.16]], 40), [l]);
  const eauRef = useRef();
  const { anime } = useAmbiance();
  const o = useMemo(() => new THREE.Object3D(), []);
  const t = useRef(0);
  const poser = () => {
    if (!eauRef.current) return;
    for (let i = 0; i < 26; i++) {
      const u = (i / 26 + t.current * 0.25) % 1;
      const a = i * 2.4;
      o.position.set(Math.cos(a) * 0.092, l - 0.24 - u * (l - 0.48), Math.sin(a) * 0.092);
      o.scale.setScalar(eau ? 0.011 + (i % 3) * 0.004 : 0.0001);
      o.updateMatrix();
      eauRef.current.setMatrixAt(i, o.matrix);
    }
    eauRef.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(poser);
  useFrame(({ invalidate }, dt) => {
    if (!anime || !eau) return;
    t.current += Math.min(dt, 0.05) * rythme();
    poser();
    invalidate();
  });
  return (
    <group {...props}>
      <group rotation={[0, 0, -Math.PI / 2]}>
        <mesh material={verre} position={[0, l / 2, 0]} renderOrder={6}>
          <cylinderGeometry args={[0.05, 0.05, l, 24, 1, true]} />
        </mesh>
        <mesh geometry={manchon} material={verre} renderOrder={7} />
        <mesh position={[0, l / 2, 0]} renderOrder={4} visible={!!eau}>
          <cylinderGeometry args={[0.122, 0.122, l - 0.42, 32, 1, true]} />
          <meshPhysicalMaterial color="#7cc8ee" transparent opacity={0.42} roughness={0.05} clearcoat={1} depthWrite={false} />
        </mesh>
        <instancedMesh ref={eauRef} args={[null, null, 26]} frustumCulled={false} renderOrder={5}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
        </instancedMesh>
        {vapeur && (
          <mesh position={[0, l * 0.25, 0]} renderOrder={3}>
            <cylinderGeometry args={[0.012, 0.042, l * 0.5, 16]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} depthWrite={false} />
          </mesh>
        )}
        {[[0.34, 1], [l - 0.34, -1]].map(([y, s]) => (
          <mesh key={y} position={[-s * 0.19, y, 0]} rotation={[0, 0, Math.PI / 2]} material={verre} renderOrder={6}>
            <cylinderGeometry args={[0.035, 0.035, 0.16, 16]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
/** Pince à deux mors autour d'un tube de rayon r (axe vertical), tige vers -z. */
export function Anneau({ r, l = 0.8, ...props }) {
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
        <torusGeometry args={[r, 0.028, 10, 44]} />
      </mesh>
      <mesh position={[0, 0, -r - l / 2]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.03, 0.03, l, 12]} />
      </mesh>
    </group>
  );
}
