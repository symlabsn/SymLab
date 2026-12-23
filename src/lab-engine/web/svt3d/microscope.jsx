'use client';
// Microscope optique d'école réaliste (bibliothèque SVT) : pied émaillé avec lampe, potence
// galbée, platine noire à valets qui monte avec la vis de mise au point, condenseur et diaphragme,
// revolver chromé à quatre objectifs bagués (rouge ×4, jaune ×10, bleu ×40, blanc ×100 à immersion) qui tourne pour
// amener l'objectif choisi dans l'axe, tête inclinée et oculaire ×10, vis macrométrique et
// micrométrique moletées. Lame de verre avec lamelle et préparation ; boîte de lames.
// Échelle : 1 unité = 1 m (hauteur du microscope : 36 cm). Repère : base posée en y = 0,
// potence à l'arrière (z < 0), l'élève se place du côté z > 0.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from './Ambiance';
import { revolution } from './geometrie';
import { metalBrosse, repeter } from './textures';
import { useVerre } from './verrerie';

/** Axe optique (x = 0, z = AXE_Z). */
export const AXE_Z = 0.012;
/**
 * Hauteur du dessus de la platine pour une position de vis (0 à 100). Objectifs parfocaux : à la
 * mise au point, la lame est à 18 mm du ×4, 7 mm du ×10, 0,6 mm du ×40 et 0,1 mm du ×100
 * (distances de travail ; la goutte d'huile remplit ce dernier intervalle).
 */
export const hauteurPlatine = (vis) => 0.19 + 0.0005 * (vis - 57);
const REVOLVER = [0, 0.252, -0.012];
const RAYON_REVOLVER = 0.024;
export const OBJECTIFS_3D = [
  { g: 4, bague: '#c8202a', longueur: 0.0395, texte: '4 / 0,10' },
  { g: 10, bague: '#e6b800', longueur: 0.0485, texte: '10 / 0,25' },
  { g: 40, bague: '#1f5bd1', longueur: 0.0534, texte: '40 / 0,65' },
  { g: 100, bague: '#f5f5f2', longueur: 0.0534, texte: '100 / 1,25 huile' },
];
/** Teinte de chaque préparation sur la lame (non colorée, colorée). */
export const TEINTE_PREP = {
  oignon: ['#efe9d2', '#7ea0d8'],
  elodee: ['#7fae45', '#7fae45'],
  joue: ['#f1ece4', '#8eaee0'],
  levure: ['#e8dcb2', '#9cb3dd'],
  paramecie: ['#dfe6cf', '#9cb3dd'],
  racine: ['#b0477f', '#b0477f'],
  bacteries: ['#93a8da', '#93a8da'],
  sang: ['#d98a80', '#d98a80'],
  muscle: ['#d8849f', '#d8849f'],
  eau: ['#cfe6ef', '#cfe6ef'],
};

function useEmail() {
  return useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#eceef0', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.18, sheen: 0.2 }), []);
}
function useChrome() {
  const t = useMemo(() => repeter(metalBrosse(), 1, 2), []);
  return useMemo(() => new THREE.MeshStandardMaterial({ ...t, color: '#d9dde2', metalness: 0.92, roughness: 0.22 }), [t]);
}
const noirMat = () => new THREE.MeshPhysicalMaterial({ color: '#15171b', roughness: 0.42, metalness: 0.2, clearcoat: 0.5, clearcoatRoughness: 0.3 });

/** Bouton moleté (vis de mise au point) : cylindre dont le bord porte des stries. */
function geoMolette(rayon, epaisseur, stries = 48) {
  const g = new THREE.CylinderGeometry(rayon, rayon, epaisseur, stries * 2, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const r = Math.hypot(x, z);
    if (r > rayon * 0.98) {
      const a = Math.atan2(z, x);
      const k = 1 + 0.045 * (Math.cos(a * stries) > 0 ? 1 : -1);
      p.setX(i, x * k);
      p.setZ(i, z * k);
    }
  }
  g.computeVertexNormals();
  return g;
}

