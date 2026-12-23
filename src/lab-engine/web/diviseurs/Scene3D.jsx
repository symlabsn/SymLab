'use client';
// Cinq lieux : la natte d'oranges au marché, la grille de cubes en classe, l'arbre de facteurs au
// tableau noir, le banc que le maçon carrelle et la gare routière. Au marché et au banc, 1 cm réel
// vaut 0,05 unité ; à la gare, 1 unité vaut 1 m.
import { useCursor } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as D from '@/lab-engine/models/diviseurs/modele';
import { Etiquette, Exterieur, Laboratoire, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm2, perlin2 } from '../svt3d/bruit';
import { Panneau, Sac } from '../svt3d/ferme';
import { Baobab, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse, MurEnceinte } from '../svt3d/objets';
import { bois, enduit, fabriquer, repeter } from '../svt3d/textures';
import { CarRapide, Chaussee } from '../svt3d/vehicules';
import { Natte } from '../svt3d/village';
import { Poutre, useAnime } from '../figures/Objets3D';
import { Craie, H, L, Plaque, TableauNoir, cadrageTableau } from '../figures/tableau';
import { COULEURS_TABLES } from './couleurs';

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const C = new THREE.Color();
const UN = new THREE.Vector3(1, 1, 1);

// ——— Oranges au marché ————————————————————————————————————————————————————————————————————————

const PAS = 0.46;
const ecorceOrange = () =>
  fabriquer(
    'peau-orange',
    (u, v, o) => {
      const pores = perlin2(u * 60, v * 40, 60, 40);
      const t = fbm2(u * 4, v * 4, { periode: 4, octaves: 3 });
      o.c = [0.96 + t * 0.05, 0.52 + t * 0.12, 0.07];
      o.h = 0.6 - Math.max(0, pores) * 0.5;
      o.r = 0.42;
    },
    { taille: 256, relief: 1.6 },
  );

/** Place de chaque orange : en ligne sur la natte, ou en tas dans la bassine pour le reste. */
function placer(d, r, bassine) {
  const l = [];
  const [w, p] = [d.colonnes * PAS, r.lignes * PAS];
  for (let i = 0; i < d.n; i++) {
    const li = Math.floor(i / d.colonnes);
    if (li < r.lignes) l.push(new THREE.Vector3(((i % d.colonnes) + 0.5) * PAS - w / 2, 0.21, (li + 0.5) * PAS - p / 2));
    else {
      let k = i - r.lignes * d.colonnes;
      let etage = 0;
      while (k >= [19, 7, 1][Math.min(etage, 2)] && etage < 3) k -= [19, 7, 1][etage++];
      const [rayon, a] = k === 0 ? [0, 0] : k < 7 ? [0.42, (k * Math.PI) / 3] : [0.83, ((k - 7) * Math.PI) / 6];
      l.push(new THREE.Vector3(bassine[0] + Math.cos(a + etage) * rayon, 0.38 + etage * 0.33, bassine[1] + Math.sin(a + etage) * rayon));
    }
  }
  return l;
}
const natte = (d, r) => [Math.max(1.6, d.colonnes * PAS + 0.5), Math.max(1.6, Math.max(1, r.lignes) * PAS + 0.5)];

