'use client';
// Poste « Maison » : une pièce ouverte vers nous. La journée défile, chaque appareil marche à ses heures
// et le compteur additionne les kilowattheures (même calcul que le modèle).
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { allume, cumul, puissance, APPAREILS } from '@/lab-engine/models/energie/modele';
import { fr } from '@/lab-engine/core/atelier';
import { une } from '../commun/mesures';
import { geoTissu, matBois } from '../commun/marche';
import { matTissu } from '../commun/tissus';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { EnvironnementCalcule, Interactif, Particules, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Habitant } from '../svt3d/habitants';
import { enduit, repeter } from '../svt3d/textures';
import { Natte } from '../svt3d/village';
import { Afficheur } from '../travail/Defile';
import { lueurDouce } from './lueur';
import { prises } from './noms';

const DUREE = 16;
const REPOS = 20;
const L = 7.6;
const P = 4.2;
const H = 2.9;
/** Clarté du dehors selon l'heure : 0 la nuit, 1 en plein jour. */
const clarte = (t) => THREE.MathUtils.smoothstep(t, 5.8, 8) * (1 - THREE.MathUtils.smoothstep(t, 17.8, 19.6));

/** Heure affichée : 20 h au repos, puis 0 à 24 h pendant le film. */
function useJournee(numero) {
  const film = useRef({ t: REPOS, marche: false });
  const premier = useRef(numero);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    if (premier.current === numero) return;
    premier.current = numero;
    Object.assign(film.current, anime ? { t: 0, marche: true } : { t: 24, marche: false });
    invalidate();
  }, [numero, anime, invalidate]);
  useFrame((_, dt) => {
    const f = film.current;
    if (!f.marche) return;
    f.t = Math.min(24, f.t + (Math.min(dt, 0.1) * rythme() * 24) / DUREE);
    if (f.t >= 24) f.marche = false;
    invalidate();
  });
  return film;
}
/** Appareils en marche, relus à chaque image ; ne redessine que si la liste change. */
function useEnMarche(film, m) {
  const calcul = () => {
    const t = Math.min(23.99, film.current.t);
    return Object.keys(APPAREILS).filter((a) => allume(a, m.heures[a], t)).join();
  };
  const [liste, setListe] = useState(calcul);
  useFrame(() => {
    const l = calcul();
    if (l !== liste) setListe(l);
  });
  return new Set(liste.split(','));
}

const matCarrelage = () =>
  une('m-carrelage', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++) {
        g.fillStyle = (i + j) % 2 ? '#d9cdb8' : '#e8dfcd';
        g.fillRect(i * 256, j * 256, 256, 256);
        for (let k = 0; k < 260; k++) {
          g.fillStyle = `rgba(${120 + Math.random() * 60},100,70,${0.05 + Math.random() * 0.07})`;
          g.fillRect(i * 256 + Math.random() * 256, j * 256 + Math.random() * 256, 1 + Math.random() * 5, 1 + Math.random() * 3);
        }
      }
    for (const v of [0, 256, 512]) {
      g.fillStyle = '#a99b83';
      g.fillRect(0, v - 2.5, 512, 5);
      g.fillRect(v - 2.5, 0, 5, 512);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(L / 0.9, P / 0.9);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.32 });
  });
