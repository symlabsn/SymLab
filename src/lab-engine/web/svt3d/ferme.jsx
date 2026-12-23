'use client';
// Mini-ferme sénégalaise (bibliothèque SVT) : pieds de mil à tous les stades (levée, tallage,
// montaison, épiaison, maturité), sol de parcelle (sec, humide, inondé, compost), goutte-à-goutte
// et réservoir, arrosoir, ombrière, jalon gradué, panneau ; moutons d'embouche (Touabire, Peul-peul)
// à l'embonpoint variable, mangeoire (fane, ration), abreuvoir, abri en tôle, clôture et palissade
// en tiges de mil, bascule et balance à affichage. Dimensions réelles en mètres, posés sur y = 0.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { TEMPS, Particules, avecVent, useAmbiance } from './Ambiance';
import { alea, fbm3, lisse } from './bruit';
import { bosseler, corps, feuille, profil } from './geometrie';
import { mergeSimple, tube } from './faune';
import { Ossature, geoOreille } from './locomotion';
import { useAnimal } from './animaux-legers';
import { lierOs, recolorer } from './sculpture/charger';
import { JOINTS as OS_MOUTON } from './sculpture/mouton';
import { bois, crinting, ecailles, fane, filetOmbrage, metalBrosse, pelage, repeter, sol, solCraquele, tole } from './textures';

// ——— Outils de géométrie ————————————————————————————————————————————————————————————————

const C = new THREE.Color();
function teinter(geo, couleur) {
  const c = new THREE.Color(couleur);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}
/** Couleur par sommet calculée à partir de la position (taches de robe, dégradés). */
function peindre(geo, f) {
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const c = f(p.getX(i), p.getY(i), p.getZ(i));
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}
function souplesse(geo, hauteur) {
  const p = geo.attributes.position;
  const s = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) s[i] = Math.min(1, Math.max(0, p.getY(i) / Math.max(0.2, hauteur)));
  geo.setAttribute('aSouple', new THREE.BufferAttribute(s, 1));
  return geo;
}

// ——— Mil ————————————————————————————————————————————————————————————————————————————————

const VERT_VIGOUREUX = new THREE.Color('#3e7a2b');
const VERT_PALE = new THREE.Color('#7f9c44');
const JAUNE_SEC = new THREE.Color('#c2a75e');
const PAILLE = new THREE.Color('#cdb683');

/**
 * Géométrie d'un pied de mil à la semaine `semaine` (0 à 12) : `hauteur` (m) jusqu'au sommet,
 * `vigueur` (0 à 1 : feuilles plus larges, plus de talles, vert plus foncé), `stress` (0 à 1 :
 * manque ou excès d'eau, feuilles jaunies et enroulées), `epi` (0 à 1 : grosseur des chandelles).
 */
