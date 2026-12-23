'use client';
// Translations et vecteurs : terminal à conteneurs et pirogue dans le courant.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { ARRIVEE, CIBLES, COURANT, DEPARTS, QUAI, origine, total, vecteur } from '@/lab-engine/models/translation/modele';
import { Eau } from '../commun/eau';
import { doux, useProgres } from '../commun/progres';
import { Terrain } from '../commun/Terrain';
import { useAnime } from '../figures/Objets3D';
import { Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Habitant } from '../svt3d/habitants';
import { bois, repeter } from '../svt3d/textures';
import { Pirogue } from '../svt3d/vehicules';
import { figure } from './figure';
import { ChariotElevateur, Conteneur, Portique, Terminal } from './port';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const HAUT = 8.6;
/** Le portique soulève le conteneur, le déplace du vecteur AB, puis le repose. */
function Levage({ m, r, actions, sel }) {
  const [portique, chariot, cable, boite] = [useRef(), useRef(), useRef(), useRef()];
  const de = DEPARTS[m.poste];
  const v = vecteur(m);
  useProgres(
    m.fait,
    5.5,
    (p) => {
      if (!boite.current || !cable.current) return;
      const k = doux(Math.min(1, Math.max(0, (p - 0.2) / 0.6)));
      const h = 3.2 * doux(p < 0.2 ? p / 0.2 : p > 0.8 ? (1 - p) / 0.2 : 1);
      const [x, y] = [de.x + v.x * k, de.y + v.y * k];
      boite.current.position.set(x, h, -y);
      portique.current.position.z = -y;
      chariot.current.position.x = x;
      cable.current.position.y = h + 2.76;
    },
    `${m.poste} ${m.b.x} ${m.b.y}`,
  );
  return (
    <>
      <Interactif nom="Portique" hauteurNom={HAUT + 2.4} rayon={1} halo={false} actif={sel === 'portique-port'} onSelect={() => actions.voir('portique-port')}>
        <Portique portique={portique} chariot={chariot} cable={cable} hauteur={HAUT} />
      </Interactif>
      <Cables portique={portique} chariot={chariot} cable={cable} />
      <group ref={boite} position={[de.x, 0, -de.y]}>
        <Interactif nom="Conteneur" hauteurNom={3.4} rayon={1} halo={false} actif={sel === 'conteneur-port'} onSelect={() => actions.voir('conteneur-port')}>
          <Conteneur couleur={r.reussi ? '#2f7d5b' : '#b5482a'} />
        </Interactif>
      </group>
    </>
  );
}
/** Quatre câbles entre le chariot et le palonnier. */
function Cables({ portique, chariot, cable }) {
  const refs = useRef([]);
  useAnime(() => {
    if (!cable.current || !portique.current) return;
    const y = cable.current.position.y + 0.1;
    refs.current.forEach((o, i) => {
      if (!o) return;
      o.position.set(chariot.current.position.x + (i % 2 ? 0.8 : -0.8), (HAUT + 1.3 + y) / 2, portique.current.position.z + (i < 2 ? 0.2 : -0.2));
      o.scale.y = HAUT + 1.3 - y;
    });
  });
  return [0, 1, 2, 3].map((i) => (
    <mesh key={i} ref={(o) => (refs.current[i] = o)} material={mat('cable', () => new THREE.MeshStandardMaterial({ color: '#22262a', roughness: 0.5, metalness: 0.5 }))}>
      <cylinderGeometry args={[0.03, 0.03, 1, 6]} />
    </mesh>
  ));
}

