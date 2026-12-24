'use client';
// Le quai du fleuve : un mur de pierre, un petit barrage qui sépare l'amont de l'aval, et deux
// échelles émaillées graduées de −3 m à +3 m. L'eau monte et descend jusqu'au niveau calculé ;
// la prévision de l'élève est une pince rouge posée d'avance sur l'échelle.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { MAX, MIN } from '@/lab-engine/models/rationnels/modele';
import { ecrire, valeur } from '@/lab-engine/models/rationnels/fraction';
import Frac from '../commun/Frac';
import { Etiquette, Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { fbm2, lisse, perlin2 } from '../svt3d/bruit';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { enduit, fabriquer, metalBrosse, repeter, sol, vaguelettes } from '../svt3d/textures';
import { Pirogue } from '../svt3d/vehicules';
import { useEcran } from '../svt3d/verrerie';
import { useAnime } from '../figures/Objets3D';

/** Un mètre du fleuve fait 0,9 unité ; le dessus du quai est à y = 0, le repère 0 à y = −3,05. */
const M = 0.9;
const Y0 = -3.05;
const y = (h) => Y0 + h * M;
const MUR = -1.2;
const X = { amont: -1.75, aval: 1.75 };

// ——— Matières ————————————————————————————————————————————————————————————————————————————————

/** Mur de quai : assises de blocs taillés, traces d'eau et d'algues vers le bas. */
const texQuai = () =>
  fabriquer(
    'quai-pierre',
    (u, v, o) => {
      const rang = Math.floor(v * 14);
      const uu = (u * 5 + (rang % 2) * 0.5) % 5;
      const [fx, fy] = [uu % 1, (v * 14) % 1];
      const joint = Math.min(fx * 1.6, (1 - fx) * 1.6, fy, 1 - fy);
      const j = lisse(0.02, 0.09, joint);
      const id = perlin2(Math.floor(uu) * 3.7 + 0.5, rang * 5.3 + 0.5);
      const n = fbm2(u * 24, v * 40, { periode: 24, octaves: 4 });
      const bas = lisse(0.36, 0.72, v + n * 0.12);
      const k = 0.78 + id * 0.16 + n * 0.16;
      const pierre = [0.74 * k, 0.65 * k, 0.51 * k];
      const algue = [0.27, 0.31, 0.2];
      const c = pierre.map((x, i) => x * (1 - bas * 0.72) + algue[i] * bas * 0.72 * (0.8 + n * 0.5));
      o.c = c.map((x) => x * (0.5 + 0.5 * j));
      o.h = 0.25 + j * 0.55 + n * 0.22;
      o.r = 0.95 - bas * 0.35;
    },
    { relief: 3, largeur: 512, hauteur: 512 },
  );
const cache = {};
const mat = (cle, f) => (cache[cle] ??= f());
const beton = () => mat('beton', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#b9b4a8'), 6, 2), roughness: 0.95 }));
const acier = () => mat('acier', () => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#5b6b78', metalness: 0.7, roughness: 0.45 }));

// ——— Échelle émaillée ————————————————————————————————————————————————————————————————————————

const [LE, HE] = [256, 1440];
function peindreEchelle(x, l, h, grad) {
  const U = h / 6.4;
  const py = (v) => h / 2 - v * U;
  x.fillStyle = '#fbfcfa';
  x.fillRect(0, 0, l, h);
  for (let k = MIN; k < MAX; k++) {
    // Un mètre sur deux est teinté ; bleu au-dessus du repère, rouge en dessous.
    x.fillStyle = k >= 0 ? (k % 2 ? '#1553c1' : '#2f7be0') : k % 2 ? '#c22f25' : '#8f1e17';
    x.fillRect(0, py(k + 1), 34, U);
    for (let i = 0; i < grad; i++) {
      const Y = py(k + i / grad);
      const demi = grad % 2 === 0 && i === grad / 2;
      x.fillStyle = '#0d1830';
      x.fillRect(34, Y - (i ? 2 : 4), i ? (demi ? 96 : 64) : 130, i ? 4 : 8);
      if (i % 2 === 0 && grad > 1) {
        x.fillStyle = 'rgba(13,24,48,.13)';
        x.fillRect(34, py(k + (i + 1) / grad), 64, U / grad);
      }
    }
  }
  x.fillStyle = '#0d1830';
  x.fillRect(34, py(MAX) - 4, 130, 8);
  x.textBaseline = 'middle';
  x.textAlign = 'right';
  x.font = '800 96px system-ui, sans-serif';
  for (let k = MIN; k <= MAX; k++) {
    x.fillStyle = k > 0 ? '#1553c1' : k < 0 ? '#b3261e' : '#0d1830';
    x.fillText(`${k < 0 ? '−' : ''}${Math.abs(k)}`, l - 10, py(k));
  }
}
function Echelle({ cote, nom, grad, onSelect, actif }) {
  const tex = useEcran((x, l, h) => peindreEchelle(x, l, h, grad), grad, { largeur: LE, hauteur: HE });
  const H = 6.4 * M;
  return (
    <Interactif position={[X[cote], 0, MUR + 0.09]} nom={nom} hauteurNom={0.35} halo={false} actif={actif} onSelect={onSelect}>
      <mesh position={[0, Y0, -0.035]} material={acier()} castShadow receiveShadow>
        <boxGeometry args={[1.16, H + 0.1, 0.05]} />
      </mesh>
      <mesh position={[0, Y0, 0]} castShadow>
        <planeGeometry args={[1.02, H]} />
        <meshPhysicalMaterial map={tex} roughness={0.22} clearcoat={0.8} clearcoatRoughness={0.15} />
      </mesh>
      {[-1, 1].flatMap((s) =>
        [-2.6, 0, 2.6].map((h) => (
          <mesh key={`${s}${h}`} position={[s * 0.53, y(h), 0.01]} rotation={[Math.PI / 2, 0, 0]} material={acier()}>
            <cylinderGeometry args={[0.028, 0.028, 0.03, 12]} />
          </mesh>
        )),
      )}
    </Interactif>
  );
}

/** Pince posée sur le bord de l'échelle, avec son étiquette. */
function Pince({ q, cote, sens, couleur, children, variante = '' }) {
  const x0 = X[cote] + sens * 0.62;
  return (
    <group position={[x0, y(valeur(q)), MUR + 0.16]}>
      <mesh rotation={[0, 0, (sens * Math.PI) / 2]} castShadow>
        <coneGeometry args={[0.085, 0.24, 24]} />
        <meshPhysicalMaterial color={couleur} roughness={0.3} clearcoat={0.8} />
      </mesh>
      <mesh position={[sens * 0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.12, 20]} />
        <meshPhysicalMaterial color="#f4f6f8" roughness={0.3} clearcoat={0.6} />
      </mesh>
      <Etiquette position={[sens * 0.62, 0, 0.1]} variante={variante}>
        {children}
      </Etiquette>
    </group>
  );
}

// ——— Eau ———————————————————————————————————————————————————————————————————————————————————————

function useEau() {
  return useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(30, 20);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color: '#8a8f5e', transparent: true, opacity: 0.94, roughness: 0.1, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.08, normalMap: n, normalScale: new THREE.Vector2(0.75, 0.75), clearcoatNormalMap: n, clearcoatNormalScale: new THREE.Vector2(0.4, 0.4) });
  }, []);
}
const Courant = ({ matiere }) => (useAnime((t) => matiere.normalMap.offset.set(t * 0.012, t * 0.02)), null);
/** Un bief : la surface de l'eau, son trait d'écume sur l'échelle et ce qui flotte. */
function Bief({ cote, niveau, matiere, children }) {
  const ref = useRef();
  const flotte = useRef();
  const v = useRef(niveau);
  const s = cote === 'amont' ? -1 : 1;
  useAnime((t, dt) => {
    const d = niveau - v.current;
    // Vitesse limitée : on voit l'eau passer devant les graduations.
    v.current = t ? v.current + Math.sign(d) * Math.min(Math.abs(d), dt * (0.12 + Math.abs(d) * 0.9)) : niveau;
    if (ref.current) ref.current.position.y = y(v.current) + Math.sin(t * 1.1) * 0.004;
    if (flotte.current) {
      flotte.current.position.y = Math.sin(t * 0.9) * 0.025;
      flotte.current.rotation.set(Math.sin(t * 0.7) * 0.014, 0, Math.sin(t * 0.8 + 1) * 0.02);
    }
  });
  return (
    <group ref={ref} position={[0, y(niveau), 0]}>
      <mesh position={[s * 30.2, 0, 18.8]} rotation={[-Math.PI / 2, 0, 0]} material={matiere} receiveShadow>
        <planeGeometry args={[60, 40]} />
      </mesh>
      {/* Trait d'écume au pied du mur et de l'échelle : c'est là qu'on lit. */}
      <mesh position={[X[cote], 0.008, MUR + 0.13]}>
        <boxGeometry args={[1.3, 0.016, 0.03]} />
        <meshBasicMaterial color="#f7fbff" toneMapped={false} />
      </mesh>
      <mesh position={[s * 30.2, 0.004, MUR + 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 0.1]} />
        <meshBasicMaterial color="#cdd5bd" transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <group ref={flotte}>{children}</group>
    </group>
  );
}

