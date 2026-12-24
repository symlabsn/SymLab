'use client';
// Verrerie et appareils des ateliers de physique-chimie (4e). Échelle : 1 unité = 10 cm.
// Les graduations et les afficheurs sont dessinés à partir des valeurs du modèle.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { revolution } from '../svt3d/geometrie';
import { metalBrosse, repeter } from '../svt3d/textures';
import { materiauLiquide, useVerre } from '../svt3d/verrerie';

const POLICE = 'system-ui, sans-serif';
/** Toile dessinée puis transformée en texture ; redessinée quand `cle` change. */
export function useToile(dessiner, cle, l = 512, h = 256) {
  const { c, t } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = l;
    c.height = h;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { c, t };
  }, [l, h]);
  useEffect(() => {
    const g = c.getContext('2d');
    g.clearRect(0, 0, l, h);
    dessiner(g, l, h);
    t.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, c, t]);
  useEffect(() => () => t.dispose(), [t]);
  return t;
}
/** Métal poli, partagé par les supports. */
let inoxCache;
export const inox = () => (inoxCache ??= new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#cfd4da', metalness: 0.9, roughness: 0.28 }));
let noirCache;
export const plastiqueNoir = () => (noirCache ??= new THREE.MeshStandardMaterial({ color: '#23272d', roughness: 0.55 }));

/** Colonne de liquide : sa hauteur suit `h` en douceur ; surface creusée en ménisque. */
export function Liquide({ rayon, h, couleur = '#cfe8f5', opacite = 0.45, y = 0, menisque = 0.05, vitesse = 4 }) {
  const corps = useRef();
  const haut = useRef();
  const v = useRef(h);
  const mat = useMemo(() => materiauLiquide(couleur, opacite), [couleur, opacite]);
  const surface = useMemo(() => new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.04, clearcoat: 1, transparent: true, opacity: Math.min(1, opacite + 0.3), side: THREE.DoubleSide, depthWrite: false }), [couleur, opacite]);
  const coupe = useMemo(() => revolution([[0, 0], [rayon * 0.55, menisque * 0.12], [rayon * 0.82, menisque * 0.42], [rayon, menisque]], 40), [rayon, menisque]);
  const poser = () => {
    const x = Math.max(0.0005, v.current);
    corps.current.scale.y = x;
    corps.current.position.y = y + x / 2;
    haut.current.position.y = y + x;
    haut.current.visible = corps.current.visible = v.current > 0.002;
  };
  useEffect(poser);
  useFrame(({ invalidate }, dt) => {
    if (Math.abs(h - v.current) < 1e-4) return;
    v.current += (h - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * vitesse));
    if (Math.abs(h - v.current) < 6e-4) v.current = h;
    poser();
    invalidate();
  });
  return (
    <>
      <mesh ref={corps} material={mat} renderOrder={3}>
        <cylinderGeometry args={[rayon, rayon, 1, 40, 1, true]} />
      </mesh>
      <mesh position={[0, y + 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat} renderOrder={3} visible={h > 0.002}>
        <circleGeometry args={[rayon, 36]} />
      </mesh>
      <mesh ref={haut} geometry={coupe} material={surface} renderOrder={4} />
    </>
  );
}

/** Graduations imprimées sur le verre : `n` divisions, une longue toutes les `long`, chiffrées toutes les `chiffre`. */
function useEchelle(vmax, pas, chiffre, unite, encre = '#ffffff') {
  return useToile(
    (g, l, h) => {
      g.strokeStyle = g.fillStyle = encre;
      g.shadowColor = 'rgba(10,30,60,0.85)';
      g.shadowBlur = 5;
      const n = Math.round(vmax / pas);
      for (let i = 0; i <= n; i++) {
        const v = i * pas;
        const y = h - (v / vmax) * h;
        const grand = Math.abs(v / chiffre - Math.round(v / chiffre)) < 1e-6;
        const moyen = Math.abs(v / (chiffre / 2) - Math.round(v / (chiffre / 2))) < 1e-6;
        g.lineWidth = grand ? 5 : 3;
        g.beginPath();
        g.moveTo(l * 0.1, y);
        g.lineTo(l * (grand ? 0.52 : moyen ? 0.42 : 0.3), y);
        g.stroke();
        if (grand && i > 0) {
          g.font = `700 ${Math.round(l * 0.2)}px ${POLICE}`;
          g.textBaseline = 'middle';
          g.fillText(String(v), l * 0.56, Math.max(l * 0.1, y));
        }
      }
      g.font = `700 ${Math.round(l * 0.17)}px ${POLICE}`;
      g.fillText(unite, l * 0.12, l * 0.13);
    },
    `${vmax}|${pas}|${chiffre}|${unite}|${encre}`,
    256,
    1536,
  );
}

