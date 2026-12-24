'use client';
// Maquette transparente du corps et parasites de l'intestin (bibliothèque SVT, L10) : organes que
// traverse la larve d'ascaris, trajet animé, vers adultes, œufs à coque épaisse. Mètres.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, useAmbiance } from './Ambiance';
import { alea, fbm3 } from './bruit';
import { Habitant } from './habitants';
import { materiauVerre } from './verrerie';

const V = (p) => new THREE.Vector3(...p);
const courbe = (pts) => new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal');
/** Tube à rayon variable le long d'une courbe ; `rayon(u)` en mètres. */
export function boyau(pts, rayon, segments = 60, cotes = 12) {
  const c = pts instanceof THREE.Curve ? pts : courbe(pts);
  const g = new THREE.TubeGeometry(c, segments, 1, cotes, false);
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const q = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    c.getPointAt(i / segments, q);
    const r = typeof rayon === 'function' ? rayon(i / segments) : rayon;
    for (let j = 0; j <= cotes; j++) {
      const k = i * (cotes + 1) + j;
      p.setXYZ(k, q.x + n.getX(k) * r, q.y + n.getY(k) * r, q.z + n.getZ(k) * r);
    }
  }
  g.computeVertexNormals();
  return g;
}
const masse = (c, r, tourner = 0, creux = null) => {
  const g = new THREE.SphereGeometry(1, 36, 26);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k = 1 + fbm3(x * 1.6 + c[1] * 9, y * 1.6, z * 1.6 + c[2] * 9, 3) * 0.12;
    const f = creux ? creux(x, y, z) : 1;
    p.setXYZ(i, x * r[0] * k * f, y * r[1] * k, z * r[2] * k * f);
  }
  g.rotateX(tourner);
  g.translate(...c);
  g.computeVertexNormals();
  return g;
};

// Face vers +x ; la droite du corps est vers +z. Taille de l'enfant sculpté (1,26 m).
export const anses = () => {
  const l = [[0.012, 0.79, -0.02], [0.03, 0.785, -0.045]];
  for (let j = 0; j < 5; j++) {
    const s = j % 2 ? -1 : 1;
    const y = 0.772 - j * 0.0165;
    for (let i = -3; i <= 3; i++) l.push([0.024 + 0.014 * Math.cos(i * 1.7 + j), y + 0.006 * Math.sin(i * 2.1), s * i * 0.0165]);
  }
  l.push([0.012, 0.694, 0.045]);
  return courbe(l);
};
const GEOS = () => {
  const intestin = anses();
  return {
    intestinCourbe: intestin,
    intestin: boyau(intestin, (u) => 0.0106 + Math.sin(u * 190) * 0.0007, 420, 12),
    gros: boyau([[0.01, 0.69, 0.055], [0.012, 0.73, 0.068], [0.012, 0.79, 0.064], [0.03, 0.805, 0.03], [0.034, 0.798, -0.02], [0.012, 0.805, -0.064], [0.01, 0.74, -0.068], [0.004, 0.69, -0.045], [-0.012, 0.665, -0.005], [-0.014, 0.63, 0]], (u) => 0.0125 + Math.sin(u * 95) * 0.0016, 170, 12),
    estomac: boyau([[-0.006, 0.878, -0.012], [0.004, 0.872, -0.026], [0.016, 0.846, -0.038], [0.022, 0.822, -0.026], [0.02, 0.812, -0.004], [0.012, 0.8, 0.006]], (u) => 0.008 + 0.018 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.12 + 0.06)), 1.1), 46, 18),
    foie: masse([0.014, 0.852, 0.03], [0.036, 0.03, 0.052], 0.32, (x, y) => 1 - Math.max(0, -y) * 0.35),
    coeur: masse([0.022, 0.922, -0.012], [0.02, 0.026, 0.021], -0.4),
    poumons: [1, -1].map((s) => masse([-0.002, 0.945, 0.047 * s], [0.032, 0.064, 0.031], -0.1 * s, (x, y) => 1 - Math.max(0, y) * 0.42)),
    trachee: [boyau([[0.012, 1.085, 0], [0.01, 1.03, 0], [0.006, 0.968, 0]], (u) => 0.0068 + Math.sin(u * 110) * 0.0006, 80, 12), ...[1, -1].map((s) => boyau([[0.006, 0.972, 0], [0.004, 0.958, 0.018 * s], [0, 0.94, 0.036 * s], [0, 0.918, 0.045 * s]], (u) => 0.0052 - u * 0.0026, 26, 8))],
    oesophage: boyau([[0.066, 1.118, 0], [0.03, 1.112, 0], [0.002, 1.09, 0], [-0.008, 1.03, 0], [-0.012, 0.95, -0.002], [-0.006, 0.878, -0.012]], 0.0052, 60, 10),
  };
};
const COULEURS = { intestin: '#e79a86', gros: '#c97868', estomac: '#dc7f70', foie: '#8d3a2c', coeur: '#b22a2a', poumons: '#eab0a8', trachee: '#e9e2d4', oesophage: '#d98a78' };
const APPARTIENT = { intestin: 'intestin', gros: 'intestin', estomac: 'estomac', foie: 'foie', coeur: 'foie', poumons: 'poumons', trachee: 'gorge', oesophage: 'bouche' };
export const ANCRES_CORPS = { bouche: [0.075, 1.118, 0], gorge: [0.03, 1.05, 0], poumons: [0.03, 0.965, 0.062], foie: [0.05, 0.856, 0.05], estomac: [0.045, 0.842, -0.045], intestin: [0.05, 0.735, 0.02] };

