'use client';
// Objets réels qui ont la forme de la figure tracée sur la planche : leurs dimensions sont
// calculées à partir des sommets (échelle dans objets-noms.js). Unité de la scène : le mètre.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import * as F from '@/lab-engine/models/figures/modele';
import { Etiquette, Exterieur, TEMPS, avecVent, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { Abreuvoir, Mangeoire, Mouton } from '../svt3d/ferme';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { bois, enduit, metalBrosse, repeter, sol, tole } from '../svt3d/textures';
import { OBJETS } from './objets-noms';
import Taxi from './Taxi';

const m2 = (v) => `${F.nf(v, 2)} m`;
const cache = new Map();
const unique = (cle, faire) => {
  if (!cache.has(cle)) cache.set(cle, faire());
  return cache.get(cle);
};
const matBois = (t = 'clair') => unique(`bois-${t}`, () => new THREE.MeshStandardMaterial({ ...repeter(bois(t), 0.35, 1.6), roughness: 0.75 }));
const matCorde = (c) => unique(`corde-${c}`, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }));
const matAcier = () => unique('acier', () => new THREE.MeshStandardMaterial({ ...metalBrosse(), color: '#aab2ba', metalness: 0.85, roughness: 0.35 }));

/** Poutre de section l × h entre deux points 3D (longueur le long de y local). */
export function Poutre({ a, b, l = 0.1, h = 0.1, mat, rond = false, ...props }) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const d = B.clone().sub(A);
  const L = Math.max(0.001, d.length());
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return (
    <mesh position={A.add(B).multiplyScalar(0.5)} quaternion={q} scale={[l, L, h]} material={mat} castShadow receiveShadow {...props}>
      {rond ? <cylinderGeometry args={[0.5, 0.5, 1, 12]} /> : <boxGeometry />}
    </mesh>
  );
}

/** Applique à chaque image `f(t)` ; t en secondes de la scène, 0 si l'animation est arrêtée. */
export function useAnime(f) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const g = useRef(f);
  g.current = f;
  useEffect(() => invalidate());
  useFrame((_, dt) => g.current(anime ? TEMPS.value : 0, anime ? Math.min(dt, 0.05) * rythme() : 1));
}

// ——— Charpente : triangle ————————————————————————————————————————————————————————————————————————

function Charpente({ m, r, s }) {
  // Le plus long côté est la base (l'entrait) ; le sommet opposé est le faîte.
  const c = r.triangle.cotes;
  const k = c.indexOf(Math.max(...c));
  const [i, j] = [(k + 1) % 3, (k + 2) % 3];
  const P = m.points;
  const base = c[k] * s;
  const pied = F.distance(P[i], r.triangle.pieds[k]) * s;
  const haut = F.distance(P[k], r.triangle.pieds[k]) * s;
  const mur = 2.1;
  const prof = 3.4;
  const A = [-base / 2, mur + 0.08, 0];
  const B = [base / 2, mur + 0.08, 0];
  const C = [-base / 2 + pied, mur + 0.08 + haut, 0];
  const murMat = useMemo(() => new THREE.MeshStandardMaterial(repeter(enduit('#e8d4ad'), base / 2.4, 1)), [base]);
  const toleMat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(tole(), 2.4, 1), metalness: 0.5, side: THREE.DoubleSide }), []);
  const ferme = (z) => (
    <group key={z} position={[0, 0, z]}>
      <Poutre a={A} b={B} l={0.13} h={0.09} mat={matBois('fonce')} />
      <Poutre a={A} b={C} l={0.12} h={0.09} mat={matBois()} />
      <Poutre a={B} b={C} l={0.12} h={0.09} mat={matBois()} />
      <Poutre a={[C[0], A[1], 0]} b={C} l={0.08} h={0.07} mat={matBois('fonce')} />
    </group>
  );
  const pan = (p, cle) => {
    const v = [C[0] - p[0], C[1] - p[1]];
    const L = Math.hypot(...v);
    const u = [v[0] / L, v[1] / L];
    const n = [-u[1], u[0]].map((x) => x * Math.sign(u[0] || 1) * (u[0] < 0 ? 1 : 1));
    const sens = n[1] < 0 ? -1 : 1;
    // La tôle déborde de 35 cm en bas de pente.
    const mi = [p[0] - u[0] * 0.35 + (u[0] * (L + 0.35)) / 2 + n[0] * 0.13 * sens, p[1] - u[1] * 0.35 + (u[1] * (L + 0.35)) / 2 + n[1] * 0.13 * sens, -prof / 2 - 0.15];
    return (
      <group key={cle}>
        {[0.12, 0.5, 0.92].map((t) => (
          <Poutre key={t} a={[p[0] + v[0] * t + n[0] * 0.09 * sens, p[1] + v[1] * t + n[1] * 0.09 * sens, 0.25]} b={[p[0] + v[0] * t + n[0] * 0.09 * sens, p[1] + v[1] * t + n[1] * 0.09 * sens, -prof - 0.1]} l={0.06} h={0.06} mat={matBois('gris')} />
        ))}
        <mesh position={mi} rotation={[0, 0, Math.atan2(v[1], v[0])]} material={toleMat} castShadow receiveShadow>
          <boxGeometry args={[L + 0.35, 0.02, prof - 0.75]} />
        </mesh>
      </group>
    );
  };
  const nom = (a, b) => F.NOMS[Math.min(a, b)] + F.NOMS[Math.max(a, b)];
  return (
    <>
      <Exterieur etendueOmbres={7} soleil={[-0.5, 0.6, 0.65]} />
      <Neem position={[5.4, 0, -5.5]} scale={0.8} />
      <mesh position={[0, mur / 2, -prof / 2]} material={murMat} castShadow receiveShadow>
        <boxGeometry args={[base + 0.12, mur, prof]} />
      </mesh>
      <mesh position={[0, 0.3, 0.004]}>
        <boxGeometry args={[base + 0.125, 0.6, 0.01]} />
        <meshStandardMaterial {...repeter(enduit('#a8653c'), base / 2.4, 0.3)} />
      </mesh>
      <mesh position={[0, 0.95, 0.015]} castShadow>
        <boxGeometry args={[Math.min(0.85, base * 0.35), 1.9, 0.05]} />
        <meshStandardMaterial color="#2a5a8f" roughness={0.5} metalness={0.3} />
      </mesh>
      {ferme(-0.05)}
      {ferme(-prof / 2)}
      {ferme(-prof + 0.05)}
      {pan(A, 'g')}
      {pan(B, 'd')}
      <Habitant qui="homme" allure={1} pose="montrer" position={[base / 2 + 0.75, 0, 0.9]} rotation={[0, Math.PI * 0.75, 0]} />
      <Etiquette position={[0, mur - 0.2, 0.12]} variante="fg-mesure">
        {nom(i, j)} : {m2(base)}
      </Etiquette>
      <Etiquette position={[(A[0] + C[0]) / 2 - 0.35, (A[1] + C[1]) / 2 + 0.2, 0.1]} variante="fg-mesure">
        {nom(i, k)} : {m2(c[j] * s)}
      </Etiquette>
      <Etiquette position={[(B[0] + C[0]) / 2 + 0.35, (B[1] + C[1]) / 2 + 0.2, 0.1]} variante="fg-mesure">
        {nom(j, k)} : {m2(c[i] * s)}
      </Etiquette>
      <Etiquette position={[C[0], A[1] + haut * 0.42, 0.1]} variante="fg-diagonale">
        hauteur : {m2(haut)}
      </Etiquette>
    </>
  );
}

