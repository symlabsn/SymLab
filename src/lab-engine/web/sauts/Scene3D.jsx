'use client';
// Trois lieux pour les mêmes calculs : une grenouille qui saute sur une planche graduée au bord de
// la mare, une cabine suspendue entre une falaise et le fond de la mer, le grand thermomètre d'une
// chambre froide. Le mobile rejoue chaque saut : demi-tour pour une soustraction, saut à reculons
// pour un nombre négatif.
import { useCursor } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as S from '@/lab-engine/models/sauts/modele';
import { Etiquette, Exterieur, Laboratoire, Particules, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { alea, fbm2, perlin2 } from '../svt3d/bruit';
import { Grenouille } from '../svt3d/faune';
import { useAfficheur } from '../svt3d/ferme';
import { Herbes, Neem, Nenuphars } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Pigeon, TilapiaNageur } from '../svt3d/locomotion';
import { Eau } from '../svt3d/objets';
import { bois, fabriquer, metalBrosse, repeter, sol, vaguelettes } from '../svt3d/textures';
import { Pirogue } from '../svt3d/vehicules';
import { fondre } from '../svt3d/village';
import { Poutre, useAnime } from '../figures/Objets3D';

const { BORNE, texteNb } = S;
const VERT = '#2fa24f';
const ORANGE = '#e8780c';
const lisse = (t) => t * t * (3 - 2 * t);

/** Rejoue le dernier saut : `v` valeur affichée, `u` avancement du segment (0 à 1), `regard` ±1, `sens` ±1. */
function useParcours(x) {
  const fin = S.arrivee(x);
  const r = useRef(null);
  r.current ??= { v: fin, u: 0, regard: 1, tour: 1, sens: 1, file: [], n: x.sauts.length, depart: x.depart, tours: 0 };
  useEffect(() => {
    const e = r.current;
    if (x.depart === e.depart && x.sauts.length === e.n + 1) {
      const p = S.positions(x);
      e.file.push(...S.segments(p[p.length - 2], x.sauts[x.sauts.length - 1]));
    } else if (x.depart !== e.depart || x.sauts.length !== e.n) {
      e.file = [];
      e.v = S.arrivee(x);
      e.u = 0;
    }
    e.n = x.sauts.length;
    e.depart = x.depart;
  }, [x]);
  useAnime((t, dt) => {
    const e = r.current;
    if (!t) {
      e.file = [];
      e.v = fin;
      e.u = 0;
      e.regard = 1;
      e.tour = 1;
      return;
    }
    const s = e.file[0];
    // Demi-tour avant une soustraction, et retour face à la droite une fois le calcul fini.
    const but = s ? s.regard : 1;
    e.regard += Math.sign(but - e.regard) * Math.min(Math.abs(but - e.regard), dt * 4);
    if (!s) return;
    if (Math.abs(but - e.regard) > 0.02 && e.u === 0) return;
    e.u += dt / 1.25;
    e.sens = Math.sign(s.a - s.de) || 1;
    if (e.u >= 1) {
      e.v = s.a;
      e.u = 0;
      e.file.shift();
    } else e.v = s.de + (s.a - s.de) * lisse(Math.min(1, Math.max(0, (e.u - 0.2) / 0.6)));
  });
  return r;
}

/** Graduation touchable : choisit le départ. */
function Touche({ onTouche, children, ...props }) {
  const [s, setS] = useState(false);
  useCursor(s);
  return (
    <group
      {...props}
      onClick={(e) => {
        e.stopPropagation();
        onTouche(e);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setS(true);
      }}
      onPointerOut={() => setS(false)}
    >
      {children}
    </group>
  );
}

// ——— Droite graduée ———————————————————————————————————————————————————————————————————————————

const UD = 0.62; // unités de scène par unité de la droite
const PAN = 6; // unités par panneau
/** Panneau peint de [de ; de + PAN] : traits au dixième, à la demie et à l'unité, zéro en rouge. */
function texPanneau(de) {
  const c = document.createElement('canvas');
  c.width = 1536;
  c.height = 256;
  const x = c.getContext('2d');
  const u = 1536 / PAN;
  x.fillStyle = '#f5edd6';
  x.fillRect(0, 0, 1536, 256);
  if (de < 0) {
    x.fillStyle = 'rgba(232,120,12,0.13)';
    x.fillRect(0, 0, Math.min(PAN, -de) * u, 256);
  }
  if (de + PAN > 0) {
    x.fillStyle = 'rgba(47,162,79,0.13)';
    x.fillRect(Math.max(0, -de) * u, 0, 1536, 256);
  }
  x.textAlign = 'center';
  for (let i = -5; i <= PAN * 10 + 5; i++) {
    const v = de + i / 10;
    if (Math.abs(v) > BORNE + 0.01) continue;
    const X = (i * u) / 10;
    const entier = i % 10 === 0;
    x.fillStyle = entier && v === 0 ? '#c81e1e' : '#1b2a44';
    const [l, e] = entier ? [96, v === 0 ? 12 : 7] : i % 5 === 0 ? [58, 4] : [34, 3];
    x.fillRect(X - e / 2, 0, e, l);
    if (entier) {
      x.font = `800 ${v % 5 === 0 ? 104 : 84}px system-ui, sans-serif`;
      x.fillText(texteNb(v), X - (v < 0 ? 14 : 0), 208);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

/** Arc fléché d'un saut entre deux points d'une graduation horizontale. */
function Arc({ a, b, rang, texte }) {
  const h = Math.min(2.6, 0.75 + Math.abs(b - a) * 0.22) + rang * 0.1;
  const c = b > a ? VERT : ORANGE;
  const { geo, mat } = useMemo(() => {
    const courbe = new THREE.CubicBezierCurve3(new THREE.Vector3(a, 0.05, 0), new THREE.Vector3(a + (b - a) * 0.15, h * 1.32, 0), new THREE.Vector3(b - (b - a) * 0.15, h * 1.32, 0), new THREE.Vector3(b, 0.16, 0));
    return { geo: new THREE.TubeGeometry(courbe, 48, 0.026, 10), mat: new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6 }) };
  }, [a, b, h, c]);
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat]);
  return (
    <group position={[0, 0, -0.62 - rang * 0.12]}>
      <mesh geometry={geo} material={mat} castShadow />
      <mesh position={[b - Math.sign(b - a) * 0.01, 0.13, 0]} rotation={[0, 0, Math.PI + Math.sign(b - a) * 0.12]} material={mat} castShadow>
        <coneGeometry args={[0.085, 0.26, 18]} />
      </mesh>
      <Etiquette position={[(a + b) / 2, h + 0.12, 0]} variante={b > a ? 'fg-aire' : 'fg-diagonale'}>
        {texte}
      </Etiquette>
    </group>
  );
}