function Marche({ d, r }) {
  const ref = useRef();
  const queues = useRef();
  const pos = useRef(null);
  const [w, p] = natte(d, r);
  const bassine = useMemo(() => [w / 2 + 1.55, p / 2 - 0.9], [w, p]);
  const but = useMemo(() => placer(d, r, bassine), [d, r, bassine]);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ ...ecorceOrange(), clearcoat: 0.35, clearcoatRoughness: 0.4 }), []);
  const tours = useMemo(() => {
    const h = alea(4);
    return Array.from({ length: 60 }, () => new THREE.Quaternion().setFromEuler(new THREE.Euler((h() - 0.5) * 1.2, h() * 6.3, (h() - 0.5) * 1.2)));
  }, []);
  useAnime((t, dt) => {
    pos.current ??= but.map((v) => v.clone());
    let bouge = pos.current.length !== but.length || !pos.current.fait;
    but.forEach((v, i) => {
      const q = (pos.current[i] ??= v.clone().add(new THREE.Vector3(0, 2 + i * 0.05, 0)));
      const e = q.distanceTo(v);
      if (e > 0.002) {
        bouge = true;
        q.lerp(v, t ? 1 - Math.exp(-dt * (4 + (i % 7) * 0.5)) : 1);
      }
      M.compose(q, tours[i], UN);
      ref.current?.setMatrixAt(i, M);
      queues.current?.setMatrixAt(i, M);
    });
    pos.current.length = but.length;
    pos.current.fait = true;
    if (bouge && ref.current) {
      ref.current.instanceMatrix.needsUpdate = true;
      queues.current.instanceMatrix.needsUpdate = true;
      ref.current.computeBoundingSphere();
    }
  });
  const cadre = r.rectangle ? '#2fa84f' : '#1553c1';
  return (
    <>
      <Exterieur etendueOmbres={Math.min(20, Math.max(w, p) / 2 + 3)} soleil={[-0.4, 0.66, 0.6]} />
      <MurEnceinte longueur={90} hauteur={8} position={[0, 0, -p / 2 - 13]} />
      <Neem position={[-w / 2 - 6, 0, -p / 2 - 6]} scale={3} />
      <Natte l={w + 0.3} p={p + 0.3} />
      <instancedMesh key={`o${d.n}`} ref={ref} args={[undefined, mat, d.n]} castShadow receiveShadow frustumCulled={false}>
        <sphereGeometry args={[0.205, 28, 20]} />
      </instancedMesh>
      <instancedMesh key={`q${d.n}`} ref={queues} args={[queue(), undefined, d.n]} frustumCulled={false}>
        <meshStandardMaterial color="#5c7a2e" roughness={0.8} />
      </instancedMesh>
      {/* Cordelette autour des lignes complètes. */}
      {r.lignes > 0 && <Corde w={d.colonnes * PAS} p={r.lignes * PAS} couleur={cadre} />}
      <group position={[bassine[0], 0, bassine[1]]}>
        <mesh geometry={cuvette()} castShadow receiveShadow>
          <meshPhysicalMaterial color="#2f7fb8" roughness={0.25} clearcoat={0.8} side={THREE.DoubleSide} />
        </mesh>
        <Etiquette position={[0, 1.65, 0]} variante={r.reste ? 'fg-diagonale' : 'fg-aire'}>
          {r.reste ? `reste : ${r.reste}` : 'reste : 0'}
        </Etiquette>
      </group>
      <Habitant qui="homme" allure={1} pose="accroupi" taille={5} position={[bassine[0] + 0.3, 0, bassine[1] - 3.2]} rotation={[0, -Math.PI / 2 - 0.55, 0]} />
      <Etiquette position={[0, 0.3, p / 2 + 0.35]} variante="fg-mesure">
        {d.colonnes} par ligne
      </Etiquette>
      <Etiquette position={[-w / 2 - 0.2, 0.3, 0]} variante="fg-mesure">
        {r.lignes} ligne{r.lignes > 1 ? 's' : ''}
      </Etiquette>
      <Etiquette position={[-w / 2 + 0.6, 0.9, -p / 2 - 0.6]} variante={r.rectangle ? 'fg-aire' : 'fg-mesure'}>
        {`${d.n} = ${d.colonnes} × ${r.lignes} + ${r.reste}`}
      </Etiquette>
    </>
  );
}
let geoQueue;
const queue = () => (geoQueue ??= new THREE.CylinderGeometry(0.018, 0.03, 0.03, 6).translate(0, 0.205, 0));
let geoCuvette;
const cuvette = () =>
  (geoCuvette ??= new THREE.LatheGeometry(
    [[0, 0.03], [0.85, 0.03], [1.0, 0.12], [1.15, 0.62], [1.27, 0.66], [1.27, 0.7], [1.13, 0.68], [0.96, 0.16], [0.82, 0.09], [0, 0.09]].map(([x, y]) => new THREE.Vector2(x, y)),
    56,
  ));