// ——— Balançoire : parallélogramme ——————————————————————————————————————————————————————————————————

function Balancoire({ m, r, s }) {
  const [a, b, , d] = m.points;
  const L = r.cotes[0].valeur * s;
  const corde = r.cotes[1].valeur * s;
  // Angle de la corde avec la verticale, mesuré sur la planche par rapport au côté [AB].
  const ab = { x: (b.x - a.x) / F.distance(a, b), y: (b.y - a.y) / F.distance(a, b) };
  const v = { x: d.x - a.x, y: d.y - a.y };
  const penche = Math.atan2(v.x * ab.x + v.y * ab.y, Math.abs(ab.x * v.y - ab.y * v.x));
  const theta = Math.max(-1.05, Math.min(1.05, penche));
  const haut = corde + 0.62;
  const cordes = useRef([]);
  const banc = useRef();
  const depart = useRef(0);
  const { anime } = useAmbiance();
  useEffect(() => {
    depart.current = anime ? TEMPS.value : 0;
  }, [theta, corde, anime]);
  const T = 2 * Math.PI * Math.sqrt(corde / 9.81);
  useAnime((t) => {
    // Oscillation d'un pendule de la longueur des cordes, lâché à l'angle de la figure.
    const q = theta * Math.cos(((t - depart.current) * 2 * Math.PI) / T);
    cordes.current.forEach((c) => c && (c.rotation.z = -q));
    if (banc.current) banc.current.position.set(-Math.sin(q) * corde, haut - Math.cos(q) * corde, 0);
  });
  const bleu = '#2f6fd0';
  const pied = (x) =>
    [-1, 1].map((z) => <Poutre key={`${x}${z}`} a={[x + Math.sign(x) * 0.1, 0, z * 0.85]} b={[x, haut + 0.06, 0]} l={0.09} h={0.09} rond mat={unique('tube-rouge', () => new THREE.MeshStandardMaterial({ color: '#c0392b', roughness: 0.4, metalness: 0.35 }))} />);
  const X = L / 2 + 0.55;
  return (
    <>
      <Exterieur etendueOmbres={6} soleil={[-0.45, 0.7, 0.55]} />
      <BatimentClasse largeur={9} position={[1, 0, -7.5]} />
      <Neem position={[-4.6, 0, -3.6]} scale={0.85} />
      {pied(-X)}
      {pied(X)}
      <Poutre a={[-X - 0.12, haut + 0.05, 0]} b={[X + 0.12, haut + 0.05, 0]} l={0.1} h={0.1} rond mat={unique('tube-jaune', () => new THREE.MeshStandardMaterial({ color: '#e0a81c', roughness: 0.4, metalness: 0.35 }))} />
      {[-1, 1].map((k) =>
        [-0.17, 0.17].map((z, i) => (
          <group key={`${k}${z}`} position={[(k * L) / 2, haut, z]} ref={(e) => (cordes.current[(k > 0 ? 2 : 0) + i] = e)}>
            <mesh position={[0, -corde / 2, 0]} material={matCorde('#2f9a57')} castShadow>
              <cylinderGeometry args={[0.013, 0.013, corde, 10]} />
            </mesh>
          </group>
        )),
      )}
      <group ref={banc}>
        <mesh position={[0, -0.02, 0]} material={matBois()} castShadow receiveShadow>
          <boxGeometry args={[L + 0.16, 0.045, 0.42]} />
        </mesh>
        <mesh position={[0, -0.02, 0.215]}>
          <boxGeometry args={[L, 0.03, 0.006]} />
          <meshStandardMaterial color={bleu} roughness={0.5} />
        </mesh>
        {L > 0.8 && <Habitant qui="enfant" allure={2} pose="assis" position={[-L * 0.22, -0.36, 0.02]} rotation={[0, -Math.PI / 2, 0]} />}
        {L > 1.4 && <Habitant qui="enfant" allure={1} teint={3} pose="assis" position={[L * 0.24, -0.36, 0.02]} rotation={[0, -Math.PI / 2, 0]} phase={2} />}
        <Etiquette position={[0, -0.2, 0.25]} variante="fg-mesure">
          banc : {m2(L)}
        </Etiquette>
      </group>
      <Etiquette position={[0, haut + 0.28, 0]} variante="fg-mesure">
        poutre : {m2(L)}
      </Etiquette>
      <Etiquette position={[-L / 2 - 0.35, haut - corde * 0.45, 0.2]} variante="fg-diagonale">
        corde : {m2(corde)}
      </Etiquette>
      <Etiquette position={[L / 2 + 0.35, haut - corde * 0.45, 0.2]} variante="fg-diagonale">
        corde : {m2(corde)}
      </Etiquette>
    </>
  );
}

