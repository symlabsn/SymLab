'use client';
// Développement du criquet : grand terrarium de laboratoire dont la vitre montre le sol en coupe. Ponte,
// œufs dans le sol, larves qui muent et laissent leur ancienne cuticule, adulte ailé.
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TAILLES_CRIQUET, etatCriquet, structuresVisibles } from '@/lab-engine/models/reproduction/modele';
import { peindre } from '../respiration/flux3d';
import { useDouce } from '../nutrition/Effets3D';
import { Etiquette, Laboratoire } from '../svt3d/Ambiance';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { alea, fbm2, fbm3 } from '../svt3d/bruit';
import { Criquet } from '../svt3d/especes';
import { mergeSimple, tube } from '../svt3d/faune';
import { useAfficheur } from '../svt3d/ferme';
import { Herbes } from '../svt3d/flore';
import { rocher } from '../svt3d/geometrie';
import { Cailloux, Pierre } from '../svt3d/objets';
import { ecorce, repeter, sol } from '../svt3d/textures';
import { Cable, LampeBureau, useVerre } from '../svt3d/verrerie';
import { Doux, Legendes } from './outils3d';

// 1 unité = 10 cm ; y = 0 : surface du sol.
const K = 10;
const L = 4.2;
const P = 1.9;
const FOND = -1.5;
const DEVANT = P / 2 - 0.04;
const XP = -0.35;
const HAUT = 2.2;
const relief = (x, z) => (fbm2(x * 1.3 + 5, z * 1.3, { octaves: 3 }) - 0.5) * 0.09;

const PLACE = [0.42, 0.115, 0.42];
export const cadrageTerrarium = (e) => (aspect) => {
  const etroit = aspect < 0.95;
  const f = etroit ? 0.95 / aspect : Math.max(1, 1.12 / aspect);
  const v = (c, d, haut) => ({ cible: [c[0] + d * (etroit ? 0.04 : 0), c[1] - d * 0.075, c[2]], position: [c[0] + d * 0.05, c[1] + d * haut, c[2] + d * 0.97] });
  if (e.phase === 'oeuf' && e.part < 0.12) return v([XP + 0.12, -0.3, 0.7], 2.9 * f, 0.14);
  if (e.phase === 'oeuf' || e.phase === 'arrete') return v([XP + 0.03, -0.82, DEVANT], 1.7 * f, 0.1);
  if (e.phase === 'adulte') return v([PLACE[0] + 0.02, 0.3, 0.4], 2.0 * f, 0.26);
  const t = TAILLES_CRIQUET[e.larve - 1] / 100;
  return v([PLACE[0] + 0.02, PLACE[1] + t * 0.35, PLACE[2]], (0.72 + t * 2.7) * f, 0.34);
};
export const LIMITES_TERRARIUM = { min: 0.45, max: 9, polaire: 1.6 };

