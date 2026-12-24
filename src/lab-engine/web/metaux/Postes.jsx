'use client';
// Trois paillasses : métal au chalumeau, cinq tubes d'acide, gaz recueilli sur la cuve à eau.
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ACIDES, EPROUVETTE, METAUX, OXYDES, TUBE, tube } from '@/lab-engine/models/metaux/modele';
import { fr } from '@/lab-engine/core/atelier';
import { matBois } from '../commun/marche';
import { CompteGouttes, Erlenmeyer, Tuyau } from '../acides/Verrerie';
import { Ecriteau } from '../paillasse/appareils';
import { Tranche, jauge } from '../paillasse/montages';
import { BalanceElectronique, Flacon, Flamme, PLATEAU, Statif, inox, plastiqueNoir } from '../paillasse/verres';
import { plateau, useGeste, useLisse } from '../solutions/Verrerie';
import { Etiquette, Interactif, Laboratoire, Particules, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { Afficheur } from '../travail/Defile';
import { BouteilleO2, Chalumeau, Coupelle, CuveEau, EprouvetteRetournee, HE, LoupeSurface } from './Appareils';
import { FEU, MetalDivise, rayonContenu } from './Matieres';
import { ORDRE, prises } from './noms';

const Fond = () => <Laboratoire table={[14, 6.8]} soleil={[-0.42, 0.85, 0.4]} etendueOmbres={4} />;
/** Afficheur sur pied. */
function Ecran({ titre, lignes, l = 1.15, h = 0.62, y = 1.35, ...props }) {
  const film = useRef({});
  return (
    <group {...props}>
      <Afficheur film={film} titre={titre} texte={() => lignes} l={l} h={h} position={[0, y, 0.05]} />
      <mesh position={[0, y / 2, 0]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, y, 14]} /></mesh>
      <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow receiveShadow><cylinderGeometry args={[0.24, 0.28, 0.06, 32]} /></mesh>
    </group>
  );
}

