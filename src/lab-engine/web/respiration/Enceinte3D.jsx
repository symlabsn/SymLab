'use client';
// Poste « enceinte » : la même enceinte fermée avec et sans animaux, côte à côte. Sondes à dioxygène
// et à dioxyde de carbone, eau de chaux ou BBT, pendule, console qui trace les courbes du modèle.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { INFO_CONTENU, MINUTES_MAX, lecture, rythmeRespiratoire } from '@/lab-engine/models/respiration/modele';
import { Etiquette, Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { criquetSculpte } from '../svt3d/especes';
import { mergeSimple } from '../svt3d/faune';
import { revolution } from '../svt3d/geometrie';
import { useSculpture } from '../svt3d/sculpture/charger';
import { Cable, ConsoleAcquisition, TubeEssai, useEcran, useVerre } from '../svt3d/verrerie';
import { useDouce } from '../nutrition/Effets3D';
import { COULEUR_BBT, fr, minutesTexte } from './affichage';
import { AnimalRespirant, useSouffle } from './corps3d';

export const cadrageEnceinte = (contenu) => (aspect) => {
  const eau = contenu === 'tilapia';
  const d = (eau ? 1.13 : 0.78) * Math.max(1, 1.15 / aspect);
  const cible = [aspect > 0.95 ? 0 : 0.045, eau ? 0.055 : 0.046, 0];
  return { position: [cible[0] + 0.02, cible[1] + d * 0.24, d * 0.97], cible };
};
export const LIMITES_ENCEINTE = { min: 0.25, max: 2.2, polaire: 1.5 };
const R = 0.066;
const H = 0.158;
const X = { air: [-0.115, 0.05], eau: [-0.135, 0.185] };

// ——— Habitants ————————————————————————————————————————————————————————————————————————————————————
const RAMEAU = [[0.03, 0.004, 0.02], [0.006, 0.05, 0.004], [-0.012, 0.1, -0.012], [-0.03, 0.142, -0.02]];
function Criquets() {
  const { donnees } = useSculpture('criquet');
  const { anime } = useAmbiance();
  const l = useMemo(() => {
    if (!donnees) return [];
    const r = alea(6);
    return Array.from({ length: 10 }, (_, i) => {
      const modele = criquetSculpte(donnees);
      const bas = i < 5;
      const a = i * 2.51 + 0.5;
      // Cinq au fond du bocal, cinq accrochés au rameau.
      const u = (i - 5) / 5;
      return { modele, a, p: bas ? [Math.cos(a) * 0.026, 0.001 + (i % 2) * 0.012, Math.sin(a) * 0.026] : [0.024 - u * 0.05, 0.04 + u * 0.085, 0.018 - u * 0.034], r: bas ? [0, a * 1.7, 0] : [0, a, 0.9 + r() * 0.3], w: r() * 6 };
    });
  }, [donnees]);
  const rameau = useMemo(() => boyau(RAMEAU, (u) => 0.0036 - 0.0014 * u, 40, 9), []);
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    for (const { modele, w } of l) {
      modele.os.antenneG?.rotation.set(0, Math.sin(t * 1.7 + w) * 0.2, Math.sin(t * 2.7 + w) * 0.14);
      modele.os.antenneD?.rotation.set(0, Math.sin(t * 1.5 + w + 1) * 0.2, Math.sin(t * 2.4 + w) * 0.14);
    }
  });
  return (
    <>
      <mesh geometry={rameau} castShadow>
        <meshStandardMaterial color="#7a5a38" roughness={0.9} />
      </mesh>
      {l.map((c, i) => (
        <group key={i} position={c.p} rotation={c.r} scale={0.82}>
          <primitive object={c.modele.groupe} />
        </group>
      ))}
    </>
  );
}
function PapierHumide() {
  const g = useMemo(() => {
    const s = new THREE.CircleGeometry(R * 0.94, 40, 0, Math.PI * 2);
    s.rotateX(-Math.PI / 2);
    return s;
  }, []);
  return (
    <mesh geometry={g} position={[0, 0.0065, 0]} receiveShadow>
      <meshPhysicalMaterial color="#d9d3bf" roughness={0.45} clearcoat={0.5} />
    </mesh>
  );
}
/** Vingt vers enroulés sur le papier humide : quatre formes, cinq fois chacune. */
function Vers() {
  const { donnees } = useSculpture('ver');
  const { anime } = useAmbiance();
  const refs = useRef([]);
  const formes = useMemo(() => {
    if (!donnees) return [];
    return [0.03, 0.038, 0.046, 0.024].map((r0, k) => {
      const g = new THREE.BufferGeometry();
      for (const n of ['position', 'color']) g.setAttribute(n, donnees.geo.attributes[n].clone());
      g.setIndex(donnees.geo.index);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
        const a = x / r0 + k;
        const rr = r0 + z + Math.sin(x * 90 + k * 2) * 0.005;
        p.setXYZ(i, Math.cos(a) * rr, y + 0.004 * (1 + Math.sin(x * 60 + k)), Math.sin(a) * rr);
      }
      g.computeVertexNormals();
      return g;
    });
  }, [donnees]);
  useEffect(() => () => formes.forEach((g) => g.dispose()), [formes]);
  const places = useMemo(() => {
    const r = alea(14);
    return Array.from({ length: 20 }, (_, i) => ({ a: r() * 6.28, x: (r() - 0.5) * 0.022, z: (r() - 0.5) * 0.022, y: 0.007 + Math.floor(i / 4) * 0.0052, w: r() * 6 }));
  }, []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 }), []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    places.forEach((q, i) => {
      const m = refs.current[i % 4];
      if (!m) return;
      o.position.set(q.x + Math.sin(t * 0.21 + q.w) * 0.003, q.y, q.z + Math.cos(t * 0.17 + q.w) * 0.003);
      o.rotation.set(0, q.a + t * 0.035 * (i % 2 ? 1 : -1) + Math.sin(t * 0.4 + q.w) * 0.1, 0);
      o.scale.setScalar(0.86);
      o.updateMatrix();
      m.setMatrixAt(Math.floor(i / 4), o.matrix);
    });
    refs.current.forEach((m) => m && (m.instanceMatrix.needsUpdate = true));
  });
  return (
    <>
      <PapierHumide />
      {formes.map((g, i) => (
        <instancedMesh key={i} ref={(m) => (refs.current[i] = m)} args={[g, mat, 5]} castShadow receiveShadow frustumCulled={false} />
      ))}
    </>
  );
}
function Poisson({ temperature }) {
  const phase = useSouffle(rythmeRespiratoire('tilapia', { temperature }));
  const { anime } = useAmbiance();
  const ref = useRef();
  useFrame(() => {
    const t = anime ? TEMPS.value : 0;
    ref.current.position.set(Math.sin(t * 0.32) * 0.022 - 0.012, 0.074 + Math.sin(t * 0.7) * 0.005, Math.cos(t * 0.24) * 0.008);
    ref.current.rotation.y = Math.sin(t * 0.32) * 0.16;
  });
  return (
    <group ref={ref} scale={0.46}>
      <AnimalRespirant id="tilapia" transparent={false} phase={phase} choisi={null} />
    </group>
  );
}

