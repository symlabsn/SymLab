'use client';
// Trois scènes : l'arbre dont chaque branche se divise en a branches, la dalle et la cuve de côté
// décimal, la pile de papier plié que la caméra suit de la table jusqu'à la Lune.
import { useEffect, useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as P from '@/lab-engine/models/puissances/modele';
import { Etiquette, Exterieur, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { Poule } from '../svt3d/savane';
import { ecorce, enduit, fabriquer, repeter, sol } from '../svt3d/textures';
import { useAnime } from '../figures/Objets3D';
import { Crayon } from '../figures/materiel';

// ——— Arbre ——————————————————————————————————————————————————————————————————————————————————————

/** Segments de l'arbre : { niveau, de, vers, r }, puis bouts ; hauteur ramenée à 1. */
function ramifier(a, n) {
  const segs = [];
  const bouts = [];
  const haut = new THREE.Vector3(0, 1, 0);
  const h = alea(a * 100 + 7);
  const pousser = (o, dir, l, niveau, phi) => {
    const fin = o.clone().addScaledVector(dir, l);
    segs.push({ niveau, de: o, vers: fin, r: 0.075 * 0.66 ** niveau * (a > 3 ? 0.9 : 1) });
    if (niveau === n) return void bouts.push(fin);
    const u = new THREE.Vector3().crossVectors(dir, Math.abs(dir.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : haut).normalize();
    const v = new THREE.Vector3().crossVectors(dir, u);
    for (let k = 0; k < a; k++) {
      const t = phi + (k * 2 * Math.PI) / a + (h() - 0.5) * 0.12;
      const angle = 0.6 + (h() - 0.5) * 0.08;
      const d = dir
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(u, Math.sin(angle) * Math.cos(t))
        .addScaledVector(v, Math.sin(angle) * Math.sin(t))
        .addScaledVector(haut, 0.1)
        .normalize();
      pousser(fin, d, l * 0.76, niveau + 1, phi + (a === 2 ? Math.PI / 2 : Math.PI / a));
    }
  };
  pousser(new THREE.Vector3(), haut.clone(), 1, 0, 0.35);
  return { segs, bouts, hauteur: Math.max(...segs.map((s) => s.vers.y)) };
}

const Q = new THREE.Quaternion();
const Y = new THREE.Vector3(0, 1, 0);
const M = new THREE.Matrix4();
const cyl = new THREE.CylinderGeometry(0.72, 1, 1, 9, 1).translate(0, 0.5, 0);
const feuilleGeo = (() => {
  const f = new THREE.Shape();
  f.moveTo(0, 0);
  f.quadraticCurveTo(0.42, 0.45, 0, 1);
  f.quadraticCurveTo(-0.42, 0.45, 0, 0);
  return new THREE.ShapeGeometry(f, 5);
})();

function Arbre({ p }) {
  const { segs, bouts, hauteur } = useMemo(() => ramifier(p.a, p.n), [p.a, p.n]);
  const bois = useRef();
  const fruits = useRef();
  const feuilles = useRef();
  const groupe = useRef();
  const niveau = useRef(p.n);
  const taille = useRef(null);
  const fait = useRef(null);
  const mats = useMemo(
    () => ({
      bois: new THREE.MeshStandardMaterial({ ...repeter(ecorce('brune'), 1, 1.5), roughness: 0.92 }),
      fruit: new THREE.MeshPhysicalMaterial({ color: '#f0a020', roughness: 0.35, clearcoat: 0.5 }),
      feuille: new THREE.MeshStandardMaterial({ color: '#4d8a35', roughness: 0.6, side: THREE.DoubleSide }),
    }),
    [],
  );
  const parBout = bouts.length > 300 ? 2 : bouts.length > 60 ? 4 : 7;
  const orient = useMemo(() => {
    const h = alea(3);
    return Array.from({ length: bouts.length * parBout }, () => [new THREE.Quaternion().setFromEuler(new THREE.Euler(h() * 2.4, h() * 6.3, h() * 2.4)), 0.7 + h() * 0.6]);
  }, [bouts.length, parBout]);
  const but = Math.min(4.2 / hauteur, 1.75);
  useAnime((t, dt) => {
    taille.current = taille.current === null ? but : taille.current + (but - taille.current) * Math.min(1, dt * 3);
    groupe.current?.scale.setScalar(taille.current);
    const g = niveau.current;
    niveau.current = Math.abs(p.n - g) > 1.2 ? p.n - 1 : g + Math.sign(p.n - g) * Math.min(Math.abs(p.n - g), dt * 1.2);
    const cle = `${segs.length}-${p.a}-${niveau.current.toFixed(3)}-${taille.current.toFixed(3)}`;
    if (fait.current === cle || !bois.current) return;
    fait.current = cle;
    const pousse = Math.min(1, Math.max(0, niveau.current - p.n + 1));
    segs.forEach((s, i) => {
      const d = s.vers.clone().sub(s.de);
      const l = d.length() * (s.niveau === p.n ? Math.max(0.02, pousse) : 1);
      bois.current.setMatrixAt(i, M.compose(s.de, Q.setFromUnitVectors(Y, d.normalize()), new THREE.Vector3(s.r, l, s.r)));
    });
    bois.current.instanceMatrix.needsUpdate = true;
    const [tf, tl] = [0.062 * 0.86 ** p.n * (bouts.length > 200 ? 1.25 : 1.6), 0.26 * 0.87 ** p.n].map((x) => x * Math.max(0.001, (pousse - 0.6) / 0.4));
    bouts.forEach((b, i) => {
      M.makeScale(tf, tf * 1.2, tf).setPosition(b.x, b.y - tf * 0.4, b.z);
      fruits.current.setMatrixAt(i, M);
      for (let k = 0; k < parBout; k++) {
        const [q, z] = orient[i * parBout + k];
        feuilles.current.setMatrixAt(i * parBout + k, M.compose(b, q, new THREE.Vector3(tl * z, tl * z, tl * z)));
      }
    });
    fruits.current.instanceMatrix.needsUpdate = true;
    feuilles.current.instanceMatrix.needsUpdate = true;
  });
  const niveaux = Array.from({ length: p.n + 1 }, (_, k) => {
    const l = segs.filter((s) => s.niveau === k);
    return l.reduce((s, x) => s + (x.de.y + x.vers.y) / 2, 0) / l.length;
  });
  return (
    <>
      <Exterieur etendueOmbres={7} soleil={[-0.5, 0.65, 0.5]} sol="savane" />
      <BatimentClasse largeur={9} position={[5, 0, -13]} />
      <Neem position={[-9, 0, -9]} scale={0.9} />
      <Herbes zone={autour} nombre={700} hauteur={[0.06, 0.2]} />
      <Habitant qui="enfant" allure={2} pose="montrer" position={[2.5, 0, 0.9]} rotation={[0, Math.PI - 0.5, 0]} taille={0.8} />
      <mesh position={[0, 0.02, 0]} scale={[1, 0.12, 1]} castShadow receiveShadow>
        <sphereGeometry args={[0.75, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...repeter(sol('laterite'), 2)} />
      </mesh>
      <group ref={groupe}>
        <instancedMesh key={`b${segs.length}-${p.a}`} ref={bois} args={[cyl, mats.bois, segs.length]} castShadow receiveShadow frustumCulled={false} />
        <instancedMesh key={`f${bouts.length}-${p.a}`} ref={fruits} args={[undefined, mats.fruit, bouts.length]} castShadow frustumCulled={false}>
          <sphereGeometry args={[1, 14, 10]} />
        </instancedMesh>
        <instancedMesh key={`l${bouts.length}-${parBout}-${p.a}`} ref={feuilles} args={[feuilleGeo, mats.feuille, bouts.length * parBout]} castShadow receiveShadow frustumCulled={false} />
      </group>
      {p.montrer &&
        niveaux.map((y, k) => (
          <Etiquette key={k} position={[-2.75, y * but + 0.05, 0.4]} variante={k === p.n ? 'fg-aire' : 'fg-mesure'}>
            {k === 0 ? `tronc : ${p.a}⁰ = 1` : `${P.ecrire(p.a, k)} = ${P.grand(P.puissance(p.a, k))}`}
          </Etiquette>
        ))}
    </>
  );
}
const autour = (h) => {
  const t = h() * Math.PI * 2;
  const l = 1.6 + h() * 8;
  return [Math.cos(t) * l, Math.sin(t) * l];
};

// ——— Dalle et cuve ————————————————————————————————————————————————————————————————————————————————

/** Carrelage de petits carreaux de 10 cm ; un trait plus fort tous les 50 cm. */
const petitsCarreaux = () =>
  fabriquer(
    'carreaux-10cm',
    (u, v, o) => {
      const [x, y] = [(u * 10) % 1, (v * 10) % 1];
      const joint = Math.min(x, 1 - x, y, 1 - y) < 0.045;
      const [i, j] = [Math.floor(u * 10), Math.floor(v * 10)];
      const k = 0.94 + 0.06 * fbm2(u * 20, v * 20, { octaves: 2 }) + ((i * 7 + j * 13) % 5) * 0.012;
      o.c = joint ? [0.5, 0.47, 0.42] : (i + j) % 2 ? [0.86 * k, 0.9 * k, 0.94 * k] : [0.35 * k, 0.6 * k, 0.78 * k];
      o.h = joint ? 0.2 : 0.7;
      o.r = joint ? 0.95 : 0.25;
    },
    { taille: 512, relief: 1.4 },
  );

function Cadre({ c, h = 0 }) {
  // Contour blanc d'un mètre : l'unité d'aire ou de volume.
  const b = 0.02;
  const aretes = [];
  for (const y of h ? [0, h] : [0]) for (const s of [0, c]) aretes.push([[c / 2, y, s], [c, b, b]], [[s, y, c / 2], [b, b, c]]);
  if (h) for (const x of [0, c]) for (const z of [0, c]) aretes.push([[x, h / 2, z], [b, h, b]]);
  return aretes.map(([q, t], i) => (
    <mesh key={i} position={q}>
      <boxGeometry args={t} />
      <meshBasicMaterial color="#ffffff" toneMapped={false} />
    </mesh>
  ));
}

function Aires({ p, r }) {
  const { cote: c, dim } = p;
  const tex = useMemo(petitsCarreaux, []);
  const face = useMemo(() => new THREE.MeshPhysicalMaterial({ ...repeter(tex, c, c), roughness: 0.4, clearcoat: 0.3 }), [tex, c]);
  const ciment = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(enduit('#c9c4ba'), 2), roughness: 0.95 }), []);
  const e = 0.06;
  const x0 = -c - 0.35;
  return (
    <>
      <Exterieur etendueOmbres={5} soleil={[-0.35, 0.7, 0.6]} />
      <BatimentClasse largeur={8} couleur="#e9d5ac" position={[-1, 0, -6.5]} />
      <Neem position={[4.6, 0, -4]} scale={0.75} />
      {/* À droite, l'unité : un mètre carré ou un mètre cube. */}
      <group position={[0.35, 0.02, -0.5]}>
        <Cadre c={1} h={dim === 3 ? 1 : 0} />
        {dim === 2 && (
          <mesh position={[0.5, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.25} depthWrite={false} />
          </mesh>
        )}
        <Etiquette position={[0.5, dim === 3 ? 1.2 : 0.2, 0.5]} variante="fg-mesure">
          {dim === 2 ? 'unité : 1 m²' : 'unité : 1 m³'}
        </Etiquette>
      </group>
      <group position={[x0, 0, -0.5]}>
        {dim === 2 ? (
          <>
            <mesh position={[c / 2, 0.03, c / 2]} material={ciment} castShadow receiveShadow>
              <boxGeometry args={[c + 0.06, 0.06, c + 0.06]} />
            </mesh>
            <mesh position={[c / 2, 0.062, c / 2]} rotation={[-Math.PI / 2, 0, 0]} material={face} receiveShadow>
              <planeGeometry args={[c, c]} />
            </mesh>
          </>
        ) : (
          <>
            {/* Cuve : quatre parois carrelées, remplie d'eau à ras bord. */}
            {[[c / 2, -e / 2, 0], [c / 2, c + e / 2, 0], [-e / 2, c / 2, 1], [c + e / 2, c / 2, 1]].map(([x, z, t], i) => (
              <group key={i} position={[x, c / 2, z]} rotation={[0, t ? Math.PI / 2 : 0, 0]}>
                <mesh material={ciment} castShadow receiveShadow>
                  <boxGeometry args={[c + 2 * e, c, e]} />
                </mesh>
                {[1, -1].map((s) => (
                  <mesh key={s} position={[0, 0, s * (e / 2 + 0.002)]} rotation={[0, s > 0 ? 0 : Math.PI, 0]} material={face}>
                    <planeGeometry args={[c, c]} />
                  </mesh>
                ))}
              </group>
            ))}
            <mesh position={[c / 2, c * 0.97, c / 2]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[c, c]} />
              <meshStandardMaterial color="#1d7fa6" roughness={0.32} transparent opacity={0.9} />
            </mesh>
          </>
        )}
        {p.montrer && (
          <>
            <Etiquette position={[c / 2, 0.15, c + 0.18]} variante="fg-mesure">{`${P.grand(c)} m`}</Etiquette>
            <Etiquette position={[-0.2, 0.15, c / 2]} variante="fg-mesure">{`${P.grand(c)} m`}</Etiquette>
            {dim === 3 && <Etiquette position={[c + 0.12, c / 2, c + 0.1]} variante="fg-mesure">{`${P.grand(c)} m`}</Etiquette>}
          </>
        )}
        <Etiquette position={[c / 2, (dim === 3 ? c : 0) + 0.3, c / 2]} variante="fg-aire">
          {`${P.ecrire(c, dim)} = ${P.grand(r.mesure)} ${dim === 2 ? 'm²' : `m³, soit ${P.grand(r.mesure * 1000, 0)} L`}`}
        </Etiquette>
      </group>
      <Habitant qui="enfant" allure={4} pose="debout" position={[1.75, 0, -0.2]} rotation={[0, -Math.PI / 2 - 0.4, 0]} />
    </>
  );
}

// ——— Pliage ———————————————————————————————————————————————————————————————————————————————————————

/** Texture d'une pile de papier : tranches fines, blanc cassé. */
const tranche = () =>
  fabriquer(
    'tranche-papier',
    (u, v, o) => {
      const l = 0.8 + 0.13 * Math.sin(v * Math.PI * 2 * 24) + 0.12 * fbm2(u * 6, v * 120, { octaves: 2 });
      o.c = [l, l * 0.985, l * 0.93];
      o.h = 0.5 + 0.4 * Math.sin(v * Math.PI * 2 * 24);
      o.r = 0.95;
    },
    { taille: 512, relief: 1.2 },
  );
const terreTex = () =>
  fabriquer(
    'planete-terre',
    (u, v, o) => {
      const c = fbm2(u * 9, v * 6 + 3, { periode: 9, octaves: 6 });
      const n = fbm2(u * 22, v * 16, { periode: 22, octaves: 6 });
      const terre = c > 0.06;
      const nuage = Math.max(0, n * 2.6 - 0.1);
      const base = terre ? (Math.abs(v - 0.5) < 0.14 ? [0.62, 0.5, 0.28] : [0.24, 0.42, 0.2]) : [0.06, 0.24, 0.4];
      o.c = base.map((x) => x + (0.96 - x) * Math.min(1, nuage));
      o.h = 0.5;
      o.r = terre ? 0.9 : 0.4;
    },
    { largeur: 1024, hauteur: 512, relief: 0 },
  );
const luneTex = () =>
  fabriquer(
    'lune',
    (u, v, o) => {
      const l = 0.62 + 0.22 * fbm2(u * 8, v * 5, { periode: 8, octaves: 5 });
      o.c = [l, l * 0.98, l * 0.94];
      o.h = l;
      o.r = 1;
    },
    { largeur: 512, hauteur: 256, relief: 2 },
  );

function Minaret(props) {
  // Tour carrée de 1 unité de haut, à étages et balcons (forme simplifiée).
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#efe4cf', roughness: 0.6 }), []);
  const vert = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#2e7d57', roughness: 0.3, clearcoat: 0.6 }), []);
  const etages = [[0, 0.34, 0.12], [0.34, 0.24, 0.1], [0.58, 0.17, 0.08], [0.75, 0.1, 0.06]];
  return (
    <group {...props}>
      {etages.map(([y, h, l], i) => (
        <group key={i} position={[0, y, 0]}>
          <mesh position={[0, h / 2, 0]} material={mat} castShadow receiveShadow>
            <boxGeometry args={[l, h, l]} />
          </mesh>
          <mesh position={[0, h - 0.006, 0]} material={mat} castShadow>
            <boxGeometry args={[l * 1.28, 0.012, l * 1.28]} />
          </mesh>
          {[0, 1, 2, 3].map((k) =>
            [0.3, 0.62].map((f) => (
              <mesh key={`${k}${f}`} rotation={[0, (k * Math.PI) / 2, 0]} position={[Math.sin((k * Math.PI) / 2) * (l / 2 + 0.001), h * f, Math.cos((k * Math.PI) / 2) * (l / 2 + 0.001)]} material={vert}>
                <planeGeometry args={[l * 0.3, h * 0.2]} />
              </mesh>
            )),
          )}
        </group>
      ))}
      <mesh position={[0, 0.85, 0]} scale={[0.035, 0.06, 0.035]} material={vert} castShadow>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.002, 0.004, 0.1, 8]} />
        <meshStandardMaterial color="#d9ae3f" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Montagne(props) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(6, 6, 120, 120).rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const c = new Float32Array(p.count * 3);
    const [bas, roche, neige] = [new THREE.Color('#6f7a45'), new THREE.Color('#7d6a58'), new THREE.Color('#f4f6fa')];
    const k = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      const r = Math.hypot(x, z);
      const y = Math.max(0, 1.02 * Math.exp(-((r / 1.05) ** 1.4)) + 0.13 * fbm2(x * 2.2 + 9, z * 2.2, { octaves: 5 }) * Math.exp(-((r / 1.8) ** 2)) - 0.06 - Math.max(0, r - 2.3));
      p.setY(i, Math.min(1, y) - 0.02);
      k.copy(bas).lerp(roche, Math.min(1, y * 2));
      if (y > 0.76 + 0.08 * fbm2(x * 6, z * 6, { octaves: 3 })) k.copy(neige);
      k.toArray(c, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} {...props} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} />
    </mesh>
  );
}