function Corde({ w, p, couleur }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: couleur, roughness: 0.6 }), [couleur]);
  const [x, z] = [w / 2 + 0.03, p / 2 + 0.03];
  const S = [[-x, 0.05, -z], [x, 0.05, -z], [x, 0.05, z], [-x, 0.05, z]];
  return S.map((a, i) => <Poutre key={i} a={a} b={S[(i + 1) % 4]} l={0.05} h={0.05} rond mat={mat} />);
}

// ——— Grille des 100 nombres ————————————————————————————————————————————————————————————————————

const CASE = 0.46;
let imageNombres;
/** Planche de 10 × 10 nombres blancs sur fond transparent. */
function nombres() {
  if (imageNombres) return imageNombres;
  const c = document.createElement('canvas');
  c.width = c.height = 1280;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  D.grille.forEach((n) => {
    x.font = `800 ${n > 99 ? 62 : 74}px system-ui, sans-serif`;
    x.fillText(String(n), ((n - 1) % 10) * 128 + 64, Math.floor((n - 1) / 10) * 128 + 69);
  });
  imageNombres = new THREE.CanvasTexture(c);
  imageNombres.colorSpace = THREE.SRGBColorSpace;
  imageNombres.anisotropy = 8;
  return imageNombres;
}
const geoChiffres = () => {
  const g = new THREE.PlaneGeometry(CASE * 0.9, CASE * 0.9).rotateX(-Math.PI / 2);
  const cases = new Float32Array(200);
  D.grille.forEach((n, i) => cases.set([(n - 1) % 10, 9 - Math.floor((n - 1) / 10)], i * 2));
  g.setAttribute('aCase', new THREE.InstancedBufferAttribute(cases, 2));
  return g;
};
const place = (n) => [(((n - 1) % 10) - 4.5) * CASE, (Math.floor((n - 1) / 10) - 4.5) * CASE];

