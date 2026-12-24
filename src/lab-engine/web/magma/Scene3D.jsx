'use client';
// Roches magmatiques : soufre fondu, échantillons à la loupe, lames minces, magma qui refroidit, granite altéré.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useStore } from 'zustand';
import { ECHANTILLONS, MILIEUX, T_FUSION, cristallise, composition, dureeExperience, minutes, partChambre, sejourDit, tailleChambre, tailleSoufre, temperatureSoufre, usure } from '@/lab-engine/models/magma/modele';
import { lame } from '@/lab-engine/models/magma/lames';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { bosseler } from '../svt3d/geometrie';
import { Bulle } from '../svt3d/loupe';
import { Microscope } from '../svt3d/microscope';
import { Echantillon, MatiereRoche, VueLame } from '../svt3d/roches-magma';
import { repeter, sol } from '../svt3d/textures';
import { TableTri } from '../svt3d/tri';
import { Cristallisoir, PlaqueChauffante } from '../svt3d/verrerie';
import { EnFusion, Panache } from '../svt3d/volcan';
import { Ecriteau, Moniteur, dessinerGraphe, geoCube, materiauGlace } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { Filet } from '../paillasse/montages';
import { GrandBecher, inox } from '../paillasse/verres';

const cap = (t) => t[0].toUpperCase() + t.slice(1);
const BOULE = new THREE.SphereGeometry(1, 40, 28);
const CUBE = new THREE.BoxGeometry(1, 1, 1);
const melange = (a, b, t) => `#${new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString()}`;