const touffes = (r) => {
  const z = r() < 0.75 ? -1.4 - r() * 3.2 : 1.7 + r() * 1.6;
  return [(r() - 0.5) * 40, z];
};
function Droite({ x, actions }) {
  const e = useParcours(x);
  const g = useRef();
  const cycle = useRef(0);
  const p = S.positions(x);
  const panneaux = useMemo(() => {
    const l = [];
    for (let v = -21; v < 21; v += PAN) l.push([v, new THREE.MeshPhysicalMaterial({ map: texPanneau(v), normalMap: bois('clair').normalMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.6, clearcoat: 0.25 })]);
    return l;
  }, []);
  useEffect(() => () => panneaux.forEach(([, m]) => (m.map.dispose(), m.dispose())), [panneaux]);
  const brun = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 10, 0.3), roughness: 0.75 }), []);
  useAnime(() => {
    const c = e.current;
    const s = c.file[0];
    const u = Math.min(1, Math.max(0, (c.u - 0.2) / 0.6));
    cycle.current = s && c.u > 0 ? 0.28 + 0.46 * c.u : 0;
    if (!g.current) return;
    const haut = s ? Math.min(1.7, 0.35 + Math.abs(s.a - s.de) * 0.16) : 0;
    g.current.position.set(c.v * UD, 0.12 + haut * 4 * u * (1 - u), 0);
    g.current.rotation.y = ((1 - c.regard) / 2) * Math.PI;
  });
  const fin = p[p.length - 1];
  return (
    <>
      <Exterieur etendueOmbres={9} soleil={[-0.45, 0.72, 0.5]} />
      <Eau rayon={6.5} couleur="#3d6a58" position={[1.5, 0.005, -7.8]} scale={[2.4, 1, 0.75]} />
      <Nenuphars position={[-3, 0.03, -4.9]} feuilles={[[0, 0, 0.42, 0], [0.95, -0.4, 0.34, 1], [-0.9, -0.6, 0.38, 2], [0.2, -1.0, 0.3, 4], [2.2, -0.2, 0.36, 3]]} fleur={[0.35, -0.2]} />
      <Nenuphars position={[5.4, 0.03, -5.1]} feuilles={[[0, 0, 0.36, 2], [0.8, -0.5, 0.42, 0], [-0.8, -0.3, 0.3, 1]]} fleur={[0.3, -0.5]} />
      <Herbes zone={touffes} nombre={1500} hauteur={[0.2, 0.7]} teintes="verte" largeur={0.03} graine={5} />
      <Neem position={[-9, 0, -13]} scale={2} />
      <Neem position={[10, 0, -14]} scale={2.2} />
      <mesh position={[0, 0.02, 0.24]} material={brun} castShadow receiveShadow>
        <boxGeometry args={[43 * UD, 0.1, 1.62]} />
      </mesh>
      {panneaux.map(([v, m]) => (
        <Touche
          key={v}
          position={[(v + PAN / 2) * UD, 0.075, 0.24]}
          onTouche={(ev) => actions.depart(Math.max(-BORNE, Math.min(BORNE, Math.round(ev.point.x / UD))))}
        >
          <mesh rotation={[-Math.PI / 2, 0, 0]} material={m} receiveShadow>
            <planeGeometry args={[PAN * UD, 1.42]} />
          </mesh>
        </Touche>
      ))}
      {p.slice(1).map((v, i) => (
        <Arc key={`${i}-${p[i]}-${v}`} a={p[i] * UD} b={v * UD} rang={i} texte={S.texteSaut(x.sauts[i])} />
      ))}
      {/* Drapeau de départ. */}
      <group position={[p[0] * UD, 0.07, -0.52]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.9, 10]} />
          <meshStandardMaterial color="#e9ecee" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.17, 0.76, 0]} castShadow>
          <boxGeometry args={[0.34, 0.24, 0.012]} />
          <meshStandardMaterial color="#1553c1" roughness={0.7} />
        </mesh>
      </group>
      <group ref={g} position={[fin * UD, 0.12, 0]}>
        <Grenouille scale={10.5} cycle={cycle} />
        <Etiquette position={[0, 1.02, 0.1]} variante="fg-point">
          {texteNb(fin)}
        </Etiquette>
      </group>
    </>
  );
}

// ——— Altitude —————————————————————————————————————————————————————————————————————————————————