/** Barrage : voile de béton, vanne d'acier et son volant. */
function Barrage({ onSelect, actif }) {
  const roue = useRef();
  useAnime(() => roue.current && (roue.current.rotation.y = Math.sin(TEMPS.value * 0.25) * 0.4));
  return (
    <Interactif nom="Petit barrage : amont à gauche, aval à droite" hauteurNom={1.75} halo={false} actif={actif} onSelect={onSelect}>
      <mesh position={[0, -3.2, 13.8]} material={beton()} castShadow receiveShadow>
        <boxGeometry args={[0.34, 5.9, 30]} />
      </mesh>
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, 0.35, MUR + 0.45]} material={acier()} castShadow>
          <boxGeometry args={[0.09, 1.5, 0.12]} />
        </mesh>
      ))}
      <mesh position={[0, 1.08, MUR + 0.45]} material={acier()} castShadow>
        <boxGeometry args={[0.8, 0.1, 0.2]} />
      </mesh>
      <mesh position={[0, 0.55, MUR + 0.45]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.5, 12]} />
        <meshStandardMaterial color="#c9ced4" metalness={0.9} roughness={0.25} />
      </mesh>
      <group ref={roue} position={[0, 1.24, MUR + 0.45]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.3, 0.028, 12, 40]} />
          <meshPhysicalMaterial color="#c0392b" roughness={0.4} clearcoat={0.5} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, (i * Math.PI) / 3, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.58, 8]} />
            <meshPhysicalMaterial color="#c0392b" roughness={0.4} />
          </mesh>
        ))}
      </group>
    </Interactif>
  );
}