export function geoPiedMil({ graine = 1, hauteur = 1, semaine = 6, vigueur = 0.5, stress = 0, epi = 0.6, ombre = false }) {
  const r = alea(graine);
  const tiges = [];
  const feuilles = [];
  const chandelles = [];
  if (semaine <= 0 || hauteur <= 0.005) return null;
  const talles = semaine < 2 ? 1 : Math.min(4, 1 + Math.floor((semaine - 1) * (0.35 + vigueur * 0.4)));
  const montee = lisse(3, 8.5, semaine); // part de la hauteur portée par la tige
  const base = VERT_PALE.clone().lerp(VERT_VIGOUREUX, vigueur);
  if (ombre) base.lerp(new THREE.Color('#8fae55'), 0.35);
  const murit = lisse(10, 12, semaine);
  for (let k = 0; k < talles; k++) {
    const a = (k / talles) * Math.PI * 2 + r() * 0.8;
    const ht = hauteur * (k === 0 ? 1 : 0.8 + r() * 0.15);
    const tige = Math.max(0.01, ht * (0.15 + 0.62 * montee));
    const ecart = 0.012 + 0.02 * k;
    const pied = [Math.cos(a) * ecart, 0, Math.sin(a) * ecart];
    const haut = [pied[0] * (1 + 1.6 * montee) + (r() - 0.5) * 0.05 * montee, tige, pied[2] * (1 + 1.6 * montee) + (r() - 0.5) * 0.05 * montee];
    if (tige > 0.03) {
      const milieu = [(pied[0] + haut[0]) / 2, tige * 0.5, (pied[2] + haut[2]) / 2];
      tiges.push(teinter(tube([pied, milieu, haut], 0.004 + 0.008 * montee * (0.7 + vigueur * 0.4), 0.003 + 0.003 * montee, 6, 8), base.clone().lerp(PAILLE, murit * 0.6)));
    }
    // Feuilles alternes : longueur selon la taille du pied, retombantes quand elles sont longues.
    const nb = Math.min(7, 2 + semaine);
    const longueur = Math.min(0.85, Math.max(0.05, hauteur * (0.62 - 0.22 * montee)));
    for (let f = 0; f < nb; f++) {
      const t = (f + 0.5) / nb;
      const y = tige * t * 0.92;
      const L = longueur * (0.55 + 0.5 * Math.sin(Math.PI * (0.25 + t * 0.6))) * (0.9 + r() * 0.2);
      const g = feuille({
        longueur: L,
        largeur: (0.018 + 0.032 * vigueur) * (0.6 + Math.min(1, hauteur)) * (1 - stress * 0.35),
        forme: 'lame',
        courbure: 0.25 + Math.min(0.5, L) * 0.6 + stress * 0.3,
        pli: 0.25 + stress * 0.6,
        torsion: stress * 1.2,
        segL: 9,
        segW: 2,
      });
      // Couleur le long de la feuille : pointe jaunie par le stress ou la maturité.
      const p = g.attributes.position;
      const col = new Float32Array(p.count * 3);
      const bas = 1 - t; // les feuilles du bas sèchent en premier
      for (let i = 0; i < p.count; i++) {
        const v = p.getZ(i) / Math.max(0.01, L);
        C.copy(base).lerp(JAUNE_SEC, Math.min(1, stress * lisse(0.2, 1, v) * 0.9 + murit * (0.25 + lisse(0.1, 0.9, v) * 0.5) * (0.5 + bas * 0.6)));
        col.set([C.r, C.g, C.b], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.rotateX(-1.05 + montee * 0.25 - r() * 0.2);
      g.rotateY(f * Math.PI + a + (r() - 0.5) * 0.7);
      g.translate(pied[0] + (haut[0] - pied[0]) * t, y + 0.005, pied[2] + (haut[2] - pied[2]) * t);
      feuilles.push(g);
    }
    // Chandelle (épi cylindrique couvert de grains) à partir de l'épiaison.
    if (semaine >= 8 && tige > 0.3) {
      const sortie = lisse(7.5, 10, semaine);
      const L = (0.12 + 0.28 * epi) * (0.85 + r() * 0.3) * sortie * (k === 0 ? 1 : 0.85);
      const R = (0.01 + 0.012 * epi) * (0.6 + 0.4 * sortie);
      const penche = (r() - 0.5) * 0.05 + murit * 0.04;
      const ch = corps({
        points: [haut, [haut[0] + penche * 0.4, tige + L * 0.5, haut[2]], [haut[0] + penche, tige + L, haut[2] + (r() - 0.5) * 0.03]],
        rayons: profil([
          [0, R * 0.5, R * 0.5],
          [0.12, R, R],
          [0.82, R * 0.95, R * 0.95],
          [1, R * 0.3, R * 0.3],
        ]),
        segments: 14,
        radial: 10,
        haut: [1, 0, 0],
      });
      const vert = new THREE.Color('#a9ad66');
      const mur = new THREE.Color(r() < 0.5 ? '#cdbd95' : '#c2ae86');
      teinter(ch, vert.lerp(mur, lisse(9, 12, semaine)).getStyle());
      chandelles.push(ch);
    }
  }
  const vegetatif = souplesse(mergeSimple([...tiges, ...feuilles]), hauteur * 1.1);
  const epis = chandelles.length ? souplesse(mergeSimple(chandelles), hauteur * 1.1) : null;
  return { vegetatif, epis };
}

/** Position des 9 poquets d'une parcelle (3 × 3, 0,6 m d'écart), avec un léger décalage naturel. */
export function poquets(graine = 1) {
  const r = alea(graine * 7 + 3);
  const p = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) p.push([(i - 1) * 0.58 + (r() - 0.5) * 0.06, (j - 1) * 0.58 + (r() - 0.5) * 0.06]);
  return p;
}

/**
 * Les 9 pieds d'une parcelle. `hauteurs` en cm (une par pied). La croissance d'une semaine à
 * l'autre est animée (les pieds s'étirent en douceur). Après la récolte, il reste les chaumes.
 */
export function ParcelleMil({ hauteurs, semaine, vigueur = 0.5, stress = 0, epi = 0.6, ombre = false, recolte = false, graine = 1 }) {
  const { anime } = useAmbiance();
  const places = useMemo(() => poquets(graine), [graine]);
  const cle = hauteurs.join(',');
  const geos = useMemo(() => {
    if (recolte) return null;
    const v = [];
    const e = [];
    hauteurs.forEach((h, i) => {
      const g = geoPiedMil({ graine: graine * 31 + i, hauteur: h / 100, semaine, vigueur, stress, epi, ombre });
      if (!g) return;
      const [x, z] = places[i];
      const rot = (i * 2.399) % (Math.PI * 2);
      g.vegetatif.rotateY(rot);
      g.vegetatif.translate(x, 0, z);
      v.push(g.vegetatif);
      if (g.epis) {
        g.epis.rotateY(rot);
        g.epis.translate(x, 0, z);
        e.push(g.epis);
      }
    });
    return { vegetatif: v.length ? mergeSimple(v) : null, epis: e.length ? mergeSimple(e) : null };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, semaine, vigueur, stress, epi, ombre, recolte, graine, places]);
  useEffect(
    () => () => {
      geos?.vegetatif?.dispose();
      geos?.epis?.dispose();
    },
    [geos],
  );
  const mats = useMemo(
    () => ({
      feuille: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75 }), 0.05, 'mil-ferme'),
      epi: avecVent(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, normalMap: repeter(ecailles(18), 2, 10).normalMap, normalScale: new THREE.Vector2(1.4, 1.4) }), 0.05, 'mil-ferme-epi'),
      chaume: new THREE.MeshStandardMaterial({ color: '#c9b37a', roughness: 0.9 }),
    }),
    [],
  );
  // Croissance animée : à chaque changement de semaine, la parcelle s'étire depuis l'ancienne taille.
  const groupe = useRef();
  const moyenne = hauteurs.reduce((s, x) => s + x, 0) / Math.max(1, hauteurs.length);
  const avant = useRef(moyenne);
  const etirement = useRef(1);
  useEffect(() => {
    etirement.current = moyenne > 0 && avant.current > 0 && anime ? Math.min(1, avant.current / moyenne) : 1;
    avant.current = moyenne;
  }, [moyenne, anime]);
  useFrame((_, dt) => {
    if (!groupe.current) return;
    etirement.current += (1 - etirement.current) * Math.min(1, dt * 2.2);
    groupe.current.scale.set(1, etirement.current, 1);
  });
  if (recolte)
    return (
      <group>
        {places.map(([x, z], i) => (
          <mesh key={i} position={[x, 0.09, z]} material={mats.chaume} castShadow>
            <cylinderGeometry args={[0.012, 0.016, 0.18, 6]} />
          </mesh>
        ))}
      </group>
    );
  return (
    <group ref={groupe}>
      {geos?.vegetatif && <mesh geometry={geos.vegetatif} material={mats.feuille} castShadow receiveShadow />}
      {geos?.epis && <mesh geometry={geos.epis} material={mats.epi} castShadow />}
    </group>
  );
}

// ——— Sol de parcelle ——————————————————————————————————————————————————————————————————————

/**
 * Planche de culture légèrement surélevée (côté `cote`). `etat` : 'sec' (fendillé), 'peu',
 * 'humide' (arrosé), 'inonde' (flaques) ; `fumure` : 'aucune', 'compost' (sol sombre), 'engrais'
 * (granulés blancs au pied des poquets).
 */
export function SolParcelle({ cote = 1.8, etat = 'humide', fumure = 'aucune', graine = 1 }) {
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(cote, 0.08, cote, 36, 1, 36);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const z = p.getZ(i);
      const y = p.getY(i);
      const bord = lisse(0, 0.12, Math.min(cote / 2 - Math.abs(x), cote / 2 - Math.abs(z)));
      if (y > 0) p.setY(i, y + fbm3(x * 3, 0, z * 3 + graine) * 0.012 * bord - (1 - bord) * 0.03);
      // Côtés en talus.
      const k = y > 0 ? 0.985 : 1.04;
      p.setX(i, x * k);
      p.setZ(i, z * k);
    }
    g.computeVertexNormals();
    g.translate(0, 0.04, 0);
    return g;
  }, [cote, graine]);
  const mat = useMemo(() => {
    const tex = etat === 'sec' ? solCraquele() : fumure === 'compost' ? sol('terreau') : etat === 'inonde' ? sol('boue') : sol('sable');
    const humide = etat === 'humide' || etat === 'inonde';
    const teinte = fumure === 'compost' ? (humide ? '#cfc4b8' : '#e8dccd') : etat === 'peu' ? '#fff6e6' : humide ? '#cdb89c' : '#ffffff';
    return new THREE.MeshStandardMaterial({ ...repeter(tex, cote / 1.2), color: teinte, roughness: etat === 'inonde' ? 0.35 : humide ? 0.8 : 0.97 });
  }, [etat, fumure, cote]);
  const places = useMemo(() => poquets(graine), [graine]);
  const granules = useMemo(() => {
    if (fumure !== 'engrais') return null;
    const r = alea(graine + 50);
    const g = [];
    for (const [x, z] of places)
      for (let k = 0; k < 7; k++) {
        const a = r() * Math.PI * 2;
        const d = 0.02 + r() * 0.04;
        g.push(new THREE.SphereGeometry(0.0055 + r() * 0.002, 6, 4).translate(x + Math.cos(a) * d, 0.084, z + Math.sin(a) * d));
      }
    return mergeSimple(g);
  }, [fumure, places, graine]);
  return (
    <group>
      <mesh geometry={geo} material={mat} receiveShadow castShadow />
      {/* Cuvettes des poquets, plus sombres (sol travaillé). */}
      {places.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.083, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[0.09, 20]} />
          <meshStandardMaterial color={etat === 'sec' ? '#b99b6c' : fumure === 'compost' ? '#3e2c1e' : '#9f8360'} roughness={0.95} transparent opacity={0.55} depthWrite={false} />
        </mesh>
      ))}
      {granules && (
        <mesh geometry={granules} receiveShadow>
          <meshStandardMaterial color="#f1efe6" roughness={0.5} />
        </mesh>
      )}
      {etat === 'inonde' && (
        <mesh position={[0, 0.088, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[cote * 0.92, cote * 0.92]} />
          <meshPhysicalMaterial color="#6f6248" roughness={0.06} transparent opacity={0.72} metalness={0.1} clearcoat={1} />
        </mesh>
      )}
    </group>
  );
}

