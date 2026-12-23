'use client';
// Objets de cuisine partagés par les ateliers de mathématiques : balance à affichage.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Etiquette } from '../svt3d/Ambiance';
import { fbm2 } from '../svt3d/bruit';
import { useAfficheur } from '../svt3d/ferme';
import { sol } from '../svt3d/textures';
import { useAnime } from './Objets3D';

let inox;
const acier = () => (inox ??= new THREE.MeshStandardMaterial({ color: '#dfe5ea', metalness: 0.9, roughness: 0.22 }));

/** Balance de cuisine : le tas monte dans le bol avec `k` (0 à 1) ; `children` : contenu à la place du tas. */
export function Balance({ texte, k, couleur, coulTas, nom, children = null, ...props }) {
  const ecran = useAfficheur(texte, { couleur: '#7dff9a' });
  const tas = useRef();
  const v = useRef(k);
  const bol = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.4, 0], [0.5, 0.04], [0.82, 0.5], [0.86, 0.52], [0.8, 0.5], [0.46, 0.07], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 48), []);
  const dome = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 + 0.12 * fbm2(p.getX(i) * 3, p.getZ(i) * 3, { octaves: 3 })));
    g.computeVertexNormals();
    return g;
  }, []);
  useAnime((t, dt) => {
    v.current += (k - v.current) * (t ? Math.min(1, dt * 3) : 1);
    // Le tas monte dans le bol : son volume suit la quantité.
    const r = Math.min(1, 0.55 + 0.45 * Math.sqrt(v.current));
    tas.current?.scale.set(0.76 * r, 0.1 + 0.3 * Math.min(1.2, v.current), 0.76 * r);
    if (tas.current) tas.current.position.y = 0.1 + 0.36 * Math.min(1, v.current);
  });
  return (
    <group {...props}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.24, 1.25]} />
        <meshPhysicalMaterial color="#f2f4f6" roughness={0.35} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, 0.265, -0.06]} material={acier()} castShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.04, 40]} />
      </mesh>
      <mesh position={[0, 0.125, 0.627]}>
        <planeGeometry args={[0.7, 0.2]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
      <group position={[0, 0.285, -0.06]}>
        <mesh geometry={bol} castShadow receiveShadow>
          <meshPhysicalMaterial color={couleur} roughness={0.2} clearcoat={0.9} side={THREE.DoubleSide} />
        </mesh>
        {children ?? (
          <mesh ref={tas} geometry={dome} receiveShadow castShadow>
            <meshStandardMaterial normalMap={sol('sable').normalMap} normalScale={[0.35, 0.35]} color={coulTas} roughness={0.95} />
          </mesh>
        )}
      </group>
      <Etiquette position={[0, 1.35, -0.06]} variante="fg-mesure">{`${nom} : ${texte}`}</Etiquette>
    </group>
  );
}
