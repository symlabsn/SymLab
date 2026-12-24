'use client';
// Tableau graphique posé dans la scène : quadrillage et axes gradués, points en épingles, droite en
// cordon tendu, poignée que l'on fait glisser. Unités de la scène ; `l` et `h` : partie quadrillée.
import { useMemo } from 'react';
import * as THREE from 'three';
import { Etiquette } from '../svt3d/Ambiance';
import { bois, repeter } from '../svt3d/textures';
import { useEcran } from '../svt3d/verrerie';
import { Glisser } from './Glisser';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const cadre = () => mat('cadre', () => new THREE.MeshStandardMaterial({ ...repeter(bois('sombre'), 1, 1), roughness: 0.7 }));
const M = 0.42; // marge autour du quadrillage ; à gauche, `marge` laisse la place des nombres

export const echelles = ({ axeX, axeY, l, h }) => ({
  X: (x) => ((x - axeX.min) / (axeX.max - axeX.min) - 0.5) * l,
  Y: (y) => ((y - axeY.min) / (axeY.max - axeY.min) - 0.5) * h,
  iX: (u) => axeX.min + (u / l + 0.5) * (axeX.max - axeX.min),
  iY: (v) => axeY.min + (v / h + 0.5) * (axeY.max - axeY.min),
});
const ecrireN = (n) => `${n < 0 ? '−' : ''}${String(Math.round(Math.abs(n) * 1000) / 1000).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;

/** Polygone convexe colorié sur le tableau. */
function Zone({ pts, couleur, opacite = 0.3, z }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(([x, y]) => [x, y, 0]), 3));
    g.setIndex(pts.slice(2).flatMap((_, i) => [0, i + 1, i + 2]));
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(pts)]);
  return (
    <mesh geometry={geo} position={[0, 0, z]}>
      <meshBasicMaterial color={couleur} transparent opacity={opacite} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
/** Coupe un segment en tirets. */
const tirets = ([x0, y0], [x1, y1], pas = 0.16) => {
  const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / pas));
  const p = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
  return Array.from({ length: n }, (_, i) => [p((i + 0.2) / n), p((i + 0.8) / n)]);
};
/** Trait épais entre deux points du tableau. */
export function Cordon({ de, vers, rayon = 0.018, couleur = '#d2422f', z = 0.04 }) {
  const [dx, dy] = [vers[0] - de[0], vers[1] - de[1]];
  const L = Math.hypot(dx, dy);
  return (
    <mesh position={[(de[0] + vers[0]) / 2, (de[1] + vers[1]) / 2, z]} rotation={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]} castShadow>
      <cylinderGeometry args={[rayon, rayon, Math.max(0.001, L), 12]} />
      <meshPhysicalMaterial color={couleur} roughness={0.45} clearcoat={0.4} />
    </mesh>
  );
}
/**
 * `points` : [{ x, y, couleur?, label? }] ; `droites` : [{ de: [x, y], vers: [x, y], couleur }] ;
 * une droite `pointille` est tracée en tirets ; `zones` : [{ points: [[x, y], …], couleur, opacite }]
 * (polygones convexes coloriés) ; `poignee` : { x, y, onGlisse(x, y), onTouche } ; `pieds` : hauteur des poteaux sous le tableau.
 */
export function TableauGraphique({ axeX, axeY, l = 3, h = 2.4, titreX, titreY, points = [], droites = [], courbes = [], zones = [], poignee = null, pieds = 0, onTouche, children, monde = null, fond = '#fdfcf6', marge = M, ...props }) {
  const e = useMemo(() => echelles({ axeX, axeY, l, h }), [axeX, axeY, l, h]);
  const [W, H] = [l + M + marge, h + 2 * M];
  const dx = (M - marge) / 2; // centre du panneau par rapport au centre du quadrillage
  const tex = useEcran(
    (c, cw, ch) => {
      const k = cw / W;
      const px = (x) => cw / 2 + (e.X(x) - dx) * k;
      const py = (y) => ch / 2 - e.Y(y) * k;
      c.fillStyle = fond;
      c.fillRect(0, 0, cw, ch);
      const trait = (a, b, cc, d, ep, col) => ((c.lineWidth = ep), (c.strokeStyle = col), c.beginPath(), c.moveTo(a, b), c.lineTo(cc, d), c.stroke());
      const pas = (o) => Array.from({ length: Math.round((o.max - o.min) / o.pas) + 1 }, (_, i) => o.min + i * o.pas);
      for (const x of pas(axeX)) {
        trait(px(x), py(axeY.min), px(x), py(axeY.max), 2, '#b9cde6');
        if (x < axeX.max) trait(px(x + axeX.pas / 2), py(axeY.min), px(x + axeX.pas / 2), py(axeY.max), 1, '#dfe8f3');
      }
      for (const y of pas(axeY)) {
        trait(px(axeX.min), py(y), px(axeX.max), py(y), 2, '#b9cde6');
        if (y < axeY.max) trait(px(axeX.min), py(y + axeY.pas / 2), px(axeX.max), py(y + axeY.pas / 2), 1, '#dfe8f3');
      }
      const [x0, y0] = [Math.min(axeX.max, Math.max(axeX.min, 0)), Math.min(axeY.max, Math.max(axeY.min, 0))];
      trait(px(axeX.min), py(y0), px(axeX.max) + 14, py(y0), 5, '#12233f');
      trait(px(x0), py(axeY.min), px(x0), py(axeY.max) - 14, 5, '#12233f');
      const t = Math.round(k * 0.13);
      c.fillStyle = '#12233f';
      c.textBaseline = 'middle';
      c.font = `700 ${t}px system-ui, sans-serif`;
      c.textAlign = 'center';
      const dessous = y0 === axeY.max ? -1 : 1;
      for (const x of pas(axeX)) if (x !== x0) c.fillText(ecrireN(x), px(x), py(y0) + dessous * t * 0.95);
      c.textAlign = 'right';
      for (const y of pas(axeY)) c.fillText(ecrireN(y), px(x0) - t * 0.35, py(y) + (y === y0 && x0 > axeX.min ? dessous * t * 0.9 : 0));
      c.font = `800 ${Math.round(t * 1.05)}px system-ui, sans-serif`;
      c.fillStyle = '#1553c1';
      c.textAlign = 'right';
      c.fillText(titreX, px(axeX.max) + k * M * 0.7, py(y0) + dessous * t * 2.1);
      c.textAlign = 'left';
      c.fillText(titreY, k * 0.08, y0 === axeY.max ? ch - t : t * 0.9);
    },
    [titreX, titreY, axeX.max, axeY.max, axeY.min].join('|'),
    { largeur: 1024, hauteur: Math.round((1024 * H) / W) },
  );
  const plan = useMemo(() => {
    const o = monde ?? { position: [0, 0, 0], rotation: [0, 0, 0] };
    const n = new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(...o.rotation));
    return new THREE.Plane().setFromNormalAndCoplanarPoint(n, new THREE.Vector3(...o.position));
  }, [monde]);
  const local = (p) => {
    const o = monde ?? { position: [0, 0, 0], rotation: [0, 0, 0] };
    const v = p.clone().sub(new THREE.Vector3(...o.position)).applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(...o.rotation)).invert());
    return [e.iX(v.x), e.iY(v.y)];
  };
  return (
    <group position={monde?.position} rotation={monde?.rotation} {...props}>
      <group onClick={(ev) => (ev.stopPropagation(), onTouche?.())}>
        <mesh position={[dx, 0, -0.04]} material={cadre()} castShadow receiveShadow>
          <boxGeometry args={[W + 0.14, H + 0.14, 0.07]} />
        </mesh>
        <mesh position={[dx, 0, 0]} receiveShadow>
          <planeGeometry args={[W, H]} />
          <meshStandardMaterial map={tex} roughness={0.7} />
        </mesh>
        {pieds > 0 &&
          [-1, 1].map((s) => (
            <mesh key={s} position={[dx + s * (W / 2 - 0.25), -H / 2 - pieds / 2, -0.06]} material={cadre()} castShadow>
              <boxGeometry args={[0.1, pieds + 0.1, 0.09]} />
            </mesh>
          ))}
      </group>
      {zones.map((q, i) => (
        <Zone key={i} pts={q.points.map(([x, y]) => [e.X(x), e.Y(y)])} couleur={q.couleur} opacite={q.opacite} z={0.006 + i * 0.002} />
      ))}
      {droites.flatMap((d, i) => {
        const [de, vers] = [[e.X(d.de[0]), e.Y(d.de[1])], [e.X(d.vers[0]), e.Y(d.vers[1])]];
        return (d.pointille ? tirets(de, vers) : [[de, vers]]).map(([u, v], j) => <Cordon key={`${i}-${j}`} de={u} vers={v} couleur={d.couleur} rayon={d.rayon} />);
      })}
      {courbes.map((c, i) => c.points.slice(1).map((p, j) => <Cordon key={`${i}-${j}`} de={[e.X(c.points[j][0]), e.Y(c.points[j][1])]} vers={[e.X(p[0]), e.Y(p[1])]} couleur={c.couleur} rayon={c.rayon ?? 0.014} />))}
      {points.map((p, i) => (
        <group key={i} position={[e.X(p.x), e.Y(p.y), 0.05]}>
          <mesh castShadow>
            <sphereGeometry args={[p.r ?? 0.055, 20, 14]} />
            <meshPhysicalMaterial color={p.couleur ?? '#1553c1'} roughness={0.3} clearcoat={0.8} />
          </mesh>
          {p.label && (
            <Etiquette position={p.ecart ?? [0, 0.2, 0.05]} variante={p.variante ?? 'fg-mesure'}>
              {p.label}
            </Etiquette>
          )}
        </group>
      ))}
      {poignee && (
        <Glisser plan={plan} onGlisse={(p) => poignee.onGlisse(...local(p))} onTouche={poignee.onTouche}>
          <group position={[e.X(poignee.x), e.Y(poignee.y), 0.1]}>
            <mesh visible={false}>
              <sphereGeometry args={[0.24, 10, 8]} />
            </mesh>
            <mesh castShadow>
              <sphereGeometry args={[0.1, 26, 18]} />
              <meshPhysicalMaterial color={poignee.couleur ?? '#f0a51e'} roughness={0.3} clearcoat={0.9} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.15, 0.016, 10, 36]} />
              <meshStandardMaterial color="#ffffff" emissive="#f0a51e" emissiveIntensity={0.5} />
            </mesh>
          </group>
        </Glisser>
      )}
      {children}
    </group>
  );
}