// ——— Soufre
/** Aiguilles qui rayonnent autour de germes ; `l` : longueur finale (rayon du disque = 1) ; u : 0 à 1. */
function Aiguilles({ l, u, n = 900 }) {
  const ref = useRef();
  const lot = useMemo(() => {
    const h = alea(9);
    const c = Math.max(3, Math.min(70, Math.round(2.4 / (l * l + 1e-4))));
    const germes = Array.from({ length: c }, (_, i) => { const [r, a] = [Math.sqrt((i + 0.5) / c) * 0.9, i * 2.4 + 0.7]; return [r * Math.cos(a), r * Math.sin(a), h() * 6]; });
    return Array.from({ length: n }, (_, i) => { const [x, y, a0] = germes[i % c]; const a = a0 + (Math.floor(i / c) / Math.ceil(n / c)) * 6.283 + (h() - 0.5) * 0.12; const k = l * (0.6 + 0.6 * h()); const p = x * Math.cos(a) + y * Math.sin(a); const bord = -p + Math.sqrt(Math.max(0, p * p + 0.93 - x * x - y * y)); return [x, y, a, Math.min(k, bord), h(), h()]; });
  }, [l, n]);
  const vu = useRef(u);
  useAnime((_t, dt) => {
    vu.current += (u - vu.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 6));
    const o = new THREE.Object3D();
    const e = Math.min(0.045, 0.012 + l * 0.022);
    lot.forEach(([x, y, a, L, q, s], i) => { const k = Math.max(1e-4, L * vu.current); o.position.set(x + (Math.cos(a) * k) / 2, y + (Math.sin(a) * k) / 2, 0.01 + 0.05 * q); o.rotation.set(s * 3, 0, a); o.rotation.order = 'ZYX'; o.scale.set(k, e * (0.6 + 0.8 * s) * Math.min(1, vu.current * 6 + 1e-3), e); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  const teintes = useMemo(() => new THREE.InstancedBufferAttribute(new Float32Array(lot.flatMap(([, , , , q]) => { const c = new THREE.Color('#e8b800').lerp(new THREE.Color('#ffe84a'), q); return [c.r, c.g, c.b]; })), 3), [lot]);
  return <instancedMesh key={l} ref={ref} args={[CUBE, undefined, n]} instanceColor={teintes} frustumCulled={false}><meshPhysicalMaterial roughness={0.28} clearcoat={0.7} /></instancedMesh>;
}
const AMBRE = '#d98a16';
function Coupelle({ m, r = 0.42 }) {
  const [u, l] = [cristallise(m.milieu, m.etuve, m.secondes), tailleSoufre(m.milieu, m.etuve)];
  return <group><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]}><circleGeometry args={[r, 48]} /><meshPhysicalMaterial color={melange(AMBRE, l ? '#f3dc4a' : '#c98f2a', u)} roughness={0.2} clearcoat={1} /></mesh>{l > 0 && u > 0.01 && <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]} scale={r}><Aiguilles l={Math.max(0.08, l / 9)} u={u} n={300} /></group>}</group>;
}
const Support = () => <mesh position={[0, 0.02, 0]} castShadow receiveShadow><cylinderGeometry args={[0.5, 0.36, 0.07, 48]} /><meshPhysicalMaterial color="#f5f7f9" roughness={0.22} clearcoat={1} /></mesh>;
function Etuve({ T, actif, children }) {
  return (
    <group>
      {[[0, 0.06, 0, 1.7, 0.12, 1.2], [0, 1.42, 0, 1.7, 0.12, 1.2], [-0.8, 0.74, 0, 0.1, 1.3, 1.2], [0.8, 0.74, 0, 0.1, 1.3, 1.2], [0, 0.74, -0.56, 1.6, 1.3, 0.08]].map(([x, y, z, a, b, c], i) => <mesh key={i} position={[x, y, z]} castShadow receiveShadow><boxGeometry args={[a, b, c]} /><meshStandardMaterial color="#e6eaee" roughness={0.45} /></mesh>)}
      <mesh position={[0, 0.74, -0.51]}><planeGeometry args={[1.5, 1.2]} /><meshStandardMaterial color="#5d666f" emissive="#ff6a1a" emissiveIntensity={actif ? 0.35 : 0.08} roughness={0.5} metalness={0.4} /></mesh>
      <mesh position={[0, 0.36, 0]} material={inox()} receiveShadow><boxGeometry args={[1.5, 0.03, 0.95]} /></mesh>
      <mesh position={[0, 0.74, 0.6]}><boxGeometry args={[1.5, 1.2, 0.03]} /><meshPhysicalMaterial color="#d8ecf5" transparent opacity={0.13} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh>
      <Ecriteau texte={`étuve ${T} °C`} l={1.1} h={0.28} fond="#0d1b2e" encre="#ffb46b" position={[0, 1.46, 0.56]} />
      <group position={[0, 0.39, 0.05]}>{children}</group>
    </group>
  );
}
function Soufre({ m, actions, sel }) {
  const lance = m.secondes > 0;
  const verse = lance && m.secondes < 0.7;
  const u = cristallise(m.milieu, m.etuve, m.secondes);
  const l = tailleSoufre(m.milieu, m.etuve);
  const X = { eau: -1.15, air: 0.35, etuve: 2.35 }[m.milieu];
  const D = dureeExperience(m.milieu);
  const courbe = (g, a, b) => {
    const n = Math.max(1, Math.round(m.secondes * 6));
    dessinerGraphe(g, a, b, { axeX: { min: 0, max: D, pas: D / 4 }, axeY: { min: 0, max: 140, pas: 20 }, titreX: 'temps (min)', titreY: '', series: [{ couleur: '#c8d3e0', points: [[0, T_FUSION], [D, T_FUSION]] }, { couleur: '#ffb000', points: Array.from({ length: n + 1 }, (_, i) => { const t = (minutes(m.milieu, m.secondes) * i) / n; return [t, temperatureSoufre(m.milieu, m.etuve, t)]; }) }] });
    g.font = `800 ${b * 0.07}px system-ui, sans-serif`; g.textAlign = 'left'; g.fillStyle = '#ffb000'; g.fillText('température du soufre (°C)', a * 0.14, b * 0.075); g.fillStyle = '#c8d3e0'; g.textAlign = 'right'; g.fillText('solidification : 115 °C', a * 0.96, b * 0.17);
  };
  return (
    <group position={[-0.35, 0, 0]}>
      <Interactif nom="Soufre fondu sur la plaque" onSelect={() => actions.auMateriel('plaque-soufre')} actif={sel === 'plaque-soufre'} halo={false} hauteurNom={1.3} position={[-2.75, 0, -0.35]}>
        <PlaqueChauffante scale={6.4} />
        <group position={[verse ? 0.5 : 0, verse ? 0.9 : 0.36, -0.06]} rotation={[0, 0, verse ? -0.9 : 0]}>
          <mesh position={[0, 0.2, 0]} castShadow material={inox()}><cylinderGeometry args={[0.36, 0.28, 0.42, 40, 1, true]} /></mesh>
          <mesh position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.335, 40]} /><meshPhysicalMaterial color={AMBRE} roughness={0.08} clearcoat={1} emissive="#7a3a00" emissiveIntensity={0.35} /></mesh>
          <mesh position={[-0.62, 0.3, 0]} rotation={[0, 0, Math.PI / 2 - 0.15]} castShadow><cylinderGeometry args={[0.035, 0.045, 0.6, 14]} /><meshStandardMaterial color="#2b2f36" roughness={0.5} /></mesh>
        </group>
        <Ecriteau texte="soufre fondu, 130 °C" sous="sous la hotte" l={1.25} h={0.32} position={[0, 0, 0.85]} />
      </Interactif>
      {[['eau', <group key="e"><Cristallisoir rayon={0.62} hauteur={0.42} remplissage={0.62} /><Glacons /></group>], ['air', <Support key="a" />], ['etuve', <Etuve key="t" T={m.etuve} actif={m.milieu === 'etuve'}>{m.milieu === 'etuve' && lance ? <><Support /><Coupelle m={m} /></> : <Support />}</Etuve>]].map(([id, objet]) => (
        <Interactif key={id} nom={cap(MILIEUX[id])} onSelect={() => actions.milieu(id)} actif={m.milieu === id} halo={m.milieu === id} rayon={id === 'etuve' ? 1 : 0.7} hauteurNom={id === 'etuve' ? 1.7 : 0.75} position={[{ eau: -1.15, air: 0.35, etuve: 2.35 }[id], 0, id === 'etuve' ? -0.1 : 0.55]}>
          {objet}
          {id === 'air' && m.milieu === 'air' && lance && <Coupelle m={m} />}
          {id === 'eau' && m.milieu === 'eau' && lance && <mesh position={[0.02, 0.13, 0]} geometry={BOULE} scale={[0.36, 0.07, 0.24]}><meshPhysicalMaterial color="#c98f2a" roughness={0.15} clearcoat={1} /></mesh>}
          {id !== 'etuve' && <Ecriteau texte={id === 'eau' ? 'eau glacée, 5 °C' : 'air, 25 °C'} l={1.15} h={0.24} position={[0, 0, 0.72]} />}
        </Interactif>
      ))}
      {verse && <mesh position={[(X - 2.2) / 2 + 0.25, 1, 0.1]} rotation={[0, 0, 0.9]}><cylinderGeometry args={[0.03, 0.03, Math.max(0.6, (X + 2.2) * 0.5), 12]} /><meshPhysicalMaterial color={AMBRE} emissive="#7a3a00" emissiveIntensity={0.4} /></mesh>}
      <Interactif nom="Soufre vu à la loupe" onSelect={() => actions.auMateriel('loupe-soufre')} actif={sel === 'loupe-soufre'} halo={false} hauteurNom={1.35} position={[-0.7, 2.65, -1.1]}>
        <Bulle rayon={1.2} fond={lance ? melange('#c06a08', l ? '#d9ae22' : '#a8741e', u) : '#c06a08'}>{lance && l > 0 && <Aiguilles l={Math.max(0.12, l / 6)} u={u} />}{lance && !l && u > 0.6 && <mesh geometry={BOULE} scale={[0.86, 0.7, 0.16]}><meshPhysicalMaterial color="#c98f2a" roughness={0.1} clearcoat={1} /></mesh>}</Bulle>
        <Ecriteau texte={!lance ? 'soufre liquide' : u < 0.02 ? 'liquide' : u < 1 ? 'les cristaux grandissent' : l ? `aiguilles de ${fr(l, 1)} mm` : 'aucun cristal'} l={1.7} h={0.28} position={[0, -1.52, 0.2]} />
      </Interactif>
      <Moniteur dessiner={courbe} cle={`${m.milieu}${m.etuve}${Math.round(m.secondes * 5)}`} l={2.3} h={1.5} pied={1.95} position={[2.25, 0, -1.6]} rotation={[0, -0.12, 0]} />
    </group>
  );
}
function Glacons() { const g = useMemo(() => [geoCube(), materiauGlace()], []); return [[0.3, 0.3, 0.1, 0.4], [-0.3, 0.29, -0.16, 1.2], [-0.12, 0.3, 0.32, 2.1], [0.14, 0.29, -0.34, 0.1]].map(([x, y, z, a], i) => <mesh key={i} geometry={g[0]} material={g[1]} position={[x, y, z]} rotation={[0.2, a, 0.1]} scale={0.24} />); }