function Grille({ d, r, actions }) {
  const cubes = useRef();
  const chiffres = useRef();
  const etat = useRef(null);
  const [survol, setSurvol] = useState(false);
  useCursor(survol);
  const mats = useMemo(() => {
    const encre = new THREE.MeshStandardMaterial({ map: nombres(), transparent: true, alphaTest: 0.35, roughness: 0.7 });
    encre.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aCase;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = (uv + aCase) / 10.0;');
    };
    return { cube: new THREE.MeshPhysicalMaterial({ normalMap: bois('clair').normalMap, roughness: 0.55, clearcoat: 0.25 }), encre, cadre: new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 2, 0.3), roughness: 0.7 }) };
  }, []);
  const plans = useMemo(geoChiffres, []);
  const buts = useMemo(
    () =>
      D.grille.map((n) => {
        const m = D.marques(d, n);
        const retenu = r.retenus.includes(n);
        if (d.crible) return D.barre(d, n) ? { y: -0.24, c: new THREE.Color('#8f979f'), e: new THREE.Color('#5d656e') } : { y: d.tables.length === 4 ? 0.2 : 0.06, c: new THREE.Color('#ffc13d'), e: new THREE.Color('#1b2a44') };
        if (!m.length) return { y: 0, c: new THREE.Color('#e3c08a'), e: new THREE.Color('#1b2a44') };
        return { y: 0.16 + 0.16 * (m.length - 1), c: new THREE.Color(retenu && d.tables.length > 1 ? '#27a64a' : COULEURS_TABLES[d.tables.indexOf(m[0])]), e: new THREE.Color('#ffffff') };
      }),
    [d, r],
  );
  useAnime((t, dt) => {
    if (!cubes.current) return;
    const neuf = !etat.current;
    etat.current ??= buts.map((b) => ({ y: b.y, c: b.c.clone(), e: b.e.clone() }));
    const k = t && !neuf ? 1 - Math.exp(-dt * 7) : 1;
    buts.forEach((b, i) => {
      const s = etat.current[i];
      // Les cubes se lèvent l'un après l'autre, de gauche à droite.
      s.y += (b.y - s.y) * k;
      s.c.lerp(b.c, k);
      s.e.lerp(b.e, k);
      const [x, z] = place(i + 1);
      cubes.current.setMatrixAt(i, M.makeTranslation(x, 0.17 + s.y, z));
      cubes.current.setColorAt(i, s.c);
      chiffres.current.setMatrixAt(i, M.makeTranslation(x, 0.385 + s.y, z));
      chiffres.current.setColorAt(i, s.e);
    });
    for (const x of [cubes.current, chiffres.current]) {
      x.instanceMatrix.needsUpdate = true;
      x.instanceColor.needsUpdate = true;
    }
    if (neuf) cubes.current.computeBoundingSphere();
  });
  const [cx, cz] = place(d.choisi);
  const T = CASE * 10;
  const m = D.diviseurs(d.choisi);
  return (
    <>
      <Laboratoire table={[16, 9]} etendueOmbres={5} soleil={[-0.5, 0.75, 0.35]} />
      <group position={[0, 0.62, -0.1]} rotation={[0.32, 0, 0]}>
        <mesh position={[0, -0.22, 0]} material={mats.cadre} castShadow receiveShadow>
          <boxGeometry args={[T + 0.3, 0.12, T + 0.3]} />
        </mesh>
        {[[0, T / 2 + 0.1, T + 0.3, 0.1], [0, -T / 2 - 0.1, T + 0.3, 0.1], [T / 2 + 0.1, 0, 0.1, T + 0.1], [-T / 2 - 0.1, 0, 0.1, T + 0.1]].map(([x, z, l, p], i) => (
          <mesh key={i} position={[x, 0, z]} material={mats.cadre} castShadow receiveShadow>
            <boxGeometry args={[l, 0.5, p]} />
          </mesh>
        ))}
        <instancedMesh
          ref={cubes}
          args={[undefined, mats.cube, 100]}
          castShadow
          receiveShadow
          frustumCulled={false}
          onClick={(e) => {
            e.stopPropagation();
            actions.regler('choisi', e.instanceId + 1);
          }}
          onPointerOver={() => setSurvol(true)}
          onPointerOut={() => setSurvol(false)}
        >
          <boxGeometry args={[CASE * 0.93, 0.42, CASE * 0.93]} />
        </instancedMesh>
        <instancedMesh ref={chiffres} args={[plans, mats.encre, 100]} frustumCulled={false} raycast={() => null} />
        <mesh position={[cx, 0.4 + buts[d.choisi - 1].y, cz]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[CASE * 0.52, CASE * 0.6, 4, 1, Math.PI / 4]} />
          <meshBasicMaterial color="#e0342b" side={THREE.DoubleSide} />
        </mesh>
        <Etiquette position={[0, 0.7, -T / 2 - 0.25]} variante={m.length === 2 ? 'fg-aire' : 'fg-mesure'}>
          {m.length === 2 ? `${d.choisi} est premier` : `${d.choisi} : diviseurs ${m.join(', ')}`}
        </Etiquette>
      </group>
      <mesh position={[0, 0.12, -1.2]} material={mats.cadre} castShadow>
        <boxGeometry args={[3.2, 0.5, 0.3]} />
      </mesh>
    </>
  );
}

// ——— Arbre de facteurs ————————————————————————————————————————————————————————————————————————

