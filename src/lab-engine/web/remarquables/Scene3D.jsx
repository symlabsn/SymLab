'use client';
// Droites remarquables : trois maisons et un puits, clôtures et sentiers, plaque de bois en
// équilibre sur une pointe, bassin rond dans un jardin triangulaire.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { dist, milieu, moins, plus, fois, unite } from '@/lab-engine/models/commun/plan';
import { SOMMETS, autres, point } from '@/lab-engine/models/remarquables/modele';
import { useSuivi } from '../cadre/pieces';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Terrain } from '../commun/Terrain';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, Laboratoire, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem, Nenuphars } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bois, enduit, repeter, vaguelettes } from '../svt3d/textures';
import { Maison, Puits } from '../svt3d/village';
import { figure } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const perche = () => mat('perche', () => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.3, 1.5), roughness: 0.9 }));
const contreplaque = () => mat('ctp', () => new THREE.MeshPhysicalMaterial({ ...repeter(bois('clair'), 0.16, 0.16), color: '#ffe4bf', roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4 }));
const centre = ({ A, B, C }) => ({ x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 });
const lointain = (r) => [(r() - 0.5) * 26, -7 - r() * 9];

/** Clôture de perches le long du segment [ab]. */
function Palissade({ a, b, h = 0.62 }) {
  const l = dist(a, b);
  const n = Math.max(2, Math.round(l / 0.9));
  const ry = Math.atan2(b.y - a.y, b.x - a.x);
  return (
    <group position={[a.x, 0, -a.y]} rotation={[0, ry, 0]}>
      {Array.from({ length: n - 1 }, (_, i) => (
        <mesh key={i} position={[((i + 1) * l) / n, h / 2, 0]} material={perche()} castShadow>
          <cylinderGeometry args={[0.028, 0.036, h, 8]} />
        </mesh>
      ))}
      {[0.4, 0.8].map((k) => (
        <mesh key={k} position={[l / 2, h * k, 0]} rotation={[0, 0, Math.PI / 2]} material={perche()} castShadow>
          <cylinderGeometry args={[0.02, 0.02, l, 8]} />
        </mesh>
      ))}
    </group>
  );
}
function Maisons({ pts, scale = 0.62 }) {
  const g = centre(pts);
  return SOMMETS.map((s, i) => {
    const u = unite(g, pts[s]);
    const p = plus(pts[s], fois(1.75, u));
    // La maison tourne sa porte vers le milieu, sans jamais montrer son dos à la caméra.
    return <Maison key={s} n={i} scale={scale} position={[p.x, 0, -p.y]} rotation={[0, Math.max(-0.9, Math.min(0.9, -u.x * 1.1)), 0]} />;
  });
}
function Bassin({ p, r, juste, onSelect, actif }) {
  const eau = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(3, 3);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color: '#4f9bb0', roughness: 0.05, clearcoat: 1, envMapIntensity: 1.5, normalMap: n, normalScale: new THREE.Vector2(0.3, 0.3) });
  }, []);
  useAnime((t) => eau.normalMap.offset.set(t * 0.03, t * 0.02));
  const R = Math.max(0.15, r);
  return (
    <Interactif position={[p.x, 0, -p.y]} nom="Bassin rond" hauteurNom={0.9} rayon={R} halo={false} actif={actif} onSelect={onSelect}>
      <mesh position={[0, 0.13, 0]} material={mat('margelle', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#d9d2c4'), 6, 0.3), roughness: 0.9, side: THREE.DoubleSide }))} castShadow receiveShadow>
        <latheGeometry args={[[[R - 0.12, -0.13], [R - 0.12, 0.13], [R, 0.13], [R, -0.13]].map(([x, y]) => new THREE.Vector2(x, y)), 64]} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]} material={eau}>
        <circleGeometry args={[R - 0.11, 64]} />
      </mesh>
      {juste && R > 1 && <Nenuphars feuilles={[[0, 0, 0.2, 0], [0.32, 0.14, 0.16, 1.6], [-0.26, 0.2, 0.17, 2.8]]} fleur={[0.1, 0.05]} position={[0.45, 0.18, 0.4]} />}
    </Interactif>
  );
}

