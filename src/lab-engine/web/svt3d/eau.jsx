'use client';
// L'eau et ses microbes (bibliothèque SVT, L11) : vibrions cholériques nageurs, modèle géant, filtre
// à sable en coupe, bocaux d'eau plus ou moins trouble, flacon d'eau de Javel, minuteur. Mètres.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { onduler, Particules, TEMPS, useAmbiance } from './Ambiance';
import { alea } from './bruit';
import { boyau, Grains } from './corps';
import { revolution } from './geometrie';
import { Becher, Ebullition, useVerre } from './verrerie';
import { texteToile } from './ferme';

// ——— Vibrion ——————————————————————————————————————————————————————————————————————————————————

/** Corps en virgule (longueur ≈ 1, tête vers +x) et flagelle qui part en arrière. */
const corpsVibrion = (() => {
  let g = null;
  return () => (g ??= boyau([[-0.46, 0, 0.1], [-0.28, 0, -0.03], [0, 0, -0.09], [0.28, 0, -0.03], [0.46, 0, 0.1]], (u) => 0.155 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u * 2 - 1), 5)), 0.5), 44, 18));
})();
const flagelleVibrion = (() => {
  let g = null;
  return () => (g ??= boyau(Array.from({ length: 16 }, (_, i) => [-0.42 - i * 0.085, 0, 0.1]), (u) => 0.02 * (1 - u * 0.5), 70, 6));
})();
let mats = null;
const materiaux = () =>
  (mats ??= {
    corps: new THREE.MeshPhysicalMaterial({ color: '#3f8fd8', roughness: 0.35, clearcoat: 0.6, emissive: '#123a66', emissiveIntensity: 0.5 }),
    flagelle: onduler(new THREE.MeshStandardMaterial({ color: '#a9d4ff', roughness: 0.5, emissive: '#3a6ea8', emissiveIntensity: 0.4 }), { debut: -0.42, fin: -1.7, amplitude: 0.13, frequence: 9, vitesse: 16, puissance: 0.6 }),
    mort: new THREE.MeshStandardMaterial({ color: '#8b9099', roughness: 0.9, transparent: true, opacity: 0.75 }),
  });

/** Vibrions dans une loupe de rayon 1 : `vivants` nagent, `morts` restent immobiles et gris. */
export function Vibrions({ vivants = 0, morts = 0, taille = 0.2, rayon = 0.86, graine = 3, profondeur = 0.16 }) {
  const n = 80;
  const refs = [useRef(), useRef(), useRef()];
  const { anime } = useAmbiance();
  const l = useMemo(() => {
    const r = alea(500 + graine);
    return Array.from({ length: n }, () => {
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * rayon * 0.9;
      return { x: Math.cos(a) * d, y: Math.sin(a) * d, z: (r() - 0.5) * profondeur, a: r() * 6.28, v: 0.16 + r() * 0.2, w: r() * 6.28, k: 0.8 + r() * 0.4, dernier: 0 };
    });
  }, [graine, rayon, profondeur]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const temps = useRef(null);
  useFrame(() => {
    const dt = temps.current === null ? 0 : Math.min(0.06, TEMPS.value - temps.current);
    temps.current = TEMPS.value;
    const poser = (p, i, ref) => {
      o.position.set(p.x, p.y, p.z);
      // Le corps est modelé dans le plan xz : on le couche dans le plan de la loupe.
      o.rotation.set(Math.PI / 2, 0, 0);
      o.rotation.order = 'ZXY';
      o.rotation.z = p.a;
      o.scale.setScalar(taille * p.k);
      o.updateMatrix();
      ref.setMatrixAt(i, o.matrix);
    };
    const [c, f, m] = refs.map((x) => x.current);
    if (!c) return;
    c.count = f.count = Math.min(n, vivants);
    m.count = Math.min(n - c.count, morts);
    for (let i = 0; i < c.count; i++) {
      const p = l[i];
      if (anime) {
        p.a += Math.sin(TEMPS.value * 1.7 + p.w) * dt * 1.4;
        p.x += Math.cos(p.a) * p.v * dt;
        p.y += Math.sin(p.a) * p.v * dt;
        if (Math.hypot(p.x, p.y) > rayon) {
          p.a = Math.atan2(-p.y, -p.x) + Math.sin(p.w) * 0.6;
          const k = rayon / Math.hypot(p.x, p.y);
          p.x *= k;
          p.y *= k;
        }
      }
      poser(p, i, c);
      poser(p, i, f);
    }
    for (let i = 0; i < m.count; i++) poser(l[n - 1 - i], i, m);
    for (const x of [c, f, m]) x.instanceMatrix.needsUpdate = true;
  });
  const mt = materiaux();
  return (
    <>
      <instancedMesh ref={refs[0]} args={[corpsVibrion(), mt.corps, n]} frustumCulled={false} />
      <instancedMesh ref={refs[1]} args={[flagelleVibrion(), mt.flagelle, n]} frustumCulled={false} />
      <instancedMesh ref={refs[2]} args={[corpsVibrion(), mt.mort, n]} frustumCulled={false} />
    </>
  );
}

/** Modèle géant posé sur un socle : corps en virgule, flagelle qui bat. */
export function VibrionGeant(props) {
  const m = materiaux();
  return (
    <group {...props}>
      <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.39, 0.05, 48]} />
        <meshStandardMaterial color="#e6ddcd" roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.12, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.14, 10]} />
        <meshStandardMaterial color="#9aa2ab" metalness={0.6} roughness={0.35} />
      </mesh>
      <group rotation={[Math.PI / 2 - 0.35, 0, 0.1]} position={[0.08, 0.04, 0]} scale={0.62}>
        <mesh geometry={corpsVibrion()} material={m.corps} castShadow />
        <mesh geometry={flagelleVibrion()} material={m.flagelle} castShadow />
      </group>
    </group>
  );
}

