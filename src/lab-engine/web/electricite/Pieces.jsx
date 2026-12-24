'use client';
// Pile plate, interrupteur à couteau, lampe à vis, moteur, DEL, boussole, pinces, multimètre et
// objets à tester. Une unité vaut ici environ 5 cm. Tout ce qui s'allume vient du modèle.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { revolution } from '../svt3d/geometrie';
import { bois, repeter } from '../svt3d/textures';
import { GrandBecher, inox, plastiqueNoir, useToile } from '../paillasse/verres';

const partage = (f) => {
  let m;
  return () => (m ??= f());
};
export const cuivre = partage(() => new THREE.MeshStandardMaterial({ color: '#c9793f', metalness: 0.92, roughness: 0.28 }));
export const laiton = partage(() => new THREE.MeshStandardMaterial({ color: '#d8ac4c', metalness: 0.9, roughness: 0.27 }));
const bakelite = partage(() => new THREE.MeshPhysicalMaterial({ color: '#2a1d18', roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
const socleBois = partage(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.7, 0.4) }));
const verreFin = partage(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }));

/** Rapproche une valeur de sa cible, image par image ; `f(v)` place la pièce. */
export function useSuivi(cible, f, vitesse = 9) {
  const v = useRef(cible);
  const pose = useRef(null);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (pose.current === cible) return;
    v.current = anime ? THREE.MathUtils.damp(v.current, cible, vitesse, Math.min(dt, 0.05)) : cible;
    pose.current = null;
    if (Math.abs(v.current - cible) < 1e-3) pose.current = v.current = cible;
    f(v.current);
    invalidate();
  });
}
/** Borne à vis : colonne de laiton et écrou moleté. */
export function VisBorne({ position, couleur }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]} material={laiton()} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 0.12, 20]} />
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.095, 0.095, 0.09, 14]} />
        {couleur ? <meshStandardMaterial color={couleur} roughness={0.45} /> : <primitive object={laiton()} attach="material" />}
      </mesh>
    </group>
  );
}

