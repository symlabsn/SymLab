'use client';
// Appareils du banc de circuits : générateur, pile, conducteur ohmique, lampe, interrupteur et
// multimètre. Une unité vaut 1 dm. Écrans, lampes et boutons affichent ce que calcule le modèle.
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { anneaux } from '@/lab-engine/models/circuit/modele';
import { matBois } from '../commun/marche';
import { une } from '../commun/mesures';
import { Ampoule, Couteau, PilePlate, VisBorne, laiton, useSuivi } from '../electricite/Pieces';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { metalBrosse, repeter } from '../svt3d/textures';
import { COULEURS_ANNEAUX, INCLINAISON_MULTIMETRE } from './geometrie';
import { angleSelecteur, creerTexture, dessinerGenerateur, dessinerMultimetre } from './textures';

const tole = () => une('gen-tole', () => new THREE.MeshPhysicalMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#dfe5ec', metalness: 0.25, roughness: 0.42, clearcoat: 0.4 }));
const bleu = () => une('gen-bleu', () => new THREE.MeshPhysicalMaterial({ color: '#234a86', metalness: 0.2, roughness: 0.4, clearcoat: 0.5 }));
const caoutchouc = () => une('mm-gaine', () => new THREE.MeshPhysicalMaterial({ color: '#f0a21c', roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.6 }));
/** Façade redessinée quand `cle` change. */
function useFacade(l, h, dessiner, cle) {
  const t = useMemo(() => creerTexture(l, h), [l, h]);
  const { invalidate } = useThree();
  useEffect(() => {
    dessiner(t);
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, cle, invalidate]);
  useEffect(() => () => t.texture.dispose(), [t]);
  return t.texture;
}
/** Douille de sécurité de 4 mm. */
export function Douille({ couleur }) {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.062, 0.068, 0.07, 28]} />
        <meshPhysicalMaterial color={couleur} roughness={0.35} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, 0.036, 0]} material={laiton()}>
        <cylinderGeometry args={[0.034, 0.034, 0.012, 20]} />
      </mesh>
      <mesh position={[0, 0.043, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.004, 16]} />
        <meshBasicMaterial color="#0b0d10" />
      </mesh>
    </group>
  );
}
export function Generateur({ c, gen }) {
  const face = useFacade(1024, 532, (t) => {
    const g = t.canvas.getContext('2d');
    g.setTransform(2, 0, 0, 2, 0, 0);
    dessinerGenerateur(t, { E: c.E, mode: gen?.mode, verrouille: c.verrouille });
  }, `${c.E}${c.verrouille}${gen?.mode}`);
  const bouton = useRef();
  useSuivi(-((c.E ?? 0) / 12) * 4.7 + 2.35, (v) => bouton.current && (bouton.current.rotation.z = v), 8);
  return (
    <group>
      <RoundedBox args={[1.6, 0.8, 0.94]} radius={0.05} smoothness={3} position={[0, 0.45, -0.03]} material={tole()} castShadow receiveShadow />
      <RoundedBox args={[1.62, 0.83, 0.06]} radius={0.028} smoothness={3} position={[0, 0.45, 0.46]} material={bleu()} castShadow />
      <mesh position={[0, 0.45, 0.492]}>
        <planeGeometry args={[1.54, 0.77]} />
        <meshPhysicalMaterial map={face} roughness={0.5} clearcoat={0.25} />
      </mesh>
      {/* pieds, ouïes d'aération, poignée */}
      {[[-0.66, 0.34], [0.66, 0.34], [-0.66, -0.4], [0.66, -0.4]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.03, z]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 0.06, 20]} />
        </mesh>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.56 + i * 0.14, 0.853, -0.1]}>
          <boxGeometry args={[0.05, 0.004, 0.5]} />
          <meshStandardMaterial color="#2a313b" roughness={0.8} />
        </mesh>
      ))}
      <group ref={bouton} position={[0.42, 0.6, 0.5]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.1, 0.115, 0.11, 18]} />
        </mesh>
        <mesh position={[0, 0, 0.057]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
          <cylinderGeometry args={[0.082, 0.082, 0.008, 32]} />
        </mesh>
        <mesh position={[0, 0.05, 0.064]}>
          <boxGeometry args={[0.016, 0.06, 0.004]} />
          <meshBasicMaterial color="#d6332b" />
        </mesh>
      </group>
    </group>
  );
}
export const Pile = () => (
  <group scale={[0.5, 0.565, 0.56]}>
    <PilePlate />
  </group>
);
const Socle = ({ l, p, h = 0.08 }) => (
  <mesh position={[0, h / 2, 0]} material={matBois('fonce')} castShadow receiveShadow>
    <boxGeometry args={[l, h, p]} />
  </mesh>
);
const Vis = ({ x, z = 0, y = 0.08 }) => (
  <group position={[x, y, z]} scale={0.62}>
    <VisBorne position={[0, 0, 0]} />
  </group>
);
const corpsResistor = () =>
  une('corps-resistor', () => {
    const p = [[0, -0.19], [0.05, -0.185], [0.074, -0.16], [0.078, -0.12], [0.062, -0.085], [0.06, 0], [0.062, 0.085], [0.078, 0.12], [0.074, 0.16], [0.05, 0.185], [0, 0.19]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(48), 32).rotateZ(-Math.PI / 2);
  });
