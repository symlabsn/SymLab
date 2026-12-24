'use client';
// Table d'observation : huit phénomènes à déclencher, à vérifier par un second essai, puis à
// classer. Chaque objet passe de l'état « avant » à l'état « après », puis à l'essai de contrôle.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { PHENOMENES } from '@/lab-engine/models/etats/modele';
import { doux, useProgres } from '../commun/progres';
import { Etiquette, Interactif, Particules } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { rocher } from '../svt3d/geometrie';
import { papierFiltre } from '../svt3d/textures';
import { Ecriteau, VerreMontre, geoCube, materiauGlace } from '../paillasse/appareils';
import { Flamme, GrandBecher, inox } from '../paillasse/verres';

const std = (p) => new THREE.MeshStandardMaterial(p);
const mel = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);

/** Deux avancements : le phénomène (k1), puis l'essai de contrôle (k2). */
function useDeux(e, f, d1 = 2.4, d2 = 1.8) {
  const k = useRef([e.lance ? 1 : 0, e.preuve ? 1 : 0]);
  useProgres(e.lance, d1, (v) => {
    k.current[0] = doux(v);
    f(k.current[0], k.current[1]);
  });
  useProgres(e.preuve, d2, (v) => {
    k.current[1] = doux(v);
    f(k.current[0], k.current[1]);
  });
}

/** Tube d'eau de chaux et son tuyau : se trouble avec `mat`. */
function EauDeChaux({ mat, visible, ...props }) {
  return (
    <group {...props} visible={visible}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.3]} />
        <meshStandardMaterial color="#b58850" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.3, 0]} material={mat}>
        <cylinderGeometry args={[0.1, 0.1, 0.44, 24]} />
      </mesh>
      <mesh position={[0, 0.42, 0]} renderOrder={6}>
        <cylinderGeometry args={[0.115, 0.115, 0.72, 24, 1, true]} />
        <meshPhysicalMaterial color="#eef6fa" roughness={0.03} transparent opacity={0.25} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
const chaux = () => new THREE.MeshPhysicalMaterial({ color: '#dcefF6', roughness: 0.2, transparent: true, opacity: 0.35, depthWrite: false });
const troubler = (mat, k) => {
  mat.color.copy(mel('#dceff6', '#ffffff', k));
  mat.opacity = 0.35 + 0.6 * k;
};