// ——— Échantillons
const MODELES = Object.fromEntries(ECHANTILLONS.map((x) => { const M = () => <Echantillon id={x.id} />; return [x.id, M]; }));
const BACS = [{ id: 'tous', titre: 'tous visibles', sous: 'grains serrés', couleur: '#8a6f5a' }, { id: 'quelques', titre: 'quelques-uns', sous: 'dans une pâte', couleur: '#5f7f9f' }, { id: 'aucun', titre: 'aucun grain', sous: 'du verre', couleur: '#3f4650' }];
function Echantillons({ m, actions, sel }) {
  const x = ECHANTILLONS.find((q) => q.id === m.roche);
  return (
    <group>
      <group position={[-0.85, 0, 0]} scale={0.86}><TableTri nomBacs="Bacs de tri" modeles={MODELES} choix={m.roche} ranges={m.bacs} actif={sel === 'echantillons-roches'} onBacs={() => actions.auMateriel('echantillons-roches')} onObjet={actions.roche} onRanger={actions.ranger} objets={ECHANTILLONS.map((q) => ({ ...q, bac: q.structure }))} bacs={BACS} /></group>
      <Interactif nom="Loupe" onSelect={() => actions.auMateriel('loupe-roches')} actif={sel === 'loupe-roches'} halo={false} hauteurNom={1.2} position={[2.65, 2, -0.6]} rotation={[-0.08, -0.12, 0]}>
        <Bulle rayon={1.05} fond="#20242a"><mesh key={m.roche} position={[0, 0, -0.1]} geometry={BOULE} scale={[1.02, 1.02, 0.22]} rotation={[0, 0.001, 0]}><MatiereRoche id={m.roche} rx={1.5} ry={0.75} /></mesh></Bulle>
        <mesh position={[0, -1.6, -0.12]} rotation={[0, 0, 0]} castShadow><cylinderGeometry args={[0.07, 0.09, 0.95, 20]} /><meshStandardMaterial color="#23272d" roughness={0.4} /></mesh><mesh position={[0, -1.95, -0.12]} castShadow><cylinderGeometry args={[0.45, 0.5, 0.08, 36]} /><meshStandardMaterial color="#23272d" roughness={0.4} /></mesh>
        <Ecriteau texte={`${x.nom} à la loupe`} l={1.6} h={0.26} position={[0, -1.32, 0.15]} />
      </Interactif>
    </group>
  );
}