const matMur = (c) => une(`m-mur${c}`, () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#f4eee2'), 0.4), color: c, roughness: 0.92 }));

/** Murs, sol, fenêtre dont le ciel change avec l'heure, porte. */
function Piece({ film }) {
  const ciel = useRef();
  const jardin = useRef();
  const soleil = useRef();
  const ambiance = useRef(); const [fond, cour] = [useRef(), useRef()];
  // Toit de tôle ondulée : la pièce est ouverte sur la cour, côté élève.
  const tole = useMemo(() => {
    const o = new THREE.PlaneGeometry(L + 0.8, P + 0.7, 220, 1); const p = o.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.035 * Math.sin(p.getX(i) * 34)); o.rotateX(-Math.PI / 2); o.computeVertexNormals(); return o;
  }, []);
  const [nuit, jour, soir, vert, sombre, sableJour, sableNuit] = useMemo(() => ['#16213f', '#a9d3f2', '#f0a25a', '#6f8f4e', '#10201c', '#d9bd8a', '#4c4a55'].map((c) => new THREE.Color(c)), []);
  useFrame(() => {
    const t = film.current.t;
    const k = clarte(t);
    const s = Math.max(0, 1 - Math.abs(t - 18.8) / 0.9, 1 - Math.abs(t - 6.7) / 0.9);
    ciel.current?.color.copy(nuit).lerp(jour, k).lerp(soir, s * 0.75);
    jardin.current?.color.copy(sombre).lerp(vert, k);
    if (fond.current?.isColor) fond.current.copy(nuit).lerp(jour, k).lerp(soir, s * 0.55);
    cour.current?.color.copy(sableNuit).lerp(sableJour, k);
    if (soleil.current) soleil.current.intensity = 0.25 + 2.1 * k;
    if (ambiance.current) ambiance.current.intensity = 0.3 + 0.55 * k;
  });
  const murFenetre = useMemo(() => {
    const s = new THREE.Shape([[-L / 2, 0], [L / 2, 0], [L / 2, H], [-L / 2, H]].map(([x, y]) => new THREE.Vector2(x, y)));
    const f = new THREE.Path([[-1.05, 1.15], [0.15, 1.15], [0.15, 2.2], [-1.05, 2.2]].map(([x, y]) => new THREE.Vector2(x, y)));
    s.holes.push(f);
    return new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false });
  }, []);
  return (
    <>
      <color ref={fond} attach="background" args={['#20283a']} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow><planeGeometry args={[90, 90]} /><meshStandardMaterial ref={cour} color="#d9bd8a" roughness={1} /></mesh>
      <group position={[0, H, 0.1]}>
        <mesh position={[0, 0.07, P / 2 + 0.05]} material={matBois('fonce')} castShadow><boxGeometry args={[L + 0.5, 0.14, 0.12]} /></mesh>
        <mesh geometry={tole} position={[0, 0.19, 0]} castShadow><meshStandardMaterial color="#a9744f" metalness={0.35} roughness={0.55} side={THREE.DoubleSide} /></mesh>
      </group>
      <EnvironnementCalcule type="salle" intensite={0.32} />
      <hemisphereLight ref={ambiance} args={['#eef3ff', '#a08a6c', 0.8]} />
      <directionalLight ref={soleil} position={[-3.5, 6, 7]} intensity={2} color="#fff0d8" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={4.5} shadow-camera-bottom={-3} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={matCarrelage()}>
        <planeGeometry args={[L, P]} />
      </mesh>
      <mesh position={[0, -0.1, 0]} material={matMur('#c9b796')}>
        <boxGeometry args={[L + 0.28, 0.19, P + 0.14]} />
      </mesh>
      <mesh geometry={murFenetre} position={[0, 0, -P / 2 - 0.14]} material={matMur('#f0d9a8')} receiveShadow castShadow />
      <mesh position={[0, 0.5, -P / 2 + 0.004]} receiveShadow>
        <planeGeometry args={[L, 1]} />
        <meshStandardMaterial color="#3f8f86" roughness={0.6} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (L / 2 + 0.07), H / 2, 0]} material={matMur('#efe0bd')} receiveShadow castShadow>
          <boxGeometry args={[0.14, H, P]} />
        </mesh>
      ))}
      <mesh position={[-0.45, 1.67, -P / 2 - 0.5]}>
        <planeGeometry args={[2.4, 2]} />
        <meshBasicMaterial ref={ciel} toneMapped={false} />
      </mesh>
      <mesh position={[-0.45, 1.32, -P / 2 - 0.42]}>
        <planeGeometry args={[2.4, 0.5]} />
        <meshBasicMaterial ref={jardin} toneMapped={false} />
      </mesh>
      {/* Cadre et grille de la fenêtre */}
      {[[-0.45, 1.13, 1.32, 0.07], [-0.45, 2.22, 1.32, 0.07]].map(([x, y, l, h]) => (
        <mesh key={y} position={[x, y, -P / 2 + 0.02]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[l, h, 0.1]} />
        </mesh>
      ))}
      {[-1.06, -0.75, -0.45, -0.15, 0.16].map((x, i) => (
        <mesh key={x} position={[x, 1.67, -P / 2 + (i % 4 ? -0.06 : 0.02)]} material={i % 4 ? inox() : matBois('fonce')} castShadow>
          <boxGeometry args={[i % 4 ? 0.022 : 0.07, 1.1, i % 4 ? 0.022 : 0.1]} />
        </mesh>
      ))}
    </>
  );
}
/** Ampoule suspendue au bout d'un fil : la forme dépend du type choisi. */
function Suspension({ type, on, ...props }) {
  const spirale = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2 * 3.5;
      pts.push(new THREE.Vector3(Math.cos(a) * 0.055, -0.05 - i * 0.0019, Math.sin(a) * 0.055));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.014, 8);
  }, []);
  const teinte = type === 'incandescence' ? '#ffb45a' : type === 'fluo' ? '#f1f6ff' : '#fff1d0';
  const mat = <meshStandardMaterial color={on ? '#fff8e8' : '#e9e6dc'} emissive={teinte} emissiveIntensity={on ? 2.4 : 0} roughness={0.3} toneMapped={!on} />;
  return (
    <group {...props}>
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.52, 6]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[0, 0, 0]} material={plastiqueNoir()}>
        <cylinderGeometry args={[0.035, 0.04, 0.08, 16]} />
      </mesh>
      <mesh position={[0, 0.075, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.2, 0.11, 32, 1, true]} />
        <meshStandardMaterial color="#b4452f" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {type === 'fluo' ? (
        <mesh geometry={spirale}>{mat}</mesh>
      ) : (
        <mesh position={[0, type === 'del' ? -0.09 : -0.11, 0]} scale={type === 'del' ? [1, 0.85, 1] : [1, 1.25, 1]}>
          <sphereGeometry args={[type === 'del' ? 0.075 : 0.07, 24, 18]} />
          {mat}
        </mesh>
      )}
      {on && (
        <sprite position={[0, -0.1, 0.08]} scale={0.75}>
          <spriteMaterial map={lueurDouce()} color={teinte} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </sprite>
      )}
    </group>
  );
}
function VentilateurPlafond({ on, ...props }) {
  const pales = useRef();
  const v = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.08);
    v.current = THREE.MathUtils.damp(v.current, on ? 9 : 0, 1.6, d);
    if (!anime || v.current < 0.02 || !pales.current) return;
    pales.current.rotation.y += v.current * d * rythme();
    invalidate();
  });
  return (
    <group {...props}>
      <mesh position={[0, 0.17, 0]} material={inox()}>
        <cylinderGeometry args={[0.015, 0.015, 0.34, 10]} />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.13, 0.12, 28]} />
        <meshPhysicalMaterial color="#f3f1ea" roughness={0.35} clearcoat={0.4} />
      </mesh>
      <group ref={pales} position={[0, -0.03, 0]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
            <mesh position={[0.42, 0, 0]} rotation={[0.16, 0, 0]} castShadow material={matBois('fonce')}>
              <boxGeometry args={[0.62, 0.014, 0.14]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
function Refrigerateur({ on, ...props }) {
  const corps = une('m-frigo', () => new THREE.MeshPhysicalMaterial({ color: '#e9edf0', roughness: 0.28, clearcoat: 0.7, metalness: 0.15 }));
  return (
    <group {...props}>
      {[[0.56, 1.08], [1.42, 0.6]].map(([y, h]) => (
        <group key={y}>
          <mesh position={[0, y, 0]} material={corps} castShadow receiveShadow>
            <boxGeometry args={[0.72, h, 0.62]} />
          </mesh>
          <mesh position={[0, y, 0.325]} material={corps} castShadow>
            <boxGeometry args={[0.7, h - 0.03, 0.05]} />
          </mesh>
          <mesh position={[-0.28, y + (y < 1 ? h / 2 - 0.26 : -h / 2 + 0.2), 0.375]} material={inox()} castShadow>
            <capsuleGeometry args={[0.014, 0.26, 4, 10]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.27, 1.62, 0.353]}>
        <circleGeometry args={[0.022, 16]} />
        <meshBasicMaterial color={on ? '#35e06a' : '#39443c'} toneMapped={false} />
      </mesh>
    </group>
  );
}
/** Télévision : une partie de football dessinée en direct. */
function Television({ on, ...props }) {
  const { c, t } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 144;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return { c, t };
  }, []);
  useEffect(() => () => t.dispose(), [t]);
  const temps = useRef(0);
  const dessine = useRef(-9);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (!on) return;
    if (anime) temps.current += Math.min(dt, 0.1) * rythme();
    if (temps.current - dessine.current < 0.09) return;
    dessine.current = temps.current;
    const s = temps.current;
    const g = c.getContext('2d');
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? '#2f8f3f' : '#38a049';
      g.fillRect(i * 32, 0, 32, 144);
    }
    g.strokeStyle = 'rgba(255,255,255,.85)';
    g.lineWidth = 2;
    g.strokeRect(10, 14, 236, 118);
    g.beginPath();
    g.moveTo(128, 14);
    g.lineTo(128, 132);
    g.moveTo(150, 73);
    g.arc(128, 73, 22, 0, 7);
    g.stroke();
    const bx = 128 + Math.sin(s * 0.7) * 84;
    const by = 73 + Math.sin(s * 1.1 + 1) * 40;
    for (let i = 0; i < 12; i++) {
      const [ox, oy] = [30 + (i % 6) * 38, 34 + ((i * 53) % 80)];
      const x = ox + (bx - ox) * 0.28 + Math.sin(s * 1.3 + i) * 7;
      const y = oy + (by - oy) * 0.28 + Math.cos(s * 1.1 + i * 2) * 5;
      g.fillStyle = i % 2 ? '#ffffff' : '#e3262e';
      g.fillRect(x - 3, y - 7, 6, 8);
      g.fillStyle = '#3a2418';
      g.fillRect(x - 2, y - 11, 4, 4);
      g.fillRect(x - 3, y + 1, 2, 5);
      g.fillRect(x + 1, y + 1, 2, 5);
    }
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(bx, by, 3, 0, 7);
    g.fill();
    t.needsUpdate = true;
    invalidate();
  });
  return (
    <group {...props}>
      <mesh position={[0, 0.26, 0]} material={matBois('fonce')} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.44, 0.45]} />
      </mesh>
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.27, 0.228]} material={matBois('clair')}>
          <boxGeometry args={[0.78, 0.34, 0.015]} />
        </mesh>
      ))}
      <mesh position={[0, 0.56, 0]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.5, 0.14, 0.18]} />
      </mesh>
      <mesh position={[0, 0.99, 0]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[1.36, 0.8, 0.07]} />
      </mesh>
      <mesh position={[0, 0.99, 0.037]}>
        <planeGeometry args={[1.28, 0.72]} />
        {on ? <meshBasicMaterial key="on" map={t} toneMapped={false} /> : <meshPhysicalMaterial key="off" color="#0b0d11" roughness={0.12} clearcoat={1} />}
      </mesh>
      {on && <pointLight position={[0, 1, 0.7]} intensity={1.1} distance={2.6} color="#bfe8c4" />}
    </group>
  );
}
const geoFer = () =>
  une('g-fer', () => {
    const s = new THREE.Shape();
    s.moveTo(-0.14, -0.065);
    s.lineTo(0.02, -0.07);
    s.quadraticCurveTo(0.13, -0.055, 0.17, 0);
    s.quadraticCurveTo(0.13, 0.055, 0.02, 0.07);
    s.lineTo(-0.14, 0.065);
    s.closePath();
    const f = (h) => new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 20 }).rotateX(-Math.PI / 2);
    return [f(0.012), f(0.06)];
  });
