'use client';
// Objets du milieu (bibliothèque SVT) : naturels non vivants (sable, pierres, mare) et objets
// fabriqués par l'Homme (mur de classe, banc, sachet, bouteille), plus le cadre d'inventaire.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, avecVent, useAmbiance } from './Ambiance';
import { alea, fbm2, fbm3, lisse } from './bruit';
import { rocher, terrain } from './geometrie';
import { bois, enduit, repeter, sol, tole, vaguelettes } from './textures';

// ——— Minéral ————————————————————————————————————————————————————————————————————————————

/** Tas de sable : butte irrégulière à grains fins. */
export function TasSable({ rayon = 0.45, hauteur = 0.22, ...props }) {
  const geo = useMemo(() => {
    const g = new THREE.CircleGeometry(rayon, 48, 0, Math.PI * 2);
    const pos = [];
    // disque subdivisé à la main pour un relief lisse
    const anneaux = 14;
    const sec = 48;
    pos.push(0, hauteur, 0);
    for (let i = 1; i <= anneaux; i++)
      for (let j = 0; j < sec; j++) {
        const a = (j / sec) * Math.PI * 2;
        const f = i / anneaux;
        const rr = rayon * f * (1 + fbm2(Math.cos(a) * 2, Math.sin(a) * 2) * 0.25);
        const y = hauteur * Math.pow(1 - f * f, 1.4) * (1 + fbm2(Math.cos(a) * 3 * f + 5, Math.sin(a) * 3 * f) * 0.25);
        pos.push(Math.cos(a) * rr, y, Math.sin(a) * rr);
      }
    const idx = [];
    for (let j = 0; j < sec; j++) idx.push(0, 1 + ((j + 1) % sec), 1 + j);
    for (let i = 1; i < anneaux; i++)
      for (let j = 0; j < sec; j++) {
        const a = 1 + (i - 1) * sec + j;
        const b = 1 + (i - 1) * sec + ((j + 1) % sec);
        const c = a + sec;
        const d = b + sec;
        idx.push(a, b, d, a, d, c);
      }
    g.dispose();
    const r = new THREE.BufferGeometry();
    r.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const uv = [];
    for (let i = 0; i < pos.length; i += 3) uv.push(pos[i] / rayon / 2 + 0.5, pos[i + 2] / rayon / 2 + 0.5);
    r.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    r.setIndex(idx);
    r.computeVertexNormals();
    return r;
  }, [rayon, hauteur]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 0.6), color: '#fff4de', roughness: 1 }), []);
  return <mesh geometry={geo} material={mat} receiveShadow castShadow {...props} />;
}

/** Pierre (latérite ou basalte), posée au sol. */
export function Pierre({ rayon = 0.16, graine = 2, type = 'laterite', ...props }) {
  const geo = useMemo(() => rocher(rayon, graine, { aplati: 0.6 }), [rayon, graine]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol(type), 0.5), roughness: 0.9 }), [type]);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow position-y={rayon * 0.1} {...props} />;
}

/** Cailloux épars (décor), en une seule géométrie. */
export function Cailloux({ zone, nombre = 40, graine = 5, taille = [0.02, 0.06], type = 'laterite' }) {
  const geo = useMemo(() => {
    const r = alea(graine);
    const gs = [];
    for (let i = 0; i < nombre; i++) {
      const [x, z] = zone(r);
      const t = taille[0] + r() * (taille[1] - taille[0]);
      const g = rocher(t, i + graine * 100, { detail: 1 });
      g.rotateY(r() * 6);
      g.translate(x, t * 0.08, z);
      gs.push(g);
    }
    const m = gs.reduce((acc, g) => acc.concat([g]), []);
    const res = new THREE.BufferGeometry();
    let n = 0;
    m.forEach((g) => (n += g.attributes.position.count));
    const pos = new Float32Array(n * 3);
    const nor = new Float32Array(n * 3);
    const uv = new Float32Array(n * 2);
    const idx = [];
    let o = 0;
    m.forEach((g) => {
      const c = g.attributes.position.count;
      pos.set(g.attributes.position.array, o * 3);
      nor.set(g.attributes.normal.array, o * 3);
      uv.set(g.attributes.uv.array, o * 2);
      if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + o);
      else for (let i = 0; i < c; i++) idx.push(o + i);
      o += c;
      g.dispose();
    });
    res.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    res.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    res.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    res.setIndex(idx);
    return res;
  }, [zone, nombre, graine, taille]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol(type), 0.3), roughness: 0.9 }), [type]);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow />;
}