const UM = 0.36; // unités par mètre
const FOND = -21.6 * UM;
let texMat;
/** Mât gradué : de −20 m (bas) à +20 m (haut), bandes de 5 m. */
function matGradue() {
  if (texMat) return texMat;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 4100;
  const x = c.getContext('2d');
  const Y = (v) => 2050 - v * 100;
  for (let v = -20; v < 20; v += 1) {
    x.fillStyle = v >= 0 ? (v % 2 ? '#ffffff' : '#ffe9c9') : v % 2 ? '#ffffff' : '#cfe7f7';
    x.fillRect(0, Y(v + 1), 256, 100);
  }
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 256, 50);
  x.fillRect(0, 4050, 256, 50);
  x.textBaseline = 'middle';
  x.textAlign = 'right';
  for (let v = -200; v <= 200; v++) {
    const m = v / 10;
    const [l, e] = v % 50 === 0 ? [110, 14] : v % 10 === 0 ? [76, 9] : [34, 4];
    x.fillStyle = v === 0 ? '#c81e1e' : '#1b2a44';
    x.fillRect(0, Y(m) - e / 2, l, e);
    if (v % 10 === 0) {
      x.font = `800 ${v % 50 === 0 ? 92 : 62}px system-ui, sans-serif`;
      x.fillText(texteNb(m), 250, Y(m) + 3);
    }
  }
  texMat = new THREE.CanvasTexture(c);
  texMat.colorSpace = THREE.SRGBColorSpace;
  texMat.anisotropy = 8;
  return texMat;
}

