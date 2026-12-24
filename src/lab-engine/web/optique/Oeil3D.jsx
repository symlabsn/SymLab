'use client';
// Œil humain agrandi, posé sur un support ; il regarde vers +z. La pupille suit la lumière.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { alea } from '../svt3d/bruit';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { useSuivi } from '../electricite/Pieces';

const R = 0.6;
const OUV = 0.51;
export function Oeil3D({ pupille = 4, support = true, ...props }) {
  const pup = useRef();
  useSuivi(pupille, (v) => pup.current?.scale.setScalar((v * R) / 24), 2.4);
  const iris = useToile(
    (g, l) => {
      const c = l / 2;
      const r = alea(5);
      const f = g.createRadialGradient(c, c, 0, c, c, c);
      f.addColorStop(0, '#2a1509');
      f.addColorStop(0.42, '#6d3f1b');
      f.addColorStop(0.72, '#4a2811');
      f.addColorStop(0.93, '#241106');
      f.addColorStop(1, '#0f0703');
      g.fillStyle = f;
      g.fillRect(0, 0, l, l);
      g.translate(c, c);
      for (let i = 0; i < 260; i++) {
        const a = r() * Math.PI * 2;
        const d = 0.22 + r() * 0.2;
        g.strokeStyle = r() > 0.5 ? `rgba(196,128,62,${0.12 + r() * 0.28})` : `rgba(30,14,6,${0.15 + r() * 0.3})`;
        g.lineWidth = 1 + r() * 2.4;
        g.beginPath();
        g.moveTo(Math.cos(a) * c * d, Math.sin(a) * c * d);
        g.lineTo(Math.cos(a + (r() - 0.5) * 0.09) * c * (0.6 + r() * 0.34), Math.sin(a + (r() - 0.5) * 0.09) * c * (0.6 + r() * 0.34));
        g.stroke();
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
    },
    'iris',
    384,
    384,
  );
  const cils = useMemo(() => {
    const l = [];
    for (let i = 0; i < 26; i++) {
      const t = -1 + (2 * i) / 25;
      l.push([t * 1.02, 0.66 + 0.05 * (1 - t * t)]);
    }
    return l;
  }, []);
  const peau = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6f452a', roughness: 0.62 }), []);
  return (
    <group {...props}>
      {/* globe ouvert à l'avant, iris au fond de l'ouverture */}
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[R, 48, 32, 0, Math.PI * 2, OUV, Math.PI - OUV]} />
          <meshPhysicalMaterial color="#f5efe6" roughness={0.22} clearcoat={0.8} />
        </mesh>
        <mesh renderOrder={5}>
          <sphereGeometry args={[R * 1.02, 40, 14, 0, Math.PI * 2, 0, OUV + 0.05]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.13} roughness={0.02} clearcoat={1} envMapIntensity={2} depthWrite={false} />
        </mesh>
      </group>
      <mesh position={[0, 0, R * Math.cos(OUV) + 0.004]}>
        <circleGeometry args={[R * Math.sin(OUV) * 1.02, 48]} />
        <meshStandardMaterial map={iris} roughness={0.5} />
      </mesh>
      <mesh ref={pup} position={[0, 0, R * Math.cos(OUV) + 0.012]} scale={(pupille * R) / 24}>
        <circleGeometry args={[1, 40]} />
        <meshBasicMaterial color="#020202" />
      </mesh>
      {/* paupières */}
      {[1, -1].map((s) => (
        <group key={s} rotation={[s > 0 ? 0.1 : Math.PI - 0.06, 0, 0]}>
          <mesh material={peau} castShadow>
            <sphereGeometry args={[R * 1.09, 48, 18, 0, Math.PI * 2, 0, s > 0 ? 1.18 : 1.12]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, R * 1.09 * Math.cos(s > 0 ? 1.18 : 1.12), 0]} material={peau}>
            <torusGeometry args={[R * 1.09 * Math.sin(s > 0 ? 1.18 : 1.12), 0.022, 8, 48]} />
          </mesh>
        </group>
      ))}
      {cils.map(([a, y]) => (
        <mesh key={a} position={[Math.sin(a) * 0.63, 0.19, Math.cos(a) * 0.63 - 0.02 + (y - 0.66)]} rotation={[1.05, a, 0, 'YXZ']}>
          <coneGeometry args={[0.009, 0.2, 5]} />
          <meshStandardMaterial color="#15100c" roughness={0.7} />
        </mesh>
      ))}
      {support && (
        <>
          <mesh position={[0, -0.72, -0.1]} material={inox()} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.6, 16]} />
          </mesh>
          <mesh position={[0, -1.08, -0.1]} material={plastiqueNoir()} castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.46, 0.12, 40]} />
          </mesh>
        </>
      )}
    </group>
  );
}