function Facteurs({ d, r, actions }) {
  const { pos, largeur, etages } = D.placer(d);
  const DX = Math.min(1.9, (L - 1.2) / Math.max(1, largeur));
  const DY = Math.min(1.05, (H - 1.75) / Math.max(1, etages));
  const t = Math.min(1, DX / 1.3, DY / 0.8);
  const q = (id) => {
    const p = pos.get(id);
    return [(p.x - (largeur - 1) / 2) * DX, H / 2 - 0.65 - p.y * DY];
  };
  return (
    <>
      <Laboratoire table={[8.6, 1.6]} etendueOmbres={6} soleil={[-0.45, 0.62, 0.7]} />
      <TableauNoir>
        {d.noeuds.map((n) => {
          const p = q(n.id);
          const premier = D.estPremier(n.v);
          const bout = !n.enfants;
          const choisi = bout && !premier && d.noeud === n.id;
          const [a, b] = [0.62 * t, 0.36 * t];
          return (
            <group key={n.id}>
              {n.enfants?.map((f) => {
                const e = q(f);
                return <Craie key={f} a={[p[0], p[1] - 0.26 * t]} b={[e[0], e[1] + 0.26 * t]} />;
              })}
              {n.enfants && (
                <Plaque position={[p[0], (p[1] + q(n.enfants[0])[1]) / 2 - 0.06, 0.05]} l={0.3 * t} h={0.3 * t} texte="×" fond="#0a2257" encre="#ffffff" entree />
              )}
              <Plaque position={[p[0], p[1], 0.05]} l={1.04 * t} h={0.54 * t} texte={String(n.v)} fond={!bout ? '#f7f0dc' : premier ? '#2fa84f' : '#f6c75a'} encre={bout && premier ? '#ffffff' : '#1b2a44'} entree={n.id > 0} onClick={bout ? () => actions.choisirNoeud(n.id) : undefined} />
              {choisi && [[[-a, -b], [a, -b]], [[a, -b], [a, b]], [[a, b], [-a, b]], [[-a, b], [-a, -b]]].map(([u, v], i) => <Craie key={i} a={[p[0] + u[0], p[1] + u[1]]} b={[p[0] + v[0], p[1] + v[1]]} r={0.025} />)}
            </group>
          );
        })}
        <Plaque position={[0, -H / 2 + 0.42, 0.05]} l={Math.min(5.4, 0.8 + r.ecriture.length * 0.17)} h={0.5} texte={r.ecriture} fond={r.complet ? '#2fa84f' : '#f7f0dc'} encre={r.complet ? '#ffffff' : '#1b2a44'} />
      </TableauNoir>
    </>
  );
}

// ——— Banc à carreler ——————————————————————————————————————————————————————————————————————————

