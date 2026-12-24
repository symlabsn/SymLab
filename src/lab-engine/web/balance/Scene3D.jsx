'use client';
// Le comptoir de la boutique : une balance de Roberval, des sacs tous pareils de masse inconnue x,
// des poids de laiton de 1 kg et l'ardoise où s'écrivent les équations.
import { useCursor } from '@react-three/drei';
import { useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { ecrire, reduire } from '@/lab-engine/models/rationnels/fraction';
import { FondBoutique, SacToile } from '../commun/boutique';
import Frac from '../commun/Frac';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Habitant } from '../svt3d/habitants';
import { bois, repeter } from '../svt3d/textures';
import { useEcran } from '../svt3d/verrerie';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const laiton = () => mat('laiton', () => new THREE.MeshPhysicalMaterial({ color: '#d9a441', metalness: 0.95, roughness: 0.24, clearcoat: 0.3 }));
const fonte = () => mat('fonte', () => new THREE.MeshPhysicalMaterial({ color: '#1f5a46', metalness: 0.35, roughness: 0.38, clearcoat: 0.8 }));
const acier = () => mat('acier', () => new THREE.MeshStandardMaterial({ color: '#c6ccd1', metalness: 0.95, roughness: 0.25 }));
const tour = (l, n = 48) => new THREE.LatheGeometry(l.map(([a, b]) => new THREE.Vector2(a, b)), n);
const geoPlateau = () => mat('g-plateau', () => tour([[0, 0], [0.7, 0], [0.86, 0.05], [0.89, 0.13], [0.86, 0.13], [0.82, 0.065], [0.68, 0.025], [0, 0.025]], 64));
const geoPoids = () => mat('g-poids', () => tour([[0, 0], [0.074, 0], [0.078, 0.008], [0.078, 0.11], [0.07, 0.118], [0.026, 0.121], [0.022, 0.135], [0.036, 0.152], [0.036, 0.166], [0.02, 0.176], [0, 0.178]], 28));

/** Places des sacs (derrière) et des poids (devant, par rangées de 7 au plus) sur un plateau. */
const placeSac = (i, n) => {
  const haut = i >= 3 && n > 3;
  const k = haut ? i - 3 : i;
  const l = haut ? n - 3 : Math.min(3, n);
  return [(k - (l - 1) / 2) * 0.42, haut ? 0.4 : 0, -0.2 + (haut ? 0.03 : 0)];
};
const placePoids = (i, n) => {
  const parRang = 7;
  const rang = Math.floor(i / parRang);
  const l = Math.min(parRang, n - rang * parRang);
  return [((i % parRang) - (l - 1) / 2) * 0.17, 0, 0.17 + rang * 0.18];
};

function Touchable({ children, onTouche, ...props }) {
  const [s, setS] = useState(false);
  useCursor(s);
  return (
    <group
      {...props}
      scale={s ? 1.07 : 1}
      onPointerOver={(e) => (e.stopPropagation(), setS(true))}
      onPointerOut={() => setS(false)}
      onClick={(e) => (e.stopPropagation(), onTouche())}
    >
      {children}
    </group>
  );
}

function Plateau({ cote, sacs, poids, part, actions }) {
  return (
    <>
      <mesh geometry={geoPlateau()} material={laiton()} castShadow receiveShadow />
      <group position={[0, 0.03, 0]}>
        {Array.from({ length: sacs }, (_, i) => (
          <Touchable key={`s${i}`} position={placeSac(i, sacs)} onTouche={() => actions.enlever(cote, 'sac')}>
            <SacToile rotation={[0, (i % 2 ? 0.2 : -0.15) + (i % 2) * Math.PI, 0]} />
          </Touchable>
        ))}
        {part
          ? part.n > 0 && (
              <group position={[0, 0, 0]}>
                <mesh geometry={geoPoids()} material={laiton()} scale={1.4 + Math.min(1.6, part.n / part.d / 4)} castShadow />
                <Etiquette position={[0, 0.62, 0]} variante="fg-aire">
                  <Frac q={part} /> kg
                </Etiquette>
              </group>
            )
          : Array.from({ length: poids }, (_, i) => (
              <Touchable key={`p${i}`} position={placePoids(i, poids)} onTouche={() => actions.enlever(cote, 'kg')}>
                <mesh geometry={geoPoids()} material={laiton()} castShadow receiveShadow />
              </Touchable>
            ))}
      </group>
    </>
  );
}