/** Falaise de latérite : paroi bosselée du sommet au fond, dessus herbeux. */
let geoFalaise;
function falaise() {
  if (geoFalaise) return geoFalaise;
  const contour = [[-26, 2.6], [-14, 2.9], [-8, 2.5], [-4.6, 2.7], [-3.5, 1.9], [-3.3, 0.4], [-3.6, -1.6], [-4.4, -4], [-6, -8]];
  const n = 110;
  const m = 60;
  const courbe = new THREE.CatmullRomCurve3(contour.map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const pts = courbe.getSpacedPoints(n);
  const HF = 20.4 * UM;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let j = 0; j <= m; j++) {
    const y = FOND - 0.4 + ((HF - FOND + 0.4) * j) / m;
    pts.forEach((q, i) => {
      const t = courbe.getTangentAt(i / n);
      const [nx, nz] = [t.z, -t.x];
      const bosse = fbm2(i * 0.16, y * 0.55, { octaves: 5 }) * 0.85 + perlin2(i * 0.05, y * 2.4) * 0.22;
      // La vague creuse une encoche au niveau de la mer ; le bas s'avance.
      const encoche = -0.42 * Math.exp(-((y - 0.05) ** 2) / 0.12);
      const pied = y < -2 ? (-2 - y) * 0.16 : 0;
      const d = bosse + encoche + pied - (j === m ? 0.12 : 0);
      pos.push(q.x - nx * d * -1, y, q.z - nz * d * -1);
      uv.push(i * 0.09, y * 0.35);
      if (i < n && j < m) {
        const o = j * (n + 1) + i;
        idx.push(o, o + 1, o + n + 1, o + 1, o + n + 2, o + n + 1);
      }
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const col = [];
  const c = new THREE.Color();
  for (let i = 0; i < pos.length; i += 3) {
    const y = pos[i + 1];
    const strate = perlin2(pos[i] * 0.2, y * 3.2);
    c.set(y > 5.6 ? '#c98a54' : strate > 0.12 ? '#c98a5c' : strate < -0.15 ? '#a35b34' : '#b8714a');
    if (y < 0.12) c.lerp(new THREE.Color('#3f6a5a'), Math.min(0.75, (0.12 - y) * 1.2));
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Dessus : éventail du bord vers l'arrière.
  const f = new THREE.Shape([...pts.map((q) => new THREE.Vector2(q.x, -q.z)), new THREE.Vector2(-26, 8)]);
  const dessus = new THREE.ShapeGeometry(f, 1).rotateX(-Math.PI / 2).translate(0, HF, 0);
  return (geoFalaise = { paroi: g, dessus });
}

function Bulles() {
  const init = (i, p, r, debut) => {
    p.x = (r() - 0.5) * 16 + 2;
    p.y = debut ? FOND * r() : FOND;
    p.z = 0.4 + r() * 1.6;
    p.vy = 0.25 + r() * 0.5;
  };
  const maj = (p, dt) => {
    p.y += p.vy * dt;
    p.x += Math.sin(p.y * 3 + p.i) * dt * 0.1;
    return p.y < -0.1;
  };
  return <Particules nombre={70} init={init} maj={maj} taille={0.07} couleur="#dff4ff" opacite={0.6} />;
}

let geoCabine;
const cabine = () =>
  (geoCabine ??= fondre([
    [new THREE.SphereGeometry(0.62, 40, 28), '#f2b90c'],
    [new THREE.TorusGeometry(0.64, 0.05, 12, 48), '#3a3f46', [0, 0, 0], [Math.PI / 2, 0, 0]],
    [new THREE.TorusGeometry(0.36, 0.055, 12, 40), '#d9dde0', [0.06, 0.06, 0.53], [0, 0.08, 0]],
    [new THREE.CylinderGeometry(0.13, 0.2, 0.2, 24), '#3a3f46', [0, 0.68, 0]],
    [new THREE.TorusGeometry(0.1, 0.028, 10, 24), '#8c9196', [0, 0.86, 0]],
    ...[-1, 1].flatMap((s) => [
      [new THREE.CylinderGeometry(0.05, 0.05, 0.62, 14), '#3a3f46', [s * 0.42, -0.62, 0.22], [0.2, 0, s * 0.18]],
      [new THREE.CylinderGeometry(0.05, 0.05, 0.62, 14), '#3a3f46', [s * 0.42, -0.62, -0.22], [-0.2, 0, s * 0.18]],
      [new THREE.CapsuleGeometry(0.05, 0.9, 6, 14), '#3a3f46', [s * 0.48, -0.92, 0], [Math.PI / 2, 0, 0]],
      [new THREE.CylinderGeometry(0.1, 0.07, 0.16, 18), '#d9dde0', [s * 0.62, 0.32, 0.42], [Math.PI / 2, 0, 0]],
    ]),
  ]));

/** Flèches verticales des déplacements, à côté d'une graduation. */
function Fleches({ x, unite, echelle, x0 = 0, z = 0, pas = 0.62 }) {
  const p = S.positions(x);
  return p.slice(1).map((v, i) => {
    const [a, b] = [p[i] * echelle, v * echelle];
    const s = Math.sign(b - a) || 1;
    const l = Math.abs(b - a);
    const t = Math.min(0.3, l * 0.6);
    return (
      <group key={`${i}${v}`} position={[x0 + i * pas, 0, z]}>
        <mesh position={[0, (a + b - s * t) / 2, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, Math.max(0.01, l - t), 14]} />
          <meshPhysicalMaterial color={b > a ? VERT : ORANGE} roughness={0.35} clearcoat={0.6} />
        </mesh>
        <mesh position={[0, b - (s * t) / 2, 0]} rotation={[s > 0 ? 0 : Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.13, t, 20]} />
          <meshPhysicalMaterial color={b > a ? VERT : ORANGE} roughness={0.35} clearcoat={0.6} />
        </mesh>
        <mesh position={[-x0 / 2 - (i * pas) / 2, a, -0.02]}>
          <boxGeometry args={[x0 + i * pas, 0.014, 0.014]} />
          <meshBasicMaterial color="#1b2a44" />
        </mesh>
        <Etiquette position={[0.1, (a + b) / 2, 0.1]} variante={b > a ? 'fg-aire' : 'fg-diagonale'}>{`${S.texteSaut(x.sauts[i])}${unite}`}</Etiquette>
      </group>
    );
  });
}

function Altitude({ x, actions }) {
  const e = useParcours(x);
  const cab = useRef();
  const cable = useRef();
  const barque = useRef();
  const fin = S.arrivee(x);
  const HAUT = 24 * UM;
  const f = falaise();
  const mats = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(26, 26);
    n.needsUpdate = true;
    const degrade = (haut, bas) => {
      const c = document.createElement('canvas');
      c.width = 4;
      c.height = 256;
      const g = c.getContext('2d');
      const d = g.createLinearGradient(0, 0, 0, 256);
      d.addColorStop(0, haut);
      d.addColorStop(1, bas);
      g.fillStyle = d;
      g.fillRect(0, 0, 4, 256);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    return {
      roche: new THREE.MeshStandardMaterial({ normalMap: sol('basalte').normalMap, normalScale: new THREE.Vector2(1.2, 1.2), vertexColors: true, roughness: 0.96, side: THREE.DoubleSide }),
      herbe: new THREE.MeshStandardMaterial({ ...repeter(sol('savane'), 0.35), roughness: 0.96, side: THREE.DoubleSide }),
      mer: new THREE.MeshStandardMaterial({ color: '#1d6f97', normalMap: n, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.42, envMapIntensity: 0.45 }),
      dessus: new THREE.MeshPhysicalMaterial({ color: '#4fb0cf', normalMap: n, normalScale: new THREE.Vector2(0.45, 0.45), roughness: 0.06, transparent: true, opacity: 0.55, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
      fond: new THREE.MeshBasicMaterial({ map: degrade('#3d9fc4', '#0b3a5e'), fog: false }),
      vitre: new THREE.MeshBasicMaterial({ map: degrade('#7fd0e6', '#0f5077'), transparent: true, opacity: 0.2, depthWrite: false, fog: false }),
      sable: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 12, 1.4), color: '#c9c3a0', roughness: 1 }),
      ciel: new THREE.MeshBasicMaterial({ map: degrade('#4d9ad8', '#e8f2f6'), fog: false, toneMapped: false }),
      acier: new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 2, 1), color: '#c33b2b', metalness: 0.3, roughness: 0.5 }),
      mat: new THREE.MeshPhysicalMaterial({ map: matGradue(), roughness: 0.55, clearcoat: 0.25 }),
    };
  }, []);
  useAnime((t) => {
    const v = e.current.v * UM;
    if (cab.current) {
      cab.current.position.y = v;
      cab.current.rotation.z = 0.015 * Math.sin(t * 1.1);
      cab.current.rotation.y = 0.12 * Math.sin(t * 0.4);
    }
    if (cable.current) {
      const h = HAUT + 0.35 - v - 0.86;
      cable.current.scale.y = h;
      cable.current.position.y = v + 0.86 + h / 2;
    }
    if (barque.current) {
      barque.current.position.y = 0.05 + 0.05 * Math.sin(t * 1.2);
      barque.current.rotation.z = 0.02 * Math.sin(t * 0.9);
      barque.current.rotation.x = 0.03 * Math.sin(t * 1.4 + 1);
    }
    mats.mer.normalMap.offset.set(t * 0.01, t * 0.016);
  });
  const rochers = useMemo(() => {
    const h = alea(9);
    return Array.from({ length: 26 }, () => ({ p: [-2 + h() * 16, FOND + 0.05, -1.8 + h() * 3.6], s: 0.12 + h() * 0.4, r: h() * 6, c: ['#6d7a70', '#7e6f58', '#586a63'][Math.floor(h() * 3)] }));
  }, []);
  return (
    <>
      <Exterieur etendueOmbres={12} soleil={[0.35, 0.72, 0.6]} solVisible={false} horizon={false} brume={[90, 420]} />
      <mesh position={[0, 84, -200]} material={mats.ciel}>
        <planeGeometry args={[900, 170]} />
      </mesh>
      {/* Mer du large, puis bloc d'eau vu en coupe devant. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -102.2]} material={mats.mer}>
        <planeGeometry args={[400, 200]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={mats.dessus} renderOrder={5}>
        <planeGeometry args={[90, 4.4]} />
      </mesh>
      <mesh position={[0, FOND / 2 - 0.2, -2.25]} material={mats.fond}>
        <planeGeometry args={[90, -FOND + 0.4]} />
      </mesh>
      <mesh position={[0, FOND / 2, 2.2]} material={mats.vitre} renderOrder={6}>
        <planeGeometry args={[90, -FOND]} />
      </mesh>
      <mesh position={[0, FOND - 1.5, 0]} material={mats.sable} receiveShadow>
        <boxGeometry args={[90, 3, 4.4]} />
      </mesh>
      {rochers.map((q, i) => (
        <mesh key={i} position={q.p} scale={[q.s * 1.3, q.s * 0.8, q.s]} rotation={[0, q.r, 0]} castShadow receiveShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={q.c} roughness={1} flatShading />
        </mesh>
      ))}
      <Bulles />
      <mesh geometry={f.paroi} material={mats.roche} castShadow receiveShadow />
      <mesh geometry={f.dessus} material={mats.herbe} receiveShadow />
      <Herbes zone={(r) => [-4 - r() * 5, 2.2 - r() * 4]} nombre={260} hauteur={[0.15, 0.4]} graine={3} sol={() => 20.4 * UM} />
      <Habitant qui="homme" allure={2} pose="montrer" taille={0.75} position={[-4.7, 20.4 * UM, 1.6]} rotation={[0, -0.4, 0]} />
      <Habitant qui="femme" allure={3} pose="debout" taille={0.75} position={[-5.7, 20.4 * UM, 1.9]} rotation={[0, -0.6, 0]} />
      {/* Grue : mât, flèche, hauban, treuil. */}
      <group>
        <Poutre a={[-4.1, 20.3 * UM, 0]} b={[-4.1, HAUT + 1.3, 0]} l={0.24} h={0.24} mat={mats.acier} />
        <Poutre a={[-4.9, HAUT + 0.45, 0]} b={[0.25, HAUT + 0.45, 0]} l={0.18} h={0.22} mat={mats.acier} />
        <Poutre a={[-4.1, HAUT + 1.3, 0]} b={[0.1, HAUT + 0.55, 0]} l={0.05} h={0.05} rond mat={mats.acier} />
        <Poutre a={[-4.1, HAUT + 1.3, 0]} b={[-4.9, HAUT + 0.5, 0]} l={0.05} h={0.05} rond mat={mats.acier} />
        <mesh position={[-4.9, HAUT + 0.2, 0]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#5a6067" roughness={0.7} />
        </mesh>
        <mesh position={[0, HAUT + 0.36, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 24]} />
          <meshStandardMaterial color="#5a6067" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
      <mesh ref={cable}>
        <cylinderGeometry args={[0.018, 0.018, 1, 8]} />
        <meshStandardMaterial color="#24272b" roughness={0.6} metalness={0.5} />
      </mesh>
      <group ref={cab} position={[0, fin * UM, 0]}>
        <mesh geometry={cabine()} castShadow receiveShadow>
          <meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={0.7} />
        </mesh>
        <mesh position={[0.06, 0.06, 0.43]} rotation={[0, 0.08, 0]} scale={[1, 1, 0.45]}>
          <sphereGeometry args={[0.35, 32, 20]} />
          <meshPhysicalMaterial color="#8fd2ec" emissive="#ffdf9a" emissiveIntensity={0.25} roughness={0.04} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0, -0.75]}>
          <boxGeometry args={[2.4, 0.012, 0.012]} />
          <meshBasicMaterial color="#c81e1e" />
        </mesh>
        <Etiquette position={[-1.15, 0.05, 0.3]} variante="fg-point">{`${texteNb(fin)} m`}</Etiquette>
      </group>
      {/* Mât gradué. */}
      <Touche position={[1.35, 0, -0.5]} onTouche={(ev) => actions.depart(Math.max(-BORNE, Math.min(BORNE, Math.round(ev.point.y / UM))))}>
        <mesh material={mats.mat} castShadow receiveShadow>
          <boxGeometry args={[(256 / 100) * UM, 41 * UM, 0.12]} />
        </mesh>
      </Touche>
      <group position={[1.35, 0, 0]}>
        <Fleches x={x} unite=" m" echelle={UM} x0={0.95} z={-0.3} />
      </group>
      <group ref={barque} position={[5.6, 0.05, -5.5]} rotation={[0, 0.25, 0]} scale={0.6}>
        <Pirogue rotation={[0, Math.PI, 0]}>
          <Habitant qui="homme" allure={4} pose="assis" position={[-0.9, 0.0, 0]} />
          <Habitant qui="homme" allure={1} pose="porter" position={[1.5, 0.05, 0]} rotation={[0, 0.5, 0]} />
        </Pirogue>
      </group>
      <Etiquette position={[-1.75, 0.14, 2.1]} variante="fg-mesure">
        mer : 0 m
      </Etiquette>
      {[[5.6, -2.6, 0.6, 0], [6.4, -2.9, 0.1, 0.4], [6.0, -3.4, 0.9, 0.8], [-1.6, -4.6, 0.8, 1.2], [7.6, -5.4, 0.2, 0.3]].map(([a, b, c, d], i) => (
        <Banc key={i} p={[a, b, c]} phase={d + i} />
      ))}
      <Oiseau p={[4.4, 4.6, -1.5]} phase={0} />
      <Oiseau p={[6.4, 5.7, -3]} phase={2} />
    </>
  );
}
/** Poisson qui va et vient. */
function Banc({ p, phase }) {
  const g = useRef();
  useAnime((t) => {
    if (!g.current) return;
    const a = t * 0.32 + phase;
    g.current.position.set(p[0] + Math.sin(a) * 1.7, p[1] + Math.sin(a * 2.3) * 0.18, p[2]);
    g.current.rotation.y = Math.cos(a) >= 0 ? 0.15 : Math.PI - 0.15;
  });
  return (
    <group ref={g} position={p} scale={2.3}>
      <TilapiaNageur allure="lente" cadence={1.6} />
    </group>
  );
}
function Oiseau({ p, phase }) {
  const g = useRef();
  useAnime((t) => {
    if (!g.current) return;
    const a = t * 0.35 + phase;
    g.current.position.set(p[0] + Math.cos(a) * 2.4, p[1] + Math.sin(a * 1.7) * 0.3, p[2] + Math.sin(a) * 1.2);
    g.current.rotation.y = -a - Math.PI / 2;
  });
  return (
    <group ref={g} position={p} scale={2.2}>
      <Pigeon allure="battu" cadence={3} />
    </group>
  );
}