function Terre() {
  const { geo, mat } = useMemo(() => {
    const g = new THREE.BoxGeometry(L - 0.06, -FOND, P - 0.06, 110, 48, 40);
    g.translate(0, FOND / 2, 0);
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    const n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const nz = Math.abs(n.getZ(i)) > 0.5;
      const ny = Math.abs(n.getY(i)) > 0.5;
      uv.setXY(i, nz ? x : ny ? x : z, nz ? y : ny ? z : y);
      if (y > -0.001) p.setY(i, relief(x, z));
    }
    g.computeVertexNormals();
    peindre(g, (x, y, z) => {
      // Sable sec et clair en haut, humide et plus sombre dessous.
      const h = THREE.MathUtils.smoothstep(-y + (fbm3(x * 2.2, y * 2.2, z * 2.2) - 0.5) * 0.3, 0.16, 0.55);
      const c = new THREE.Color('#ffffff').lerp(new THREE.Color('#9a7250'), h);
      return c.multiplyScalar(0.86 + 0.28 * fbm3(x * 7, y * 7 + 3, z * 7));
    });
    return { geo: g, mat: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 0.7), vertexColors: true, roughness: 0.96 }) };
  }, []);
  // Gravier, racines et débris visibles contre la vitre.
  const coupe = useMemo(() => {
    const r = alea(12);
    const gs = [];
    for (let i = 0; i < 90; i++) {
      const x = (r() - 0.5) * (L - 0.3);
      const y = -0.12 - r() * 1.3;
      if (Math.abs(x - XP) < 0.2 && y > -1.2) continue;
      const g = rocher(0.012 + r() ** 3 * 0.05, i, { detail: 1 });
      g.translate(x, y, DEVANT - 0.012);
      const t = new THREE.Color(['#a98a63', '#c9b08a', '#7d5c40', '#8f7a62'][i % 4]);
      gs.push(peindre(g, () => t));
    }
    for (let i = 0; i < 34; i++) {
      const x0 = [-1.5, -1.1, 1.05, 1.5, 1.75][i % 5] + (r() - 0.5) * 0.14;
      let x = x0;
      const a = (r() - 0.5) * 1.1;
      const pts = [];
      const l = 0.35 + r() * 0.65;
      for (let k = 0; k <= 10; k++) {
        x += a * l * 0.08 + (r() - 0.5) * 0.03;
        pts.push([x, -0.01 - (l * k) / 10, DEVANT - 0.004]);
      }
      gs.push(peindre(tube(pts, 0.0062, 0.0014, 5, 24), () => new THREE.Color('#e8dcc0')));
    }
    return mergeSimple(gs);
  }, []);
  return (
    <>
      <mesh geometry={geo} material={mat} receiveShadow castShadow />
      <mesh geometry={coupe} castShadow>
        <meshStandardMaterial vertexColors roughness={0.85} />
      </mesh>
    </>
  );
}
function Vitres() {
  const verre = useVerre({ opacite: 0.045, bord: 0.35 });
  const [h, y] = [HAUT - FOND, (HAUT + FOND) / 2];
  const cadre = useMemo(() => {
    const gs = [];
    const b = (l, hh, p, x, yy, z) => {
      const g = new THREE.BoxGeometry(l, hh, p);
      g.translate(x, yy, z);
      gs.push(g);
    };
    for (const yy of [FOND - 0.02, HAUT]) {
      for (const z of [-P / 2, P / 2]) b(L + 0.08, 0.055, 0.055, 0, yy, z);
      for (const x of [-L / 2, L / 2]) b(0.055, 0.055, P + 0.08, x, yy, 0);
    }
    for (const x of [-L / 2, L / 2]) for (const z of [-P / 2, P / 2]) b(0.05, h, 0.05, x, y, z);
    return mergeSimple(gs);
  }, [h, y]);
  return (
    <>
      <mesh geometry={cadre} castShadow>
        <meshStandardMaterial color="#cfd6dd" metalness={0.75} roughness={0.32} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, y, (s * P) / 2]} material={verre} renderOrder={9} raycast={() => null}>
          <planeGeometry args={[L, h]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`c${s}`} position={[(s * L) / 2, y, 0]} rotation={[0, Math.PI / 2, 0]} material={verre} renderOrder={9} raycast={() => null}>
          <planeGeometry args={[P, h]} />
        </mesh>
      ))}
    </>
  );
}

// ——— Ponte ————————————————————————————————————————————————————————————————————————————————————————
/** Axe du trou de ponte : droit puis un peu courbe. */
const axe = (t) => [XP + 0.12 * t * t, -0.02 - 1.08 * t, DEVANT - 0.015];
const NB = 92;
function geoOeufs(gonfle, part) {
  const r = alea(8);
  const gs = [];
  const ton = new THREE.Color('#e9bb4c').lerp(new THREE.Color('#b98246'), Math.min(1, part * 1.2));
  for (let i = 0; i < NB; i++) {
    const t = 0.5 + 0.47 * (i / NB);
    const [x, y, z] = axe(t);
    const a = i * 2.39996;
    const d = 0.062 * Math.sqrt((i % 7) / 6) * (1 + 0.18 * gonfle);
    const g = new THREE.SphereGeometry(1, 12, 10);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) p.setX(k, p.getX(k) + 0.22 * p.getY(k) ** 2);
    g.scale(0.0098 * (1 + 0.42 * gonfle), 0.037 * (1 + 0.22 * gonfle), 0.0098 * (1 + 0.42 * gonfle));
    g.rotateZ(0.42 * Math.cos(a) + 0.12);
    g.rotateX(0.35 * Math.sin(a));
    g.translate(x + Math.cos(a) * d, y, z + Math.abs(Math.sin(a)) * d * 0.7);
    const c = ton.clone().multiplyScalar(0.88 + 0.24 * r());
    gs.push(peindre(g, (_x, yy) => c.clone().lerp(new THREE.Color('#5a3018'), part > 0.55 ? THREE.MathUtils.smoothstep(yy - y, 0.012, 0.03) * (part - 0.55) * 1.7 : 0)));
  }
  return mergeSimple(gs);
}
function Ponte({ part, ponte }) {
  const q = Math.round(part * 12) / 12;
  const oeufs = useMemo(() => geoOeufs(Math.min(1, q * 2), q), [q]);
  useEffect(() => () => oeufs.dispose(), [oeufs]);
  const { trou, mousse } = useMemo(() => {
    const pts = Array.from({ length: 24 }, (_, i) => axe(i / 23));
    const t = tube(pts.map(([x, y, z]) => [x, y, z - 0.055]), 0.075, 0.115, 20, 60);
    const m = tube(Array.from({ length: 16 }, (_, i) => axe((i / 15) * 0.5)), 0.062, 0.074, 18, 50);
    const p = m.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const b = (fbm3(x * 26, y * 26, z * 26) - 0.5) * 0.034;
      const n = m.attributes.normal;
      p.setXYZ(i, x + n.getX(i) * b, y + n.getY(i) * b, z + n.getZ(i) * b);
    }
    m.computeVertexNormals();
    return { trou: t, mousse: m };
  }, []);
  return (
    <>
      <mesh geometry={trou} receiveShadow>
        <meshStandardMaterial color="#5b4029" roughness={1} />
      </mesh>
      {!ponte && (
        <mesh geometry={mousse} castShadow receiveShadow>
          <meshPhysicalMaterial color="#efe3c6" roughness={0.75} sheen={0.6} sheenColor="#ffffff" />
        </mesh>
      )}
      <mesh geometry={oeufs} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors roughness={0.38} clearcoat={0.35} />
      </mesh>
    </>
  );
}

