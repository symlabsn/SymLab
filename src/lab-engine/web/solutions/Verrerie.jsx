'use client';
// Verrerie des solutions : fiole jaugée, pissette, pipette et sa poire, loupe sur le ménisque, tas de
// cristaux, échelle de teintes. 1 unité = 10 cm : le niveau du liquide vient du volume réel.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { matBois } from '../commun/marche';
import { hauteurEn, formeTas } from '../mole/Tas';
import { Tranche, jauge, rayonDe } from '../paillasse/montages';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';

/** Joue une fois le dernier geste du modèle : `g.current` = { nom, u de 0 à 1 }. */
export function useGeste(m, duree = 1.7) {
  const g = useRef({ nom: '', u: 1 });
  const vu = useRef(m.n);
  const [actif, setActif] = useState('');
  // Deuxième moitié du geste : ce qui était en route est arrivé.
  const [arrive, setArrive] = useState(true);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    if (vu.current === m.n) return;
    vu.current = m.n;
    if (!anime || !m.geste) return;
    g.current = { nom: m.geste, u: 0 };
    setActif(m.geste);
    setArrive(false);
    invalidate();
  }, [m.n, m.geste, anime, invalidate]);
  useFrame((_, dt) => {
    const x = g.current;
    if (x.u >= 1) return;
    x.u = Math.min(1, x.u + (Math.min(dt, 0.08) * rythme()) / duree);
    if (x.u > 0.42 && !arrive) setArrive(true);
    if (x.u >= 1) setActif('');
    invalidate();
  });
  return { g, actif, arrive };
}
/** Valeur affichée qui rejoint sa cible par petits pas (couleur d'une solution qui se mélange). */
export function useLisse(cible, vitesse = 1.8) {
  const [v, setV] = useState(cible);
  const x = useRef(cible);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (x.current === cible) return;
    x.current = anime ? THREE.MathUtils.damp(x.current, cible, vitesse, Math.min(dt, 0.08)) : cible;
    if (Math.abs(x.current - cible) < Math.max(0.002, Math.abs(cible) * 0.02)) x.current = cible;
    if (x.current === cible || Math.abs(x.current - v) > Math.max(0.004, Math.abs(cible - v) * 0.08)) setV(x.current);
    invalidate();
  });
  return v;
}
/** Aller-retour d'un point à un autre : 0 au départ, 1 pendant le geste. */
export const plateau = (u, a = 0.25, b = 0.75) => THREE.MathUtils.smoothstep(u, 0, a) * (1 - THREE.MathUtils.smoothstep(u, b, 1));