// ——— Chambre froide ———————————————————————————————————————————————————————————————————————————

const UT = 0.155; // unités par degré
const Y0 = 3.75; // hauteur du zéro
let texThermo;
function plaqueThermo() {
  if (texThermo) return texThermo;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 2304;
  const x = c.getContext('2d');
  const px = 2304 / 45;
  const Y = (v) => 1152 - v * px;
  const g = x.createLinearGradient(0, 0, 0, 2304);
  g.addColorStop(0, '#fff0dc');
  g.addColorStop(0.49, '#ffffff');
  g.addColorStop(0.51, '#ffffff');
  g.addColorStop(1, '#c4e2f8');
  x.fillStyle = g;
  x.fillRect(0, 0, 768, 2304);
  x.textBaseline = 'middle';
  for (let v = -20; v <= 20; v += 0.5) {
    const [l, e] = v % 5 === 0 ? [120, 12] : v % 1 === 0 ? [80, 7] : [44, 4];
    x.fillStyle = v === 0 ? '#c81e1e' : '#1b2a44';
    x.fillRect(454, Y(v) - e / 2, l, e);
    x.fillRect(314 - l, Y(v) - e / 2, l, e);
    if (v % 5 === 0) {
      x.font = '800 92px system-ui, sans-serif';
      x.textAlign = 'left';
      x.fillText(texteNb(v), 594, Y(v) + 4);
      x.textAlign = 'right';
      x.fillText(texteNb(v), 176, Y(v) + 4);
    }
  }
  x.fillStyle = '#1b2a44';
  x.textAlign = 'center';
  x.font = '800 80px system-ui, sans-serif';
  x.fillText('°C', 660, 60);
  texThermo = new THREE.CanvasTexture(c);
  texThermo.colorSpace = THREE.SRGBColorSpace;
  texThermo.anisotropy = 8;
  return texThermo;
}
const givre = () =>
  fabriquer(
    'givre',
    (u, v, o) => {
      const f = fbm2(u * 8, v * 8, { periode: 8, octaves: 5 });
      const a = perlin2(u * 70, v * 70, 70, 70);
      const k = 0.86 + f * 0.1 + Math.max(0, a) * 0.16;
      o.c = [k * 0.95, k * 0.98, Math.min(1, k * 1.03)];
      o.h = 0.5 + f * 0.3 + a * 0.4;
      o.r = 0.7;
    },
    { taille: 512, relief: 2.2 },
  );