// ——— Larves et adultes ————————————————————————————————————————————————————————————————————————————
const nomLarve = (n) => (n <= 3 ? 'criquet-larve1' : 'criquet-larve5');
const echelle = (n) => (K * TAILLES_CRIQUET[n]) / 55;
/** Ancienne cuticule vide, claire et translucide, accrochée à la tige. */
function Exuvie({ n, ...props }) {
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e9d8ae', roughness: 0.5, transparent: true, opacity: 0.5, side: THREE.DoubleSide, clearcoat: 0.4 }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  const recu = useCallback(
    (m) => {
      if (m) for (const { mesh } of m.peaux) mesh.material = mat;
    },
    [mat],
  );
  return (
    <group {...props}>
      <Criquet nom={nomLarve(n)} scale={echelle(n - 1)} onModele={recu} etat={null} />
    </group>
  );
}
const TIGE = [[0.98, -0.05, 0.12], [0.93, 0.35, 0.16], [0.99, 0.8, 0.12], [0.88, 1.25, 0.18], [0.96, 1.7, 0.1]];
const surTige = (t) => {
  const u = t * (TIGE.length - 1);
  const n = Math.min(TIGE.length - 2, Math.floor(u));
  return TIGE[n].map((v, i) => v + (TIGE[n + 1][i] - v) * (u - n));
};
const AUTRES = [[-0.5, 0.35, 0.6], [-0.05, 0.1, 2.4], [0.1, 0.72, 0.2], [0.85, 0.66, 3.6], [-0.85, 0.55, 1.2], [1.35, 0.5, 2.9], [-1.25, 0.1, 5.2]];
const zoneMil = (r) => {
  const c = [[-1.5, 0.35], [-1.15, -0.4], [1.5, 0.3], [1.72, -0.35], [0.3, -0.6], [-0.4, -0.7]][Math.floor(r() * 6)];
  return [c[0] + (r() - 0.5) * 0.18, c[1] + (r() - 0.5) * 0.18];
};
const zoneGravier = (r) => [(r() - 0.5) * (L - 0.3), (r() - 0.5) * (P - 0.3)];
const VERT = ['#5f8f35', '#7ba544', '#93b552', '#4d7a2c'];

function Decor({ temperature }) {
  const ecran = useAfficheur(`${temperature} °C`, { largeur: 200 });
  const branche = useMemo(() => mergeSimple([tube(TIGE, 0.034, 0.02, 12, 60), tube([surTige(0.45), [1.25, 1.05, 0.05], [1.45, 1.5, 0.0]], 0.02, 0.008, 9, 30), tube([surTige(0.7), [0.62, 1.4, 0.3], [0.42, 1.72, 0.32]], 0.018, 0.007, 9, 30)]), []);
  return (
    <>
      <mesh geometry={branche} castShadow receiveShadow>
        <meshStandardMaterial {...repeter(ecorce('brune'), 2, 6)} color="#b79a78" roughness={0.95} />
      </mesh>
      <Herbes zone={zoneMil} nombre={110} hauteur={[0.45, 1.35]} largeur={0.045} teintes={VERT} graine={7} force={0.02} sol={relief} />
      <Cailloux zone={zoneGravier} nombre={70} taille={[0.008, 0.03]} type="savane" />
      <Pierre rayon={0.15} graine={3} type="basalte" position={[PLACE[0], 0.035, PLACE[2]]} scale={[1.5, 0.75, 1.1]} />
      {/* Sonde de température plantée dans le sol, afficheur sur la paillasse. */}
      <mesh position={[1.62, -0.3, 0.6]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 1.1, 14]} />
        <meshStandardMaterial color="#d5dae0" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[1.62, 0.3, 0.6]} castShadow>
        <cylinderGeometry args={[0.04, 0.034, 0.2, 18]} />
        <meshStandardMaterial color="#b5281f" roughness={0.5} />
      </mesh>
      <Cable de={[1.62, 0.4, 0.6]} vers={[2.55, FOND + 0.22, 0.95]} mou={-0.5} rayon={0.013} />
      <group position={[2.65, FOND + 0.17, 1.15]} rotation={[-0.25, -0.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.78, 0.42, 0.14]} />
          <meshStandardMaterial color="#2b3038" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.02, 0.072]}>
          <planeGeometry args={[0.62, 0.27]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
      </group>
      <LampeBureau intensite={0.8} hauteur={0.98} porte={0.3} position={[-2.75, FOND - 0.04, -0.4]} rotation={[0, 1.35, 0]} scale={4.6} />
    </>
  );
}