/** Table à repasser, pagne et fer ; le fer va et vient quand il marche. */
function Repassage({ on, ...props }) {
  const fer = useRef();
  const s = useRef(0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    if (!on || !anime || !fer.current) return;
    s.current += Math.min(dt, 0.1) * rythme() * 1.7;
    fer.current.position.x = Math.sin(s.current) * 0.26;
    invalidate();
  });
  const [semelle, coque] = geoFer();
  return (
    <group {...props}>
      {[-1, 1].map((d) => (
        <mesh key={d} position={[0, 0.42, 0]} rotation={[0, 0, d * 0.62]} material={inox()} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 1.03, 10]} />
        </mesh>
      ))}
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.35, 0.04, 0.4]} />
        <meshStandardMaterial color="#d8dde3" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.876, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={matTissu('orange')} geometry={une('g-pagne-fer', () => geoTissu(1.02, 0.4))} />
      <mesh position={[0.1, 0.72, 0.205]} receiveShadow castShadow material={matTissu('orange')} geometry={une('g-pagne-pan', () => geoTissu(0.82, 0.32))} />
      <group ref={fer} position={[0, 0.89, 0]}>
        <mesh geometry={semelle} material={inox()} castShadow />
        <mesh geometry={coque} position={[0, 0.018, 0]} scale={[0.92, 1, 0.9]} castShadow>
          <meshPhysicalMaterial color="#1f6fb8" roughness={0.3} clearcoat={0.7} />
        </mesh>
        <mesh position={[-0.02, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.02, 0.15, 6, 14]} />
          <meshPhysicalMaterial color="#16457a" roughness={0.35} clearcoat={0.5} />
        </mesh>
        {[-0.1, 0.06].map((x) => (
          <mesh key={x} position={[x, 0.115, 0]} castShadow>
            <cylinderGeometry args={[0.015, 0.018, 0.08, 10]} />
            <meshStandardMaterial color="#16457a" roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0.03, 0.09, 0.03]}>
          <sphereGeometry args={[0.009, 10, 8]} />
          <meshBasicMaterial color={on ? '#ff4d2e' : '#4a2a26'} toneMapped={false} />
        </mesh>
        {on && (
          <Particules
            nombre={36}
            graine={4}
            taille={0.13}
            opacite={0.28}
            init={(i, p, r) => Object.assign(p, { x: (r() - 0.5) * 0.24, y: 0.02 + r() * 0.35, z: (r() - 0.5) * 0.2, vy: 0.25 + r() * 0.2 })}
            maj={(p, d) => {
              p.y += p.vy * d;
              return p.y < 0.5;
            }}
          />
        )}
      </group>
    </group>
  );
}
function Compteur({ film, m, actif }) {
  const plaque = useToile(
    (g, l, h) => {
      g.fillStyle = '#e8ecef';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#1d2433';
      g.font = `800 ${h * 0.5}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('230 V · 50 Hz · kWh', l / 2, h / 2, l * 0.92);
    },
    'compteur',
    512,
    80,
  );
  const totale = () => [...actif].filter(Boolean).reduce((s, a) => s + APPAREILS[a].n * puissance(a, m.lampes), 0);
  const heure = (t) => `${String(Math.floor(Math.min(t, 23.99))).padStart(2, '0')} h ${String(Math.floor((t % 1) * 6) * 10).padStart(2, '0')}`;
  return (
    <group>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.02, 0.94, 0.14]} />
        <meshPhysicalMaterial color="#e8ecef" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <Afficheur film={film} titre="Compteur" texte={(f) => [['heure', heure(f.t)], ['puissance', `${fr(totale())} W`], ['énergie', `${fr(cumul(m, f.t), 2)} kWh`]]} l={0.94} h={0.52} position={[0, 0.1, 0.1]} />
      <mesh position={[0, -0.36, 0.072]}>
        <planeGeometry args={[0.86, 0.12]} />
        <meshStandardMaterial map={plaque} />
      </mesh>
    </group>
  );
}

const LAMPES_3D = [[-2.75, 0.35], [-0.95, 0.75], [0.95, 0.75], [2.75, 0.35]];
export function PosteMaison({ m, actions, sel }) {
  const film = useJournee(m.journee);
  const on = useEnMarche(film, m);
  const I = prises(actions, sel);
  const teinte = m.lampes === 'incandescence' ? '#ffc078' : m.lampes === 'fluo' ? '#eef4ff' : '#ffeccb';
  return (
    <>
      <Piece film={film} />
      <Interactif {...I('appareils-maison', { rayon: 0, halo: false, hauteurNom: 1.2 })}>
        {LAMPES_3D.map(([x, z]) => (
          <Suspension key={x} type={m.lampes} on={on.has('lampes')} position={[x, H - 0.55, z]} />
        ))}
        {[-1.85, 1.85].map((x) => (
          <VentilateurPlafond key={x} on={on.has('ventilateur')} position={[x, H - 0.36, -0.75]} />
        ))}
        <Television on={on.has('television')} position={[-2.65, 0.04, -1.72]} />
        <Refrigerateur on={on.has('refrigerateur')} position={[3.2, 0.01, -1.68]} />
        <Repassage on={on.has('fer')} position={[1.55, 0, 0.15]} />
      </Interactif>
      {on.has('lampes') && [-1.9, 1.9].map((x) => <pointLight key={x} position={[x, H - 0.75, 0.7]} intensity={7} distance={7} decay={1.7} color={teinte} />)}
      <Interactif {...I('compteur-energie', { position: [0.86, 1.52, -P / 2 + 0.08], rayon: 0.01, halo: false, hauteurNom: 0.66 })}>
        <Compteur film={film} m={m} actif={on} />
      </Interactif>
      <Habitant qui="femme" allure={1} pose={on.has('fer') ? 'manger' : 'debout'} taille={0.96} position={[1.6, 0, -0.32]} rotation={[0, -Math.PI / 2, 0]} />
      <Natte l={2.1} p={1.25} position={[-2.35, 0.005, 0.55]} />
      <Habitant qui="enfant" allure={2} pose="sol" position={[-2.85, 0.02, 0.6]} rotation={[0, Math.PI / 2 - 0.1, 0]} />
      <Habitant qui="homme" allure={3} pose="sol" position={[-1.95, 0.02, 0.65]} rotation={[0, Math.PI / 2 + 0.25, 0]} />
    </>
  );
}