// ——— Lames minces
function Lames({ m, actions, sel }) {
  const mystere = m.lame === 'andesite';
  const L = lame(m.lame);
  const ok = m.textures[m.lame];
  return (
    <group position={[-0.3, 0, 0]}>
      <Interactif nom="Microscope polarisant" onSelect={() => actions.auMateriel('microscope-polarisant')} actif={sel === 'microscope-polarisant'} rayon={1.3} hauteurNom={4} position={[-1.95, 0, 0]} rotation={[0, 0.85, 0]}><group scale={9.4}><Microscope vis={57} objectif={4} prep="eau" nomPrep={mystere ? 'mystère' : L.nom} lampe={60} centre={[0, 0]} /></group></Interactif>
      <Interactif nom="Filtres polarisants" onSelect={() => actions.polariser()} actif={m.polarise} halo={false} rayon={0.5} hauteurNom={0.5} position={[-0.55, 0, 1.75]}>
        {[0, 1].map((i) => <group key={i} position={[m.polarise ? i * 0.06 : i * 0.72, 0.06 + (m.polarise ? i * 0.07 : 0), 0]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.3, 0.035, 12, 48]} /><meshStandardMaterial color="#1b1f25" metalness={0.5} roughness={0.35} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.3, 40]} /><meshPhysicalMaterial color={m.polarise ? '#10131a' : '#5a6472'} transparent opacity={m.polarise ? 0.92 : 0.6} roughness={0.05} clearcoat={1} /></mesh></group>)}
      </Interactif>
      <Interactif nom={mystere ? 'Lame mystère' : `Lame de ${L.nom}`} onSelect={() => actions.auMateriel('vue-lame')} actif={sel === 'vue-lame'} halo={false} hauteurNom={2.1} position={[1.55, 2.35, -0.7]} rotation={[-0.06, -0.08, 0]} scale={1.72}>
        <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[1.17, 1.17, 0.08, 96]} /><meshStandardMaterial color="#14171c" roughness={0.4} metalness={0.3} /></mesh>
        <VueLame id={m.lame} polarise={m.polarise} degres={m.platine} vise={m.vise} onViser={actions.viser} />
        <group rotation={[0, 0, (m.platine * Math.PI) / 180]}>{Array.from({ length: 36 }, (_, i) => <mesh key={i} position={[Math.cos(i * 0.17453) * 1.08, Math.sin(i * 0.17453) * 1.08, 0.004]} rotation={[0, 0, i * 0.17453]}><planeGeometry args={[i % 9 ? 0.05 : 0.11, i % 9 ? 0.008 : 0.02]} /><meshBasicMaterial color={i ? '#e8edf4' : '#ffd23c'} /></mesh>)}</group>
        {[0, Math.PI / 2].map((a) => <mesh key={a} rotation={[0, 0, a]} position={[0, 0, 0.004]}><planeGeometry args={[2, 0.004]} /><meshBasicMaterial color={m.polarise ? '#ffffff' : '#202020'} transparent opacity={0.4} /></mesh>)}
      </Interactif>
      <Ecriteau texte={mystere ? 'lame mystère' : `lame de ${L.nom}`} sous={`largeur du champ : ${L.champ} mm, ${m.polarise ? 'lumière polarisée' : 'lumière naturelle'}`} fond={ok ? (ok === L.texture ? '#dff5e5' : '#fde0d8') : '#fdfbf4'} l={2.9} h={0.48} position={[0.7, 0.02, 1.0]} rotation={[-0.35, 0, 0]} />
    </group>
  );
}