export function Resistor({ c }) {
  const bandes = c.cache ? [] : anneaux(c.R ?? 100).map((a) => COULEURS_ANNEAUX[a]);
  const xs = [-0.125, -0.052, 0.012, 0.125];
  return (
    <group>
      <Socle l={0.86} p={0.36} />
      <Vis x={-0.32} />
      <Vis x={0.32} />
      <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()}>
        <cylinderGeometry args={[0.009, 0.009, 0.62, 10]} />
      </mesh>
      <group position={[0, 0.2, 0]}>
        <mesh geometry={corpsResistor()} castShadow>
          <meshPhysicalMaterial color={c.cache ? '#cdbd9d' : '#e3c78f'} roughness={0.38} clearcoat={0.5} />
        </mesh>
        {bandes.map((couleur, i) => {
          const r = Math.abs(xs[i]) > 0.1 ? 0.0795 : 0.0635;
          return (
            <mesh key={i} position={[xs[i], 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[r, r, 0.03, 28]} />
              <meshPhysicalMaterial color={couleur} roughness={i === 3 ? 0.25 : 0.4} metalness={i === 3 ? 0.8 : 0} clearcoat={0.4} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
const matGrillee = () => une('ampoule-grillee', () => new THREE.MeshStandardMaterial({ color: '#35322f', transparent: true, opacity: 0.55, roughness: 0.6 }));
export function Lampe({ c, lampe }) {
  const eclat = lampe && !c.grillee ? Math.min(lampe.eclat, 1.6) : 0;
  return (
    <group>
      <Socle l={0.56} p={0.44} />
      <Vis x={-0.2} z={0.1} />
      <Vis x={0.2} z={0.1} />
      <mesh position={[0, 0.13, -0.05]} material={plastiqueNoir()} castShadow>
        <cylinderGeometry args={[0.095, 0.115, 0.1, 28]} />
      </mesh>
      <mesh position={[0, 0.2, -0.05]} material={laiton()}>
        <cylinderGeometry args={[0.074, 0.074, 0.07, 28, 1, true]} />
      </mesh>
      <group position={[0, 0.25, -0.05]} scale={0.62}>
        <Ampoule eclat={eclat > 0.02 ? eclat : 0} />
        {/* lampe grillée : dépôt sombre dans l'ampoule */}
        {c.grillee && (
          <mesh position={[0, 0.34, 0]} material={matGrillee()}>
            <sphereGeometry args={[0.2, 24, 16]} />
          </mesh>
        )}
      </group>
    </group>
  );
}
/** Interrupteur à couteau : toute la pièce mobile compte comme levier. */
export const Interrupteur = ({ c }) => (
  <group scale={[0.39, 0.5, 0.46]} userData={{ partie: 'levier' }}>
    <Couteau ferme={c.ferme} />
  </group>
);
export function Multimetre({ c, lecture }) {
  const cle = [c.etiquette, c.mode, c.calibre, c.fusibleFondu, lecture?.texte, lecture?.unite, lecture?.depassement].join('|');
  const face = useFacade(768, 1245, (t) => {
    const g = t.canvas.getContext('2d');
    g.setTransform(3, 0, 0, 3, 0, 0);
    dessinerMultimetre(t, { etiquette: c.etiquette, mode: c.mode ?? 'OFF', calibre: c.calibre, lecture, fusibleFondu: c.fusibleFondu });
  }, cle);
  const bouton = useRef();
  useSuivi(-angleSelecteur(c.mode), (v) => bouton.current && (bouton.current.rotation.z = v), 10);
  return (
    <group rotation={[-INCLINAISON_MULTIMETRE, 0, 0]}>
      <RoundedBox args={[0.8, 1.26, 0.22]} radius={0.07} smoothness={4} position={[0, 0.61, -0.01]} material={caoutchouc()} castShadow receiveShadow />
      <mesh position={[0, 0.61, 0.101]} material={plastiqueNoir()}>
        <planeGeometry args={[0.7, 1.14]} />
      </mesh>
      <mesh position={[0, 0.6, 0.103]}>
        <planeGeometry args={[0.66, 1.1]} />
        <meshPhysicalMaterial map={face} roughness={0.45} clearcoat={0.35} clearcoatRoughness={0.3} />
      </mesh>
      <group ref={bouton} position={[0, 1.2 - (232 / 415) * 1.1 - 0.05, 0.13]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.13, 0.145, 0.06, 36]} />
        </mesh>
        <mesh position={[0, 0, 0.045]} castShadow>
          <boxGeometry args={[0.25, 0.055, 0.05]} />
          <meshPhysicalMaterial color="#343b46" roughness={0.35} clearcoat={0.5} />
        </mesh>
        <mesh position={[0.085, 0, 0.072]}>
          <boxGeometry args={[0.07, 0.016, 0.004]} />
          <meshBasicMaterial color="#ffc21f" />
        </mesh>
      </group>
      {/* béquille */}
      <mesh position={[0, 0.38, -0.22]} rotation={[0.55, 0, 0]} material={caoutchouc()} castShadow>
        <boxGeometry args={[0.46, 0.7, 0.035]} />
      </mesh>
    </group>
  );
}