const HAUT = 1.9;
/** Plaque triangulaire posée sur une pointe : elle penche vers son centre de gravité. */
function Plaque({ m, r, actions, fig }) {
  const g = useRef();
  const angle = useRef(0);
  const d = moins(point(m), m.p);
  const l = Math.hypot(d.x, d.y) || 1;
  const axe = useMemo(() => new THREE.Vector3(-d.y / l, 0, -d.x / l), [d.x, d.y, l]);
  useSuivi(r.penche, (v) => (angle.current = v), 4);
  useAnime((t) => {
    if (!g.current) return;
    // Petit balancement qui s'éteint d'autant moins que la plaque est mal posée.
    const b = t && r.penche ? Math.sin(TEMPS.value * 3.1) * 0.5 : t ? Math.sin(TEMPS.value * 1.7) * 0.22 : 0;
    g.current.quaternion.setFromAxisAngle(axe, ((angle.current + b) * Math.PI) / 180);
  });
  const cle = SOMMETS.map((s) => `${m.pts[s].x},${m.pts[s].y}`).join();
  const geo = useMemo(() => {
    const f = new THREE.Shape(SOMMETS.map((s) => new THREE.Vector2(m.pts[s].x, m.pts[s].y)));
    return new THREE.ExtrudeGeometry(f, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 }).rotateX(-Math.PI / 2);
  }, [cle]); // eslint-disable-line react-hooks/exhaustive-deps
  const plan = useMemo(() => planHorizontal(HAUT + 0.15), []);
  const { x, y } = m.p;
  const trace = { ...fig, points: fig.points.filter((p) => p.id !== 'P') };
  return (
    <>
      <mesh position={[x, 0.09, -y]} castShadow receiveShadow material={mat('fonte', () => new THREE.MeshStandardMaterial({ color: '#3b434c', metalness: 0.7, roughness: 0.42 }))}>
        <cylinderGeometry args={[0.62, 0.72, 0.18, 48]} />
      </mesh>
      <mesh position={[x, HAUT / 2, -y]} castShadow material={mat('laiton', () => new THREE.MeshStandardMaterial({ color: '#c9973d', metalness: 0.85, roughness: 0.28 }))}>
        <cylinderGeometry args={[0.02, 0.24, HAUT, 40]} />
      </mesh>
      <group position={[x, HAUT, -y]}>
        <group ref={g}>
          <group position={[-x, 0.02, y]}>
            <mesh geometry={geo} material={contreplaque()} castShadow receiveShadow onClick={() => actions.voir('plaque-triangle')} />
            <Terrain fig={trace} y={0.142} onDeplacer={actions.deplacer} />
          </group>
          <Glisser plan={plan} onGlisse={(q) => actions.deplacer('P', q.x, -q.z)} onTouche={() => actions.voir('plaque-triangle')}>
            <mesh position={[0, 0.2, 0]} visible={false}>
              <cylinderGeometry args={[0.55, 0.55, 0.6, 10]} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.3, 0.035, 10, 44]} />
              <meshStandardMaterial color="#f0a51e" emissive="#f0a51e" emissiveIntensity={0.7} />
            </mesh>
            <mesh position={[0, 0.2, 0]} castShadow>
              <sphereGeometry args={[0.12, 24, 16]} />
              <meshPhysicalMaterial color={r.penche ? '#f07b22' : '#1f9d4d'} roughness={0.35} clearcoat={0.6} />
            </mesh>
            <Etiquette position={[0, 0.72, 0]} variante="fg-aire">
              {r.penche ? 'P' : 'G'}
            </Etiquette>
          </Glisser>
        </group>
      </group>
    </>
  );
}
function Decor({ m, r, actions, sel }) {
  const { pts } = m;
  const g = centre(pts);
  const jardin = useMemo(
    () => (q) => {
      let [u, v] = [q(), q()];
      if (u + v > 1) [u, v] = [1 - u, 1 - v];
      return [pts.A.x + u * (pts.B.x - pts.A.x) + v * (pts.C.x - pts.A.x), -(pts.A.y + u * (pts.B.y - pts.A.y) + v * (pts.C.y - pts.A.y))];
    },
    [pts],
  );
  if (m.poste === 'puits')
    return (
      <>
        <Maisons pts={pts} />
        <group position={[m.p.x + 0.75, 0, -m.p.y - 0.75]} scale={0.7}>
          <Puits />
        </group>
        <Habitant qui="femme" allure={1} pose="porter" position={[m.p.x + 1.75, 0, -m.p.y - 0.5]} rotation={[0, -2.6, 0]} taille={0.9} />
      </>
    );
  if (m.poste === 'sentiers') return <>{SOMMETS.map((s) => <Palissade key={s} a={pts[autres(s)[0]]} b={pts[autres(s)[1]]} />)}<Maisons pts={pts} scale={0.55} /></>;
  if (m.poste === 'bassin')
    return (
      <>
        {SOMMETS.map((s) => (
          <Palissade key={s} a={plus(pts[autres(s)[0]], fois(0.12, unite(g, pts[s])))} b={pts[autres(s)[1]]} />
        ))}
        <Herbes zone={jardin} nombre={900} hauteur={[0.08, 0.2]} teintes="verte" />
        <Bassin p={m.p} r={Math.min(...r.d)} juste={r.juste} actif={sel === 'bassin-jardin'} onSelect={() => actions.voir('bassin-jardin')} />
        <Habitant qui="homme" allure={3} pose="montrer" position={[milieu(pts.A, pts.C).x + 1.4, 0, -milieu(pts.A, pts.C).y - 0.9]} rotation={[0, -2.5, 0]} />
      </>
    );
  return <Maison n={2} position={[-4.6, 0, -7.4]} rotation={[0, 0.3, 0]} />;
}

