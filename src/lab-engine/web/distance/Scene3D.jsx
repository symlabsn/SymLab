'use client';
// Le terrain des distances : cordes d'arpenteur, piquets et vrais objets du village (maisons, puits,
// route, arroseur, fontaine, lampadaire) à l'échelle, en mètres.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { A, C, FA, FB, H, M, N, O, S, SENTIER } from '@/lab-engine/models/distance/modele';
import { Terrain } from '../commun/Terrain';
import { useAnime } from '../figures/Objets3D';
import { Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { enduit, metalBrosse, repeter, sol } from '../svt3d/textures';
import { Maison, Puits } from '../svt3d/village';
import { Chaussee, Moto } from '../svt3d/vehicules';
import { figure } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const acier = () => mat('acier', () => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#b9c0c6', metalness: 0.85, roughness: 0.35 }));
const beton = () => mat('beton', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#c4beb1'), 1, 1), roughness: 0.95 }));
const peint = (c) => mat(`p${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.7 }));
const piste = () => mat('piste', () => new THREE.MeshStandardMaterial({ ...repeter(sol('laterite'), 8, 0.6), roughness: 1 }));

/** Marcheur qui suit une ligne brisée à 1,4 m/s et repart quand tout le monde est arrivé. */
function Marcheur({ points, duree, ...props }) {
  const suivre = useMemo(() => {
    const l = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
    return (g, t) => {
      let s = Math.max(0, (t % (duree + 2)) * 1.4);
      let i = 0;
      while (i < l.length && s > l[i]) s -= l[i++];
      const fini = i >= l.length;
      const [a, b] = fini ? [points.at(-2), points.at(-1)] : [points[i], points[i + 1]];
      const k = fini ? 1 : s / (l[i] || 1);
      g.position.set(a.x + (b.x - a.x) * k, 0, -(a.y + (b.y - a.y) * k));
      g.rotation.y = Math.atan2(b.y - a.y, b.x - a.x);
      return fini ? 0 : 1.4;
    };
  }, [points, duree]);
  return <Habitant suivre={suivre} {...props} />;
}

/** Arroseur rotatif : deux jets paraboliques qui retombent à la distance r. */
function Arroseur({ r, onSelect, actif }) {
  const tete = useRef();
  const gouttes = useRef();
  const n = 220;
  const m4 = useMemo(() => new THREE.Matrix4(), []);
  useAnime((t) => {
    const a = TEMPS.value * 1.1;
    if (tete.current) tete.current.rotation.y = a;
    if (!gouttes.current) return;
    for (let i = 0; i < n; i++) {
      const jet = i % 2;
      const k = ((i / n + (t ? TEMPS.value * 0.55 : 0)) * 1) % 1;
      const d = 0.2 + k * (r - 0.2);
      // Le jet s'incurve : l'eau partie plus tôt a gardé la direction d'alors.
      const b = a - k * 0.75 + jet * Math.PI + Math.sin(i * 12.9) * 0.05;
      const h = 0.95 + k * 1.1 - k * k * 2.03 + Math.sin(i * 7.7) * 0.05;
      const s = 0.022 + 0.022 * k;
      m4.makeScale(s, s, s);
      m4.setPosition(Math.cos(b) * d, Math.max(0.02, h * (0.6 + r * 0.08)), -Math.sin(b) * d);
      gouttes.current.setMatrixAt(i, m4);
    }
    gouttes.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <Interactif position={[O.x, 0, -O.y]} nom="Arroseur rotatif" hauteurNom={1.7} rayon={0.6} actif={actif} onSelect={onSelect}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[Math.cos(i * 2.094) * 0.17, 0.34, Math.sin(i * 2.094) * 0.17]} rotation={[Math.sin(i * 2.094) * 0.42, 0, -Math.cos(i * 2.094) * -0.42]} material={acier()} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.78, 10]} />
        </mesh>
      ))}
      <mesh position={[0, 0.78, 0]} material={acier()} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.4, 14]} />
      </mesh>
      <group ref={tete} position={[0, 0.98, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={peint('#e0a526')} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 0.46, 14]} />
        </mesh>
        <mesh material={peint('#c8352a')} castShadow>
          <sphereGeometry args={[0.07, 20, 14]} />
        </mesh>
      </group>
      <instancedMesh ref={gouttes} args={[mat('g-goutte', () => new THREE.SphereGeometry(1, 8, 6)), mat('m-goutte', () => new THREE.MeshPhysicalMaterial({ color: '#d8efff', transparent: true, opacity: 0.8, roughness: 0.05 })), n]} frustumCulled={false} />
    </Interactif>
  );
}
function Fontaine({ p, onSelect, actif }) {
  const eau = useRef();
  useAnime((t) => eau.current && (eau.current.scale.x = eau.current.scale.z = 1 + (t ? Math.sin(TEMPS.value * 9) * 0.12 : 0)));
  return (
    <Interactif position={[p.x + 0.55, 0, -p.y - 0.35]} nom="Borne-fontaine" hauteurNom={1.5} rayon={0.6} halo={false} actif={actif} onSelect={onSelect}>
      <mesh position={[0, 0.05, 0.1]} material={beton()} receiveShadow castShadow>
        <boxGeometry args={[0.95, 0.1, 0.9]} />
      </mesh>
      <mesh position={[0, 0.55, -0.15]} material={beton()} castShadow>
        <boxGeometry args={[0.3, 1, 0.28]} />
      </mesh>
      <mesh position={[0, 1.08, -0.15]} material={peint('#1f63c4')} castShadow>
        <boxGeometry args={[0.36, 0.08, 0.34]} />
      </mesh>
      <mesh position={[0, 0.8, 0.06]} rotation={[Math.PI / 2, 0, 0]} material={peint('#d9a441')} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.18, 14]} />
      </mesh>
      <mesh ref={eau} position={[0, 0.55, 0.14]}>
        <cylinderGeometry args={[0.014, 0.02, 0.46, 10]} />
        <meshPhysicalMaterial color="#cfe9fb" transparent opacity={0.75} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.2, 0.16]} castShadow>
        <cylinderGeometry args={[0.2, 0.15, 0.22, 26, 1, true]} />
        <meshPhysicalMaterial color="#c8352a" roughness={0.35} clearcoat={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.27, 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.18, 26]} />
        <meshPhysicalMaterial color="#7fb6cf" roughness={0.05} clearcoat={1} />
      </mesh>
    </Interactif>
  );
}
function Lampadaire({ p, onSelect, actif }) {
  return (
    <Interactif position={[p.x, 0, -p.y - 0.42]} nom="Lampadaire solaire" hauteurNom={3.7} rayon={0.5} halo={false} actif={actif} onSelect={onSelect}>
      <mesh position={[0, 0.1, 0]} material={beton()} castShadow>
        <boxGeometry args={[0.4, 0.2, 0.4]} />
      </mesh>
      <mesh position={[0, 1.7, 0]} material={acier()} castShadow>
        <cylinderGeometry args={[0.05, 0.075, 3.2, 18]} />
      </mesh>
      <mesh position={[0.45, 3.1, 0]} rotation={[0, 0, Math.PI / 2 - 0.15]} material={acier()} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.9, 12]} />
      </mesh>
      <mesh position={[0.88, 3.12, 0]} material={mat('lampe', () => new THREE.MeshStandardMaterial({ color: '#fff6d8', emissive: '#ffe9a8', emissiveIntensity: 1.4 }))} castShadow>
        <boxGeometry args={[0.42, 0.07, 0.2]} />
      </mesh>
      <mesh position={[0, 3.42, 0]} rotation={[0.5, 0, 0]} castShadow>
        <boxGeometry args={[0.8, 0.03, 0.55]} />
        <meshPhysicalMaterial color="#14264f" roughness={0.15} clearcoat={1} metalness={0.3} />
      </mesh>
    </Interactif>
  );
}

const verger = (r) => {
  const a = r() * Math.PI * 2;
  const d = Math.sqrt(r()) * 3.1;
  return [O.x + Math.cos(a) * d, -O.y + Math.sin(a) * d];
};
const lointain = (r) => [(r() - 0.5) * 26, -7 - r() * 9];
const angleRoute = Math.atan2(0.28, 0.96);

function Decor({ m, r, actions, sel }) {
  const vers = (id) => () => actions.voir(id);
  const trajets = useMemo(() => [[A, m.p, C], [A, C]], [m.p]);
  if (m.poste === 'chemin') {
    const duree = (r.valeurs[0] + r.valeurs[1]) / 1.4;
    return (
      <>
        <Maison n={1} position={[A.x - 0.8, 0, -A.y - 2.6]} rotation={[0, 0.35, 0]} />
        <Puits position={[C.x + 0.9, 0, -C.y - 1.5]} />
        <Marcheur points={trajets[0]} duree={duree} qui="femme" allure={0} />
        <Marcheur points={trajets[1]} duree={duree} qui="enfant" allure={2} />
      </>
    );
  }
  if (m.poste === 'cordes')
    return (
      <>
        <Habitant qui="homme" allure={0} pose="montrer" position={[-5.2, 0, -2.6]} rotation={[0, -0.7, 0]} />
        <Maison n={3} position={[4.6, 0, -7]} rotation={[0, -0.3, 0]} />
      </>
    );
  if (m.poste === 'route' || m.poste === 'detour')
    return (
      <>
        <group position={[H.x, 0, -H.y]} rotation={[0, angleRoute, 0]}>
          <Chaussee longueur={60} largeur={3} centrale={false} position={[0, 0, 1.5]} />
          <Moto position={[-6.4, 0.02, 1.9]} />
        </group>
        <Maison n={2} position={[M.x - 0.4, 0, -M.y - 2.4]} rotation={[0, 0.1, 0]} />
        {m.poste === 'detour' ? <Puits position={[N.x + 0.5, 0, -N.y - 1.4]} /> : <Neem position={[5.4, 0, -5]} scale={0.8} />}
      </>
    );
  if (m.poste === 'arroseur')
    return (
      <>
        <mesh position={[0, 0.008, -SENTIER + 0.75]} rotation={[-Math.PI / 2, 0, 0]} material={piste()} receiveShadow>
          <planeGeometry args={[40, 1.5]} />
        </mesh>
        <Arroseur r={m.r} actif={sel === 'arroseur-rotatif'} onSelect={vers('arroseur-rotatif')} />
        <Herbes zone={verger} nombre={900} hauteur={[0.1, 0.3]} teintes="verte" />
        <Habitant qui="femme" allure={2} pose="porter" position={[4.4, 0, -SENTIER + 0.8]} rotation={[0, Math.PI, 0]} />
      </>
    );
  if (m.poste === 'fontaine')
    return (
      <>
        <Maison n={0} position={[FA.x - 2.5, 0, -FA.y + 0.2]} rotation={[0, 0.7, 0]} scale={0.8} />
        <Maison n={3} position={[FB.x + 1.7, 0, -FB.y - 1.8]} rotation={[0, -0.25, 0]} scale={0.85} />
        <Fontaine p={m.p} actif={sel === 'borne-distance'} onSelect={vers('borne-distance')} />
      </>
    );
  return (
    <>
      <group position={[S.x, 0, -S.y]}>
        <mesh position={[8, 0.008, 0.95]} rotation={[-Math.PI / 2, 0, 0]} material={piste()} receiveShadow>
          <planeGeometry args={[34, 1.9]} />
        </mesh>
        <group rotation={[0, (50 * Math.PI) / 180, 0]}>
          <mesh position={[8, 0.01, -0.95]} rotation={[-Math.PI / 2, 0, 0]} material={piste()} receiveShadow>
            <planeGeometry args={[34, 1.9]} />
          </mesh>
        </group>
      </group>
      <Lampadaire p={m.p} actif={sel === 'borne-distance'} onSelect={vers('borne-distance')} />
      <Maison n={1} position={[4.8, 0, -6.4]} rotation={[0, -0.3, 0]} />
    </>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(14.6, 16.6 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 1;
  return { position: [x, d * 0.66, d * 0.76 + 0.7], cible: [x, 0, 0.7] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  return (
    <SceneSVT api={api} cadrage={cadrage} label={`Terrain, ${r.nom}`} controles={{ min: 3, max: 26, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.75, 0.45]} etendueOmbres={9} brume={[32, 110]} />
      <Decor m={m} r={r} actions={actions} sel={sel} />
      <Terrain fig={fig} onDeplacer={(_id, x, y) => actions.deplacer(x, y)} onTouche={() => actions.voir('piquet-terrain')} />
      <Herbes zone={lointain} nombre={320} />
      <Baobab position={[-9, 0, -9.5]} scale={0.85} />
      <Neem position={[9.5, 0, -10]} graine={4} />
    </SceneSVT>
  );
}