/** Trajet de la larve : avalée, intestin, sang et foie, poumons, gorge, puis de nouveau l'intestin. */
export const TRAJET = [
  { p: [0.07, 1.118, 0], nom: 'bouche' },
  { p: [0.002, 1.088, 0], nom: 'gorge' },
  { p: [-0.012, 0.95, 0], nom: 'gorge' },
  { p: [0.02, 0.84, -0.032], nom: 'estomac' },
  { p: [0.03, 0.76, 0.0], nom: 'intestin' },
  { p: [0.016, 0.8, 0.03], nom: 'intestin' },
  { p: [0.02, 0.855, 0.035], nom: 'foie' },
  { p: [0.02, 0.915, -0.004], nom: 'foie' },
  { p: [0.0, 0.95, 0.045], nom: 'poumons' },
  { p: [0.002, 0.93, 0.05], nom: 'poumons' },
  { p: [0.005, 0.965, 0.006], nom: 'poumons' },
  { p: [0.011, 1.05, 0], nom: 'gorge' },
  { p: [0.0, 1.095, 0], nom: 'gorge' },
  { p: [-0.012, 0.95, 0], nom: 'gorge' },
  { p: [0.02, 0.84, -0.032], nom: 'estomac' },
  { p: [0.03, 0.75, 0.01], nom: 'intestin' },
];
const LIGNE = courbe(TRAJET.map((t) => t.p));

let organes = null;
const Nue = ({ children }) => children;
/** Un poumon qui se gonfle autour de son centre. */
function Poumon({ geometry, material, souffle }) {
  const ref = useRef();
  const c = useMemo(() => {
    geometry.computeBoundingBox();
    return geometry.boundingBox.getCenter(new THREE.Vector3());
  }, [geometry]);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.scale.setScalar(souffle.current);
    ref.current.position.copy(c).multiplyScalar(1 - souffle.current);
  });
  return <mesh ref={ref} geometry={geometry} material={material} castShadow />;
}
/**
 * Corps transparent. `trajet` (0 à 1, ou null) : avancée de la larve ; `vers` : vers adultes dans
 * l'intestin ; `choisi` : région surlignée ; `organe` : un seul organe surligné ; `Partie` : enveloppe un organe pour le toucher ;
 * `souffle` : ref dont la valeur (autour de 1) gonfle les poumons.
 */