function Glacon({ e }) {
  const cube = useRef();
  const flaque = useRef();
  useDeux(e, (a, b) => {
    const s = 1 - a * (1 - b);
    cube.current.scale.setScalar(0.42 * Math.max(0.001, s));
    cube.current.position.y = 0.05 + 0.2 * s;
    const f = a * (1 - b);
    flaque.current.scale.set(0.2 + 0.42 * f, 1, 0.2 + 0.36 * f);
    flaque.current.visible = f > 0.02;
  });
  return (
    <group>
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.72, 0.66, 0.04, 40]} />
        <meshPhysicalMaterial color="#f5f6f4" roughness={0.2} clearcoat={0.8} />
      </mesh>
      <mesh ref={flaque} position={[0.05, 0.05, 0.05]}>
        <cylinderGeometry args={[1, 1.04, 0.02, 40]} />
        <meshPhysicalMaterial color="#cfe6f2" roughness={0.02} clearcoat={1} transparent opacity={0.6} />
      </mesh>
      <mesh ref={cube} geometry={geoCube()} material={materiauGlace()} rotation={[0, 0.5, 0]} castShadow />
    </group>
  );
}
function Sucre({ e }) {
  const tas = useRef();
  const cristaux = useRef();
  const eau = useRef();
  const cuiller = useRef();
  useDeux(e, (a, b) => {
    tas.current.scale.setScalar(Math.max(0.001, 1 - a));
    eau.current.scale.y = Math.max(0.01, 1 - b);
    eau.current.position.y = 0.03 + 0.24 * (1 - b);
    cristaux.current.scale.set(1, Math.max(0.01, b), 1);
    cristaux.current.visible = b > 0.3;
    cuiller.current.rotation.y = a * 12;
  });
  const grains = useMemo(() => rocher(0.3, 5, { aplati: 0.42, detail: 3, rugosite: 0.4 }), []);
  return (
    <group>
      <GrandBecher rayon={0.44} h={0.85} niveau={0} vmax={200} />
      <mesh ref={eau} position={[0, 0.27, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.42, 0.42, 0.48, 36]} />
        <meshPhysicalMaterial color="#cfe8f5" roughness={0.04} transparent opacity={0.42} depthWrite={false} clearcoat={1} />
      </mesh>
      <mesh ref={tas} geometry={grains} position={[0, 0.05, 0]}>
        <meshStandardMaterial color="#ffffff" roughness={0.7} />
      </mesh>
      <mesh ref={cristaux} geometry={grains} position={[0, 0.04, 0]} rotation={[0, 1.4, 0]}>
        <meshPhysicalMaterial color="#ffffff" roughness={0.12} clearcoat={1} flatShading />
      </mesh>
      <group ref={cuiller}>
        <mesh position={[0.2, 0.62, 0]} rotation={[0, 0, -0.32]} material={inox()} castShadow>
          <capsuleGeometry args={[0.025, 1.15, 6, 12]} />
        </mesh>
      </group>
    </group>
  );
}
function Cuivre({ e }) {
  const fil = useRef();
  const neuf = useRef();
  const mat = useMemo(() => std({ color: '#c8713a', metalness: 0.95, roughness: 0.25 }), []);
  useDeux(e, (a, b) => {
    const pts = [];
    const L = 2.6;
    // Le fil garde sa longueur : on l'enroule en spirale en augmentant sa courbure.
    let [x, z, t] = [-0.62 + 0.62 * a * 0.7, -0.3 + 0.1 * a, 0];
    const n = 90;
    for (let i = 0; i <= n; i++) {
      pts.push(new THREE.Vector3(x, 0.06 + a * i * 0.0012, z));
      const s = i / n;
      const c = a * (3.2 + 9 * s * s);
      const ds = (L / n) * (0.52 + 0.48 * a);
      t += c * ds;
      x += Math.cos(t) * ds;
      z += Math.sin(t) * ds;
    }
    fil.current.geometry.dispose();
    fil.current.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.034, 10);
    neuf.current.visible = b > 0.02;
    neuf.current.position.z = 1.1 - 0.45 * b;
  });
  return (
    <group>
      <mesh position={[0, 0.015, 0.05]} receiveShadow>
        <boxGeometry args={[1.7, 0.03, 1.25]} />
        <meshStandardMaterial color="#dfe8ee" roughness={0.85} />
      </mesh>
      <mesh ref={fil} material={mat} castShadow />
      <mesh ref={neuf} position={[0, 0.06, 0.6]} rotation={[0, 0, Math.PI / 2]} material={mat} castShadow visible={false}>
        <cylinderGeometry args={[0.034, 0.034, 1.4, 14]} />
      </mesh>
    </group>
  );
}
function Naphtaline({ e }) {
  const boule = useRef();
  const vitre = useRef();
  const depot = useRef();
  const paillettes = useMemo(() => {
    const r = alea(4);
    return Array.from({ length: 34 }, () => {
      const d = Math.sqrt(r()) * 0.4;
      const a = r() * 6.28;
      return [Math.cos(a) * d, 0.02 + d * d * 0.55, Math.sin(a) * d, r() * 3, 0.02 + r() * 0.03];
    });
  }, []);
  useDeux(e, (a, b) => {
    const s = 1 - 0.42 * a - 0.1 * b;
    boule.current.scale.setScalar(s);
    boule.current.position.y = 0.12 + 0.24 * s;
    vitre.current.visible = b > 0.01;
    vitre.current.position.y = 1.4 - 0.45 * Math.min(1, b * 2.5);
    depot.current.scale.setScalar(Math.max(0.001, Math.max(0, b - 0.4) / 0.6));
  });
  return (
    <group>
      <VerreMontre r={0.62} />
      <mesh ref={boule} position={[0, 0.36, 0]} castShadow>
        <sphereGeometry args={[0.24, 36, 24]} />
        <meshPhysicalMaterial color="#fbfbf7" roughness={0.45} clearcoat={0.3} />
      </mesh>
      <group ref={vitre} visible={false}>
        <VerreMontre r={0.56} />
        <group ref={depot}>
          {paillettes.map(([x, y, z, t, s], i) => (
            <mesh key={i} position={[x, y - 0.03, z]} rotation={[t, t, 0]}>
              <octahedronGeometry args={[s, 0]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0.1} clearcoat={1} flatShading />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
function Charbon({ e }) {
  const morceaux = useMemo(() => [0, 1, 2, 3, 4].map((i) => ({ geo: rocher(0.17 + (i % 3) * 0.03, 20 + i, { aplati: 0.75, detail: 2, rugosite: 0.5 }), p: [Math.cos(i * 1.3) * 0.22 * (i ? 1 : 0), 0.18 + (i > 3 ? 0.16 : 0), Math.sin(i * 1.3) * 0.22 * (i ? 1 : 0)] })), []);
  const mat = useMemo(() => std({ color: '#1d1b1a', roughness: 0.9, emissive: '#ff4a12', emissiveIntensity: 0 }), []);
  const eau = useMemo(chaux, []);
  const feu = useRef();
  useDeux(e, (a, b) => {
    const braise = Math.sin(Math.min(1, a * 1.02) * Math.PI);
    mat.emissiveIntensity = 1.5 * braise;
    mat.color.copy(mel('#1d1b1a', '#7d7975', Math.max(0, a - 0.45) * 1.7));
    feu.current.visible = a > 0.03 && a < 0.97;
    troubler(eau, b);
  }, 4);
  return (
    <group>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.52, 0.38, 0.12, 36]} />
        <meshStandardMaterial color="#a85a38" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.49, 0.05, 10, 40]} />
        <meshStandardMaterial color="#8f4a2d" roughness={0.9} />
      </mesh>
      {morceaux.map((m, i) => (
        <mesh key={i} geometry={m.geo} position={m.p} material={mat} castShadow />
      ))}
      <group ref={feu} visible={false}>
        <Flamme h={0.55} position={[0, 0.28, 0]} lumiere={0.9} />
        <Flamme h={0.38} position={[0.18, 0.26, 0.1]} lumiere={0} />
      </group>
      <EauDeChaux mat={eau} visible={e.preuve} position={[0.78, 0, 0.35]} />
    </group>
  );
}
function Clou({ e }) {
  const fer = useMemo(() => std({ color: '#aab0b6', metalness: 0.85, roughness: 0.35 }), []);
  const poudre = useRef();
  useDeux(e, (a, b) => {
    fer.color.copy(mel('#aab0b6', '#8d3f1a', a));
    fer.metalness = 0.85 * (1 - a);
    fer.roughness = 0.35 + 0.6 * a;
    poudre.current.scale.setScalar(Math.max(0.001, b));
  }, 3);
  const tas = useMemo(() => rocher(0.17, 9, { aplati: 0.35, detail: 3, rugosite: 0.5 }), []);
  return (
    <group>
      <GrandBecher rayon={0.42} h={0.8} niveau={0.45} vmax={200} couleur={e.lance ? '#e2cfa9' : '#cfe8f5'} />
      <group position={[-0.06, 0.12, 0]} rotation={[0, 0, -0.62]}>
        <mesh position={[0, 0.42, 0]} material={fer} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.95, 16]} />
        </mesh>
        <mesh position={[0, 0.9, 0]} material={fer} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.035, 24]} />
        </mesh>
        <mesh position={[0, -0.1, 0]} rotation={[Math.PI, 0, 0]} material={fer}>
          <coneGeometry args={[0.045, 0.14, 16]} />
        </mesh>
      </group>
      <group position={[0.72, 0, 0.4]} visible={e.preuve}>
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <boxGeometry args={[0.5, 0.012, 0.5]} />
          <meshStandardMaterial color="#fbfaf5" roughness={0.9} />
        </mesh>
        <mesh ref={poudre} geometry={tas} position={[0, 0.03, 0]}>
          <meshStandardMaterial color="#9c4318" roughness={1} />
        </mesh>
      </group>
    </group>
  );
}
function Lait({ e }) {
  const grumeaux = useRef();
  const liq = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fdfcf6', roughness: 0.25, transparent: true, opacity: 0.97 }), []);
  const citron = useRef();
  const pate = useRef();
  const places = useMemo(() => {
    const r = alea(8);
    return Array.from({ length: 46 }, () => {
      const d = Math.sqrt(r()) * 0.34;
      const a = r() * 6.28;
      return { geo: r() > 0.5 ? 0 : 1, p: [Math.cos(a) * d, 0.09 + r() * 0.5, Math.sin(a) * d], s: 0.4 + r() * 0.7 };
    });
  }, []);
  const formes = useMemo(() => [rocher(0.08, 3, { aplati: 0.8, detail: 2, rugosite: 0.5 }), rocher(0.08, 6, { aplati: 0.7, detail: 2, rugosite: 0.5 })], []);
  const filtre = useMemo(() => papierFiltre(), []);
  useDeux(e, (a, b) => {
    liq.color.copy(mel('#fdfcf6', '#e6e2a8', a));
    liq.opacity = 0.97 - 0.55 * a;
    grumeaux.current.visible = a > 0.25;
    grumeaux.current.children.forEach((c, i) => c.scale.setScalar(Math.max(0.001, places[i].s * Math.min(1, Math.max(0, a - 0.25) * 1.6) * (1 - b))));
    citron.current.position.set(0.75 - 0.62 * Math.sin(Math.min(1, a) * Math.PI), 0.2 + 1.05 * Math.sin(Math.min(1, a) * Math.PI), 0.1);
    citron.current.rotation.z = Math.sin(Math.min(1, a) * Math.PI) * 2.4;
    pate.current.scale.setScalar(Math.max(0.001, b));
  }, 3);
  const pateGeo = useMemo(() => rocher(0.26, 12, { aplati: 0.45, detail: 3, rugosite: 0.35 }), []);
  return (
    <group>
      <GrandBecher rayon={0.4} h={0.85} niveau={0} vmax={200} />
      <mesh position={[0, 0.33, 0]} material={liq} renderOrder={3}>
        <cylinderGeometry args={[0.38, 0.38, 0.6, 36]} />
      </mesh>
      <group ref={grumeaux} visible={false}>
        {places.map((o, i) => (
          <mesh key={i} geometry={formes[o.geo]} position={o.p}>
            <meshStandardMaterial color="#fffdf4" roughness={0.8} />
          </mesh>
        ))}
      </group>
      <group ref={citron} position={[0.75, 0.2, 0.1]}>
        <mesh castShadow>
          <sphereGeometry args={[0.24, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshPhysicalMaterial color="#8fb83a" roughness={0.45} clearcoat={0.4} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.235, 28]} />
          <meshPhysicalMaterial color="#e9ec9d" roughness={0.2} clearcoat={1} />
        </mesh>
      </group>
      <group position={[-0.72, 0, 0.45]} visible={e.preuve}>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.02, 40]} />
          <meshStandardMaterial {...filtre} roughness={0.95} />
        </mesh>
        <mesh ref={pate} geometry={pateGeo} position={[0, 0.06, 0]} castShadow>
          <meshStandardMaterial color="#fffcef" roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
}
function Craie({ e }) {
  const craie = useRef();
  const eau = useMemo(chaux, []);
  const bulles = useRef();
  useDeux(e, (a, b) => {
    craie.current.scale.set(1 - 0.5 * a, 1 - 0.75 * a, 1 - 0.5 * a);
    craie.current.position.y = 0.12;
    bulles.current.visible = a > 0.02 && (a < 0.98 || b < 0.98);
    troubler(eau, b);
  }, 3);
  return (
    <group>
      <GrandBecher rayon={0.42} h={0.85} niveau={e.lance ? 0.5 : 0} vmax={200} couleur="#efe3b8" />
      <mesh ref={craie} position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0.7]} castShadow>
        <cylinderGeometry args={[0.09, 0.1, 0.6, 24]} />
        <meshStandardMaterial color="#fbfbf8" roughness={0.95} />
      </mesh>
      <group ref={bulles} visible={false}>
        <Particules
          nombre={60}
          taille={0.055}
          opacite={0.9}
          graine={31}
          init={(i, p, r, premier) => {
            p.x = (r() - 0.5) * 0.4;
            p.z = (r() - 0.5) * 0.4;
            p.y = premier ? 0.1 + r() * 0.3 : 0.1;
            p.vy = 0.25 + r() * 0.35;
          }}
          maj={(p, dt) => {
            p.y += p.vy * dt;
            return p.y < 0.4;
          }}
        />
      </group>
      <EauDeChaux mat={eau} visible={e.preuve} position={[0.8, 0, 0.35]} />
    </group>
  );
}
const VUES = { glacon: Glacon, sucre: Sucre, cuivre: Cuivre, naphtaline: Naphtaline, charbon: Charbon, clou: Clou, lait: Lait, craie: Craie };
/** Place des objets : deux rangées de quatre. */
export const placeDe = (i) => [-2.95 + (i % 4) * 2.02, 0, i < 4 ? -1.35 : 1.25];

export default function Phenomenes({ m, actions }) {
  return PHENOMENES.map((p, i) => {
    const e = m.essais[p.id];
    const Vue = VUES[p.id];
    const pos = placeDe(i);
    const juste = e.choix === p.type;
    return (
      <group key={p.id} position={pos}>
        <Interactif nom={p.nom} rayon={0.95} hauteurNom={1.25} actif={m.phenomene === p.id} onSelect={() => actions.phenomene(p.id)}>
          <Vue e={e} />
          <Ecriteau texte={String(i + 1)} l={0.34} h={0.26} position={[-0.8, 0, 0.72]} />
        </Interactif>
        {e.choix && (
          <Etiquette position={[0, 1.3, 0]} variante={juste ? 'fg-aire' : 'fg-diagonale'}>
            {`${e.choix} ${juste ? '✓' : '?'}`}
          </Etiquette>
        )}
      </group>
    );
  });
}
