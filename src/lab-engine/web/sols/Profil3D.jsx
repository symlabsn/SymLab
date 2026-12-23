'use client';
// Trois blocs de sol coupés dans leur milieu : dior sous le mil, hollaldé fendillé après le riz, terre
// noire des Niayes sous les salades. On touche les couches ; l'eau et l'humus se montrent en couleurs.
import { useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { SOLS } from '@/lab-engine/models/sols/modele';
import { Suiveur } from '../anatomie/pieces';
import { FondFlou } from '../respiration/decors';
import { peindre } from '../respiration/flux3d';
import { Exterieur, avecVent } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3, lisse } from '../svt3d/bruit';
import { VerDeTerre } from '../svt3d/especes';
import { mergeSimple } from '../svt3d/faune';
import { geoPiedMil } from '../svt3d/ferme';
import { Herbes } from '../svt3d/flore';
import { bosseler, feuille, terrain } from '../svt3d/geometrie';
import { sol, solCraquele } from '../svt3d/textures';
import { CM, Monolithe, Ruban, geoRacines } from './monolithe';

export const L = 6;
export const P = 3.6;
const ZF = P / 2;
export const cadrageProfil = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 18.4 * (etroit ? 0.95 / aspect : 1);
  const cible = [etroit ? d * 0.035 : -0.35, -2.75 - (aspect < 0.9 ? d * 0.045 : 0), 0];
  return { position: [cible[0] + d * 0.34, cible[1] + d * 0.23, d * 0.92], cible };
};
export const LIMITES_PROFIL = { min: 2, max: 32, polaire: 1.6 };

const RELIEFS = {
  // Billons du champ de mil, plaques d'argile, planches de maraîchage.
  dior: (x, z) => 0.05 * Math.sin(x * 3.4 + 0.4 * fbm2(z, 1)) + 0.12 * fbm2(x * 0.8, z * 0.8),
  hollalde: (x, z) => 0.07 * fbm2(x * 0.7 + 5, z * 0.7),
  niayes: (x, z) => 0.1 * lisse(1.55, 1.25, Math.abs(z + 0.1)) + 0.07 * fbm2(x * 1.6, z * 1.6 + 3),
};
const FOND = { dior: 'mil', hollalde: 'mare', niayes: 'jardin' };
const GRAIN = { dior: 1, hollalde: 0.25, niayes: 0.8 };
const MATIERE = {
  'dior-1': {}, 'dior-2': {}, 'dior-3': {},
  'hollalde-1': { argile: 0.95 }, 'hollalde-2': { argile: 0.8, film: 0.25 }, 'hollalde-3': { argile: 0.35, film: 0.2 },
  'niayes-1': { film: 0.12 }, 'niayes-2': { film: 0.3 }, 'niayes-3': { film: 0.5 },
};
const COUCHES = Object.fromEntries(Object.values(SOLS).map((s) => [s.id, s.horizons.map((h) => ({ ...h, ...MATIERE[h.id] }))]));

/** Salade : feuilles cloquées en rosette, plus serrées et plus claires au centre. Diamètre ≈ 1,3. */
function geoSalade(graine) {
  const r = alea(graine);
  const gs = [];
  for (let i = 0; i < 26; i++) {
    const t = i / 25; // 0 : dehors, 1 : cœur
    const g = feuille({ longueur: 0.72 - 0.36 * t, largeur: 0.62 - 0.26 * t, forme: 'ovale', courbure: 0.25 - 0.75 * t, pli: 0.3, ondulation: 0.16, segL: 12, segW: 10 });
    const c = new THREE.Color('#3f7d22').lerp(new THREE.Color('#c6dc74'), t ** 0.8 * 0.85);
    peindre(g, (x, y, z) => c.clone().lerp(new THREE.Color('#dfeaa6'), 0.4 * lisse(0.05, 0, Math.abs(x)) + 0.25 * fbm3(x * 9, y * 9, z * 9)));
    g.rotateX(-0.12 - 0.95 * t - 0.1 * r()).rotateY(i * 2.4 + r() * 0.3).translate(0, 0.05 + 0.1 * t, 0);
    gs.push(g);
  }
  return mergeSimple(gs);
}
/** Tas de chaume laissé par la récolte du riz. */
const TOUFFES = (() => {
  const r = alea(12);
  return Array.from({ length: 17 }, (_, i) => [-2.6 + (i % 6) * 1.02 + (r() - 0.5) * 0.3, -1.35 + Math.floor(i / 6) * 1.0 + (r() - 0.5) * 0.25]);
})();
const zoneRiz = (r) => {
  const [x, z] = TOUFFES[Math.floor(r() * TOUFFES.length)];
  const a = r() * 6.28;
  const k = Math.sqrt(r()) * 0.17;
  return [x + Math.cos(a) * k, Math.min(ZF - 0.05, z + Math.sin(a) * k)];
};