export function CorpsTransparent({ trajet = null, vers = 0, choisi = null, organe = null, Partie = Nue, detail = 'proche', souffle = null, ...props }) {
  organes ??= GEOS();
  const g = organes;
  const peau = useMemo(() => materiauVerre({ teinte: '#cfe3f3', opacite: 0.1, bord: 0.72 }), []);
  const mats = useMemo(() => Object.fromEntries(Object.entries(COULEURS).map(([k, c]) => [k, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.4, transparent: k === 'intestin' || k === 'poumons', opacity: k === 'intestin' ? 0.86 : k === 'poumons' ? 0.8 : 1 })])), []);
  useEffect(() => {
    for (const [k, m] of Object.entries(mats)) {
      m.emissive.set(organe === k || (choisi && APPARTIENT[k] === choisi) ? '#2a6cff' : '#000000');
      m.emissiveIntensity = 0.5;
    }
  }, [choisi, organe, mats]);
  const larve = useRef();
  const ligne = useMemo(() => new THREE.TubeGeometry(LIGNE, 160, 0.0016, 6, false), []);
  const trait = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd23c', toneMapped: false, transparent: true, opacity: 0.95, depthTest: false }), []);
  const { anime } = useAmbiance();
  useFrame(() => {
    if (trajet === null) return;
    ligne.setDrawRange(0, Math.floor((ligne.index.count * trajet) / 36) * 36);
    if (!larve.current) return;
    const u = Math.min(0.999, trajet);
    larve.current.position.copy(LIGNE.getPointAt(u));
    larve.current.lookAt(larve.current.parent.localToWorld(LIGNE.getPointAt(Math.min(1, u + 0.004)).clone()));
    larve.current.rotation.z += anime ? Math.sin(TEMPS.value * 9) * 0.4 : 0;
  });
  const m = (id, geos) => (
    <Partie id={APPARTIENT[id]} key={id}>
      {(Array.isArray(geos) ? geos : [geos]).map((x, i) =>
        id === 'poumons' && souffle ? <Poumon key={i} geometry={x} material={mats[id]} souffle={souffle} /> : <mesh key={i} geometry={x} material={mats[id]} castShadow />,
      )}
    </Partie>
  );
  return (
    <group {...props}>
      <Habitant qui="enfant" matiere={peau} pose="debout" detail={detail} fige />
      {m('gros', g.gros)}
      {m('intestin', g.intestin)}
      {m('estomac', g.estomac)}
      {m('foie', g.foie)}
      {m('coeur', g.coeur)}
      {m('poumons', g.poumons)}
      {m('trachee', g.trachee)}
      {m('oesophage', g.oesophage)}
      {vers > 0 && <VersIntestin nombre={vers} courbe={g.intestinCourbe} />}
      {trajet !== null && (
        <>
          <mesh geometry={ligne} material={trait} renderOrder={9} />
          <group ref={larve}>
            <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={10}>
              <capsuleGeometry args={[0.0042, 0.018, 6, 12]} />
              <meshBasicMaterial color="#fffbe0" toneMapped={false} depthTest={false} transparent />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}
function VersIntestin({ nombre, courbe: c }) {
  const l = useMemo(
    () =>
      Array.from({ length: nombre }, (_, i) => {
        const de = 0.08 + (i / nombre) * 0.78;
        const pts = Array.from({ length: 9 }, (_, k) => c.getPointAt(de + (k / 8) * (0.55 / nombre)).add(new THREE.Vector3(0.0115, 0, 0)));
        return boyau(new THREE.CatmullRomCurve3(pts), (u) => 0.003 * Math.pow(Math.sin(Math.PI * (0.04 + u * 0.92)), 0.4), 40, 8);
      }),
    [nombre, c],
  );
  return l.map((g, i) => (
    <mesh key={i} geometry={g} renderOrder={3}>
      <meshPhysicalMaterial color="#fbeadd" emissive="#c9a090" emissiveIntensity={0.25} roughness={0.35} clearcoat={0.8} />
    </mesh>
  ));
}

// ——— Ver adulte ———————————————————————————————————————————————————————————————————————————————

/** Ascaris adulte : ver rond, blanc rosé, lisse, pointu aux deux bouts ; mâle plus petit, queue en crosse. `gros` : épaissi pour une loupe. */
export function Ascaris({ sexe = 'femelle', longueur = sexe === 'femelle' ? 0.25 : 0.17, graine = 1, vivant = false, gros = 1, ...props }) {
  const geo = useMemo(() => {
    const r = alea(200 + graine);
    const n = 9;
    const ph = r() * 6;
    const pts = Array.from({ length: n }, (_, i) => {
      const u = i / (n - 1);
      return new THREE.Vector3((u - 0.5) * longueur * 0.92, 0, Math.sin(u * 5.2 + ph) * longueur * 0.06);
    });
    if (sexe === 'male') {
      const b = pts.at(-1);
      for (let k = 1; k <= 5; k++) pts.push(new THREE.Vector3(b.x + Math.sin(k * 0.75) * longueur * 0.06, 0, b.z + (1 - Math.cos(k * 0.75)) * longueur * 0.06));
    }
    // Longueur mesurée le long du corps, comme on déroule un ver contre une règle.
    const k = longueur / new THREE.CatmullRomCurve3(pts).getLength();
    for (const p of pts) p.multiplyScalar(k);
    const R = longueur * (sexe === 'femelle' ? 0.0125 : 0.011) * gros;
    const g = boyau(new THREE.CatmullRomCurve3(pts), (u) => R * Math.pow(Math.min(1, Math.min(u, 1 - u) * 7 + 0.02), 0.6), 150, 14);
    // Ligne blanche sur les côtés, fines stries, extrémités plus claires.
    const c = [];
    const col = new THREE.Color();
    for (let i = 0; i <= 150; i++)
      for (let j = 0; j <= 14; j++) {
        const a = (j / 14) * Math.PI * 2;
        const lat = Math.pow(Math.abs(Math.cos(a)), 14);
        col.set('#eec4ae').lerp(new THREE.Color('#fff3e6'), Math.max(lat * 0.8, 1 - Math.min(1, Math.min(i, 150 - i) / 22)));
        const s = 0.96 + 0.04 * Math.sin(i * 2.6);
        c.push(col.r * s, col.g * s, col.b * s);
      }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    return g;
  }, [sexe, longueur, graine, gros]);
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame(() => {
    if (vivant && anime && ref.current) ref.current.rotation.y = Math.sin(TEMPS.value * 0.7 + graine) * 0.08;
  });
  return (
    <group {...props}>
      <mesh ref={ref} geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial vertexColors roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.3} />
      </mesh>
    </group>
  );
}

// ——— Œuf ——————————————————————————————————————————————————————————————————————————————————————

const ELLIPSE = [0.8, 1, 0.8];
/** Coque mamelonnée, ouverte devant d'un quart pour montrer l'intérieur. Rayon ≈ 1. */
function coque(rayon, bosses, ouverte, graine = 2) {
  const g = new THREE.SphereGeometry(1, ouverte ? 150 : 40, ouverte ? 100 : 28, ouverte ? Math.PI * 0.75 : 0, ouverte ? Math.PI * 1.5 : Math.PI * 2);
  const p = g.attributes.position;
  const c = [];
  const a = new THREE.Color('#8a5a24');
  const b = new THREE.Color('#d9a853');
  const col = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const n = 0.5 + 0.5 * Math.sin(x * 15 + graine + Math.sin(z * 9)) * Math.sin(y * 15) * Math.sin(z * 15 + 1);
    const m = Math.pow(n, 0.7) * 0.6 + 0.4 * (0.5 + fbm3(x * 6, y * 6, z * 6, 3));
    const r = rayon * (1 + bosses * (m - 0.4));
    p.setXYZ(i, x * r * ELLIPSE[0], y * r * ELLIPSE[1], z * r * ELLIPSE[2]);
    col.copy(a).lerp(b, Math.min(1, Math.max(0, m)));
    if (!bosses) col.set('#f0dfae');
    c.push(col.r, col.g, col.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
}
/** Tranche de la coque : couronne entre deux ellipses, dans un demi-plan. */
function tranche(r1, r2, angle) {
  const f = new THREE.Shape();
  f.absellipse(0, 0, r2 * ELLIPSE[0], r2, -Math.PI / 2, Math.PI / 2, false);
  f.lineTo(0, r1);
  f.absellipse(0, 0, r1 * ELLIPSE[0], r1, Math.PI / 2, -Math.PI / 2, true);
  f.lineTo(0, -r2);
  const g = new THREE.ShapeGeometry(f, 60);
  g.rotateY(angle);
  return g;
}
let matsOeuf = null;
const materiauxOeuf = () =>
  (matsOeuf ??= {
    coque: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, clearcoat: 0.25 }),
    dedans: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, side: THREE.DoubleSide }),
    tranche: new THREE.MeshStandardMaterial({ color: '#f5e6bb', roughness: 0.6, side: THREE.DoubleSide }),
    bord: new THREE.MeshStandardMaterial({ color: '#b07a34', roughness: 0.7, side: THREE.DoubleSide }),
    cellule: new THREE.MeshPhysicalMaterial({ color: '#d8a07a', roughness: 0.42, clearcoat: 0.4, transparent: true, opacity: 0.93 }),
    seche: new THREE.MeshStandardMaterial({ color: '#8f6d52', roughness: 0.95 }),
    noyau: new THREE.MeshStandardMaterial({ color: '#7a3b5a', roughness: 0.5 }),
    larve: new THREE.MeshPhysicalMaterial({ color: '#f1d3b5', roughness: 0.3, clearcoat: 0.8 }),
  });

