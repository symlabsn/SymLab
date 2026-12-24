'use client';
// Poste « Laisser tomber » : un mât gradué dans la cour, un objet qu'on lâche, et trois colonnes qui
// montrent à chaque instant où se trouve l'énergie. Le film suit la vraie loi de chute, au ralenti.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { G, OBJETS, dureeChute } from '@/lab-engine/models/energie/modele';
import { joules } from '@/lab-engine/models/energie/moteur';
import { fr } from '@/lab-engine/core/atelier';
import { Seau } from '../commun/eau-village';
import { Mangue, matBois } from '../commun/marche';
import { une } from '../commun/mesures';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Etiquette, Exterieur, Interactif, Particules, useAmbiance } from '../svt3d/Ambiance';
import { fbm3 } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { Baobab, Herbes } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Cailloux } from '../svt3d/objets';
import { Maison } from '../svt3d/village';
import { Afficheur } from '../travail/Defile';
import { Pastille } from './Pastille';
import { prises } from './noms';

export const TEINTES = { Ep: '#2f6fe0', Ec: '#e8781a', Q: '#c9253a' };
/** Échelle : 1 m = K unités de la scène. */
const K = 0.5;
const RALENTI = 2.6;
const X = 0.32;

/** Film de la chute : `film.current` = { y, t, marche }. */
function useChute(m) {
  const film = useRef({ y: m.y, t: 0, marche: false, choc: 0 });
  const [pose, setPose] = useState(m.arrete);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    const f = film.current;
    if (m.arrete && anime) Object.assign(f, { y: m.hauteur, t: 0, marche: true });
    else Object.assign(f, { y: m.y, t: m.arrete ? dureeChute(m.hauteur) : Math.sqrt((2 * (m.hauteur - m.y)) / G), marche: false });
    setPose(m.arrete && !anime);
    invalidate();
  }, [m.arrete, m.y, m.hauteur, m.objet, anime, invalidate]);
  useFrame((_, dt) => {
    const f = film.current;
    if (!f.marche) return;
    f.t += (Math.min(dt, 0.08) * rythme()) / RALENTI;
    f.y = m.hauteur - (G * f.t * f.t) / 2;
    if (f.y <= 0) {
      Object.assign(f, { y: 0, t: dureeChute(m.hauteur), marche: false });
      setPose(true);
    }
    invalidate();
  });
  return { film, pose };
}
/** Énergies pendant le film. */
const instant = (m, f, pose) => {
  const P = OBJETS[m.objet].masse * G;
  const Ep = P * f.y;
  const Em = P * m.hauteur;
  return pose ? { Ep: 0, Ec: 0, Q: Em, v: 0 } : { Ep, Ec: Em - Ep, Q: 0, v: Math.sqrt(2 * G * Math.max(0, m.hauteur - f.y)) };
};

const geoCoco = () =>
  une('g-coco', () => {
    const g = new THREE.IcosahedronGeometry(1, 24);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const a = Math.atan2(z, x);
      // Bourre fibreuse : trois côtes marquées et des fibres dans la longueur.
      const cotes = 1 + 0.05 * Math.cos(a * 3) * (1 - y * y);
      const fibres = fbm3(Math.cos(a) * 9, y * 1.1, Math.sin(a) * 9, 4);
      const r = cotes * (1 + fibres * 0.05);
      p.setXYZ(i, x * r, y * 1.24 * (1 + fibres * 0.02), z * r);
      c.set('#8a5a30').lerp(new THREE.Color(fibres > 0 ? '#c69a62' : '#54341a'), Math.min(1, Math.abs(fibres) * 1.6));
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  });
function Objet({ id }) {
  if (id === 'coco')
    return (
      <mesh geometry={geoCoco()} scale={0.17} castShadow position={[0, 0.2, 0]}>
        <meshStandardMaterial vertexColors roughness={0.95} />
      </mesh>
    );
  if (id === 'seau')
    return (
      <group>
        <Seau k={1} couleur="#c0392b" scale={1.35} />
        <mesh position={[0, 0.36, 0]} scale={[1, 0.4, 1]}>
          <sphereGeometry args={[0.185, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d3a566" roughness={1} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <torusGeometry args={[0.2, 0.008, 8, 28, Math.PI]} />
          <primitive object={inox()} attach="material" />
        </mesh>
      </group>
    );
  return <Mangue scale={1.45} rotation={[0, 0.5, -0.9]} position={[0, 0.16, 0]} />;
}

const matMat = () =>
  une('m-mat', () => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 2560;
    const g = c.getContext('2d');
    for (let i = 0; i < 10; i++) {
      const y = 2560 - (i + 1) * 256;
      g.fillStyle = i % 2 ? '#d23a2e' : '#f7f5ee';
      g.fillRect(0, y, 128, 256);
      g.fillStyle = i % 2 ? '#ffffff' : '#1d2433';
      for (let k = 0; k < 10; k++) g.fillRect(0, y + 256 - (k + 1) * 25.6, k === 9 ? 128 : k === 4 ? 60 : 36, k === 9 ? 10 : 4);
      g.font = '800 118px system-ui';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(i + 1), 78, y + 88);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 });
  });