const E = 1.12;
function Roberval({ m, r, actions, actif }) {
  const fleau = useRef();
  const bras = useRef([]);
  const v = useRef(0);
  const but = Math.max(-0.17, Math.min(0.17, r.ecart * 0.05));
  const elan = useRef(0);
  useAnime((t, dt) => {
    // Petit balancier amorti : la balance oscille avant de se poser.
    if (t) {
      const n = Math.max(1, Math.round(dt / 0.008));
      for (let i = 0; i < n; i++) {
        elan.current += ((but - v.current) * 60 - elan.current * 5) * (dt / n);
        v.current += elan.current * (dt / n);
      }
    } else v.current = but;
    const a = v.current;
    if (fleau.current) fleau.current.rotation.z = a;
    bras.current.forEach((g, i) => g && g.position.set((i ? 1 : -1) * E * Math.cos(a), (i ? 1 : -1) * E * Math.sin(a), 0));
  });
  const part = m.parts > 1 ? reduire({ n: r.partage?.total ?? (m.eq.a ? m.eq.d : m.eq.b), d: m.parts }) : null;
  const [ga, ge] = m.parts > 1 ? [m.eq.a ? 1 : 0, m.eq.c ? 1 : 0] : [m.eq.a, m.eq.c];
  return (
    <Interactif nom="Balance de Roberval" hauteurNom={1.7} rayon={1.9} actif={actif} halo={false} onSelect={() => actions.voir('balance-roberval')}>
      {/* Socle de fonte et colonne. */}
      <mesh position={[0, 0.09, 0]} material={fonte()} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.12, 0.62]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={fonte()} castShadow>
        <boxGeometry args={[2.5, 0.06, 0.74]} />
      </mesh>
      <mesh position={[0, 0.34, 0]} material={fonte()} castShadow>
        <cylinderGeometry args={[0.09, 0.19, 0.42, 28]} />
      </mesh>
      <mesh position={[0, 0.55, 0.13]} rotation={[Math.PI / 2, 0, 0]} material={laiton()} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.05, 28]} />
      </mesh>
      {/* Cadran et aiguille. */}
      <mesh position={[0, 0.98, 0.02]} castShadow>
        <boxGeometry args={[0.52, 0.3, 0.05]} />
        <meshPhysicalMaterial color="#f6f1e2" roughness={0.4} clearcoat={0.5} />
      </mesh>
      {[-2, -1, 0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 0.09, 1.07 - Math.abs(i) * 0.012, 0.05]}>
          <boxGeometry args={[i ? 0.008 : 0.016, i ? 0.05 : 0.08, 0.004]} />
          <meshBasicMaterial color={i ? '#33404d' : '#17823b'} />
        </mesh>
      ))}
      <group position={[0, 0.55, 0]}>
        <group ref={fleau}>
          <mesh material={fonte()} castShadow>
            <boxGeometry args={[2 * E + 0.1, 0.09, 0.09]} />
          </mesh>
          <mesh position={[0, 0.3, 0.09]} castShadow>
            <boxGeometry args={[0.016, 0.5, 0.012]} />
            <meshStandardMaterial color="#c0392b" roughness={0.5} />
          </mesh>
        </group>
        {[0, 1].map((i) => (
          <group key={i} ref={(g) => (bras.current[i] = g)} position={[(i ? 1 : -1) * E, 0, 0]}>
            <mesh position={[0, 0.12, 0]} material={acier()} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.3, 16]} />
            </mesh>
            <group position={[0, 0.27, 0]}>
              <Plateau cote={i ? 'd' : 'g'} sacs={i ? ge : ga} poids={i ? m.eq.d : m.eq.b} part={part && !(i ? ge : ga) ? part : null} actions={actions} />
            </group>
          </group>
        ))}
      </group>
    </Interactif>
  );
}