/** Caisse de polystyrène : glace pilée et poissons. */
function Caisse({ graine = 1, ...props }) {
  const glace = useRef();
  useEffect(() => {
    const h = alea(graine);
    const o = new THREE.Object3D();
    for (let i = 0; i < 150; i++) {
      o.position.set((h() - 0.5) * 1.75, 0.5 + h() * 0.14, (h() - 0.5) * 1.05);
      o.rotation.set(h() * 6, h() * 6, 0);
      o.scale.setScalar(0.05 + h() * 0.06);
      o.updateMatrix();
      glace.current.setMatrixAt(i, o.matrix);
    }
    glace.current.instanceMatrix.needsUpdate = true;
  }, [graine]);
  return (
    <group {...props}>
      {[[0, 0.06, 0, 2, 0.12, 1.3], [0, 0.4, 0.6, 2, 0.7, 0.12], [0, 0.4, -0.6, 2, 0.7, 0.12], [0.95, 0.4, 0, 0.12, 0.7, 1.3], [-0.95, 0.4, 0, 0.12, 0.7, 1.3]].map(([a, b, c, l, h, p], i) => (
        <mesh key={i} position={[a, b, c]} castShadow receiveShadow>
          <boxGeometry args={[l, h, p]} />
          <meshStandardMaterial color="#f4f7f9" roughness={0.9} normalMap={sol('sable').normalMap} normalScale={[0.15, 0.15]} />
        </mesh>
      ))}
      <mesh position={[0, 0.42, 0]} receiveShadow>
        <boxGeometry args={[1.8, 0.24, 1.08]} />
        <meshStandardMaterial {...givre()} />
      </mesh>
      <instancedMesh ref={glace} args={[undefined, undefined, 150]} castShadow receiveShadow frustumCulled={false}>
        <icosahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial color="#dff1fb" roughness={0.1} clearcoat={1} transparent opacity={0.85} />
      </instancedMesh>
      {[-0.32, 0.02, 0.34].map((z, i) => (
        <group key={z} position={[-0.02 + i * 0.04, 0.68, z]} rotation={[Math.PI / 2 - 0.12, 0, i % 2 ? Math.PI : 0]} scale={4.6}>
          <TilapiaNageur ralenti={0} />
        </group>
      ))}
    </group>
  );
}