// ——— Récipients ———————————————————————————————————————————————————————————————————————————————

/** Aspect d'une eau : `trouble` de 0 (limpide) à 1 (boueuse). */
export const teinteEau = (trouble) => `#${new THREE.Color('#8fcdec').lerp(new THREE.Color('#8d6b37'), Math.min(1, trouble * 1.15)).getHexString()}`;
export const opaciteEau = (trouble) => 0.55 + Math.min(1, trouble * 1.1) * 0.4;

/** Particules de terre en suspension dans une eau trouble. */
function Suspension({ trouble, rayon, hauteur }) {
  if (trouble < 0.06) return null;
  return (
    <Particules
      key={trouble}
      nombre={Math.round(20 + trouble * 90)}
      taille={0.012}
      couleur="#6b4c22"
      opacite={0.75}
      init={(i, p, r) => {
        p.a = r() * 6.28;
        p.d = Math.sqrt(r()) * rayon * 0.92;
        p.y = 0.01 + r() * hauteur * 0.95;
        p.f = r() * 6;
      }}
      maj={(p, dt) => {
        p.a += dt * 0.15;
        p.x = Math.cos(p.a) * p.d;
        p.z = Math.sin(p.a) * p.d;
        p.y += Math.sin(TEMPS.value * 0.6 + p.f) * dt * 0.004;
        return true;
      }}
    />
  );
}

/** Bidon-réserve étiqueté (eau du marigot, du puits, du robinet). */
export function Reserve({ nom, trouble, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.6 });
  const geo = useMemo(() => revolution([[0, 0.004], [0.125, 0], [0.135, 0.012], [0.135, 0.27], [0.1, 0.32], [0.062, 0.335], [0.062, 0.37]], 44), []);
  const map = useMemo(() => texteToile([nom], { fond: '#ffffff', largeur: 320, hauteur: 110, taille: 52 }), [nom]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <mesh position={[0, 0.13, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.129, 0.127, 0.245, 40]} />
        <meshPhysicalMaterial color={teinteEau(trouble)} transparent opacity={opaciteEau(trouble)} roughness={0.08} depthWrite={false} />
      </mesh>
      <Suspension trouble={trouble} rayon={0.12} hauteur={0.24} />
      <mesh position={[0, 0.385, 0]} castShadow>
        <cylinderGeometry args={[0.068, 0.068, 0.04, 30]} />
        <meshStandardMaterial color="#2b69b5" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.15, 0]} rotation={[0, -0.72, 0]} renderOrder={7}>
        <cylinderGeometry args={[0.1375, 0.1375, 0.075, 30, 1, true, 0, 1.44]} />
        <meshStandardMaterial map={map} roughness={0.7} />
      </mesh>
    </group>
  );
}

/** Grand bécher d'échantillon ; il bout si `bout`. */
export function Echantillon({ trouble, bout = false, ...props }) {
  return (
    <group {...props}>
      <group scale={4}>
        <Becher rayon={0.034} hauteur={0.085} remplissage={0.72} couleur={teinteEau(trouble)} opaciteLiquide={opaciteEau(trouble)} volume={1000} />
      </group>
      <Suspension trouble={trouble} rayon={0.125} hauteur={0.24} />
      {bout && (
        <group scale={3.6}>
          <Ebullition rayon={0.032} hauteur={0.066} force={1.4} />
        </group>
      )}
    </group>
  );
}