function Avion(props) {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f2f5f8', roughness: 0.25, clearcoat: 0.8 }), []);
  const q = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#1f6f4a', roughness: 0.3, clearcoat: 0.8 }), []);
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={m} castShadow>
        <capsuleGeometry args={[0.06, 1, 8, 24]} />
      </mesh>
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh position={[0.02, -0.02, s * 0.3]} rotation={[0, s * 0.45, 0]} material={m}>
            <boxGeometry args={[0.16, 0.012, 0.62]} />
          </mesh>
          <mesh position={[0.08, -0.06, s * 0.2]} rotation={[0, 0, Math.PI / 2]} material={q}>
            <cylinderGeometry args={[0.03, 0.026, 0.12, 16]} />
          </mesh>
          <mesh position={[-0.5, 0.03, s * 0.11]} rotation={[0, s * 0.4, 0]} material={m}>
            <boxGeometry args={[0.09, 0.01, 0.22]} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.5, 0.13, 0]} rotation={[0, 0, 0.35]} material={q}>
        <boxGeometry args={[0.12, 0.2, 0.012]} />
      </mesh>
    </group>
  );
}
function StationSpatiale(props) {
  const m = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d5dade', metalness: 0.6, roughness: 0.35 }), []);
  const p = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c98a2b', metalness: 0.3, roughness: 0.3, clearcoat: 0.6, side: THREE.DoubleSide }), []);
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={m}>
        <cylinderGeometry args={[0.02, 0.02, 1.1, 10]} />
      </mesh>
      {[-0.12, 0, 0.12].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={m}>
          <capsuleGeometry args={[0.045, 0.24, 6, 16]} />
        </mesh>
      ))}
      {[-0.5, -0.36, 0.36, 0.5].map((x) =>
        [1, -1].map((s) => (
          <mesh key={`${x}${s}`} position={[x, 0, s * 0.2]} rotation={[-Math.PI / 2 + 0.5, 0, 0]} material={p}>
            <planeGeometry args={[0.1, 0.34]} />
          </mesh>
        )),
      )}
    </group>
  );
}