/** Petit tas de compost (au coin de la parcelle). */
export function TasCompost({ rayon = 0.28, ...props }) {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(rayon, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2);
    g.scale(1, 0.55, 1);
    return bosseler(g, 0.05, 3, 4);
  }, [rayon]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('terreau'), 0.8), roughness: 0.95 }), []);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow {...props} />;
}

/** Sac tissé (semences, engrais) avec étiquette peinte. */
export function Sac({ texte = 'SEMENCES', couleur = '#f2ede0', bande = '#2f7d3a', ...props }) {
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.12, 0.13, 0.36, 20, 6);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      const k = 1 - Math.pow(Math.abs(y) / 0.18, 3) * 0.25;
      p.setX(i, p.getX(i) * k * 1.15);
      p.setZ(i, p.getZ(i) * k * 0.72);
    }
    g.computeVertexNormals();
    g.translate(0, 0.18, 0);
    return g;
  }, []);
  const map = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = couleur;
    x.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 256; i += 3) {
      x.fillStyle = `rgba(0,0,0,${0.03 + (i % 6 ? 0 : 0.03)})`;
      x.fillRect(i, 0, 1, 128);
    }
    x.fillStyle = bande;
    x.fillRect(0, 30, 256, 46);
    x.fillStyle = '#ffffff';
    x.font = 'bold 26px sans-serif';
    x.textAlign = 'center';
    x.fillText(texte, 64, 62);
    x.fillText(texte, 192, 62);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [texte, couleur, bande]);
  return (
    <mesh geometry={geo} castShadow receiveShadow {...props}>
      <meshStandardMaterial map={map} roughness={0.9} />
    </mesh>
  );
}

// ——— Eau : goutte-à-goutte, arrosoir ——————————————————————————————————————————————————————

/**
 * Goutte-à-goutte : fût bleu sur un support métallique (côté -x de la parcelle), conduite
 * principale et trois gaines noires le long des rangs, une goutte qui tombe à chaque poquet.
 */
export function GoutteAGoutte({ cote = 1.8, graine = 1, actif = true }) {
  const places = useMemo(() => poquets(graine), [graine]);
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 2), color: '#8a8f94', metalness: 0.6, roughness: 0.45 }), []);
  const gaine = useMemo(() => new THREE.MeshStandardMaterial({ color: '#16181a', roughness: 0.45 }), []);
  const xFut = -cote / 2 - 0.32;
  const rangs = [-0.58, 0, 0.58];
  return (
    <group>
      {/* Support et fût de 200 L */}
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([a, b], i) => (
        <mesh key={i} position={[xFut + a * 0.2, 0.45, b * 0.2]} material={metal} castShadow>
          <boxGeometry args={[0.03, 0.9, 0.03]} />
        </mesh>
      ))}
      <mesh position={[xFut, 0.9, 0]} material={metal} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.03, 0.46]} />
      </mesh>
      <mesh position={[xFut, 1.21, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.6, 28]} />
        <meshStandardMaterial color="#1f5fae" roughness={0.42} metalness={0.05} />
      </mesh>
      {[1.0, 1.42].map((y) => (
        <mesh key={y} position={[xFut, y, 0]}>
          <torusGeometry args={[0.202, 0.008, 6, 32]} />
          <meshStandardMaterial color="#184d8f" roughness={0.5} />
        </mesh>
      ))}
      {/* Descente et conduite principale le long du bord */}
      <mesh position={[xFut, 0.47, 0]} material={gaine}>
        <cylinderGeometry args={[0.012, 0.012, 0.86, 8]} />
      </mesh>
      <mesh position={[(xFut - cote / 2 + 0.06) / 2, 0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={gaine}>
        <cylinderGeometry args={[0.012, 0.012, Math.abs(xFut + cote / 2 - 0.06), 8]} />
      </mesh>
      <mesh position={[-cote / 2 + 0.06, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} material={gaine}>
        <cylinderGeometry args={[0.012, 0.012, cote * 0.8, 8]} />
      </mesh>
      {rangs.map((z) => (
        <mesh key={z} position={[0, 0.092, z]} rotation={[0, 0, Math.PI / 2]} material={gaine} castShadow>
          <cylinderGeometry args={[0.008, 0.008, cote - 0.1, 8]} />
        </mesh>
      ))}
      {places.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.096, rangs[i % 3]]} material={gaine}>
          <boxGeometry args={[0.03, 0.014, 0.02]} />
        </mesh>
      ))}
      {actif && (
        <Particules
          nombre={18}
          taille={0.022}
          couleur="#bfe0ff"
          opacite={0.85}
          init={(i, p, r) => {
            const k = i % 9;
            p.x = places[k][0] + 0.012;
            p.z = rangs[k % 3];
            p.y = 0.095;
            p.vy = 0;
            p.age = -r() * 1.2;
            p.vie = 0.55;
          }}
          maj={(p, dt) => {
            p.age += dt;
            if (p.age < 0) return true;
            p.vy -= 3 * dt;
            p.y += p.vy * dt;
            return p.y > 0.083;
          }}
        />
      )}
    </group>
  );
}

/** Arrosoir en tôle galvanisée (pomme d'arrosage vers +x). `verse` : penché, avec le jet. */
export function Arrosoir({ verse = false, debit = 1, ...props }) {
  const { anime } = useAmbiance();
  const geos = useMemo(() => {
    const cuve = new THREE.CylinderGeometry(0.11, 0.12, 0.26, 28, 1, false);
    cuve.translate(0, 0.13, 0);
    const bec = tube([[0.08, 0.05, 0], [0.22, 0.2, 0], [0.33, 0.33, 0]], 0.018, 0.011, 10, 10);
    const pomme = new THREE.CylinderGeometry(0.035, 0.014, 0.05, 18);
    pomme.rotateZ(-Math.PI / 2.6);
    pomme.translate(0.35, 0.345, 0);
    const anse = new THREE.TorusGeometry(0.1, 0.012, 8, 24, Math.PI);
    anse.translate(-0.01, 0.26, 0);
    return { cuve, bec, pomme, anse };
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 2, 1), color: '#b5bbbf', metalness: 0.75, roughness: 0.35 }), []);
  const groupe = useRef();
  useFrame(() => {
    if (!groupe.current) return;
    const cible = verse ? -0.55 + (anime ? Math.sin(TEMPS.value * 1.5) * 0.05 : 0) : 0;
    groupe.current.rotation.z += (cible - groupe.current.rotation.z) * 0.1;
  });
  return (
    <group {...props}>
      <group ref={groupe}>
        <mesh geometry={geos.cuve} material={mat} castShadow receiveShadow />
        <mesh geometry={geos.bec} material={mat} castShadow />
        <mesh geometry={geos.pomme} material={mat} />
        <mesh geometry={geos.anse} material={mat} castShadow />
      </group>
      {verse && anime && (
        <Particules
          nombre={Math.round(40 * debit)}
          taille={0.02}
          couleur="#cfe6ff"
          opacite={0.75}
          init={(i, p, r) => {
            p.x = 0.43 + (r() - 0.5) * 0.03;
            p.y = 0.2;
            p.z = (r() - 0.5) * 0.04;
            p.vx = 0.35 + r() * 0.2;
            p.vy = -0.2;
            p.vz = (r() - 0.5) * 0.25;
            p.age = -r() * 0.6;
          }}
          maj={(p, dt) => {
            p.age += dt;
            if (p.age < 0) return true;
            p.vy -= 4 * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
            return p.y > -0.12;
          }}
        />
      )}
    </group>
  );
}