// ——— Verrerie ————————————————————————————————————————————————————————————————————————————————————————
/** Sonde plongée dans l'enceinte par le couvercle. */
function Sonde({ x, couleur, y = 0, bas = 0.055 }) {
  return (
    <group position={[x, y, 0]}>
      <mesh position={[0, 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.0075, 0.0075, 0.045, 20]} />
        <meshStandardMaterial color="#2b3038" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.032, 0]}>
        <cylinderGeometry args={[0.0078, 0.0078, 0.008, 20]} />
        <meshStandardMaterial color={couleur} roughness={0.4} />
      </mesh>
      <mesh position={[0, -bas / 2, 0]}>
        <cylinderGeometry args={[0.0045, 0.0045, bas, 16]} />
        <meshStandardMaterial color="#c9d0d8" roughness={0.25} metalness={0.7} />
      </mesh>
      <mesh position={[0, -bas, 0]}>
        <sphereGeometry args={[0.0052, 16, 10]} />
        <meshStandardMaterial color={couleur} roughness={0.3} />
      </mesh>
    </group>
  );
}
/** Le couvercle se soulève quand on aère. */
function useCouvercle(minutes) {
  const ref = useRef();
  const etat = useRef({ avant: minutes, t: 9 });
  useFrame((_, dt) => {
    const e = etat.current;
    if (e.avant > 0 && minutes === 0) e.t = 0;
    e.avant = minutes;
    e.t += Math.min(dt, 0.1);
    const k = e.t < 2.4 ? Math.sin((e.t / 2.4) * Math.PI) : 0;
    if (ref.current) {
      ref.current.position.y = k * 0.075;
      ref.current.rotation.z = k * 0.22;
    }
  });
  return ref;
}
function EauDeChaux({ trouble }) {
  const c = `#${new THREE.Color('#cfe6ee').lerp(new THREE.Color('#ffffff'), trouble).getHexString()}`;
  return (
    <group>
      <TubeEssai rayon={0.0115} hauteur={0.075} remplissage={0.62} couleur={c} opaciteLiquide={0.32 + trouble * 0.64} />
      <mesh position={[0, 0.079, 0]}>
        <torusGeometry args={[0.0126, 0.0011, 6, 26]} />
        <meshStandardMaterial color="#8a8f96" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}
function Bocal({ x, contenu, plein, minutes, trouble, actions }) {
  const verre = useVerre({ opacite: 0.025, bord: 0.5 });
  const geo = useMemo(() => revolution([[0, 0], [R - 0.004, 0], [R, 0.005], [R, H * 0.86], [R - 0.008, H * 0.95], [R - 0.009, H]], 64), []);
  const couvercle = useCouvercle(minutes);
  return (
    <group position={[x, 0.002, 0]}>
      <Interactif rayon={0.086} nom="Couvercle : ouvrir et aérer" hauteurNom={H + 0.09} onSelect={actions.aerer} desactive={!minutes}>
        <mesh geometry={geo} material={verre} renderOrder={6} />
        <group ref={couvercle}>
          <mesh position={[0, H + 0.004, 0]} castShadow>
            <cylinderGeometry args={[R - 0.003, R - 0.003, 0.017, 48]} />
            <meshStandardMaterial color="#a63d2f" roughness={0.62} />
          </mesh>
          <Sonde x={-0.028} y={H + 0.01} couleur="#1f9bff" />
          <Sonde x={0.028} y={H + 0.01} couleur="#6f7682" />
          <group position={[0, H - 0.09, 0.034]}>
            <EauDeChaux trouble={trouble} />
          </group>
        </group>
      </Interactif>
      {plein ? contenu === 'criquets' ? <Criquets /> : <Vers /> : contenu === 'vers' && <PapierHumide />}
      {!plein && contenu === 'criquets' && (
        <mesh castShadow geometry={rameauVide()}>
          <meshStandardMaterial color="#7a5a38" roughness={0.9} />
        </mesh>
      )}
    </group>
  );
}
let rameau = null;
const rameauVide = () => (rameau ??= boyau(RAMEAU, (u) => 0.0036 - 0.0014 * u, 40, 9));

const AQ = { l: 0.29, h: 0.165, p: 0.125 };
function Thermo({ t }) {
  const h = 0.012 + (clampT(t) / 50) * 0.088;
  return (
    <group>
      <mesh position={[0, 0.055, 0]} renderOrder={4}>
        <capsuleGeometry args={[0.0042, 0.112, 6, 14]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.45} roughness={0.05} depthWrite={false} />
      </mesh>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.0019, 0.0019, h, 10]} />
        <meshStandardMaterial color="#d2231c" emissive="#7a0f0a" emissiveIntensity={0.4} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.0042, 14, 10]} />
        <meshStandardMaterial color="#d2231c" />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[0, 0.012 + i * 0.0176, 0.0043]}>
          <planeGeometry args={[0.006, 0.0008]} />
          <meshBasicMaterial color="#1d2433" />
        </mesh>
      ))}
    </group>
  );
}
const clampT = (t) => Math.min(50, Math.max(0, t));
function Aquarium({ x, plein, minutes, temperature, actions }) {
  const verre = useVerre({ opacite: 0.02, bord: 0.22 });
  const m = useMemo(
    () => ({
      eau: new THREE.MeshPhysicalMaterial({ color: '#8fcfe0', roughness: 0.04, transparent: true, opacity: 0.12, depthWrite: false }),
      joint: new THREE.MeshStandardMaterial({ color: '#20262c', roughness: 0.6 }),
      gravier: new THREE.MeshStandardMaterial({ color: '#b79a72', roughness: 0.95 }),
    }),
    [],
  );
  const gravier = useMemo(() => {
    const r = alea(3);
    return mergeSimple(Array.from({ length: 190 }, () => new THREE.IcosahedronGeometry(0.0035 + r() * 0.0045, 1).scale(1, 0.7, 1).translate((r() - 0.5) * (AQ.l - 0.018), 0.006 + r() * 0.004, (r() - 0.5) * (AQ.p - 0.018))));
  }, []);
  const joints = useMemo(() => {
    const [a, b] = [AQ.l / 2, AQ.p / 2];
    const e = 0.0035;
    const l = [];
    for (const y of [0.002, AQ.h]) for (const z of [b, -b]) l.push(new THREE.BoxGeometry(AQ.l + e, e * 1.8, e * 1.6).translate(0, y, z));
    for (const y of [0.002, AQ.h]) for (const s of [a, -a]) l.push(new THREE.BoxGeometry(e * 1.6, e * 1.8, AQ.p).translate(s, y, 0));
    for (const s of [a, -a]) for (const z of [b, -b]) l.push(new THREE.BoxGeometry(e, AQ.h, e).translate(s, AQ.h / 2, z));
    return mergeSimple(l);
  }, []);
  useEffect(() => () => [gravier, joints, ...Object.values(m)].forEach((q) => q.dispose()), [gravier, joints, m]);
  const couvercle = useCouvercle(minutes);
  return (
    <group position={[x, 0.002, -0.02]}>
      <mesh geometry={joints} material={m.joint} castShadow />
      <mesh geometry={gravier} material={m.gravier} castShadow receiveShadow />
      <mesh material={verre} position={[0, AQ.h / 2, 0]} renderOrder={6}>
        <boxGeometry args={[AQ.l, AQ.h, AQ.p]} />
      </mesh>
      <mesh material={m.eau} position={[0, 0.072, 0]} renderOrder={5}>
        <boxGeometry args={[AQ.l - 0.006, 0.14, AQ.p - 0.006]} />
      </mesh>
      <group position={[-AQ.l / 2 + 0.018, 0.03, AQ.p / 2 - 0.012]}>
        <Thermo t={temperature} />
      </group>
      {plein && <Poisson temperature={temperature} />}
      <Interactif rayon={0.17} nom="Couvercle : ouvrir et aérer" hauteurNom={AQ.h + 0.08} onSelect={actions.aerer} desactive={!minutes} halo={false}>
        <group ref={couvercle}>
          <mesh position={[0, AQ.h + 0.006, 0]} castShadow>
            <boxGeometry args={[AQ.l + 0.008, 0.007, AQ.p + 0.008]} />
            <meshPhysicalMaterial color="#e8f2f6" transparent opacity={0.4} roughness={0.08} depthWrite={false} />
          </mesh>
          <Sonde x={0.095} y={AQ.h + 0.01} couleur="#1f9bff" bas={0.075} />
        </group>
      </Interactif>
    </group>
  );
}
/** Deux prélèvements d'eau colorés au BBT, sur un petit portoir. */
function PortoirBBT({ a, b }) {
  const css = (v) => `rgb(${COULEUR_BBT(v).join()})`;
  return (
    <group position={[0.045, 0.002, 0.125]}>
      <mesh position={[0, 0.006, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.1, 0.012, 0.036]} />
        <meshStandardMaterial color="#caa26c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.045, 0]} castShadow>
        <boxGeometry args={[0.1, 0.006, 0.036]} />
        <meshStandardMaterial color="#caa26c" roughness={0.7} />
      </mesh>
      {[-0.047, 0.047].map((x) => (
        <mesh key={x} position={[x, 0.025, 0]} castShadow>
          <boxGeometry args={[0.006, 0.045, 0.036]} />
          <meshStandardMaterial color="#b98f58" roughness={0.7} />
        </mesh>
      ))}
      {[[-0.022, a, 'Poisson'], [0.022, b, 'Témoin']].map(([x, v, nom]) => (
        <group key={nom} position={[x, 0.012, 0]}>
          <TubeEssai rayon={0.0105} hauteur={0.085} remplissage={0.68} couleur={css(v)} opaciteLiquide={0.86} />
        </group>
      ))}
    </group>
  );
}