// ——— Chalumeau ————————————————————————————————————————————————————————————————————————————————
const YC = PLATEAU + 0.075;
export function PosteChauffer({ m, r, actions, sel }) {
  const { g, actif } = useGeste(m, 3.4);
  const I = prises(actions, sel);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const o = r.oxydation;
  const ox = OXYDES[m.metal];
  const avance = useRef({ x: o.x, vif: 0 });
  const torche = useRef();
  const lampe = useRef();
  const R = rayonContenu(m.metal, m.mC);
  const [teinte, force] = FEU[m.metal];
  useFrame((_, dt) => {
    const v = avance.current;
    const { nom, u } = g.current;
    const chauffe = nom === 'chauffer' && u < 1;
    if (!anime || v.x > o.x) v.x = o.x;
    else if (v.x < o.x && (!chauffe || u > 0.3)) v.x = Math.min(o.x, v.x + Math.min(dt, 0.08) * rythme() * Math.max(0.12, (o.x - v.x) * 0.9));
    const but = chauffe && u > 0.25 && v.x < o.x ? 1 : 0;
    v.vif = anime ? THREE.MathUtils.damp(v.vif, but, 5, Math.min(dt, 0.08)) : 0;
    if (v.vif < 0.004) v.vif = 0;
    const p = chauffe ? plateau(u, 0.25, 0.82) : 0;
    torche.current.position.set(1.55 + (R + 0.22 - 1.55) * p, YC + 0.62 - 0.3 * p, 0.55 - 0.65 * p);
    lampe.current.intensity = v.vif * force * (0.85 + 0.3 * Math.random());
    if (v.vif || v.x !== o.x) invalidate();
  });
  const vif = actif === 'chauffer';
  const total = useLisse(o.total, 1.3);
  const nom = METAUX[m.metal].nom;
  return (
    <>
      <Fond />
      <Interactif {...I('balance-metaux', { rayon: 1, hauteurNom: 0.3, position: [0, 0, 0.05] })}>
        <BalanceElectronique texte={fr(total, 2)}>
          <mesh position={[0, 0.02, 0]} castShadow receiveShadow><boxGeometry args={[1.2, 0.045, 1.2]} /><meshStandardMaterial color="#c2bbae" roughness={0.95} /></mesh>
        </BalanceElectronique>
      </Interactif>
      <group position={[0, YC, -0.07]}>
        <Coupelle />
        <group position={[0, 0.045, 0]}><MetalDivise key={m.metal} metal={m.metal} masse={m.mC} x={o.x} avance={avance} /></group>
        <pointLight ref={lampe} position={[0, 0.35, 0.1]} color={teinte} intensity={0} distance={6} decay={1.6} />
        {vif && m.metal === 'fer' && (
          <Particules nombre={m.gaz === 'o2' ? 130 : 50} taille={0.05} couleur="#ffb648" opacite={1} additif graine={5} ordre={9}
            init={(i, p, x) => { const [a, v] = [x() * 6.28, 0.5 + x() * (m.gaz === 'o2' ? 1.5 : 0.7)]; Object.assign(p, { x: (x() - 0.5) * R, y: 0.1 + x() * 0.1, z: (x() - 0.5) * R, vx: Math.cos(a) * v * 0.6, vy: v, vz: Math.sin(a) * v * 0.6, t: 0, f: 0.4 + x() * 0.6 }); }}
            maj={(p, dt) => { p.t += dt; p.vy -= 2.6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; return p.t < p.f; }} />
        )}
        {vif && (m.metal === 'zinc' || m.metal === 'aluminium' || m.metal === 'plomb') && (
          <>
            <Particules nombre={60} taille={0.3} couleur={m.metal === 'plomb' ? '#e6dcae' : '#ffffff'} opacite={0.2} graine={4}
              init={(i, p, x, premier) => Object.assign(p, { x: (x() - 0.5) * R, z: (x() - 0.5) * R, y: 0.15 + (premier ? x() * 1.2 : 0), v: 0.35 + x() * 0.4, w: (x() - 0.5) * 0.25 })}
              maj={(p, dt) => { p.y += p.v * dt; p.x += p.w * dt; return p.y < 1.7; }} />
            {m.metal !== 'plomb' && <Flamme h={m.gaz === 'o2' ? 0.75 : 0.45} lumiere={0} couleur={m.metal === 'zinc' ? '#0aa877' : '#dfe8ff'} coeur={m.metal === 'zinc' ? '#25d6a0' : '#ffffff'} position={[0, 0.08, 0]} />}
          </>
        )}
      </group>
      <group ref={torche} position={[1.55, YC + 0.62, 0.55]}>
        <Interactif {...I('chalumeau-metaux', { rayon: 0.4, hauteurNom: 0.4, position: [0.5, -0.2, 0] })}><group position={[-0.5, 0.2, 0]}><Chalumeau allume={vif} /></group></Interactif>
      </group>
      <Interactif {...I('dioxygene-metaux', { position: [-1.42, 0, -0.95], rayon: 0.5, hauteurNom: 2.5 })}><BouteilleO2 ouverte={m.gaz === 'o2'} /></Interactif>
      <Tuyau points={m.gaz === 'o2' ? [[-1.3, 2.02, -0.85], [-1.0, 1.95, -0.6], [-0.85, 1.35, -0.3], [-0.72, 1.0, -0.12], [-0.42, 0.8, -0.08]] : [[-1.3, 2.02, -0.85], [-1.02, 1.9, -0.6], [-1.05, 0.9, -0.35], [-1.25, 0.12, 0.0], [-1.35, 0.05, 0.5]]} r={0.03} />
      <Ecran titre={o.x > 0 ? ox.equation : nom} lignes={[['au départ', `${fr(m.mC, 1)} g`], ['dioxygène fixé', `${fr(o.mO2, 2)} g`], ['oxyde formé', `${fr(o.oxyde, 2)} g`]]} position={[0.95, 0, -1.05]} rotation={[0, -0.12, 0]} l={1.35} h={0.74} y={1.5} />
    </>
  );
}

