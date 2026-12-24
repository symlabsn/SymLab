'use client';
// Dynamomètre à ressort, masses marquées, pierre et balance à plateaux.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useAmbiance } from '../svt3d/Ambiance';
import { rocher } from '../svt3d/geometrie';
import { metalBrosse, repeter, sol } from '../svt3d/textures';
import { useVerre } from '../svt3d/verrerie';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';

const POLICE = 'system-ui, sans-serif';
let _laiton;
export const laiton = () => (_laiton ??= new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#d6a13f', metalness: 0.9, roughness: 0.27 }));
/** course de l'index sur la graduation, et longueur du tube */
export const COURSE = 1.5;
const TUBE = 2.15;
export const PROFILS = { 50: [0.13, 0.17], 100: [0.165, 0.21], 200: [0.21, 0.26], 500: [0.28, 0.37], 1000: [0.35, 0.47] };
export const TEINTE_DYNAMO = { d2: '#2f9e5a', d10: '#1f6fe0', d30: '#d2422f' };

export function MasseMarquee({ g, crochet = true }) {
  const [r, h] = PROFILS[g];
  const tex = useToile(
    (c, l, H) => {
      c.fillStyle = '#e3b553';
      c.fillRect(0, 0, l, H);
      c.fillStyle = '#3a2a08';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `800 ${H * 0.5}px ${POLICE}`;
      c.fillText(g === 1000 ? '1 kg' : `${g} g`, l / 2, H * 0.53, l * 0.94);
    },
    String(g),
    256,
    128,
  );
  return (
    <group>
      <mesh position={[0, -h / 2, 0]} material={laiton()} castShadow>
        <cylinderGeometry args={[r, r, h, 40]} />
      </mesh>
      <mesh position={[0, -h / 2, 0]}>
        <cylinderGeometry args={[r + 0.003, r + 0.003, h * 0.62, 24, 1, true, -0.75, 1.5]} />
        <meshStandardMaterial map={tex} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={laiton()}>
        <cylinderGeometry args={[r * 0.4, r * 0.62, 0.06, 28]} />
      </mesh>
      {crochet && (
        <mesh position={[0, 0.11, 0]} material={inox()}>
          <torusGeometry args={[0.05, 0.013, 8, 22]} />
        </mesh>
      )}
    </group>
  );
}
export function Pierre({ g = 650 }) {
  const r = 0.36 * Math.cbrt(g / 650);
  const geo = useMemo(() => rocher(r, 21, { aplati: 0.85, detail: 3, rugosite: 0.22 }), [r]);
  const tex = useMemo(() => sol('basalte'), []);
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial {...tex} color="#b9b4aa" />
    </mesh>
  );
}
class Helice extends THREE.Curve {
  constructor(tours, r) {
    super();
    this.tours = tours;
    this.r = r;
  }
  getPoint(t, p = new THREE.Vector3()) {
    const a = t * this.tours * Math.PI * 2;
    return p.set(Math.cos(a) * this.r, -t, Math.sin(a) * this.r);
  }
}
/**
 * Dynamomètre pendu par son anneau en (0, 0, 0). `f` : part de la course (0 à 1) ; l'index oscille
 * avant de se fixer, comme un vrai ressort. `children` : ce qui pend au crochet.
 */