/** Mât carré gradué tous les mètres, bras coulissant à pince. */
function Mat({ hauteur, lache }) {
  const H = 10 * K;
  return (
    <group>
      <mesh position={[0, H / 2, 0]} castShadow receiveShadow material={[plastiqueNoir(), plastiqueNoir(), plastiqueNoir(), plastiqueNoir(), matMat(), matMat()]}>
        <boxGeometry args={[0.26, H, 0.1]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.46, 0.12, 36]} />
        <meshStandardMaterial color="#8f8a80" roughness={0.95} />
      </mesh>
      <mesh position={[0, H + 0.06, 0]} material={inox()} castShadow>
        <sphereGeometry args={[0.09, 20, 14]} />
      </mesh>
      {/* Haubans */}
      {[[-1.1, -0.9], [1.1, -1.1], [-0.6, 1]].map(([x, z]) => (
        <mesh key={x + z} position={[x / 2, H * 0.4, z / 2]} rotation={[Math.atan2(z, H * 0.8), 0, -Math.atan2(x, H * 0.8)]} material={inox()}>
          <cylinderGeometry args={[0.006, 0.006, Math.hypot(H * 0.8, x, z), 6]} />
        </mesh>
      ))}
      <group position={[0, hauteur * K + 0.46, 0]}>
        <mesh material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.34, 0.16, 0.2]} />
        </mesh>
        <mesh position={[X / 2 + 0.05, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow>
          <cylinderGeometry args={[0.025, 0.025, X + 0.1, 14]} />
        </mesh>
        <mesh position={[X, -0.02, 0]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.13, 0.14, 0.13]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[X + s * (lache ? 0.085 : 0.03), -0.12, 0]} rotation={[0, 0, s * (lache ? 0.7 : 0.12)]} material={inox()} castShadow>
            <boxGeometry args={[0.018, 0.14, 0.06]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
const HC = 3.5;
/** Colonne transparente : `part(e)` donne la fraction remplie. */
function Colonne({ x, nom, couleur, lire }) {
  const niveau = useRef();
  const surface = useRef();
  useFrame(() => {
    const k = Math.max(0.0001, lire());
    if (!niveau.current) return;
    niveau.current.scale.y = k;
    surface.current.position.y = 0.12 + HC * k;
    surface.current.visible = k > 0.002;
  });
  return (
    <group position={[x, 0, 0.1]}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow material={matBois('fonce')}>
        <cylinderGeometry args={[0.26, 0.3, 0.12, 32]} />
      </mesh>
      <group ref={niveau} position={[0, 0.12, 0]}>
        <mesh position={[0, HC / 2, 0]}>
          <cylinderGeometry args={[0.17, 0.17, HC, 32, 1, true]} />
          <meshStandardMaterial color={couleur} emissive={couleur} emissiveIntensity={0.35} roughness={0.3} />
        </mesh>
      </group>
      <mesh ref={surface} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.17, 32]} />
        <meshStandardMaterial color={couleur} emissive={couleur} emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.12 + HC / 2, 0]} renderOrder={4}>
        <cylinderGeometry args={[0.2, 0.2, HC, 36, 1, true]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.16} roughness={0.04} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <mesh key={k} position={[0, 0.12 + HC * k, 0]} rotation={[Math.PI / 2, 0, 0]} material={k === 1 ? inox() : une('m-anneau', () => new THREE.MeshBasicMaterial({ color: '#1d2433' }))}>
          <torusGeometry args={[0.2, k === 1 ? 0.016 : 0.004, 8, 36]} />
        </mesh>
      ))}
      <Etiquette position={[0, HC + 0.42, 0]} variante="fg-mesure">
        <Pastille c={couleur}>{nom}</Pastille>
      </Etiquette>
    </group>
  );
}
/** Flèche verticale de la vitesse, à côté de l'objet. */
function FlecheVitesse({ lire }) {
  const g = useRef();
  const tige = useRef();
  const pointe = useRef();
  useFrame(() => {
    const l = lire() * 0.085;
    if (!g.current) return;
    g.current.visible = l > 0.06;
    tige.current.scale.y = Math.max(0.01, l - 0.14);
    tige.current.position.y = -Math.max(0.01, l - 0.14) / 2;
    pointe.current.position.y = -l + 0.07;
  });
  const mat = une('m-v', () => new THREE.MeshBasicMaterial({ color: '#0f9d58', toneMapped: false }));
  return (
    <group ref={g} position={[0.34, 0.2, 0.05]}>
      <mesh ref={tige} material={mat}>
        <cylinderGeometry args={[0.028, 0.028, 1, 12]} />
      </mesh>
      <mesh ref={pointe} rotation={[Math.PI, 0, 0]} material={mat}>
        <coneGeometry args={[0.075, 0.16, 18]} />
      </mesh>
    </group>
  );
}
const SOLEIL = [-0.5, 0.62, 0.6];
/** Touffes et cailloux tout autour, pas au pied du mât. */
const autour = (r) => {
  const a = r() * Math.PI * 2;
  const d = 3 + r() * 7;
  return [Math.cos(a) * d, Math.sin(a) * d - 2.5];
};
const TOUFFES = [0.06, 0.2];
const FOND = [[-2.4, -4.4], [3.6, -5], [5.2, -3.2]];
const poussiere = {
  init(i, p, r, premier) {
    const a = r() * Math.PI * 2;
    const v = 0.3 + r() * 0.7;
    Object.assign(p, { x: 0, y: 0.03, z: 0, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 0.25 + r() * 0.5, age: premier ? 0 : 9, vie: 0.7 + r() * 0.6 });
    if (!premier) p.y = -999;
  },
  maj(p, d) {
    p.age += d;
    if (p.age > p.vie) {
      p.y = -999;
      return true;
    }
    p.x += p.vx * d;
    p.z += p.vz * d;
    p.y = Math.max(0.02, p.y + p.vy * d);
    p.vy -= 1.1 * d;
    return true;
  },
};