// ——— Cinq tubes ———————————————————————————————————————————————————————————————————————————————————
const RT = 0.1;
const TUBE_P = [[0, 0], [0.06, 0.012], [0.09, 0.05], [RT, 0.11], [RT, 1.35]];
const niveauTube = jauge(TUBE_P);
const xT = (i) => (i - 2) * 0.37 - 0.3;
const Y_TUBE = 0.12;
const HR = 0.42;
/** Ruban de métal ondulé, posé au fond du tube ; il s'amincit quand le métal disparaît. */
function Ruban({ metal, reste }) {
  const geo = useMemo(() => {
    const n = 26;
    const g = new THREE.PlaneGeometry(0.085, HR, 3, n);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getY(i) / HR) * 11) * 0.016);
    g.translate(0, HR / 2, 0).computeVertexNormals();
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: METAUX[metal].couleur, metalness: 0.75, roughness: 0.4, side: THREE.DoubleSide }), [metal]);
  const k = useLisse(reste, 1.5);
  if (k < 0.02) return null;
  return <mesh geometry={geo} material={mat} position={[0, 0.03, 0]} rotation={[0, 0.35, 0.06]} scale={[0.35 + 0.65 * k, 0.45 + 0.55 * k, 1]} castShadow />;
}
/** Bulles de gaz dans un liquide de hauteur `y`, sur un disque de rayon `rayon`. */
function Bulles({ force, y, rayon, bas = 0.05, taille = 0.035, graine = 1, dense = 1 }) {
  return (
    <Particules nombre={Math.round((12 + 110 * force) * dense)} graine={graine} ordre={5} taille={taille} couleur="#ffffff" opacite={0.92}
      init={(i, p, x) => { const [a, d] = [x() * 6.28, Math.sqrt(x()) * rayon]; Object.assign(p, { x: Math.cos(a) * d, z: Math.sin(a) * d, y: bas + x() * (y - bas) * 0.7, vy: 0.14 + x() * 0.25, w: x() * 6 }); }}
      maj={(p, dt) => { p.y += p.vy * dt; p.x += Math.sin(p.w + p.y * 30) * 0.03 * dt; return p.y < y; }} />
  );
}
function Tube({ id, i, m, g, actif, choisi, actions }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.75 });
  const geo = useMemo(() => revolution([...TUBE_P.map(([r, y]) => [r + 0.008, y]), [RT + 0.03, 1.37]], 32), []);
  const t = tube(m, id);
  const y = niveauTube(TUBE.V);
  const niveau = useRef();
  const plein = m.verse && !(actif === 'verser');
  const a = ACIDES[m.acide];
  useFrame(() => {
    if (!niveau.current) return;
    const { nom, u } = g.current;
    const k = !m.verse ? 0 : nom === 'verser' && u < 1 ? THREE.MathUtils.smoothstep(u, 0.1 + i * 0.16, 0.22 + i * 0.16) : 1;
    niveau.current.visible = k > 0.01;
    niveau.current.scale.y = Math.max(0.01, k);
  });
  const reagit = plein && t.bulles > 0.01;
  return (
    <group position={[xT(i), Y_TUBE, 0]}>
      <Interactif nom={`Tube : ${METAUX[id].nom.toLowerCase()}`} halo={false} rayon={0.16} hauteurNom={1.62} actif={choisi} onSelect={() => actions.lame(id)}>
        <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
        <mesh position={[0, 0.7, 0]} visible={false}><cylinderGeometry args={[0.16, 0.16, 1.4, 10]} /><meshBasicMaterial /></mesh>
        <group ref={niveau}><Tranche rayon={(h) => (h < 0.11 ? 0.06 + h * 0.36 : RT) - 0.004} y0={0.012} y1={y} couleur={a.couleur} opacite={0.34} /></group>
        <Ruban metal={id} reste={t.reste / TUBE.m} />
        {reagit && <Bulles force={t.bulles} y={y} rayon={0.07} graine={i + 2} dense={0.6} />}
        {reagit && t.bulles > 0.12 && <Bulles force={0.1} y={y + 0.015} bas={y - 0.03} rayon={0.085} taille={0.03} graine={i + 9} />}
      </Interactif>
    </group>
  );
}
/** Allumette : la flamme est à l'origine. */
function Allumette({ allume }) {
  return (
    <group>
      <group rotation={[0, 0, -0.9]}>
        <mesh position={[0, -0.3, 0]} material={matBois('clair')} castShadow><boxGeometry args={[0.022, 0.6, 0.022]} /></mesh>
        <mesh castShadow><sphereGeometry args={[0.024, 14, 10]} /><meshStandardMaterial color="#3a1712" roughness={0.9} /></mesh>
      </group>
      {allume && <Flamme h={0.2} lumiere={0.5} position={[0, -0.02, 0]} />}
    </group>
  );
}
export function PosteTubes({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m, m.geste === 'verser' ? 4 : 2.6);
  const I = prises(actions, sel);
  const i = ORDRE.indexOf(m.metal);
  const pipette = useRef();
  const allumette = useRef();
  const eclair = useRef();
  const REPOS = [0.92, 0.47, 0.62];
  const pop = m.flamme[m.metal] === true;
  useFrame(() => {
    const { nom, u } = g.current;
    const v = nom === 'verser' && u < 1;
    pipette.current.visible = v;
    if (v) {
      const x = THREE.MathUtils.clamp((u - 0.1) / 0.16, 0, 4.4);
      const j = Math.floor(x);
      const f = THREE.MathUtils.smoothstep(x - j, 0.72, 1);
      pipette.current.position.set(xT(Math.min(4, j + (j < 4 ? f : 0))), Y_TUBE + 1.44 + 0.12 * Math.sin(Math.PI * f), 0);
    }
    const k = nom === 'flamme' && u < 1 ? plateau(u, 0.35, 0.75) : 0;
    const but = [xT(i), Y_TUBE + 1.42, 0.05];
    allumette.current.position.set(REPOS[0] + (but[0] - REPOS[0]) * k, REPOS[1] + (but[1] - REPOS[1]) * k + Math.sin(Math.PI * k) * 0.35, REPOS[2] + (but[2] - REPOS[2]) * k);
    // Petite détonation : éclair bleu et onde qui s'élargit.
    const q = nom === 'flamme' && pop ? THREE.MathUtils.clamp((u - 0.42) / 0.16, 0, 1) : 1;
    eclair.current.visible = q > 0 && q < 1;
    eclair.current.position.set(...but);
    eclair.current.children[0].scale.setScalar(0.05 + q * 0.22);
    eclair.current.children[0].material.opacity = 0.9 * (1 - q);
    eclair.current.children[1].scale.setScalar(0.1 + q * 0.75);
    eclair.current.children[1].material.opacity = 0.8 * (1 - q);
  });
  const t = r.tube;
  return (
    <>
      <Fond />
      <Interactif {...I('tubes-metaux', { rayon: 0.5, hauteurNom: 1.85, position: [-0.3, 0, -0.16] })}>
        <mesh position={[0, 0.74, -0.06]} castShadow receiveShadow><boxGeometry args={[2, 1.48, 0.03]} /><meshStandardMaterial color="#2a3b52" roughness={0.9} /></mesh>
        <mesh position={[0, 0.06, 0.16]} material={matBois('clair')} castShadow receiveShadow><boxGeometry args={[2, 0.12, 0.46]} /></mesh>
        {[-0.97, 0.97].map((x) => <mesh key={x} position={[x, 0.55, 0.16]} material={matBois('clair')} castShadow><boxGeometry args={[0.06, 1, 0.4]} /></mesh>)}
        <mesh position={[0, 0.98, 0.16]} material={matBois('clair')} castShadow><boxGeometry args={[2, 0.05, 0.34]} /></mesh>
      </Interactif>
      {ORDRE.map((id, j) => (
        <group key={id}>
          <Tube id={id} i={j} m={m} g={g} actif={actif} choisi={m.metal === id} actions={actions} />
          <Ecriteau texte={METAUX[id].symbole} fond={m.metal === id ? '#ffcf3a' : '#fdfbf4'} l={0.31} h={0.21} position={[xT(j), 0, 0.4]} />
        </group>
      ))}
      <group ref={pipette} visible={false}><CompteGouttes /></group>
      <group ref={allumette} position={REPOS}><Allumette allume /></group>
      <group ref={eclair} visible={false}>
        <mesh renderOrder={11}><sphereGeometry args={[1, 20, 14]} /><meshBasicMaterial color="#9fc4ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
        <mesh renderOrder={11}><torusGeometry args={[1, 0.03, 10, 48]} /><meshBasicMaterial color="#ffffff" transparent depthWrite={false} toneMapped={false} /></mesh>
      </group>
      {actif === 'flamme' && arrive && <Etiquette position={[xT(i), 1.82, 0]}>{pop ? 'Pop ! C’est du dihydrogène' : 'Rien ne se passe'}</Etiquette>}
      <Interactif {...I('allumette-metaux', { position: [0.92, 0, 0.56], rayon: 0.3, hauteurNom: 0.85 })}>
        <mesh position={[0, 0.03, 0]} castShadow receiveShadow><cylinderGeometry args={[0.2, 0.22, 0.05, 32]} /><meshPhysicalMaterial color="#e8ecef" roughness={0.3} clearcoat={0.6} /></mesh>
        <mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.07, 0.075, 0.32, 24]} /><meshPhysicalMaterial color="#f5efdc" roughness={0.55} clearcoat={0.2} /></mesh>
        <Flamme h={0.18} lumiere={0.35} position={[0, 0.37, 0]} />
      </Interactif>
      <group position={[-1.5, 0, -0.75]}><Flacon etiquette={{ chlorhydrique: 'HCl', sulfurique: 'H₂SO₄', citron: 'Citron' }[m.acide]} sous={m.acide === 'citron' ? 'jus frais' : '1 mol/L de H⁺'} couleur={ACIDES[m.acide].couleur} niveau={m.verse ? 0.45 : 0.75} r={0.28} h={0.9} bouchon="#c9253a" /></group>
      <LoupeSurface metal={m.metal} vif={m.verse && t.reagit && t.bulles > 0} position={[1.18, 0.9, -0.25]} rotation={[-0.05, -0.12, 0]} scale={0.78} />
    </>
  );
}

