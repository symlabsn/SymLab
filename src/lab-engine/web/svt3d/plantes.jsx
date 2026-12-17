'use client';
// Plantes en pot réalistes (bibliothèque SVT) : géranium à feuilles panachées (centre vert,
// bordure crème sans chlorophylle) avec ses ombelles de fleurs, pot en terre cuite, terre humide
// ou sèche, et système racinaire avec ses poils absorbants (visible quand le pot est « coupé »).
// La plante flétrit selon sa turgescence (0,3 flétrie, 1 bien hydratée) : pétioles et limbes
// s'affaissent en douceur. Échelle : 1 unité = 1 m.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Interactif, useAmbiance, TEMPS } from './Ambiance';
import { alea } from './bruit';
import { tube } from './faune';
import { bosseler, feuilleRonde, revolution } from './geometrie';
import { repeter, sol } from './textures';

// ——— Texture d'une feuille panachée ——————————————————————————————————————————————————————

const cacheTex = new Map();

/**
 * Feuille ronde panachée vue de dessus (toile carrée : la feuille occupe le disque). `centre` :
 * couleur de la partie verte, `marge` : couleur de la bordure, `bande` : couleur de la bande sous
 * le cache (null = pas de cache), `nervures` : opacité des nervures, `zone` : anneau plus sombre.
 */
