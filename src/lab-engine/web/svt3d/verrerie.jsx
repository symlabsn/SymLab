'use client';
// Verrerie et appareils de laboratoire réalistes (bibliothèque SVT) : cloche sur plaque, bécher
// gradué, tube à essai, cristallisoir, boîte de Petri, flacon compte-gouttes, plaque chauffante,
// lampe de bureau réglable, console d'acquisition à écran. Le verre a un reflet de bord (effet de
// Fresnel) pour que sa silhouette se lise comme sur une photographie.
// Échelle : 1 unité = 1 m.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Particules, useAmbiance } from './Ambiance';
import { rythme } from './commandes';
import { revolution } from './geometrie';
import { metalBrosse, repeter } from './textures';

/** Matériau de verre : transparent, reflets, bord plus opaque (Fresnel). */
export function materiauVerre({ teinte = '#eef6fa', opacite = 0.12, bord = 0.55 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: teinte, roughness: 0.03, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: opacite, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.8 });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float fres = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.6);
      diffuseColor.a = mix(diffuseColor.a, ${bord.toFixed(2)}, fres);
      outgoingLight += vec3(0.22) * fres;
      #include <opaque_fragment>`,
    );
  };
  m.customProgramCacheKey = () => `verre-${bord.toFixed(2)}`;
  return m;
}

export function useVerre(opts = {}) {
  const cle = JSON.stringify(opts);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => materiauVerre(opts), [cle]);
}

/** Liquide transparent (eau, alcool, eau iodée). */
export function materiauLiquide(couleur = '#cfe8f5', opacite = 0.45) {
  return new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.05, clearcoat: 1, transparent: true, opacity: opacite, depthWrite: false });
}

/** Cloche de verre (paroi droite, dôme, col fermé par un bouchon percé). Base à y = 0. */
export function Cloche({ rayon = 0.15, hauteur = 0.38, col = 0.024, bouchon = true, children, ...props }) {
  const verre = useVerre({ opacite: 0.07, bord: 0.5 });
  const geo = useMemo(() => {
    const pts = [[rayon + 0.004, 0], [rayon, 0.008], [rayon, hauteur * 0.6]];
    const yDome = hauteur * 0.6;
    const hDome = hauteur * 0.32;
    for (let i = 1; i <= 14; i++) {
      const a = (i / 14) * (Math.PI / 2);
      pts.push([Math.max(col, rayon * Math.cos(a)), yDome + hDome * Math.sin(a)]);
    }
    pts.push([col, hauteur * 0.97], [col + 0.003, hauteur]);
    return revolution(pts, 64);
  }, [rayon, hauteur, col]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={5} />
      {/* bord dépoli posé sur la plaque */}
      <mesh position={[0, 0.004, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={5}>
        <torusGeometry args={[rayon + 0.002, 0.005, 10, 64]} />
        <meshPhysicalMaterial color="#e6eef0" roughness={0.6} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      {bouchon && (
        <mesh position={[0, hauteur + 0.012, 0]} castShadow>
          <cylinderGeometry args={[col + 0.006, col - 0.002, 0.03, 24]} />
          <meshStandardMaterial color="#3b3f45" roughness={0.75} />
        </mesh>
      )}
      {children}
    </group>
  );
}

/** Plaque de verre épaisse (tranche verdâtre) avec un anneau de graisse sous la cloche. */
export function PlaqueVerre({ cote = 0.36, rayonCloche = 0.15, ...props }) {
  return (
    <group {...props}>
      <mesh position={[0, 0.005, 0]} receiveShadow renderOrder={4}>
        <boxGeometry args={[cote, 0.01, cote]} />
        <meshPhysicalMaterial color="#cfe7df" roughness={0.05} clearcoat={1} transparent opacity={0.42} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.0105, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[rayonCloche + 0.002, 0.004, 6, 64]} />
        <meshPhysicalMaterial color="#f3eedb" roughness={0.3} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/** Texture de graduations blanches (bécher, éprouvette) avec le volume nominal. */
function useGraduations(volume, n = 5) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 3;
    for (let i = 1; i <= n; i++) {
      const y = 236 - (i / (n + 1)) * 200;
      g.beginPath();
      g.moveTo(100, y);
      g.lineTo(i % 2 ? 128 : 140, y);
      g.stroke();
      if (i % 2 === 0) {
        g.font = 'bold 15px system-ui, sans-serif';
        g.fillText(String(Math.round((i / (n + 1)) * volume)), 146, y + 5);
      }
    }
    g.font = 'bold 18px system-ui, sans-serif';
    g.fillText(`${volume} mL`, 100, 26);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [volume, n]);
}

/** Bécher gradué avec son liquide (remplissage de 0 à 1). */
export function Becher({ rayon = 0.035, hauteur = 0.095, remplissage = 0.6, couleur = '#cfe8f5', opaciteLiquide = 0.42, volume = 250, children, ...props }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const grad = useGraduations(volume);
  const geo = useMemo(() => revolution([[0, 0.001], [rayon - 0.003, 0], [rayon, 0.004], [rayon, hauteur], [rayon + 0.003, hauteur + 0.002]], 40), [rayon, hauteur]);
  const liquide = useMemo(() => materiauLiquide(couleur, opaciteLiquide), [couleur, opaciteLiquide]);
  const h = Math.max(0.002, hauteur * remplissage);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      {remplissage > 0 && (
        <mesh position={[0, h / 2 + 0.002, 0]} material={liquide} renderOrder={3}>
          <cylinderGeometry args={[rayon - 0.0015, rayon - 0.0015, h, 36]} />
        </mesh>
      )}
      <mesh position={[0, hauteur * 0.5, 0]} renderOrder={7}>
        <cylinderGeometry args={[rayon + 0.0005, rayon + 0.0005, hauteur * 0.9, 36, 1, true, -0.5, 1]} />
        <meshBasicMaterial map={grad} transparent depthWrite={false} side={THREE.FrontSide} />
      </mesh>
      {children}
    </group>
  );
}