const U = 0.05;
const HAUT = 2.3;
function Banc({ d, r }) {
  const ref = useRef();
  const debut = useRef(null);
  const [l, p, c] = [d.L * U, d.l * U, d.c * U];
  const ciment = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(enduit('#bdb8ad'), 1.5), roughness: 0.95 }), []);
  const faience = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.18, clearcoat: 0.8, clearcoatRoughness: 0.12 }), []);
  const cle = `${d.L}-${d.l}-${d.c}`;
  useEffect(() => {
    debut.current = null;
    r.entiers &&
      Array.from({ length: r.entiers }, (_, i) => {
        const [x, y] = [i % r.nL, Math.floor(i / r.nL)];
        ref.current.setColorAt(i, C.set((x + y) % 2 ? '#f3f6fa' : '#3f8fc9'));
      });
    if (ref.current?.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [cle, r.entiers, r.nL]);
  const fait = useRef(false);
  useAnime((t) => {
    if (!ref.current) return;
    if (debut.current === null) {
      debut.current = t;
      fait.current = false;
    }
    if (fait.current) return;
    const ecoule = t ? (t - debut.current) / 1.6 : 9;
    const [e, joint] = [0.045, Math.min(0.012, c * 0.08)];
    for (let i = 0; i < r.entiers; i++) {
      const [x, y] = [i % r.nL, Math.floor(i / r.nL)];
      const k = Math.min(1, Math.max(0, (ecoule - (i / r.entiers) * 0.8) / 0.2));
      const s = k ? 1 : 0.0001;
      M.compose(new THREE.Vector3(-l / 2 + (x + 0.5) * c, HAUT + e / 2 + (1 - k) ** 2 * 1.4, -p / 2 + (y + 0.5) * c), Q.identity(), new THREE.Vector3((c - joint) * s, e * s, (c - joint) * s));
      ref.current.setMatrixAt(i, M);
    }
    ref.current.instanceMatrix.needsUpdate = true;
    if (ecoule >= 1) {
      fait.current = true;
      ref.current.computeBoundingSphere();
    }
  });
  const [rL, rl] = [r.resteL * U, r.restel * U];
  return (
    <>
      <Exterieur etendueOmbres={6} soleil={[-0.35, 0.72, 0.55]} />
      <BatimentClasse largeur={42} profondeur={12} hauteur={14} position={[-4, 0, -22]} />
      <Neem position={[12, 0, -13]} scale={3.2} />
      <mesh position={[0, HAUT - 0.2, 0]} material={ciment} castShadow receiveShadow>
        <boxGeometry args={[l + 0.02, 0.4, p + 0.02]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (l / 2 - 0.45), (HAUT - 0.4) / 2, 0]} material={ciment} castShadow receiveShadow>
          <boxGeometry args={[Math.min(0.6, l * 0.25), HAUT - 0.4, p * 0.8]} />
        </mesh>
      ))}
      {r.entiers > 0 && (
        <instancedMesh key={cle} ref={ref} args={[undefined, faience, r.entiers]} castShadow={r.entiers < 1500} receiveShadow frustumCulled={false}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>
      )}
      {/* Bandes non couvertes : le ciment reste visible, teinté. */}
      {rL > 0 && (
        <mesh position={[l / 2 - rL / 2, HAUT + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[rL, p]} />
          <meshStandardMaterial color="#d8503f" roughness={0.9} transparent opacity={0.6} />
        </mesh>
      )}
      {rl > 0 && (
        <mesh position={[-rL / 2, HAUT + 0.006, p / 2 - rl / 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[l - rL, rl]} />
          <meshStandardMaterial color="#d8503f" roughness={0.9} transparent opacity={0.6} />
        </mesh>
      )}
      <Habitant qui="homme" allure={2} pose="accroupi" taille={5} position={[l / 2 + 1.9, 0, -p / 2 - 2.2]} rotation={[0, Math.PI + 0.75, 0]} />
      {/* Pile de carreaux de réserve, sac de ciment, seau. */}
      <group position={[l / 2 + 1.6, 0, p / 2 - 0.4]}>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[(i % 2) * 0.02, 0.05 + i * 0.075, 0]} rotation={[0, i * 0.03, 0]} castShadow receiveShadow>
            <boxGeometry args={[Math.min(1.6, Math.max(0.3, c)), 0.06, Math.min(1.6, Math.max(0.3, c))]} />
            <meshPhysicalMaterial color={i % 2 ? '#f3f6fa' : '#3f8fc9'} roughness={0.2} clearcoat={0.8} />
          </mesh>
        ))}
      </group>
      <Sac texte="CIMENT" couleur="#cfc9bb" bande="#8a4b2a" position={[-l / 2 - 2, 0, -p / 2 - 2.4]} rotation={[0, Math.PI / 2 + 0.2, 0]} scale={5} />
      <Etiquette position={[0, HAUT + 0.1, p / 2 + 0.25]} variante="fg-mesure">{`${d.L} cm`}</Etiquette>
      <Etiquette position={[-l / 2 - 0.25, HAUT + 0.1, 0]} variante="fg-mesure">{`${d.l} cm`}</Etiquette>
      <Etiquette position={[0.2, HAUT + 0.9, -p / 2 + 0.2]} variante={r.exact ? 'fg-aire' : 'fg-diagonale'}>
        {r.exact ? `${r.nL} × ${r.nl} = ${r.entiers} carreaux de ${d.c} cm` : `reste ${[r.resteL && `${r.resteL} cm en longueur`, r.restel && `${r.restel} cm en largeur`].filter(Boolean).join(' et ')}`}
      </Etiquette>
    </>
  );
}

// ——— Gare routière ————————————————————————————————————————————————————————————————————————————