// ——— Digue : trapèze ————————————————————————————————————————————————————————————————————————————————

const zonePousses = (x0, x1, z0, z1) => (r) => {
  // Riz repiqué en lignes.
  const l = Math.round((x0 + r() * (x1 - x0)) / 0.22) * 0.22;
  const p = Math.round((z0 + r() * (z1 - z0)) / 0.2) * 0.2;
  return [l + (r() - 0.5) * 0.07, p + (r() - 0.5) * 0.07];
};
function Digue({ m, r, s }) {
  let P = m.points;
  // La plus grande base est au sol.
  if (r.cotes[0].valeur < r.cotes[2].valeur) P = [P[2], P[3], P[0], P[1]];
  const [a, b, c, d] = P;
  const L = F.distance(a, b);
  const u = { x: (b.x - a.x) / L, y: (b.y - a.y) / L };
  const loc = (p) => {
    const v = { x: p.x - a.x, y: p.y - a.y };
    return [(v.x * u.x + v.y * u.y - L / 2) * s, Math.abs(-v.x * u.y + v.y * u.x) * s];
  };
  const pts = [a, b, c, d].map(loc);
  const cle = pts.flat().map((x) => x.toFixed(3)).join();
  const h = pts[2][1];
  const prof = 9;
  const geo = useMemo(() => {
    const q = cle.split(',').map(Number);
    const g = new THREE.ExtrudeGeometry(new THREE.Shape([0, 1, 2, 3].map((i) => new THREE.Vector2(q[2 * i], q[2 * i + 1]))), { depth: prof, bevelEnabled: false });
    g.translate(0, 0, -prof);
    return g;
  }, [cle]);
  const terre = useMemo(() => Object.assign(new THREE.MeshStandardMaterial(repeter(sol('laterite'), 0.5)), { normalScale: new THREE.Vector2(1.1, 1.1) }), []);
  const eau = Math.min(h * 0.72, Math.max(0.05, h - 0.12));
  const eauMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#3d7c86', transparent: true, opacity: 0.86, roughness: 0.06, metalness: 0.1, clearcoat: 1 }), []);
  // Pied de l'eau sur le talus gauche.
  const g0 = pts[0];
  const g3 = pts[3];
  const xe = g0[0] + ((g3[0] - g0[0]) * eau) / h;
  const bord = -9;
  const eauGeo = useMemo(() => {
    const f = new THREE.Shape([new THREE.Vector2(bord, 0), new THREE.Vector2(g0[0], 0), new THREE.Vector2(xe, eau), new THREE.Vector2(bord, eau)]);
    const g = new THREE.ExtrudeGeometry(f, { depth: prof - 0.02, bevelEnabled: false });
    g.translate(0, 0, -prof);
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, eau]);
  const droite = pts[1][0];
  const riz = useMemo(() => zonePousses(droite + 0.35, droite + 5.5, -prof, -0.15), [droite]);
  const [, , C, D] = pts;
  const talus = useMemo(
    () => (r0) => {
      const t = r0();
      return [C[0] + (droite - C[0]) * t, -r0() * prof];
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cle],
  );
  const solTalus = useMemo(() => (x) => Math.max(0, h * (1 - Math.min(1, Math.max(0, (x - C[0]) / Math.max(0.01, droite - C[0]))))), [h, droite, C]);
  return (
    <>
      <Exterieur etendueOmbres={7} soleil={[0.35, 0.6, 0.7]} sol="savane" />
      <Baobab position={[7.5, 0, -14]} scale={0.8} />
      <mesh geometry={geo} material={terre} castShadow receiveShadow />
      <mesh geometry={eauGeo} material={eauMat} renderOrder={3} />
      <mesh position={[droite + 3, 0.02, -prof / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, prof]} />
        <meshStandardMaterial {...repeter(sol('boue'), 3, 4)} />
      </mesh>
      <Herbes zone={riz} nombre={5200} hauteur={[0.25, 0.42]} teintes="verte" force={0.05} largeur={0.014} />
      <Herbes key={cle} zone={talus} nombre={700} hauteur={[0.06, 0.16]} teintes={['#7d8f3b', '#9aa04a', '#6c7f33']} force={0.02} sol={solTalus} graine={4} />
      <Poutre a={[...pts[0], 0.02]} b={[...pts[1], 0.02]} l={0.035} h={0.02} mat={matCorde('#1553c1')} />
      <Poutre a={[...D, 0.02]} b={[...C, 0.02]} l={0.035} h={0.02} mat={matCorde('#1553c1')} />
      <Poutre a={[(C[0] + D[0]) / 2, 0, 0.02]} b={[(C[0] + D[0]) / 2, h, 0.02]} l={0.025} h={0.02} mat={matCorde('#c2255c')} />
      {C[0] - D[0] > 0.6 && <Habitant qui="femme" allure={2} pose="debout" position={[(C[0] + D[0]) / 2, h, -1.6]} rotation={[0, -0.9, 0]} />}
      <Etiquette position={[0, -0.02, 0.3]} variante="fg-mesure">
        base : {m2((pts[1][0] - pts[0][0]))}
      </Etiquette>
      <Etiquette position={[(C[0] + D[0]) / 2, h + 0.16, 0.05]} variante="fg-mesure">
        crête : {m2(C[0] - D[0])}
      </Etiquette>
      <Etiquette position={[(C[0] + D[0]) / 2 + 0.1, h * 0.45, 0.1]} variante="fg-diagonale">
        hauteur : {m2(h)}
      </Etiquette>
    </>
  );
}