/** Petit œuf entier (rayon ≈ 1), vu de l'extérieur. */
export const geoOeuf = (() => {
  let g = null;
  return () => (g ??= coque(1, 0.13, false));
})();
export const matOeuf = () => materiauxOeuf().coque;

const DIVISIONS = [1, 2, 4, 8, 16, 32];
/** Cellules de l'œuf : 1, 2, 4… jusqu'à une boule de cellules. */
function Cellules({ nombre, fletrie = 0 }) {
  const m = materiauxOeuf();
  const ref = useRef();
  const l = useMemo(() => {
    if (nombre === 1) return [[0, 0, 0]];
    return Array.from({ length: nombre }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / nombre;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      const k = nombre === 2 ? 0.28 : nombre === 4 ? 0.3 : nombre === 8 ? 0.34 : 0.4;
      return [Math.cos(a) * r * k * 0.82, y * k * 1.08, Math.sin(a) * r * k * 0.82];
    });
  }, [nombre]);
  const R = 0.52 / Math.cbrt(nombre) + (nombre > 4 ? 0.03 : 0);
  useFrame(() => {
    if (ref.current) ref.current.scale.setScalar(1 - fletrie * 0.42 + Math.sin(TEMPS.value * 1.6) * 0.012 * (1 - fletrie));
  });
  return (
    <group ref={ref}>
      {l.map((p, i) => (
        <group key={i} position={p}>
          <mesh material={fletrie > 0.4 ? m.seche : m.cellule} castShadow>
            <sphereGeometry args={[R, 26, 18]} />
          </mesh>
          <mesh material={m.noyau} position={[0, 0, R * 0.72]}>
            <sphereGeometry args={[R * 0.32, 14, 10]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
/** Larve enroulée dans l'œuf ; elle bouge doucement. `avance` : de l'ébauche (0) à la larve prête (1). */
function LarveOeuf({ avance }) {
  const m = materiauxOeuf();
  const ref = useRef();
  const { anime } = useAmbiance();
  const k = Math.round(avance * 6) / 6;
  const geo = useMemo(() => {
    const tours = 0.9 + k * 1.25;
    const pts = Array.from({ length: 26 }, (_, i) => {
      const u = i / 25;
      const a = u * tours * Math.PI * 2;
      const r = 0.4 - u * 0.12;
      return new THREE.Vector3(Math.cos(a) * r * 0.86, Math.sin(a) * r * 1.1, (u - 0.5) * 0.5 + Math.sin(a * 2) * 0.03);
    });
    const R = 0.15 - k * 0.055;
    return boyau(new THREE.CatmullRomCurve3(pts), (u) => R * Math.pow(Math.min(1, Math.min(u * 6 + 0.35, (1 - u) * 3.2 + 0.05)), 0.7), 140, 14);
  }, [k]);
  useFrame(() => {
    if (ref.current && anime) ref.current.rotation.z = Math.sin(TEMPS.value * 0.9) * 0.22 * k;
  });
  return (
    <group ref={ref}>
      <mesh geometry={geo} material={m.larve} castShadow />
    </group>
  );
}

/**
 * Œuf d'ascaris géant, ouvert d'un quart (rayon ≈ 1). `maturation` 0 à 1 : cellule unique,
 * divisions, puis larve enroulée ; `fletrie` 0 à 1 : œuf qui se dessèche.
 */
export function OeufGeant({ maturation = 0, fletrie = 0, ...props }) {
  const g = useMemo(
    () => ({
      coque: coque(0.95, 0.12, true),
      dedans: coque(0.76, 0, true),
      tranches: [Math.PI / 4, (-5 * Math.PI) / 4].map((a) => tranche(0.76, 0.93, a)),
    }),
    [],
  );
  const m = materiauxOeuf();
  const divise = Math.min(1, maturation / 0.7);
  const n = DIVISIONS[Math.min(5, Math.floor(divise * 5.99))];
  return (
    <group {...props}>
      <mesh geometry={g.coque} material={m.coque} castShadow receiveShadow />
      <mesh geometry={g.dedans} material={m.dedans} receiveShadow />
      {g.tranches.map((x, i) => (
        <mesh key={i} geometry={x} material={m.tranche} />
      ))}
      {maturation < 0.7 ? <Cellules nombre={maturation <= 0 ? 1 : n} fletrie={fletrie} /> : <LarveOeuf avance={(maturation - 0.7) / 0.3} />}
    </group>
  );
}

/** Œufs entiers dispersés (instances) ; `places` : [x, y, z, rayon]. */
export function OeufsEntiers({ places }) {
  const ref = useRef();
  useEffect(() => {
    const m = new THREE.Matrix4();
    const r = alea(31);
    places.forEach(([x, y, z, R], i) => {
      m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), new THREE.Vector3(R, R, R));
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [places]);
  return <instancedMesh key={places.length} ref={ref} args={[geoOeuf(), matOeuf(), places.length]} castShadow />;
}

/** Grains de terre anguleux (instances) ; `mouille` : sol humide, plus sombre et brillant. */
export function Grains({ places, mouille = false }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 16, 12);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + fbm3(p.getX(i) * 1.5, p.getY(i) * 1.5, p.getZ(i) * 1.5, 3) * 0.5;
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.82, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.9 }), []);
  useEffect(() => {
    mat.color.set(mouille ? '#8d7a66' : '#ffffff');
    mat.roughness = mouille ? 0.6 : 0.95;
    mat.clearcoat = mouille ? 0.28 : 0;
    mat.needsUpdate = true;
  }, [mouille, mat]);
  useEffect(() => {
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    const r = alea(77);
    const T = ['#c79a63', '#a8743f', '#d9bd8d', '#8a5a34', '#b98652', '#e2d2b0', '#7a6a58'];
    places.forEach(([x, y, z, R], i) => {
      m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), new THREE.Vector3(R, R * (0.75 + r() * 0.4), R));
      ref.current.setMatrixAt(i, m);
      ref.current.setColorAt(i, c.set(T[Math.floor(r() * T.length)]));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [places]);
  return <instancedMesh key={places.length} ref={ref} args={[geo, mat, places.length]} castShadow receiveShadow />;
}

/** Panneau sombre et socle derrière la maquette transparente : elle se lit en plein soleil. */
export function PresentoirCorps({ l = 1.1, h = 1.5 }) {
  return (
    <>
      <mesh position={[0, h / 2, -0.34]} receiveShadow castShadow>
        <boxGeometry args={[l, h, 0.05]} />
        <meshStandardMaterial color="#16294d" roughness={0.7} />
      </mesh>
      <mesh position={[0, h / 2, -0.375]} castShadow>
        <boxGeometry args={[l + 0.08, h + 0.08, 0.04]} />
        <meshStandardMaterial color="#8a6238" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.36, 0.38, 0.04, 56]} />
        <meshStandardMaterial color="#e6ddcd" roughness={0.75} />
      </mesh>
    </>
  );
}

let laitue = null;
/** Laitue : rosette de feuilles gaufrées (≈ 26 cm de large). */
export function Laitue(props) {
  laitue ??= (() => {
    const pos = [];
    const col = [];
    const idx = [];
    const r = alea(12);
    const N = 8;
    const c = new THREE.Color();
    for (let f = 0; f < 24; f++) {
      const u = f / 23;
      const a = f * 2.39996;
      const L = 0.06 + u * 0.085;
      const W = 0.05 + u * 0.05;
      const pente = 1.35 - u * 1.05 + r() * 0.12;
      const base = pos.length / 3;
      for (let i = 0; i <= N; i++)
        for (let j = 0; j <= N; j++) {
          const s = i / N;
          const t = (j / N) * 2 - 1;
          const w = W * Math.pow(Math.sin(Math.PI * Math.min(0.94, s * 0.82 + 0.1)), 0.7);
          const p2 = pente - s * 0.55;
          const d = L * s;
          const bord = Math.abs(t) * s;
          const y = Math.sin(p2) * d + bord * bord * 0.03 + Math.sin(t * 9 + f) * 0.006 * s * Math.abs(t);
          const x = Math.cos(p2) * d - t * t * 0.014 * (1 - u * 0.5);
          const z = t * w;
          pos.push(Math.cos(a) * (x + 0.006) - Math.sin(a) * z, y, Math.sin(a) * (x + 0.006) + Math.cos(a) * z);
          c.set('#d9e8a8').lerp(new THREE.Color(u > 0.6 ? '#4f8f2e' : '#8cc04c'), Math.min(1, s * 1.3) * (0.65 + 0.35 * Math.abs(t)));
          col.push(c.r, c.g, c.b);
          if (i < N && j < N) {
            const k = base + i * (N + 1) + j;
            idx.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1);
          }
        }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return { g, m: new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, clearcoat: 0.2 }) };
  })();
  return <mesh geometry={laitue.g} material={laitue.m} castShadow receiveShadow {...props} />;
}