// ——— Fiole jaugée ———————————————————————————————————————————————————————————————————————————
const BASE = [[0, 0], [0.212, 0.004], [0.25, 0.048], [0.267, 0.16], [0.255, 0.285], [0.204, 0.43], [0.12, 0.56], [0.068, 0.655], [0.062, 0.74], [0.062, 1.56]];
const echelleDe = (V) => Math.cbrt(V / 100);
const profils = {};
const profil = (V) => (profils[V] ??= (() => {
  const k = echelleDe(V);
  const p = BASE.map(([r, y]) => [r * k, y * k]);
  return { k, p, niveau: jauge(p, 600), rayon: rayonDe(p) };
})());
export const hauteurJauge = (V) => profil(V).niveau(V);
export const hauteurFiole = (V) => 1.56 * echelleDe(V);
/** `eau` en mL ; `bas`/`haut` : couleurs du liquide au fond et en surface (mélange pas fait). */
export function Fiole({ V, eau = 0, bas, haut, opBas = 0.6, opHaut = 0.45, bouchee = false, children, ...props }) {
  const { k, p, niveau, rayon } = profil(V);
  const verre = useVerre({ opacite: 0.12, bord: 0.7 });
  const geo = useMemo(() => revolution([...p.map(([r, y]) => [r + 0.012, y]), [0.085 * k + 0.012, 1.6 * k], [0.09 * k + 0.012, 1.62 * k]], 60), [p, k]);
  const yT = niveau(V);
  const etiquette = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.shadowColor = 'rgba(8,24,60,.9)';
      g.shadowBlur = 7;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.44}px system-ui`;
      g.fillText(`${V} mL`, l / 2, h * 0.36);
      g.font = `600 ${h * 0.24}px system-ui`;
      g.fillText('20 °C', l / 2, h * 0.76);
    },
    `fiole${V}`,
    256,
    128,
  );
  const y = eau ? niveau(Math.min(eau, V * 1.1)) : 0;
  const yBas = bas ? Math.min(y, niveau(Math.min(eau, V) * 0.62)) : 0;
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      {bas && <Tranche rayon={(h) => rayon(h) - 0.004} y0={0.006} y1={Math.max(0.006, yBas)} couleur={bas} opacite={opBas} vitesse={2.2} />}
      <Tranche rayon={(h) => rayon(h) - 0.004} y0={Math.max(0.006, yBas)} y1={Math.max(0.006, y)} couleur={haut} opacite={opHaut} vitesse={2.2} />
      <mesh position={[0, yT, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={7}>
        <torusGeometry args={[0.062 * k + 0.014, 0.006, 8, 40]} />
        <meshBasicMaterial color="#0b3ea8" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.24 * k, 0]} renderOrder={8}>
        <cylinderGeometry args={[0.262 * k + 0.018, 0.262 * k + 0.018, 0.2 * k, 30, 1, true, -0.55, 1.1]} />
        <meshBasicMaterial map={etiquette} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {bouchee && (
        <group position={[0, 1.6 * k, 0]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.075 * k, 0.062 * k, 0.16, 24]} />
            <meshPhysicalMaterial color="#2c6fc4" roughness={0.4} clearcoat={0.5} />
          </mesh>
          <mesh position={[0, 0.13, 0]} castShadow>
            <cylinderGeometry args={[0.11 * k, 0.11 * k, 0.06, 6]} />
            <meshPhysicalMaterial color="#2c6fc4" roughness={0.4} clearcoat={0.5} />
          </mesh>
        </group>
      )}
      {children}
    </group>
  );
}
export function Bouchon({ V = 100, ...props }) {
  const k = echelleDe(V);
  return (
    <group {...props}>
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.11 * k, 0.11 * k, 0.06, 6]} />
        <meshPhysicalMaterial color="#2c6fc4" roughness={0.4} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.062 * k, 0.075 * k, 0.16, 24]} />
        <meshPhysicalMaterial color="#2c6fc4" roughness={0.4} clearcoat={0.5} />
      </mesh>
    </group>
  );
}

// ——— Pissette ———————————————————————————————————————————————————————————————————————————————
/** Bec au point (0, 0) : le corps est à droite et au-dessous. */
export function Pissette({ niveau = 0.7, ...props }) {
  const corps = useMemo(() => revolution([[0, 0], [0.33, 0.005], [0.36, 0.05], [0.36, 0.95], [0.31, 1.12], [0.17, 1.24], [0.17, 1.32]], 44), []);
  const tube = useMemo(() => {
    const V3 = (x, y) => new THREE.Vector3(x, y, 0);
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.62, -0.9), V3(0.62, 0.1), V3(0.56, 0.36), V3(0.34, 0.36), V3(0.1, 0.16), V3(0, 0)], false, 'centripetal'), 60, 0.026, 12);
  }, []);
  const etiquette = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#1553c1';
      g.fillRect(0, 0, l, h * 0.16);
      g.fillRect(0, h * 0.84, l, h * 0.16);
      g.fillStyle = '#10233f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.24}px system-ui`;
      g.fillText('EAU', l / 2, h * 0.38);
      g.fillText('DISTILLÉE', l / 2, h * 0.64, l * 0.9);
    },
    'pissette',
    320,
    220,
  );
  return (
    <group {...props}>
      <mesh geometry={tube} castShadow>
        <meshPhysicalMaterial color="#f2f6f8" roughness={0.3} transparent opacity={0.8} />
      </mesh>
      <group position={[0.62, -1.18, 0]}>
        <mesh geometry={corps} castShadow receiveShadow renderOrder={5}>
          <meshPhysicalMaterial color="#f7fafb" roughness={0.42} transparent opacity={0.62} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.02 + 0.45 * niveau, 0]} renderOrder={3}>
          <cylinderGeometry args={[0.345, 0.335, 0.9 * niveau, 36]} />
          <meshPhysicalMaterial color="#b9def0" roughness={0.08} transparent opacity={0.6} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.52, 0]} renderOrder={7}>
          <cylinderGeometry args={[0.366, 0.366, 0.44, 40, 1, true, -1, 2]} />
          <meshStandardMaterial map={etiquette} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.31, 0]} castShadow>
          <cylinderGeometry args={[0.185, 0.2, 0.16, 28]} />
          <meshPhysicalMaterial color="#1f6fe0" roughness={0.4} clearcoat={0.4} />
        </mesh>
      </group>
    </group>
  );
}