// ——— Mesures ——————————————————————————————————————————————————————————————————————————————————————————
function dessinerEcran(g, l, h, { contenu, minutes, temperature }) {
  const air = INFO_CONTENU[contenu].milieu === 'air';
  const u = air ? '%' : 'mg/L';
  g.fillStyle = '#0c1a2c';
  g.fillRect(0, 0, l, h);
  const [x0, y0, L, H2] = [58, 74, l - 80, h - 112];
  const max = air ? 21 : 9.6;
  const min = air ? 16 : 0;
  const maxC = air ? 5 : 9.6;
  const pas = [];
  for (let t = 0; t <= minutes; t += 5) pas.push(t);
  const px = (t) => x0 + (t / MINUTES_MAX) * L;
  g.strokeStyle = '#24405f';
  g.lineWidth = 1.5;
  for (let i = 0; i <= 6; i++) {
    g.beginPath();
    g.moveTo(px(i * 30), y0);
    g.lineTo(px(i * 30), y0 + H2);
    g.stroke();
  }
  for (let i = 0; i <= 4; i++) {
    g.beginPath();
    g.moveTo(x0, y0 + (i / 4) * H2);
    g.lineTo(x0 + L, y0 + (i / 4) * H2);
    g.stroke();
  }
  g.fillStyle = '#8fb0d4';
  g.font = '600 17px system-ui, sans-serif';
  g.textAlign = 'center';
  for (let i = 0; i <= 3; i++) g.fillText(`${i} h`, px(i * 60), h - 14);
  const trace = (cle, temoin, couleur) => {
    g.strokeStyle = couleur;
    g.lineWidth = temoin ? 3 : 5;
    g.setLineDash(temoin ? [9, 8] : []);
    g.beginPath();
    pas.forEach((t, i) => {
      const v = lecture(contenu, t, temperature, temoin)[cle];
      const y = y0 + H2 - ((cle === 'o2' ? v - min : v) / (cle === 'o2' ? max - min : maxC)) * H2;
      g[i ? 'lineTo' : 'moveTo'](px(t), y);
    });
    g.stroke();
  };
  trace('o2', true, '#2f6da8');
  trace('co2', true, '#6b7686');
  trace('o2', false, '#49b6ff');
  trace('co2', false, '#d6dbe3');
  g.setLineDash([]);
  const v = lecture(contenu, minutes, temperature);
  g.font = '800 27px system-ui, sans-serif';
  g.textAlign = 'left';
  g.fillStyle = '#49b6ff';
  g.fillText(`O₂ ${fr(v.o2, 1)} ${u}`, 16, 34);
  g.fillStyle = '#d6dbe3';
  g.fillText(`CO₂ ${fr(v.co2, 1)} ${u}`, 196, 34);
  g.textAlign = 'right';
  g.fillStyle = '#ffd166';
  g.fillText(minutesTexte(minutes), l - 16, 34);
}
/** Pendule : l'aiguille des minutes fait un demi-tour à chaque attente. */
function Pendule({ minutes, actions, ...props }) {
  const [grande, petite] = [useRef(), useRef()];
  const { anime } = useAmbiance();
  const vu = useRef(minutes);
  useFrame((_, dt) => {
    const d = minutes - vu.current;
    vu.current = anime ? vu.current + Math.sign(d) * Math.min(Math.abs(d), Math.min(dt, 0.1) * 26 * (d < 0 ? 5 : 1)) : minutes;
    grande.current.rotation.z = (-vu.current / 60) * Math.PI * 2;
    petite.current.rotation.z = (-(8 * 60 + vu.current) / 720) * Math.PI * 2;
  });
  return (
    <group {...props}>
      <Interactif rayon={0.05} nom="Pendule : 30 min passent" hauteurNom={0.12} onSelect={actions.attendre} desactive={minutes >= MINUTES_MAX} position={[0, 0, 0]}>
        <mesh position={[0, 0.054, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.022, 48]} />
          <meshStandardMaterial color="#1553c1" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.054, 0.0115]}>
          <circleGeometry args={[0.0445, 48]} />
          <meshStandardMaterial color="#fbfaf5" roughness={0.6} />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} position={[Math.sin((i / 12) * 6.2832) * 0.039, 0.054 + Math.cos((i / 12) * 6.2832) * 0.039, 0.0119]} rotation={[0, 0, (-i / 12) * 6.2832]}>
            <planeGeometry args={[i % 3 ? 0.0012 : 0.0028, i % 3 ? 0.005 : 0.008]} />
            <meshBasicMaterial color="#25304a" />
          </mesh>
        ))}
        <group ref={petite} position={[0, 0.054, 0.0123]}>
          <mesh position={[0, 0.01, 0]}>
            <planeGeometry args={[0.0036, 0.024]} />
            <meshBasicMaterial color="#1d2433" />
          </mesh>
        </group>
        <group ref={grande} position={[0, 0.054, 0.0127]}>
          <mesh position={[0, 0.0155, 0]}>
            <planeGeometry args={[0.0024, 0.036]} />
            <meshBasicMaterial color="#c0221d" />
          </mesh>
        </group>
        {[-0.03, 0.03].map((x) => (
          <mesh key={x} position={[x, 0.006, 0]} rotation={[0, 0, x * 14]} castShadow>
            <cylinderGeometry args={[0.0035, 0.0035, 0.02, 10]} />
            <meshStandardMaterial color="#23272d" />
          </mesh>
        ))}
      </Interactif>
    </group>
  );
}