/** Petite texture de gravure (bague d'objectif, plaque de lame). */
function useTexte(texte, { fond = '#d9dde2', encre = '#22252b', largeur = 256, hauteur = 48, taille = 30 } = {}) {
  return useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = largeur;
    c.height = hauteur;
    const g = c.getContext('2d');
    g.fillStyle = fond;
    g.fillRect(0, 0, largeur, hauteur);
    g.fillStyle = encre;
    g.font = `600 ${taille}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(texte, largeur / 2, hauteur / 2 + 1);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [texte, fond, encre, largeur, hauteur, taille]);
}

function Objectif({ o, chrome, actif, onChoisir }) {
  const geo = useMemo(
    () =>
      revolution(
        [
          [0, 0],
          [0.0105, 0],
          [0.0105, -0.006],
          [0.0098, -0.008],
          [0.0098, -o.longueur * 0.62],
          [0.0078, -o.longueur * 0.78],
          [0.0062, -o.longueur * 0.95],
          [0.0042, -o.longueur],
          [0, -o.longueur],
        ],
        36,
      ),
    [o.longueur],
  );
  const tex = useTexte(`${o.texte}`, { taille: 26 });
  const lentille = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#2a3d55', roughness: 0.05, metalness: 0.2, clearcoat: 1, iridescence: 0.6 }), []);
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onChoisir?.(o.g);
      }}
    >
      <mesh geometry={geo} material={chrome} castShadow />
      <mesh position={[0, -o.longueur * 0.3, 0]}>
        <cylinderGeometry args={[0.0101, 0.0101, 0.0035, 36, 1, true]} />
        <meshStandardMaterial color={o.bague} roughness={0.4} metalness={0.2} emissive={actif ? o.bague : '#000'} emissiveIntensity={actif ? 0.25 : 0} side={THREE.DoubleSide} />
      </mesh>
      {tex && (
        <mesh position={[0, -o.longueur * 0.48, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.0055, 36, 1, true, -0.9, 1.8]} />
          <meshStandardMaterial map={tex} roughness={0.35} metalness={0.5} side={THREE.DoubleSide} />
        </mesh>
      )}
      <mesh position={[0, -o.longueur - 0.0002, 0]} rotation={[Math.PI / 2, 0, 0]} material={lentille}>
        <circleGeometry args={[0.0036, 24]} />
      </mesh>
    </group>
  );
}

/**
 * Microscope optique. `vis` : 0 à 100 (hauteur de la platine) ; `objectif` : 4, 10 ou 40 ;
 * `prep` : préparation posée (ou null) ; `colorant` : préparation colorée ; `huile` : goutte
 * d'huile à immersion ; `centre` : point observé de la lame (mm) ; `lampe` : 0 à 100.
 */
export function Microscope({ vis = 30, objectif = 4, prep = null, nomPrep = '', colorant = false, huile = false, centre = [0, 0], onObjectif, onOculaire, onVis, lampe = 50, ...props }) {
  const email = useEmail();
  const chrome = useChrome();
  const noir = useMemo(noirMat, []);
  const lumiere = lampe > 1;
  const { anime } = useAmbiance();
  const geos = useMemo(() => {
    // Pied : rectangle arrondi extrudé avec biseau.
    const pied = new THREE.Shape();
    const L = 0.085;
    const P = 0.115;
    const r = 0.03;
    pied.moveTo(-L + r, -P);
    pied.lineTo(L - r, -P);
    pied.quadraticCurveTo(L, -P, L, -P + r);
    pied.lineTo(L, P - r);
    pied.quadraticCurveTo(L, P, L - r, P);
    pied.lineTo(-L + r, P);
    pied.quadraticCurveTo(-L, P, -L, P - r);
    pied.lineTo(-L, -P + r);
    pied.quadraticCurveTo(-L, -P, -L + r, -P);
    const piedGeo = new THREE.ExtrudeGeometry(pied, { depth: 0.024, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 4, curveSegments: 10 });
    piedGeo.rotateX(Math.PI / 2);
    piedGeo.translate(0, 0.032, -0.012);
    // Potence : profil galbé (plan z, y) extrudé sur l'épaisseur x.
    const p = new THREE.Shape();
    p.moveTo(-0.105, 0.03);
    p.lineTo(-0.05, 0.03);
    p.bezierCurveTo(-0.064, 0.09, -0.072, 0.17, -0.042, 0.232);
    p.bezierCurveTo(-0.022, 0.27, -0.01, 0.29, 0.0, 0.3);
    p.lineTo(0.0, 0.322);
    p.lineTo(-0.058, 0.322);
    p.bezierCurveTo(-0.094, 0.306, -0.122, 0.25, -0.124, 0.18);
    p.bezierCurveTo(-0.126, 0.12, -0.112, 0.07, -0.108, 0.03);
    const potence = new THREE.ExtrudeGeometry(p, { depth: 0.034, bevelEnabled: true, bevelThickness: 0.009, bevelSize: 0.007, bevelSegments: 6, curveSegments: 24 });
    potence.rotateY(-Math.PI / 2);
    potence.translate(0.017, 0, 0);
    // Platine noire carrée percée au centre.
    const pl = new THREE.Shape();
    pl.moveTo(-0.065, -0.06);
    pl.lineTo(0.065, -0.06);
    pl.lineTo(0.065, 0.06);
    pl.lineTo(-0.065, 0.06);
    pl.closePath();
    const trou = new THREE.Path();
    trou.absarc(0, 0, 0.011, 0, Math.PI * 2, true);
    pl.holes.push(trou);
    const platine = new THREE.ExtrudeGeometry(pl, { depth: 0.007, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2, curveSegments: 24 });
    platine.rotateX(Math.PI / 2);
    // Revolver : dôme chromé.
    const revolver = revolution([[0, 0.012], [0.016, 0.011], [0.03, 0.004], [0.034, 0], [0.034, -0.004], [0.031, -0.006], [0, -0.006]], 48);
    // Tête et tube oculaire.
    const tete = revolution([[0, 0], [0.018, 0], [0.02, 0.01], [0.02, 0.05], [0.0165, 0.056], [0, 0.056]], 32);
    const tube = revolution([[0.0175, -0.004], [0.0175, 0.018], [0.0162, 0.02], [0.0162, 0.062], [0.0172, 0.064], [0.0172, 0.07], [0, 0.07]], 40);
    const oeilleton = revolution([[0.0155, 0], [0.0195, 0.003], [0.0205, 0.02], [0.018, 0.029], [0.011, 0.029], [0.0105, 0.006]], 40);
    const lampeGeo = revolution([[0.031, 0], [0.031, 0.006], [0.028, 0.008], [0.028, 0.013], [0.0295, 0.0145], [0.0295, 0.021], [0.026, 0.024], [0.021, 0.0255], [0.018, 0.022], [0, 0.022]], 48);
    const condenseur = revolution([[0.012, -0.034], [0.02, -0.034], [0.0215, -0.031], [0.0215, -0.024], [0.0195, -0.022], [0.0195, -0.016], [0.022, -0.014], [0.022, -0.007], [0.018, -0.004], [0, -0.004]], 48);
    return { piedGeo, potence, platine, revolver, tete, tube, oeilleton, lampeGeo, condenseur, macro: geoMolette(0.028, 0.018, 44), micro: geoMolette(0.017, 0.014, 32) };
  }, []);
  const platineRef = useRef();
  const revolverRef = useRef();
  const visRefs = useRef([]);
  const angleCible = useMemo(() => -OBJECTIFS_3D.findIndex((o) => o.g === objectif) * (Math.PI / 2), [objectif]);
  useFrame((_, dt) => {
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 6) : 1;
    if (platineRef.current) platineRef.current.position.y += (hauteurPlatine(vis) - platineRef.current.position.y) * k;
    const r = revolverRef.current;
    if (r) r.rotation.y += (angleCible - r.rotation.y) * k;
    for (const v of visRefs.current) if (v) v.rotation.y += (vis * 0.18 - v.rotation.y) * k;
  });
  const verre = useVerre({ opacite: 0.22, bord: 0.7 });
  const [teinteNue, teinteColoree] = prep ? TEINTE_PREP[prep] : ['#fff', '#fff'];
  const etiquetteLame = useTexte(prep ? (nomPrep || prep).toUpperCase() : '', { fond: '#f6f3ea', encre: '#1f3a73', largeur: 128, hauteur: 64, taille: 22 });
  const plaque = useTexte('SymLab · 40× à 1000×', { fond: '#1553c1', encre: '#ffffff', taille: 23 });
  return (
    <group {...props}>
      <mesh geometry={geos.piedGeo} material={email} castShadow receiveShadow />
      <mesh geometry={geos.potence} material={email} castShadow receiveShadow />
      {/* Lampe dans le pied, sous l'axe optique. */}
      <mesh geometry={geos.lampeGeo} position={[0, 0.038, AXE_Z]} material={noir} castShadow receiveShadow />
      <mesh position={[0, 0.0612, AXE_Z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.0178, 40]} />
        <meshStandardMaterial color="#eef5ff" emissive="#cfe4ff" emissiveIntensity={0.1 + lampe * 0.04} toneMapped={false} />
      </mesh>
      {lumiere && <pointLight position={[0, 0.085, AXE_Z]} intensity={lampe * 0.0004} distance={0.3} color="#cfe4ff" />}
      {/* Vis de mise au point (de part et d'autre de la potence). */}
      {[-1, 1].map((q, i) => (
        <group key={q} position={[q * 0.034, 0.1, -0.078]} rotation={[0, 0, (q * Math.PI) / 2]}>
          <group
            ref={(el) => (visRefs.current[i] = el)}
            onClick={(e) => {
              e.stopPropagation();
              onVis?.(q);
            }}
          >
            <mesh geometry={geos.macro} material={noir} position={[0, -0.004 * q, 0]} castShadow />
            <mesh geometry={geos.micro} material={noir} position={[0, -0.016 * q, 0]} castShadow />
            <mesh position={[0, -0.0235 * q, 0]}>
              <cylinderGeometry args={[0.006, 0.006, 0.003, 20]} />
              <meshStandardMaterial color="#c9cdd3" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        </group>
      ))}
      {/* Platine, valets, condenseur : montent avec la vis. */}
      <group ref={platineRef} position={[0, hauteurPlatine(vis), 0]}>
        <mesh geometry={geos.platine} material={noir} position={[0, 0, AXE_Z]} castShadow receiveShadow />
        <mesh position={[0, -0.012, -0.055]} material={email}>
          <boxGeometry args={[0.036, 0.03, 0.03]} />
        </mesh>
        {[-1, 1].map((q) => (
          <group key={q} position={[q * 0.036, 0.0015, AXE_Z - 0.03]}>
            <mesh position={[0, 0.002, 0]} material={chrome}>
              <cylinderGeometry args={[0.0035, 0.0035, 0.006, 16]} />
            </mesh>
            <mesh position={[q * -0.004, 0.0048, 0.018]} rotation={[0.05, q * 0.25, 0]} material={chrome}>
              <boxGeometry args={[0.006, 0.0009, 0.04]} />
            </mesh>
          </group>
        ))}
        <mesh geometry={geos.condenseur} position={[0, -0.006, AXE_Z]} material={noir} castShadow />
        {/* Surplatine : chariot chromé et ses deux boutons de déplacement. */}
        <mesh position={[0.012, 0.0045, AXE_Z - 0.046]} material={chrome} castShadow>
          <boxGeometry args={[0.092, 0.006, 0.008]} />
        </mesh>
        <mesh position={[0.058, -0.028, AXE_Z - 0.03]} material={noir} castShadow>
          <cylinderGeometry args={[0.0085, 0.0085, 0.016, 28]} />
        </mesh>
        <mesh position={[0.058, -0.046, AXE_Z - 0.03]} material={noir} castShadow>
          <cylinderGeometry args={[0.0065, 0.0065, 0.014, 28]} />
        </mesh>
        <mesh position={[0.058, -0.03, AXE_Z - 0.03]} material={chrome}>
          <cylinderGeometry args={[0.003, 0.003, 0.05, 16]} />
        </mesh>
        <mesh position={[0.017, -0.03, AXE_Z + 0.01]} rotation={[0, 0, Math.PI / 2]} material={chrome}>
          <cylinderGeometry args={[0.0015, 0.0015, 0.016, 8]} />
        </mesh>
        {prep && (
          <group position={[-centre[0] / 1000, 0.0005, AXE_Z - centre[1] / 1000]}>
            <mesh material={verre} position={[0, 0.0007, 0]}>
              <boxGeometry args={[0.076, 0.0012, 0.026]} />
            </mesh>
            <mesh position={[0, 0.0014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.0075, 32]} />
              <meshStandardMaterial color={colorant ? teinteColoree : teinteNue} roughness={0.5} transparent opacity={colorant ? 0.85 : 0.6} />
            </mesh>
            <mesh material={verre} position={[0, 0.0017, 0]}>
              <boxGeometry args={[0.022, 0.0003, 0.022]} />
            </mesh>
            {huile && (
              <mesh position={[0, 0.0019, 0]} scale={[1, 0.28, 1]}>
                <sphereGeometry args={[0.0032, 24, 12]} />
                <meshPhysicalMaterial color="#f3dc8e" transparent opacity={0.6} roughness={0.05} clearcoat={1} />
              </mesh>
            )}
            {etiquetteLame && (
              <mesh position={[-0.029, 0.00135, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.018, 0.022]} />
                <meshStandardMaterial map={etiquetteLame} roughness={0.85} />
              </mesh>
            )}
          </group>
        )}
      </group>
      {/* Revolver et objectifs. */}
      <group position={REVOLVER}>
        <group ref={revolverRef} rotation={[0, angleCible, 0]}>
          <mesh geometry={geos.revolver} material={chrome} castShadow />
          {OBJECTIFS_3D.map((o, i) => {
            const a = (i * Math.PI) / 2;
            return (
              <group key={o.g} position={[Math.sin(a) * RAYON_REVOLVER, -0.006, Math.cos(a) * RAYON_REVOLVER]}>
                <Objectif o={o} chrome={chrome} actif={o.g === objectif} onChoisir={onObjectif} />
              </group>
            );
          })}
        </group>
      </group>
      {/* Tête et oculaire incliné vers l'élève. */}
      <group position={[0, 0.262, -0.012]}>
        <mesh geometry={geos.tete} material={email} castShadow />
        <group position={[0, 0.05, 0.004]} rotation={[0.72, 0, 0]}>
          <mesh geometry={geos.tube} material={noir} castShadow />
          <group
            position={[0, 0.07, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onOculaire?.();
            }}
          >
            <mesh material={noir}>
              <cylinderGeometry args={[0.0145, 0.0145, 0.018, 28]} />
            </mesh>
            <mesh position={[0, 0.001, 0]} material={chrome}>
              <cylinderGeometry args={[0.0166, 0.0166, 0.003, 36]} />
            </mesh>
            <mesh geometry={geos.oeilleton} material={noir} position={[0, 0.008, 0]} />
          </group>
        </group>
      </group>
      {/* Patins et plaque. */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => (
        <mesh key={`${a}${b}`} position={[a * 0.066, 0.001, b * 0.092 - 0.012]} material={noir}>
          <cylinderGeometry args={[0.013, 0.013, 0.006, 24]} />
        </mesh>
      ))}
      {plaque && (
        <mesh position={[0, 0.021, 0.1121]}>
          <planeGeometry args={[0.052, 0.0098]} />
          <meshStandardMaterial map={plaque} roughness={0.4} />
        </mesh>
      )}
      {/* Interrupteur. */}
      <mesh position={[0.075, 0.03, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.005, 0.005, 0.01, 16]} />
        <meshStandardMaterial color={lumiere ? '#3bb85c' : '#444'} emissive={lumiere ? '#2bd46a' : '#000'} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

/** Boîte de lames ouverte : rangées de lames, la lame en cours sur le microscope manque. */
export function BoiteLames({ preps, prep, onChoisir, noms = {}, ...props }) {
  const bois = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7a5233', roughness: 0.7 }), []);
  const verre = useVerre({ opacite: 0.3, bord: 0.8 });
  return (
    <group {...props}>
      <mesh position={[0, 0.008, 0]} material={bois} castShadow receiveShadow>
        <boxGeometry args={[0.1, 0.016, 0.092]} />
      </mesh>
      <mesh position={[0, 0.03, -0.05]} rotation={[-0.35, 0, 0]} material={bois} castShadow>
        <boxGeometry args={[0.1, 0.05, 0.006]} />
      </mesh>
      {preps.map((p, i) => (
        <LameRangee key={p} p={p} i={i} n={preps.length} absente={p === prep} verre={verre} onChoisir={onChoisir} nom={noms[p]} />
      ))}
    </group>
  );
}

function LameRangee({ p, i, n, absente, verre, onChoisir, nom }) {
  const z = -0.036 + (i * 0.072) / Math.max(1, n - 1);
  const tex = useTexte(nom ?? p, { fond: '#f6f3ea', encre: '#1f3a73', largeur: 160, hauteur: 40, taille: 22 });
  if (absente) return null;
  return (
    <group
      position={[0, 0.019, z]}
      onClick={(e) => {
        e.stopPropagation();
        onChoisir?.(p);
      }}
    >
      <mesh material={verre}>
        <boxGeometry args={[0.076, 0.0012, 0.0075]} />
      </mesh>
      <mesh position={[0.008, 0.0007, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.006, 0.0045]} />
        <meshStandardMaterial color={TEINTE_PREP[p][p === 'racine' ? 1 : 0]} />
      </mesh>
      {tex && (
        <mesh position={[-0.024, 0.0008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.024, 0.0052]} />
          <meshStandardMaterial map={tex} roughness={0.85} />
        </mesh>
      )}
    </group>
  );
}