// ——— Pile plate 4,5 V ————————————————————————————————————————————————————————————————————
/** Étiquette d'une face : vue de l'arrière, la borne + est à droite. */
function useEtiquette(plusAGauche) {
  return useToile(
    (g, l, h) => {
      const f = g.createLinearGradient(0, 0, 0, h);
      f.addColorStop(0, '#f4b727');
      f.addColorStop(0.62, '#f0a81b');
      f.addColorStop(0.63, '#1d3f8f');
      f.addColorStop(1, '#16306e');
      g.fillStyle = f;
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16203a';
      g.textAlign = 'center';
      g.font = `900 ${h * 0.24}px system-ui`;
      g.fillText('4,5 V', l / 2, h * 0.44);
      g.font = `900 ${h * 0.17}px system-ui`;
      g.fillText('+', l * (plusAGauche ? 0.21 : 0.79), h * 0.16);
      g.fillText('−', l * (plusAGauche ? 0.79 : 0.21), h * 0.16);
      g.fillStyle = '#ffffff';
      g.font = `800 ${h * 0.105}px system-ui`;
      g.fillText('PILE PLATE', l / 2, h * 0.77);
      g.font = `600 ${h * 0.06}px system-ui`;
      g.fillText('ne pas mettre en court-circuit', l / 2, h * 0.89);
    },
    'pile',
    512,
    512,
  );
}
export function PilePlate({ inverse, court }) {
  const faces = [useEtiquette(true), useEtiquette(false)];
  const tour = useRef();
  useSuivi(inverse ? Math.PI : 0, (v) => tour.current && (tour.current.rotation.y = v), 6);
  const dos = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f0a81b', roughness: 0.42 }), []);
  return (
    <group ref={tour}>
      <mesh position={[0, 0.53, 0]} material={dos} castShadow receiveShadow>
        <boxGeometry args={[1.12, 1.04, 0.4]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()}>
        <boxGeometry args={[1.15, 0.06, 0.43]} />
      </mesh>
      {[0, Math.PI].map((a) => (
        <mesh key={a} position={[0, 0.54, a ? -0.202 : 0.202]} rotation={[0, a, 0]}>
          <planeGeometry args={[1.12, 1]} />
          <meshPhysicalMaterial map={faces[a ? 1 : 0]} roughness={0.42} clearcoat={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 1.055, 0]}>
        <boxGeometry args={[1.12, 0.03, 0.4]} />
        <meshStandardMaterial color="#3b3f45" roughness={0.8} />
      </mesh>
      {/* languettes de laiton : la courte est la borne + */}
      {[[-0.3, 0.26], [0.3, 0.26]].map(([x, h]) => (
        <group key={x} position={[x, 1.06, 0]}>
          <mesh position={[0, h / 2, 0]} material={laiton()} castShadow>
            <boxGeometry args={[0.2, h, 0.018]} />
          </mesh>
          {x > 0 && (
            <mesh position={[0.13, h, 0]} rotation={[0, 0, -1.2]} material={laiton()} castShadow>
              <boxGeometry args={[0.2, 0.3, 0.018]} />
            </mesh>
          )}
        </group>
      ))}
      {court && <pointLight position={[0, 0.6, 0.6]} intensity={2.4} distance={2.4} color="#ff4a1a" />}
    </group>
  );
}

// ——— Interrupteur à couteau ———————————————————————————————————————————————————————————————
export function Couteau({ ferme }) {
  const bras = useRef();
  useSuivi(ferme ? 0 : 0.85, (v) => bras.current && (bras.current.rotation.z = v), 13);
  return (
    <group>
      <mesh position={[0, 0.07, 0]} material={bakelite()} castShadow receiveShadow>
        <boxGeometry args={[1.75, 0.14, 0.62]} />
      </mesh>
      <VisBorne position={[-0.72, 0.14, 0]} />
      <VisBorne position={[0.72, 0.14, 0]} />
      {[-0.42, 0.42].map((x) => (
        <group key={x} position={[x, 0.14, 0]}>
          {[-0.055, 0.055].map((z) => (
            <mesh key={z} position={[0, 0.13, z]} material={cuivre()} castShadow>
              <boxGeometry args={[0.17, 0.26, 0.022]} />
            </mesh>
          ))}
          <mesh position={[x < 0 ? -0.15 : 0.15, 0.012, 0]} material={cuivre()}>
            <boxGeometry args={[0.32, 0.024, 0.13]} />
          </mesh>
        </group>
      ))}
      <group ref={bras} position={[-0.42, 0.34, 0]}>
        <mesh position={[0.46, 0, 0]} material={cuivre()} castShadow>
          <boxGeometry args={[1.02, 0.12, 0.05]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={inox()}>
          <cylinderGeometry args={[0.03, 0.03, 0.2, 12]} />
        </mesh>
        <mesh position={[1.16, 0.03, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.085, 0.3, 6, 18]} />
          <meshPhysicalMaterial color="#b3261e" roughness={0.35} clearcoat={0.6} />
        </mesh>
      </group>
    </group>
  );
}

// ——— Lampe à vis sur douille ———————————————————————————————————————————————————————————————
let geoAmpoule;
let geoCulot;
const ampoule = () => (geoAmpoule ??= revolution([[0.1, 0], [0.105, 0.05], [0.15, 0.13], [0.225, 0.27], [0.235, 0.37], [0.2, 0.47], [0.12, 0.54], [0, 0.565]], 40));
const culot = () =>
  (geoCulot ??= revolution(
    [[0, -0.2], [0.05, -0.2], [0.06, -0.17], ...Array.from({ length: 13 }, (_, i) => [0.105 + (i % 2 ? 0.014 : 0), -0.15 + i * 0.012]), [0.105, 0.02], [0.1, 0.03]],
    32,
  ));
function Filament({ eclat }) {
  const geo = useMemo(() => {
    const p = Array.from({ length: 90 }, (_, i) => {
      const t = i / 89;
      const a = t * Math.PI * 2 * 11;
      return new THREE.Vector3(-0.085 + t * 0.17, 0.3 + Math.sin(t * Math.PI) * 0.035 + Math.sin(a) * 0.011, Math.cos(a) * 0.011);
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 180, 0.0045, 5);
  }, []);
  const k = Math.min(1, eclat);
  const c = useMemo(() => new THREE.Color('#4a4540').lerp(new THREE.Color(k < 0.35 ? '#ff7a24' : '#ffe6a6'), k > 0 ? 0.35 + 0.65 * k : 0).multiplyScalar(1 + 2.2 * k), [k]);
  return (
    <>
      <mesh geometry={geo}>
        <meshBasicMaterial color={c} toneMapped={false} />
      </mesh>
      {[-0.085, 0.085].map((x) => (
        <mesh key={x} position={[x * 0.72, 0.15, 0]} rotation={[0, 0, x > 0 ? -0.16 : 0.16]} material={inox()}>
          <cylinderGeometry args={[0.005, 0.005, 0.31, 6]} />
        </mesh>
      ))}
      <mesh position={[0, 0.11, 0]}>
        <sphereGeometry args={[0.032, 14, 10]} />
        <meshStandardMaterial color="#7fa6b8" roughness={0.2} />
      </mesh>
    </>
  );
}
let texLueur;
function lueur() {
  if (texLueur) return texLueur;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const d = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  d.addColorStop(0, 'rgba(255,246,214,1)');
  d.addColorStop(0.18, 'rgba(255,220,130,0.62)');
  d.addColorStop(0.5, 'rgba(255,170,60,0.16)');
  d.addColorStop(1, 'rgba(255,150,40,0)');
  g.fillStyle = d;
  g.fillRect(0, 0, 128, 128);
  return (texLueur = new THREE.CanvasTexture(c));
}
export function Ampoule({ eclat = 0 }) {
  return (
    <group>
      <mesh geometry={culot()} material={laiton()} castShadow />
      <Filament eclat={eclat} />
      <mesh geometry={ampoule()} material={verreFin()} renderOrder={3} />
      {eclat > 0 && (
        <>
          <sprite position={[0, 0.3, 0]} scale={0.7 + 1.5 * Math.min(1.4, eclat)} renderOrder={6}>
            <spriteMaterial map={lueur()} color={eclat < 0.35 ? '#ff9a4a' : '#ffffff'} transparent opacity={Math.min(1, 0.35 + 0.7 * eclat)} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
          </sprite>
          <pointLight position={[0, 0.35, 0.05]} intensity={5 * eclat} distance={6} decay={1.8} color="#ffcf86" />
        </>
      )}
    </group>
  );
}
/** Lampe sur socle ; dévissée, l'ampoule est posée sur la table. */
export function LampeDouille({ eclat, devissee, marque = '' }) {
  const amp = useRef();
  useSuivi(
    devissee ? 1 : 0,
    (k) => {
      if (!amp.current) return;
      const t = Math.max(0, (k - 0.35) / 0.65);
      amp.current.position.set(-0.05 * t, 0.42 + Math.min(1, k / 0.35) * 0.45 * (1 - t) - t * 0.15, 0.86 * t);
      amp.current.rotation.set(0, -Math.min(1, k / 0.35) * 9 * (1 - t * 0.4), t * 1.45);
    },
    3.2,
  );
  const plaque = useToile(
    (g, l, h) => {
      g.fillStyle = '#f7f3e4';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16203a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.52}px system-ui`;
      g.fillText(marque, l / 2, h * 0.54, l * 0.94);
    },
    marque,
    384,
    96,
  );
  return (
    <group>
      <mesh position={[0, 0.06, 0]} material={socleBois()} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.12, 0.72]} />
      </mesh>
      <VisBorne position={[-0.62, 0.12, 0]} />
      <VisBorne position={[0.62, 0.12, 0]} />
      <mesh position={[0, 0.2, 0]} material={bakelite()} castShadow>
        <cylinderGeometry args={[0.17, 0.22, 0.17, 32]} />
      </mesh>
      <mesh position={[0, 0.33, 0]} material={laiton()}>
        <cylinderGeometry args={[0.126, 0.126, 0.12, 32, 1, true]} />
      </mesh>
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, 0.126, 0]} material={cuivre()}>
          <boxGeometry args={[0.4, 0.012, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, 0.066, 0.363]}>
        <planeGeometry args={[0.62, 0.105]} />
        <meshStandardMaterial map={plaque} roughness={0.7} />
      </mesh>
      <group ref={amp} position={[0, 0.42, 0]}>
        <Ampoule eclat={eclat} />
      </group>
    </group>
  );
}

// ——— Moteur et hélice ———————————————————————————————————————————————————————————————————————
export function Moteur({ tours }) {
  const helice = useRef();
  const v = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    v.current = THREE.MathUtils.damp(v.current, tours, 2.6, Math.min(dt, 0.05));
    if (Math.abs(v.current) < 0.01 || !helice.current) return;
    if (anime) {
      helice.current.rotation.z -= v.current * Math.PI * 2 * Math.min(dt, 0.05) * rythme() * 0.45;
      invalidate();
    }
  });
  const pale = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.04);
    s.bezierCurveTo(0.12, 0.16, 0.16, 0.36, 0.05, 0.56);
    s.bezierCurveTo(-0.04, 0.6, -0.12, 0.5, -0.11, 0.36);
    s.bezierCurveTo(-0.1, 0.2, -0.05, 0.1, 0, 0.04);
    return new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 2 });
  }, []);
  return (
    <group>
      <mesh position={[0, 0.06, 0]} material={socleBois()} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.12, 0.86]} />
      </mesh>
      <VisBorne position={[-0.62, 0.12, 0]} />
      <VisBorne position={[0.62, 0.12, 0]} />
      <mesh position={[0, 0.27, -0.05]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.3, 0.34, 0.4]} />
      </mesh>
      <group position={[0, 0.66, -0.05]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.62, 40]} />
        </mesh>
        <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.05, 24]} />
          <meshStandardMaterial color="#e9e4d2" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.4]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
          <cylinderGeometry args={[0.022, 0.022, 0.2, 12]} />
        </mesh>
        <group ref={helice} position={[0, 0, 0.47]}>
          {[0, 1, 2].map((i) => (
            <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
              <mesh geometry={pale} rotation={[0, 0.42, 0]} castShadow>
                <meshPhysicalMaterial color={i ? '#1f6fe0' : '#e0472b'} roughness={0.35} clearcoat={0.5} side={THREE.DoubleSide} />
              </mesh>
            </group>
          ))}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.05, 0.06, 6, 16]} />
            <meshStandardMaterial color="#1d4fa3" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// ——— DEL et sa résistance ———————————————————————————————————————————————————————————————————
export function Del({ allumee }) {
  return (
    <group>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.12, 0.72]} />
        <meshStandardMaterial color="#1f6b45" roughness={0.45} />
      </mesh>
      <VisBorne position={[-0.62, 0.12, 0]} />
      <VisBorne position={[0.62, 0.12, 0]} />
      {/* pattes : la longue, à gauche, est l'anode */}
      <mesh position={[-0.06, 0.26, 0]} material={inox()}>
        <boxGeometry args={[0.018, 0.28, 0.018]} />
      </mesh>
      <mesh position={[-0.27, 0.13, 0]} material={cuivre()}>
        <boxGeometry args={[0.42, 0.012, 0.045]} />
      </mesh>
      <mesh position={[0.06, 0.26, 0]} material={inox()}>
        <boxGeometry args={[0.018, 0.28, 0.018]} />
      </mesh>
      {/* résistance de protection */}
      <group position={[0.34, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.045, 0.16, 6, 16]} />
          <meshStandardMaterial color="#dcc292" roughness={0.6} />
        </mesh>
        {['#7a4a1c', '#c62828', '#7a4a1c'].map((c, i) => (
          <mesh key={i} position={[0, 0.06 - i * 0.05, 0]}>
            <cylinderGeometry args={[0.047, 0.047, 0.018, 18]} />
            <meshStandardMaterial color={c} />
          </mesh>
        ))}
        <mesh material={inox()}>
          <cylinderGeometry args={[0.008, 0.008, 0.46, 6]} />
        </mesh>
      </group>
      <group position={[0, 0.4, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.145, 0.145, 0.05, 32]} />
          <meshPhysicalMaterial color="#b3131f" transparent opacity={0.85} roughness={0.12} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <capsuleGeometry args={[0.118, 0.2, 14, 32]} />
          <meshPhysicalMaterial color={allumee ? '#ff3a3a' : '#a3141e'} emissive="#ff1a1a" emissiveIntensity={allumee ? 2.4 : 0} transparent opacity={allumee ? 0.95 : 0.72} roughness={0.08} clearcoat={1} />
        </mesh>
        {allumee && (
          <>
            <sprite position={[0, 0.12, 0]} scale={1.5} renderOrder={6}>
              <spriteMaterial map={lueur()} color="#ff4a4a" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
            </sprite>
            <pointLight position={[0, 0.3, 0.1]} intensity={2.6} distance={3.2} color="#ff3b30" />
          </>
        )}
      </group>
    </group>
  );
}

// ——— Boussole ——————————————————————————————————————————————————————————————————————————————
export function Boussole({ angle }) {
  const aiguille = useRef();
  const e = useRef({ a: 0, v: 0 });
  const { invalidate } = useThree();
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    if (!aiguille.current) return;
    const s = e.current;
    const but = (-angle * Math.PI) / 180;
    if (!anime) s.a = but;
    else {
      const d = Math.min(dt, 0.04);
      s.v += ((but - s.a) * 46 - s.v * 3.1) * d;
      s.a += s.v * d;
      if (Math.abs(s.v) > 1e-3) invalidate();
    }
    aiguille.current.rotation.y = s.a;
  });
  const cadran = useToile(
    (g, l) => {
      const c = l / 2;
      g.fillStyle = '#fbf7ea';
      g.fillRect(0, 0, l, l);
      g.translate(c, c);
      for (let i = 0; i < 72; i++) {
        g.save();
        g.rotate((i * Math.PI) / 36);
        g.fillStyle = '#16203a';
        g.fillRect(-1.5, -c * 0.93, i % 6 ? 2.5 : 5, i % 6 ? c * 0.07 : c * 0.13);
        g.restore();
      }
      g.font = `900 ${c * 0.3}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      [['N', 0, -1], ['S', 0, 1], ['E', 1, 0], ['O', -1, 0]].forEach(([t, x, y]) => {
        g.fillStyle = t === 'N' ? '#c62828' : '#16203a';
        g.fillText(t, x * c * 0.62, y * c * 0.62);
      });
      g.setTransform(1, 0, 0, 1, 0, 0);
    },
    'cadran',
    384,
    384,
  );
  const losange = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.05, 0);
    s.lineTo(0, 0.33);
    s.lineTo(0.05, 0);
    return new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false });
  }, []);
  return (
    <group>
      <mesh position={[0, 0.07, 0]} material={laiton()} castShadow>
        <cylinderGeometry args={[0.44, 0.46, 0.14, 48]} />
      </mesh>
      <mesh position={[0, 0.142, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.39, 48]} />
        <meshStandardMaterial map={cadran} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]} material={laiton()}>
        <torusGeometry args={[0.415, 0.025, 12, 48]} />
      </mesh>
      <group ref={aiguille} position={[0, 0.172, 0]}>
        <mesh geometry={losange} rotation={[-Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#d3261e" roughness={0.35} />
        </mesh>
        <mesh geometry={losange} rotation={[-Math.PI / 2, 0, Math.PI]}>
          <meshStandardMaterial color="#f2f4f7" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh material={laiton()}>
          <sphereGeometry args={[0.032, 14, 10]} />
        </mesh>
      </group>
    </group>
  );
}