// ——— Magma : bloc de croûte coupé
const [BX, BZ] = [4, 0.85];
const surface = (x) => 2.3 + 1.05 * Math.exp(-(((x - 0.35) / 0.62) ** 2)) * (Math.abs(x - 0.35) < 0.12 ? 0.985 : 1) + 0.05 * fbm2(x * 1.4, 3, { octaves: 3 }) - 0.62 * lisse(1.8, 2.7, x);
const NIVEAU = 2.12;
const CHAMBRE = [-0.1, 0.72];
const chemin = (s) => (s === 'profondeur' ? [[CHAMBRE[0], CHAMBRE[1]], [CHAMBRE[0], CHAMBRE[1]]] : [[CHAMBRE[0], CHAMBRE[1]], [0.25, 1.6], [0.35, 3.3], [0.9, surface(0.9) + 0.06], [1.45, surface(1.45) + 0.06], ...(s === 'eau' ? [[2.1, surface(2.1) + 0.08], [2.7, surface(2.7) + 0.1]] : [])]);
function Croute() {
  const { corps, tex, mer } = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-BX, 0); for (let i = 0; i <= 120; i++) { const x = -BX + (i / 120) * 2 * BX; s.lineTo(x, surface(x)); } s.lineTo(BX, 0);
    const corps = new THREE.ExtrudeGeometry(s, { depth: 2 * BZ, bevelEnabled: false }).translate(0, 0, -BZ);
    const [W, H] = [1600, 720];
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const [X, Y] = [(x) => ((x + BX) / (2 * BX)) * W, (y) => H - (y / 3.6) * H];
    const h = alea(4);
    g.fillStyle = '#a78e78'; g.fillRect(0, 0, W, H);
    [['#8e7a68', 0, 1.25], ['#a38b73', 1.25, 1.75], ['#b9a07f', 1.75, 2.15], ['#c8b48f', 2.15, 2.6], ['#5c4d44', 2.6, 3.7]].forEach(([k, a, b], i) => { g.fillStyle = k; g.beginPath(); for (let x = -4; x <= 4.01; x += 0.1) g.lineTo(X(x), Y(b + 0.09 * fbm2(x * 0.8, i, { octaves: 3 }) + (b > 2 ? 0.5 * Math.exp(-(((x - 0.35) / 0.8) ** 2)) : 0))); for (let x = 4; x >= -4.01; x -= 0.1) g.lineTo(X(x), Y(a + (a ? 0.09 * fbm2(x * 0.8, i - 1, { octaves: 3 }) + (a > 2 ? 0.5 * Math.exp(-(((x - 0.35) / 0.8) ** 2)) : 0) : 0))); g.fill(); });
    const q = g.createRadialGradient(X(CHAMBRE[0]), Y(CHAMBRE[1]), 60, X(CHAMBRE[0]), Y(CHAMBRE[1]), 400); q.addColorStop(0, 'rgba(255,100,25,.75)'); q.addColorStop(1, 'rgba(180,50,20,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9000; i++) { g.fillStyle = h() > 0.5 ? 'rgba(255,245,225,.12)' : 'rgba(30,20,15,.17)'; g.fillRect(h() * W, h() * H, 2 + h() * 6, 1.5 + h() * 3); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(1 / (2 * BX), 1 / 3.6); tex.offset.set(0.5, 0);
    const e = new THREE.Shape(); e.moveTo(4, NIVEAU); for (let x = 4; x >= 1.5; x -= 0.1) if (surface(x) < NIVEAU) e.lineTo(x, surface(x)); const mer = new THREE.ExtrudeGeometry(e, { depth: 2 * BZ - 0.02, bevelEnabled: false }).translate(0, 0, -BZ + 0.01);
    return { corps, tex, mer };
  }, []);
  const herbe = useMemo(() => repeter(sol('herbe'), 1, 1), []);
  return <group><mesh geometry={corps} castShadow receiveShadow><meshStandardMaterial attach="material-0" map={tex} roughness={0.95} /><meshStandardMaterial attach="material-1" {...herbe} color="#b9b39a" roughness={1} /></mesh><mesh geometry={mer}><meshPhysicalMaterial color="#2f86b8" transparent opacity={0.62} roughness={0.06} clearcoat={1} depthWrite={false} /></mesh></group>;
}
const TEINTES_CRISTAUX = { claire: ['#efe6da', '#c9c6c1', '#dcb6a0', '#2a2522'], sombre: ['#30352f', '#b9bbb0', '#4d5a3c', '#23251f'] };
/** Cristaux du magma dans la bulle : `grands` (rayon 1 = 12 mm), puis microlites. */
function Cristaux({ origine, taille, part, fin, texture }) {
  const [ga, gb] = [useRef(), useRef()];
  const vu = useRef([part, fin]);
  const [A, B] = [90, 420];
  const lots = useMemo(() => { const h = alea(12); const p = (n, R) => Array.from({ length: n }, (_, i) => { const [r, a] = [Math.sqrt((i + 0.5) / n) * R, i * 2.39996]; return [r * Math.cos(a), r * Math.sin(a), h() * 6, h(), h()]; }); return [p(A, 0.88).sort((x, y) => x[3] - y[3]), p(B, 0.95)]; }, [A, B]);
  const [ca, cb] = useMemo(() => { const l = TEINTES_CRISTAUX[origine]; const f = (n, q) => new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => { const c = new THREE.Color(l[q ? (i % 3 ? 1 - (origine === 'claire') : 0) : i % 4]); return [c.r, c.g, c.b]; }).flat()), 3); return [f(A, false), f(B, true)]; }, [origine, A, B]);
  useAnime((_t, dt) => {
    const q = dt >= 1 ? 1 : 1 - Math.exp(-dt * 5);
    vu.current[0] += (part - vu.current[0]) * q; vu.current[1] += (fin - vu.current[1]) * q;
    const [p, f] = vu.current;
    const o = new THREE.Object3D();
    const grenue = texture === 'grenue';
    lots[0].forEach(([x, y, a, s, t], i) => {
      const ne = i < 9; // nés dans la chambre
      const k = ne ? (Math.min(9, taille) / 12) * p * (0.7 + 0.5 * t) : 0;
      const e = Math.max(1e-4, grenue ? Math.max(k, 0.34 * f * (0.8 + 0.5 * t)) : k);
      o.position.set(x * (ne ? 0.8 : 1), y * (ne ? 0.8 : 1), ne ? 0.02 : -0.02 - 0.08 * s); o.rotation.set(0.2 * s, 0.2 * t, a); o.scale.set(e * 1.15, e * 0.85, e * 0.35); o.updateMatrix(); ga.current.setMatrixAt(i, o.matrix);
    });
    lots[1].forEach(([x, y, a, s, t], i) => { const e = Math.max(1e-4, texture === 'microlitique' ? f : 0); o.position.set(x, y, -0.04 + 0.03 * s); o.rotation.set(0, 0, 0.4 + (a / 6 - 0.5) * 1.5); o.scale.set(0.1 * e * (0.6 + t), 0.014 * e, 0.014 * e); o.updateMatrix(); gb.current.setMatrixAt(i, o.matrix); });
    ga.current.instanceMatrix.needsUpdate = true; gb.current.instanceMatrix.needsUpdate = true;
  });
  return <><instancedMesh key={`a${origine}`} ref={ga} args={[CUBE, undefined, A]} instanceColor={ca} frustumCulled={false}><meshPhysicalMaterial roughness={0.35} clearcoat={0.5} /></instancedMesh><instancedMesh key={`b${origine}`} ref={gb} args={[CUBE, undefined, B]} instanceColor={cb} frustumCulled={false}><meshStandardMaterial roughness={0.5} /></instancedMesh></>;
}
function MagmaScene({ m, r, actions, sel }) {
  const t = m.avance;
  const [p, monte, f] = [lisse(0, 4, t), lisse(4, 6.4, t), lisse(6.4, 9.6, t)];
  const solide = partChambre(m.sejour) >= 1;
  const sort = m.sortie !== 'profondeur' && !solide;
  const goutte = useRef();
  const courbe = useMemo(() => new THREE.CatmullRomCurve3(chemin(m.sortie).map(([x, y]) => new THREE.Vector3(x, y, BZ + 0.06))), [m.sortie]);
  useAnime(() => { courbe.getPoint(sort ? monte : 0, goutte.current.position); });
  const conduit = useMemo(() => boyau([[-0.05, 1.05, BZ], [0.2, 1.6, BZ], [0.34, 2.4, BZ], [0.35, 3.25, BZ]], 0.055, 50, 12), []);
  const coulee = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(chemin('eau').slice(2).map(([x, y]) => new THREE.Vector3(x, y - 0.05, 0.25))), 70, 0.075, 10), []);
  const fin = t >= 10;
  const refroidi = sort ? f : solide ? p : Math.max(0.6 * p * partChambre(m.sejour), f);
  const modele = { 'verre basaltique': 'obsidienne' }[r.nomRoche] ?? r.nomRoche;
  return (
    <group position={[-0.05, 0.02, 0]}>
      <Interactif nom="Bloc de croûte terrestre" onSelect={() => actions.auMateriel('coupe-croute')} actif={sel === 'coupe-croute'} halo={false} hauteurNom={3.6}>
        <Croute />
        <EnFusion geometry={BOULE} position={[CHAMBRE[0], CHAMBRE[1], BZ - 0.12]} scale={[1.25, 0.5, 0.3]} chaud={1 - 0.75 * (sort ? 0 : refroidi)} echelle={[14, 7]} />
        <EnFusion geometry={conduit} chaud={sort ? 0.95 : 0.3} echelle={[3, 14]} vitesse={0.1} />
        {sort && <EnFusion geometry={coulee} chaud={0.9 - 0.7 * f} echelle={[20, 3]} vitesse={0.04} />}
        <group position={[0.35, 3.28, 0]}><Panache y0={0} h={0.75} large={0.05} couleur="#e6e6e6" n={40} vitesse={0.07} opacite={0.85} force={sort ? 1 : 0.4} /></group>
        {m.sortie === 'eau' && f > 0 && <group position={[2.55, NIVEAU, 0.3]}><Panache y0={0} h={0.9} large={0.08} couleur="#ffffff" n={50} vitesse={0.16} opacite={0.7} force={sort ? 1 - 0.6 * lisse(9, 10, t) : 0} /></group>}
        <group ref={goutte}><EnFusion geometry={BOULE} scale={0.17} chaud={1 - 0.85 * refroidi} echelle={[5, 3]} /><mesh rotation={[0, 0, 0]} position={[0, 0, 0.1]}><torusGeometry args={[0.24, 0.022, 10, 40]} /><meshBasicMaterial color="#ffffff" /></mesh></group>
      </Interactif>
      <Interactif nom="Loupe sur le magma" onSelect={() => actions.auMateriel('loupe-magma')} actif={sel === 'loupe-magma'} halo={false} hauteurNom={1.2} position={[-2.35, 1.95, 1.35]} rotation={[-0.1, 0.12, 0]}>
        <Bulle rayon={1.05} fond={r.texture === 'grenue' ? melange('#e8641a', '#5d544c', refroidi) : r.texture === 'vitreuse' ? melange('#e8641a', m.origine === 'claire' ? '#1a1b20' : '#231d18', f) : melange('#e8641a', m.origine === 'claire' ? '#a9826f' : '#3a3b40', f)}>
          <Cristaux origine={m.origine} taille={tailleChambre(m.sejour)} part={partChambre(m.sejour) ? p : 0} fin={solide ? p : f} texture={r.texture} />
          {r.texture === 'vitreuse' && f > 0.5 && <mesh geometry={BOULE} scale={[0.98, 0.98, 0.24]}><meshPhysicalMaterial color="#0a0b0e" transparent opacity={0.25} roughness={0.03} clearcoat={1} depthWrite={false} /></mesh>}
        </Bulle>
        <Ecriteau texte={t === 0 ? 'magma liquide' : t < 4 ? `chambre : ${sejourDit(m.sejour)}` : t < 6.4 ? (sort ? 'le magma monte' : 'il refroidit sur place') : fin ? `texture ${r.texture}` : sort ? (m.sortie === 'eau' ? 'refroidi en quelques secondes' : 'refroidi en quelques jours') : 'refroidissement très lent'} l={1.95} h={0.28} position={[0, -1.32, 0.1]} />
      </Interactif>
      {fin && <group position={[0.35, 0, 1.75]}><group scale={1.25}><Echantillon id={modele} /></group><Ecriteau texte={r.nomRoche} l={1.2} h={0.26} position={[0, 0, 0.62]} fond="#dff5e5" /></group>}
    </group>
  );
}

