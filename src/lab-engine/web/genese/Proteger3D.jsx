'use client';
// Un champ de mil en pente, vu en maquette : chaque saison des pluies emporte un peu de terre. La paille, les
// cordons de pierres, les arbres et le compost la retiennent. Le piquet montre la surface d'origine.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CHAMP } from '@/lab-engine/models/genese/modele';
import { useLiberer, useVers } from '../fougere/pieces';
import { FondFlou } from '../respiration/decors';
import { CM, Monolithe, geoDessus } from '../sols/monolithe';
import { Exterieur } from '../svt3d/Ambiance';
import { alea, clamp, fbm2 } from '../svt3d/bruit';
import { mergeSimple } from '../svt3d/faune';
import { TasCompost, geoPiedMil } from '../svt3d/ferme';
import { Neem } from '../svt3d/flore';
import { rocher } from '../svt3d/geometrie';
import { sol } from '../svt3d/textures';
import { PIERRE, Pluie, Ruissellement } from './pieces';

const [L, P, PROF] = [8.4, 4.4, 100];
const PENTE = 0.08;
const relief = (x, z) => -x * PENTE + 0.03 * fbm2(x * 1.1, z * 1.1 + 2);
const CORDONS = [-1.9, 0.7, 3.2];
const KADS = [[-3.1, -1.0, 0.44], [-0.5, -1.3, 0.38], [2.1, -1.1, 0.41]];
const sombre = new THREE.Color('#33220f');
const pale = new THREE.Color('#a07a4a');
export const cadrageProteger = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 17 * (etroit ? 0.98 / aspect : 1);
  const cible = [etroit ? d * 0.035 : 0.45, -0.9 - (aspect < 0.9 ? d * 0.08 : 1.0), 0];
  return { position: [cible[0] - d * 0.16, cible[1] + d * 0.42, d * 0.89], cible };
};
export const LIMITES_PROTEGER = { min: 2, max: 34, polaire: 1.55 };