// ——— Ombrière, jalon, panneau ——————————————————————————————————————————————————————————————

/** Ombrière : quatre poteaux de bois et un filet d'ombrage vert tendu au-dessus de la parcelle. */
export function Ombriere({ cote = 1.8, hauteur = 2.7 }) {
  const filet = useMemo(() => {
    const t = repeter(filetOmbrage(), 3, 3);
    return new THREE.MeshStandardMaterial({ ...t, alphaMap: undefined, transparent: true, side: THREE.DoubleSide, roughness: 0.85, depthWrite: false });
  }, []);
  const poteau = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.3, 2), roughness: 0.9 }), []);
  const d = cote / 2 + 0.08;
  return (
    <group>
      {[
        [-d, -d],
        [d, -d],
        [-d, d],
        [d, d],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, hauteur / 2, z]} material={poteau} castShadow>
          <cylinderGeometry args={[0.035, 0.045, hauteur, 8]} />
        </mesh>
      ))}
      <mesh position={[0, hauteur, 0]} rotation={[-Math.PI / 2, 0, 0]} material={filet} castShadow receiveShadow>
        <planeGeometry args={[cote + 0.3, cote + 0.3, 8, 8]} />
      </mesh>
    </group>
  );
}

function texteToile(lignes, { largeur = 256, hauteur = 128, fond = '#f4efe2', encre = '#2a2118', taille = 30, bord = '#6b4f2e' } = {}) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = largeur;
  c.height = hauteur;
  const x = c.getContext('2d');
  x.fillStyle = fond;
  x.fillRect(0, 0, largeur, hauteur);
  x.strokeStyle = bord;
  x.lineWidth = 8;
  x.strokeRect(4, 4, largeur - 8, hauteur - 8);
  x.fillStyle = encre;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  lignes.forEach((l, i) => {
    const t = i === 0 ? taille : Math.round(taille * 0.62);
    x.font = `${i === 0 ? 'bold ' : ''}${t}px sans-serif`;
    const y = hauteur / 2 + (i - (lignes.length - 1) / 2) * (taille * 0.82);
    x.fillText(l, largeur / 2, y, largeur - 20);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Panneau en bois planté (texte sur deux ou trois lignes). */
export function Panneau({ lignes = ['A'], couleur = '#f4efe2', largeur = 0.5, ...props }) {
  const map = useMemo(() => texteToile(lignes, { fond: couleur, largeur: 320, hauteur: 160, taille: 44 }), [lignes, couleur]);
  useEffect(() => () => map?.dispose(), [map]);
  const poteau = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.3, 1.5), roughness: 0.9 }), []);
  const h = largeur / 2;
  return (
    <group {...props}>
      <mesh position={[0, 0.3, -0.012]} material={poteau} castShadow>
        <boxGeometry args={[0.04, 0.6, 0.03]} />
      </mesh>
      <mesh position={[0, 0.55 + h / 2, 0]} castShadow>
        <boxGeometry args={[largeur, h, 0.018]} />
        <meshStandardMaterial attach="material-0" color="#6b4f2e" />
        <meshStandardMaterial attach="material-1" color="#6b4f2e" />
        <meshStandardMaterial attach="material-2" color="#6b4f2e" />
        <meshStandardMaterial attach="material-3" color="#6b4f2e" />
        <meshStandardMaterial attach="material-4" map={map} roughness={0.85} />
        <meshStandardMaterial attach="material-5" color="#6b4f2e" />
      </mesh>
    </group>
  );
}

let texJalon = null;
function textureJalon() {
  if (texJalon || typeof document === 'undefined') return texJalon;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 1536;
  const x = c.getContext('2d');
  // 300 cm sur 1536 px : 5,12 px par cm ; bandes rouges et blanches de 10 cm.
  for (let cm = 0; cm < 300; cm += 10) {
    x.fillStyle = (cm / 10) % 2 ? '#f6f3ea' : '#c8261e';
    x.fillRect(0, 1536 - (cm + 10) * 5.12, 64, 10 * 5.12);
  }
  x.fillStyle = '#111';
  for (let cm = 0; cm <= 300; cm += 2) {
    const y = 1536 - cm * 5.12;
    x.fillRect(0, y - 1, cm % 10 === 0 ? 30 : 14, 2);
  }
  x.font = 'bold 22px sans-serif';
  for (let cm = 50; cm < 300; cm += 50) {
    const y = 1536 - cm * 5.12;
    x.fillStyle = '#f6f3ea';
    x.fillRect(30, y - 14, 34, 26);
    x.fillStyle = '#111';
    x.fillText(String(cm), 31, y + 8);
  }
  texJalon = new THREE.CanvasTexture(c);
  texJalon.colorSpace = THREE.SRGBColorSpace;
  texJalon.anisotropy = 4;
  return texJalon;
}

/** Jalon gradué de 3 m (bandes de 10 cm) avec un curseur orange à la hauteur lue (cm). */
export function Jalon({ lecture = null, ...props }) {
  const map = useMemo(() => textureJalon(), []);
  const curseur = useRef();
  useFrame(() => {
    if (!curseur.current) return;
    const y = Math.max(0.02, (lecture ?? 0) / 100);
    curseur.current.position.y += (y - curseur.current.position.y) * 0.12;
    curseur.current.visible = lecture != null && lecture > 0;
  });
  return (
    <group {...props}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[0.035, 3, 0.035]} />
        <meshStandardMaterial map={map} roughness={0.6} />
      </mesh>
      <group ref={curseur} position={[0, 0.02, 0]}>
        <mesh>
          <boxGeometry args={[0.06, 0.018, 0.06]} />
          <meshStandardMaterial color="#ff8a00" emissive="#ff6a00" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.004, 0.004, 0.22, 6]} />
          <meshStandardMaterial color="#ff8a00" />
        </mesh>
      </group>
    </group>
  );
}

// ——— Moutons ——————————————————————————————————————————————————————————————————————————————

const ROBES = {
  touabire: { corps: '#ece5d6', tete: '#e6dcc8', taches: null },
  'tete-brune': { corps: '#e9e1d0', tete: '#6f4325', taches: null },
  pie: { corps: '#eee8db', tete: '#eee8db', taches: '#2a2420' },
};