/** Trajet d'un car après son départ (t en secondes) : il démarre, s'éloigne, le suivant arrive. */
function trajet(t) {
  if (t < 3.2) return 1.9 * t * t;
  if (t < 4) return 40;
  if (t < 7) return -3.3 * (7 - t) * (7 - t);
  return 0;
}
function Car({ ligne, part, minute, x, z, texte }) {
  const ref = useRef();
  const avance = useRef(0);
  const depuis = useRef(99);
  const { anime } = useAmbiance();
  useEffect(() => {
    if (part && minute > 0) depuis.current = 0;
  }, [part, minute]);
  useAnime((t, dt) => {
    if (!ref.current) return;
    depuis.current += t ? dt : 99;
    const k = anime ? trajet(depuis.current) : 0;
    avance.current = k;
    ref.current.position.x = x + k;
    ref.current.position.y = Math.abs(k) > 0.01 ? Math.sin(t * 17) * 0.008 : Math.sin(t * 34) * 0.0025;
  });
  return (
    <>
      <group ref={ref} position={[x, 0, z]}>
        <CarRapide ligne={ligne} avance={avance} />
      </group>
      <Etiquette position={[x - 0.3, 3.75, z]} variante={part ? 'fg-aire' : 'fg-mesure'}>
        {texte}
      </Etiquette>
    </>
  );
}