// ——— Enclos : rectangle —————————————————————————————————————————————————————————————————————————————

function Enclos({ m, r, s }) {
  const [l, p] = [r.cotes[0].valeur * s, r.cotes[1].valeur * s];
  const coins = [[-l / 2, p / 2], [l / 2, p / 2], [l / 2, -p / 2], [-l / 2, -p / 2]];
  const cotes = coins.map((a, i) => [a, coins[(i + 1) % 4]]);
  const poteau = matBois('gris');
  const places = useMemo(() => {
    const a = alea(5);
    const n = Math.min(l, p) < 1.3 ? 0 : Math.min(7, Math.max(1, Math.floor((l * p) / 2.6)));
    // Une place par case d'une petite grille : les moutons ne se touchent pas.
    const nx = Math.max(1, Math.round(Math.sqrt((n * l) / p)));
    const ny = Math.max(1, Math.ceil(n / nx));
    return Array.from({ length: n }, (_, k) => [((k % nx) + 0.5) / nx - 0.5 + (a() - 0.5) * 0.08, (Math.floor(k / nx) + 0.5) / ny - 0.5 + (a() - 0.5) * 0.08, a() * 0.9 - 0.45 + (k % 2 ? Math.PI : 0)]);
  }, [l, p]);
  return (
    <>
      <Exterieur etendueOmbres={8} soleil={[-0.5, 0.65, 0.5]} />
      <Baobab position={[-6.5, 0, -8]} scale={0.75} />
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[l, p]} />
        <meshStandardMaterial {...repeter(sol('savane'), l / 2.2, p / 2.2)} color="#e6cfa4" />
      </mesh>
      {cotes.map(([a, b], i) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const n = Math.max(1, Math.round(L / 0.8));
        return (
          <group key={i}>
            {Array.from({ length: n }, (_, k) => {
              const [x, z] = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n];
              return <Poutre key={k} a={[x, 0, z]} b={[x, k ? 0.88 : 1, z]} l={k ? 0.07 : 0.11} h={k ? 0.07 : 0.11} rond mat={poteau} />;
            })}
            {[0.26, 0.52, 0.78].map((y) => (
              <Poutre key={y} a={[a[0], y, a[1]]} b={[b[0], y, b[1]]} l={0.045} h={0.045} rond mat={poteau} />
            ))}
          </group>
        );
      })}
      {places.map(([x, z, t], k) => (
        <Mouton key={k} position={[x * (l - 0.5), 0, z * (p - 0.5)]} rotation={[0, t, 0]} cornes={k === 0} robe={k % 3 === 1 ? 'peulpeul' : 'touabire'} embonpoint={0.45} phase={k * 0.8} detail="loin" anim={k % 2 ? 'broute' : 'rumine'} />
      ))}
      <Mangeoire position={[-l / 2 - 0.75, 0, 0.5]} rotation={[0, Math.PI / 2, 0]} />
      <Abreuvoir position={[-l / 2 - 0.75, 0, -0.7]} />
      <Habitant qui="homme" allure={3} pose="montrer" position={[l / 2 + 0.8, 0, p / 2 - 0.4]} rotation={[0, Math.PI, 0]} />
      {/* Cordes de contrôle du maçon, tendues en diagonale. */}
      <Poutre a={[coins[0][0], 1.02, coins[0][1]]} b={[coins[2][0], 1.02, coins[2][1]]} l={0.028} h={0.028} rond mat={matCorde('#c2255c')} />
      <Poutre a={[coins[1][0], 1.04, coins[1][1]]} b={[coins[3][0], 1.04, coins[3][1]]} l={0.028} h={0.028} rond mat={matCorde('#17823b')} />
      <Etiquette position={[0, 0.25, p / 2 + 0.35]} variante="fg-mesure">
        {m2(l)}
      </Etiquette>
      <Etiquette position={[l / 2 + 0.35, 0.25, 0]} variante="fg-mesure">
        {m2(p)}
      </Etiquette>
      <Etiquette position={[-l / 4, 1.2, p / 4]} variante="fg-diagonale">
        corde : {m2(r.diagonales[0].valeur * s)}
      </Etiquette>
      <Etiquette position={[l / 4, 1.2, p / 4]} variante="fg-diagonale">
        corde : {m2(r.diagonales[1].valeur * s)}
      </Etiquette>
      <Etiquette position={[0, 1.25, -p / 2]} variante="fg-aire">
        aire : {F.nf(l * p, 2)} m² · clôture : {F.nf(2 * (l + p), 2)} m
      </Etiquette>
    </>
  );
}