/**
 * Jeune bélier d'embouche (type sahélien : haut sur pattes, poil ras, oreilles tombantes, longue
 * queue fine). Tête vers +x. `embonpoint` de 0 (maigre) à 1 (bien engraissé) ; `anim` : 'mange'
 * (tête dans la mangeoire), 'broute' (cherche l'herbe au sol), 'rumine' (couché debout, mâche).
 */
function MoutonSimple({ embonpoint = 0.4, robe = 'touabire', cornes = false, anim = 'rumine', phase = 0, ...props }) {
  const { anime } = useAmbiance();
  const e = Math.round(Math.max(0, Math.min(1, embonpoint)) * 20) / 20;
  const geos = useMemo(() => {
    const R = ROBES[robe] ?? ROBES.touabire;
    const cCorps = new THREE.Color(R.corps);
    const cTete = new THREE.Color(R.tete);
    const cTache = R.taches ? new THREE.Color(R.taches) : null;
    const larg = 0.8 + 0.4 * e;
    const haut = 0.9 + 0.18 * e;
    const tronc = corps({
      points: [
        [-0.37, 0.5, 0],
        [-0.3, 0.525, 0],
        [-0.18, 0.54, 0],
        [-0.02, 0.54, 0],
        [0.14, 0.548, 0],
        [0.24, 0.556, 0],
        [0.29, 0.572, 0],
      ],
      rayons: profil([
        [0, 0.01, 0.01],
        [0.02, 0.055, 0.065],
        [0.06, 0.088, 0.1],
        [0.2, 0.112 * larg, 0.135 * haut],
        [0.5, 0.13 * larg, 0.158 * haut],
        [0.78, 0.118 * larg, 0.15 * haut],
        [0.9, 0.1, 0.128],
        [0.96, 0.085, 0.105],
        [0.99, 0.05, 0.06],
        [1, 0.01, 0.01],
      ]),
      segments: 44,
      radial: 26,
      forme: (a) => 1 - 0.08 * Math.max(0, -Math.sin(a)),
    });
    // Queue (pivot à sa base, en coordonnées locales).
    const queue = tube([[0, 0, 0], [-0.05, -0.12, 0], [-0.055, -0.27, 0.01]], 0.026, 0.012, 8, 10);
    teinter(queue, R.corps);
    const pattes = [];
    for (const [x, z, av] of [
      [0.2, 0.055, 1],
      [0.2, -0.055, 1],
      [-0.23, 0.06, 0],
      [-0.23, -0.06, 0],
    ]) {
      const genou = av ? [x + 0.005, 0.2, z] : [x - 0.035, 0.25, z];
      pattes.push(tube([[x, 0.48, z], genou, [x + 0.01, 0.03, z]], av ? 0.034 : 0.04, 0.015, 8, 12));
    }
    const sabots = [];
    for (const [x, z] of [
      [0.21, 0.055],
      [0.21, -0.055],
      [-0.22, 0.06],
      [-0.22, -0.06],
    ])
      sabots.push(new THREE.CylinderGeometry(0.016, 0.02, 0.035, 10).translate(x, 0.018, z));
    const corpsGeo = mergeSimple([tronc, ...pattes]);
    peindre(corpsGeo, (x, y, z) => {
      C.copy(cCorps);
      if (y < 0.26) C.lerp(new THREE.Color('#cbbda5'), lisse(0.26, 0.05, y) * 0.6);
      if (cTache) {
        const n = fbm3(x * 5 + phase, y * 5, z * 5);
        if (n > 0.12) C.lerp(cTache, lisse(0.12, 0.2, n));
      }
      return C;
    });
    // Cou + tête (pivot à la base du cou, en coordonnées locales).
    const cou = corps({
      points: [
        [0, 0, 0],
        [0.06, 0.12, 0],
        [0.1, 0.22, 0],
      ],
      rayons: profil([
        [0, 0.07 * larg, 0.085],
        [0.55, 0.06, 0.07],
        [1, 0.052, 0.058],
      ]),
      segments: 14,
      radial: 16,
      haut: [-1, 0.3, 0],
    });
    const tete = corps({
      points: [
        [0.06, 0.25, 0],
        [0.14, 0.27, 0],
        [0.24, 0.225, 0],
        [0.32, 0.15, 0],
      ],
      rayons: profil([
        [0, 0.025, 0.025],
        [0.12, 0.058, 0.068],
        [0.5, 0.054, 0.066],
        [0.85, 0.036, 0.044],
        [1, 0.01, 0.01],
      ]),
      segments: 22,
      radial: 16,
      haut: [0.3, 1, 0],
    });
    const teteGeo = mergeSimple([cou, tete]);
    peindre(teteGeo, (x, y, z) => {
      C.copy(cCorps).lerp(cTete, lisse(0.02, 0.09, x));
      if (x > 0.28) C.lerp(new THREE.Color('#3a2c26'), lisse(0.28, 0.32, x) * 0.7); // museau
      if (cTache) {
        const n = fbm3(x * 6 + phase + 3, y * 6, z * 6);
        if (n > 0.15) C.lerp(cTache, lisse(0.15, 0.22, n));
      }
      return C;
    });
    const oreilles = mergeSimple(
      [1, -1].map((s) => {
        const g = feuille({ longueur: 0.15, largeur: 0.065, forme: 'ovale', courbure: 0.18, pli: 0.3, segL: 6, segW: 3 });
        g.rotateX(s * 1.35);
        g.rotateZ(-0.45);
        g.rotateY(s * -0.35);
        g.translate(0.12, 0.28, 0.055 * s);
        return g;
      }),
    );
    teinter(oreilles, R.tete);
    let cornesGeo = null;
    if (cornes)
      cornesGeo = mergeSimple(
        [1, -1].map((s) =>
          tube(
            [
              [0.11, 0.3, 0.035 * s],
              [0.06, 0.34, 0.08 * s],
              [0.0, 0.3, 0.115 * s],
              [0.02, 0.23, 0.125 * s],
              [0.08, 0.22, 0.115 * s],
            ],
            0.02,
            0.006,
            8,
            16,
          ),
        ),
      );
    return { corpsGeo, queue, sabots: mergeSimple(sabots), teteGeo, oreilles, cornesGeo };
  }, [e, robe, cornes, phase]);
  useEffect(
    () => () => {
      for (const g of Object.values(geos)) g?.dispose();
    },
    [geos],
  );
  const mats = useMemo(() => {
    const p = repeter(pelage(), 3, 3);
    return {
      poil: new THREE.MeshStandardMaterial({ vertexColors: true, normalMap: p.normalMap, normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.95 }),
      oreille: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }),
      sabot: new THREE.MeshStandardMaterial({ color: '#2d2621', roughness: 0.55 }),
      corne: new THREE.MeshStandardMaterial({ color: '#b9a88a', roughness: 0.6 }),
      oeil: new THREE.MeshPhysicalMaterial({ color: '#1d150e', roughness: 0.05, clearcoat: 1 }),
    };
  }, []);
  const cou = useRef();
  const queue = useRef();
  const corpsRef = useRef();
  useFrame(() => {
    if (!cou.current) return;
    const t = TEMPS.value + phase * 3.1;
    const baisse = anim === 'mange' ? 0.95 : anim === 'broute' ? 1.25 : 0.05;
    let r = -baisse;
    if (anime) {
      if (anim === 'mange') r += Math.sin(t * 5) * 0.06 + (Math.sin(t * 0.37) > 0.85 ? 0.7 : 0);
      else if (anim === 'broute') r += Math.max(0, Math.sin(t * 0.8)) * 0.25 + Math.sin(t * 6) * 0.03;
      else r += Math.sin(t * 7) * 0.02 + Math.sin(t * 0.3) * 0.08;
    }
    cou.current.rotation.z = r;
    if (queue.current) queue.current.rotation.x = anime ? Math.sin(t * 3.2) * 0.25 * (Math.sin(t * 0.5) > 0.3 ? 1 : 0.2) : 0;
    if (corpsRef.current) corpsRef.current.scale.y = anime ? 1 + Math.sin(t * 1.6) * 0.008 : 1;
  });
  return (
    <group {...props}>
      <group ref={corpsRef}>
        <mesh geometry={geos.corpsGeo} material={mats.poil} castShadow receiveShadow />
      </group>
      <mesh geometry={geos.sabots} material={mats.sabot} />
      <group ref={queue} position={[-0.355, 0.515, 0]}>
        <mesh geometry={geos.queue} material={mats.poil} castShadow />
      </group>
      <group ref={cou} position={[0.24, 0.585, 0]}>
        <mesh geometry={geos.teteGeo} material={mats.poil} castShadow />
        <mesh geometry={geos.oreilles} material={mats.oreille} castShadow />
        {geos.cornesGeo && <mesh geometry={geos.cornesGeo} material={mats.corne} castShadow />}
        {[1, -1].map((s) => (
          <mesh key={s} position={[0.175, 0.275, 0.052 * s]} material={mats.oeil}>
            <sphereGeometry args={[0.011, 12, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Corne spiralée de bélier (anneaux de croissance en relief), de la base vers la pointe. */
function geoCorne(s) {
  // Spirale dans le plan (x, y) : la corne part vers le haut et l'arrière, descend derrière
  // l'oreille puis revient vers l'avant, en s'écartant de la tête (z) et en s'amincissant.
  const pts = [];
  const p0 = new THREE.Vector3();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const phi = 1.25 + t * Math.PI * 2 * 1.05;
    const R = 0.062 * (1 - 0.3 * t);
    const p = new THREE.Vector3(-0.012 + Math.cos(phi) * R, -0.04 + Math.sin(phi) * R, s * (0.085 * t + 0.015 * Math.sin(t * Math.PI)));
    if (i === 0) p0.copy(p);
    pts.push(p.sub(p0));
  }
  const courbe = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(courbe, 60, 1, 12, false);
  const p = g.attributes.position;
  const P = new THREE.Vector3();
  const Q = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const j = Math.floor(i / 13);
    const t = j / 60;
    courbe.getPointAt(Math.min(1, t), Q);
    P.fromBufferAttribute(p, i).sub(Q);
    const r = 0.022 * (1 - 0.78 * t) * (1 + 0.07 * Math.max(0, Math.sin(t * 80)));
    P.normalize().multiplyScalar(r).add(Q);
    p.setXYZ(i, P.x, P.y, P.z);
  }
  g.computeVertexNormals();
  return g;
}

function robeMouton(robe, phase) {
  const R = ROBES[robe] ?? ROBES.touabire;
  const cCorps = new THREE.Color(R.corps);
  const cTete = new THREE.Color(R.tete);
  const cTache = R.taches ? new THREE.Color(R.taches) : null;
  const cPattes = new THREE.Color('#c9bba2');
  const cCreme = new THREE.Color(R.taches ? R.corps : '#e6d6b8');
  const cGris = new THREE.Color('#b9b1a4');
  const cBase = new THREE.Color();
  return (x, y, z, b) => {
    const poil = Math.min(b[0], b[1], b[2]) ** 6;
    C.copy(cCorps);
    C.lerp(cCreme, lisse(0.5, 0.68, y) * 0.35);
    C.lerp(cGris, lisse(0.5, 0.4, y) * lisse(-0.2, 0.0, -Math.abs(z)) * 0.25);
    // Tête (et haut de l'encolure) d'une autre couleur pour la robe « tête brune ».
    C.lerp(cTete, lisse(0.27, 0.33, x + (y - 0.7) * 0.35) * lisse(0.55, 0.62, y));
    C.lerp(cPattes, lisse(0.3, 0.06, y) * 0.55);
    C.multiplyScalar(0.95 + 0.07 * fbm3(x * 30, y * 30, z * 30));
    if (cTache) {
      const n = fbm3(x * 6 + phase, y * 6, z * 6);
      if (n > 0.1) C.lerp(cTache, lisse(0.1, 0.17, n));
    }
    cBase.setRGB(b[0], b[1], b[2], THREE.SRGBColorSpace);
    return C.lerp(cBase, 1 - poil);
  };
}

/** Mouton sculpté (peau continue chargée de public/modeles/animaux/mouton.bin). */
function moutonSculpte(donnees, { embonpoint, robe, cornes, phase }) {
  const oss = new Ossature();
  oss.os('corps', null, OS_MOUTON.corps);
  oss.os('cou', 'corps', OS_MOUTON.cou);
  oss.os('tete', 'cou', OS_MOUTON.tete);
  oss.os('q1', 'corps', OS_MOUTON.q1);
  oss.os('q2', 'q1', OS_MOUTON.q2);
  oss.finir();
  const geo = lierOs(donnees, (n) => oss.i(n));
  // Embonpoint : le ventre, les flancs et la croupe s'arrondissent (repère du fichier : 0,4).
  const d = (embonpoint - 0.4) * 0.034;
  if (Math.abs(d) > 1e-4) {
    const p = geo.attributes.position.clone();
    const n = geo.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const m = lisse(0.4, 0.5, y) * lisse(0.29, 0.2, x) * lisse(-0.37, -0.28, x) * (y < 0.66 ? 1 : lisse(0.7, 0.62, y));
      if (m <= 0) continue;
      p.setXYZ(i, x + n.getX(i) * d * m * 0.5, y + n.getY(i) * d * m, p.getZ(i) + n.getZ(i) * d * m);
    }
    geo.setAttribute('position', p);
  }
  recolorer(geo, donnees, robeMouton(robe, phase));
  const poil = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.82, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color('#fff6e6') });
  const groupe = new THREE.Group();
  groupe.add(oss.liste[0]);
  const peau = oss.peau(geo, poil);
  groupe.add(peau);
  const R = ROBES[robe] ?? ROBES.touabire;
  const oreille = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const tete = oss.par.tete;
  const [tx, ty] = OS_MOUTON.tete;
  for (const s of [1, -1]) {
    const g = geoOreille({ longueur: 0.14, rayon: 0.032, robe: R.tete, bord: R.tete, creux: '#c79a90' });
    g.rotateZ(0.5);
    g.rotateX(s * (Math.PI / 2 + 0.95));
    g.rotateY(-s * 0.25);
    g.translate(0.335 - tx, 0.845 - ty, 0.04 * s);
    const m = new THREE.Mesh(g, oreille);
    m.castShadow = true;
    tete.add(m);
  }
  const oeil = new THREE.MeshPhysicalMaterial({ color: '#3b2a12', roughness: 0.05, clearcoat: 1 });
  for (const s of [1, -1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.0105, 14, 10), oeil);
    e.position.set(0.374 - tx, 0.811 - ty, 0.047 * s);
    e.scale.set(1.15, 0.9, 0.8);
    tete.add(e);
  }
  const corne = new THREE.MeshStandardMaterial({ color: '#a8977a', roughness: 0.6 });
  if (cornes)
    for (const s of [1, -1]) {
      const m = new THREE.Mesh(geoCorne(s), corne);
      m.position.set(0.33 - tx, 0.865 - ty, 0.03 * s);
      m.castShadow = true;
      tete.add(m);
    }
  return { groupe, os: oss.par, materiaux: [poil, oreille, oeil, corne] };
}