function Ardoise({ m, r, onSelect, actif }) {
  const lignes = m.journal.length ? m.journal.slice(-5) : ['traduis', 'l’énoncé…'];
  const tex = useEcran(
    (x, l, h) => {
      x.fillStyle = '#23302c';
      x.fillRect(0, 0, l, h);
      x.fillStyle = 'rgba(255,255,255,.03)';
      for (let i = 0; i < 40; i++) x.fillRect((i * 137) % l, (i * 61) % h, 120, 3);
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      lignes.forEach((t, i) => {
        const fin = i === lignes.length - 1;
        x.font = `600 ${fin ? 74 : 60}px "Comic Sans MS", "Segoe Print", cursive`;
        x.fillStyle = fin ? '#ffe08a' : 'rgba(255,255,255,.82)';
        x.fillText(t, l / 2, (h * (i + 0.6)) / Math.max(4, lignes.length + 0.2), l - 40);
      });
    },
    lignes.join('|') + r.ecart,
    { largeur: 640, hauteur: 480 },
  );
  return (
    <Interactif position={[0.42, 1.98, -1.55]} rotation={[-0.06, -0.05, 0]} nom="Ardoise des équations" hauteurNom={0.85} halo={false} actif={actif} onSelect={onSelect}>
      <mesh material={mat('cadre', () => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 1, 1), roughness: 0.6 }))} castShadow>
        <boxGeometry args={[1.86, 1.42, 0.06]} />
      </mesh>
      <mesh position={[0, 0, 0.034]} receiveShadow>
        <planeGeometry args={[1.7, 1.26]} />
        <meshStandardMaterial map={tex} roughness={0.92} />
      </mesh>
    </Interactif>
  );
}

const cadrage = (aspect) => ({ position: [0.1, 2.35, Math.min(8, Math.max(5.1, 6.4 / aspect))], cible: [0, 1.12, -0.2] });
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const reste = useMemo(() => Array.from({ length: 6 }, (_, i) => [2.35 + (i % 3) * 0.17, 0, 0.5 + Math.floor(i / 3) * 0.18]), []);
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Balance de Roberval sur le comptoir d’une boutique" controles={{ min: 1.6, max: 12, polaire: 1.52 }}>
      <Laboratoire table={[7.4, 2.6]} fond={false} soleil={[-0.5, 0.75, 0.65]} etendueOmbres={5} />
      <FondBoutique y={-0.95} z={-2.7} />
      <Ardoise m={m} r={r} actif={sel === 'ardoise-equation'} onSelect={() => actions.voir('ardoise-equation')} />
      <Roberval m={m} r={r} actions={actions} actif={sel === 'balance-roberval'} />
      <Interactif position={[-2.55, 0, 0.35]} nom="Sacs identiques de masse x" hauteurNom={0.8} rayon={0.55} actif={sel === 'sacs-inconnus'} onSelect={() => actions.voir('sacs-inconnus')}>
        <SacToile scale={1.1} position={[-0.2, 0, 0]} />
        <SacToile scale={1.1} position={[0.22, 0, 0.12]} rotation={[0, 0.25, 0]} />
      </Interactif>
      <Interactif nom="Poids de laiton de 1 kg" position={[0, 0, 0]} hauteurNom={0} halo={false} onSelect={() => actions.voir('poids-laiton')}>
        {reste.map((p, i) => (
          <mesh key={i} position={p} geometry={geoPoids()} material={laiton()} castShadow receiveShadow />
        ))}
      </Interactif>
      <Habitant qui="femme" allure={3} scale={1.72} position={[-1.42, -1.32, -1.45]} rotation={[0, -Math.PI / 2 + 0.25, 0]} />
      {m.reponse?.juste && (
        <Etiquette position={[0, 1.42, 0.2]} variante="fg-aire">
          {`x = ${ecrire(m.reponse.x)}`}
        </Etiquette>
      )}
    </SceneSVT>
  );
}
