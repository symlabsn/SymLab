'use client';
// Potager des Niayes : terre travaillée, rangs de laitues, plaques de gazon. Une laitue est une
// rosette de feuilles ondulées ; le carré planté n'est qu'un seul objet dessiné en série.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { alea } from '../svt3d/bruit';
import { avecVent, useAmbiance } from '../svt3d/Ambiance';
import { feuille, fusionner } from '../svt3d/geometrie';
import { repeter, sol } from '../svt3d/textures';

const cache = {};
const unique = (k, f) => (cache[k] ??= f());

/** Laitue d'environ 32 cm de large, couleurs par sommet : cœur clair, bord vert franc. */
const laitue = (loin) =>
  unique(`laitue${loin}`, () => {
    const r = alea(9);
    const parts = [];
    for (const [n, L, leve] of loin ? [[7, 0.17, 0.4], [5, 0.13, 0.95]] : [[9, 0.17, 0.3], [8, 0.15, 0.62], [6, 0.12, 0.95], [5, 0.085, 1.25]])
      for (let i = 0; i < n; i++) {
        const g = feuille({ longueur: L, largeur: L * 0.92, forme: 'ovale', courbure: 0.35, pli: 0.28, ondulation: 0.3, segL: loin ? 4 : 8, segW: loin ? 3 : 6 });
        const p = g.attributes.position;
        const col = new Float32Array(p.count * 3);
        const c = new THREE.Color();
        for (let k = 0; k < p.count; k++) {
          const t = Math.hypot(p.getX(k), p.getZ(k)) / L;
          c.set('#e6efae').lerp(new THREE.Color('#4f9426'), Math.min(1, t * 1.25)).multiplyScalar(0.72 + 0.35 * t);
          col.set([c.r, c.g, c.b], k * 3);
        }
        g.setAttribute('color', new THREE.BufferAttribute(col, 3));
        // On relève la feuille, puis on la tourne autour du pied.
        parts.push(g.rotateX(-leve + (r() - 0.5) * 0.2).rotateY(((i + r() * 0.5) / n) * Math.PI * 2).translate(0, 0.015, 0));
      }
    return fusionner(parts);
  });
const matLaitue = () => unique('mat-laitue', () => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.62 }));

const MAX = 420;
/** Laitues plantées aux points [x, z] de la liste (en mètres). */
export function Laitues({ places, y = 0, taille = 1 }) {
  const { qualite } = useAmbiance();
  const ref = useRef();
  const cle = places.length + (places[0]?.join() ?? '') + (places.at(-1)?.join() ?? '');
  useEffect(() => {
    if (!ref.current) return;
    const r = alea(4);
    const o = new THREE.Object3D();
    places.slice(0, MAX).forEach(([x, z], i) => {
      const k = taille * (0.82 + r() * 0.36);
      o.position.set(x + (r() - 0.5) * 0.05, y, z + (r() - 0.5) * 0.05);
      o.rotation.y = r() * 6.3;
      o.scale.set(k, k, k);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.count = Math.min(MAX, places.length);
    ref.current.instanceMatrix.needsUpdate = true;
  }, [cle, y, taille]); // eslint-disable-line react-hooks/exhaustive-deps
  return <instancedMesh ref={ref} args={[laitue(qualite !== 'haute'), matLaitue(), MAX]} castShadow receiveShadow frustumCulled={false} />;
}

/** Terre retournée, rectangle de l × p posé au sol. */
export function Terre({ l, p, type = 'terreau', y = 0.012, teinte = '#d8c7b2', ...props }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol(type), l / 1.6, p / 1.6), color: teinte, roughness: 0.96, normalScale: new THREE.Vector2(1.5, 1.5) }), [l, p, type, teinte]);
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat} receiveShadow {...props}>
      <planeGeometry args={[l, p]} />
    </mesh>
  );
}

const brins = (pts, n) =>
  unique(`brins${n}${pts.join()}`, () => {
    const r = alea(12);
    const dedans = (x, z) => {
      let ok = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if (pts[i][1] > z !== pts[j][1] > z && x < ((pts[j][0] - pts[i][0]) * (z - pts[i][1])) / (pts[j][1] - pts[i][1]) + pts[i][0]) ok = !ok;
      return ok;
    };
    const xs = pts.map((q) => q[0]);
    const zs = pts.map((q) => q[1]);
    const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
    const pos = [];
    const col = [];
    const sou = [];
    const c = new THREE.Color();
    let faits = 0;
    for (let e = 0; faits < n && e < n * 4; e++) {
      const [x, z] = [x0 + r() * (x1 - x0), z0 + r() * (z1 - z0)];
      if (!dedans(x, z)) continue;
      faits++;
      const a = r() * 6.3;
      const h = 0.045 + r() * 0.045;
      const [u, v] = [Math.cos(a) * 0.007, Math.sin(a) * 0.007];
      const [px, pz] = [(r() - 0.5) * 0.045, (r() - 0.5) * 0.045];
      pos.push(x - u, 0, z - v, x + u, 0, z + v, x + px, h, z + pz);
      c.set(['#4f8a26', '#6aa234', '#3f7a22', '#86b24a'][Math.floor(r() * 4)]);
      col.push(c.r * 0.45, c.g * 0.45, c.b * 0.45, c.r * 0.45, c.g * 0.45, c.b * 0.45, c.r, c.g, c.b);
      sou.push(0, 0, 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('aSouple', new THREE.Float32BufferAttribute(sou, 1));
    g.computeVertexNormals();
    return g;
  });
const matBrins = () => unique('mat-brins', () => avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 0.012, 'brins'));

/** Plaque de gazon en rouleau : contour `pts` = [[x, z], …], herbe dessus et terre sur la tranche. */
export function PlaqueGazon({ pts, ep = 0.07, ...props }) {
  const { qualite } = useAmbiance();
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), { depth: ep, bevelEnabled: false });
    return g.rotateX(-Math.PI / 2);
  }, [pts, ep]);
  const mats = useMemo(
    () => [new THREE.MeshStandardMaterial({ color: '#466f27', roughness: 1 }), new THREE.MeshStandardMaterial({ ...repeter(sol('terreau'), 2, 2), color: '#c9b39a', roughness: 1 })],
    [],
  );
  return (
    <group {...props}>
      <mesh geometry={geo} material={mats} castShadow receiveShadow />
      <mesh position={[0, ep, 0]} geometry={brins(pts, qualite === 'haute' ? 3200 : 1400)} material={matBrins()} receiveShadow />
    </group>
  );
}