/** Station de mesure : coffret sur mât, panneau solaire, écran qui donne la vitesse de la crue. */
function Station({ f, onSelect, actif }) {
  const texte = f.poste === 'duree' ? [`${ecrire(f.vitesse)} m/jour`, `pendant ${ecrire(f.duree)} jour`] : ['station', 'du fleuve'];
  const tex = useEcran(
    (x, l, h) => {
      x.fillStyle = '#10261d';
      x.fillRect(0, 0, l, h);
      x.fillStyle = '#8dffb4';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = '700 60px ui-monospace, monospace';
      texte.forEach((t, i) => x.fillText(t, l / 2, h * (0.32 + i * 0.36), l - 24));
    },
    texte.join(),
    { largeur: 512, hauteur: 200 },
  );
  return (
    <Interactif position={[-3.35, 0, MUR - 0.55]} nom="Station de mesure" hauteurNom={2.2} rayon={0.5} actif={actif} onSelect={onSelect}>
      <mesh position={[0, 0.95, 0]} material={acier()} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 1.9, 16]} />
      </mesh>
      <mesh position={[0, 0.98, 0.12]} castShadow>
        <boxGeometry args={[0.98, 0.56, 0.24]} />
        <meshPhysicalMaterial color="#e9edf0" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.98, 0.245]}>
        <planeGeometry args={[0.86, 0.34]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.92, 0]} rotation={[0.55, 0, 0]} castShadow>
        <boxGeometry args={[0.9, 0.03, 0.56]} />
        <meshPhysicalMaterial color="#14264f" roughness={0.15} clearcoat={1} metalness={0.3} />
      </mesh>
    </Interactif>
  );
}

function Quai() {
  const mur = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(texQuai(), 14, 1), normalScale: new THREE.Vector2(1.1, 1.1) }), []);
  const dalle = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(enduit('#c9bfa9'), 40, 1), roughness: 0.95 }), []);
  const terre = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 30, 16), roughness: 1 }), []);
  const bitte = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2b3036', metalness: 0.6, roughness: 0.5 }), []);
  return (
    <>
      <mesh position={[0, -3.15, MUR - 0.4]} material={mur} receiveShadow>
        <boxGeometry args={[84, 6.2, 0.8]} />
      </mesh>
      <mesh position={[0, -0.03, MUR - 0.55]} material={dalle} receiveShadow castShadow>
        <boxGeometry args={[84, 0.16, 1.3]} />
      </mesh>
      <mesh position={[0, -0.02, MUR - 31]} rotation={[-Math.PI / 2, 0, 0]} material={terre} receiveShadow>
        <planeGeometry args={[140, 60]} />
      </mesh>
      {[-5.4, 4.1].map((x) => (
        <group key={x} position={[x, 0.05, MUR - 0.35]}>
          <mesh position={[0, 0.17, 0]} material={bitte} castShadow>
            <cylinderGeometry args={[0.1, 0.13, 0.34, 20]} />
          </mesh>
          <mesh position={[0, 0.36, 0]} material={bitte} castShadow>
            <sphereGeometry args={[0.16, 20, 12]} />
          </mesh>
        </group>
      ))}
    </>
  );
}