export default function Enceinte3D({ r, actions, etroit }) {
  const c = r.contenu;
  const air = INFO_CONTENU[c].milieu === 'air';
  const minutes = r.minutes[c];
  const vues = Math.round((useDouce(minutes / MINUTES_MAX) * MINUTES_MAX) / 5) * 5;
  const l = lecture(c, vues, r.temperature);
  const t = lecture(c, vues, r.temperature, true);
  const ecran = useEcran((g, w, h) => dessinerEcran(g, w, h, { contenu: c, minutes: vues, temperature: r.temperature }), `${c}|${vues}|${r.temperature}`);
  const [xa, xb] = X[air ? 'air' : 'eau'];
  const console3d = air ? [0.185, 0.0, -0.1] : [0.02, 0.0, -0.22];
  const haut = air ? H + 0.055 : AQ.h + 0.058;
  const s = air ? 0.028 : 0.095;
  return (
    <>
      <Laboratoire moderne table={[2.6, 1.2]} hauteurTable={0} plateau="bois" etendueOmbres={0.9} soleil={[-0.5, 0.8, 0.55]} />
      {air ? (
        <>
          <Bocal key={`a${c}`} x={xa} contenu={c} plein minutes={minutes} trouble={l.indicateur} actions={actions} />
          <Bocal key={`b${c}`} x={xb} contenu={c} plein={false} minutes={minutes} trouble={t.indicateur} actions={actions} />
        </>
      ) : (
        <>
          <Aquarium x={xa + 0.02} plein minutes={minutes} temperature={r.temperature} actions={actions} />
          <Aquarium x={xb + 0.02} plein={false} minutes={minutes} temperature={r.temperature} actions={actions} />
          <PortoirBBT a={l.indicateur} b={t.indicateur} />
        </>
      )}
      <group scale={air ? 0.76 : 0.9} position={console3d} rotation={[0, air ? -0.32 : 0, 0]}>
        <group position={air ? [0, 0, 0] : [-0.06, 0.15, 0]}>
          <ConsoleAcquisition ecran={ecran} />
        </group>
        {!air && (
          <mesh position={[0.03, 0.075, -0.02]} castShadow receiveShadow>
            <boxGeometry args={[0.52, 0.15, 0.14]} />
            <meshStandardMaterial color="#8d6a45" roughness={0.75} />
          </mesh>
        )}
      </group>
      {[xa, xb].flatMap((x, i) =>
        (air ? [-s, s] : [s + 0.02]).map((d, j) => (
          <Cable key={`${i}${j}`} de={[x + d, haut, air ? 0 : -0.02]} vers={[console3d[0] - 0.05 + i * 0.05 + j * 0.02, console3d[1] + (air ? 0.02 : 0.18), console3d[2] - 0.03]} mou={air ? 0.03 : 0.01} rayon={0.0022} couleur={j || !air ? '#2b3038' : '#17436e'} />
        )),
      )}
      <Pendule minutes={minutes} actions={actions} position={air ? [-0.034, 0, -0.14] : [0.215, 0.135, -0.2]} rotation={[0, air ? 0 : -0.25, 0]} />
      <Etiquette position={[xa + (air ? 0 : -0.02), -0.004, air ? 0.085 : 0.075]} variante="cu-tag cu-tag--choisi">
        {INFO_CONTENU[c].nom}
      </Etiquette>
      <Etiquette position={[xb + (air ? 0 : 0.04), -0.004, air ? 0.085 : 0.075]} variante="cu-tag">
        Témoin, sans animal
      </Etiquette>
      {!etroit && (
        <Etiquette position={air ? [xa - 0.078, H - 0.045, 0.05] : [0.045, 0.118, 0.125]} variante="cu-tag">
          {air ? 'Eau de chaux' : 'BBT'}
        </Etiquette>
      )}
    </>
  );
}