let imageCadran;
function cadran() {
  if (imageCadran) return imageCadran;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#fbfaf5';
  x.fillRect(0, 0, 512, 512);
  x.translate(256, 256);
  x.fillStyle = '#14223f';
  x.font = '800 54px system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  for (let i = 1; i <= 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    x.save();
    x.rotate(a);
    x.fillRect(i % 5 ? -2 : -5, -244, i % 5 ? 4 : 10, i % 5 ? 14 : 26);
    x.restore();
    if (i % 5 === 0) x.fillText(String(i / 5), Math.sin(a) * 182, -Math.cos(a) * 182 + 3);
  }
  imageCadran = new THREE.CanvasTexture(c);
  imageCadran.colorSpace = THREE.SRGBColorSpace;
  return imageCadran;
}
function Horloge({ minute, ...props }) {
  const [h, m] = [useRef(), useRef()];
  const v = useRef(minute);
  useAnime((t, dt) => {
    const e = minute - v.current;
    v.current = !t || Math.abs(e) < 0.02 || e < 0 ? minute : v.current + e * Math.min(1, dt * 3);
    if (m.current) m.current.rotation.z = -(v.current / 60) * Math.PI * 2;
    if (h.current) h.current.rotation.z = -((360 + v.current) / 720) * Math.PI * 2;
  });
  return (
    <group {...props}>
      <mesh position={[0, -1.9, -0.05]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 3.8, 16]} />
        <meshStandardMaterial color="#1f3f73" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.84, 0.84, 0.22, 48]} />
        <meshStandardMaterial color="#1f3f73" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.115]}>
        <circleGeometry args={[0.76, 48]} />
        <meshStandardMaterial map={cadran()} roughness={0.4} />
      </mesh>
      {[[h, 0.4, 0.075], [m, 0.62, 0.05]].map(([r, l, e], i) => (
        <group key={i} ref={r} position={[0, 0, 0.13 + i * 0.012]}>
          <mesh position={[0, l / 2 - 0.05, 0]}>
            <boxGeometry args={[e, l, 0.012]} />
            <meshStandardMaterial color={i ? '#c0392b' : '#14223f'} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Gare({ d, r }) {
  const note = (p, part) => (part ? `part à ${D.heure(d.minute)}` : `prochain à ${D.heure(D.prochain(p, d.minute))}`);
  const depart = d.minute > 0;
  return (
    <>
      <Exterieur etendueOmbres={10} soleil={[-0.35, 0.62, 0.65]} />
      <Chaussee longueur={110} largeur={8.4} position={[0, 0, -0.6]} />
      <BatimentClasse largeur={13} couleur="#efe0bd" position={[-3, 0, -11]} />
      <Baobab position={[11, 0, -12]} scale={1.1} />
      <Neem position={[-11, 0, -7.5]} />
      <Car ligne="A" part={r.departA && depart} minute={d.minute} x={-3} z={1.4} texte={`A : ${note(d.a, r.departA && depart)}`} />
      <Car ligne="B" part={r.departB && depart} minute={d.minute} x={2.6} z={-2.5} texte={`B : ${note(d.b, r.departB && depart)}`} />
      <Horloge minute={d.minute} position={[-6.4, 4.3, -5.4]} />
      <Panneau lignes={[`A : ${d.a} min`]} couleur="#f3d27a" largeur={0.9} position={[1.9, 0, 3.7]} scale={1.3} />
      <Panneau lignes={[`B : ${d.b} min`]} couleur="#cfe8d6" largeur={0.9} position={[-1.6, 0, -5.4]} scale={1.3} />
      <Habitant qui="femme" allure={0} position={[2.5, 0, 4.3]} rotation={[0, Math.PI / 2 + 0.5, 0]} />
      <Habitant qui="enfant" allure={1} position={[3.2, 0, 4]} rotation={[0, Math.PI / 2 + 0.3, 0]} />
      <Habitant qui="homme" allure={1} position={[-0.4, 0, -5.5]} rotation={[0, -Math.PI / 2, 0]} />
      <Habitant qui="femme" allure={2} position={[0.5, 0, -5.7]} rotation={[0, -Math.PI / 2 - 0.3, 0]} />
      {r.ensemble && depart && (
        <Etiquette position={[0, 5.4, -1]} variante="fg-aire">
          {`Départ ensemble : ${d.minute} = ${d.a} × ${d.minute / d.a} = ${d.b} × ${d.minute / d.b}`}
        </Etiquette>
      )}
    </>
  );
}

// ——— Cadrages —————————————————————————————————————————————————————————————————————————————————

const TAN = Math.tan((19 * Math.PI) / 180);
/** Caméra plongeante qui fait tenir un plateau de w × p (unités) centré en `cible`. */
const plongee = (w, p, cible, angle = 0.86) => (aspect) => {
  const d = Math.max(w / 2 / TAN / aspect, (p * Math.sin(angle) + 1.6) / 2 / TAN) * 1.12 + p * 0.25;
  return { position: [cible[0], cible[1] + d * Math.sin(angle), cible[2] + d * Math.cos(angle)], cible };
};
function cadrer(d, r) {
  if (d.scene === 'jetons') {
    const [w, p] = natte(d, r);
    return plongee(w + 4.6, Math.max(4.6, p) + 1.8, [1.0, 1.0, -0.8], 0.6);
  }
  if (d.scene === 'carrelage') return plongee(d.L * U + 4, d.l * U + 2.4, [0.6, HAUT + 0.5, -0.6], 0.42);
  if (d.scene === 'grille') return plongee(5.4, 5, [0, 0.7, 0.05], 1.02);
  if (d.scene === 'facteurs') return cadrageTableau;
  return (aspect) => {
    const l = Math.max(14, 14.5 / aspect);
    return { position: [2.2, 3.6 + (l - 12.5) * 0.25, l], cible: [-0.2, 1.75, -1.2] };
  };
}

const LABEL = { jetons: 'Oranges rangées en lignes sur une natte au marché', grille: 'Cent cubes numérotés, les multiples montent ou s’enfoncent', facteurs: 'Arbre de facteurs au tableau noir', carrelage: 'Banc en ciment couvert de carreaux carrés', cars: 'Gare routière avec deux cars rapides' };
const LIMITE = { jetons: { min: 2.5, max: 90 }, grille: { min: 2.5, max: 16 }, facteurs: { min: 2.5, max: 20, polaire: 1.62 }, carrelage: { min: 2, max: 30 }, cars: { min: 4, max: 40, polaire: 1.52 } };

export default function Scene3D({ store, actions, api }) {
  const d = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const [w, p] = d.scene === 'jetons' ? natte(d, r) : d.scene === 'carrelage' ? [d.L, d.l] : [0, 0];
  const cadrage = useMemo(() => cadrer(d, r), [d.scene, w, p]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <SceneSVT api={api} cadrage={cadrage} label={LABEL[d.scene]} controles={LIMITE[d.scene]} exposition={1}>
      {d.scene === 'jetons' && <Marche d={d} r={r} />}
      {d.scene === 'grille' && <Grille d={d} r={r} actions={actions} />}
      {d.scene === 'facteurs' && <Facteurs d={d} r={r} actions={actions} />}
      {d.scene === 'carrelage' && <Banc d={d} r={r} />}
      {d.scene === 'cars' && <Gare d={d} r={r} />}
    </SceneSVT>
  );
}