/** Éprouvette graduée : `v` en mL, hauteur utile `h` pour `vmax`. Zéro au fond. */
export function Eprouvette({ vmax = 100, v = 0, pas = 1, chiffre = 10, h = 2.1, rayon = 0.17, couleur = '#bfe0f2', opacite = 0.5, unite = 'mL', children, ...props }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const echelle = useEchelle(vmax, pas, chiffre, unite);
  const geo = useMemo(() => revolution([[0, 0.07], [rayon - 0.02, 0.065], [rayon, 0.085], [rayon, h + 0.32], [rayon + 0.03, h + 0.36]], 40), [rayon, h]);
  const pied = useMemo(() => revolution([[0, 0], [rayon * 2.1, 0], [rayon * 2.15, 0.02], [rayon * 2.05, 0.05], [rayon * 0.9, 0.075], [0, 0.075]], 6), [rayon]);
  return (
    <group {...props}>
      <mesh geometry={pied} castShadow receiveShadow>
        <meshPhysicalMaterial color="#1d4f8f" roughness={0.35} clearcoat={0.6} flatShading />
      </mesh>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <Liquide rayon={rayon - 0.012} h={(v / vmax) * h} y={0.085} couleur={couleur} opacite={opacite} menisque={0.035} />
      <mesh position={[0, 0.085 + h / 2, 0]} renderOrder={7}>
        <cylinderGeometry args={[rayon + 0.003, rayon + 0.003, h, 40, 1, true, -0.9, 1.8]} />
        <meshBasicMaterial map={echelle} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {children}
    </group>
  );
}

/** Grand bécher : `niveau` de 0 à 1. */
export function GrandBecher({ rayon = 0.42, h = 1.05, niveau = 0.6, couleur = '#cfe8f5', opacite = 0.42, vmax = 250, bec = true, children, ...props }) {
  const verre = useVerre({ opacite: 0.09, bord: 0.6 });
  const echelle = useEchelle(vmax, vmax / 10, vmax / 5, 'mL');
  const geo = useMemo(() => {
    const g = revolution([[0, 0.012], [rayon - 0.05, 0.006], [rayon - 0.01, 0.02], [rayon, 0.06], [rayon, h - 0.02], [rayon + 0.028, h]], 56);
    if (bec) {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
        const a = Math.atan2(z, x);
        const k = Math.max(0, 1 - Math.abs(a) / 0.35) * Math.max(0, (y - h * 0.86) / (h * 0.14));
        p.setX(i, x + 0.09 * k);
      }
      g.computeVertexNormals();
    }
    return g;
  }, [rayon, h, bec]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <Liquide rayon={rayon - 0.014} h={niveau * h * 0.86} y={0.02} couleur={couleur} opacite={opacite} menisque={0.03} />
      <mesh position={[0, 0.02 + h * 0.43, 0]} renderOrder={7}>
        <cylinderGeometry args={[rayon + 0.004, rayon + 0.004, h * 0.86, 48, 1, true, -0.42, 0.84]} />
        <meshBasicMaterial map={echelle} transparent depthWrite={false} opacity={0.9} toneMapped={false} />
      </mesh>
      {children}
    </group>
  );
}

/** Balance électronique : l'afficheur montre `texte` ; les enfants sont posés sur le plateau. */
export const PLATEAU = 0.47;
export function BalanceElectronique({ texte = '0,0', unite = 'g', allumee = true, teinte = '#eef1f4', children, ...props }) {
  const ecran = useToile(
    (g, l, h) => {
      g.fillStyle = allumee ? '#c6d8b0' : '#8b9681';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16210f';
      g.font = `700 ${h * 0.66}px "DejaVu Sans Mono", Menlo, Consolas, monospace`;
      g.textAlign = 'right';
      g.textBaseline = 'middle';
      if (allumee) g.fillText(texte, l * 0.82, h * 0.54, l * 0.76);
      g.font = `700 ${h * 0.34}px ${POLICE}`;
      g.fillText(unite, l * 0.95, h * 0.68);
    },
    `${texte}|${unite}|${allumee}`,
    512,
    140,
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.17, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.3, 2.2]} />
        <meshPhysicalMaterial color={teinte} roughness={0.38} clearcoat={0.5} />
      </mesh>
      {[[-0.8, -0.8], [0.8, -0.8], [-0.8, 1.05], [0.8, 1.05]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.02, z]} material={plastiqueNoir()}>
          <cylinderGeometry args={[0.08, 0.09, 0.04, 16]} />
        </mesh>
      ))}
      <mesh position={[0, 0.36, -0.12]} material={plastiqueNoir()}>
        <cylinderGeometry args={[0.22, 0.26, 0.1, 28]} />
      </mesh>
      <mesh position={[0, 0.44, -0.12]} material={inox()} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.76, 0.05, 56]} />
      </mesh>
      <mesh position={[0, 0.33, 0.86]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[1.6, 0.16, 0.24]} />
      </mesh>
      <group position={[0, 0.41, 1.02]} rotation={[-0.95, 0, 0]}>
        <mesh material={plastiqueNoir()}>
          <boxGeometry args={[1.6, 0.44, 0.06]} />
        </mesh>
        <mesh position={[-0.18, 0, 0.033]}>
          <planeGeometry args={[1.12, 0.31]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
        {[0.52, 0.68].map((x, i) => (
          <mesh key={x} position={[x, 0, 0.04]}>
            <cylinderGeometry args={[0.055, 0.055, 0.03, 20]} />
            <meshStandardMaterial color={i ? '#2f7de1' : '#d9dde2'} roughness={0.5} />
          </mesh>
        ))}
      </group>
      <group position={[0, PLATEAU, -0.12]}>{children}</group>
    </group>
  );
}