const herbeQuai = (r) => [(r() - 0.5) * 26, MUR - 1.7 - r() * 5];
const cadrage = (aspect) => ({ position: [-0.05, 1.15, aspect < 0.7 ? 13.6 : aspect < 1.2 ? 10.4 : 8.6], cible: [-0.05, -1.85, MUR] });

export default function Scene3D({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const r = useStore(store, (s) => s.resultat);
  const eau = useEau();
  const connu = f.lecture?.juste;
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Quai du fleuve avec deux échelles de crue" controles={{ min: 2.2, max: 22, polaire: 1.62 }} exposition={0.95}>
      <Exterieur soleil={[-0.5, 0.62, 0.65]} etendueOmbres={11} cible={[0, -2, 0]} solVisible={false} brume={[26, 95]} />
      <Quai />
      <Courant matiere={eau} />
      <Barrage actif={sel === 'barrage-vanne'} onSelect={() => actions.voir('barrage-vanne')} />
      <Echelle cote="amont" nom="Échelle de crue, amont" grad={f.grad} actif={sel === 'echelle-crue'} onSelect={() => actions.voir('echelle-crue')} />
      <Echelle cote="aval" nom="Échelle de crue, aval" grad={f.grad} actif={sel === 'echelle-crue'} onSelect={() => actions.voir('echelle-crue')} />
      <Station f={f} actif={sel === 'station-crue'} onSelect={() => actions.voir('station-crue')} />
      <Bief cote="amont" niveau={valeur(f.amont)} matiere={eau}>
        <group position={[-5.75, 0, -0.5]} rotation={[0, 0.03, 0]}>
          <Pirogue scale={0.62} />
        </group>
        <Etiquette position={[X.amont + 0.92, 0.12, MUR + 0.3]} variante="fg-mesure">
          {connu ? <Frac q={f.lecture.q} /> : '?'} m
        </Etiquette>
      </Bief>
      <Bief cote="aval" niveau={valeur(f.aval)} matiere={eau}>
        <group position={[5.9, 0, -0.45]} rotation={[0, Math.PI - 0.04, 0]}>
          <Pirogue scale={0.62} />
        </group>
        {f.poste === 'comparer' && (
          <Etiquette position={[X.aval + 1.0, 0.02, MUR + 0.3]} variante="fg-diagonale">
            <Frac q={f.aval} /> m
          </Etiquette>
        )}
      </Bief>
      {f.avant && f.poste !== 'lire' && f.poste !== 'comparer' && (
        <Pince q={f.avant} cote="amont" sens={-1} couleur="#1553c1" variante="fg-mesure">
          avant <Frac q={f.avant} />
        </Pince>
      )}
      {f.prevision && (
        <Pince q={f.prevision} cote="amont" sens={-1} couleur="#d23b2e" variante="fg-diagonale">
          prévu <Frac q={f.prevision} />
        </Pince>
      )}
      {f.poste === 'comparer' && f.denivele?.juste && (
        <group position={[0.32, y((valeur(f.amont) + valeur(f.aval)) / 2), MUR + 0.25]}>
          <mesh>
            <boxGeometry args={[0.05, Math.max(0.02, Math.abs(valeur(r.denivele)) * M), 0.05]} />
            <meshBasicMaterial color="#f5b000" toneMapped={false} />
          </mesh>
          <Etiquette position={[0.35, 0, 0.1]} variante="fg-aire">
            <Frac q={r.denivele} /> m
          </Etiquette>
        </group>
      )}
      <Habitant qui="homme" allure={1} pose="montrer" position={[-0.75, 0.05, MUR - 0.45]} rotation={[0, -Math.PI / 2 - 0.35, 0]} taille={0.95} />
      <Habitant qui="enfant" allure={1} position={[2.6, 0.05, MUR - 0.5]} rotation={[0, -Math.PI / 2 + 0.3, 0]} taille={0.95} />
      <Habitant qui="femme" allure={2} pose="porter" position={[3.4, 0.05, MUR - 1.2]} rotation={[0, -2.4, 0]} taille={0.95} />
      <group position={[-9.5, 0, -10]} rotation={[0, 0.18, 0]}>
        <BatimentClasse couleur="#e8b95e" />
      </group>
      <group position={[8.8, 0, -11]} rotation={[0, -0.16, 0]}>
        <BatimentClasse couleur="#d98f6a" />
      </group>
      <Neem position={[-3.6, 0, -6.6]} />
      <Neem position={[4.6, 0, -7.4]} rotation={[0, 2, 0]} scale={1.1} />
      <Neem position={[14, 0, -14]} rotation={[0, 1, 0]} scale={1.25} />
      <Neem position={[-16, 0, -15]} rotation={[0, 3, 0]} scale={1.2} />
      <Herbes zone={herbeQuai} teintes="seche" nombre={260} hauteur={[0.08, 0.24]} graine={5} />
    </SceneSVT>
  );
}