const RAYON_TERRE = 6371000;
/** Échelle de la scène (unités par mètre) : fixe tant que la pile est sur la table. */
const echelle = (e) => Math.min(10, 3 / e);

/** Mesure une fois la hauteur d'un modèle pour l'amener à la hauteur voulue (1 unité). */
function Unitaire({ children }) {
  const g = useRef();
  const k = useRef(0);
  useAnime(() => {
    if (k.current > 3 || !g.current) return;
    g.current.scale.setScalar(1);
    g.current.updateWorldMatrix(true, true);
    const b = new THREE.Box3().setFromObject(g.current);
    const s = g.current.parent.getWorldScale(new THREE.Vector3()).y || 1;
    const h = (b.max.y - b.min.y) / s;
    if (h > 0.01 && Number.isFinite(h)) {
      g.current.scale.setScalar(1 / h);
      k.current++;
    }
  });
  return <group ref={g}>{children}</group>;
}

/** Hauteur du modèle d'enfant à l'échelle 1 (m). */
const TAILLE_ENFANT = 1.34;
const MODELES = {
  grain: () => (
    <mesh position={[0, 0.5, 0]} castShadow>
      <sphereGeometry args={[0.5, 20, 14]} />
      <meshPhysicalMaterial color="#d9b65c" roughness={0.4} clearcoat={0.3} />
    </mesh>
  ),
  livre: () => (
    <group>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 0.84, 6.6]} />
        <meshStandardMaterial {...repeter(tranche(), 1, 1)} />
      </mesh>
      {[0.04, 0.96].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.9, 0.08, 6.9]} />
          <meshPhysicalMaterial color="#1f5fa8" roughness={0.45} clearcoat={0.3} />
        </mesh>
      ))}
      <mesh position={[-2.42, 0.5, 0]} castShadow>
        <boxGeometry args={[0.08, 1, 6.9]} />
        <meshPhysicalMaterial color="#1a4f8d" roughness={0.45} clearcoat={0.3} />
      </mesh>
    </group>
  ),
  poule: () => (
    <group scale={1 / 0.4}>
      <Poule />
    </group>
  ),
  eleve: () => (
    <Habitant qui="enfant" allure={1} pose="debout" rotation={[0, -Math.PI / 2, 0]} taille={1 / TAILLE_ENFANT} />
  ),
  baobab: () => (
    <Unitaire>
      <Baobab />
    </Unitaire>
  ),
  minaret: () => <Minaret />,
  kilimandjaro: () => <Montagne />,
};
const LARGE = { grain: 0.5, livre: 3, poule: 0.5, eleve: 0.3, baobab: 0.55, minaret: 0.12, kilimandjaro: 1.1 };