// ——— Altération
const ICO = (() => { let g = null; return () => { if (!g) { g = new THREE.IcosahedronGeometry(1, 14); } return g; }; })();
function BlocGranite({ u, graine, position, taille }) {
  const pas = Math.round(u * 24);
  const geo = useMemo(() => {
    const g = ICO().clone(); const p = g.attributes.position; const n = 14 - 11.8 * Math.min(1, (pas / 24) * 1.5); const h = alea(graine); const k = 1 - 0.3 * (pas / 24) * (0.85 + 0.3 * h());
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)]; const q = (Math.abs(v[0]) ** n + Math.abs(v[1]) ** n + Math.abs(v[2]) ** n) ** (-1 / n); p.setXYZ(i, v[0] * q * k, v[1] * q * k, v[2] * q * k); }
    const uv = g.attributes.uv.clone(); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const s = mergeVertices(g); s.computeVertexNormals();
    // Normales lisses, uv d'origine : on reporte la normale par position.
    const t = g; t.setAttribute('uv', uv); const nor = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const j = s.index.getX(i); nor.set([s.attributes.normal.getX(j), s.attributes.normal.getY(j), s.attributes.normal.getZ(j)], i * 3); } t.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    return bosseler0(t, 0.02 + 0.03 * (pas / 24), graine);
  }, [pas, graine]);
  return <mesh geometry={geo} position={[position[0] * (1 - 0.18 * u), 0.08 + (position[1] - 0.005) * (1 - 0.36 * u) + (position[1] > 1 ? 0 : 0.03 * u), position[2]]} scale={taille} castShadow receiveShadow><MatiereRoche id="granite" teinte={melange('#ffffff', '#d3a878', u * 0.85)} rx={4.4} ry={2.4} /></mesh>;
}
const bosseler0 = (g, a, s) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const k = 1 + a * (fbm2(x * 2.2 + s, y * 2.2 + z * 1.7, { octaves: 3 }) - 0.0); p.setXYZ(i, x * k, y * k, z * k); } return g; };
const BLOCS = [[-1.12, 0.52, 0.1], [0, 0.52, 0.05], [1.12, 0.52, 0.1], [-0.56, 1.56, 0], [0.56, 1.56, 0]];
function Grains({ n = 220 }) {
  const set = (x) => { if (!x) return; const h = alea(7); const o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const [r, a] = [Math.sqrt(h()) * 0.52, h() * 6.28]; o.position.set(r * Math.cos(a), 0.03 + 0.1 * (1 - r) * h(), r * Math.sin(a)); o.rotation.set(h() * 3, h() * 3, 0); o.scale.setScalar(0.022 + 0.022 * h()); o.updateMatrix(); x.setMatrixAt(i, o.matrix); } x.instanceMatrix.needsUpdate = true; };
  return <instancedMesh ref={set} args={[CUBE, undefined, n]} castShadow><meshPhysicalMaterial color="#e9ebec" roughness={0.12} clearcoat={1} transparent opacity={0.9} /></instancedMesh>;
}
function Alteration({ m, actions, sel }) {
  const u = usure(m.ans);
  const sable = useMemo(() => bosseler(new THREE.ConeGeometry(1, 1, 72, 20), 0.05, 3, 4), []);
  const mat = useMemo(() => repeter(sol('sable'), 4, 2), []);
  const c = composition(m.ans);
  const barres = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.fillStyle = '#e8f1fb'; g.textAlign = 'left'; g.font = `800 ${h * 0.075}px system-ui, sans-serif`; g.fillText('Que deviennent les minéraux ?', l * 0.05, h * 0.09);
    [['quartz', c.quartz, '#dfe6ec'], ['feldspath', c.feldspath, '#e7c3a8'], ['mica noir', c.mica, '#8a6a4c'], ['argile', c.argile, '#d8793a'], ['dissous dans l’eau', c.dissous, '#5fb2e6']].forEach(([nom, v, k], i) => { const y = h * (0.24 + i * 0.165); g.fillStyle = '#e8f1fb'; g.font = `700 ${h * 0.065}px system-ui, sans-serif`; g.textAlign = 'left'; g.fillText(nom, l * 0.05, y); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(l * 0.42, y - h * 0.04, l * 0.43, h * 0.08); g.fillStyle = k; g.fillRect(l * 0.42, y - h * 0.04, (l * 0.43 * v) / 60, h * 0.08); g.textAlign = 'right'; g.fillStyle = '#ffffff'; g.fillText(`${fr(v, 0)} %`, l * 0.97, y); });
  };
  return (
    <group position={[-0.35, 0, 0]}>
      <Interactif nom="Bloc de granite" onSelect={() => actions.auMateriel('bloc-granite')} actif={sel === 'bloc-granite'} halo={false} hauteurNom={2.4} position={[-1.35, 0, 0]}>
        <mesh position={[0, 0.05, 0]} castShadow receiveShadow><boxGeometry args={[4.1, 0.1, 2.9]} /><meshPhysicalMaterial color="#dfe6ee" roughness={0.35} clearcoat={0.6} /></mesh>
        {BLOCS.map((p, i) => <BlocGranite key={i} u={u} graine={i + 2} position={[p[0], p[1] + 0.08, p[2]]} taille={[0.555, 0.515, 0.72]} />)}
        <mesh geometry={sable} position={[0, 0.1 + 0.46 * u, 0.1]} scale={[0.6 + 1.4 * u, 0.02 + 0.95 * u, 0.5 + 0.9 * u]} castShadow receiveShadow visible={u > 0.03}><meshStandardMaterial {...mat} color="#e9cda2" roughness={1} /></mesh>
        <Ecriteau texte={m.ans ? `granite après ${sejourDit(m.ans)}` : 'granite sain'} sous={u < 0.05 ? 'roche dure' : u < 0.6 ? 'fissures et boules' : 'boules et arène'} l={2.3} h={0.46} position={[-0.5, 0.02, 1.75]} rotation={[-0.3, 0, 0]} />
      </Interactif>
      <Interactif nom="Tamis et eau" onSelect={() => actions.laver()} actif={sel === 'tamis-arene'} halo={false} rayon={0.8} hauteurNom={2} position={[2.35, 0, 0.35]}>
        <GrandBecher rayon={0.5} h={0.95} niveau={0.6} couleur={m.lave ? melange('#cfe8f5', '#c07a3e', lisse(0, 35, c.argile)) : '#cfe8f5'} opacite={m.lave ? 0.45 + 0.4 * lisse(0, 35, c.argile) : 0.42} vmax={250} />
        <group position={[0, 1.12, 0]}><mesh material={inox()} castShadow><cylinderGeometry args={[0.62, 0.6, 0.22, 48, 1, true]} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}><circleGeometry args={[0.6, 48]} /><meshStandardMaterial color="#aeb6bf" metalness={0.7} roughness={0.4} transparent opacity={0.55} side={THREE.DoubleSide} /></mesh>{u > 0.05 && <group position={[0, -0.09, 0]}>{m.lave ? <Grains /> : <mesh geometry={sable} position={[0, 0.09, 0]} scale={[0.5, 0.2, 0.5]} castShadow><meshStandardMaterial {...mat} color="#e9cda2" roughness={1} /></mesh>}</group>}</group>
        {m.lave && <Filet h={0.85} debit={1} position={[0.2, 2.05, 0]} />}
        <Ecriteau texte={m.lave ? 'quartz sur le tamis, argile dans l’eau' : 'arène à laver'} l={1.9} h={0.26} position={[0, 0, 0.85]} />
      </Interactif>
      <Moniteur dessiner={barres} cle={`${Math.round(m.ans / 2000)}`} l={2.7} h={1.75} pied={2} position={[1.9, 0, -1.9]} rotation={[0, -0.1, 0]} />
    </group>
  );
}

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  soufre: (a) => ({ position: [0, 4.1, e(a, 13.2, 10.8)], cible: [0, a < 1 ? 1.0 : 1.15, 0] }),
  echantillons: (a) => ({ position: [0, 4.2, e(a, 13.6, 10.7)], cible: [0, a < 1 ? 0.1 : 0.65, 0] }),
  lames: (a) => ({ position: [0, 3.6, e(a, 13.4, 12)], cible: [0, a < 1 ? 1.2 : 1.45, 0] }),
  magma: (a) => ({ position: [0, 4, e(a, 14.6, 11.8)], cible: [0, a < 1 ? 1.1 : 1.25, 0] }),
  alteration: (a) => ({ position: [0, 4.4, e(a, 13.4, 11)], cible: [0, a < 1 ? 1.0 : 1.15, 0] }),
};
const NOMS = { soufre: 'Soufre fondu et trois refroidissements', echantillons: 'Échantillons de roches et loupe', lames: 'Lame mince au microscope polarisant', magma: 'Magma qui refroidit dans la croûte', alteration: 'Granite altéré par l’eau' };
const VUES = { soufre: Soufre, echantillons: Echantillons, lames: Lames, magma: MagmaScene, alteration: Alteration };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = VUES[m.poste];
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.4, max: 18, polaire: 1.55 }} distanceVise={3.8}>
      <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={5.4} soleil={[-0.45, 0.8, 0.55]} />
      <V m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}