// ——— Sol local et mare ——————————————————————————————————————————————————————————————————

/**
 * Relief du sol de la scène : légères ondulations et creux des mares
 * (`creux` = [[x, z, rayon, profondeur], ...]). Le relief s'efface sur les bords du terrain pour
 * rejoindre le grand sol plat. Renvoie la fonction hauteur(x, z), à partager entre le sol, la boue
 * et les objets posés.
 */
export function reliefSol({ l = 16, p = 8, creux = [], relief = 0.06 }) {
  return (x, z) => {
    const bord = lisse(0, 1.2, Math.min(l / 2 - Math.abs(x), p / 2 - Math.abs(z)));
    let y = fbm2(x * 0.35 + 7, z * 0.35, { octaves: 4 }) * relief * bord;
    for (const [cx, cz, r, d] of creux) {
      const k = Math.hypot(x - cx, z - cz) / r;
      y -= d * Math.pow(Math.max(0, 1 - k * k), 1.6);
      y += 0.03 * lisse(1.3, 1.0, k) * lisse(0.7, 1.0, k);
    }
    return y;
  };
}

/**
 * Sol de la scène (l × p, centré) qui suit `hauteur`. Ses bords sont au niveau 0, pour se
 * raccorder au grand sol de l'extérieur (percé à ses dimensions). Les abords des mares sont plus
 * sombres et la couleur varie à grande échelle (pas de motif répété visible).
 */
export function Sol({ l = 16, p = 8, hauteur, creux = [], type = 'sable', tuile = 4 }) {
  const geo = useMemo(() => {
    const g = terrain({ l, p, seg: 192, relief: hauteur, repetition: l / 4 });
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      uv.setXY(i, x / tuile, -z / tuile);
      let k = 0.93 + 0.12 * fbm2(x * 0.18 + 3, z * 0.18, { octaves: 3 });
      for (const [cx, cz, r] of creux) {
        const d = Math.hypot(x - cx, z - cz) / r;
        k = Math.min(k, 0.5 + 0.5 * lisse(0.9, 1.6, d));
      }
      col.set([k, k * 0.97, k * 0.93], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [l, p, hauteur, creux, tuile]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol(type), 1), vertexColors: true, roughness: 0.95 }), [type]);
  return <mesh geometry={geo} material={mat} receiveShadow />;
}

/** Eau calme d'une mare : reflets du ciel, vaguelettes qui bougent, transparence. */
export function Eau({ rayon = 1, couleur = '#34503d', opacite = 0.9, irregulier = 0.08, ...props }) {
  const { anime } = useAmbiance();
  const mat = useMemo(() => {
    const t = vaguelettes();
    const n = t.normalMap.clone();
    n.repeat.set(rayon * 2.2, rayon * 2.2);
    n.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.04, metalness: 0, normalMap: n, normalScale: new THREE.Vector2(0.35, 0.35), transparent: true, opacity: opacite, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.3 });
  }, [rayon, couleur, opacite]);
  useFrame(() => {
    if (!anime) return;
    mat.normalMap.offset.set(TEMPS.value * 0.012, TEMPS.value * 0.007);
  });
  const geo = useMemo(() => {
    const g = new THREE.CircleGeometry(rayon, 96);
    const p = g.attributes.position;
    for (let i = 1; i < p.count; i++) {
      const a = Math.atan2(p.getY(i), p.getX(i));
      const f = 1 + fbm2(Math.cos(a) * 1.3 + 4, Math.sin(a) * 1.3, { octaves: 3 }) * irregulier * 2;
      p.setXY(i, p.getX(i) * f, p.getY(i) * f);
    }
    return g;
  }, [rayon, irregulier]);
  return <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} material={mat} receiveShadow {...props} />;
}