export function textureFeuillePanachee({ centre = '#3f7a2c', marge = '#e2d9b0', bande = null, nervures = 0.35, zone = true, taille = 256 } = {}) {
  const cle = `${centre}|${marge}|${bande}|${nervures}|${zone}|${taille}`;
  if (cacheTex.has(cle)) return cacheTex.get(cle);
  const c = document.createElement('canvas');
  c.width = c.height = taille;
  const g = c.getContext('2d');
  const R = taille / 2;
  const r = alea(5);
  g.translate(R, R);
  g.fillStyle = marge;
  g.beginPath();
  g.arc(0, 0, R, 0, Math.PI * 2);
  g.fill();
  // Partie verte : contour irrégulier qui suit les festons.
  const contour = () => {
    g.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const rr = R * (0.8 + 0.045 * Math.sin(a * 11) + 0.018 * Math.sin(a * 23 + 1.3) + 0.008 * Math.sin(a * 41));
      const x = Math.cos(a) * rr;
      const y = Math.sin(a) * rr;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
  };
  g.save();
  contour();
  g.fillStyle = centre;
  g.fill();
  g.clip();
  if (zone && centre === '#3f7a2c') {
    // Anneau plus sombre des géraniums zonés.
    g.strokeStyle = 'rgba(40, 60, 25, 0.35)';
    g.lineWidth = R * 0.12;
    g.beginPath();
    g.arc(0, 0, R * 0.5, 0.5, Math.PI * 2 - 0.5);
    g.stroke();
  }
  if (bande) {
    g.fillStyle = bande;
    g.fillRect(-R * 0.17, -R, R * 0.34, R * 2);
  }
  g.restore();
  // Transition douce entre vert et crème.
  g.save();
  contour();
  g.strokeStyle = 'rgba(255,255,255,0.08)';
  g.lineWidth = R * 0.05;
  g.stroke();
  g.restore();
  // Nervures palmées, depuis le point d'attache du pétiole.
  g.strokeStyle = `rgba(30, 45, 20, ${nervures})`;
  for (let k = 0; k < 9; k++) {
    const a = 0.45 + (k / 8) * (Math.PI * 2 - 0.9);
    g.lineWidth = k === 4 ? R * 0.028 : R * 0.018;
    g.beginPath();
    g.moveTo(0, 0);
    const cx = Math.cos(a) * R * 0.5 + (r() - 0.5) * R * 0.08;
    const cy = Math.sin(a) * R * 0.5 + (r() - 0.5) * R * 0.08;
    g.quadraticCurveTo(cx, cy, Math.cos(a) * R * 0.94, Math.sin(a) * R * 0.94);
    g.stroke();
    g.lineWidth = R * 0.008;
    for (let j = 1; j <= 3; j++) {
      const t = j / 4;
      const px = Math.cos(a) * R * 0.94 * t;
      const py = Math.sin(a) * R * 0.94 * t;
      for (const s of [-1, 1]) {
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(px + Math.cos(a + s * 0.7) * R * 0.18, py + Math.sin(a + s * 0.7) * R * 0.18);
        g.stroke();
      }
    }
  }
  // Grain du limbe.
  const im = g.getImageData(0, 0, taille, taille);
  for (let i = 0; i < im.data.length; i += 4) {
    const n = (r() - 0.5) * 14;
    im.data[i] = Math.max(0, Math.min(255, im.data[i] + n));
    im.data[i + 1] = Math.max(0, Math.min(255, im.data[i + 1] + n));
    im.data[i + 2] = Math.max(0, Math.min(255, im.data[i + 2] + n));
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cacheTex.set(cle, t);
  return t;
}

/** Géométrie du limbe d'une feuille de géranium (rayon 1 : on l'agrandit à la taille voulue). */
let geoLimbe = null;
export function limbeGeranium() {
  if (!geoLimbe) geoLimbe = feuilleRonde({ rayon: 1, festons: 11, profondeur: 0.08, echancrure: 0.5, bombe: -0.08, ondulation: 0.022, segR: 10, segA: 66 });
  return geoLimbe;
}

/** Cache en papier aluminium froissé, posé en travers du limbe (deux faces). */
export function CacheAluminium({ taille = 0.05 }) {
  const geo = useMemo(() => bosseler(new THREE.BoxGeometry(taille * 0.36, taille * 0.09, taille * 2.15, 6, 2, 18), 0.0025, 60, 3), [taille]);
  return (
    <mesh geometry={geo} position={[0, taille * 0.1, 0]} castShadow>
      <meshStandardMaterial color="#dfe3e8" metalness={0.9} roughness={0.32} />
    </mesh>
  );
}

// ——— Disposition des feuilles d'un géranium ————————————————————————————————————————————————

/**
 * Feuilles d'un géranium : nœud sur la tige (hauteur), azimut (0 = vers l'avant, +z), pétiole
 * (longueur, montée), taille du limbe, inclinaison du limbe. Les trois premières se touchent.
 */
export const FEUILLES_GERANIUM = [
  { az: -0.75, h: 0.075, L: 0.07, montee: 0.03, taille: 0.052, incl: 0.3 },
  { az: 0.8, h: 0.09, L: 0.07, montee: 0.035, taille: 0.054, incl: 0.28 },
  { az: 0.05, h: 0.13, L: 0.055, montee: 0.03, taille: 0.048, incl: 0.4 },
  { az: 2.3, h: 0.08, L: 0.072, montee: 0.03, taille: 0.054, incl: 0.26 },
  { az: 3.3, h: 0.1, L: 0.07, montee: 0.035, taille: 0.052, incl: 0.3 },
  { az: -2.2, h: 0.065, L: 0.068, montee: 0.025, taille: 0.05, incl: 0.22 },
  { az: 1.6, h: 0.115, L: 0.062, montee: 0.03, taille: 0.05, incl: 0.34 },
  { az: -1.55, h: 0.12, L: 0.06, montee: 0.035, taille: 0.048, incl: 0.36 },
  { az: 2.75, h: 0.14, L: 0.05, montee: 0.035, taille: 0.044, incl: 0.42 },
  { az: -2.9, h: 0.135, L: 0.05, montee: 0.03, taille: 0.044, incl: 0.4 },
  { az: 1.1, h: 0.155, L: 0.042, montee: 0.03, taille: 0.04, incl: 0.46 },
  { az: -1.0, h: 0.16, L: 0.04, montee: 0.03, taille: 0.038, incl: 0.48 },
];

/** Position (dans le repère du pot) du centre du limbe de la feuille k, plante bien hydratée. */
export function centreFeuille(k, sol = 0.095) {
  const f = FEUILLES_GERANIUM[k];
  const d = 0.008 + f.L;
  return [Math.sin(f.az) * d, sol + f.h + f.montee, Math.cos(f.az) * d];
}

function Petiole({ L, montee, rayon = 0.0016 }) {
  const geo = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      pts.push([-L * t, montee * Math.sin((t * Math.PI) / 2) * 1.05, 0]);
    }
    return tube(pts, rayon, rayon * 0.75, 6, 8);
  }, [L, montee, rayon]);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color="#5f8a3a" roughness={0.6} />
    </mesh>
  );
}