// ——— Pipette jaugée et poire ———————————————————————————————————————————————————————————————————
/** Pointe en y = 0. `k` : remplissage de 0 à 1. */
export function Pipette({ v = 10, k = 0, couleur, opacite = 0.8, ...props }) {
  const verre = useVerre({ opacite: 0.14, bord: 0.75 });
  const R = 0.075 + v * 0.0035;
  const pr = useMemo(() => [[0.008, 0], [0.026, 0.12], [0.028, 0.72], [R, 0.86], [R, 1.22], [0.028, 1.36], [0.028, 2]], [R]);
  const geo = useMemo(() => revolution(pr.map(([r, y]) => [r + 0.008, y]), 36), [pr]);
  const rayon = useMemo(() => rayonDe(pr), [pr]);
  const marque = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.shadowColor = 'rgba(8,24,60,.9)';
      g.shadowBlur = 8;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.62}px system-ui`;
      g.fillText(`${v} mL`, l / 2, h / 2);
    },
    `pip${v}`,
    256,
    96,
  );
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
      <Tranche rayon={rayon} y0={0.02} y1={0.02 + k * 1.58} couleur={couleur} opacite={opacite} vitesse={3} />
      <mesh position={[0, 1.6, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={7}>
        <torusGeometry args={[0.038, 0.005, 8, 28]} />
        <meshBasicMaterial color="#d2281e" toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.04, 0]} renderOrder={8}>
        <cylinderGeometry args={[R + 0.012, R + 0.012, 0.13, 28, 1, true, -1.3, 2.6]} />
        <meshBasicMaterial map={marque} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Poire à trois valves */}
      <mesh position={[0, 2.06, 0]} castShadow>
        <cylinderGeometry args={[0.042, 0.05, 0.24, 18]} />
        <meshPhysicalMaterial color="#9c2219" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.38, 0]} scale={[1, 1.12, 1]} castShadow>
        <sphereGeometry args={[0.22, 32, 24]} />
        <meshPhysicalMaterial color="#b3281d" roughness={0.55} clearcoat={0.2} />
      </mesh>
      <mesh position={[0, 2.66, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.12, 16]} />
        <meshPhysicalMaterial color="#9c2219" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.09, 0.055]} castShadow>
        <sphereGeometry args={[0.035, 14, 10]} />
        <meshStandardMaterial color="#e8e2d2" roughness={0.5} />
      </mesh>
    </group>
  );
}

// ——— Cristaux —————————————————————————————————————————————————————————————————————————————————
const geoCristal = () => {
  const g = new THREE.OctahedronGeometry(1, 0);
  g.scale(1, 1.35, 0.8);
  return g;
};
let [oct, cube] = [null, null];
/** Tas de `masse` grammes (1 g occupe environ 1 mL) dans un récipient de rayon `R`. */
export function Cristaux({ masse, R = 0.4, forme = 'cube', couleur = '#ffffff', taille = 0.014, ...props }) {
  const ref = useRef();
  const N = 620;
  const semis = useMemo(() => {
    const r = alea(forme.length * 7 + 3);
    return Array.from({ length: N }, () => ({ a: r() * 6.283, d: Math.sqrt(r()), rx: r() * 6, ry: r() * 6, s: 0.6 + r() * 0.8, k: 0.75 + r() * 0.35 }));
  }, [forme]);
  const f = formeTas(Math.max(1e-7, masse / 1000), R);
  const n = Math.min(N, Math.round(24 + 700 * Math.min(1, (f.r / 0.32) ** 2)));
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    semis.forEach((s, i) => {
      const d = s.d * f.r * 0.98;
      o.position.set(Math.cos(s.a) * d, hauteurEn(f, d) + taille * 0.3, Math.sin(s.a) * d);
      o.rotation.set(s.rx, s.ry, 0);
      o.scale.setScalar(i < n ? taille * s.s : 0);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(couleur).multiplyScalar(s.k));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
  });
  const nappe = useMemo(() => revolution(Array.from({ length: 14 }, (_, i) => [(f.r * i) / 13, hauteurEn(f, (f.r * i) / 13)]), 40), [f.r, f.plat, f.pic]); // eslint-disable-line react-hooks/exhaustive-deps
  if (masse <= 0) return null;
  return (
    <group {...props}>
      <mesh geometry={nappe} receiveShadow castShadow>
        <meshStandardMaterial color={couleur} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      {f.plat > 0.004 && (
        <mesh position={[0, f.plat / 2, 0]}>
          <cylinderGeometry args={[f.r, f.r, f.plat, 40, 1, true]} />
          <meshStandardMaterial color={couleur} roughness={0.8} />
        </mesh>
      )}
      <instancedMesh ref={ref} args={[forme === 'cube' ? (cube ??= new THREE.BoxGeometry(1.4, 1.4, 1.4)) : (oct ??= geoCristal()), undefined, N]} castShadow receiveShadow>
        <meshStandardMaterial roughness={0.2} metalness={0.05} envMapIntensity={1.5} />
      </instancedMesh>
    </group>
  );
}
/** Spatule double ; la cuillère est à l'origine, le manche monte vers la droite. */
export function Spatule({ charge = 0, couleur, forme, ...props }) {
  return (
    <group {...props}>
      <mesh position={[0, 0.012, 0]} scale={[1, 0.28, 0.62]} material={inox()} castShadow>
        <sphereGeometry args={[0.1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      </mesh>
      <mesh position={[0.56, 0.17, 0]} rotation={[0, 0, 0.32]} material={inox()} castShadow>
        <boxGeometry args={[1, 0.016, 0.05]} />
      </mesh>
      {charge > 0 && <Cristaux masse={charge} R={0.08} couleur={couleur} forme={forme} taille={0.011} position={[0, 0.004, 0]} />}
    </group>
  );
}

// ——— Loupe sur le trait de jauge ———————————————————————————————————————————————————————————————
/** `ecart` : volume au-dessus (+) ou au-dessous (−) du trait, en mL. */
export function Loupe({ ecart, couleur, V, ...props }) {
  const e = Math.max(-5, Math.min(3.2, ecart));
  const tex = useToile(
    (g, l, h) => {
      const c = l / 2;
      g.clearRect(0, 0, l, h);
      g.save();
      g.beginPath();
      g.arc(c, c, c, 0, 7);
      g.clip();
      g.fillStyle = '#eef5fb';
      g.fillRect(0, 0, l, h);
      const [x0, x1] = [l * 0.27, l * 0.73];
      const y = h / 2 - e * h * 0.13;
      g.fillStyle = couleur;
      g.beginPath();
      g.moveTo(x0, y - h * 0.085);
      g.quadraticCurveTo(x0 + l * 0.04, y, c, y);
      g.quadraticCurveTo(x1 - l * 0.04, y, x1, y - h * 0.085);
      g.lineTo(x1, h);
      g.lineTo(x0, h);
      g.fill();
      g.strokeStyle = 'rgba(20,50,90,.55)';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(x0, y - h * 0.085);
      g.quadraticCurveTo(x0 + l * 0.04, y, c, y);
      g.quadraticCurveTo(x1 - l * 0.04, y, x1, y - h * 0.085);
      g.stroke();
      g.strokeStyle = '#8fa9c4';
      g.lineWidth = 9;
      for (const x of [x0, x1]) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      const bon = Math.abs(ecart) <= 0.26;
      g.strokeStyle = bon ? '#15803d' : '#d2281e';
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(x0 - l * 0.05, h / 2);
      g.lineTo(x1 + l * 0.05, h / 2);
      g.stroke();
      g.fillStyle = g.strokeStyle;
      g.font = `800 ${h * 0.075}px system-ui`;
      g.textAlign = 'center';
      g.fillText('trait', l * 0.86, h / 2 - h * 0.025);
      g.restore();
    },
    `${ecart.toFixed(2)}|${couleur}|${V}`,
    512,
    512,
  );
  return (
    <group {...props}>
      <mesh>
        <circleGeometry args={[0.6, 56]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.004]}>
        <circleGeometry args={[0.6, 56]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} roughness={0.05} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh material={plastiqueNoir()} castShadow>
        <torusGeometry args={[0.625, 0.042, 14, 64]} />
      </mesh>
      <mesh position={[0, -0.92, -0.02]} material={inox()} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.56, 14]} />
      </mesh>
      <mesh position={[0, -1.2, -0.02]} material={plastiqueNoir()} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.36, 0.06, 36]} />
      </mesh>
    </group>
  );
}

// ——— Échelle de teintes —————————————————————————————————————————————————————————————————————————
function TubeTeinte({ couleur, opacite, texte, fort, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.65 });
  const geo = useMemo(() => revolution([[0, 0], [0.07, 0.012], [0.1, 0.06], [0.11, 0.13], [0.11, 1.1], [0.125, 1.12]], 32), []);
  const eti = useToile(
    (g, l, h) => {
      g.fillStyle = fort ? '#ffcf3a' : '#ffffff';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#10233f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.72}px system-ui`;
      g.fillText(texte, l / 2, h * 0.54, l * 0.92);
    },
    texte + fort,
    160,
    80,
  );
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <mesh position={[0, 0.47, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.098, 0.09, 0.84, 28]} />
        <meshPhysicalMaterial color={couleur} transparent opacity={opacite} roughness={0.06} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.06, 0.252]}>
        <planeGeometry args={[0.3, 0.15]} />
        <meshBasicMaterial map={eti} toneMapped={false} />
      </mesh>
    </group>
  );
}
/** `tubes` : [{ texte, couleur, opacite, fort }]. */
export function Portoir({ tubes, ...props }) {
  const l = tubes.length * 0.36 + 0.14;
  return (
    <group {...props}>
      <mesh position={[0, 0.62, -0.19]} castShadow receiveShadow>
        <boxGeometry args={[l, 1.24, 0.03]} />
        <meshStandardMaterial color="#fbfbfb" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={matBois('clair')} castShadow receiveShadow>
        <boxGeometry args={[l, 0.06, 0.42]} />
      </mesh>
      <mesh position={[0, 0.1, 0.23]} material={matBois('clair')} castShadow receiveShadow>
        <boxGeometry args={[l, 0.2, 0.035]} />
      </mesh>
      {tubes.map((t, i) => (
        <TubeTeinte key={t.texte} {...t} position={[(i - (tubes.length - 1) / 2) * 0.36, 0.16, 0]} />
      ))}
    </group>
  );
}
/** Agitateur magnétique : le plateau est à y = 0,36. */
export function AgitateurMagnetique({ marche }) {
  const barreau = useRef();
  const v = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.08);
    v.current = THREE.MathUtils.damp(v.current, marche ? 11 : 0, 2.2, d);
    if (!anime || v.current < 0.03 || !barreau.current) return;
    barreau.current.rotation.y += v.current * d * rythme();
    invalidate();
  });
  return (
    <group>
      <mesh position={[0, 0.17, 0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.3, 1.66]} />
        <meshPhysicalMaterial color="#e8ecef" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.34, 0]} material={inox()} receiveShadow>
        <cylinderGeometry args={[0.66, 0.66, 0.04, 48]} />
      </mesh>
      <group position={[0.4, 0.2, 0.92]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.1, 0.11, 0.08, 28]} />
        </mesh>
        <mesh position={[marche ? 0.04 : -0.04, 0.05, 0.045]}>
          <boxGeometry args={[0.02, 0.07, 0.01]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
      <mesh position={[-0.4, 0.2, 0.915]}>
        <circleGeometry args={[0.04, 20]} />
        <meshBasicMaterial color={marche ? '#35e06a' : '#56635a'} toneMapped={false} />
      </mesh>
      <group ref={barreau} position={[0, 0.43, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.035, 0.3, 6, 16]} />
          <meshPhysicalMaterial color="#f5f6f7" roughness={0.3} clearcoat={0.6} />
        </mesh>
      </group>
    </group>
  );
}