/** Tube à essai à fond rond, avec son liquide. */
export function TubeEssai({ rayon = 0.011, hauteur = 0.15, remplissage = 0.5, couleur = '#f2f5e8', opaciteLiquide = 0.5, children, ...props }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.65 });
  const geo = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * (Math.PI / 2);
      pts.push([rayon * Math.sin(a), rayon * (1 - Math.cos(a))]);
    }
    pts.push([rayon, hauteur], [rayon + 0.0015, hauteur + 0.002]);
    return revolution(pts, 28);
  }, [rayon, hauteur]);
  const liquide = useMemo(() => materiauLiquide(couleur, opaciteLiquide), [couleur, opaciteLiquide]);
  const h = hauteur * remplissage;
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <mesh position={[0, h / 2 + rayon * 0.3, 0]} material={liquide} renderOrder={3}>
        <cylinderGeometry args={[rayon - 0.0012, rayon - 0.0012, h, 24]} />
      </mesh>
      {children}
    </group>
  );
}

/** Cristallisoir (récipient large et bas) avec son liquide. */
export function Cristallisoir({ rayon = 0.06, hauteur = 0.045, remplissage = 0.6, couleur = '#d6ecf7', opaciteLiquide = 0.38, children, ...props }) {
  return (
    <Becher rayon={rayon} hauteur={hauteur} remplissage={remplissage} couleur={couleur} opaciteLiquide={opaciteLiquide} volume={500} {...props}>
      {children}
    </Becher>
  );
}

/** Boîte de Petri (fond seul), avec un film de liquide éventuel. */
export function BoitePetri({ rayon = 0.05, liquide = null, children, ...props }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.7 });
  const geo = useMemo(() => revolution([[0, 0.0008], [rayon - 0.002, 0], [rayon, 0.002], [rayon, 0.012], [rayon + 0.0012, 0.0125]], 48), [rayon]);
  const mat = useMemo(() => (liquide ? materiauLiquide(liquide, 0.55) : null), [liquide]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      {mat && (
        <mesh position={[0, 0.0035, 0]} material={mat} renderOrder={4}>
          <cylinderGeometry args={[rayon - 0.0015, rayon - 0.0015, 0.004, 40]} />
        </mesh>
      )}
      {children}
    </group>
  );
}