// ——— Volume de gaz ————————————————————————————————————————————————————————————————————————————————
const ERLEN = [[0, 0], [0.4, 0.006], [0.43, 0.05], [0.42, 0.14], [0.17, 0.8], [0.15, 0.88], [0.15, 1.12]];
const niveauErlen = jauge(ERLEN);
const PE = [-0.95, 0, 0.1];
const PC = [0.82, 0, 0];
const Y_EAU = 0.5;
/** Grenaille ou copeaux : les morceaux diminuent avec la masse qui reste. */
function Morceaux({ metal, k }) {
  const l = useMemo(() => { const r = alea(17); return Array.from({ length: 9 }, () => ({ a: r() * 6.28, d: Math.sqrt(r()) * 0.17, s: 0.8 + r() * 0.5, q: r() * 6 })); }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: METAUX[metal].couleur, metalness: 0.8, roughness: 0.35, flatShading: true }), [metal]);
  return l.map((g, i) => <mesh key={i} material={mat} position={[Math.cos(g.a) * g.d, 0.035 * k, Math.sin(g.a) * g.d]} rotation={[g.q, g.q * 2, 0]} scale={[0.05 * g.s * k, 0.03 * g.s * k, 0.045 * g.s * k]} castShadow><icosahedronGeometry args={[1, 1]} /></mesh>);
}
export function PosteVolume({ m, r, actions, sel }) {
  const { g, actif, arrive } = useGeste(m, 1.6);
  const I = prises(actions, sel);
  const f = r.flacon;
  const v = useLisse(Math.min(EPROUVETTE, f.h2), 1.2);
  const y = niveauErlen(m.V);
  const metal = useRef();
  const dedans = m.plonge && !(actif === 'plonger' && !arrive);
  const k = useLisse(Math.cbrt(Math.max(0, f.reste) / Math.max(m.mV, 1e-6)), 1.4) * (0.75 + 0.55 * Math.cbrt(m.mV));
  const HORS = [-0.2, 0.05, 1.02];
  useFrame(() => {
    const { nom, u } = g.current;
    const t = nom === 'plonger' ? u : 1;
    const [q, w] = [Math.min(1, t / 0.6), Math.max(0, (t - 0.6) / 0.4)];
    if (!m.plonge) metal.current.position.set(...HORS);
    else if (w > 0) metal.current.position.set(PE[0], 1.35 - 1.335 * w * w, PE[2]);
    else metal.current.position.set(HORS[0] + (PE[0] - HORS[0]) * q, HORS[1] + (1.35 - HORS[1]) * Math.sin((q * Math.PI) / 2), HORS[2] + (PE[2] - HORS[2]) * q);
    metal.current.scale.setScalar(m.plonge && (w > 0 || q > 0.8) ? 0.75 : 1);
  });
  const vif = dedans && f.bulles > 0.004;
  return (
    <>
      <Fond />
      <group position={PE}>
        <Erlenmeyer y={y} couleur="#b4d9ea" opacite={0.55} bouche={dedans} />
        {vif && <Bulles force={Math.min(1, f.bulles * 1.6)} y={y} rayon={0.2} taille={0.045} dense={1.5} graine={6} />}
      </group>
      <group ref={metal} position={HORS}>
        {k > 0.05 && <Morceaux metal={m.metal} k={k} />}
      </group>
      {!m.plonge && <mesh position={[HORS[0], 0.012, HORS[2]]} receiveShadow><cylinderGeometry args={[0.3, 0.26, 0.022, 36]} /><meshPhysicalMaterial color="#eef4f7" roughness={0.1} transparent opacity={0.7} clearcoat={1} /></mesh>}
      {dedans && <Tuyau points={[[PE[0], 1.1, PE[2]], [PE[0], 1.45, PE[2]], [PE[0] + 0.25, 1.58, PE[2]], [-0.2, 1.4, 0.3], [0.05, 0.95, 0.36], [0.22, 0.62, 0.34], [0.32, 0.16, 0.26], [0.6, 0.07, 0.08], [0.8, 0.09, 0], [PC[0], 0.32, 0]]} />}
      <Interactif {...I('cuve-gaz', { position: PC, rayon: 0.6, hauteurNom: 2.75 })}>
        <CuveEau y={Y_EAU} />
        <EprouvetteRetournee v={v} position={[0, 0.2, 0]} />
        {vif && f.h2 < EPROUVETTE && <Particules nombre={16} ordre={5} graine={3} taille={0.05} couleur="#ffffff" opacite={0.9} init={(i, p, x) => Object.assign(p, { x: (x() - 0.5) * 0.08, y: 0.32 + x() * 0.2, z: (x() - 0.5) * 0.08, vy: 0.45 + x() * 0.3 })} maj={(p, dt) => ((p.y += p.vy * dt), p.y < 0.3 + HE - (v / EPROUVETTE) * HE)} />}
      </Interactif>
      <Statif h={2.9} bras={[[1.75, 0.62]]} socle={[0.8, 0.6]} position={[PC[0] + 0.05, 0, -0.72]} rotation={[0, -Math.PI / 2 - 0.05, 0]} />
      <group position={[-1.62, 0, -0.75]}><Flacon etiquette="HCl" sous={`${fr(m.C, 1)} mol/L`} couleur="#cfe6f0" niveau={0.7} r={0.29} h={0.95} bouchon="#c9253a" /></group>
      <Ecran titre={`${fr(m.mV, 2)} g de ${METAUX[m.metal].nom.toLowerCase()}`} lignes={[['durée', `${m.tV} min`], ['gaz', `${fr(f.h2, 0)} mL`], ['métal', `${fr(f.reste, 2)} g`]]} position={[-0.72, 0, -1.15]} l={1.3} h={0.72} y={1.98} />
    </>
  );
}