function Mil() {
  const g = useMemo(() => {
    const v = [];
    [[-1.9, 0.9], [0.1, 1.1], [2.0, 0.8], [-1.0, -0.8], [1.1, -0.9]].forEach(([x, z], i) => {
      const p = geoPiedMil({ graine: 40 + i, hauteur: 0.62 + 0.06 * (i % 3), semaine: 5, vigueur: 0.5, stress: 0.05 });
      v.push(p.vegetatif.scale(4.6, 4.6, 4.6).rotateY(i * 1.7).translate(x, -0.02, z));
    });
    return { v: mergeSimple(v), r: geoRacines([[-1.9, 118, 15, 0.024], [0.1, 135, 17, 0.026], [2.0, 112, 14, 0.024]], ZF, 5, L / 2 - 0.08) };
  }, []);
  const m = useMemo(() => avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.72 }), 0.08, 'mil-profil'), []);
  useEffect(() => () => [g.v, g.r, m].forEach((x) => x.dispose()), [g, m]);
  return (
    <>
      <mesh geometry={g.v} material={m} castShadow receiveShadow />
      <mesh geometry={g.r} castShadow>
        <meshStandardMaterial color="#e2c998" roughness={0.75} />
      </mesh>
    </>
  );
}
function Riz() {
  const g = useMemo(() => geoRacines(TOUFFES.filter(([, z]) => z > 0.5).map(([x]) => [x, 26, 13, 0.012]), ZF, 7), []);
  useEffect(() => () => g.dispose(), [g]);
  return (
    <>
      <Herbes zone={zoneRiz} nombre={1500} hauteur={[0.5, 1.15]} teintes={['#d9c27a', '#c8ab5e', '#e3d49a', '#a9a552']} graine={3} sol={RELIEFS.hollalde} largeur={0.03} />
      <mesh geometry={g} castShadow>
        <meshStandardMaterial color="#cbb083" roughness={0.8} />
      </mesh>
    </>
  );
}
function Maraichage() {
  const g = useMemo(() => {
    const s = [];
    [[-2.0, 0.85], [-0.1, 1.0], [1.85, 0.85], [-1.1, -0.75], [0.9, -0.7], [2.4, -0.9], [-2.6, -0.9]].forEach(([x, z], i) => s.push(geoSalade(i + 1).scale(0.98 + 0.1 * (i % 3), 1, 0.98 + 0.1 * (i % 3)).rotateY(i).translate(x, 0.08, z)));
    // Galerie du ver, creusée dans la couche noire.
    return { s: mergeSimple(s), r: geoRacines([[-2.0, 32, 13, 0.017], [-0.1, 36, 15, 0.018], [1.85, 30, 13, 0.017]], ZF, 9), t: bosseler(new THREE.SphereGeometry(1, 40, 20), 0.12, 3, 4).scale(0.72, 0.17, 0.09) };
  }, []);
  useEffect(() => () => Object.values(g).forEach((x) => x.dispose()), [g]);
  return (
    <>
      <mesh geometry={g.s} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors side={THREE.DoubleSide} roughness={0.45} clearcoat={0.25} emissive="#5b8a24" emissiveIntensity={0.1} />
      </mesh>
      <mesh geometry={g.r} castShadow>
        <meshStandardMaterial color="#e9dcc0" roughness={0.7} />
      </mesh>
      {[[1.0, -1.35, 0.25, 1], [-1.35, -1.75, -0.4, 0.85]].map(([x, y, a, e], i) => (
        <group key={i} position={[x, y, ZF + 0.01]} rotation={[0, 0, a]} scale={e}>
          <mesh geometry={g.t}>
            <meshStandardMaterial color="#0e0905" roughness={1} />
          </mesh>
          <VerDeTerre position={[0, -0.02, 0.09]} rotation={[Math.PI / 2, 0, 0]} scale={7.5} />
        </group>
      ))}
    </>
  );
}
const PLANTES = { dior: Mil, hollalde: Riz, niayes: Maraichage };
const LIEUX = { racines: { dior: [0.35, -2.4], hollalde: [-0.4, -0.75], niayes: [-2.0, -1.0] }, fente: { hollalde: [1.35, -0.6] }, ver: { niayes: [1.15, -1.3] }, nappe: { niayes: [1.9, -6.6] } };

