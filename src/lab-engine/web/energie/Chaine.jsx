'use client';
// Poste « Chaîne d'énergie » : une source, un interrupteur, un joulemètre et un récepteur reliés sur la
// table ; devant eux, des rubans dont la largeur est proportionnelle à l'énergie transportée.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RECEPTEURS, SOURCES } from '@/lab-engine/models/energie/modele';
import { joules } from '@/lab-engine/models/energie/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { PanneauSolaire } from '../commun/eau-village';
import { matBois } from '../commun/marche';
import { une } from '../commun/mesures';
import { Couteau, LampeDouille, Moteur, VisBorne, cuivre } from '../electricite/Pieces';
import { Gaine, courbeCordon } from '../electricite/Fils';
import { GrandBecher, ThermometreVerre, inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Interactif, Laboratoire, Particules, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Afficheur } from '../travail/Defile';
import { Pastille } from './Pastille';
import { lueurDouce } from './lueur';
import { prises } from './noms';

export const FORMES = { chimique: '#8a4fd0', lumineuse: '#e0a400', cinétique: '#0e8f86', électrique: '#2f6fe0', chaleur: '#d8452b', thermique: '#d8452b' };

/** Fraction du temps de marche déjà écoulée : monte de 0 à 1 en `duree` secondes. */
function useMontee(on, cle, duree = 6) {
  const film = useRef({ u: 0 });
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    film.current.u = on && !anime ? 1 : 0;
    invalidate();
  }, [on, cle, anime, invalidate]);
  useFrame((_, dt) => {
    const f = film.current;
    if (!on || f.u >= 1) return;
    f.u = Math.min(1, f.u + (Math.min(dt, 0.1) * rythme()) / duree);
    invalidate();
  });
  return film;
}