/** Filtre en coupe : tissu, sable fin, sable grossier, gravier ; l'eau goutte si `coule`. */
export function Filtre({ coule = false, trouble = 0.8, ...props }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const R = 0.15;
  const geo = useMemo(() => revolution([[0.022, 0], [0.022, 0.05], [R, 0.15], [R, 0.62], [R + 0.008, 0.625]], 44), []);
  const gravier = useMemo(() => couche(110, 0.14, 0.25, 0.02, 0.028, 1), []);
  const gros = useMemo(() => couche(260, 0.26, 0.33, 0.011, 0.015, 2), []);
  const bois = '#7a5532';
  return (
    <group {...props}>
      {[-0.21, 0.21].map((x) => (
        <mesh key={x} position={[x, 0.4, -0.06]} castShadow>
          <boxGeometry args={[0.035, 0.8, 0.035]} />
          <meshStandardMaterial color={bois} roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 0.6, -0.06]} castShadow>
        <boxGeometry args={[0.46, 0.03, 0.05]} />
        <meshStandardMaterial color={bois} roughness={0.85} />
      </mesh>
      <group position={[0, 0.4, 0]}>
        <mesh geometry={geo} material={verre} renderOrder={6} />
        <Grains places={gravier} />
        <Grains places={gros} />
        <mesh position={[0, 0.375, 0]} castShadow>
          <cylinderGeometry args={[R - 0.006, R - 0.006, 0.09, 40]} />
          <meshStandardMaterial color="#d9b77c" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.428, 0]}>
          <cylinderGeometry args={[R - 0.004, R - 0.004, 0.014, 40]} />
          <meshStandardMaterial color="#f4f1ea" roughness={1} />
        </mesh>
        {coule && (
          <mesh position={[0, 0.48, 0]} renderOrder={3}>
            <cylinderGeometry args={[R - 0.006, R - 0.006, 0.09, 40]} />
            <meshPhysicalMaterial color={teinteEau(trouble)} transparent opacity={opaciteEau(trouble)} roughness={0.08} depthWrite={false} />
          </mesh>
        )}
      </group>
      {coule && (
        <Particules
          nombre={9}
          taille={0.022}
          couleur="#bfe4ff"
          opacite={0.95}
          init={(i, p, r, premier) => {
            p.x = 0;
            p.z = 0;
            p.age = premier ? r() * 0.4 : 0;
          }}
          maj={(p, dt) => {
            p.age += dt;
            p.y = 0.4 - p.age * p.age * 1.6;
            return p.y > 0.23;
          }}
        />
      )}
    </group>
  );
}
const couche = (n, y0, y1, r0, r1, graine) => {
  const r = alea(graine * 71);
  return Array.from({ length: n }, () => {
    const a = r() * 6.28;
    const y = y0 + r() * (y1 - y0);
    const d = (0.55 + 0.45 * Math.sqrt(r())) * Math.min(0.13, 0.02 + (y - 0.05) * 1.15);
    return [Math.cos(a) * d, y, Math.sin(a) * d, r0 + r() * (r1 - r0)];
  });
};

/** Flacon d'eau de Javel et cuillère-dose. */
export function FlaconJavel(props) {
  const geo = useMemo(() => revolution([[0, 0], [0.07, 0], [0.078, 0.012], [0.078, 0.19], [0.05, 0.235], [0.026, 0.25], [0.026, 0.275], [0, 0.275]], 40), []);
  const map = useMemo(() => texteToile(['EAU DE', 'JAVEL'], { fond: '#1553c1', encre: '#ffffff', largeur: 300, hauteur: 220, taille: 62 }), []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color="#f3f5f2" roughness={0.45} clearcoat={0.3} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.0792, 0.0792, 0.12, 30, 1, true, 0, 1.9]} />
        <meshStandardMaterial map={map} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.29, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.032, 0.045, 24]} />
        <meshStandardMaterial color="#d3262b" roughness={0.5} />
      </mesh>
    </group>
  );
}

/** Minuteur : l'aiguille parcourt les 30 minutes d'attente quand `marche`. */
export function Minuteur({ marche = false, ...props }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useEffect(() => {
    if (ref.current && !marche) ref.current.rotation.z = 0;
  }, [marche]);
  useFrame((_, dt) => {
    if (!marche || !ref.current) return;
    ref.current.rotation.z = anime ? Math.max(-Math.PI, ref.current.rotation.z - Math.min(dt, 0.05) * 1.1) : -Math.PI;
  });
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.085, 0.035, 44]} />
        <meshStandardMaterial color="#d9432f" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.019]}>
        <circleGeometry args={[0.072, 44]} />
        <meshStandardMaterial color="#fbfaf5" roughness={0.6} />
      </mesh>
      {marche && (
        <mesh position={[0, 0, 0.0195]}>
          <circleGeometry args={[0.07, 40, -Math.PI / 2, Math.PI]} />
          <meshBasicMaterial color="#cfe0f8" />
        </mesh>
      )}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[Math.sin((i / 12) * 6.283) * 0.062, Math.cos((i / 12) * 6.283) * 0.062, 0.02]} rotation={[0, 0, (-i / 12) * 6.283]}>
          <planeGeometry args={[i % 3 ? 0.003 : 0.006, 0.013]} />
          <meshBasicMaterial color="#25304a" />
        </mesh>
      ))}
      <group ref={ref} position={[0, 0, 0.022]}>
        <mesh position={[0, 0.024, 0]}>
          <planeGeometry args={[0.006, 0.055]} />
          <meshBasicMaterial color="#c0221d" />
        </mesh>
      </group>
    </group>
  );
}