// ——— Construit par l'Homme ——————————————————————————————————————————————————————————————

/**
 * Mur d'une salle de classe : enduit crème, soubassement ocre, fenêtre à persiennes bleues,
 * avancée de toit en tôle ondulée.
 */
export function MurClasse({ largeur = 4, hauteur = 2.6, ...props }) {
  const mats = useMemo(() => {
    const e = repeter(enduit('#eadbb8'), largeur / 2, 1);
    const s = repeter(enduit('#b9773f'), largeur / 2, 0.4);
    const t = repeter(tole(), largeur / 1.2, 1);
    return {
      mur: new THREE.MeshStandardMaterial({ ...e }),
      soubassement: new THREE.MeshStandardMaterial({ ...s }),
      tole: new THREE.MeshStandardMaterial({ ...t, metalness: 0.55, side: THREE.DoubleSide }),
      persienne: new THREE.MeshStandardMaterial({ color: '#2f5c96', roughness: 0.45, metalness: 0.3 }),
      cadre: new THREE.MeshStandardMaterial({ color: '#244a7c', roughness: 0.5, metalness: 0.3 }),
      bois: new THREE.MeshStandardMaterial({ ...repeter(bois('fonce'), 2, 0.3) }),
    };
  }, [largeur]);
  const fen = { l: 1.2, h: 1.1, y: 1.45 };
  return (
    <group {...props}>
      <mesh position={[0, hauteur / 2, 0]} material={mats.mur} castShadow receiveShadow>
        <boxGeometry args={[largeur, hauteur, 0.24]} />
      </mesh>
      <mesh position={[0, 0.42, 0.125]} material={mats.soubassement} receiveShadow>
        <boxGeometry args={[largeur, 0.84, 0.012]} />
      </mesh>
      {/* Fenêtre à persiennes */}
      <group position={[0.4, fen.y, 0.13]}>
        <mesh material={mats.cadre}>
          <boxGeometry args={[fen.l + 0.08, fen.h + 0.08, 0.03]} />
        </mesh>
        {Array.from({ length: 11 }, (_, k) => (
          <mesh key={k} position={[0, -fen.h / 2 + 0.06 + k * 0.096, 0.03]} rotation={[0.7, 0, 0]} material={mats.persienne} castShadow>
            <boxGeometry args={[fen.l - 0.04, 0.09, 0.008]} />
          </mesh>
        ))}
        <mesh position={[0, -fen.h / 2 - 0.07, 0.05]} material={mats.mur} castShadow>
          <boxGeometry args={[fen.l + 0.2, 0.05, 0.14]} />
        </mesh>
      </group>
      {/* Avancée de toit */}
      <mesh position={[0, hauteur + 0.07, 0.25]} material={mats.bois} castShadow>
        <boxGeometry args={[largeur + 0.3, 0.14, 0.05]} />
      </mesh>
      <mesh position={[0, hauteur + 0.16, 0.05]} rotation={[0.22, 0, 0]} material={mats.tole} castShadow receiveShadow>
        <boxGeometry args={[largeur + 0.4, 0.02, 0.85]} />
      </mesh>
    </group>
  );
}