// ——— Rubans d'énergie ———————————————————————————————————————————————————————————————————————
const chevrons = () =>
  une('t-chevrons', () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = 'rgba(20,28,60,0.17)';
    for (const x of [0, 128]) {
      g.beginPath();
      g.moveTo(x + 18, 0);
      g.lineTo(x + 58, 0);
      g.lineTo(x + 102, 64);
      g.lineTo(x + 58, 128);
      g.lineTo(x + 18, 128);
      g.lineTo(x + 62, 64);
      g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
/** Ruban plat le long d'une ligne [x, z] ; `l` : largeur, `pointe` : flèche au bout. */
function geoRuban(ligne, l, pointe) {
  const pos = [];
  const uv = [];
  const idx = [];
  let s = 0;
  ligne.forEach(([x, z], i) => {
    const [xa, za] = ligne[Math.max(0, i - 1)];
    const [xb, zb] = ligne[Math.min(ligne.length - 1, i + 1)];
    const n = Math.hypot(xb - xa, zb - za) || 1;
    const [nx, nz] = [-(zb - za) / n, (xb - xa) / n];
    if (i) s += Math.hypot(x - ligne[i - 1][0], z - ligne[i - 1][1]);
    pos.push(x - (nx * l) / 2, 0, z - (nz * l) / 2, x + (nx * l) / 2, 0, z + (nz * l) / 2);
    uv.push(s / 0.9, 0, s / 0.9, 1);
    if (i) {
      const k = i * 2;
      idx.push(k - 2, k - 1, k, k - 1, k + 1, k);
    }
  });
  if (pointe) {
    const [[xa, za], [xb, zb]] = [ligne[ligne.length - 2], ligne[ligne.length - 1]];
    const n = Math.hypot(xb - xa, zb - za);
    const [dx, dz] = [(xb - xa) / n, (zb - za) / n];
    const L = l / 2 + 0.12;
    const k = pos.length / 3;
    pos.push(xb + dz * L, 0, zb - dx * L, xb - dz * L, 0, zb + dx * L, xb + dx * L * 1.05, 0, zb + dz * L * 1.05);
    for (let i = 0; i < 3; i++) uv.push(s / 0.9, 0.5);
    idx.push(k, k + 1, k + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function Ruban({ ligne, l, couleur, pointe, coule, y = 0.02 }) {
  const cle = `${ligne.map((p) => p.map((v) => v.toFixed(3)).join()).join(';')}|${l}`;
  const geo = useMemo(() => geoRuban(ligne, l, pointe), [cle, pointe]); // eslint-disable-line react-hooks/exhaustive-deps
  const tex = useMemo(() => {
    const t = chevrons().clone();
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    if (coule && anime) tex.offset.x -= Math.min(dt, 0.1) * rythme() * 0.7;
  });
  return (
    <mesh geometry={geo} position={[0, y, 0]} receiveShadow>
      <meshStandardMaterial map={coule ? tex : null} color={couleur} emissive={couleur} emissiveIntensity={coule ? 0.32 : 0} roughness={0.55} transparent opacity={coule ? 0.94 : 0.2} side={THREE.DoubleSide} />
    </mesh>
  );
}
const W = 1.25;
const Z0 = 0.62;
/** Quart de tour vers l'avant de la table, puis tout droit. */
function virage(x, z, l, bout) {
  const R = l / 2 + 0.16;
  const pts = Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * (Math.PI / 2);
    return [x + Math.sin(a) * R, z + R - Math.cos(a) * R];
  });
  if (pts[12][1] < bout) pts.push([x + R, bout]);
  return pts;
}
const Eti = ({ p, c, children }) => (
  <Etiquette position={p} variante="fg-mesure">
    <Pastille c={c}>{children}</Pastille>
  </Etiquette>
);
const fin = (v) => Math.max(0.025, v);
function Flux({ m, r }) {
  const k = r.chaine;
  const s = SOURCES[m.source];
  const c = RECEPTEURS[m.recepteur];
  const le = fin(W * s.rendement);
  const ls = fin(W * (1 - s.rendement));
  const lu = fin(W * s.rendement * c.rendement);
  const lp = fin(W * s.rendement * (1 - c.rendement));
  const pct = (x) => `${fr(x, 1)} J`;
  const e100 = 100 * s.rendement;
  const on = m.marche;
  return (
    <group>
      <Ruban ligne={[[-3.05, Z0 + W / 2], [-1.5, Z0 + W / 2]]} l={W} couleur={FORMES[s.de]} coule={on} />
      <Ruban ligne={[[-1.5, Z0 + le / 2], [1, Z0 + le / 2]]} l={le} couleur={FORMES.électrique} coule={on} />
      <Ruban ligne={virage(-1.5, Z0 + W - ls / 2, ls, 2.55)} l={ls} couleur={FORMES.chaleur} coule={on} pointe y={0.016} />
      <Ruban ligne={[[1, Z0 + lu / 2], [2.65, Z0 + lu / 2]]} l={lu} couleur={FORMES[c.vers]} coule={on} pointe />
      <Ruban ligne={virage(1, Z0 + le - lp / 2, lp, 2.45)} l={lp} couleur={FORMES.chaleur} coule={on} pointe y={0.016} />
      {on && (
        <>
          <Eti p={[-2.3, 0.12, Z0 + W / 2]} c={FORMES[s.de]}>{`${s.de} : 100 J`}</Eti>
          <Eti p={[-0.1, 0.12, Z0 + Math.max(0.12, le / 2)]} c={FORMES.électrique}>{`électrique : ${pct(e100)}`}</Eti>
          <Eti p={[2.05, 0.12, Z0 + lu / 2 - 0.05]} c={FORMES[c.vers]}>{`${c.vers} : ${pct(e100 * c.rendement)}`}</Eti>
          <Eti p={[-0.95, 0.12, 2.5]} c={FORMES.chaleur}>{`${m.source === 'panneau' ? 'non captée' : 'perdue'} : ${pct(100 - e100)}`}</Eti>
          <Eti p={[1.75, 0.12, 2.35]} c={FORMES.chaleur}>{`perdue : ${pct(e100 * (1 - c.rendement))}`}</Eti>
        </>
      )}
      {!on && k && (
        <Etiquette position={[0, 0.3, 1.5]} variante="fg-mesure">
          Circuit ouvert : aucune énergie ne passe
        </Etiquette>
      )}
    </group>
  );
}

// ——— Sources ———————————————————————————————————————————————————————————————————————————————
function BatterieAuto() {
  const face = useToile(
    (g, l, h) => {
      g.fillStyle = '#17324f';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#f4c430';
      g.fillRect(0, h * 0.7, l, h * 0.08);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `900 ${h * 0.36}px system-ui`;
      g.fillText('12 V', l * 0.32, h * 0.38);
      g.font = `700 ${h * 0.16}px system-ui`;
      g.fillText('45 Ah', l * 0.76, h * 0.3);
      g.fillText('plomb-acide', l * 0.76, h * 0.52);
    },
    'batterie',
    512,
    256,
  );
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.35, 0.84, 0.86]} />
        <meshPhysicalMaterial color="#22262d" roughness={0.42} clearcoat={0.25} />
      </mesh>
      <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.41, 0.1, 0.92]} />
        <meshPhysicalMaterial color="#31363f" roughness={0.4} clearcoat={0.3} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[-0.5 + i * 0.2, 0.945, 0.02]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.04, 20]} />
          <meshStandardMaterial color="#d9a514" roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.43, 0.432]}>
        <planeGeometry args={[1.12, 0.56]} />
        <meshStandardMaterial map={face} roughness={0.45} />
      </mesh>
      {[[-0.5, '#c9253a'], [0.5, '#1d2433']].map(([x, c]) => (
        <group key={x} position={[x, 0.93, -0.27]}>
          <mesh position={[0, 0.06, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.075, 0.13, 20]} />
            <meshStandardMaterial color="#9aa1a8" metalness={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.03, 24]} />
            <meshStandardMaterial color={c} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
function Panneau({ surface, on }) {
  const halo = useMemo(() => {
    // Faisceau de soleil : prisme oblique, plus clair près du panneau.
    const g = new THREE.CylinderGeometry(0.62, 0.62, 5, 32, 1, true);
    return g;
  }, []);
  return (
    <group>
      <mesh position={[0, 0.03, 0]} material={matBois('fonce')} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.06, 1]} />
      </mesh>
      <PanneauSolaire l={1.35} h={0.92} scale={1} position={[0, 0.02, 0.05]} />
      <VisBorne position={[-0.5, 0.06, 0.42]} couleur="#c9253a" />
      <VisBorne position={[0.5, 0.06, 0.42]} couleur="#1d2433" />
      <mesh geometry={halo} position={[-0.95, 2.85, 1.3]} rotation={[0.42, 0, 0.32]} renderOrder={5}>
        <meshBasicMaterial color="#fff0b8" transparent opacity={on ? 0.17 : 0.09} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <pointLight position={[-0.2, 1.5, 0.6]} intensity={on ? 3 : 2} distance={3} color="#fff0c4" />
      <Etiquette position={[0, 1.55, 0]} variante="fg-mesure">{`il faut éclairer ${fr(surface * 10000)} cm²`}</Etiquette>
    </group>
  );
}
function Dynamo({ tours }) {
  const roue = useRef();
  const poulie = useRef();
  const bras = useRef();
  const v = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.08);
    v.current = THREE.MathUtils.damp(v.current, tours, 2.4, d);
    if (!anime || Math.abs(v.current) < 0.01) return;
    const a = v.current * d * rythme() * 5.2;
    roue.current.rotation.z -= a;
    poulie.current.rotation.z -= a * 5;
    bras.current.rotation.z += a;
    invalidate();
  });
  const jante = une('m-jante', () => new THREE.MeshPhysicalMaterial({ color: '#b3362a', roughness: 0.35, clearcoat: 0.6, metalness: 0.2 }));
  return (
    <group>
      <mesh position={[0, 0.06, 0]} material={matBois('fonce')} castShadow receiveShadow>
        <boxGeometry args={[1.75, 0.12, 0.9]} />
      </mesh>
      {[-0.28, 0.02].map((z) => (
        <mesh key={z} position={[-0.32, 0.42, z - 0.1]} material={inox()} castShadow>
          <boxGeometry args={[0.12, 0.62, 0.04]} />
        </mesh>
      ))}
      <group ref={roue} position={[-0.32, 0.7, -0.22]}>
        <mesh material={jante} castShadow>
          <torusGeometry args={[0.52, 0.045, 14, 56]} />
        </mesh>
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 5]} material={jante} castShadow>
            <boxGeometry args={[0.055, 1.02, 0.03]} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.62, 18]} />
        </mesh>
        <mesh position={[0, 0.17, 0.5]} material={inox()} castShadow>
          <boxGeometry args={[0.07, 0.42, 0.04]} />
        </mesh>
        <group ref={bras} position={[0, 0.35, 0.62]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={matBois('clair')} castShadow>
            <capsuleGeometry args={[0.055, 0.2, 6, 16]} />
          </mesh>
        </group>
      </group>
      {/* Courroie : deux brins tendus entre la grande roue et la petite poulie. */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[0.12, 0.6 + s * 0.29, -0.22]} rotation={[0, 0, -s * 0.5]} castShadow>
          <boxGeometry args={[1.02, 0.02, 0.05]} />
          <meshStandardMaterial color="#2a2522" roughness={0.9} />
        </mesh>
      ))}
      <group ref={poulie} position={[0.56, 0.5, -0.22]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={jante} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 24]} />
        </mesh>
        <mesh position={[0.05, 0, 0.045]} material={inox()}>
          <boxGeometry args={[0.06, 0.02, 0.01]} />
        </mesh>
      </group>
      <mesh position={[0.56, 0.5, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.52, 36]} />
      </mesh>
      <mesh position={[0.56, 0.24, 0.12]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.28, 0.24, 0.36]} />
      </mesh>
      <VisBorne position={[-0.1, 0.12, 0.33]} couleur="#c9253a" />
      <VisBorne position={[0.22, 0.12, 0.33]} couleur="#1d2433" />
    </group>
  );
}
/** Bornes (+, −) de chaque source, dans son repère. */
const BORNES_SOURCE = { batterie: [[-0.5, 1.1, -0.27], [0.5, 1.1, -0.27]], panneau: [[-0.5, 0.28, 0.42], [0.5, 0.28, 0.42]], dynamo: [[-0.1, 0.34, 0.33], [0.22, 0.34, 0.33]] };