/**
 * Jeune bélier d'embouche (type sahélien : haut sur pattes, poil ras, oreilles tombantes, longue
 * queue fine). Tête vers +x. `embonpoint` de 0 (maigre) à 1 (bien engraissé) ; `anim` : 'mange'
 * (tête dans la mangeoire), 'broute' (cherche l'herbe au sol), 'rumine' (debout, mâche).
 */
export function Mouton({ embonpoint = 0.4, robe = 'touabire', cornes = false, anim = 'rumine', phase = 0, detail = 'proche', ...props }) {
  const { anime } = useAmbiance();
  const { donnees, erreur } = useAnimal(detail === 'loin' ? 'mouton-loin' : 'mouton');
  const e = Math.round(Math.max(0, Math.min(1, embonpoint)) * 20) / 20;
  const modele = useMemo(() => (donnees ? moutonSculpte(donnees, { embonpoint: e, robe, cornes, phase }) : null), [donnees, e, robe, cornes, phase]);
  useEffect(
    () => () => {
      modele?.groupe.traverse((o) => o.isMesh && o.geometry.dispose());
      modele?.materiaux.forEach((m) => m.dispose());
    },
    [modele],
  );
  useFrame(() => {
    if (!modele) return;
    const os = modele.os;
    const t = TEMPS.value + phase * 3.1;
    const baisse = anim === 'mange' ? 0.95 : anim === 'broute' ? 1.25 : 0.05;
    let r = -baisse;
    if (anime) {
      if (anim === 'mange') r += Math.sin(t * 5) * 0.06 + (Math.sin(t * 0.37) > 0.85 ? 0.7 : 0);
      else if (anim === 'broute') r += Math.max(0, Math.sin(t * 0.8)) * 0.25 + Math.sin(t * 6) * 0.03;
      else r += Math.sin(t * 0.3) * 0.08;
    }
    os.cou.rotation.z = r;
    os.tete.rotation.z = anim === 'rumine' && anime ? Math.sin(t * 7) * 0.025 : 0;
    os.tete.rotation.y = anim === 'rumine' && anime ? Math.sin(t * 0.21) * 0.15 : 0;
    os.q1.rotation.x = anime ? Math.sin(t * 3.2) * 0.22 * (Math.sin(t * 0.5) > 0.3 ? 1 : 0.2) : 0;
    os.q2.rotation.x = os.q1.rotation.x * 0.6;
  });
  if (erreur) return <MoutonSimple embonpoint={embonpoint} robe={robe} cornes={cornes} anim={anim} phase={phase} {...props} />;
  if (!modele) return null;
  return <primitive object={modele.groupe} {...props} />;
}