/** Mur d'enceinte de l'école : parpaings enduits, poteaux, chaperon, longue ligne au fond. */
export function MurEnceinte({ longueur = 24, hauteur = 1.9, couleur = '#e4cfa6', ...props }) {
  const mats = useMemo(() => {
    const e = repeter(enduit(couleur), longueur / 3, 1);
    return {
      mur: new THREE.MeshStandardMaterial({ ...e }),
      bande: new THREE.MeshStandardMaterial({ ...repeter(enduit('#a8603a'), longueur / 3, 0.3) }),
    };
  }, [longueur, couleur]);
  const poteaux = Math.round(longueur / 3);
  return (
    <group {...props}>
      <mesh position={[0, hauteur / 2, 0]} material={mats.mur} castShadow receiveShadow>
        <boxGeometry args={[longueur, hauteur, 0.2]} />
      </mesh>
      <mesh position={[0, 0.3, 0.105]} material={mats.bande}>
        <boxGeometry args={[longueur, 0.6, 0.01]} />
      </mesh>
      <mesh position={[0, hauteur + 0.04, 0]} material={mats.bande} castShadow>
        <boxGeometry args={[longueur + 0.1, 0.08, 0.28]} />
      </mesh>
      {Array.from({ length: poteaux + 1 }, (_, k) => (
        <mesh key={k} position={[-longueur / 2 + (k * longueur) / poteaux, hauteur / 2 + 0.05, 0]} material={mats.mur} castShadow>
          <boxGeometry args={[0.3, hauteur + 0.1, 0.3]} />
        </mesh>
      ))}
    </group>
  );
}

/** Bâtiment de classes vu de loin : murs enduits, fenêtres à persiennes, toit de tôle. */
export function BatimentClasse({ largeur = 8, profondeur = 4, hauteur = 2.8, couleur = '#ead9b6', ...props }) {
  const mats = useMemo(
    () => ({
      mur: new THREE.MeshStandardMaterial({ ...repeter(enduit(couleur), largeur / 2.5, 1) }),
      bande: new THREE.MeshStandardMaterial({ ...repeter(enduit('#b9773f'), largeur / 2.5, 0.4) }),
      tole: new THREE.MeshStandardMaterial({ ...repeter(tole(), largeur / 1.2, 1), metalness: 0.55, side: THREE.DoubleSide }),
      persienne: new THREE.MeshStandardMaterial({ color: '#2f5c96', roughness: 0.45, metalness: 0.3 }),
      porte: new THREE.MeshStandardMaterial({ color: '#2a5a8f', roughness: 0.5, metalness: 0.3 }),
    }),
    [largeur, couleur],
  );
  const fenetres = Math.max(1, Math.floor(largeur / 2.2));
  return (
    <group {...props}>
      <mesh position={[0, hauteur / 2, 0]} material={mats.mur} castShadow receiveShadow>
        <boxGeometry args={[largeur, hauteur, profondeur]} />
      </mesh>
      <mesh position={[0, 0.42, profondeur / 2 + 0.006]} material={mats.bande}>
        <boxGeometry args={[largeur, 0.84, 0.01]} />
      </mesh>
      {Array.from({ length: fenetres }, (_, k) => (
        <mesh key={k} position={[-largeur / 2 + ((k + 0.5) * largeur) / fenetres + (k === 0 ? 0.4 : 0), 1.5, profondeur / 2 + 0.02]} material={mats.persienne}>
          <boxGeometry args={[1.1, 1.0, 0.04]} />
        </mesh>
      ))}
      <mesh position={[-largeur / 2 + 0.7, 1.05, profondeur / 2 + 0.02]} material={mats.porte}>
        <boxGeometry args={[0.9, 2.1, 0.05]} />
      </mesh>
      <mesh position={[0, hauteur + 0.35, 0]} rotation={[0, 0, 0]} material={mats.tole} castShadow>
        <boxGeometry args={[largeur + 0.6, 0.05, profondeur + 1.2]} />
      </mesh>
    </group>
  );
}

/** Banc de cour en planches usées. */
export function Banc({ longueur = 1.3, ...props }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.4, 1.2) }), []);
  const pied = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('fonce'), 0.3, 0.5) }), []);
  return (
    <group {...props}>
      {[-0.075, 0.075].map((z) => (
        <mesh key={z} position={[0, 0.43, z]} material={mat} castShadow receiveShadow>
          <boxGeometry args={[longueur, 0.035, 0.14]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * (longueur / 2 - 0.15), 0, 0]}>
          <mesh position={[0, 0.21, 0]} material={pied} castShadow>
            <boxGeometry args={[0.06, 0.42, 0.26]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.12, 0]} material={pied} castShadow>
        <boxGeometry args={[longueur - 0.3, 0.05, 0.04]} />
      </mesh>
    </group>
  );
}