/** Flacon compte-gouttes en verre brun, avec sa pipette et son étiquette. */
export function FlaconCompteGouttes({ etiquette = 'Eau iodée', teinte = '#5a2d0c', ...props }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#f6f2e6';
    g.fillRect(0, 0, 256, 128);
    g.strokeStyle = '#1553c1';
    g.lineWidth = 6;
    g.strokeRect(6, 6, 244, 116);
    g.fillStyle = '#10233f';
    g.textAlign = 'center';
    // Une étiquette longue s'écrit sur deux lignes.
    const mots = etiquette.split(' ');
    const lignes = etiquette.length > 12 ? [mots.slice(0, -1).join(' '), mots.at(-1)] : [etiquette];
    g.font = `bold ${lignes.length > 1 ? 32 : 34}px system-ui, sans-serif`;
    lignes.forEach((l, i) => g.fillText(l, 128, lignes.length > 1 ? 58 + i * 36 : 74, 215));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [etiquette]);
  const geo = useMemo(() => revolution([[0, 0], [0.022, 0], [0.024, 0.004], [0.024, 0.05], [0.02, 0.062], [0.009, 0.068], [0.009, 0.078]], 36), []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color={teinte} roughness={0.08} clearcoat={1} transparent opacity={0.88} />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.0245, 0.0245, 0.03, 36, 1, true, -1.1, 2.2]} />
        <meshStandardMaterial map={tex} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.084, 0]} castShadow>
        <cylinderGeometry args={[0.011, 0.011, 0.012, 20]} />
        <meshStandardMaterial color="#1e1f22" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.1, 0]} castShadow>
        <capsuleGeometry args={[0.008, 0.016, 6, 14]} />
        <meshStandardMaterial color="#141414" roughness={0.65} />
      </mesh>
    </group>
  );
}

/** Plaque chauffante de laboratoire : plateau céramique rougeoyant quand elle chauffe. */
export function PlaqueChauffante({ allumee = true, children, ...props }) {
  const corps = useMemo(() => repeter(metalBrosse(), 1, 1), []);
  return (
    <group {...props}>
      <mesh position={[0, 0.026, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.17, 0.052, 0.2]} />
        <meshStandardMaterial color="#e9ecef" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.053, -0.01]} receiveShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.004, 40]} />
        <meshStandardMaterial {...corps} color="#222428" metalness={0.2} roughness={0.25} emissive={allumee ? '#a3240e' : '#000000'} emissiveIntensity={allumee ? 0.25 : 0} />
      </mesh>
      <mesh position={[0.045, 0.026, 0.101]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.011, 0.011, 0.012, 20]} />
        <meshStandardMaterial color="#2b2f36" roughness={0.4} />
      </mesh>
      <mesh position={[-0.05, 0.03, 0.1005]}>
        <sphereGeometry args={[0.004, 10, 10]} />
        <meshStandardMaterial color={allumee ? '#ff3b1f' : '#5a1d14'} emissive={allumee ? '#ff3b1f' : '#000000'} emissiveIntensity={allumee ? 2 : 0} />
      </mesh>
      <group position={[0, 0.055, -0.01]}>{children}</group>
    </group>
  );
}

/** Bulles qui montent dans un liquide chaud (ébullition) et vapeur au-dessus. */
export function Ebullition({ rayon = 0.03, hauteur = 0.06, force = 1, vapeur = true }) {
  return (
    <>
      <Particules
        nombre={Math.round(40 * force)}
        taille={0.006}
        couleur="#ffffff"
        opacite={0.85}
        graine={11}
        init={(i, p, r, premier) => {
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * rayon * 0.9;
          p.x = Math.cos(a) * d;
          p.z = Math.sin(a) * d;
          p.y = premier ? r() * hauteur : 0.002;
          p.vy = 0.05 + r() * 0.08;
        }}
        maj={(p, dt) => {
          p.y += p.vy * dt;
          return p.y < hauteur;
        }}
      />
      {vapeur && (
        <Particules
          nombre={Math.round(24 * force)}
          taille={0.03}
          couleur="#ffffff"
          opacite={0.12}
          graine={12}
          init={(i, p, r, premier) => {
            p.x = (r() - 0.5) * rayon;
            p.z = (r() - 0.5) * rayon;
            p.y = hauteur + (premier ? r() * 0.12 : 0.01);
            p.vy = 0.03 + r() * 0.03;
            p.vx = (r() - 0.5) * 0.01;
          }}
          maj={(p, dt) => {
            p.y += p.vy * dt;
            p.x += p.vx * dt;
            return p.y < hauteur + 0.16;
          }}
        />
      )}
    </>
  );
}

/**
 * Lampe de bureau articulée : socle, mât, bras, abat-jour orienté vers le bas. `intensite` de 0 à
 * 1 : ampoule, cône de lumière et projecteur. Le projecteur éclaire le point (0, -hauteurBras, porte).
 */
