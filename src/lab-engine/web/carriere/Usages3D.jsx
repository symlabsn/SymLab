'use client';
// Cinq roches au fond, cinq objets de la vie courante devant : un ruban relie chaque roche à son usage.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { OBJETS, ROCHES } from '@/lab-engine/models/carriere/modele';
import { useLiberer } from '../fougere/pieces';
import { Roche } from '../sediments/Roches3D';
import { matiere } from '../sediments/matieres';
import { Chevalet, FondSalle, useToile } from '../sols/pieces';
import { Interactif, Laboratoire } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { revolution, rocher } from '../svt3d/geometrie';
import { matBati } from '../svt3d/diorama';
import { repeter, sol } from '../svt3d/textures';
import { fondre } from '../svt3d/village';

export const cadrageUsages = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 14.8 * (etroit ? 0.98 / aspect : 1);
  const cible = [etroit ? 0 : 0.7, 0.6 - (aspect < 0.9 ? d * 0.03 : 0.75), 0];
  return { position: [cible[0], cible[1] + d * 0.52, d * 0.86], cible };
};
export const LIMITES_USAGES = { min: 2, max: 28, polaire: 1.5 };
const RUBAN = { calcaire: '#d42a1c', argile: '#8c4f33', phosphate: '#2f8f4c', sable: '#e09a12', sel: '#1b5fc1' };
const X = (i) => (i - 2) * 1.66;

