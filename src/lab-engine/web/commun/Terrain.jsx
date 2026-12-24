'use client';
// Figures de géométrie posées sur le sol de la scène : piquets, cordes, traits de chaux, cercles et
// angles droits. La même description `fig` est dessinée en 2D par Plan2D. Repère : x vers la
// droite, y vers le fond de la scène (z = −y), en mètres.
//   fig = { points: [{ id, x, y, nom, couleur, mobile, genre: 'piquet' | 'plot' | 'nom' }],
//           segments: [{ a, b, genre: 'corde' | 'craie' | 'pointille' | 'fleche', couleur, label, variante, h }],
//           cercles: [{ c, r, couleur, plein, epais }], droits: [{ en, u, v }],
//           polygones: [{ pts, couleur, opacite, motif, h, rot: { c, deg } }], marques: [{ a, b, n }], arcs: [{ c, r, de, a, couleur, label }] }
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Etiquette } from '../svt3d/Ambiance';
import { bois, repeter } from '../svt3d/textures';
import { useSuivi } from '../cadre/pieces';
import { Glisser, planHorizontal, planVertical } from './Glisser';
import { matTissu } from './tissus';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const couleurMat = (c, o = 1) => mat(`c${c}${o}`, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, transparent: o < 1, opacity: o, side: THREE.DoubleSide, depthWrite: o === 1 }));
const boisClair = () => mat('bois', () => new THREE.MeshStandardMaterial({ ...repeter(bois('sombre'), 0.5, 1), roughness: 0.8 }));
/** Trait discontinu : une bande transparente répétée. */
const matPointille = (c, l) => {
  const base = mat(`pt${c}`, () => {
    const k = document.createElement('canvas');
    k.width = 64;
    k.height = 8;
    const x = k.getContext('2d');
    x.fillStyle = c;
    x.fillRect(4, 0, 36, 8);
    const t = new THREE.CanvasTexture(k);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    return t;
  });
  const t = base.clone();
  t.repeat.set(Math.max(1, Math.round(l / 0.42)), 1);
  t.needsUpdate = true;
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false });
};