// ——— Récepteurs —————————————————————————————————————————————————————————————————————————————
function AmpouleDel({ on }) {
  const dome = useMemo(() => new THREE.LatheGeometry([[0, 0.62], [0.09, 0.605], [0.17, 0.55], [0.21, 0.46], [0.215, 0.38], [0.19, 0.29], [0.16, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)), 40), []);
  const corps = useMemo(() => new THREE.LatheGeometry([[0.1, 0], [0.105, 0.02], [0.13, 0.12], [0.162, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)), 40), []);
  return (
    <group>
      <mesh position={[0, 0.06, 0]} material={matBois('clair')} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.12, 0.72]} />
      </mesh>
      <VisBorne position={[-0.62, 0.12, 0]} />
      <VisBorne position={[0.62, 0.12, 0]} />
      <mesh position={[0, 0.2, 0]} material={plastiqueNoir()} castShadow>
        <cylinderGeometry args={[0.17, 0.22, 0.17, 32]} />
      </mesh>
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, 0.126, 0]} material={cuivre()}>
          <boxGeometry args={[0.4, 0.012, 0.05]} />
        </mesh>
      ))}
      <group position={[0, 0.3, 0]}>
        <mesh geometry={corps} castShadow>
          <meshPhysicalMaterial color="#f3f4f6" roughness={0.35} clearcoat={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={dome} castShadow>
          <meshPhysicalMaterial color="#fdfdfb" roughness={0.5} emissive="#fff6dc" emissiveIntensity={on ? 1.5 : 0} transmission={0} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {on && (
        <sprite position={[0, 0.72, 0.1]} scale={1.9}>
          <spriteMaterial map={lueurDouce()} color="#fff4dc" transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </sprite>
      )}
      {on && <pointLight position={[0, 0.95, 0.35]} intensity={4.2} distance={6} decay={1.8} color="#fff3d6" />}
    </group>
  );
}
/** Résistance bobinée plongée dans 0,5 kg d'eau ; `film.u` fait monter la température. */
function Chauffe({ on, film, T }) {
  const serpentin = useMemo(() => {
    const pts = [new THREE.Vector3(-0.1, 1.5, 0), new THREE.Vector3(-0.17, 0.95, 0)];
    for (let i = 0; i <= 90; i++) {
      const a = (i / 90) * Math.PI * 2 * 5;
      pts.push(new THREE.Vector3(-Math.cos(a) * 0.18, 0.62 - i * 0.0042, Math.sin(a) * 0.18));
    }
    pts.push(new THREE.Vector3(0.02, 0.24, 0.05), new THREE.Vector3(0.1, 1.5, 0));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 420, 0.022, 10);
  }, []);
  const mat = useRef();
  const { invalidate } = useThree();
  const rouge = useRef(0);
  useFrame((_, dt) => {
    const c = on ? 1 : 0;
    if (Math.abs(rouge.current - c) < 0.003 || !mat.current) return;
    rouge.current = THREE.MathUtils.damp(rouge.current, c, 1.6, Math.min(dt, 0.08));
    mat.current.emissiveIntensity = rouge.current * 1.3;
    invalidate();
  });
  // Le thermomètre suit le film par pas de 1 °C.
  const [t, setT] = useState(25);
  useFrame(() => {
    const v = Math.round(25 + (T - 25) * film.current.u);
    if (v !== t) setT(v);
  });
  const chaud = on && t > 55;
  return (
    <group>
      <mesh position={[0, 0.06, 0]} material={matBois('clair')} castShadow receiveShadow>
        <boxGeometry args={[1.75, 0.12, 1]} />
      </mesh>
      <VisBorne position={[-0.7, 0.12, 0.1]} />
      <VisBorne position={[0.7, 0.12, 0.1]} />
      <group position={[0, 0.12, 0]}>
        <GrandBecher rayon={0.46} h={1.1} niveau={0.74} vmax={500} couleur="#9fd0ea" opacite={0.42} />
        <mesh geometry={serpentin} castShadow>
          <meshStandardMaterial ref={mat} color="#8d8f94" metalness={0.8} roughness={0.35} emissive="#ff4a1c" emissiveIntensity={0} />
        </mesh>
        <mesh position={[0, 1.5, 0]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.42, 0.1, 0.14]} />
        </mesh>
        <group position={[0.28, 0.2, -0.1]} rotation={[0, 0, -0.12]}>
          <ThermometreVerre T={t} min={0} max={110} l={1.35} chiffre={20} />
        </group>
        {on && (
          <Particules
            nombre={chaud ? 90 : 34}
            graine={6}
            taille={0.035}
            couleur="#ffffff"
            opacite={0.75}
            init={(i, p, r) => {
              const a = r() * 6.28;
              Object.assign(p, { x: Math.cos(a) * 0.2, z: Math.sin(a) * 0.2, y: 0.2 + r() * 0.4, vy: 0.18 + r() * 0.3 });
            }}
            maj={(p, d) => {
              p.y += p.vy * d;
              return p.y < 0.78;
            }}
          />
        )}
        {chaud && (
          <Particules
            nombre={40}
            graine={8}
            taille={0.34}
            couleur="#ffffff"
            opacite={0.16}
            init={(i, p, r) => Object.assign(p, { x: (r() - 0.5) * 0.5, z: (r() - 0.5) * 0.5, y: 1 + r() * 0.9, vy: 0.3 + r() * 0.25, age: 0 })}
            maj={(p, d) => {
              p.y += p.vy * d;
              p.x += Math.sin(p.y * 4 + p.i) * d * 0.12;
              return p.y < 2.1;
            }}
          />
        )}
      </group>
    </group>
  );
}
const BORNES_RECEPTEUR = { resistance: [[-0.7, 0.34, 0.1], [0.7, 0.34, 0.1]] };
const DEF_RECEPTEUR = [[-0.62, 0.34, 0], [0.62, 0.34, 0]];