/** Sachet plastique froissé, que le vent fait frémir. */
export function Sachet({ couleur = '#f3f3ef', ...props }) {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 28, 18);
    const p = g.attributes.position;
    const s = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i);
      let y = p.getY(i);
      let z = p.getZ(i);
      const froisse = 1 + fbm3(x * 3.1, y * 3.1, z * 3.1, 4) * 0.55;
      x *= 0.2 * froisse;
      z *= 0.15 * froisse;
      y = Math.max(-0.2, y) * 0.07 * froisse + 0.03;
      p.setXYZ(i, x, y, z);
      s[i] = lisse(0.02, 0.09, y) * 0.8 + lisse(0.1, 0.2, Math.abs(x)) * 0.5;
    }
    g.setAttribute('aSouple', new THREE.BufferAttribute(s, 1));
    g.computeVertexNormals();
    return g;
  }, []);
  const anse = useMemo(() => new THREE.TorusGeometry(0.06, 0.008, 6, 20, Math.PI), []);
  const mat = useMemo(() => avecVent(new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.35, clearcoat: 0.4, transparent: true, opacity: 0.93, side: THREE.DoubleSide, sheen: 0.5 }), 0.03, 'sachet'), [couleur]);
  return (
    <group {...props}>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      <mesh geometry={anse} material={mat} position={[0.16, 0.03, 0]} rotation={[Math.PI / 2, 0.3, Math.PI / 2]} />
    </group>
  );
}

let etiquetteBouteille = null;
function texEtiquette() {
  if (etiquetteBouteille) return etiquetteBouteille;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#2f7fd1');
  g.addColorStop(1, '#1d5ba6');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 64);
  x.fillStyle = '#ffffff';
  x.font = '700 26px Arial, sans-serif';
  x.fillText('EAU', 20, 42);
  x.fillText('EAU', 148, 42);
  x.fillStyle = '#9fd3ff';
  x.fillRect(0, 50, 256, 4);
  etiquetteBouteille = new THREE.CanvasTexture(c);
  etiquetteBouteille.colorSpace = THREE.SRGBColorSpace;
  return etiquetteBouteille;
}