export function Dynamometre({ d, f, children }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.6 });
  const mobile = useRef();
  const ressort = useRef();
  const e = useRef({ x: f, v: 0 });
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const geo = useMemo(() => new THREE.TubeGeometry(new Helice(17, 0.062), 420, 0.0085, 6), []);
  const echelle = useToile(
    (g, l, h) => {
      g.fillStyle = '#fbfaf4';
      g.fillRect(0, 0, l, h);
      g.strokeStyle = g.fillStyle = '#16203a';
      const [y0, y1] = [h * 0.05, h * 0.95];
      const n = Math.round(d.calibre / d.pas);
      for (let i = 0; i <= n; i++) {
        const v = i * d.pas;
        const y = y0 + (i / n) * (y1 - y0);
        const grand = Math.abs(v / d.chiffre - Math.round(v / d.chiffre)) < 1e-6;
        g.lineWidth = grand ? 6 : 3;
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(l * (grand ? 0.42 : 0.26), y);
        g.stroke();
        if (grand) {
          g.font = `700 ${l * 0.25}px ${POLICE}`;
          g.textBaseline = 'middle';
          g.textAlign = 'left';
          g.fillText(String(Number(v.toFixed(2))).replace('.', ','), l * 0.5, y);
        }
      }
    },
    d.id,
    192,
    1536,
  );
  const poser = () => {
    const x = e.current.x * COURSE;
    mobile.current.position.y = -0.42 - x;
    ressort.current.scale.y = 0.2 + x;
  };
  useEffect(() => {
    if (!anime) {
      e.current = { x: f, v: 0 };
      poser();
    }
    invalidate();
  }, [f, anime, invalidate]);
  useFrame((_, dt) => {
    const s = e.current;
    if (Math.abs(s.x - f) + Math.abs(s.v) * 0.05 < 4e-4) {
      s.x = f;
      s.v = 0;
      poser();
      return;
    }
    const pas = Math.min(dt, 0.05) / 4;
    for (let i = 0; i < 4; i++) {
      s.v += (-150 * (s.x - f) - 5.2 * s.v) * pas;
      s.x = Math.max(0, Math.min(1.1, s.x + s.v * pas));
    }
    poser();
    invalidate();
  });
  const c = TEINTE_DYNAMO[d.id];
  return (
    <group>
      <mesh position={[0, 0.02, 0]} material={inox()}>
        <torusGeometry args={[0.07, 0.017, 10, 28]} />
      </mesh>
      {[-0.12, -0.12 - TUBE].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <cylinderGeometry args={[0.135, 0.135, 0.1, 32]} />
          <meshStandardMaterial color={c} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, -0.12 - TUBE / 2, 0]} material={verre} renderOrder={6} castShadow>
        <cylinderGeometry args={[0.118, 0.118, TUBE, 36, 1, true]} />
      </mesh>
      {/* règle graduée, à droite du ressort */}
      <mesh position={[0.235, -0.42 - COURSE / 2, 0.03]} castShadow>
        <boxGeometry args={[0.21, COURSE / 0.9 + 0.02, 0.02]} />
        <meshStandardMaterial color={c} roughness={0.45} />
      </mesh>
      <mesh position={[0.235, -0.42 - COURSE / 2, 0.041]}>
        <planeGeometry args={[0.19, COURSE / 0.9]} />
        <meshBasicMaterial map={echelle} toneMapped={false} />
      </mesh>
      <mesh ref={ressort} geometry={geo} position={[0, -0.17, 0]} material={inox()} />
      <group ref={mobile}>
        <mesh>
          <cylinderGeometry args={[0.1, 0.1, 0.022, 28]} />
          <meshStandardMaterial color="#e0261a" roughness={0.4} />
        </mesh>
        <mesh position={[0.15, 0, 0.062]}>
          <boxGeometry args={[0.13, 0.014, 0.03]} />
          <meshStandardMaterial color="#e0261a" roughness={0.4} />
        </mesh>
        <mesh position={[0, -1, 0]} material={inox()}>
          <cylinderGeometry args={[0.017, 0.017, 1.98, 12]} />
        </mesh>
        <group position={[0, -2.02, 0]}>
          <mesh rotation={[0, 0, Math.PI * 0.95]} position={[0, -0.02, 0]} material={inox()}>
            <torusGeometry args={[0.055, 0.016, 8, 24, Math.PI * 1.45]} />
          </mesh>
          <group position={[0, -0.09, 0]}>{children}</group>
        </group>
      </group>
    </group>
  );
}
/** Balance à deux plateaux : `ecart` (g) positif si le plateau droit est le plus chargé. */
export function BalancePlateaux({ ecart, gauche, droite }) {
  const fleau = useRef();
  const pg = useRef();
  const pd = useRef();
  const a = useRef(0);
  const { anime } = useAmbiance();
  const cible = Math.sign(ecart) * Math.min(0.17, 0.05 + Math.abs(ecart) / 2500);
  const poser = () => {
    fleau.current.rotation.z = -a.current;
    pg.current.position.y = 0.78 + Math.sin(a.current) * 1.05;
    pd.current.position.y = 0.78 - Math.sin(a.current) * 1.05;
  };
  useEffect(poser);
  useFrame(({ invalidate }, dt) => {
    if (Math.abs(a.current - cible) < 2e-4) return;
    a.current = anime ? a.current + (cible - a.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 3.2)) : cible;
    poser();
    invalidate();
  });
  return (
    <group>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.34, 0.75]} />
        <meshStandardMaterial color="#5b3a22" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow material={laiton()}>
        <cylinderGeometry args={[0.06, 0.1, 0.36, 20]} />
      </mesh>
      <group ref={fleau} position={[0, 0.62, 0]}>
        <mesh castShadow material={laiton()}>
          <boxGeometry args={[2.2, 0.075, 0.09]} />
        </mesh>
        <mesh position={[0, 0.28, 0.06]} material={plastiqueNoir()}>
          <coneGeometry args={[0.03, 0.5, 10]} />
        </mesh>
      </group>
      <mesh position={[0, 1.12, 0]} material={laiton()}>
        <torusGeometry args={[0.2, 0.016, 8, 30, Math.PI]} />
      </mesh>
      {[[pg, -1.05, gauche], [pd, 1.05, droite]].map(([ref, x, c]) => (
        <group key={x} ref={ref} position={[x, 0.78, 0]}>
          <mesh position={[0, -0.09, 0]} material={laiton()}>
            <cylinderGeometry args={[0.035, 0.035, 0.18, 12]} />
          </mesh>
          <mesh castShadow receiveShadow material={laiton()}>
            <cylinderGeometry args={[0.62, 0.5, 0.05, 48]} />
          </mesh>
          <group position={[0, 0.025, 0]}>{c}</group>
        </group>
      ))}
    </group>
  );
}