// ——— Cric : losange ——————————————————————————————————————————————————————————————————————————————————

const SOCLE = 0.035;
function Cric({ m, r, s }) {
  const [ac, bd] = r.quadri.diagonales;
  const doux = useRef({ l: ac * s, h: bd * s });
  const barres = useRef([]);
  const axes = useRef([]);
  const vis = useRef();
  const selle = useRef();
  const voiture = useRef();
  const tours = useRef(0);
  useAnime((_, dt) => {
    const e = doux.current;
    const k = dt >= 1 ? 1 : 1 - Math.exp(-dt * 3);
    const dl = (ac * s - e.l) * k;
    e.l += dl;
    e.h += (bd * s - e.h) * k;
    tours.current += dl * 260;
    const [L, H] = [e.l / 2, e.h / 2];
    const y0 = SOCLE + 0.02;
    const S = [[-L, H], [0, 0], [L, H], [0, 2 * H]].map(([x, y]) => [x, y + y0]);
    S.forEach(([x, y], i) => axes.current[i]?.position.set(x, y, 0));
    S.forEach((a, i) => {
      const b = S[(i + 1) % 4];
      const g = barres.current[i];
      if (!g) return;
      g.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
      g.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]);
      g.scale.x = Math.hypot(b[0] - a[0], b[1] - a[1]);
    });
    if (vis.current) {
      vis.current.position.y = H + y0;
      vis.current.rotation.x = tours.current;
    }
    const haut = 2 * H + y0 + 0.03;
    if (selle.current) selle.current.position.y = haut - 0.012;
    // La voiture pivote autour des roues de l'autre côté dès que le cric touche le bas de caisse.
    if (voiture.current) voiture.current.rotation.x = -Math.max(0, Math.asin(Math.min(0.5, (haut - GARDE) / 1.5)));
  });
  const rouge = unique('cric-rouge', () => new THREE.MeshPhysicalMaterial({ color: '#c62f22', roughness: 0.4, metalness: 0.4, clearcoat: 0.4 }));
  const touche = bd * s + SOCLE + 0.05 >= GARDE;
  return (
    <>
      <Exterieur etendueOmbres={5} soleil={[-0.35, 0.6, 0.75]} />
      <Neem position={[-5, 0, -7]} scale={0.8} />
      <mesh position={[0, 0.004, -0.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 5]} />
        <meshStandardMaterial {...repeter(sol('savane'), 7, 2.5)} color="#c9bfae" />
      </mesh>
      {/* Pivot : le bas des roues du côté opposé. */}
      <group ref={voiture} position={[0, 0, -1.5]}>
        <Taxi position={[-0.35, 0, 0.75]} />
      </group>
      <mesh position={[0, SOCLE / 2, 0]} castShadow receiveShadow material={matAcier()}>
        <boxGeometry args={[0.2, SOCLE, 0.13]} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <group key={i} ref={(e) => (barres.current[i] = e)}>
          {[-0.03, 0.03].map((z) => (
            <mesh key={z} position={[0, 0, z + (i % 2 ? 0.008 : 0) * Math.sign(z)]} material={rouge} castShadow>
              <boxGeometry args={[1, 0.034, 0.007]} />
            </mesh>
          ))}
        </group>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <group key={i} ref={(e) => (axes.current[i] = e)}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={matAcier()} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.1, 16]} />
          </mesh>
          <Etiquette position={[i === 0 ? -0.09 : i === 2 ? 0.1 : 0.1, i === 0 || i === 2 ? 0.06 : 0, 0.06]} variante="fg-point">
            {F.NOMS[i]}
          </Etiquette>
        </group>
      ))}
      <group ref={vis}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={matAcier()} castShadow>
          <cylinderGeometry args={[0.009, 0.009, 0.95, 12]} />
        </mesh>
        <Poutre a={[0.47, 0, 0]} b={[0.47, 0.09, 0]} l={0.014} h={0.014} rond mat={matAcier()} />
        <Poutre a={[0.465, 0.09, 0]} b={[0.57, 0.09, 0]} l={0.024} h={0.024} rond mat={matBois('fonce')} />
      </group>
      <mesh ref={selle} material={matAcier()} castShadow>
        <boxGeometry args={[0.1, 0.024, 0.1]} />
      </mesh>
      <Etiquette position={[-0.42, 0.16, 0.25]} variante="fg-mesure">
        chaque barre : {F.nf(r.cotes[0].valeur * s * 100)} cm
      </Etiquette>
      <Etiquette position={[0.4, 0.62, 0.2]} variante="fg-diagonale">
        hauteur BD : {F.nf(bd * s * 100)} cm{touche ? ' · la voiture monte' : ' · le cric ne touche pas encore'}
      </Etiquette>
    </>
  );
}
/** Hauteur du bas de caisse au repos (m). */
const GARDE = 0.3;