const TABLE = [14, 7];
const SOLEIL = [-0.4, 0.85, 0.42];
const PS = [-2.3, 0, -0.75];
const PK = [-0.45, 0, -1.6];
const PJ = [0.05, 0, -0.35];
const PR = [2.1, 0, -0.7];
const place = (p, b) => [p[0] + b[0], p[1] + b[1], p[2] + b[2]];
export function PosteChaine({ m, r, actions, sel }) {
  const k = r.chaine;
  const film = useMontee(m.marche, `${m.source}${m.recepteur}${m.duree}`);
  const I = prises(actions, sel);
  const fils = useMemo(() => {
    const [sp, sm] = BORNES_SOURCE[m.source].map((b) => place(PS, b));
    const [ra, rb] = (BORNES_RECEPTEUR[m.recepteur] ?? DEF_RECEPTEUR).map((b) => place(PR, b));
    return [
      { id: 'a', courbe: courbeCordon(sp, place(PK, [-0.72, 0.36, 0]), 0.3), couleur: '#c9253a' },
      { id: 'b', courbe: courbeCordon(place(PK, [0.72, 0.36, 0]), ra, 0.35), couleur: '#c9253a' },
      { id: 'c', courbe: courbeCordon(rb, sm, m.source === 'batterie' ? 0.45 : 1.25), couleur: '#1d2433' },
    ];
  }, [m.source, m.recepteur]);
  const intensite = Math.min(1.6, 0.35 + k.I / 3);
  return (
    <>
      <Laboratoire table={TABLE} soleil={SOLEIL} etendueOmbres={5.5} />
      <Interactif {...I('sources-energie', { position: PS, rayon: 0.95, hauteurNom: 1.75 })}>
        {m.source === 'batterie' && <BatterieAuto />}
        {m.source === 'panneau' && <Panneau surface={k.surface} on={m.marche} />}
        {m.source === 'dynamo' && <Dynamo tours={m.marche ? 0.5 + k.P / 80 : 0} />}
      </Interactif>
      <group
        position={PK}
        onClick={(e) => {
          e.stopPropagation();
          actions.marche();
        }}
      >
        <Couteau ferme={m.marche} />
      </group>
      <Interactif {...I('recepteurs-energie', { position: PR, rayon: 0.9, hauteurNom: 1.65 })}>
        {m.recepteur === 'incandescence' && <LampeDouille eclat={m.marche ? 0.85 : 0} marque="12 V ; 20 W" />}
        {m.recepteur === 'del' && <AmpouleDel on={m.marche} />}
        {m.recepteur === 'moteur' && <Moteur tours={m.marche ? 2.4 : 0} />}
        {m.recepteur === 'resistance' && <Chauffe on={m.marche} film={film} T={k.T} />}
      </Interactif>
      <Interactif {...I('joulemetre', { position: PJ, rayon: 0.75, hauteurNom: 1.4 })}>
        <mesh position={[0, 0.5, -0.09]} rotation={[-0.2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.62, 1.02, 0.16]} />
          <meshPhysicalMaterial color="#e9b81f" roughness={0.45} clearcoat={0.3} />
        </mesh>
        <Afficheur
          film={film}
          titre={`Joulemètre : ${m.duree} min`}
          texte={(f) => (m.marche ? [['puissance', `${fr(k.P, 1)} W`], ['reçue', joules(k.E * f.u)], ['utile', joules(k.Eutile * f.u)]] : [['puissance', '0 W'], ['reçue', '0 J'], ['utile', '0 J']])}
          l={1.46}
          h={0.86}
          position={[0, 0.51, 0.02]}
          rotation={[-0.2, 0, 0]}
        />
      </Interactif>
      {fils.map((f) => (
        <Gaine key={f.id} courbe={f.courbe} couleur={f.couleur} rayon={0.032} I={m.marche ? intensite : 0} fleches />
      ))}
      <Interactif {...I('flux-energie', { rayon: 0, hauteurNom: 0.9, position: [0, 0, 0] })}>
        <Flux m={m} r={r} />
      </Interactif>
    </>
  );
}