// ——— Pinces et objets à tester ———————————————————————————————————————————————————————————————
export function Croco({ couleur = '#d23a2e', ...props }) {
  return (
    <group {...props}>
      {[0.13, -0.13].map((a) => (
        <mesh key={a} position={[0.13, a * 0.32, 0]} rotation={[0, 0, a]} material={inox()} castShadow>
          <boxGeometry args={[0.3, 0.026, 0.07]} />
        </mesh>
      ))}
      <mesh position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.062, 0.24, 6, 16]} />
        <meshStandardMaterial color={couleur} roughness={0.5} />
      </mesh>
    </group>
  );
}
const plein = (geo, mat, props = {}) => (
  <mesh rotation={[0, 0, Math.PI / 2]} castShadow {...props}>
    {geo}
    {mat}
  </mesh>
);
/** Objet couché le long de l'axe x, centré, long d'environ 1,4. */
export function ObjetTest({ id }) {
  const tex = useMemo(() => (id === 'bois' ? repeter(bois('clair'), 0.6, 0.2) : null), [id]);
  if (id === 'clou')
    return (
      <group>
        {plein(<cylinderGeometry args={[0.035, 0.035, 1.24, 16]} />, <primitive object={inox()} attach="material" />)}
        {plein(<cylinderGeometry args={[0.105, 0.105, 0.04, 24]} />, <primitive object={inox()} attach="material" />, { position: [-0.63, 0, 0] })}
        {plein(<coneGeometry args={[0.035, 0.12, 16]} />, <primitive object={inox()} attach="material" />, { position: [0.68, 0, 0], rotation: [0, 0, -Math.PI / 2] })}
      </group>
    );
  if (id === 'cuivre')
    return (
      <mesh material={cuivre()} castShadow>
        <boxGeometry args={[1.4, 0.025, 0.24]} />
      </mesh>
    );
  if (id === 'alu')
    return (
      <mesh castShadow rotation={[0.12, 0, 0]}>
        <boxGeometry args={[1.4, 0.012, 0.34, 26, 1, 8]} />
        <meshStandardMaterial color="#e6e9ec" metalness={0.95} roughness={0.22} flatShading />
      </mesh>
    );
  if (id === 'mine')
    return (
      <group>
        {plein(<cylinderGeometry args={[0.075, 0.075, 0.86, 6]} />, <meshStandardMaterial color="#e0a21c" roughness={0.45} />)}
        {[-1, 1].map((s) => (
          <group key={s}>
            {plein(<cylinderGeometry args={[0.03, 0.075, 0.14, 6]} />, <meshStandardMaterial color="#d9b27c" roughness={0.8} />, { position: [s * 0.5, 0, 0], rotation: [0, 0, (-s * Math.PI) / 2] })}
          </group>
        ))}
        {plein(<cylinderGeometry args={[0.027, 0.027, 1.4, 14]} />, <meshStandardMaterial color="#35383d" metalness={0.55} roughness={0.35} />)}
      </group>
    );
  if (id === 'regle')
    return (
      <mesh castShadow>
        <boxGeometry args={[1.4, 0.035, 0.26]} />
        <meshPhysicalMaterial color="#8fd0ef" transparent opacity={0.62} roughness={0.12} clearcoat={0.8} />
      </mesh>
    );
  if (id === 'verre') return plein(<capsuleGeometry args={[0.045, 1.32, 8, 20]} />, <meshPhysicalMaterial color="#d9f0ee" transparent opacity={0.55} roughness={0.03} clearcoat={1} envMapIntensity={2} />);
  if (id === 'bois')
    return (
      <mesh castShadow>
        <boxGeometry args={[1.4, 0.06, 0.13]} />
        <meshStandardMaterial {...tex} />
      </mesh>
    );
  if (id === 'gomme')
    return (
      <group>
        <mesh position={[-0.33, 0, 0]} castShadow>
          <boxGeometry args={[0.66, 0.17, 0.34]} />
          <meshStandardMaterial color="#e7677d" roughness={0.85} />
        </mesh>
        <mesh position={[0.33, 0, 0]} castShadow>
          <boxGeometry args={[0.66, 0.17, 0.34]} />
          <meshStandardMaterial color="#4f7fbf" roughness={0.85} />
        </mesh>
      </group>
    );
  return null;
}
/** Eau salée : bécher et deux tiges de graphite. */
export function BecherSel({ branche }) {
  return (
    <group>
      <GrandBecher rayon={0.42} h={0.78} niveau={0.62} couleur="#d5ecf3" vmax={150} />
      {branche && (
        <>
          {[-0.22, 0.22].map((x) => (
            <mesh key={x} position={[x, 0.62, 0]} castShadow>
              <cylinderGeometry args={[0.03, 0.03, 0.95, 14]} />
              <meshStandardMaterial color="#33363b" metalness={0.4} roughness={0.45} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}

// ——— Multimètre ——————————————————————————————————————————————————————————————————————————————
export function Multimetre({ role, texte, unite, depasse, calibre, l = 1.35, h = 1.9 }) {
  const face = useToile(
    (g, w, H) => {
      g.fillStyle = '#23282f';
      g.fillRect(0, 0, w, H);
      g.fillStyle = texte ? '#c9d9b8' : '#8f9a86';
      g.fillRect(w * 0.08, H * 0.05, w * 0.84, H * 0.24);
      g.fillStyle = '#11180f';
      g.textAlign = 'right';
      g.textBaseline = 'middle';
      g.font = `800 ${H * 0.15}px ui-monospace, Menlo, monospace`;
      if (texte) g.fillText(texte, w * 0.77, H * 0.18, w * 0.62);
      g.font = `800 ${H * 0.07}px system-ui`;
      if (texte) g.fillText(unite, w * 0.9, H * 0.22);
      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.font = `800 ${H * 0.062}px system-ui`;
      g.fillText(role === 'A' ? 'AMPÈREMÈTRE' : 'VOLTMÈTRE', w / 2, H * 0.345, w * 0.86);
      const cal = role === 'A' ? [['10 A', -0.8], ['2 A', 0], ['200 mA', 0.8]] : [['200 V', -0.8], ['20 V', 0], ['2 V', 0.8]];
      cal.forEach(([t, a]) => {
        g.fillStyle = t === calibre ? '#ffcf3a' : '#aeb9c6';
        g.font = `${t === calibre ? 900 : 700} ${H * 0.045}px system-ui`;
        g.fillText(t, w / 2 + Math.sin(a) * w * 0.38, H * 0.58 - Math.cos(a) * H * 0.165);
      });
      g.font = `800 ${H * 0.055}px system-ui`;
      g.fillStyle = '#ff8f86';
      g.fillText(role, w * 0.28, H * 0.82);
      g.fillStyle = '#dfe6ee';
      g.fillText('COM', w * 0.72, H * 0.82);
    },
    `${role}${texte}${unite}${depasse}${calibre}`,
    512,
    720,
  );
  const angle = { '10 A': -0.8, '2 A': 0, '200 mA': 0.8, '200 V': -0.8, '20 V': 0, '2 V': 0.8 }[calibre] ?? 0;
  return (
    <group rotation={[-0.42, 0, 0]}>
      <mesh position={[0, h / 2, -0.06]} castShadow receiveShadow>
        <boxGeometry args={[l + 0.16, h + 0.16, 0.3]} />
        <meshStandardMaterial color={role === 'A' ? '#e8a91a' : '#d9531e'} roughness={0.6} />
      </mesh>
      <mesh position={[0, h / 2, 0.095]}>
        <planeGeometry args={[l, h]} />
        <meshStandardMaterial map={face} roughness={0.5} emissive="#ffffff" emissiveMap={face} emissiveIntensity={0.22} />
      </mesh>
      <group position={[0, h * 0.42, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.08, 36]} />
        </mesh>
        <mesh position={[Math.sin(angle) * 0.12, 0.05, -Math.cos(angle) * 0.12]} rotation={[0, -angle, 0]}>
          <boxGeometry args={[0.04, 0.02, 0.2]} />
          <meshBasicMaterial color="#ffcf3a" />
        </mesh>
      </group>
      {[[-0.22, '#c62828'], [0.22, '#111418']].map(([x, c]) => (
        <group key={x} position={[x * l, h * 0.1, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.075, 0.02, 10, 24]} />
            <meshStandardMaterial color={c} roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* béquille */}
      <mesh position={[0, h * 0.42, -0.42]} rotation={[0.62, 0, 0]} material={plastiqueNoir()}>
        <boxGeometry args={[l * 0.7, h * 0.72, 0.05]} />
      </mesh>
    </group>
  );
}
/** Douilles du multimètre dans le repère de la table, appareil posé en (x, z). */
export function douille(place, cote, l = 1.35, h = 1.9) {
  const [x, y, z] = [cote * 0.22 * l, h * 0.1, 0.16];
  const a = -0.42;
  return [place[0] + x, y * Math.cos(a) - z * Math.sin(a), place[1] + y * Math.sin(a) + z * Math.cos(a)];
}