const LIEUX = { oeufs: axe(0.78), bouchon: axe(0.22), cuticule: surTige(0.42), moignons: [PLACE[0] - 0.03, PLACE[1] + 0.2, PLACE[2]], ailes: [PLACE[0] - 0.2, PLACE[1] + 0.15, PLACE[2]] };

export default function Terrarium3D({ r, choisi, calque }) {
  const e = etatCriquet(r.jours.criquet, r.sol);
  const enSol = e.phase === 'oeuf' || e.phase === 'arrete';
  const ponte = e.phase === 'oeuf' && e.part < 0.12;
  const doux = useDouce(enSol ? e.part : 1);
  const repere = useRef();
  const ids = useMemo(() => structuresVisibles(r), [r]);
  const n = e.phase === 'adulte' ? 6 : e.larve;
  const nb = [0, 7, 5, 4, 3, 3, 1][n];
  // Position du haut de la pierre : l'insecte suivi y est posé.
  const t = enSol ? 0 : echelle(n - 1);
  const lieux = useMemo(() => ({ ...LIEUX, moignons: [PLACE[0] - 0.006 * t, PLACE[1] + 0.0165 * t, PLACE[2] + 0.002 * t], ailes: [PLACE[0] - 0.02 * t, PLACE[1] + 0.0145 * t, PLACE[2] + 0.003 * t] }), [t]);
  return (
    <>
      <Laboratoire table={[9, 6]} hauteurTable={FOND - 0.05} moderne plateau="verre" soleil={[-0.35, 0.85, 0.5]} etendueOmbres={3.6} />
      <pointLight position={[XP, -0.4, 2.2]} intensity={1.6} distance={4} color="#fff3e0" />
      <group ref={repere}>
        <Vitres />
        <Terre />
        <Decor temperature={r.sol} />
        <Ponte part={enSol ? doux : 1} ponte={ponte} />
        <AnimauxProches>
          {ponte && <Criquet nom="criquet-ponte" position={[XP + 0.15, 0.0, DEVANT + 0.0]} scale={K} />}
          {!enSol && (
            <>
              <Doux position={PLACE} taille={1} key={n > 5 ? 'adulte' : `l${n}`}>
                <Criquet nom={n > 5 ? 'criquet-femelle' : nomLarve(n)} scale={echelle(n - 1)} rotation={[0, 0.25, 0]} />
              </Doux>
              {AUTRES.slice(0, nb - (n > 5 ? 0 : 1)).map(([x, z, a], i) => (
                <Criquet key={`${n > 5}${i}`} nom={n > 5 ? 'criquet' : nomLarve(n)} position={n > 5 ? [-0.55, relief(-0.55, 0.2), 0.2] : [x, relief(x, z), z]} rotation={[0, a, 0]} scale={echelle(n > 5 ? 5 : n - 1) * (n > 5 ? 0.86 : 0.94)} />
              ))}
              {Array.from({ length: Math.min(5, n - 1) }, (_, i) => {
                const p = surTige(0.12 + i * 0.16);
                return <Exuvie key={i} n={i + 1} position={[p[0] - 0.045, p[1], p[2] + 0.03]} rotation={[0, i * 0.5 + 0.2, Math.PI / 2]} />;
              })}
            </>
          )}
        </AnimauxProches>
      </group>
      {ponte && (
        <Etiquette position={[XP + 0.4, 0.42, DEVANT]} variante="cu-tag">
          Femelle qui pond
        </Etiquette>
      )}
      <Legendes calque={calque} repere={repere} lieux={lieux} ids={ids} choisi={choisi} />
    </>
  );
}