// ——— Enclos : mangeoire, abreuvoir, abri, clôture ———————————————————————————————————————————

/** Mangeoire en bois sur pieds ; `contenu` : 'vide', 'fane' ou 'ration' (fane, son, tourteau, pierre à lécher). */
export function Mangeoire({ contenu = 'fane', longueur = 0.9, ...props }) {
  const planche = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('fonce'), 1.5, 0.3), roughness: 0.85 }), []);
  const tas = useMemo(() => {
    if (contenu === 'vide') return null;
    const g = new THREE.SphereGeometry(0.5, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    g.scale(longueur * 0.85, contenu === 'ration' ? 0.11 : 0.14, 0.26);
    return bosseler(g, 0.015, 9, 3);
  }, [contenu, longueur]);
  const matTas = useMemo(() => (contenu === 'vide' ? null : new THREE.MeshStandardMaterial({ ...repeter(fane(contenu === 'ration'), 2, 1), roughness: 0.92 })), [contenu]);
  return (
    <group {...props}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(s * longueur) / 2.3, 0.12, 0]} material={planche} castShadow>
          <boxGeometry args={[0.05, 0.24, 0.32]} />
        </mesh>
      ))}
      <mesh position={[0, 0.25, 0]} material={planche} castShadow receiveShadow>
        <boxGeometry args={[longueur, 0.03, 0.3]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={`c${s}`} position={[0, 0.31, s * 0.15]} rotation={[s * 0.25, 0, 0]} material={planche} castShadow>
          <boxGeometry args={[longueur, 0.14, 0.025]} />
        </mesh>
      ))}
      {tas && <mesh geometry={tas} material={matTas} position={[0, 0.265, 0]} castShadow receiveShadow />}
      {contenu === 'ration' && (
        <mesh position={[longueur / 2 - 0.1, 0.3, 0.02]} rotation={[0, 0.3, 0]} castShadow>
          <boxGeometry args={[0.1, 0.06, 0.1]} />
          <meshStandardMaterial color="#e7c9c2" roughness={0.6} />
        </mesh>
      )}
    </group>
  );
}

/** Abreuvoir : demi-fût posé au sol ; `plein` de 0 à 1. */
export function Abreuvoir({ plein = 1, ...props }) {
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.22, 0.22, 0.6, 28, 1, true, 0, Math.PI);
    g.rotateZ(Math.PI / 2);
    g.rotateX(Math.PI / 2);
    return g;
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} position={[0, 0.22, 0]} rotation={[Math.PI, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#2c5e9e" roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      {plein > 0.02 && (
        <mesh position={[0, 0.22 - 0.2 * (1 - plein) - 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.58, 2 * Math.sqrt(Math.max(0, 0.22 ** 2 - (0.2 * (1 - plein) + 0.02) ** 2))]} />
          <meshPhysicalMaterial color="#5d8fb0" roughness={0.05} transparent opacity={0.78} clearcoat={1} />
        </mesh>
      )}
    </group>
  );
}