const auSol = (aspect) => {
  const d = Math.max(15, 16.6 / Math.min(aspect, 1.3));
  const x = aspect < 1 ? 0 : 0.6;
  return { position: [x, d * 0.72, d * 0.7 + 0.4], cible: [x, 0, 0.3] };
};
const enSalle = (aspect) => {
  const d = Math.max(13.8, 14.2 / Math.min(aspect, 1.3));
  return { position: [1.1, d * 0.6 + 1, d * 0.8], cible: [1.1, 1, 0.3] };
};
const TABLE = [30, 16];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  if (m.poste === 'plaque')
    return (
      <SceneSVT key="salle" api={api} cadrage={enSalle} label={`Salle de classe, ${r.nom}`} controles={{ min: 3, max: 22, polaire: 1.5 }}>
        <Laboratoire table={TABLE} etendueOmbres={7} fond={false} moderne plateau="verre" soleil={[-0.5, 0.75, 0.4]} />
        <Plaque m={m} r={r} actions={actions} fig={fig} />
      </SceneSVT>
    );
  return (
    <SceneSVT key="terrain" api={api} cadrage={auSol} label={`Terrain, ${r.nom}`} controles={{ min: 3, max: 26, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.75, 0.45]} etendueOmbres={9} brume={[32, 110]} />
      <Decor m={m} r={r} actions={actions} sel={sel} />
      <Terrain fig={fig} onDeplacer={actions.deplacer} onTouche={() => actions.voir('piquet-terrain')} />
      <Herbes zone={lointain} nombre={300} />
      <Baobab position={[-9.5, 0, -10.5]} scale={0.85} />
      <Neem position={[10, 0, -10]} graine={4} />
    </SceneSVT>
  );
}