// ——— Carrelage : carré ————————————————————————————————————————————————————————————————————————————————

const carreau = () =>
  unique('carreau', () => {
    const n = 512;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d');
    x.fillStyle = '#efe6d2';
    x.fillRect(0, 0, n, n);
    x.translate(n / 2, n / 2);
    // Motif de carreau de ciment : invariant par quart de tour et par les quatre axes du carré.
    for (let q = 0; q < 4; q++) {
      x.rotate(Math.PI / 2);
      x.fillStyle = '#1f5f8b';
      x.beginPath();
      x.moveTo(-256, -256);
      x.arc(-256, -256, 150, 0, Math.PI / 2);
      x.fill();
      x.fillStyle = '#efe6d2';
      x.beginPath();
      x.moveTo(-256, -256);
      x.arc(-256, -256, 112, 0, Math.PI / 2);
      x.fill();
      x.fillStyle = '#c4552d';
      x.beginPath();
      x.moveTo(-256, -256);
      x.arc(-256, -256, 72, 0, Math.PI / 2);
      x.fill();
      x.fillStyle = '#c4552d';
      x.beginPath();
      x.moveTo(0, 0);
      x.quadraticCurveTo(62, -70, 0, -172);
      x.quadraticCurveTo(-62, -70, 0, 0);
      x.fill();
      x.fillStyle = '#1f5f8b';
      x.beginPath();
      x.moveTo(0, 0);
      x.quadraticCurveTo(92, -40, 118, -118);
      x.quadraticCurveTo(40, -92, 0, 0);
      x.fill();
    }
    x.fillStyle = '#e2a72e';
    x.beginPath();
    x.arc(0, 0, 26, 0, Math.PI * 2);
    x.fill();
    // Usure légère et joint de ciment.
    const a = alea(3);
    for (let k = 0; k < 2600; k++) {
      x.fillStyle = `rgba(${a() > 0.5 ? '255,250,235' : '70,50,30'},${a() * 0.09})`;
      x.fillRect(a() * n - n / 2, a() * n - n / 2, 1 + a() * 3, 1 + a() * 3);
    }
    x.strokeStyle = '#8f877a';
    x.lineWidth = 9;
    x.strokeRect(-256, -256, n, n);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 16;
    return t;
  });