/** Abri : quatre poteaux et un toit de tôle ondulée incliné. */
export function AbriTole({ largeur = 1.4, profondeur = 0.9, hauteur = 1.35, ...props }) {
  const tex = useMemo(() => repeter(tole(), largeur * 2, profondeur), [largeur, profondeur]);
  const poteau = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.3, 2), roughness: 0.9 }), []);
  const toit = useMemo(() => {
    const g = new THREE.PlaneGeometry(largeur + 0.2, profondeur + 0.2, 48, 4);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 60) * 0.008);
    g.computeVertexNormals();
    return g;
  }, [largeur, profondeur]);
  return (
    <group {...props}>
      {[
        [-1, -1, 0.12],
        [1, -1, 0.12],
        [-1, 1, -0.12],
        [1, 1, -0.12],
      ].map(([a, b, dh], i) => (
        <mesh key={i} position={[(a * largeur) / 2, (hauteur + dh) / 2, (b * profondeur) / 2]} material={poteau} castShadow>
          <cylinderGeometry args={[0.03, 0.04, hauteur + dh, 7]} />
        </mesh>
      ))}
      <mesh geometry={toit} position={[0, hauteur, 0]} rotation={[-Math.PI / 2 + 0.26, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...tex} metalness={0.55} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * Clôture d'enclos (largeur × profondeur) : poteaux de bois et trois perches ; le côté du fond
 * (-z) est une palissade en tiges de mil (crinting).
 */
export function Cloture({ largeur = 2, profondeur = 1.9, hauteur = 0.85, plein = 'fond', ouverture = null }) {
  const poteau = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 0.3, 1.5), roughness: 0.9 }), []);
  const crin = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(crinting(), Math.max(largeur, profondeur) / 1.2, 1), roughness: 0.9, side: THREE.DoubleSide }), [largeur, profondeur]);
  const x = largeur / 2;
  const z = profondeur / 2;
  const cotes = [
    ['avant', [-x, z], [x, z]],
    ['droite', [x, -z], [x, z]],
    ['gauche', [-x, -z], [-x, z]],
    ['fond', [-x, -z], [x, -z]],
  ].filter(([nom]) => nom !== plein);
  const poteaux = [];
  for (const [, a, b] of cotes) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round(L / 0.65));
    for (let k = 0; k <= n; k++) poteaux.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
  }
  return (
    <group>
      {poteaux.map(([px, pz], i) => (
        <mesh key={i} position={[px, hauteur / 2 + 0.03, pz]} material={poteau} castShadow>
          <cylinderGeometry args={[0.025, 0.032, hauteur + 0.06, 6]} />
        </mesh>
      ))}
      {cotes.map(([nom, a, b]) =>
        [0.28, 0.55, 0.82].map((k) => {
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (ouverture === nom && k < 0.6) return null;
          return (
            <mesh key={`${nom}${k}`} position={[(a[0] + b[0]) / 2, hauteur * k, (a[1] + b[1]) / 2]} rotation={[0, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.PI / 2]} material={poteau} castShadow>
              <cylinderGeometry args={[0.018, 0.018, L, 6]} />
            </mesh>
          );
        }),
      )}
      {plein === 'fond' && (
        <mesh position={[0, 0.55, -z]} material={crin} castShadow receiveShadow>
          <planeGeometry args={[largeur, 1.1]} />
        </mesh>
      )}
      {(plein === 'gauche' || plein === 'droite') && (
        <mesh position={[plein === 'gauche' ? -x : x, 0.55, 0]} rotation={[0, Math.PI / 2, 0]} material={crin} castShadow receiveShadow>
          <planeGeometry args={[profondeur, 1.1]} />
        </mesh>
      )}
    </group>
  );
}

// ——— Pesées ———————————————————————————————————————————————————————————————————————————————

/** Texture d'un petit écran à chiffres lumineux. */
export function useAfficheur(texte, { largeur = 256, hauteur = 96, couleur = '#7dff9a' } = {}) {
  const tex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = largeur;
    c.height = hauteur;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [largeur, hauteur]);
  useEffect(() => {
    if (!tex) return;
    const x = tex.image.getContext('2d');
    x.fillStyle = '#0d1a12';
    x.fillRect(0, 0, largeur, hauteur);
    x.fillStyle = couleur;
    x.font = `bold ${Math.round(hauteur * 0.5)}px monospace`;
    x.textAlign = 'right';
    x.textBaseline = 'middle';
    x.fillText(texte, largeur - 14, hauteur / 2 + 2);
    tex.needsUpdate = true;
  }, [tex, texte, largeur, hauteur, couleur]);
  return tex;
}

/** Bascule à bétail : plateau à barrières et colonne à affichage (kg). */
export function Bascule({ affichage = '— kg', ...props }) {
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 2, 1), color: '#6f777e', metalness: 0.7, roughness: 0.4 }), []);
  const ecran = useAfficheur(affichage);
  return (
    <group {...props}>
      <mesh position={[0, 0.05, 0]} material={metal} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.1, 0.5]} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          {[-0.42, 0.42].map((x) => (
            <mesh key={x} position={[x, 0.45, s * 0.24]} material={metal} castShadow>
              <cylinderGeometry args={[0.014, 0.014, 0.7, 8]} />
            </mesh>
          ))}
          {[0.45, 0.78].map((y) => (
            <mesh key={y} position={[0, y, s * 0.24]} rotation={[0, 0, Math.PI / 2]} material={metal} castShadow>
              <cylinderGeometry args={[0.012, 0.012, 0.84, 8]} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0.56, 0.55, 0]} material={metal} castShadow>
        <boxGeometry args={[0.05, 1.1, 0.05]} />
      </mesh>
      <mesh position={[0.56, 1.12, 0]} castShadow>
        <boxGeometry args={[0.08, 0.14, 0.3]} />
        <meshStandardMaterial color="#e0e3e6" roughness={0.5} />
      </mesh>
      <mesh position={[0.601, 1.12, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.26, 0.098]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Balance de récolte sur une petite table, calebasse de grains (remplie selon `remplissage`). */
export function BalanceRecolte({ affichage = '— g', remplissage = 0, ...props }) {
  const planche = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 1, 0.6), roughness: 0.8 }), []);
  const ecran = useAfficheur(affichage, { couleur: '#ffd27a' });
  const calebasse = useMemo(() => {
    const g = new THREE.SphereGeometry(0.12, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    g.scale(1, 0.75, 1);
    return g;
  }, []);
  const grains = useMemo(() => {
    const g = new THREE.SphereGeometry(0.112, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    g.scale(1, 0.32, 1);
    return bosseler(g, 0.006, 22, 9);
  }, []);
  const matGrains = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('savane'), 2), color: '#efe2c4', roughness: 0.85 }), []);
  return (
    <group {...props}>
      <mesh position={[0, 0.6, 0]} material={planche} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.04, 0.5]} />
      </mesh>
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([a, b], i) => (
        <mesh key={i} position={[a * 0.35, 0.29, b * 0.2]} material={planche} castShadow>
          <boxGeometry args={[0.04, 0.58, 0.04]} />
        </mesh>
      ))}
      <mesh position={[0.05, 0.64, 0]} castShadow>
        <boxGeometry args={[0.3, 0.04, 0.26]} />
        <meshStandardMaterial color="#e9ecef" roughness={0.4} />
      </mesh>
      <mesh position={[0.05, 0.665, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.01, 32]} />
        <meshStandardMaterial color="#c9ced3" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.05, 0.76, 0]} rotation={[Math.PI, 0, 0]} geometry={calebasse} castShadow>
        <meshStandardMaterial color="#c28f4a" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {remplissage > 0 && <mesh geometry={grains} material={matGrains} position={[0.05, 0.69 + 0.06 * Math.min(1, remplissage), 0]} scale={[0.6 + 0.4 * Math.min(1, remplissage), 1, 0.6 + 0.4 * Math.min(1, remplissage)]} />}
      <mesh position={[0.05, 0.641, 0.131]}>
        <planeGeometry args={[0.2, 0.034]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
    </group>
  );
}

export { texteToile };