function Pliage({ p, r }) {
  const e = r.epaisseur;
  const zoom = useRef(Math.log(echelle(e)));
  const haut = useRef(Math.log(e));
  const pile = useRef();
  const groupes = useRef({});
  const terre = useRef();
  const lieu = e < 0.32 ? 'table' : e < 40000 ? 'dehors' : 'espace';
  const papier = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(tranche(), 1, 1), roughness: 0.95 }), []);
  const dessus = useMemo(() => new THREE.MeshStandardMaterial({ color: '#fbfaf4', roughness: 0.9 }), []);
  // Repères visibles : ni trop petits, ni plus de deux fois et demie la pile.
  const visibles = P.REPERES.filter((x) => (e < 0.02 ? x.h <= 0.03 : x.h <= e * 2.6) && x.h * echelle(e) > 0.045 && (lieu !== 'table' || x.h < 0.5) && (lieu !== 'espace' || x.h > 1000)).slice(-3);
  const cote = Math.max(0.3 / 2 ** Math.floor(p.plis / 2) > 0.02 ? 0.3 / 2 ** Math.min(3, Math.floor(p.plis / 2)) : 0, 0.0375);
  useAnime((_, dt) => {
    const vers = (ref, but) => (ref.current += (but - ref.current) * Math.min(1, dt * 3.5));
    vers(haut, Math.log(e));
    // L'échelle suit l'épaisseur affichée, pour que la pile reste dans l'image.
    zoom.current = Math.log(echelle(Math.exp(haut.current)));
    const s = Math.exp(zoom.current);
    const h = Math.exp(haut.current) * s;
    if (pile.current) {
      const l = Math.max(cote * s, 0.26);
      pile.current.scale.set(l, Math.max(h, 0.004), l * 0.72);
      papier.map.repeat.y = papier.normalMap.repeat.y = Math.min(12, Math.max(0.05, h * 4));
    }
    let [g, d] = [Math.max(cote * s, 0.26) / 2 + 0.3, Math.max(cote * s, 0.26) / 2 + 0.3];
    visibles.forEach((x, i) => {
      const o = groupes.current[x.id];
      if (!o) return;
      const k = x.h * s;
      const l = (LARGE[x.id] ?? 0.4) * k;
      const auSol = x.h < 6000;
      o.position.y = auSol ? 0 : k;
      if (i % 2) {
        o.position.x = d + l;
        d += 2 * l + 0.35;
      } else {
        o.position.x = -(g + l);
        g += 2 * l + 0.35;
      }
      if (x.id === 'kilimandjaro') o.position.z = -2.4 * k;
      if (o.children[0]) o.children[0].scale.setScalar(auSol ? k : x.id === 'lune' ? Math.max(0.12, 1737000 * s) : 0.75);
    });
    if (terre.current) {
      const R = RAYON_TERRE * s;
      terre.current.scale.setScalar(R);
      terre.current.position.y = -R;
    }
  });
  return (
    <>
      {lieu === 'table' && (
        <>
          <Laboratoire table={[8, 5]} etendueOmbres={5} soleil={[-0.5, 0.85, 0.3]} />
          <Crayon position={[2.1, 0.04, 1.2]} rotation={[0, 0.4, 0]} couleur="#17823b" />
        </>
      )}
      {lieu === 'dehors' && <Exterieur etendueOmbres={7} soleil={[-0.5, 0.6, 0.6]} horizon={e < 60} sol="savane" />}
      {lieu === 'espace' && <Espace terre={terre} />}
      <mesh ref={pile} material={[papier, papier, dessus, dessus, papier, papier]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} onUpdate={(g) => !g.userData.pose && g.translate(0, 0.5, 0) && (g.userData.pose = true)} />
      </mesh>
      <Etiquette position={[0, Math.max(0.25, e * echelle(e)) + 0.32, 0]} variante="fg-aire">
        {`${p.plis} pli${p.plis > 1 ? 's' : ''} : ${P.longueur(e)}`}
      </Etiquette>
      {visibles.map((x) => {
        const Modele = MODELES[x.id];
        const k = x.h * echelle(e);
        return (
          <group
            key={x.id}
            ref={(o) => {
              if (o) groupes.current[x.id] = o;
              else delete groupes.current[x.id];
            }}
          >
            <group>
              {Modele ? <Modele /> : x.id === 'avion' ? <Avion /> : x.id === 'station' ? <StationSpatiale rotation={[0.3, 0.4, 0]} /> : (
                <mesh>
                  <sphereGeometry args={[1, 40, 24]} />
                  <meshStandardMaterial {...luneTex()} />
                </mesh>
              )}
            </group>
            <Etiquette position={[0, x.h < 6000 ? k + 0.22 : 0.42, 0]} variante="fg-mesure">{`${x.nom} : ${P.longueur(x.h)}`}</Etiquette>
          </group>
        );
      })}
    </>
  );
}