function Carrelage({ m, r, s }) {
  const c = r.cotes[0].valeur * s;
  const [a, b] = m.points;
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  const [L, P] = [5, 3.6];
  const tex = useMemo(() => {
    const t = carreau().clone();
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => {
    // Un carreau de côté c, tourné comme sur la planche, centré sur la terrasse.
    tex.matrixAutoUpdate = false;
    tex.matrix.identity().translate(-0.5, -0.5).scale(L, P).rotate(angle).scale(1 / c, 1 / c).translate(0.5, 0.5);
  }, [tex, c, angle]);
  const nb = (L * P) / (c * c);
  const coin = (k) => {
    const t = angle + Math.PI / 4 + (k * Math.PI) / 2;
    return [(Math.cos(t) * c) / Math.SQRT2, 0.012, (-Math.sin(t) * c) / Math.SQRT2];
  };
  const mi = (k) => coin(k).map((v, i) => (v + coin(k + 1)[i]) / 2);
  const montrer = m.montrer.includes('diagonales');
  return (
    <>
      <Exterieur etendueOmbres={5} soleil={[-0.55, 0.62, 0.45]} />
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[L, P]} />
        <meshPhysicalMaterial map={tex} roughness={0.38} clearcoat={0.35} clearcoatRoughness={0.3} />
      </mesh>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[L + 0.3, 0.155, P + 0.3]} />
        <meshStandardMaterial {...repeter(enduit('#d8c7a4'), 3, 2)} />
      </mesh>
      <mesh position={[0, 1.25, -P / 2 - 0.16]} castShadow receiveShadow>
        <boxGeometry args={[L + 0.3, 2.6, 0.2]} />
        <meshStandardMaterial {...repeter(enduit('#e3b98a'), 2.2, 1)} />
      </mesh>
      <mesh position={[-1.35, 1, -P / 2 - 0.04]} castShadow>
        <boxGeometry args={[0.9, 2, 0.06]} />
        <meshStandardMaterial {...repeter(bois('fonce'), 0.6, 1)} />
      </mesh>
      <mesh position={[1.1, 1.35, -P / 2 - 0.04]}>
        <boxGeometry args={[1.2, 0.9, 0.05]} />
        <meshStandardMaterial color="#2f5c96" roughness={0.45} metalness={0.3} />
      </mesh>
      {[2.1, -2.2].map((x) => (
        <group key={x} position={[x, 0, -P / 2 + 0.35]}>
          <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.2, 0.14, 0.34, 28]} />
            <meshStandardMaterial {...repeter(sol('argile'), 2, 1)} />
          </mesh>
          <Neem position={[0, 0.3, 0]} scale={0.14} graine={x > 0 ? 3 : 6} />
        </group>
      ))}
      <Habitant qui="homme" allure={2} pose="accroupi" position={[-1.3, 0, -0.35]} rotation={[0, -0.3, 0]} />
      {/* Carreau repéré : ses côtés, ses diagonales et ses quatre axes. */}
      {[0, 1, 2, 3].map((k) => (
        <Poutre key={k} a={coin(k)} b={coin(k + 1)} l={0.016} h={0.01} mat={matCorde('#f5b000')} />
      ))}
      {montrer && [0, 1].map((k) => <Poutre key={k} a={coin(k)} b={coin(k + 2)} l={0.012} h={0.01} mat={matCorde(k ? '#17823b' : '#c2255c')} />)}
      {montrer && [0, 1].map((k) => <Poutre key={`m${k}`} a={mi(k)} b={mi(k + 2)} l={0.007} h={0.01} mat={matCorde('#0a2257')} />)}
      <Etiquette position={[0, 0.02, c * 0.75 + 0.22]} variante="fg-mesure">
        carreau de {F.nf(c * 100)} cm de côté
      </Etiquette>
      <Etiquette position={[0.55, 0.62, -P / 2 + 0.1]} variante="fg-aire">
        terrasse de {F.nf(L * P)} m² : environ {Math.ceil(nb)} carreaux
      </Etiquette>
    </>
  );
}

// ——— Tissu wax : symétrie centrale ————————————————————————————————————————————————————————————————————

