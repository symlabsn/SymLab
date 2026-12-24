'use client';
// Poste « Conducteur ou isolant ? » : deux électroscopes à feuilles d'or, reliés par un barreau.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { BARREAUX, ecart } from '@/lab-engine/models/electrisation/modele';
import { une } from '../commun/mesures';
import { matBois } from '../commun/marche';
import { cuivre } from '../electricite/Pieces';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Baguette, matBaguette } from './Baguettes';
import { BLEU, Pastilles, ROUGE } from './Charges';

const DX = 1.45;
const HAUT = 2.72;
const or = () => une('or', () => new THREE.MeshStandardMaterial({ color: '#f0c04a', metalness: 0.95, roughness: 0.22, side: THREE.DoubleSide }));
const vitre = () => une('vitre-electro', () => new THREE.MeshPhysicalMaterial({ color: '#e4f2f5', roughness: 0.03, transparent: true, opacity: 0.13, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
/** Huit charges au plus : quatre sur le plateau, deux sur chaque feuille. */
const placesCharges = (n, a) => {
  const haut = Array.from({ length: Math.ceil(n / 2) }, (_, i) => [-0.24 + i * (0.48 / Math.max(1, Math.ceil(n / 2) - 1)), HAUT + 0.09, 0.2]);
  const bas = Array.from({ length: Math.floor(n / 2) }, (_, i) => {
    const s = i % 2 ? 1 : -1;
    const l = 0.28 + Math.floor(i / 2) * 0.24;
    return [s * (0.03 + Math.sin(a) * l), 1.42 - Math.cos(a) * l, 0.12];
  });
  return [...haut, ...bas];
};
function Electroscope({ q, loupe }) {
  const feuilles = [useRef(), useRef()];
  const e = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const but = (ecart(q) * Math.PI) / 180;
  useEffect(() => invalidate(), [but, invalidate]);
  useFrame((_, dt) => {
    if (Math.abs(but - e.current) > 1e-3) {
      e.current = anime ? THREE.MathUtils.damp(e.current, but, 5, Math.min(dt, 0.05) * rythme()) : but;
      invalidate();
    }
    feuilles[0].current.rotation.z = -e.current;
    feuilles[1].current.rotation.z = e.current;
  });
  const n = q === 0 ? 0 : Math.abs(q) === 1 ? 12 : 6;
  const places = useMemo(() => placesCharges(n, but), [n, but]);
  return (
    <group>
      <mesh position={[0, 0.05, 0]} material={matBois('fonce')} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.1, 0.7]} />
      </mesh>
      <mesh position={[0, 0.2, 0]} material={plastiqueNoir()} castShadow>
        <cylinderGeometry args={[0.09, 0.16, 0.26, 24]} />
      </mesh>
      {/* cage métallique ronde, deux vitres */}
      <mesh position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.85, 0.85, 0.44, 64, 1, true]} />
      </mesh>
      <mesh position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.43, 64, 1, true]} />
        <meshStandardMaterial color="#8f979f" metalness={0.7} roughness={0.4} side={THREE.BackSide} />
      </mesh>
      {[-0.22, 0.22].map((z) => (
        <group key={z} position={[0, 1.15, z]}>
          <mesh material={vitre()} renderOrder={z > 0 ? 8 : 2}>
            <circleGeometry args={[0.84, 56]} />
          </mesh>
          <mesh material={inox()}>
            <torusGeometry args={[0.85, 0.03, 12, 64]} />
          </mesh>
        </group>
      ))}
      {/* bouchon isolant, tige, plateau */}
      <mesh position={[0, 2.06, 0]}>
        <cylinderGeometry args={[0.13, 0.16, 0.24, 28]} />
        <meshStandardMaterial color="#d98f3a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.05, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.3, 14]} />
      </mesh>
      <mesh position={[0, HAUT - 0.02, 0]} material={inox()} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.05, 48]} />
      </mesh>
      {feuilles.map((f, i) => (
        <group key={i} ref={f} position={[(i ? 1 : -1) * 0.012, 1.42, 0]}>
          <mesh position={[0, -0.32, 0]} material={or()} castShadow>
            <boxGeometry args={[0.008, 0.64, 0.2]} />
          </mesh>
        </group>
      ))}
      {loupe && n > 0 && <Pastilles key={`${n}${q > 0}`} texte={q > 0 ? '+' : '−'} couleur={q > 0 ? ROUGE : BLEU} places={places} taille={0.17} />}
    </group>
  );
}
const matBarreau = (id) => (id === 'cuivre' ? cuivre() : id === 'bois' ? matBois('clair') : matBaguette(id));
export function PosteElectroscope({ m, r, actions, sel, loupe }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const [gauche, droite] = r.electro;
  const tige = useRef();
  const film = useRef({ apport: m.apport, t: 1 });
  useEffect(() => {
    if (m.apport !== film.current.apport && m.apport !== 0 && anime) film.current.t = 0;
    film.current.apport = m.apport;
    invalidate();
  }, [m.apport, anime, invalidate]);
  useFrame((_, dt) => {
    const f = film.current;
    if (f.t < 1) {
      f.t = Math.min(1, f.t + (Math.min(dt, 0.05) * rythme()) / 1.6);
      invalidate();
    }
    // La baguette chargée descend toucher le plateau, puis se retire.
    const k = Math.sin(Math.PI * f.t);
    tige.current.visible = f.t < 1;
    tige.current.position.set(-DX - 1.25 - (1 - k) * 0.9, HAUT + 0.32 + (1 - k) * 0.8, 0.1);
  });
  // Charges qui traversent un barreau conducteur, d'un plateau à l'autre.
  const passe = BARREAUX[m.barreau].conducteur && m.apport !== 0;
  return (
    <group>
      {[[-DX, gauche, 'Électroscope de gauche'], [DX, droite, 'Électroscope de droite']].map(([x, q, nom]) => (
        <group key={x} position={[x, 0, 0]}>
          <Interactif nom={nom} rayon={0.4} halo={false} hauteurNom={3.1} actif={sel === 'electroscopes-paire'} onSelect={() => (x < 0 ? actions.charger(m.apport ? 0 : -1) : actions.voir('electroscopes-paire'))}>
            <Electroscope q={q} loupe={loupe} />
          </Interactif>
        </group>
      ))}
      <group ref={tige} rotation={[0, 0, -0.2]} visible={false}>
        <Baguette id={m.apport > 0 ? 'verre' : 'ebonite'} />
      </group>
      {m.barreau !== 'aucun' && (
        <Interactif nom="Barreau" rayon={0.3} halo={false} position={[0, HAUT + 0.09, 0]} hauteurNom={0.4} actif={sel === 'barreaux-essai'} onSelect={() => actions.barreauSuivant()}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={matBarreau(m.barreau)} castShadow>
            <cylinderGeometry args={[0.07, 0.07, DX * 2 + 0.55, 28]} />
          </mesh>
          {loupe && passe && <Pastilles key={m.apport} texte="−" couleur={BLEU} n={7} bouge={(i, t) => { const u = ((i / 7 + t * 0.16) % 1) * 2 - 1; return [(m.apport < 0 ? u : -u) * (DX - 0.1), 0.02, 0.09]; }} taille={0.15} />}
        </Interactif>
      )}
      {/* barreaux rangés devant */}
      <Interactif nom="Barreaux d’essai" rayon={0.3} halo={false} position={[0, 0, 1.35]} hauteurNom={0.4} actif={sel === 'barreaux-essai'} onSelect={() => actions.barreauSuivant()}>
        {Object.keys(BARREAUX).filter((k) => k !== 'aucun' && k !== m.barreau).map((k, i) => (
          <mesh key={k} position={[-0.1 + (i % 2) * 0.12, 0.05, -0.28 + i * 0.17]} rotation={[0, 0, Math.PI / 2]} material={matBarreau(k)} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 1.9, 20]} />
          </mesh>
        ))}
      </Interactif>
      <Ecriteau texte={BARREAUX[m.barreau].nom === 'Aucun' ? 'Pas de barreau' : BARREAUX[m.barreau].nom} sous={m.barreau === 'aucun' || !m.apport ? '' : BARREAUX[m.barreau].conducteur ? 'conducteur' : 'isolant'} l={1.15} h={0.42} position={[0, 0.25, 0.55]} />
    </group>
  );
}