function Espace({ terre }) {
  const etoiles = useMemo(() => {
    const h = alea(12);
    const v = [];
    for (let i = 0; i < 1600; i++) v.push(...new THREE.Vector3(h() - 0.5, h() - 0.5, h() - 0.5).normalize().multiplyScalar(300).toArray());
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    return g;
  }, []);
  return (
    <>
      <color attach="background" args={['#050a18']} />
      <points geometry={etoiles}>
        <pointsMaterial color="#ffffff" size={1.1} sizeAttenuation={false} />
      </points>
      <directionalLight position={[-6, 6, 8]} intensity={3.2} />
      <ambientLight intensity={0.35} />
      <mesh ref={terre} rotation={[0.2, 0.4, 1.35]}>
        <sphereGeometry args={[1, 160, 100]} />
        <meshStandardMaterial {...terreTex()} />
      </mesh>
    </>
  );
}

// ——— Cadrages ————————————————————————————————————————————————————————————————————————————————————

const cadre = (d, y, yc, x = 0) => (aspect) => {
  const k = aspect > 0.95 ? 1 : 0.95 / aspect;
  return { position: [x, y * k, d * k], cible: [x - 0.35, yc, 0] };
};
const CADRAGES = { arbre: cadre(8.4, 3.2, 2.1), aires: cadre(5.3, 3.5, 0.35, 0), pliage: cadre(7.6, 3, 1.3) };
const LABELS = { arbre: 'Arbre de multiplication : chaque branche se divise', aires: 'Dalle carrée et cuve cubique à côté d’un mètre', pliage: 'Pile de papier plié comparée à des grandeurs connues' };

export default function Scene3D({ store, api }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  return (
    <SceneSVT key={p.station} api={api} cadrage={CADRAGES[p.station]} label={LABELS[p.station]} controles={{ min: 1.2, max: 26, polaire: 1.5 }} exposition={0.98}>
      {p.station === 'arbre' ? <Arbre p={p} /> : p.station === 'aires' ? <Aires p={p} r={r} /> : <Pliage p={p} r={r} />}
    </SceneSVT>
  );
}