/** Statif : socle lourd, tige, et pinces à la hauteur demandée. `bras` = [[y, longueur], …], vers +x. */
export function Statif({ h = 4, bras = [], socle = [1.1, 0.7], ...props }) {
  return (
    <group {...props}>
      <mesh position={[0.18, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[socle[0], 0.1, socle[1]]} />
        <meshStandardMaterial color="#3b424c" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[0, h / 2, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.045, 0.045, h, 20]} />
      </mesh>
      {bras.map(([y, l], i) => (
        <group key={i} position={[0, y, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color="#8d2f2a" roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[-0.17, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()}>
            <cylinderGeometry args={[0.035, 0.035, 0.16, 12]} />
          </mesh>
          <mesh position={[l / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow>
            <cylinderGeometry args={[0.032, 0.032, l, 14]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Thermomètre de laboratoire en verre : longueur utile `l` de `min` à `max` (°C). Réservoir en y = 0. */
export function ThermometreVerre({ T = 20, min = -20, max = 110, l = 2.5, chiffre = 20, ...props }) {
  const echelle = useToile(
    (g, w, h) => {
      g.fillStyle = '#fbfaf4';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = g.fillStyle = '#16203a';
      for (let v = min; v <= max; v += 1) {
        const y = h - ((v - min) / (max - min)) * h;
        const d = v % 10 === 0;
        g.lineWidth = d ? 5 : 2.5;
        g.beginPath();
        g.moveTo(w * 0.42, y);
        g.lineTo(w * (d ? 0.16 : v % 5 === 0 ? 0.24 : 0.31), y);
        g.stroke();
        if (v % chiffre === 0) {
          g.font = `700 ${w * 0.19}px ${POLICE}`;
          g.textBaseline = 'middle';
          g.fillText(String(v).replace('-', '−'), w * 0.56, Math.min(h - w * 0.1, Math.max(w * 0.1, y)), w * 0.42);
        }
      }
    },
    `${min}|${max}|${chiffre}`,
    256,
    2048,
  );
  const col = useRef();
  const v = useRef(T);
  const y = (t) => ((Math.min(max, Math.max(min, t)) - min) / (max - min)) * l;
  const poser = () => {
    const h = 0.16 + y(v.current);
    col.current.scale.y = h;
    col.current.position.y = 0.04 + h / 2;
  };
  useEffect(poser);
  useFrame(({ invalidate }, dt) => {
    if (Math.abs(T - v.current) < 0.02) return;
    v.current += (T - v.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 5));
    poser();
    invalidate();
  });
  const verre = useVerre({ opacite: 0.16, bord: 0.6 });
  return (
    <group {...props}>
      <mesh position={[0, 0.05, 0]}>
        <capsuleGeometry args={[0.042, 0.09, 8, 16]} />
        <meshPhysicalMaterial color="#c8261c" roughness={0.15} clearcoat={1} emissive="#5a0a05" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={col}>
        <cylinderGeometry args={[0.014, 0.014, 1, 10]} />
        <meshStandardMaterial color="#d42a1f" emissive="#7a0d06" emissiveIntensity={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.2 + l / 2, -0.012]}>
        <planeGeometry args={[0.115, l]} />
        <meshBasicMaterial map={echelle} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.32 + l / 2, 0]} material={verre} renderOrder={7} castShadow>
        <capsuleGeometry args={[0.062, l + 0.35, 8, 20]} />
      </mesh>
    </group>
  );
}

/** Flacon à étiquette : `contenu` = couleur du liquide ou de la poudre, `poudre` pour un solide en grains. */
export function Flacon({ etiquette = '', sous = '', couleur = '#e8e2d0', poudre = false, niveau = 0.65, bouchon = '#23272d', r = 0.24, h = 0.72, teinte = '#eef6fa', ...props }) {
  const verre = useVerre({ opacite: teinte === '#eef6fa' ? 0.14 : 0.5, bord: 0.6, teinte });
  const tex = useToile(
    (g, l, H) => {
      g.fillStyle = '#fdfbf4';
      g.fillRect(0, 0, l, H);
      g.strokeStyle = '#1553c1';
      g.lineWidth = 10;
      g.strokeRect(8, 8, l - 16, H - 16);
      g.fillStyle = '#10233f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${H * 0.3}px ${POLICE}`;
      g.fillText(etiquette, l / 2, H * (sous ? 0.38 : 0.52), l * 0.88);
      g.font = `600 ${H * 0.2}px ${POLICE}`;
      g.fillText(sous, l / 2, H * 0.72, l * 0.88);
    },
    `${etiquette}|${sous}`,
    512,
    256,
  );
  const geo = useMemo(() => revolution([[0, 0.01], [r - 0.03, 0], [r, 0.03], [r, h * 0.72], [r * 0.82, h * 0.84], [r * 0.45, h * 0.9], [r * 0.45, h]], 40), [r, h]);
  return (
    <group {...props}>
      <mesh position={[0, h * 0.36 * niveau + 0.02, 0]} renderOrder={2} castShadow={poudre}>
        <cylinderGeometry args={[r - 0.02, r - 0.02, h * 0.72 * niveau, 36]} />
        {poudre ? <meshStandardMaterial color={couleur} roughness={0.95} /> : <meshPhysicalMaterial color={couleur} roughness={0.08} clearcoat={1} transparent opacity={0.6} depthWrite={false} />}
      </mesh>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <mesh position={[0, h * 0.36, 0]} renderOrder={7}>
        <cylinderGeometry args={[r + 0.004, r + 0.004, h * 0.4, 36, 1, true, -1.1, 2.2]} />
        <meshStandardMaterial map={tex} roughness={0.75} />
      </mesh>
      <mesh position={[0, h + 0.03, 0]} castShadow>
        <cylinderGeometry args={[r * 0.52, r * 0.56, 0.13, 28]} />
        <meshStandardMaterial color={bouchon} roughness={0.55} />
      </mesh>
    </group>
  );
}

/** Flamme : deux langues qui vacillent, et sa lumière. */
export function Flamme({ h = 0.5, couleur = '#ff9a2e', coeur = '#fff3c4', bleu = false, lumiere = 1.2, ...props }) {
  const a = useRef();
  const lampe = useRef();
  const { anime } = useAmbiance();
  const geo = useMemo(() => revolution(new THREE.CatmullRomCurve3([[0, 0], [0.12, 0.05], [0.19, 0.18], [0.17, 0.38], [0.1, 0.65], [0.035, 0.88], [0, 1]].map(([r, y]) => new THREE.Vector3(r, y, 0))).getPoints(36).map((p) => [Math.max(0, p.x), p.y]), 32), []);
  const t = useRef(Math.random() * 9);
  useFrame((_, dt) => {
    if (!anime || !a.current) return;
    t.current += Math.min(dt, 0.05) * rythme();
    const s = 1 + 0.07 * Math.sin(t.current * 13) + 0.05 * Math.sin(t.current * 21.7);
    a.current.scale.set(1 + 0.05 * Math.sin(t.current * 17), s, 1);
    a.current.rotation.z = 0.05 * Math.sin(t.current * 5.3);
    if (lampe.current) lampe.current.intensity = lumiere * (0.9 + 0.12 * Math.sin(t.current * 15));
  });
  const [c1, c2] = bleu ? ['#3f7bff', '#bfe0ff'] : [couleur, coeur];
  return (
    <group {...props}>
      <group ref={a}>
        <mesh geometry={geo} scale={[h, h, h]} renderOrder={9}>
          <meshBasicMaterial color={c1} transparent opacity={0.62} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={geo} scale={[h * 0.55, h * 0.62, h * 0.55]} position={[0, h * 0.04, 0]} renderOrder={10}>
          <meshBasicMaterial color={c2} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {lumiere > 0 && <pointLight ref={lampe} position={[0, h * 0.6, 0]} color={bleu ? '#8fb4ff' : '#ffb35c'} intensity={lumiere} distance={5} decay={1.7} />}
    </group>
  );
}