function Froid({ x, actions }) {
  const e = useParcours(x);
  const fin = S.arrivee(x);
  const colonne = useRef();
  const curseur = useRef();
  const [affiche, setAffiche] = useState(fin);
  const mats = useMemo(
    () => ({
      panneau: new THREE.MeshStandardMaterial({ color: '#f1f5f7', roughness: 0.38 }),
      sol: new THREE.MeshStandardMaterial({ color: '#aeb9c2', roughness: 0.5 }),
      givre: new THREE.MeshStandardMaterial({ ...repeter(givre(), 5, 3), normalScale: new THREE.Vector2(0.3, 0.3), transparent: true, opacity: 0, roughness: 0.8, depthWrite: false }),
      eau: new THREE.MeshPhysicalMaterial({ color: '#7cc3df', roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.75 }),
      rouge: new THREE.MeshPhysicalMaterial({ color: '#d8161b', roughness: 0.2, clearcoat: 1 }),
      noir: new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.6 }),
    }),
    [],
  );
  const gl = useRef(0);
  useAnime((t, dt) => {
    const v = e.current.v;
    if (colonne.current) colonne.current.scale.y = Math.max(0.02, Y0 + v * UT - 0.52);
    if (curseur.current) curseur.current.position.y = Y0 + v * UT;
    const r = Math.round(v * 10) / 10;
    if (r !== affiche) setAffiche(r);
    // Sous 0 °C, l'eau prend en glace et le givre gagne les parois.
    const k = v < 0 ? 1 : 0;
    gl.current += (k - gl.current) * (t ? Math.min(1, dt * 1.5) : 1);
    mats.eau.color.set('#6dbfdf').lerp(new THREE.Color('#eef7fc'), gl.current);
    mats.eau.roughness = 0.04 + 0.4 * gl.current;
    mats.eau.opacity = 0.7 + 0.26 * gl.current;
    mats.givre.opacity = Math.min(0.85, Math.max(0, -v / 20));
  });
  const ecran = useAfficheur(`${texteNb(affiche)} °C`, { couleur: affiche < 0 ? '#7fd4ff' : '#ffb35c' });
  const vapeur = {
    init: (i, p, r, debut) => {
      p.x = (r() - 0.5) * 12;
      p.y = 0.1 + r() * 0.5;
      p.z = -1.5 + r() * 4.5;
      p.age = debut ? r() * 4 : 0;
      p.vie = 3 + r() * 3;
      p.vx = (r() - 0.5) * 0.3;
    },
    maj: (p, dt) => {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += dt * 0.04;
      return p.age < p.vie;
    },
  };
  return (
    <>
      <Laboratoire table={[40, 24]} fond={false} moderne plateau="verre" etendueOmbres={8} soleil={[-0.35, 0.75, 0.6]} />
      <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.sol} receiveShadow>
        <planeGeometry args={[40, 24]} />
      </mesh>
      {/* Panneaux isolants à joints verticaux. */}
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[(i - 5) * 2.02, 4.5, -2.5]} material={mats.panneau} receiveShadow>
          <boxGeometry args={[1.98, 9, 0.3]} />
        </mesh>
      ))}
      <mesh position={[0, 4.5, -2.33]} material={mats.givre} renderOrder={2}>
        <planeGeometry args={[22.2, 9]} />
      </mesh>
      {/* Évaporateur au plafond. */}
      <group position={[4.4, 6.9, -1.6]}>
        <mesh castShadow material={mats.panneau}>
          <boxGeometry args={[3.4, 1.1, 1.2]} />
        </mesh>
        {[-0.85, 0.85].map((q) => (
          <Ventilateur key={q} position={[q, 0, 0.62]} />
        ))}
      </group>
      {/* Thermomètre. */}
      <Touche position={[0, Y0, -2.05]} onTouche={(ev) => actions.depart(Math.max(-BORNE, Math.min(BORNE, Math.round((ev.point.y - Y0) / UT))))}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[(768 / 2304) * 45 * UT + 0.16, 45 * UT + 0.16, 0.14]} />
          <meshPhysicalMaterial color="#1f5fae" roughness={0.4} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[(768 / 2304) * 45 * UT, 45 * UT]} />
          <meshStandardMaterial map={plaqueThermo()} roughness={0.5} />
        </mesh>
      </Touche>
      <group position={[0, 0, -1.8]}>
        <mesh ref={colonne} position={[0, 0.52, 0]} material={mats.rouge}>
          <primitive object={cylindreBas()} attach="geometry" />
        </mesh>
        <mesh position={[0, 0.42, 0]} material={mats.rouge} castShadow>
          <sphereGeometry args={[0.27, 32, 24]} />
        </mesh>
        <mesh position={[0, 0.4 + 23 * UT, 0]} renderOrder={4}>
          <capsuleGeometry args={[0.145, 43.5 * UT, 10, 28]} />
          <meshPhysicalMaterial color="#e6f3fa" transparent opacity={0.24} roughness={0.03} clearcoat={1} depthWrite={false} />
        </mesh>
        <group ref={curseur} position={[0, Y0 + fin * UT, 0]}>
          <mesh position={[0, 0, 0.16]}>
            <boxGeometry args={[1.0, 0.035, 0.03]} />
            <meshStandardMaterial color="#c81e1e" roughness={0.4} />
          </mesh>
          <Etiquette position={[-1.75, 0, 0.2]} variante="fg-point">{`${texteNb(fin)} °C`}</Etiquette>
        </group>
        <group position={[0, Y0, 0]}>
          <Fleches x={x} unite=" °C" echelle={UT} x0={1.55} pas={0.75} z={0.1} />
        </group>
      </group>
      {/* Tableau de commande. */}
      <group position={[-3.5, 4.6, -2.2]}>
        <mesh material={mats.noir} castShadow>
          <boxGeometry args={[1.9, 1.1, 0.24]} />
        </mesh>
        <mesh position={[0, 0.12, 0.125]}>
          <planeGeometry args={[1.6, 0.6]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
      </group>
      <Caisse graine={1} position={[-4.1, 0, 0.1]} rotation={[0, 0.25, 0]} />
      <Caisse graine={2} position={[-4.4, 0.78, -1.0]} rotation={[0, 0.05, 0]} />
      <Caisse graine={3} position={[-4.4, 0, -1.0]} rotation={[0, 0.05, 0]} />
      {/* Bac d'eau témoin. */}
      <group position={[-1.75, 0, 0.35]}>
        <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.95, 0.8, 0.7, 48, 1, true]} />
          <meshPhysicalMaterial color="#3a78b8" roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.eau} receiveShadow>
          <circleGeometry args={[0.9, 48]} />
        </mesh>
        <Etiquette position={[0, 0.75, 0.4]} variante={fin < 0 ? 'fg-mesure' : 'fg-aire'}>
          {fin < 0 ? 'eau gelée' : fin === 0 ? 'eau et glace à 0 °C' : 'eau liquide'}
        </Etiquette>
      </group>
      <Habitant qui="homme" allure={1} manches pose="montrer" taille={2.1} position={[3.95, 0, -0.9]} rotation={[0, Math.PI + 0.5, 0]} />
      {fin < 4 && <Particules nombre={60} {...vapeur} taille={0.9} couleur="#ffffff" opacite={0.13} />}
    </>
  );
}
let geoCol;
const cylindreBas = () => (geoCol ??= new THREE.CylinderGeometry(0.095, 0.095, 1, 24).translate(0, 0.5, 0));
function Ventilateur(props) {
  const g = useRef();
  useAnime(() => {
    if (g.current) g.current.rotation.z = TEMPS.value * 9;
  });
  return (
    <group {...props}>
      <mesh>
        <circleGeometry args={[0.44, 32]} />
        <meshStandardMaterial color="#39434d" roughness={0.8} />
      </mesh>
      <group ref={g} position={[0, 0, 0.02]}>
        {[0, 1, 2, 3].map((k) => (
          <mesh key={k} rotation={[0.35, 0, (k * Math.PI) / 2]}>
            <boxGeometry args={[0.78, 0.16, 0.015]} />
            <meshStandardMaterial color="#c4ced6" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>
      {[0.16, 0.3, 0.44].map((r) => (
        <mesh key={r} position={[0, 0, 0.07]}>
          <torusGeometry args={[r, 0.012, 6, 40]} />
          <meshStandardMaterial color="#8996a1" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

// ——— Cadrages —————————————————————————————————————————————————————————————————————————————————

const TAN = Math.tan((19 * Math.PI) / 180);
const vers = (cible, d, angle) => ({ position: [cible[0], cible[1] + d * Math.sin(angle), cible[2] + d * Math.cos(angle)], cible });
function cadrer(scene, a, b) {
  if (scene === 'droite') return (aspect) => vers([((a + b) / 2) * UD, 1.15, 0], Math.max(((b - a) * UD) / 2 / TAN / aspect, 5.2) * 1.03 + 0.6, 0.42);
  if (scene === 'altitude') return (aspect) => vers([1.1, ((a + b) / 2) * UM, 0], Math.max(((b - a) * UM + 0.8) / 2 / TAN, 8 / 2 / TAN / aspect) + 1.4, 0.09);
  return (aspect) => vers([0.1, 3.4, -1.4], Math.max(8.5 / 2 / TAN, 8.8 / 2 / TAN / aspect) + 1, 0.1);
}
const LABEL = { droite: 'Une grenouille saute sur une droite graduée au bord d’une mare', altitude: 'Une cabine suspendue entre une falaise et le fond de la mer', temperature: 'Le thermomètre d’une chambre froide' };

export default function Scene3D({ store, actions, api }) {
  const x = useStore(store, (s) => s.montage);
  const [a, b] = S.fenetre(x, x.scene === 'altitude' ? 18 : 12);
  const cadrage = useMemo(() => cadrer(x.scene, a, b), [x.scene, a, b]);
  return (
    <SceneSVT api={api} cadrage={cadrage} label={LABEL[x.scene]} controles={{ min: 1.4, max: 60, polaire: x.scene === 'droite' ? undefined : 1.75 }} exposition={1}>
      {x.scene === 'droite' && <Droite x={x} actions={actions} />}
      {x.scene === 'altitude' && <Altitude x={x} actions={actions} />}
      {x.scene === 'temperature' && <Froid x={x} actions={actions} />}
    </SceneSVT>
  );
}