export function Trait3D({ a, b, genre = 'craie', couleur = '#ffffff', h = 0.14, ep = 1, y = 0 }) {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const l = Math.hypot(dx, dy);
  const t = Math.atan2(dy, dx);
  const pointille = useMemo(() => (genre === 'pointille' ? matPointille(couleur, Math.round(l * 5) / 5) : null), [genre, couleur, Math.round(l * 5)]); // eslint-disable-line react-hooks/exhaustive-deps
  if (l < 1e-6) return null;
  const m = [(a.x + b.x) / 2, -(a.y + b.y) / 2];
  if (genre === 'fleche') {
    // Flèche peinte au sol : une bande et une pointe pleine.
    const k = Math.min(0.55 * ep, l * 0.45);
    return (
      <group position={[a.x, y + 0.026, -a.y]} rotation={[0, t, 0]}>
        <mesh position={[(l - k) / 2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={couleurMat(couleur)} receiveShadow>
          <planeGeometry args={[l - k * 0.9, 0.13 * ep]} />
        </mesh>
        <mesh position={[l - k * 0.667, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[k * 0.667, k * 0.52, 1]} material={couleurMat(couleur)} receiveShadow>
          <circleGeometry args={[1, 3]} />
        </mesh>
      </group>
    );
  }
  if (genre === 'corde')
    return (
      <group position={[m[0], h + y, m[1]]} rotation={[0, t, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={couleurMat(couleur)} castShadow>
          <cylinderGeometry args={[0.036 * ep, 0.036 * ep, l, 10]} />
        </mesh>
      </group>
    );
  return (
    <group position={[m[0], y + (genre === 'pointille' ? 0.024 : 0.02), m[1]]} rotation={[0, t, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={pointille ?? couleurMat(couleur)} receiveShadow={!pointille}>
        <planeGeometry args={[l, 0.085 * ep]} />
      </mesh>
    </group>
  );
}

const teteGeo = () => mat('tete', () => new THREE.SphereGeometry(0.095, 24, 16));
const corpsGeo = () => mat('corps', () => new THREE.CylinderGeometry(0.045, 0.05, 0.62, 14).translate(0, 0.31, 0));
export function Piquet3D({ p, ep = 1, y = 0 }) {
  const c = p.couleur ?? '#1553c1';
  return (
    <group position={[p.x, y, -p.y]} scale={ep}>
      {p.genre === 'plot' ? (
        <mesh position={[0, 0.05, 0]} material={mat(`plot${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6 }))} castShadow>
          <cylinderGeometry args={[0.11, 0.14, 0.1, 28]} />
        </mesh>
      ) : p.genre === 'nom' ? null : (
        <>
          <mesh geometry={corpsGeo()} material={boisClair()} castShadow />
          <mesh position={[0, 0.66, 0]} geometry={teteGeo()} material={mat(`plot${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6 }))} castShadow />
        </>
      )}
      {p.mobile && (
        <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.035, 10, 44]} />
          <meshStandardMaterial color="#f0a51e" emissive="#f0a51e" emissiveIntensity={0.6} />
        </mesh>
      )}
      {p.nom && (
        <Etiquette position={[0, p.genre === 'plot' ? 0.42 : p.genre === 'nom' ? 0.2 : 1.08, 0]} variante={p.variante ?? (p.mobile ? 'fg-aire' : 'fg-mesure')}>
          {p.nom}
        </Etiquette>
      )}
    </group>
  );
}

/** Marque d'angle droit au point `en`, le long des directions unitaires u et v. */
function Droit({ o, ep, y }) {
  const k = 0.36 * ep;
  const { en, u, v } = o;
  const p = (a, b) => ({ x: en.x + (u.x * a + v.x * b) * k, y: en.y + (u.y * a + v.y * b) * k });
  return (
    <>
      <Trait3D a={p(1, 0)} b={p(1, 1)} couleur={o.couleur ?? '#d2422f'} ep={ep * 0.8} y={y + 0.004} />
      <Trait3D a={p(0, 1)} b={p(1, 1)} couleur={o.couleur ?? '#d2422f'} ep={ep * 0.8} y={y + 0.004} />
    </>
  );
}
/** Pièce plane ; `rot` la fait tourner autour d'un point, `motif` lui donne un tissu imprimé. */
function Polygone({ o, y }) {
  const cle = o.pts.map((p) => `${p.x},${p.y}`).join();
  const geo = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(o.pts.map((p) => new THREE.Vector2(p.x, p.y)))).rotateX(-Math.PI / 2), [cle]); // eslint-disable-line react-hooks/exhaustive-deps
  const c = o.rot?.c ?? { x: 0, y: 0 };
  const ref = useRef();
  // Un demi-tour se voit : la pièce se soulève, pivote et retombe à sa place.
  useSuivi(o.rot?.deg ?? 0, (v) => {
    if (!ref.current) return;
    ref.current.rotation.y = (v * Math.PI) / 180;
    ref.current.position.y = y + (o.h ?? 0.012) + Math.abs(Math.sin((v * Math.PI) / 180)) * 0.7;
  });
  return (
    <group ref={ref} position={[c.x, y + (o.h ?? 0.012), -c.y]}>
      <mesh geometry={geo} position={[-c.x, 0, c.y]} material={o.motif ? matTissu(o.motif) : couleurMat(o.couleur ?? '#1553c1', o.opacite ?? 0.35)} receiveShadow castShadow={!!o.motif} />
    </group>
  );
}
/** Petits traits de codage au milieu de [ab] : même nombre = même longueur. */
function Marque({ o, ep, y }) {
  const l = Math.hypot(o.b.x - o.a.x, o.b.y - o.a.y) || 1;
  const u = { x: (o.b.x - o.a.x) / l, y: (o.b.y - o.a.y) / l };
  const k = 0.17 * ep;
  return Array.from({ length: o.n ?? 1 }, (_, i) => {
    const d = (i - ((o.n ?? 1) - 1) / 2) * 0.13 * ep;
    const c = { x: (o.a.x + o.b.x) / 2 + u.x * d, y: (o.a.y + o.b.y) / 2 + u.y * d };
    const t = { x: (u.x * 0.35 - u.y) * k, y: (u.y * 0.35 + u.x) * k };
    return <Trait3D key={i} a={{ x: c.x - t.x, y: c.y - t.y }} b={{ x: c.x + t.x, y: c.y + t.y }} genre="corde" couleur={o.couleur ?? '#1f9d4d'} ep={ep * 0.8} h={o.h ?? 0.17} y={y} />;
  });
}

/**
 * Figure posée au sol. Avec `mur` = [z, base], elle est dressée face à l'élève dans le plan
 * vertical de profondeur z : y devient la hauteur, comptée à partir de `base`.
 */
export function Terrain({ fig, onDeplacer, onTouche, ep = 1, y = 0, mur = null }) {
  const [zm, base] = mur ?? [0, 0];
  const dresse = !!mur;
  const plan = useMemo(() => (dresse ? planVertical(zm) : planHorizontal(y)), [y, dresse, zm]);
  const glisser = (id, q) => (dresse ? onDeplacer(id, q.x, q.y - base) : onDeplacer(id, q.x, -q.z));
  const { points = [], segments = [], cercles = [], droits = [], polygones = [], arcs = [], marques = [] } = fig;
  return (
    <group position={[0, base, zm]} rotation={[dresse ? Math.PI / 2 : 0, 0, 0]}>
      {polygones.map((o, i) => (
        <Polygone key={`g${i}`} o={o} y={y} />
      ))}
      {cercles.map((o, i) => (
        <group key={`c${i}`} position={[o.c.x, y + 0.016 + i * 0.002, -o.c.y]}>
          {o.plein && (
            <mesh rotation={[-Math.PI / 2, 0, 0]} material={couleurMat(o.plein, o.opacite ?? 0.3)}>
              <circleGeometry args={[o.r, 72]} />
            </mesh>
          )}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} material={couleurMat(o.couleur ?? '#ffffff')}>
            <ringGeometry args={[Math.max(0, o.r - 0.04 * ep), o.r + 0.04 * ep, 96]} />
          </mesh>
        </group>
      ))}
      {arcs.map((o, i) => {
        const [de, a] = [(o.de * Math.PI) / 180, ((((o.a - o.de) % 360) + 360) % 360) * (Math.PI / 180)];
        const mi = de + a / 2;
        return (
          <group key={`a${i}`} position={[o.c.x, y + 0.022, -o.c.y]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} material={couleurMat(o.couleur ?? '#d2422f')}>
              <ringGeometry args={[Math.max(0, o.r - 0.045 * ep), o.r + 0.045 * ep, 48, 1, de, a]} />
            </mesh>
            {o.label && (
              <Etiquette position={[Math.cos(mi) * (o.r + 0.45 * ep), 0.12, -Math.sin(mi) * (o.r + 0.45 * ep)]} variante={o.variante ?? 'fg-diagonale'}>
                {o.label}
              </Etiquette>
            )}
          </group>
        );
      })}
      {segments.map((s, i) => (
        <group key={`s${i}`}>
          {s.genre !== 'nom' && <Trait3D {...s} ep={ep * (s.ep ?? 1)} y={y} />}
          {s.label && (
            <Etiquette position={[(s.a.x + s.b.x) / 2 + (s.decale?.[0] ?? 0), y + 0.34, -(s.a.y + s.b.y) / 2 - (s.decale?.[1] ?? 0)]} variante={s.variante ?? 'fg-mesure'}>
              {s.label}
            </Etiquette>
          )}
        </group>
      ))}
      {droits.map((o, i) => (
        <Droit key={`d${i}`} o={o} ep={ep} y={y} />
      ))}
      {marques.map((o, i) => (
        <Marque key={`m${i}`} o={o} ep={ep} y={y} />
      ))}
      {points.map((p) =>
        p.mobile ? (
          <Glisser key={p.id} plan={plan} onGlisse={(q) => glisser(p.id, q)} onTouche={() => onTouche?.(p.id)}>
            <mesh position={[p.x, y + 0.4 * ep, -p.y]} visible={false}>
              <cylinderGeometry args={[0.45 * ep, 0.45 * ep, 1 * ep, 10]} />
            </mesh>
            <Piquet3D p={p} ep={ep} y={y} />
          </Glisser>
        ) : p.clic ? (
          <group
            key={p.id}
            onClick={(e) => {
              e.stopPropagation();
              onTouche?.(p.id);
            }}
          >
            <mesh position={[p.x, y + 0.2 * ep, -p.y]} visible={false}>
              <cylinderGeometry args={[0.6 * ep, 0.6 * ep, 0.5 * ep, 10]} />
            </mesh>
            <Piquet3D p={p} ep={ep} y={y} />
          </group>
        ) : (
          <Piquet3D key={p.id} p={p} ep={ep} y={y} />
        ),
      )}
    </group>
  );
}