/** Tas de sable et de graviers. */
function TasSable() {
  const g = useMemo(() => {
    const c = new THREE.ConeGeometry(0.72, 0.62, 64, 24);
    const p = c.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i) + 0.31, p.getZ(i)];
      const k = 1 + 0.12 * fbm2(x * 3, z * 3);
      p.setXYZ(i, x * k, Math.max(0, 0.54 * (1 - Math.exp(-y * 2.6)) + 0.02 * fbm2(x * 9, z * 9)), z * k);
    }
    c.computeVertexNormals();
    const r = alea(4);
    return { c, g: mergeSimple(Array.from({ length: 34 }, (_, i) => { const a = r() * 6.28; const d = 0.5 + r() * 0.42; return rocher(0.05 + r() * 0.045, i + 3, { detail: 2 }).translate(Math.cos(a) * d, 0.05, Math.sin(a) * d * 0.9); })) };
  }, []);
  useLiberer(g);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 2.4), color: '#dba75c', roughness: 1 }), []);
  useEffect(() => () => m.dispose(), [m]);
  return (
    <>
      <mesh geometry={g.c} material={m} castShadow receiveShadow />
      <mesh geometry={g.g} castShadow receiveShadow>
        <meshStandardMaterial color="#9a8f82" roughness={0.9} />
      </mesh>
    </>
  );
}
/** Phosphate : roche beige-gris faite de petits grains arrondis. */
function Phosphate() {
  const g = useMemo(() => mergeSimple([rocher(0.62, 51, { detail: 5, aplati: 0.75, rugosite: 0.2 }).translate(-0.12, 0.36, 0), rocher(0.36, 62, { detail: 4, aplati: 0.8, rugosite: 0.22 }).translate(0.55, 0.22, 0.32), rocher(0.22, 77, { detail: 3, aplati: 0.8 }).translate(-0.62, 0.14, 0.45)]), []);
  useEffect(() => () => g.dispose(), [g]);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(matiere('sable'), 1.6), color: '#c3c6b4', roughness: 1 }), []);
  useEffect(() => () => m.dispose(), [m]);
  return <mesh geometry={g} material={m} castShadow receiveShadow />;
}
function Caillou({ id }) {
  if (id === 'sable') return <TasSable />;
  if (id === 'phosphate') return <Phosphate />;
  return (
    <group scale={0.68}>
      <Roche id={id === 'sel' ? 'sel-gemme' : id} />
    </group>
  );
}
/** Sac en papier ou en toile, rebondi, avec son étiquette. */
function geoSac() {
  const g = new THREE.BoxGeometry(1, 1, 1, 30, 40, 16);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const bord = (1 - (2 * Math.abs(x)) ** 4) * (1 - (2 * Math.abs(y)) ** 6);
    const pli = 0.02 * fbm2(x * 7 + z * 3, y * 6) * bord;
    const rx = 1 - 0.1 * (2 * Math.abs(y)) ** 5 - 0.07 * (2 * Math.abs(z)) ** 2;
    p.setXYZ(i, x * 0.86 * rx, (y + 0.5) * 1.16 * (1 - 0.05 * (2 * Math.abs(x)) ** 4), z * (0.1 + 0.36 * Math.max(0, bord) ** 0.55) + pli * Math.sign(z));
  }
  g.computeVertexNormals();
  return g;
}
function Sac({ fond, bande, titre, sous, dessin }) {
  const g = useMemo(geoSac, []);
  useEffect(() => () => g.dispose(), [g]);
  const t = useToile(
    512,
    700,
    (x, l, h) => {
      x.fillStyle = fond;
      x.fillRect(0, 0, l, h);
      for (let i = 0; i < 500; i++) {
        x.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(60,40,20,0.05)';
        x.fillRect(Math.random() * l, Math.random() * h, 60, 1.5);
      }
      x.fillStyle = bande;
      x.fillRect(0, h * 0.18, l, h * 0.2);
      x.fillRect(0, h * 0.86, l, h * 0.04);
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.font = '900 92px system-ui, sans-serif';
      x.fillText(titre, l / 2, h * 0.325);
      x.fillStyle = '#26303c';
      x.font = '700 50px system-ui, sans-serif';
      x.fillText(sous, l / 2, h * 0.8);
      x.translate(l / 2, h * 0.57);
      if (dessin === 'mur') {
        for (let r = 0; r < 4; r++)
          for (let k = -2; k < 2; k++) {
            x.fillStyle = (r + k) % 2 ? '#9aa1a8' : '#b8bec4';
            x.fillRect(k * 62 + (r % 2) * 30 - 14, -72 + r * 36, 57, 31);
          }
      } else {
        x.strokeStyle = '#2f8f4c';
        x.lineWidth = 11;
        x.beginPath();
        x.moveTo(0, 74);
        x.lineTo(0, -40);
        x.stroke();
        x.fillStyle = '#3fae5c';
        for (const [a, y] of [[1, 24], [-1, 0], [1, -26], [-1, -44]]) {
          x.beginPath();
          x.ellipse(a * 44, y, 46, 17, -a * 0.5, 0, 7);
          x.fill();
        }
      }
    },
    `${titre}-${fond}`,
  );
  return (
    <mesh geometry={g} castShadow receiveShadow rotation={[-0.12, 0, 0]} position={[0, 0.02, 0]}>
      <meshStandardMaterial map={t} roughness={0.85} />
    </mesh>
  );
}
/** Poteau de béton armé, coupé en haut : on voit les graviers et les fers. */
function Beton() {
  const g = useMemo(() => {
    const c = new THREE.BoxGeometry(0.42, 1.05, 0.42, 14, 30, 14);
    const p = c.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.5) p.setY(i, 0.5 + 0.09 * fbm2(p.getX(i) * 8, p.getZ(i) * 8));
    c.translate(0, 0.53, 0);
    c.computeVertexNormals();
    const r = alea(6);
    const fers = [];
    for (const x of [-0.13, 0.13]) for (const z of [-0.13, 0.13]) fers.push(tube([[x, 0.9, z], [x, 1.2, z], [x * 1.1, 1.42 + 0.06 * r(), z * 1.05]], 0.018, 0.018, 8, 14));
    return { c, f: mergeSimple(fers), g: mergeSimple(Array.from({ length: 26 }, (_, i) => rocher(0.03 + r() * 0.03, i + 9, { detail: 1 }).translate((r() - 0.5) * 0.34, 1.03, (r() - 0.5) * 0.34))) };
  }, []);
  useLiberer(g);
  const t = useMemo(() => repeter(sol('sable'), 0.8), []);
  return (
    <>
      <mesh geometry={g.c} castShadow receiveShadow>
        <meshStandardMaterial normalMap={t.normalMap} color="#a9adaf" roughness={0.95} />
      </mesh>
      <mesh geometry={g.g} castShadow>
        <meshStandardMaterial color="#6e6a66" roughness={0.9} />
      </mesh>
      <mesh geometry={g.f} castShadow>
        <meshStandardMaterial color="#8a5434" metalness={0.5} roughness={0.6} />
      </mesh>
    </>
  );
}
const cache = new Map();
const unique = (cle, f) => (cache.has(cle) ? cache.get(cle) : cache.set(cle, f()).get(cle));
function Briques() {
  const g = unique('briques', () => {
    const r = alea(3);
    const p = [];
    for (let y = 0; y < 3; y++)
      for (let k = 0; k < 3 - (y === 2 ? 1 : 0); k++) p.push([new THREE.BoxGeometry(0.36, 0.13, 0.19), ['#b5532f', '#a84a2a', '#c0613a'][Math.floor(r() * 3)], [-0.62 + (y % 2) * 0.1 + k * 0.38 * 0.72, 0.066 + y * 0.135, 0.02 + (r() - 0.5) * 0.03], [0, Math.PI / 2 + (r() - 0.5) * 0.08, 0]]);
    p.push([revolution([[0, 0.0], [0.12, 0.01], [0.24, 0.1], [0.3, 0.26], [0.26, 0.42], [0.15, 0.52], [0.13, 0.57], [0.18, 0.61], [0.155, 0.61], [0.1, 0.55]], 40), '#a4522f', [0.52, 0, 0.02], [0, 0, 0], [1.12, 1.25, 1.12]]);
    p.push([new THREE.TorusGeometry(0.275, 0.012, 8, 48), '#7d3a1f', [0.52, 0.47, 0.02], [Math.PI / 2, 0, 0], [1.12, 1.12, 1]]);
    return fondre(p);
  });
  return <mesh geometry={g} material={matBati()} castShadow receiveShadow />;
}
/** Poissons ouverts, salés et séchés, sur une natte. */
function Poissons() {
  const g = useMemo(() => {
    const f = new THREE.Shape();
    f.moveTo(0.52, 0);
    f.bezierCurveTo(0.4, 0.17, 0.05, 0.27, -0.3, 0.05);
    f.lineTo(-0.52, 0.17);
    f.quadraticCurveTo(-0.44, 0, -0.52, -0.17);
    f.lineTo(-0.3, -0.05);
    f.bezierCurveTo(0.05, -0.27, 0.4, -0.17, 0.52, 0);
    const c = new THREE.ExtrudeGeometry(f, { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.022, bevelSegments: 4, curveSegments: 26 }).rotateX(-Math.PI / 2);
    const p = c.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.035 * Math.abs(p.getZ(i)) * 4 * Math.cos(p.getX(i) * 2) + 0.012 * Math.sin(p.getX(i) * 40));
    c.computeVertexNormals();
    const r = alea(15);
    const sel = mergeSimple(Array.from({ length: 150 }, () => { const e = 0.012 + r() * 0.02; return new THREE.BoxGeometry(e, e, e).rotateY(r() * 3).translate((r() - 0.5) * 1.25, 0.045 + r() * 0.09, (r() - 0.5) * 0.95); }));
    return { c, sel };
  }, []);
  useLiberer(g);
  const t = useMemo(() => repeter(matiere('argile'), 1.4), []);
  return (
    <>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 0.035, 1.1]} />
        <meshStandardMaterial color="#d8b87a" roughness={0.9} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[-0.65 + i * 0.118, 0.041, 0]}>
          <boxGeometry args={[0.02, 0.006, 1.1]} />
          <meshStandardMaterial color="#a97f42" />
        </mesh>
      ))}
      {[[-0.02, -0.3, 0.12], [0.04, 0.02, -0.1], [-0.04, 0.33, 0.06]].map(([x, z, a], i) => (
        <mesh key={i} geometry={g.c} position={[x, 0.06, z]} rotation={[0, a + (i % 2) * Math.PI, 0]} castShadow receiveShadow>
          <meshStandardMaterial normalMap={t.normalMap} color={['#c99a5f', '#b98850', '#d3a870'][i]} roughness={0.75} />
        </mesh>
      ))}
      <mesh geometry={g.sel} castShadow>
        <meshPhysicalMaterial color="#ffffff" roughness={0.3} clearcoat={0.6} />
      </mesh>
    </>
  );
}
function Objet({ id }) {
  if (id === 'ciment') return <Sac fond="#c9b089" bande="#b5392a" titre="CIMENT" sous="50 kg" dessin="mur" />;
  if (id === 'engrais') return <Sac fond="#f1f1ea" bande="#2f8f4c" titre="ENGRAIS" sous="phosphaté" dessin="plante" />;
  if (id === 'beton') return <Beton />;
  if (id === 'briques') return <Briques />;
  return <Poissons />;
}
function Ruban({ de, a, couleur }) {
  const g = useMemo(() => {
    const [p, q] = [new THREE.Vector3(X(de), 0.025, -0.92), new THREE.Vector3(X(a), 0.025, 0.72)];
    const c = new THREE.CubicBezierCurve3(p, new THREE.Vector3(p.x, 0.025 + 0.012 * de, 0.1), new THREE.Vector3(q.x, 0.025 + 0.012 * de, -0.1), q);
    return new THREE.TubeGeometry(c, 60, 0.05, 10).scale(1, 0.5, 1);
  }, [de, a]);
  useEffect(() => () => g.dispose(), [g]);
  return (
    <mesh geometry={g} castShadow>
      <meshPhysicalMaterial color={couleur} roughness={0.35} clearcoat={0.5} />
    </mesh>
  );
}
export default function Usages3D({ s, actions }) {
  return (
    <>
      <Laboratoire table={[40, 16]} plateau="bois" etendueOmbres={7} fond={false} />
      <FondSalle echelle={1.4} y={3} />
      {ROCHES.map((r, i) => (
        <Interactif key={r.id} nom={r.nom} position={[X(i), 0, -1.95]} rayon={0.72} actif={s.roche === r.id} surligne={s.usages[r.id] === r.objet ? '#2f9e58' : null} hauteurNom={1.2} onSelect={() => actions.roche(r.id)}>
          <Caillou id={r.id} />
          <Chevalet texte={r.nom.split(' ')[0]} actif={s.roche === r.id} largeur={1.35} hauteur={0.36} position={[0, 0, 0.8]} />
        </Interactif>
      ))}
      {OBJETS.map((o, i) => {
        const r = ROCHES.find((q) => q.objet === o.id);
        return (
          <Interactif key={o.id} nom={o.nom} position={[X(i), 0, 1.5]} rayon={0.72} surligne={s.usages[r.id] === o.id ? '#2f9e58' : null} hauteurNom={1.5} onSelect={() => actions.objet(o.id)}>
            <Objet id={o.id} />
          </Interactif>
        );
      })}
      {ROCHES.map((r, i) => s.usages[r.id] === r.objet && <Ruban key={r.id} de={i} a={OBJETS.findIndex((o) => o.id === r.objet)} couleur={RUBAN[r.id]} />)}
    </>
  );
}
