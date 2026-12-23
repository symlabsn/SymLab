'use client';
// Matériel de géométrie posé sur la table : planche aimantée quadrillée, aimants à lettre,
// élastiques, fils de laine, règle et rapporteur gradués, crayon, équerre, pelote.
// Longueurs en centimètres multipliées par K ; le plan de la planche est le plan (x, −z).
import { useThree } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { bois, metalBrosse, repeter } from '../svt3d/textures';

/** Taille d'un centimètre dans la scène, et hauteur du dessus de la planche. */
export const K = 0.2;
export const Y = 0.07;
export const v3 = (p, y = Y) => new THREE.Vector3(p.x * K, y, -p.y * K);

const cache = new Map();
const unique = (cle, faire) => {
  if (!cache.has(cle)) cache.set(cle, faire());
  return cache.get(cle);
};
function dessiner(cle, l, h, peindre) {
  return unique(cle, () => {
    const c = document.createElement('canvas');
    c.width = l;
    c.height = h;
    peindre(c.getContext('2d'), l, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
}

// ——— Planche ————————————————————————————————————————————————————————————————————————————————

const LARGE = 24;
const HAUT = 16;
/** Tableau blanc émaillé : un trait par centimètre, plus fort tous les cinq. */
const quadrillage = () =>
  dessiner('quadrillage', 2048, Math.round((2048 * HAUT) / LARGE), (x, l, h) => {
    const u = l / LARGE;
    x.fillStyle = '#fbfcfa';
    x.fillRect(0, 0, l, h);
    for (let i = 0; i <= 44; i++) {
      x.strokeStyle = i % 2 ? 'rgba(95,140,190,0.3)' : (i / 2 - 11) % 5 === 0 ? 'rgba(36,84,150,0.95)' : 'rgba(62,116,184,0.7)';
      x.lineWidth = i % 2 ? 2 : (i / 2 - 11) % 5 === 0 ? 5 : 3.4;
      const a = (1 + i / 2) * u;
      x.beginPath();
      x.moveTo(a, u);
      x.lineTo(a, h - u);
      if (i <= 28) {
        x.moveTo(u, a);
        x.lineTo(l - u, a);
      }
      x.stroke();
    }
    x.fillStyle = '#26415f';
    x.font = `700 ${u * 0.5}px system-ui, sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    for (let i = 0; i <= 22; i++) x.fillText(String(i), (1 + i) * u, h - u * 0.55);
    for (let i = 1; i <= 14; i++) x.fillText(String(i), u * 0.55, h - (1 + i) * u);
    x.textAlign = 'right';
    x.fillText('cm', l - u * 0.12, h - u * 0.2);
  });

export function PlancheQuadrillee(props) {
  const cadre = useMemo(() => repeter(bois('fonce'), 1, 6), []);
  const [l, h] = [LARGE * K, HAUT * K];
  const barre = (cle, p, t) => (
    <mesh key={cle} position={p} castShadow receiveShadow>
      <boxGeometry args={t} />
      <meshStandardMaterial {...cadre} />
    </mesh>
  );
  return (
    <group {...props}>
      <mesh position={[0, Y / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[l, Y - 0.002, h]} />
        <meshStandardMaterial color="#dfe3e4" roughness={0.6} />
      </mesh>
      <mesh position={[0, Y, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[l, h]} />
        <meshPhysicalMaterial map={quadrillage()} roughness={0.42} clearcoat={0.25} clearcoatRoughness={0.35} envMapIntensity={0.5} />
      </mesh>
      {barre('h', [0, 0.06, -h / 2 - 0.05], [l + 0.2, 0.13, 0.1])}
      {barre('b', [0, 0.06, h / 2 + 0.05], [l + 0.2, 0.13, 0.1])}
      {barre('g', [-l / 2 - 0.05, 0.06, 0], [0.1, 0.13, h])}
      {barre('d', [l / 2 + 0.05, 0.06, 0], [0.1, 0.13, h])}
    </group>
  );
}

// ——— Traits : élastiques, laine, crayon ——————————————————————————————————————————————————————

const CYL = () => unique('cyl', () => new THREE.CylinderGeometry(1, 1, 1, 12, 1).rotateX(Math.PI / 2));
/** Laine torsadée (u autour, v le long du fil). */
const laine = () => {
  const t = dessiner('laine', 64, 64, (x) => {
    x.fillStyle = '#ffffff';
    x.fillRect(0, 0, 64, 64);
    for (let i = -64; i < 128; i += 16) {
      x.strokeStyle = 'rgba(0,0,0,0.42)';
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(i, 0);
      x.lineTo(i + 32, 64);
      x.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

/** Trait tendu entre deux points de la planche. `genre` : 'elastique', 'laine' ou 'crayon'. */
export function Trait({ a, b, r = 0.02, couleur = '#1553c1', genre = 'elastique', y = Y + 0.03, onClick, nom, ombre = true, opacite = 1 }) {
  const [survol, setSurvol] = useState(false);
  useCursor(survol && !!onClick);
  const A = v3(a, y);
  const B = v3(b, y);
  const l = Math.max(0.0001, A.distanceTo(B));
  const tex = useMemo(() => {
    if (genre !== 'laine') return null;
    const t = laine().clone();
    t.needsUpdate = true;
    return t;
  }, [genre]);
  if (tex) tex.repeat.set(1, Math.max(1, Math.round(l * 9)));
  return (
    <group position={A.clone().add(B).multiplyScalar(0.5)} rotation={[0, Math.atan2(B.x - A.x, B.z - A.z), 0]}>
      <mesh geometry={CYL()} scale={[genre === 'crayon' ? r : r, genre === 'crayon' ? 0.0015 : r, l]} castShadow={ombre && genre !== 'crayon'}>
        <meshStandardMaterial map={tex} color={survol && onClick ? '#f5b000' : couleur} roughness={genre === 'laine' ? 0.95 : 0.45} transparent={opacite < 1} opacity={opacite} />
      </mesh>
      {onClick && (
        <mesh
          visible
          scale={[0.09, 0.05, Math.max(0.05, l - 0.4)]}
          geometry={CYL()}
          name={nom}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setSurvol(true);
          }}
          onPointerOut={() => setSurvol(false)}
        >
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

/** Film de plastique coloré posé dans la figure. */
export function Film({ points, couleur = '#3b82f6', opacite = 0.28, y = Y + 0.006 }) {
  const cle = points.map((p) => `${p.x},${p.y}`).join(';');
  const geo = useMemo(() => {
    const g = new THREE.ShapeGeometry(new THREE.Shape(points.map((p) => new THREE.Vector2(p.x * K, p.y * K))));
    g.rotateX(-Math.PI / 2);
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} position={[0, y, 0]} renderOrder={1}>
      <meshPhysicalMaterial color={couleur} transparent opacity={opacite} roughness={0.25} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

/** Secteur coloré d'un angle, ou carré de codage quand il est droit. */
export function Secteur({ o, a, b, rayon = 1.1, couleur = '#f5b000', droit = false }) {
  const t0 = Math.atan2(a.y - o.y, a.x - o.x);
  let d = Math.atan2(b.y - o.y, b.x - o.x) - t0;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  const debut = d < 0 ? t0 + d : t0;
  const ouverture = Math.abs(d);
  if (droit) {
    const c = 0.75;
    const p = (t, q) => ({ x: o.x + c * (t * Math.cos(debut) - q * Math.sin(debut)), y: o.y + c * (t * Math.sin(debut) + q * Math.cos(debut)) });
    return (
      <>
        <Trait a={p(1, 0)} b={p(1, 1)} r={0.01} couleur={couleur} genre="crayon" y={Y + 0.012} />
        <Trait a={p(1, 1)} b={p(0, 1)} r={0.01} couleur={couleur} genre="crayon" y={Y + 0.012} />
      </>
    );
  }
  return (
    <mesh position={v3(o, Y + 0.009)} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
      <circleGeometry args={[rayon * K, 40, debut, Math.max(0.001, ouverture)]} />
      <meshBasicMaterial color={couleur} transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export function Cercle({ o, r, couleur = '#c0392b', debut = 0, ouverture = Math.PI * 2, y = Y + 0.011 }) {
  return (
    <mesh position={v3(o, y)} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[r * K - 0.009, r * K + 0.009, 128, 1, debut, ouverture]} />
      <meshBasicMaterial color={couleur} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

// ——— Aimants à lettre —————————————————————————————————————————————————————————————————————————

const PROFIL_AIMANT = () =>
  unique('aimant', () => {
    const p = [[0, 0], [0.135, 0], [0.142, 0.01], [0.142, 0.05], [0.13, 0.068], [0.105, 0.076], [0, 0.078]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(p, 40);
  });
const lettre = (s, fond) =>
  dessiner(`lettre-${s}-${fond}`, 128, 128, (x) => {
    x.fillStyle = fond;
    x.fillRect(0, 0, 128, 128);
    x.fillStyle = '#ffffff';
    x.font = '800 86px system-ui, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(s, 64, 70);
  });

/**
 * Aimant que l'on fait glisser sur la planche. `onGlisse(point)` reçoit la position du doigt en
 * centimètres ; un appui sans mouvement appelle `onTouche`.
 */
export function Aimant({ p, nom, couleur = '#1553c1', onGlisse, onTouche, actif = false, taille = 1 }) {
  const { camera, gl, controls, invalidate } = useThree();
  const [survol, setSurvol] = useState(false);
  const geste = useRef(null);
  useCursor(survol, onGlisse ? 'grab' : 'pointer');
  const point = (e) => {
    const r = gl.domElement.getBoundingClientRect();
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const c = rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -Y), new THREE.Vector3());
    return c && { x: c.x / K, y: -c.z / K };
  };
  const debut = (e) => {
    e.stopPropagation();
    if (!onGlisse) return;
    // L'écart entre le doigt et le centre de l'aimant est gardé : il ne saute pas sous le doigt.
    const q = point(e.nativeEvent);
    geste.current = { dx: q ? p.x - q.x : 0, dy: q ? p.y - q.y : 0, bouge: false };
    if (controls) controls.enabled = false;
    const suivre = (ev) => {
      const c = point(ev);
      if (!c || !geste.current) return;
      const vers = { x: c.x + geste.current.dx, y: c.y + geste.current.dy };
      if (!geste.current.bouge && Math.hypot(vers.x - p.x, vers.y - p.y) < 0.12) return;
      geste.current.bouge = true;
      onGlisse(vers);
      invalidate();
    };
    const fin = () => {
      window.removeEventListener('pointermove', suivre);
      window.removeEventListener('pointerup', fin);
      window.removeEventListener('pointercancel', fin);
      if (controls) controls.enabled = true;
      if (geste.current && !geste.current.bouge) onTouche?.();
      geste.current = null;
    };
    window.addEventListener('pointermove', suivre);
    window.addEventListener('pointerup', fin);
    window.addEventListener('pointercancel', fin);
  };
  return (
    <group
      position={v3(p, Y)}
      scale={taille * (survol || actif ? 1.12 : 1)}
      onPointerDown={debut}
      onPointerOver={(e) => {
        e.stopPropagation();
        setSurvol(true);
      }}
      onPointerOut={() => setSurvol(false)}
      onClick={(e) => e.stopPropagation()}
    >
      <mesh geometry={PROFIL_AIMANT()} castShadow>
        <meshPhysicalMaterial color={couleur} roughness={0.32} clearcoat={0.7} clearcoatRoughness={0.2} />
      </mesh>
      <mesh position={[0, 0.0795, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 32]} />
        <meshStandardMaterial map={lettre(nom, couleur)} roughness={0.4} />
      </mesh>
      {actif && (
        <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.16, 0.185, 40]} />
          <meshBasicMaterial color="#f5b000" toneMapped={false} />
        </mesh>
      )}
      {/* Zone de prise plus large que l'aimant, pour les doigts. */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.1, 20]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Petite punaise de laiton : point construit (milieu, centre), que l'on ne déplace pas. */
export function Punaise({ p, couleur = '#d8a63a', r = 0.045 }) {
  return (
    <mesh position={v3(p, Y + 0.02)} scale={[1, 0.6, 1]} castShadow>
      <sphereGeometry args={[r, 20, 12]} />
      <meshStandardMaterial color={couleur} metalness={0.75} roughness={0.3} />
    </mesh>
  );
}

// ——— Instruments de mesure ————————————————————————————————————————————————————————————————————

const LONGUEUR_REGLE = 20;
const regleTex = () =>
  dessiner('regle20', 2048, 256, (x, l, h) => {
    x.fillStyle = '#f3d27a';
    x.fillRect(0, 0, l, h);
    const u = l / (LONGUEUR_REGLE + 1);
    x.strokeStyle = '#3a2a10';
    x.fillStyle = '#3a2a10';
    x.font = `700 ${h * 0.24}px system-ui, sans-serif`;
    x.textAlign = 'center';
    for (let i = 0; i <= LONGUEUR_REGLE * 10; i++) {
      const X = (0.5 + i / 10) * u;
      const L = i % 10 === 0 ? 0.42 : i % 5 === 0 ? 0.32 : 0.2;
      x.lineWidth = i % 10 === 0 ? 4 : 2;
      x.beginPath();
      x.moveTo(X, 0);
      x.lineTo(X, h * L);
      x.stroke();
      if (i % 10 === 0) x.fillText(String(i / 10), X, h * 0.7);
    }
    x.font = `600 ${h * 0.15}px system-ui, sans-serif`;
    x.fillText('cm', u * 1.1, h * 0.92);
  });
/** Règle plate de 20 cm : le zéro est sur `a`, le bord gradué le long de [ab]. `cote` : de quel côté la poser. */
export function Regle({ a, b, cote = 1 }) {
  const t = Math.atan2(b.y - a.y, b.x - a.x);
  const L = (LONGUEUR_REGLE + 1) * K;
  const H = 2.6 * K;
  // La règle se lit à l'endroit : si elle doit être posée au-dessus, son zéro part de b.
  const inverse = cote > 0;
  const o = inverse ? b : a;
  const ang = inverse ? t + Math.PI : t;
  return (
    <group position={v3(o, Y + 0.036)} rotation={[0, ang, 0]}>
      <mesh position={[(LONGUEUR_REGLE / 2) * K, 0, H / 2 + 0.045]} castShadow>
        <boxGeometry args={[L, 0.022, H]} />
        <meshPhysicalMaterial color="#e9c766" roughness={0.35} clearcoat={0.4} />
      </mesh>
      <mesh position={[(LONGUEUR_REGLE / 2) * K, 0.0115, H / 2 + 0.045]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[L, H]} />
        <meshPhysicalMaterial map={regleTex()} roughness={0.35} clearcoat={0.4} />
      </mesh>
    </group>
  );
}

const RAYON_RAPPORTEUR = 4.6;
const rapTex = () =>
  dessiner('rapporteur', 1536, 768 + 64, (x, l) => {
    const R = l / 2;
    const cy = R;
    x.clearRect(0, 0, l, l);
    x.beginPath();
    x.arc(R, cy, R - 2, Math.PI, 0);
    x.lineTo(l - 2, cy + 60);
    x.lineTo(2, cy + 60);
    x.closePath();
    x.fillStyle = 'rgba(196,224,247,0.42)';
    x.fill();
    x.strokeStyle = 'rgba(20,60,120,0.9)';
    x.lineWidth = 3;
    x.stroke();
    x.fillStyle = '#0a2257';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    for (let d = 0; d <= 180; d++) {
      const a = Math.PI - (d * Math.PI) / 180;
      const [c, s] = [Math.cos(a), -Math.sin(a)];
      const L = d % 10 === 0 ? 0.09 : d % 5 === 0 ? 0.07 : 0.045;
      x.lineWidth = d % 10 === 0 ? 3.4 : 1.7;
      x.beginPath();
      x.moveTo(R + c * (R - 6), cy + s * (R - 6));
      x.lineTo(R + c * R * (1 - L), cy + s * R * (1 - L));
      x.stroke();
      if (d % 10 === 0) {
        for (const [v, k, f, col] of [[180 - d, 0.845, 34, '#0a2257'], [d, 0.755, 28, '#b3261e']]) {
          x.save();
          x.translate(R + c * R * k, cy + s * R * k);
          x.rotate(Math.PI / 2 - a);
          x.fillStyle = col;
          x.font = `700 ${f}px system-ui, sans-serif`;
          x.fillText(String(v), 0, 0);
          x.restore();
        }
      }
    }
    x.beginPath();
    x.moveTo(8, cy);
    x.lineTo(l - 8, cy);
    x.moveTo(R, cy);
    x.lineTo(R, cy - R * 0.62);
    x.lineWidth = 2.5;
    x.stroke();
  });
/** Rapporteur transparent : centre sur `o`, zéro sur la demi-droite [oa), ouvert du côté de b. */
export function Rapporteur({ o, a, b }) {
  const t0 = Math.atan2(a.y - o.y, a.x - o.x);
  const t1 = Math.atan2(b.y - o.y, b.x - o.x);
  let d = t1 - t0;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  // Le demi-disque s'ouvre dans le sens direct à partir de sa base.
  const base = d >= 0 ? t0 : t0 + Math.PI;
  const R = RAYON_RAPPORTEUR * K;
  const h = (R * (768 + 64)) / 768;
  return (
    <group position={v3(o, Y + 0.034)} rotation={[0, base, 0]}>
      <mesh position={[0, 0, -h / 2 + (R * 64) / 768]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}>
        <planeGeometry args={[2 * R, h]} />
        <meshPhysicalMaterial map={rapTex()} transparent roughness={0.18} clearcoat={0.6} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// ——— Décor de table ———————————————————————————————————————————————————————————————————————————

export function Crayon({ couleur = '#d23b2e', ...props }) {
  const b = useMemo(() => repeter(bois('clair'), 0.3, 0.3), []);
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1.5, 6]} />
        <meshPhysicalMaterial color={couleur} roughness={0.35} clearcoat={0.6} flatShading />
      </mesh>
      <mesh position={[0.84, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.04, 0.18, 12]} />
        <meshStandardMaterial {...b} />
      </mesh>
      <mesh position={[0.915, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.012, 0.05, 10]} />
        <meshStandardMaterial color="#2b2b2e" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[-0.79, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.041, 0.041, 0.09, 16]} />
        <meshStandardMaterial {...metalBrosse()} color="#d9c27a" metalness={0.85} />
      </mesh>
      <mesh position={[-0.86, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.038, 0.038, 0.07, 16]} />
        <meshStandardMaterial color="#e58f8a" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function Pelote({ couleur = '#c2255c', rayon = 0.24, ...props }) {
  const geos = useMemo(
    () =>
      unique('pelote', () => {
        // Un seul fil enroulé dans tous les sens autour d'une boule.
        const pts = [];
        const ax = new THREE.Vector3(1, 0, 0);
        const q = new THREE.Quaternion();
        for (let k = 0; k < 1500; k++) {
          const t = (k / 60) * Math.PI * 2;
          q.setFromAxisAngle(ax.set(Math.sin(k * 0.011), Math.cos(k * 0.017), Math.sin(k * 0.023 + 1)).normalize(), k * 0.013);
          pts.push(new THREE.Vector3(Math.cos(t), Math.sin(t), 0).applyQuaternion(q).multiplyScalar(0.94 + 0.05 * Math.sin(k * 0.21)));
        }
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 3000, 0.05, 5);
      }),
    [],
  );
  return (
    <group {...props} scale={rayon}>
      <mesh geometry={geos} castShadow>
        <meshStandardMaterial color={couleur} roughness={0.95} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.92, 24, 16]} />
        <meshStandardMaterial color={couleur} roughness={1} />
      </mesh>
    </group>
  );
}

/** Équerre de plastique transparent, évidée. */
export function Equerre({ couleur = '#4aa3df', ...props }) {
  const geo = useMemo(
    () =>
      unique('equerre-plastique', () => {
        const s = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.7, 0), new THREE.Vector2(0, 1)]);
        s.holes.push(new THREE.Path([new THREE.Vector2(0.28, 0.24), new THREE.Vector2(0.28, 0.56), new THREE.Vector2(0.84, 0.24)]));
        const g = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: false });
        g.rotateX(-Math.PI / 2);
        return g;
      }),
    [],
  );
  return (
    <mesh geometry={geo} castShadow {...props}>
      <meshPhysicalMaterial color={couleur} transparent opacity={0.55} roughness={0.12} clearcoat={0.8} side={THREE.DoubleSide} />
    </mesh>
  );
}