/** Bouteille en plastique (PET) vide, qui flotte au bord de la mare. */
export function Bouteille({ flotte = false, ...props }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const geo = useMemo(
    () =>
      new THREE.LatheGeometry(
        [[0.001, 0], [0.03, 0.002], [0.043, 0.012], [0.045, 0.03], [0.044, 0.11], [0.046, 0.14], [0.045, 0.2], [0.04, 0.24], [0.026, 0.275], [0.016, 0.292], [0.0145, 0.31]].map(([x, y]) => new THREE.Vector2(x, y)),
        32,
      ),
    [],
  );
  const mats = useMemo(
    () => ({
      pet: new THREE.MeshPhysicalMaterial({ color: '#d7eef7', roughness: 0.06, transparent: true, opacity: 0.38, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
      etiquette: new THREE.MeshStandardMaterial({ map: texEtiquette(), roughness: 0.5 }),
      bouchon: new THREE.MeshStandardMaterial({ color: '#2a63b8', roughness: 0.4 }),
    }),
    [],
  );
  useFrame(() => {
    if (!flotte || !anime || !ref.current) return;
    const t = TEMPS.value;
    ref.current.position.y = Math.sin(t * 1.5) * 0.006;
    ref.current.rotation.x = Math.sin(t * 1.1) * 0.05;
  });
  return (
    <group {...props}>
      <group ref={ref}>
        <group rotation={[0, 0, Math.PI / 2]} position={[0.15, 0.045, 0]}>
          <mesh geometry={geo} material={mats.pet} castShadow renderOrder={3} />
          <mesh position={[0, 0.09, 0]} material={mats.etiquette}>
            <cylinderGeometry args={[0.0455, 0.0455, 0.06, 32, 1, true]} />
          </mesh>
          <mesh position={[0, 0.318, 0]} material={mats.bouchon}>
            <cylinderGeometry args={[0.0155, 0.0155, 0.018, 16]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** Cadre d'inventaire (quadrat) : réglettes de bois, piquets d'angle, ficelle en croix. */
export function Quadrat({ cote = 2.4, ...props }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.2, 2), roughness: 0.7 }), []);
  const ficelle = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f4efe2', roughness: 0.9 }), []);
  const ruban = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ff6a1a', roughness: 0.6, side: THREE.DoubleSide }), []);
  const h = cote / 2;
  return (
    <group {...props}>
      {[[0, h, 0], [0, -h, 0], [h, 0, Math.PI / 2], [-h, 0, Math.PI / 2]].map(([x, z, a], i) => (
        <mesh key={i} position={[x, 0.025, z]} rotation={[0, a, 0]} material={mat} castShadow receiveShadow>
          <boxGeometry args={[cote + 0.05, 0.04, 0.04]} />
        </mesh>
      ))}
      {[[h, h], [-h, h], [h, -h], [-h, -h]].map(([x, z], i) => (
        <group key={`p${i}`} position={[x, 0, z]}>
          <mesh position={[0, 0.14, 0]} material={mat} castShadow>
            <boxGeometry args={[0.05, 0.28, 0.05]} />
          </mesh>
          <mesh position={[0.04, 0.25, 0]} rotation={[0, 0.4, 0]} material={ruban}>
            <planeGeometry args={[0.08, 0.04]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.045, 0]} material={ficelle}>
        <boxGeometry args={[cote, 0.006, 0.006]} />
      </mesh>
      <mesh position={[0, 0.045, 0]} material={ficelle}>
        <boxGeometry args={[0.006, 0.006, cote]} />
      </mesh>
    </group>
  );
}

/**
 * Boue humide et brillante d'une mare : disque qui épouse le fond et les berges (`hauteur`), plus
 * sombre et plus luisant que le sol, au bord irrégulier.
 */
export function Boue({ centre = [0, 0], rayon = 1.2, largeur = 0.4, hauteur = () => 0 }) {
  const geo = useMemo(() => {
    const g = new THREE.CircleGeometry(rayon + largeur, 72);
    const anneaux = new THREE.RingGeometry(0.001, rayon + largeur, 72, 14);
    g.dispose();
    anneaux.rotateX(-Math.PI / 2);
    const pos = anneaux.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const a = Math.atan2(pos.getZ(i), pos.getX(i));
      const f = 1 + fbm2(Math.cos(a) * 1.3 + 4, -Math.sin(a) * 1.3, { octaves: 3 }) * 0.16;
      pos.setX(i, pos.getX(i) * f);
      pos.setZ(i, pos.getZ(i) * f);
      pos.setY(i, hauteur(pos.getX(i) + centre[0], pos.getZ(i) + centre[1]) + 0.006);
    }
    anneaux.computeVertexNormals();
    return anneaux;
  }, [rayon, largeur, hauteur, centre]);
  const mat = useMemo(() => {
    const t = repeter(sol('boue'), (rayon + largeur) * 0.7);
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    const r = alea(4);
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    const k = rayon / (rayon + largeur);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(k, 'rgba(255,255,255,1)');
    g.addColorStop(Math.min(1, k + (1 - k) * 0.55), 'rgba(255,255,255,0.75)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2;
      const d = 128 * (k + (1 - k) * (0.4 + r() * 0.6));
      x.beginPath();
      x.arc(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 3 + r() * 9, 0, Math.PI * 2);
      x.fill();
    }
    const alpha = new THREE.CanvasTexture(c);
    return new THREE.MeshStandardMaterial({ ...t, alphaMap: alpha, transparent: true, depthWrite: false, roughness: 0.3, color: '#d8ccb8', polygonOffset: true, polygonOffsetFactor: -2 });
  }, [rayon, largeur]);
  return <mesh geometry={geo} material={mat} receiveShadow position={[centre[0], 0, centre[1]]} renderOrder={1} />;
}

export { terrain };