export function PosteChute({ m, r, actions, sel }) {
  const { film, pose } = useChute(m);
  const mobile = useRef();
  const I = prises(actions, sel);
  useFrame(() => mobile.current && (mobile.current.position.y = film.current.y * K));
  const e = () => instant(m, film.current, pose);
  const Em = r.chute.depart;
  return (
    <>
      <Exterieur soleil={SOLEIL} etendueOmbres={7} sol="sable" />
      <Interactif {...I('mat-gradue', { rayon: 0.5, hauteurNom: 10 * K + 0.4 })}>
        <Mat hauteur={m.hauteur} lache={m.y < m.hauteur || m.arrete} />
      </Interactif>
      <group ref={mobile} position={[X, m.y * K, 0]}>
        <Interactif {...I('objet-chute', { rayon: 0.3, hauteurNom: 0.55 })}>
          <Objet id={m.objet} />
        </Interactif>
        <FlecheVitesse lire={() => e().v} />
      </group>
      {pose && (
        <group position={[X, 0, 0]}>
          <Particules key={m.hauteur + m.objet} nombre={60} graine={3} taille={0.16} couleur="#d9b98a" opacite={0.7} {...poussiere} />
          <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.16, 0.34, 40]} />
            <meshBasicMaterial color={TEINTES.Q} transparent opacity={0.4} depthWrite={false} />
          </mesh>
        </group>
      )}
      <Interactif {...I('colonnes-energie', { position: [2, 0, 0], rayon: 0.9, hauteurNom: HC + 0.8 })}>
        <Colonne x={-0.62} nom="Ep" couleur={TEINTES.Ep} lire={() => e().Ep / Em} />
        <Colonne x={0} nom="Ec" couleur={TEINTES.Ec} lire={() => e().Ec / Em} />
        <Colonne x={0.62} nom="Choc" couleur={TEINTES.Q} lire={() => e().Q / Em} />
      </Interactif>
      <group position={[-1.75, 0, -0.35]} rotation={[0, 0.16, 0]}>
        <Afficheur
          film={film}
          titre={OBJETS[m.objet].nom}
          texte={(f) => {
            const x = instant(m, f, pose);
            return [['hauteur', `${fr(f.y, 1)} m`], ['vitesse', `${fr(x.v, 1)} m/s`], ['Ep', joules(x.Ep)], ['Ec', joules(x.Ec)]];
          }}
          l={1.75}
          h={1.35}
          position={[0, 3.3, 0]}
        />
        {[-0.7, 0.7].map((x) => (
          <mesh key={x} position={[x, 1.32, -0.05]} material={inox()} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 2.65, 12]} />
          </mesh>
        ))}
      </group>
      <Habitant qui="enfant" allure={2} taille={0.62} pose="montrer" position={[-1.15, 0, 0.75]} rotation={[0, 0.35, 0]} />
      <Baobab espece="neem" fruits={0} graine={9} scale={1.35} position={[FOND[0][0], 0, FOND[0][1]]} />
      <Maison n={1} scale={0.8} position={[FOND[1][0], 0, FOND[1][1]]} rotation={[0, -0.35, 0]} />
      <Herbes zone={autour} nombre={260} hauteur={TOUFFES} />
      <Cailloux nombre={26} zone={autour} />
    </>
  );
}