/** Ombelle de fleurs rouges sur un long pédoncule. */
function Ombelle({ position, hauteur = 0.09, graine = 3 }) {
  const { tige, fleurs } = useMemo(() => {
    const r = alea(graine);
    const pts = [[0, 0, 0], [0.004, hauteur * 0.5, 0.002], [0.002, hauteur, 0]];
    const petale = new THREE.CircleGeometry(0.0062, 10);
    const pos = [];
    for (let i = 0; i < 14; i++) {
      const a = r() * Math.PI * 2;
      const e = Math.sqrt(r()) * 0.016;
      pos.push({ p: [Math.cos(a) * e, hauteur + 0.006 + r() * 0.01 - e * 0.2, Math.sin(a) * e], rot: [-Math.PI / 2 + (r() - 0.5) * 1.2, r() * 6, (r() - 0.5) * 1.2] });
    }
    return { tige: tube(pts, 0.0018, 0.0014, 6, 8), fleurs: { petale, pos } };
  }, [hauteur, graine]);
  return (
    <group position={position}>
      <mesh geometry={tige}>
        <meshStandardMaterial color="#6f9a43" roughness={0.6} />
      </mesh>
      {fleurs.pos.map((f, i) => (
        <group key={i} position={f.p} rotation={f.rot}>
          {[0, 1, 2, 3, 4].map((k) => (
            <mesh key={k} geometry={fleurs.petale} position={[Math.cos((k / 5) * Math.PI * 2) * 0.004, Math.sin((k / 5) * Math.PI * 2) * 0.004, 0]}>
              <meshStandardMaterial color={k % 2 ? '#d8263a' : '#e83346'} roughness={0.55} side={THREE.DoubleSide} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.001]}>
            <circleGeometry args={[0.0016, 8]} />
            <meshStandardMaterial color="#f6d65a" side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Feuille de géranium : nœud, pétiole et limbe. Affaissement selon la turgescence (lissé dans le
 * temps), surlignage quand elle est choisie.
 */
function FeuilleGeranium({ k, turgescence, cache = false, choisie = false, coupee = false, tex }) {
  const f = FEUILLES_GERANIUM[k];
  const pivot = useRef();
  const limbe = useRef();
  const etat = useRef(turgescence);
  const { anime } = useAmbiance();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.25, roughness: 0.7, side: THREE.DoubleSide }), [tex]);
  useEffect(() => {
    mat.emissive.set(choisie ? '#2a6cff' : '#000000');
    mat.emissiveIntensity = choisie ? 0.45 : 0;
  }, [choisie, mat]);
  useFrame((_, dt) => {
    const cible = turgescence;
    etat.current += (cible - etat.current) * (anime ? Math.min(1, dt * 1.6) : 1);
    const mou = Math.max(0, Math.min(1, (1 - etat.current) / 0.7));
    const vent = anime ? Math.sin(TEMPS.value * 0.9 + k * 1.7) * 0.015 : 0;
    if (pivot.current) pivot.current.rotation.z = mou * 0.95 + vent;
    if (limbe.current) limbe.current.rotation.z = -f.incl + mou * 0.85;
    mat.color.setRGB(1 - mou * 0.12, 1 - mou * 0.1, 1 - mou * 0.35);
  });
  return (
    <group position={[Math.sin(f.az) * 0.008, f.h, Math.cos(f.az) * 0.008]} rotation={[0, f.az + Math.PI / 2, 0]}>
      <group ref={pivot}>
        <Petiole L={coupee ? f.L * 0.35 : f.L} montee={coupee ? f.montee * 0.4 : f.montee} />
        {!coupee && (
          <group ref={limbe} position={[-f.L, f.montee, 0]}>
            <mesh geometry={limbeGeranium()} material={mat} scale={f.taille} castShadow receiveShadow />
            {cache && <CacheAluminium taille={f.taille} />}
          </group>
        )}
      </group>
    </group>
  );
}

/**
 * Géranium panaché en place sur le sol du pot (y = 0 au niveau de la terre). `feuilles` : état des
 * trois feuilles que l'on touche ({ id, cache, prelevee }) ; `onFeuille(id)` au toucher.
 */
export function Geranium({ feuilles = [], turgescence = 1, selection = null, onFeuille, fleurs = true }) {
  const tex = useMemo(() => textureFeuillePanachee(), []);
  const tige = useMemo(() => tube([[0, -0.005, 0], [0.004, 0.05, 0.002], [-0.002, 0.11, 0.004], [0.002, 0.165, 0]], 0.0065, 0.004, 10, 12), []);
  const tige2 = useMemo(() => tube([[0.002, 0.02, 0], [0.012, 0.07, -0.01], [0.006, 0.13, -0.016]], 0.004, 0.003, 8, 10), []);
  return (
    <group>
      <mesh geometry={tige} castShadow>
        <meshStandardMaterial color="#5b7f33" roughness={0.65} />
      </mesh>
      <mesh geometry={tige2} castShadow>
        <meshStandardMaterial color="#5b7f33" roughness={0.65} />
      </mesh>
      {FEUILLES_GERANIUM.map((_, k) => {
        const e = feuilles[k];
        const feuille = <FeuilleGeranium key={k} k={k} turgescence={turgescence} cache={e?.cache} choisie={e && selection === e.id} coupee={e?.prelevee} tex={tex} />;
        if (!e || e.prelevee || !onFeuille) return feuille;
        return (
          <Interactif key={k} onSelect={() => onFeuille(e.id)} nom={`Feuille ${e.id}`} halo={false} hauteurNom={FEUILLES_GERANIUM[k].h + 0.07}>
            {feuille}
          </Interactif>
        );
      })}
      {fleurs && <Ombelle position={[0.002, 0.16, 0]} hauteur={turgescence < 0.6 ? 0.035 : 0.06} />}
    </group>
  );
}

// ——— Pot, terre, racines ————————————————————————————————————————————————————————————————

/** Racines ramifiées et poils absorbants près des extrémités, dans un pot (repère du pot). */
export function Racines({ profondeur = 0.08, rayon = 0.05, sol = 0.095, graine = 8 }) {
  const { geo, poils } = useMemo(() => {
    const r = alea(graine);
    const geos = [];
    const segs = [];
    const pousser = (depart, dir, longueur, r0, niveau) => {
      const pts = [depart];
      let p = new THREE.Vector3(...depart);
      const d = new THREE.Vector3(...dir).normalize();
      const n = 7;
      for (let i = 1; i <= n; i++) {
        d.x += (r() - 0.5) * 0.5;
        d.z += (r() - 0.5) * 0.5;
        d.y -= 0.12;
        d.normalize();
        p = p.clone().addScaledVector(d, longueur / n);
        const rr = Math.hypot(p.x, p.z);
        if (rr > rayon) {
          p.x *= rayon / rr;
          p.z *= rayon / rr;
        }
        p.y = Math.max(sol - profondeur, p.y);
        pts.push([p.x, p.y, p.z]);
      }
      geos.push(tube(pts, r0, r0 * 0.35, 6, 14));
      // Poils absorbants sur le dernier tiers.
      for (let i = Math.floor(n * 0.55); i < n; i++) {
        const a = new THREE.Vector3(...pts[i]);
        const b = new THREE.Vector3(...pts[i + 1]);
        for (let j = 0; j < 9; j++) {
          const q = a.clone().lerp(b, r());
          const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.003 + r() * 0.004);
          segs.push(q.x, q.y, q.z, q.x + v.x, q.y + v.y, q.z + v.z);
        }
      }
      if (niveau < 1) {
        for (let k = 0; k < 3; k++) {
          const i = 2 + Math.floor(r() * (n - 3));
          const lat = [(r() - 0.5) * 2, -0.3, (r() - 0.5) * 2];
          pousser(pts[i], lat, longueur * 0.5, r0 * 0.55, niveau + 1);
        }
      }
    };
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + r() * 0.4;
      pousser([0, sol - 0.004, 0], [Math.cos(a) * 0.8, -1, Math.sin(a) * 0.8], profondeur * (0.9 + r() * 0.5), 0.0028, 0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
    return { geo: geos, poils: g };
  }, [profondeur, rayon, sol, graine]);
  return (
    <group>
      {geo.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#e3d2b0" roughness={0.7} />
        </mesh>
      ))}
      <lineSegments geometry={poils}>
        <lineBasicMaterial color="#fbf6ea" transparent opacity={0.9} />
      </lineSegments>
    </group>
  );
}

/**
 * Pot en terre cuite rempli de terre (humide ou sèche). `coupe` : pot et terre deviennent
 * transparents et laissent voir les racines.
 */
export function PotTerre({ rayon = 0.062, hauteur = 0.1, sec = false, coupe = false, children, ...props }) {
  const argile = useMemo(() => repeter(sol('argile'), 2, 1), []);
  const terre = useMemo(() => repeter(sol('terreau'), 0.4, 0.4), []);
  const geo = useMemo(() => revolution([[0, 0.002], [rayon * 0.7, 0], [rayon * 0.72, 0.004], [rayon * 0.92, hauteur * 0.82], [rayon * 1.02, hauteur * 0.84], [rayon * 1.04, hauteur], [rayon * 0.95, hauteur], [rayon * 0.93, hauteur * 0.86]], 48), [rayon, hauteur]);
  const solY = hauteur * 0.95;
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow renderOrder={coupe ? 6 : 0}>
        <meshStandardMaterial {...argile} color="#e7a07a" roughness={0.9} side={THREE.DoubleSide} transparent={coupe} opacity={coupe ? 0.22 : 1} depthWrite={!coupe} />
      </mesh>
      <mesh position={[0, solY, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow renderOrder={coupe ? 6 : 0}>
        <circleGeometry args={[rayon * 0.93, 40]} />
        <meshStandardMaterial {...terre} color={sec ? '#d8b48a' : '#7a6656'} roughness={sec ? 1 : 0.55} transparent={coupe} opacity={coupe ? 0.4 : 1} depthWrite={!coupe} />
      </mesh>
      {coupe && (
        <>
          <mesh position={[0, solY / 2 + 0.002, 0]} renderOrder={5}>
            <cylinderGeometry args={[rayon * 0.92, rayon * 0.7, solY - 0.004, 40, 1, false]} />
            <meshStandardMaterial color={sec ? '#a88a66' : '#4a3828'} roughness={1} transparent opacity={0.3} depthWrite={false} />
          </mesh>
          <Racines sol={solY} profondeur={solY - 0.01} rayon={rayon * 0.82} />
        </>
      )}
      <group position={[0, solY, 0]}>{children}</group>
    </group>
  );
}