/** Traits d'écume qui dérivent avec le courant. */
function Ecume() {
  const ref = useRef();
  const n = 90;
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = Math.hypot(COURANT.x, COURANT.y);
  useAnime(() => {
    if (!ref.current) return;
    for (let i = 0; i < n; i++) {
      const k = (i * 0.618 + TEMPS.value * 0.045) % 1;
      const d = -20 + 40 * k;
      const e = ((i * 7.31) % 26) - 13;
      o.position.set((COURANT.x / l) * d + (COURANT.y / l) * e, 0.04, -((COURANT.y / l) * d - (COURANT.x / l) * e));
      o.rotation.set(0, Math.atan2(COURANT.y, COURANT.x), 0);
      o.scale.set((0.6 + (i % 4) * 0.3) * Math.sin(Math.PI * k), 1, 1);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[mat('g-ecume', () => new THREE.PlaneGeometry(1, 0.07).rotateX(-Math.PI / 2)), mat('m-ecume', () => new THREE.MeshBasicMaterial({ color: '#e6f4f5', transparent: true, opacity: 0.55, depthWrite: false })), n]} frustumCulled={false} />;
}
function Mer({ m }) {
  const bateau = useRef();
  const A = origine(m);
  const t = total(m);
  const v = vecteur(m);
  const p = useRef(0);
  useProgres(m.fait, 6, (k) => (p.current = doux(k)), `${m.b.x} ${m.b.y}`);
  useAnime(() => {
    if (!bateau.current) return;
    // La proue suit le moteur ; la pirogue avance pourtant suivant la somme des deux vecteurs.
    bateau.current.position.set(A.x + t.x * p.current, 0.02 + Math.sin(TEMPS.value * 1.3) * 0.05, -(A.y + t.y * p.current));
    bateau.current.rotation.set(Math.sin(TEMPS.value * 1.1) * 0.03, Math.atan2(v.y, v.x), Math.sin(TEMPS.value * 0.9) * 0.02);
  });
  const planche = mat('planche', () => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 1, 1), roughness: 0.85 }));
  return (
    <>
      <Eau taille={[120, 90]} couleur="#3f8a9a" maille={4} position={[0, 0, -10]} />
      <Ecume />
      <group ref={bateau} position={[A.x, 0, -A.y]}>
        <Pirogue scale={0.42}>
          <Habitant qui="homme" allure={3} pose="assis" position={[-2.4, 0.2, 0]} taille={1.5} />
        </Pirogue>
      </group>
      <group position={[QUAI.x, 0, -QUAI.y - 1.6]}>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[0, 0.42, -i * 0.42]} material={planche} castShadow receiveShadow>
            <boxGeometry args={[2.4, 0.07, 0.38]} />
          </mesh>
        ))}
        {[-1, 1].flatMap((s) => [0.1, -1.6, -3.3].map((z) => (
          <mesh key={`${s}${z}`} position={[s * 1.1, 0.3, z]} material={planche} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 1.3, 12]} />
          </mesh>
        )))}
        <Habitant qui="femme" allure={0} pose="porter" position={[0.4, 0.46, -1.4]} rotation={[0, -Math.PI / 2, 0]} />
      </group>
    </>
  );
}

const auPort = (aspect) => {
  const d = Math.max(27, 30 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 1.1;
  return { position: [x, d * 0.74, d * 0.68 + 0.4], cible: [x, 0, 0.4] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  const mer = m.poste === 'courant';
  const levage = !!CIBLES[m.poste];
  const trajet = useMemo(() => [origine(m), m.b, ARRIVEE], [m.poste, m.b]); // eslint-disable-line react-hooks/exhaustive-deps
  const toucher = (id) => (m.poste === 'egaux' && /^\d$/.test(id) ? actions.choisir(Number(id)) : actions.voir('fleche-vecteur'));
  return (
    <SceneSVT api={api} cadrage={auPort} label={`${mer ? 'Pirogue en mer' : 'Terminal à conteneurs'}, ${r.nom}`} controles={{ min: 5, max: 52, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.75, 0.45]} etendueOmbres={17} brume={[60, 190]} solVisible={false} />
      {mer ? <Mer m={m} /> : <Terminal />}
      {levage && <Levage m={m} r={r} actions={actions} sel={sel} />}
      {m.poste === 'chasles' && (
        <Interactif nom="Chariot élévateur" hauteurNom={3} rayon={1} halo={false} actif={sel === 'chariot-elevateur'} onSelect={() => actions.voir('chariot-elevateur')}>
          <ChariotElevateur points={trajet} />
        </Interactif>
      )}
      {!mer && (
        <>
          <Habitant qui="homme" allure={1} pose="montrer" position={[-10.4, 0, 1]} rotation={[0, 0.3, 0]} />
          <Habitant qui="homme" allure={4} position={[10.6, 0, -3.5]} rotation={[0, -2.6, 0]} />
        </>
      )}
      <Terrain fig={fig} ep={2} y={mer ? 0.14 : 0.01} onDeplacer={actions.deplacer} onTouche={toucher} />
    </SceneSVT>
  );
}