export default function Profil3D({ s, actions, choisi, calque }) {
  const { size } = useThree();
  const id = s.sol;
  const relief = RELIEFS[id];
  const dessus = useMemo(() => {
    const g = terrain({ l: L, p: P, seg: 90, relief, repetition: id === 'hollalde' ? 0.9 : 1.6 });
    g.translate(0, 0.004, 0);
    return g;
  }, [relief, id]);
  useEffect(() => () => dessus.dispose(), [dessus]);
  const mat = useMemo(() => (id === 'hollalde' ? new THREE.MeshStandardMaterial({ ...solCraquele(), color: '#8a7a6c', roughness: 0.95, normalScale: new THREE.Vector2(1.6, 1.6) }) : new THREE.MeshStandardMaterial({ ...sol(id === 'niayes' ? 'terreau' : 'savane'), color: id === 'niayes' ? '#a59a90' : '#dccbb0', roughness: 0.97 })), [id]);
  useEffect(() => () => mat.dispose(), [mat]);
  const horizons = SOLS[id].horizons;
  const ids = useMemo(() => {
    const autres = Object.keys(LIEUX).filter((k) => LIEUX[k][id]);
    // Sur téléphone, les couches d'abord : les détails restent dans les réglages.
    return size.width >= 600 ? [...horizons.map((h) => h.id), ...autres] : [...horizons.map((h) => h.id), ...autres.filter((x) => x === choisi || autres.length < 2)];
  }, [id, horizons, size.width, choisi]);
  const ancre = useCallback(
    (k, _oeil, sortie) => {
      const h = horizons.find((x) => x.id === k);
      if (h) sortie.set(-2.0, (-(h.de + h.a) / 2) * CM, ZF + 0.05);
      else if (LIEUX[k]?.[id]) sortie.set(...LIEUX[k][id], ZF + 0.1);
      else return false;
      return true;
    },
    [horizons, id],
  );
  const Plantes = PLANTES[id];
  const h = horizons.find((x) => x.id === choisi) ?? null;
  return (
    <>
      <Exterieur soleil={[-0.42, 0.78, 0.72]} etendueOmbres={9} cible={[0, -3, 0]} intensite={3.3} solVisible={false} horizon={false} />
      <FondFlou nom={FOND[id]} y={-6} />
      <Monolithe
        l={L}
        p={P}
        relief={relief}
        couches={COUCHES[id]}
        vue={s.vue}
        choisi={h}
        fentes={id === 'hollalde' ? 58 : 0}
        nappe={id === 'niayes' ? 100 : 0}
        grain={GRAIN[id]}
        graine={{ dior: 1, hollalde: 2, niayes: 3 }[id]}
        dessus={dessus}
        matDessus={mat}
        onProfondeur={(cm) => actions.legende((horizons.find((x) => cm < x.a) ?? horizons.at(-1)).id)}
      />
      <Plantes key={`p-${id}`} />
      <Ruban position={[2.62, 0.02, ZF + 0.12]} />
      <Suiveur key={`l-${id}`} calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