export function LampeBureau({ intensite = 0, hauteur = 0.72, porte = 0.3, ...props }) {
  const cible = useMemo(() => new THREE.Object3D(), []);
  const spot = useRef();
  const metal = useMemo(() => repeter(metalBrosse(), 1, 1), []);
  useEffect(() => {
    if (spot.current) spot.current.target = cible;
  }, [cible]);
  const on = intensite > 0;
  return (
    <group {...props}>
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.07, 0.078, 0.024, 36]} />
        <meshStandardMaterial color="#2a2d33" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, hauteur / 2, 0]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, hauteur, 14]} />
        <meshStandardMaterial {...metal} color="#c9cdd2" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, hauteur, porte / 2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.007, 0.007, porte, 12]} />
        <meshStandardMaterial {...metal} color="#c9cdd2" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, hauteur, 0]}>
        <sphereGeometry args={[0.013, 14, 14]} />
        <meshStandardMaterial color="#2a2d33" roughness={0.4} metalness={0.4} />
      </mesh>
      <group position={[0, hauteur - 0.01, porte]}>
        <mesh position={[0, -0.03, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.075, 0.08, 36, 1, true]} />
          <meshStandardMaterial color="#1f5f9e" roughness={0.35} metalness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.04, 0]}>
          <sphereGeometry args={[0.024, 20, 16]} />
          <meshStandardMaterial color="#fffaf0" emissive="#fff1c4" emissiveIntensity={on ? 2.5 * intensite + 0.4 : 0} roughness={0.3} />
        </mesh>
        {on && (
          <mesh position={[0, -0.21, 0]} renderOrder={8}>
            <cylinderGeometry args={[0.07, 0.19, 0.34, 40, 1, true]} />
            <meshBasicMaterial color="#fff3c2" transparent opacity={0.012 + 0.025 * intensite} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
        )}
        <primitive object={cible} position={[0, -0.6, 0]} />
        <spotLight ref={spot} position={[0, -0.04, 0]} angle={0.62} penumbra={0.55} intensity={on ? 1.6 * intensite : 0} distance={1.6} decay={1.6} color="#fff2d6" />
      </group>
    </group>
  );
}

/** Console d'acquisition : boîtier sur béquille avec un écran (texture fournie). */
export function ConsoleAcquisition({ ecran, ...props }) {
  return (
    <group {...props}>
      <group rotation={[-0.32, 0, 0]} position={[0, 0.1, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.2, 0.03]} />
          <meshStandardMaterial color="#2c3138" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.008, 0.0155]}>
          <planeGeometry args={[0.26, 0.15]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.088, 0.0155]}>
          <planeGeometry args={[0.05, 0.008]} />
          <meshBasicMaterial color="#58d68d" />
        </mesh>
      </group>
      <mesh position={[0, 0.06, -0.06]} rotation={[0.5, 0, 0]} castShadow>
        <boxGeometry args={[0.2, 0.12, 0.01]} />
        <meshStandardMaterial color="#23272d" roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Câble souple entre deux points (sonde → console). */
export function Cable({ de, vers, mou = 0.08, rayon = 0.004, couleur = '#1b1d21' }) {
  const geo = useMemo(() => {
    const a = new THREE.Vector3(...de);
    const b = new THREE.Vector3(...vers);
    const m = a.clone().lerp(b, 0.5);
    m.y = Math.min(a.y, b.y) - mou;
    const courbe = new THREE.CatmullRomCurve3([a, a.clone().lerp(m, 0.5).setY(a.y + 0.02), m, b.clone().lerp(m, 0.4), b]);
    return new THREE.TubeGeometry(courbe, 48, rayon, 8, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [de.join(), vers.join(), mou, rayon]);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color={couleur} roughness={0.55} />
    </mesh>
  );
}

/** Écran dessiné sur une toile, redessiné quand `cle` change. */
export function useEcran(dessiner, cle, { largeur = 512, hauteur = 300 } = {}) {
  const { canvas, tex } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = largeur;
    c.height = hauteur;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return { canvas: c, tex: t };
  }, [largeur, hauteur]);
  useEffect(() => {
    dessiner(canvas.getContext('2d'), canvas.width, canvas.height);
    tex.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, canvas, tex]);
  return tex;
}

/** Fait tourner doucement un objet (mise en valeur). */
export function useRotationLente(ref, vitesse = 0.3) {
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    if (anime && ref.current) ref.current.rotation.y += vitesse * Math.min(dt, 0.05) * rythme();
  });
}