function dessinerTissu(c, m) {
  const x = c.getContext('2d');
  const [W, H] = [c.width, c.height];
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#143a6b';
  x.fillRect(0, 0, W, H);
  const image = m.points.map((p) => F.symetrique(p, m.centre));
  const tous = [...m.points, ...image];
  const xs = tous.map((p) => p.x);
  const ys = tous.map((p) => p.y);
  // Une cellule contient la figure et son image ; elle se répète par glissement.
  const [l, h] = [Math.max(...xs) - Math.min(...xs) + 1.6, Math.max(...ys) - Math.min(...ys) + 1.6];
  const nx = Math.max(2, Math.round(W / 420));
  const e = W / nx / l;
  const ny = Math.ceil(H / (h * e)) + 1;
  const trace = (pts, remplir, trait) => {
    x.beginPath();
    pts.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y)));
    x.closePath();
    x.fillStyle = remplir;
    x.fill();
    x.strokeStyle = trait;
    x.lineWidth = 0.32;
    x.lineJoin = 'round';
    x.stroke();
  };
  const dot = (p, r, coul) => {
    x.fillStyle = coul;
    x.beginPath();
    x.arc(p.x, p.y, r, 0, Math.PI * 2);
    x.fill();
  };
  // Le centre de symétrie de la cellule du milieu est au milieu du tissu : un demi-tour le laisse identique.
  for (let i = -nx; i <= nx; i++)
    for (let j = -ny; j <= ny; j++) {
      x.setTransform(e, 0, 0, -e, W / 2 + i * l * e, H / 2 + j * h * e);
      x.translate(-m.centre.x, -m.centre.y);
      trace(m.points, '#f0a81e', '#fff3d4');
      trace(image, '#d8432b', '#fff3d4');
      const g = (pts) => ({ x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length });
      for (const [pts, coul] of [[m.points, '#143a6b'], [image, '#143a6b']]) {
        const o = g(pts);
        dot(o, 0.42, coul);
        dot(o, 0.2, '#fff3d4');
      }
      dot(m.centre, 0.34, '#fff3d4');
      dot(m.centre, 0.18, '#143a6b');
      for (const [a, b] of [[0.5, 0.5], [-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5]]) dot({ x: m.centre.x + a * l, y: m.centre.y + b * h }, 0.3, '#7fc4a8');
    }
}
function Tissu({ m }) {
  const { invalidate } = useThree();
  const [L, H] = [2.3, 1.5];
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1840;
    c.height = 1200;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  useEffect(() => {
    dessinerTissu(tex.image, m);
    tex.needsUpdate = true;
    invalidate();
  }, [tex, m, invalidate]);
  const { geo, mat } = useMemo(() => {
    const g = new THREE.PlaneGeometry(L, H, 60, 40);
    const s = new Float32Array(g.attributes.position.count);
    const p = g.attributes.position;
    for (let i = 0; i < s.length; i++) {
      s[i] = 0.5 - p.getY(i) / H;
      // Plis naturels du tissu suspendu.
      p.setZ(i, Math.sin(p.getX(i) * 9) * 0.018 * (0.4 + s[i]) + Math.sin(p.getX(i) * 23 + 1) * 0.005);
    }
    g.setAttribute('aSouple', new THREE.BufferAttribute(s, 1));
    g.computeVertexNormals();
    return { geo: g, mat: avecVent(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, side: THREE.DoubleSide }), 0.05, 'tissu') };
  }, [tex]);
  const toile = useRef();
  const k = useRef(m.tour ? 1 : 0);
  useAnime((_, dt) => {
    const but = m.tour ? 1 : 0;
    k.current += Math.sign(but - k.current) * Math.min(Math.abs(but - k.current), dt * 0.5);
    const d = k.current * k.current * (3 - 2 * k.current);
    if (toile.current) {
      toile.current.rotation.z = Math.PI * d;
      toile.current.position.z = Math.sin(Math.PI * d) * 0.35 + 0.01;
    }
  });
  const y = 1.3;
  return (
    <>
      <Exterieur etendueOmbres={5} soleil={[-0.4, 0.6, 0.7]} />
      <BatimentClasse largeur={7} couleur="#e7c9a0" position={[1.5, 0, -6]} />
      <Neem position={[-3.8, 0, -3.4]} scale={0.7} />
      {[-1.45, 1.45].map((x) => (
        <Poutre key={x} a={[x, 0, 0]} b={[x, 2.3, 0]} l={0.08} h={0.08} rond mat={matBois('gris')} />
      ))}
      <Poutre a={[-1.45, 2.06, 0]} b={[1.45, 2.06, 0]} l={0.012} h={0.012} rond mat={matCorde('#d9cdb0')} />
      <group position={[0, y, 0]}>
        <group ref={toile}>
          <mesh geometry={geo} material={mat} castShadow receiveShadow />
        </group>
      </group>
      {[-1.05, -0.35, 0.35, 1.05].map((x) => (
        <mesh key={x} position={[x, 2.06, 0.02]} material={matBois()} castShadow>
          <boxGeometry args={[0.02, 0.09, 0.03]} />
        </mesh>
      ))}
      <Habitant qui="femme" allure={0} pose="montrer" position={[1.95, 0, 0.55]} rotation={[0, Math.PI * 0.9, 0]} />
      <Etiquette position={[0, 0.36, 0.2]} variante="fg-mesure">
        {m.tour ? 'tissu retourné : le motif n’a pas changé' : 'touche « Demi-tour » pour retourner le tissu'}
      </Etiquette>
    </>
  );
}

// ——— Choix de l'objet et cadrages —————————————————————————————————————————————————————————————————————

const OBJET = { triangle: Charpente, parallelogramme: Balancoire, trapeze: Digue, rectangle: Enclos, losange: Cric, carre: Carrelage, symetrie: Tissu };
/** [distance, hauteur de la caméra, côté, hauteur visée, taille de référence] pour un cadre carré. */
const VUES = {
  triangle: [9.8, 2.6, 1.6, 2.2, 3.7],
  parallelogramme: [5.8, 1.7, 1.1, 1.15, 2],
  trapeze: [9.4, 3.9, 2.2, 1.2, 4.8],
  rectangle: [8, 5, 1.5, 0.35, 5],
  losange: [3.7, 1.15, 0.9, 0.5, 0.6],
  carre: [4.6, 3, 0.9, 0.35, 0.42],
  symetrie: [4.4, 1.45, 0.5, 1.25, 1],
};
const vues = new Map();
/** Vue d'ensemble de l'objet : la caméra recule quand l'objet est plus grand que d'habitude. */
export function cadrageObjet(m, r) {
  const [d, h, x, y, ref] = VUES[m.famille] ?? VUES.parallelogramme;
  const fixe = ['carre', 'symetrie', 'losange'].includes(m.famille);
  const taille = Math.max(...r.cotes.map((c) => c.valeur)) * (OBJETS[m.famille]?.echelle ?? 0.25);
  const e = fixe ? 1 : Math.round(Math.max(0.8, Math.min(1.7, taille / ref)) * 10) / 10;
  const cle = `${m.famille}-${e}`;
  if (!vues.has(cle)) {
    vues.set(cle, (aspect) => {
      const k = e * (aspect > 1 ? 1 : Math.min(1.7, 1 / aspect));
      return { position: [x * k, y + (h - y) * k, d * k], cible: [0, y, 0] };
    });
  }
  return vues.get(cle);
}

export default function Objet3D({ m, r }) {
  const O = OBJET[m.famille] ?? Balancoire;
  const s = OBJETS[m.famille]?.echelle ?? 0.25;
  return <O m={m} r={r} s={s} />;
}