function geoPaille() {
  const r = alea(9);
  const n = 1500;
  const g = [];
  const q = new THREE.BoxGeometry(1, 0.012, 0.02);
  const T = ['#e2c878', '#cbab58', '#f0dc9c', '#b99848'].map((c) => new THREE.Color(c));
  for (let i = 0; i < n; i++) {
    const [x, z] = [(r() - 0.5) * (L - 0.3), (r() - 0.5) * (P - 0.3)];
    const b = q.clone().scale(0.16 + r() * 0.22, 1, 1).rotateZ((r() - 0.5) * 0.35).rotateY(r() * 6.28).translate(x, relief(x, z) + 0.02 + r() * 0.03, z);
    const c = T[i % 4];
    b.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: b.attributes.position.count }, () => [c.r, c.g, c.b]).flat(), 3));
    g.push(b);
  }
  return mergeSimple(g);
}
function geoCordons() {
  const r = alea(21);
  const g = [];
  for (const X of CORDONS)
    for (let k = 0; k < 74; k++) {
      const z = -P / 2 + 0.12 + (k / 73) * (P - 0.24);
      const x = X + 0.12 * Math.sin(z * 1.2) + (r() - 0.5) * 0.16;
      g.push(rocher(0.09 + r() * 0.07, k + X * 10, { detail: 2, aplati: 0.8 }).rotateY(r() * 6).translate(x, relief(x, z) + (k % 3 === 0 ? 0.13 : 0.03), z));
    }
  return mergeSimple(g);
}
/** Terre arrêtée au-dessus de chaque cordon. */
function geoDepots() {
  const g = CORDONS.map((X) => {
    const q = new THREE.PlaneGeometry(1.1, P - 0.02, 24, 30).rotateX(-Math.PI / 2);
    const p = q.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = X - 0.55 + p.getX(i) + 0.0;
      const t = clamp((p.getX(i) + 0.55) / 1.1);
      const z = p.getZ(i);
      p.setXYZ(i, x + 0.12 * Math.sin(z * 1.2), relief(x, z) - 0.012 + 0.15 * t ** 1.6 * (1 - 0.35 * clamp((t - 0.92) / 0.08)), z);
    }
    q.computeVertexNormals();
    return q;
  });
  return mergeSimple(g);
}
/** Champ de mil : la taille des pieds suit l'humus et la terre qui reste. */
function Mil({ vigueur }) {
  const palier = Math.round(vigueur * 6) / 6;
  const g = useMemo(() => [1, 2, 3].map((graine) => geoPiedMil({ graine, hauteur: 0.35 + 0.95 * palier, semaine: 11, vigueur: 0.15 + 0.8 * palier, stress: 0.5 * (1 - palier), epi: 0.15 + 0.7 * palier })), [palier]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75 }), []);
  const pieds = useMemo(() => {
    const r = alea(4);
    const l = [];
    for (let i = 0; i < 15; i++)
      for (let j = 0; j < 7; j++) {
        const [x, z] = [-L / 2 + 0.4 + (i / 14) * (L - 0.8) + (r() - 0.5) * 0.12, -P / 2 + 0.35 + (j / 6) * (P - 0.7) + (r() - 0.5) * 0.12];
        if (CORDONS.some((c) => Math.abs(x - c) < 0.24)) continue;
        l.push([x, relief(x, z), z, r() * 6.28, 0.85 + r() * 0.3, Math.floor(r() * 3)]);
      }
    return l;
  }, []);
  return pieds.map(([x, y, z, a, e, k], i) => {
    const m = g[k];
    if (!m) return null;
    const parts = m.isBufferGeometry ? [m] : Object.values(m).filter((q) => q?.isBufferGeometry);
    return (
      <group key={i} position={[x, y, z]} rotation={[0, a, 0]} scale={e}>
        {parts.map((q, n) => (
          <mesh key={n} geometry={q} material={mat} castShadow receiveShadow />
        ))}
      </group>
    );
  });
}
/** Kad (Faidherbia albida) : il apparaît, puis grandit avec les années. */
function Kad({ taille, a, ...props }) {
  const ref = useRef();
  useVers(taille, 2.4, (v) => {
    if (!ref.current) return;
    ref.current.visible = v > 0.01;
    ref.current.scale.setScalar(Math.max(0.001, v));
  });
  return (
    <group {...props}>
      <group ref={ref} rotation={[0, a, 0]}>
        <Neem graine={6} densite={0.7} />
      </group>
    </group>
  );
}
export default function Proteger3D({ g, res }) {
  const a = (id) => g.pratiques.includes(id);
  const geo = useMemo(() => ({ dessus: geoDessus({ l: L, p: P, relief }), paille: geoPaille(), cordons: geoCordons(), depots: geoDepots() }), []);
  useLiberer(geo);
  const pose = useRef();
  const depot = useRef();
  const mat = useRef(null);
  const vif = useRef({ perdu: 0, humus: 4 });
  const animer = useMemo(() => {
    let dernier = '';
    return (m) => {
      mat.current = m;
      const v = vif.current;
      const cle = `${v.perdu.toFixed(3)}-${v.humus.toFixed(3)}`;
      if (cle === dernier) return false;
      dernier = cle;
      const c = `#${pale.clone().lerp(sombre, clamp(v.humus / 5)).getHexString()}`;
      m.peindre(
        [
          { de: 0, a: CHAMP.sombre, couleur: c, cailloux: 0.02 },
          { de: CHAMP.sombre, a: CHAMP.epaisseur, couleur: '#9a5230', argile: 0.3, cailloux: 0.05 },
          { de: CHAMP.epaisseur, a: 82, couleur: '#a2835d', roche: 0.55, cailloux: 0.25 },
          { de: 82, a: PROF, couleur: '#8d857c', roche: 1 },
        ],
        'naturel',
        6,
      );
      m.u.uPerdu.value = v.perdu;
      return false;
    };
  }, []);
  useVers(res.champ.perdu, 2.4, (v) => {
    vif.current.perdu = v;
    if (pose.current) pose.current.position.y = -v * CM;
  });
  useVers(res.champ.humus, 2.4, (v) => void (vif.current.humus = v));
  const cordons = a('cordons');
  useVers(cordons ? Math.min(1, 0.15 + g.annees / 45) : 0, 2.4, (v) => {
    if (!depot.current) return;
    depot.current.visible = v > 0.02;
    depot.current.scale.y = Math.max(0.01, v);
  });
  const tex = useMemo(() => ({ pierre: sol('laterite'), terre: sol('savane') }), []);
  const force = Math.min(1, (g.pratiques.length ? (res.champ.perdu / Math.max(0.01, g.annees)) / 0.3 : 1) || 1);
  const intensite = g.annees === 0 && g.pratiques.length ? g.pratiques.reduce((t, p) => t * { paille: 0.35, cordons: 0.45, arbres: 0.6, compost: 0.85 }[p], 1) : force;
  const vigueur = clamp(res.champ.humus / 5) * clamp(res.champ.epaisseur / 45);
  return (
    <>
      <Exterieur soleil={[-0.42, 0.78, 0.72]} etendueOmbres={9} cible={[0, -1, 0]} intensite={3.2} solVisible={false} horizon={false} />
      <FondFlou nom="mil" y={-5} />
      <Monolithe l={L} p={P} prof={PROF} relief={relief} pierre={PIERRE} graine={9} amplitude={12} dessus={geo.dessus} animer={animer} />
      <group ref={pose}>
        <Mil vigueur={vigueur} />
        {a('paille') && (
          <mesh geometry={geo.paille} receiveShadow castShadow>
            <meshStandardMaterial vertexColors roughness={0.85} />
          </mesh>
        )}
        {cordons && (
          <mesh geometry={geo.cordons} receiveShadow castShadow>
            <meshStandardMaterial {...tex.pierre} color="#d9b08c" roughness={0.9} />
          </mesh>
        )}
        <mesh ref={depot} geometry={geo.depots} receiveShadow>
          <meshStandardMaterial {...tex.terre} color="#9a734a" roughness={1} />
        </mesh>
        {a('compost') && [[-2.9, 1.35], [-0.5, 1.5], [2, 1.35]].map(([x, z]) => <TasCompost key={x} rayon={0.42} position={[x, relief(x, z) - 0.01, z]} />)}
        {KADS.map(([x, z, e], i) => (
          <Kad key={i} position={[x, relief(x, z), z]} a={i * 1.7} taille={a('arbres') ? e * (0.55 + 0.45 * Math.min(1, g.annees / 30)) : 0} />
        ))}
      </group>
      <Pluie force={0.55} l={L} p={P} relief={relief} haut={4} />
      <Ruissellement force={() => intensite} relief={relief} l={L} p={P} baisse={() => vif.current.perdu * CM} couleur="#4d3219" />
      {/* Piquet gradué : le trait rouge marque la surface de départ. */}
      <group position={[-L / 2 + 0.75, 0, P / 2 + 0.14]}>
        <mesh position={[0, relief(-L / 2 + 0.75, P / 2) - 0.9, 0]} castShadow>
          <boxGeometry args={[0.13, 3.4, 0.09]} />
          <meshStandardMaterial color="#f7f4ea" roughness={0.5} />
        </mesh>
        {Array.from({ length: 13 }, (_, i) => (
          <mesh key={i} position={[0, relief(-L / 2 + 0.75, P / 2) - i * 5 * CM, 0.05]}>
            <boxGeometry args={[i % 2 ? 0.07 : 0.131, 0.018, 0.012]} />
            <meshStandardMaterial color="#1b1b1b" />
          </mesh>
        ))}
        <mesh position={[0.36, relief(-L / 2 + 0.75, P / 2), 0.03]}>
          <boxGeometry args={[0.95, 0.055, 0.12]} />
          <meshStandardMaterial color="#d42a1c" roughness={0.5} emissive="#d42a1c" emissiveIntensity={0.25} />
        </mesh>
      </group>
    </>
  );
}
