'use client';
// Un maraîcher des Niayes trace des planches carrées : terre retournée, laitues, cordeaux tendus
// entre des piquets, tablette qui donne l'aire, plaques de gazon à couper et à assembler.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { valeurR } from '@/lab-engine/models/racine/moteur';
import { Laitues, PlaqueGazon, Terre } from '../commun/potager';
import { Terrain } from '../commun/Terrain';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Arrosoir, Panneau, TasCompost } from '../svt3d/ferme';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Maison, Puits } from '../svt3d/village';
import { useEcran } from '../svt3d/verrerie';
import { etendue, figure } from './figure';

/** Rangs de laitues dans le carré [x0, x0 + c] × [y0, y0 + c], tous les 50 cm. */
function rangs(x0, y0, c, e = 0.5) {
  const n = Math.floor(c / e + 1e-6);
  const d = (c - n * e) / 2 + e / 2;
  return Array.from({ length: n * n }, (_, i) => [x0 + d + (i % n) * e, -(y0 + d + Math.floor(i / n) * e)]);
}

/** Tablette de l'arpenteur sur son trépied : côté, aire, aire voulue. */
function Tablette({ m, r, ...props }) {
  const e = useEcran(
    (c, l, h) => {
      c.fillStyle = '#0d1b2c';
      c.fillRect(0, 0, l, h);
      const lignes = m.poste === 'carre' ? [['CÔTÉ', `${fr(r.cote)} m`, '#8fd3ff'], ['AIRE', `${fr(r.aire, 4)} m²`, r.signe === 0 ? '#7dff9a' : '#ffcf5a'], ['VOULUE', `${m.aire} m²`, '#ffffff']] : m.poste === 'partage' ? [['AIRE', `${m.aire} m²`, '#ffffff'], ['PARTS', `${m.n} × ${m.n}`, '#8fd3ff'], ['UNE PART', `${fr(r.part, 3)} m²`, r.partEntiere ? '#7dff9a' : '#ffcf5a']] : m.poste === 'somme' ? [['À GAUCHE', `${r.paire[0]} m²`, '#8fd3ff'], ['À DROITE', `${r.paire[1]} m²`, '#8fd3ff'], ['LONGUEUR', `${valeurR(r.somme)} m`, '#ffcf5a']] : [['UNE PLAQUE', '1 m²', '#8fd3ff'], ['EN TOUT', '2 m²', '#ffffff'], ['CÔTÉ', m.coupe === 2 ? '√2 m' : '?', '#7dff9a']];
      lignes.forEach(([t, v, col], i) => {
        const y = h * (0.18 + i * 0.32);
        c.textBaseline = 'middle';
        c.textAlign = 'left';
        c.fillStyle = '#7f95ad';
        c.font = '700 34px system-ui, sans-serif';
        c.fillText(t, 24, y);
        c.textAlign = 'right';
        c.fillStyle = col;
        c.font = '800 66px system-ui, sans-serif';
        c.fillText(v, l - 22, y);
      });
    },
    JSON.stringify([m.poste, m.cm, m.aire, m.n, m.paire, m.coupe]),
    { largeur: 560, hauteur: 330 },
  );
  return (
    <group {...props}>
      {[0, 2.1, 4.2].map((t) => (
        <mesh key={t} position={[Math.sin(t) * 0.17, 0.55, Math.cos(t) * 0.17]} rotation={[-Math.cos(t) * 0.3, 0, Math.sin(t) * 0.3]} castShadow>
          <cylinderGeometry args={[0.018, 0.022, 1.16, 10]} />
          <meshStandardMaterial color="#2c3238" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
      <group position={[0, 1.32, 0.03]} rotation={[-0.25, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.98, 0.62, 0.05]} />
          <meshPhysicalMaterial color="#22272d" roughness={0.45} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.027]}>
          <planeGeometry args={[0.9, 0.53]} />
          <meshBasicMaterial map={e} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

const TRIANGLE = [[0, 0], [1, 0], [0, -1]];
/** Positions des quatre triangles à chaque étape : [x, z, rotation]. Le centre du dessin est (0, 0). */
const ETAPES = [
  [[-1.25, 0.5, 0], [-0.25, -0.5, Math.PI], [0.25, 0.5, 0], [1.25, -0.5, Math.PI]],
  [[-1.36, 0.62, 0], [-0.18, -0.6, Math.PI], [0.18, 0.62, 0], [1.36, -0.6, Math.PI]],
  [0, 1, 2, 3].map((k) => [0, 0, Math.PI / 4 + (k * Math.PI) / 2]),
];
function Morceau({ cible, k }) {
  const ref = useRef();
  const v = useRef([...cible]);
  useAnime((t, dt) => {
    const q = t ? 1 - Math.exp(-dt * 2.6) : 1;
    // La rotation la plus courte, pour que chaque morceau pivote sans faire un tour complet.
    const d = [cible[0] - v.current[0], cible[1] - v.current[1], ((cible[2] - v.current[2] + Math.PI * 3) % (Math.PI * 2)) - Math.PI];
    v.current = v.current.map((x, i) => x + d[i] * q);
    if (!ref.current) return;
    ref.current.position.set(v.current[0], 0.02 + Math.min(0.35, Math.hypot(d[0], d[1]) * 0.6 + Math.abs(d[2]) * 0.08) + k * 0.0008, v.current[1]);
    ref.current.rotation.y = v.current[2];
  });
  return (
    <group ref={ref}>
      <PlaqueGazon pts={TRIANGLE} />
    </group>
  );
}
function Gazon({ m }) {
  const c = Math.SQRT2 / 2;
  return (
    <>
      <Terre l={4.6} p={3.4} type="sable" teinte="#efe0c4" />
      {ETAPES[m.coupe].map((p, i) => (
        <Morceau key={i} cible={p} k={i} />
      ))}
      {m.coupe < 2 ? (
        <>
          <Etiquette position={[-0.75, 0.3, 0.85]} variante="fg-aire">1 m²</Etiquette>
          <Etiquette position={[0.75, 0.3, 0.85]} variante="fg-aire">1 m²</Etiquette>
        </>
      ) : (
        <>
          <Terrain fig={{ segments: [{ a: { x: -c, y: -c }, b: { x: c, y: -c }, genre: 'corde', label: '√2 m', decale: [0, -0.2] }], points: [{ id: 'a', x: -c, y: -c, couleur: '#7a4a21' }, { id: 'b', x: c, y: -c, couleur: '#7a4a21' }] }} ep={0.45} />
          <Etiquette position={[0, 0.5, 0]} variante="fg-aire">2 m²</Etiquette>
        </>
      )}
    </>
  );
}

const zoneHerbe = (r) => {
  const a = r() * Math.PI * 2;
  const d = 8.6 + r() * 7;
  return [Math.cos(a) * d, Math.sin(a) * d * 0.8];
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const gazon = m.poste === 'gazon';
  // Le terrain garde la même taille pendant un réglage : seul le carré planté change.
  const E = gazon ? 3 : m.poste === 'carre' ? Math.ceil(Math.sqrt(m.aire)) + 1 : Math.ceil(etendue(m, r));
  const haut = m.poste === 'somme' ? Math.ceil(Math.max(r.cotes[1], r.coteGrand)) : E;
  const cadrage = useMemo(() => (aspect) => {
    const d = Math.max(E * 1.02, haut * 0.95) * Math.max(1, 1.12 / aspect);
    return gazon ? { position: [0.3, 2.7, Math.max(3.9, 3.8 / aspect)], cible: [0.05, 0.3, -0.5] } : { position: [E * 0.1, 1.5 + d * 0.92, 1 + d * 1.18], cible: [E * 0.03, 0.2, -E * 0.09] };
  }, [E, haut, gazon]);
  const places = useMemo(() => {
    if (m.poste === 'carre') return rangs(0, 0, r.cote);
    if (m.poste === 'partage') {
      const k = Math.sqrt(m.aire) / m.n;
      return Array.from({ length: m.n * m.n }, (_, i) => ((i % m.n) + Math.floor(i / m.n)) % 2 ? [] : rangs((i % m.n) * k, Math.floor(i / m.n) * k, k, k < 0.9 ? k / 2 : 0.45)).flat();
    }
    return m.poste === 'somme' ? [...rangs(0, 0, r.cotes[0]), ...rangs(r.cotes[0], 0, r.cotes[1])] : [];
  }, [m.poste, m.aire, m.n, r.cote, r.cotes]);
  const pepinieres = useMemo(() => [-2.6, 0.2].flatMap((x) => rangs(x, haut / 2 + 2.9, 2, 0.4)), [haut]);
  const terre = E + 1.6;
  return (
    <SceneSVT key={gazon ? 'gazon' : 'champ'} api={api} cadrage={cadrage} label="Potager où l’on trace des planches carrées" controles={{ min: 1.5, max: 34, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.72, 0.42]} etendueOmbres={gazon ? 4 : 8.5} brume={[34, 120]} />
      {gazon ? (
        <Interactif nom="Plaques de gazon" hauteurNom={0.7} halo={false} actif={sel === 'plaques-gazon'} onSelect={() => actions.voir('plaques-gazon')}>
          <Gazon m={m} />
        </Interactif>
      ) : (
        <group position={[-E / 2, 0, haut / 2]}>
          <Terre l={terre} p={haut + 1.6} position={[E / 2, 0.012, -haut / 2]} />
          <Laitues places={places} y={0.015} />
          <group onClick={() => actions.voir(m.poste === 'partage' ? 'cordeaux-partage' : 'cordeau-carre')}>
            <Terrain fig={figure(m, r)} ep={Math.max(0.55, E / 11)} onDeplacer={(_id, x, y) => actions.regler(Math.max(x, y) * 100)} onTouche={() => actions.voir('cordeau-carre')} />
          </group>
        </group>
      )}
      <Interactif position={gazon ? [0.75, 0, -1.7] : [E * 0.27, 0, -haut / 2 - 1.05]} rotation={[0, -0.1, 0]} nom="Mesureur d’aire" hauteurNom={1.95} rayon={0.5} actif={sel === 'mesureur-aire'} onSelect={() => actions.voir('mesureur-aire')} scale={gazon ? 1 : Math.max(1.25, E / 4)}>
        <Tablette m={m} r={r} />
      </Interactif>
      <Habitant qui="homme" allure={2} pose="montrer" position={gazon ? [2.15, 0, -1.25] : [E / 2 + 1.35, 0, -haut * 0.28]} rotation={[0, gazon ? 3.7 : 3.5, 0]} />
      {!gazon && <Habitant qui="femme" allure={1} pose="porter" position={[-E / 2 - 0.9, 0, -haut / 2 - 2.4]} rotation={[0, -0.4, 0]} />}
      <Arrosoir position={gazon ? [1.75, 0, 0.45] : [E / 2 + 1.5, 0, haut * 0.24]} rotation={[0, 2.4, 0]} scale={1.15} />
      <TasCompost position={gazon ? [-2.4, 0, -1.9] : [E / 2 + 1.9, 0, -haut * 0.02]} rayon={0.42} />
      <Panneau lignes={['Potager', 'de la classe']} largeur={0.95} position={gazon ? [-0.9, 0, -2.4] : [-E * 0.12, 0, -haut / 2 - 1.3]} />
      <group position={[0, 0, -haut / 2 - 5.4]}>
        <Puits position={[4.4, 0, 1.2]} />
        <Maison n={1} position={[-5.2, 0, -1.6]} rotation={[0, 0.35, 0]} />
        <Neem position={[0.8, 0, -3.2]} graine={3} />
        <Baobab position={[9.5, 0, -8]} scale={0.8} />
      </group>
      {!gazon && (
        <>
          <Terre l={5.4} p={2.6} position={[-0.2, 0.012, -haut / 2 - 3.9]} />
          <Laitues places={pepinieres} y={0.015} taille={0.8} />
        </>
      )}
      <Herbes zone={zoneHerbe} nombre={500} />
    </SceneSVT>
  );
}
