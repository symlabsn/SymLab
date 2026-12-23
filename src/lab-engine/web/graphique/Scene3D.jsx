'use client';
// À droite, le grand tableau blanc quadrillé et ses aimants, que l'élève pose et fait glisser. À
// gauche, ce que l'on mesure : la plaque carrée et son fil, le récipient qui se remplit sous le
// robinet, ou la feuille où l'élève écrit son propre tableau.
import { useCursor } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import * as G from '@/lab-engine/models/graphique/modele';
import { Etiquette, Exterieur, Laboratoire, Particules, SceneSVT } from '../svt3d/Ambiance';
import { useAfficheur } from '../svt3d/ferme';
import { Neem } from '../svt3d/flore';
import { MurEnceinte } from '../svt3d/objets';
import { bois, enduit, metalBrosse, repeter, vaguelettes } from '../svt3d/textures';
import { useEcran, useVerre } from '../svt3d/verrerie';
import { Crayon, Equerre } from '../figures/materiel';
import { useAnime } from '../figures/Objets3D';
import { COULEUR, FAUX, HT, LT, depuisTableau, fr, peindreRepere, useRepere, versTableau } from './repere';

// ——— Tableau blanc ————————————————————————————————————————————————————————————————————————————

const LARG = 4.9;
const HAUT = (LARG * HT) / LT;
const POS = [2.42, 4.05, -0.6];
const KT = LARG / LT;
/** Pixel du tableau ↔ position dans son plan. */
const plan = (x, y) => [(x - LT / 2) * KT, (HT / 2 - y) * KT];

function usePointe() {
  const { camera, gl } = useThree();
  return (e) => {
    const r = gl.domElement.getBoundingClientRect();
    const rc = new THREE.Raycaster();
    // La caméra décale l'image (colonne de matériel) : setFromCamera en tient compte.
    rc.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const c = rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -POS[2]), new THREE.Vector3());
    return c && [(c.x - POS[0]) / KT + LT / 2, HT / 2 - (c.y - POS[1]) / KT];
  };
}

const profil = new THREE.LatheGeometry([[0, 0], [0.105, 0], [0.115, 0.02], [0.112, 0.05], [0.085, 0.085], [0, 0.092]].map(([a, b]) => new THREE.Vector2(a, b)), 36).rotateX(Math.PI / 2);
function Point({ g, p, serie, choisi, actions }) {
  const { controls, invalidate } = useThree();
  const pointe = usePointe();
  const [survol, setSurvol] = useState(false);
  const [vers, setVers] = useState(null);
  const dernier = useRef(null);
  useCursor(survol, 'grab');
  const q = vers ?? p;
  const [x, y] = plan(...versTableau(g, q));
  const ok = G.juste(serie, q);
  const debut = (e) => {
    e.stopPropagation();
    const d0 = [e.nativeEvent.clientX, e.nativeEvent.clientY];
    let bouge = false;
    if (controls) controls.enabled = false;
    const suivre = (ev) => {
      if (!bouge && Math.hypot(ev.clientX - d0[0], ev.clientY - d0[1]) < 5) return;
      const c = pointe(ev);
      if (!c) return;
      bouge = true;
      const v = depuisTableau(g, ...c);
      dernier.current = G.viser(g, v.x, v.y);
      setVers(dernier.current);
      invalidate();
    };
    const fin = () => {
      window.removeEventListener('pointermove', suivre);
      window.removeEventListener('pointerup', fin);
      window.removeEventListener('pointercancel', fin);
      if (controls) controls.enabled = true;
      if (bouge) actions.glisser(p.x, dernier.current);
      else actions.choisir(choisi === p.x ? null : p.x);
      setVers(null);
    };
    window.addEventListener('pointermove', suivre);
    window.addEventListener('pointerup', fin);
    window.addEventListener('pointercancel', fin);
  };
  return (
    <group
      position={[x, y, 0.012]}
      scale={vers || survol || choisi === p.x ? 1.18 : 1}
      onPointerDown={debut}
      onPointerOver={(e) => {
        e.stopPropagation();
        setSurvol(true);
      }}
      onPointerOut={() => setSurvol(false)}
      onClick={(e) => e.stopPropagation()}
    >
      <mesh geometry={profil} castShadow>
        <meshPhysicalMaterial color={ok ? COULEUR[serie] : FAUX} roughness={0.28} clearcoat={0.9} />
      </mesh>
      {choisi === p.x && (
        <mesh position={[0, 0, 0.004]}>
          <ringGeometry args={[0.125, 0.155, 40]} />
          <meshBasicMaterial color="#f5b000" toneMapped={false} />
        </mesh>
      )}
      {/* Zone de prise plus large, pour les doigts. */}
      <mesh position={[0, 0, 0.05]}>
        <circleGeometry args={[0.21, 20]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {(vers || choisi === p.x) && <Etiquette position={[0, 0.3, 0.1]} variante="fg-mesure">{`(${fr(q.x)} ; ${fr(q.y)})`}</Etiquette>}
    </group>
  );
}

function TableauBlanc({ g, choisi, formes, actions, pied = 0 }) {
  const ecran = useEcran((x, l, h) => peindreRepere(x, l, h, formes), formes, { largeur: 1500, hauteur: 1860 });
  const [survol, setSurvol] = useState(false);
  const pointe = usePointe();
  const depart = useRef(null);
  useCursor(survol, 'crosshair');
  const serie = G.serieCourante(g);
  const alu = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 2, 1), color: '#c9ced4', metalness: 0.75, roughness: 0.4 }), []);
  const boisP = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.3, 3), roughness: 0.7 }), []);
  const bas = POS[1] - HAUT / 2;
  return (
    <group position={POS}>
      <mesh position={[0, 0, -0.04]} castShadow receiveShadow>
        <boxGeometry args={[LARG + 0.06, HAUT + 0.06, 0.07]} />
        <meshStandardMaterial color="#e6e9ee" roughness={0.6} />
      </mesh>
      <mesh
        position={[0, 0, 0.001]}
        receiveShadow
        onPointerOver={() => setSurvol(true)}
        onPointerOut={() => setSurvol(false)}
        onPointerDown={(e) => {
          depart.current = [e.nativeEvent.clientX, e.nativeEvent.clientY];
        }}
        onClick={(e) => {
          e.stopPropagation();
          // Tourner la scène en partant du tableau ne pose pas de point.
          const d = depart.current;
          if (!d || Math.hypot(e.nativeEvent.clientX - d[0], e.nativeEvent.clientY - d[1]) > 6) return;
          const c = pointe(e.nativeEvent);
          const v = c && depuisTableau(g, ...c);
          const [mx, my] = [G.xMax(g) * 0.04, G.yMax(g) * 0.03];
          if (v && v.x > -mx && v.y > -my && v.x < G.xMax(g) + mx && v.y < G.yMax(g) + my) actions.poser(v);
        }}
      >
        <planeGeometry args={[LARG, HAUT]} />
        <meshPhysicalMaterial map={ecran} roughness={0.42} clearcoat={0.25} clearcoatRoughness={0.3} />
      </mesh>
      {[[0, HAUT / 2 + 0.05, LARG + 0.24, 0.1], [0, -HAUT / 2 - 0.05, LARG + 0.24, 0.1], [-LARG / 2 - 0.07, 0, 0.1, HAUT], [LARG / 2 + 0.07, 0, 0.1, HAUT]].map(([a, b, l, h], i) => (
        <mesh key={i} position={[a, b, 0]} material={alu} castShadow>
          <boxGeometry args={[l, h, 0.13]} />
        </mesh>
      ))}
      <mesh position={[0, -HAUT / 2 - 0.13, 0.16]} material={alu} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.05, 0.3]} />
      </mesh>
      {['#1553c1', '#16803a', '#c0392b'].map((c, i) => (
        <group key={c} position={[-1.1 + i * 0.52, -HAUT / 2 - 0.06, 0.18]} rotation={[0, 0.12 * i, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.045, 0.36, 18]} />
            <meshPhysicalMaterial color="#f3f5f7" roughness={0.35} clearcoat={0.6} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.049, 0.049, 0.14, 18]} />
            <meshPhysicalMaterial color={c} roughness={0.35} clearcoat={0.6} />
          </mesh>
        </group>
      ))}
      {/* Chevalet. */}
      {[-1.9, 1.9].map((x) => (
        <mesh key={x} position={[x, -HAUT / 2 - (bas - pied) / 2 + 1.4, -0.16]} material={boisP} castShadow>
          <boxGeometry args={[0.16, bas - pied + 2.8, 0.14]} />
        </mesh>
      ))}
      <mesh position={[0, 0.6, -1.0]} rotation={[0.3, 0, 0]} material={boisP} castShadow>
        <boxGeometry args={[0.16, 7.4, 0.12]} />
      </mesh>
      {g.points[serie]
        .filter((p) => p.y <= G.yMax(g) && p.x <= G.xMax(g))
        .map((p) => (
          <Point key={`${serie}${p.x}`} {...{ g, p, serie, choisi, actions }} />
        ))}
    </group>
  );
}

// ——— Plaque carrée ————————————————————————————————————————————————————————————————————————————

const CM = 0.5;
const COTE = G.COTE.max * CM;
let texCarreaux;
const carreaux = () => {
  if (texCarreaux) return texCarreaux;
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const x = c.getContext('2d');
  // Marge pour les graduations, en bas et à gauche.
  const [m, u] = [90, 150];
  x.fillStyle = '#fdfdf9';
  x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i <= 60; i++) {
    x.fillStyle = i % 10 ? (i % 5 ? '#e4ecf3' : '#cbd9e6') : '#7f98b6';
    const e = i % 10 ? 1.5 : 4;
    x.fillRect(m + (i * u) / 10 - e / 2, 1024 - m - 6 * u, e, 6 * u);
    x.fillRect(m, 1024 - m - (i * u) / 10 - e / 2, 6 * u, e);
  }
  x.fillStyle = '#13264d';
  x.font = '700 46px system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  for (let i = 0; i <= 6; i++) {
    x.fillText(String(i), m + i * u, 1024 - m + 46);
    if (i) x.fillText(String(i), m - 44, 1024 - m - i * u);
  }
  texCarreaux = new THREE.CanvasTexture(c);
  texCarreaux.colorSpace = THREE.SRGBColorSpace;
  texCarreaux.anisotropy = 8;
  return texCarreaux;
};
const LP = (COTE * 1024) / 900; // côté du panneau, marge comprise
function PlaqueCarree({ g }) {
  const plaque = useRef();
  const fils = useRef([]);
  const coins = useRef([]);
  const lignes = useRef();
  const v = useRef(g.cote);
  const boisP = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 1, 1), roughness: 0.65 }), []);
  useAnime((t, dt) => {
    v.current += (g.cote - v.current) * (t ? Math.min(1, dt * 6) : 1);
    const c = v.current * CM;
    plaque.current?.scale.set(c, c, 1);
    plaque.current?.position.set(c / 2, c / 2, 0.06);
    const P = [[0, 0], [c, 0], [c, c], [0, c]];
    P.forEach(([x, y], i) => {
      coins.current[i]?.position.set(x, y, 0.07);
      const [x2, y2] = P[(i + 1) % 4];
      const f = fils.current[i];
      if (!f) return;
      f.position.set((x + x2) / 2, (y + y2) / 2, 0.135);
      f.scale.y = c;
      f.rotation.z = i % 2 ? 0 : Math.PI / 2;
    });
    // Traits des carreaux de 1 cm² sur la plaque.
    lignes.current?.children.forEach((l, i) => {
      const k = Math.floor(i / 2) + 1;
      l.visible = k < v.current - 0.02;
      l.position.set(i % 2 ? c / 2 : k * CM, i % 2 ? k * CM : c / 2, 0.112);
      l.scale.set(i % 2 ? c : 0.014, i % 2 ? 0.014 : c, 1);
    });
  });
  const o = -LP / 2 + (90 / 1024) * LP;
  return (
    <group position={[-1.95, 2.45, 0.5]} rotation={[-0.2, 0.1, 0]}>
      <mesh position={[0, 0, -0.05]} material={boisP} castShadow receiveShadow>
        <boxGeometry args={[LP + 0.2, LP + 0.2, 0.09]} />
      </mesh>
      <mesh receiveShadow>
        <planeGeometry args={[LP, LP]} />
        <meshStandardMaterial map={carreaux()} roughness={0.75} />
      </mesh>
      <group position={[o, o, 0]}>
        <mesh ref={plaque} castShadow>
          <boxGeometry args={[1, 1, 0.1]} />
          <meshPhysicalMaterial color="#f7b92e" roughness={0.18} clearcoat={0.8} transparent opacity={0.9} />
        </mesh>
        <group ref={lignes}>
          {Array.from({ length: 10 }, (_, i) => (
            <mesh key={i}>
              <planeGeometry args={[1, 1]} />
              <meshBasicMaterial color="#8a5a00" transparent opacity={0.6} />
            </mesh>
          ))}
        </group>
        {[0, 1, 2, 3].map((i) => (
          <group key={i}>
            <mesh ref={(m) => (fils.current[i] = m)} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 1, 10]} />
              <meshStandardMaterial color="#c81e2c" roughness={0.9} />
            </mesh>
            <mesh ref={(m) => (coins.current[i] = m)} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.03, 0.2, 18]} />
              <meshStandardMaterial color="#d9dde0" metalness={0.8} roughness={0.25} />
            </mesh>
          </group>
        ))}
        <Etiquette position={[(g.cote * CM) / 2, -0.02, 0.3]} variante="fg-mesure">{`${fr(g.cote)} cm`}</Etiquette>
        <Etiquette position={[(g.cote * CM) / 2, (g.cote * CM) / 2 + 0.05, 0.2]} variante="fg-aire">{`${fr(G.valeur('aire', g.cote))} cm²`}</Etiquette>
        <Etiquette position={[(g.cote * CM) / 2, g.cote * CM + 0.22, 0.2]} variante="fg-diagonale">{`fil : ${fr(G.valeur('perimetre', g.cote))} cm`}</Etiquette>
      </group>
      {/* Pied du panneau. */}
      {[-1.1, 1.1].map((x) => (
        <mesh key={x} position={[x, -LP / 2 - 0.42, -0.1]} rotation={[0.2, 0, 0]} material={boisP} castShadow>
          <boxGeometry args={[0.14, 1.1, 0.14]} />
        </mesh>
      ))}
    </group>
  );
}

// ——— Robinet et récipients ————————————————————————————————————————————————————————————————————

const C = 0.0425; // unités par cm
const SOL = 1.25; // dessus de la margelle
const X0 = -1.95;
const BEC = 4.15;
const rayon = (r, h) => (r === 'bassine' ? G.BASSINE.r0 + G.BASSINE.pente * h : Math.sqrt((G.FUT.fond * 100) / Math.PI)) * C;

/** Paroi en matière plastique translucide, moulée d'une pièce, avec rebord et anneaux. */
function parois(r) {
  const H = (r === 'bassine' ? G.BASSINE.haut : G.FUT.haut) * C;
  const [a, b] = [rayon(r, 0), rayon(r, r === 'bassine' ? G.BASSINE.haut : G.FUT.haut)];
  return new THREE.LatheGeometry([[0, -0.03], [a + 0.03, -0.03], [a + 0.04, 0], [b + 0.04, H], [b + 0.1, H + 0.02], [b + 0.1, H + 0.07], [b, H + 0.05], [a, 0.005], [0, 0.005]].map(([x, y]) => new THREE.Vector2(x, y)), 72);
}
let texRegle;
const regle = () => {
  if (texRegle) return texRegle;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 1250;
  const x = c.getContext('2d');
  x.fillStyle = '#ffefb8';
  x.fillRect(0, 0, 128, 1250);
  x.fillStyle = '#13264d';
  x.textAlign = 'right';
  x.textBaseline = 'middle';
  for (let i = 0; i <= 100; i++) {
    const y = 1250 - i * 12.5;
    const v = i / 2;
    const [l, e] = v % 5 === 0 ? [58, 5] : v % 1 === 0 ? [38, 3] : [20, 2];
    x.fillRect(0, y - e / 2, l, e);
    if (v % 5 === 0) {
      x.font = '800 40px system-ui, sans-serif';
      x.fillText(String(v), 122, Math.min(1228, y));
    }
  }
  texRegle = new THREE.CanvasTexture(c);
  texRegle.colorSpace = THREE.SRGBColorSpace;
  texRegle.anisotropy = 8;
  return texRegle;
};

function Robinet({ g, actions }) {
  const m = useRef({ t: g.minutes, r: g.recipient, h: 0 });
  const eau = useRef();
  const jet = useRef();
  const trait = useRef();
  const poignee = useRef();
  const [ouvert, setOuvert] = useState(false);
  const [survol, setSurvol] = useState(false);
  useCursor(survol);
  const vase = useMemo(() => parois(g.recipient), [g.recipient]);
  useEffect(() => () => vase.dispose(), [vase]);
  const geoEau = useMemo(() => {
    const geo = new THREE.CylinderGeometry(1, 1, 1, 64, 1).translate(0, 0.5, 0);
    geo.userData.base = geo.attributes.position.array.slice();
    return geo;
  }, []);
  const verre = useVerre({ opacite: 0.2, bord: 0.75, teinte: '#cfe6f2' });
  const mats = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(2, 2);
    n.needsUpdate = true;
    return {
      eau: new THREE.MeshPhysicalMaterial({ color: '#3aa6da', roughness: 0.06, transparent: true, opacity: 0.55, clearcoat: 1, normalMap: n, normalScale: new THREE.Vector2(0.12, 0.12), depthWrite: false }),
      beton: new THREE.MeshStandardMaterial({ ...repeter(enduit('#b9b4a8'), 1.2, 0.6), roughness: 0.95 }),
      laiton: new THREE.MeshStandardMaterial({ color: '#c79a3a', metalness: 0.85, roughness: 0.28 }),
      tuyau: new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 3), color: '#aeb6bd', metalness: 0.7, roughness: 0.45 }),
      jet: new THREE.MeshPhysicalMaterial({ color: '#c9ecfb', transparent: true, opacity: 0.7, roughness: 0.05, clearcoat: 1 }),
    };
  }, []);
  useAnime((t, dt) => {
    const e = m.current;
    if (e.r !== g.recipient || !t || g.minutes < e.t) {
      e.r = g.recipient;
      e.t = g.minutes;
    }
    const coule = e.t < g.minutes - 1e-3;
    e.t = Math.min(g.minutes, e.t + dt * 0.7);
    if (coule !== ouvert) setOuvert(coule);
    const h = G.hauteurExacte(e.r, e.t);
    e.h = h;
    if (eau.current) {
      const b = geoEau.userData.base;
      const p = geoEau.attributes.position;
      const [r0, r1] = [rayon(e.r, 0) * 0.985, rayon(e.r, h) * 0.985];
      for (let i = 0; i < p.count; i++) {
        const k = b[i * 3 + 1];
        const r = r0 + (r1 - r0) * k;
        p.setXYZ(i, b[i * 3] * r, k * h * C, b[i * 3 + 2] * r);
      }
      p.needsUpdate = true;
      geoEau.computeBoundingSphere();
      eau.current.visible = h > 0.1;
    }
    if (trait.current) trait.current.position.y = h * C;
    if (jet.current) {
      jet.current.visible = coule;
      const l = BEC - SOL - h * C;
      jet.current.scale.set(1 + 0.1 * Math.sin(t * 40), l, 1 + 0.1 * Math.cos(t * 33));
      jet.current.position.y = SOL + h * C + l / 2;
    }
    if (poignee.current) poignee.current.rotation.y += ((coule ? Math.PI / 2 : 0) - poignee.current.rotation.y) * Math.min(1, t ? dt * 8 : 1);
    mats.eau.normalMap.offset.set(t * 0.05, t * 0.03);
  });
  const h = G.hauteur(g.recipient, g.minutes);
  const chrono = useAfficheur(`${g.minutes} min`, { couleur: '#7dff9a' });
  const bord = rayon(g.recipient, g.recipient === 'bassine' ? G.BASSINE.haut : G.FUT.haut);
  const gouttes = {
    init: (i, p, r) => {
      p.a = r() * 6.28;
      p.v = 0.3 + r() * 0.7;
      p.age = r() * 0.35;
      p.x = 0;
      p.y = m.current.h * C;
      p.z = 0;
    },
    maj: (p, dt) => {
      p.age += dt;
      p.x += Math.cos(p.a) * p.v * dt;
      p.z += Math.sin(p.a) * p.v * dt;
      p.y = m.current.h * C + Math.max(0, p.age * 1.6 - p.age * p.age * 4.6);
      return p.age < 0.35;
    },
  };
  return (
    <>
      {/* Margelle, colonne d'eau et robinet de la cour. */}
      <mesh position={[X0, SOL / 2 - 0.02, 0.2]} material={mats.beton} castShadow receiveShadow>
        <boxGeometry args={[3.7, SOL - 0.04, 3.6]} />
      </mesh>
      <mesh position={[X0 - 1.0, (BEC + 0.5) / 2, -1.75]} material={mats.tuyau} castShadow>
        <cylinderGeometry args={[0.1, 0.1, BEC + 0.5, 20]} />
      </mesh>
      <mesh position={[X0 - 0.5, BEC + 0.45, -0.87]} rotation={[Math.PI / 2, 0, -Math.atan2(1, 1.76)]} material={mats.tuyau} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 2.05, 20]} />
      </mesh>
      <mesh position={[X0 - 1.0, BEC + 0.45, -1.75]} material={mats.tuyau} castShadow>
        <sphereGeometry args={[0.14, 20, 16]} />
      </mesh>
      <group
        position={[X0, BEC + 0.45, 0]}
        onClick={(e) => {
          e.stopPropagation();
          actions.couler();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setSurvol(true);
        }}
        onPointerOut={() => setSurvol(false)}
      >
        <mesh material={mats.laiton} castShadow>
          <sphereGeometry args={[0.17, 24, 18]} />
        </mesh>
        <mesh position={[0, -0.24, 0]} material={mats.laiton} castShadow>
          <cylinderGeometry args={[0.11, 0.09, 0.42, 24]} />
        </mesh>
        <mesh position={[0, 0.24, 0]} material={mats.laiton} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.26, 16]} />
        </mesh>
        <group ref={poignee} position={[0, 0.38, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.62, 0.07, 0.13]} />
            <meshPhysicalMaterial color="#c8282d" roughness={0.35} clearcoat={0.7} />
          </mesh>
        </group>
      </group>
      <mesh ref={jet} position={[X0, 2, 0]} material={mats.jet}>
        <cylinderGeometry args={[0.055, 0.04, 1, 16]} />
      </mesh>
      <group position={[X0, SOL, 0]}>
        <mesh position={[-bord * 0.35, 24 * C, -0.12]} castShadow>
          <boxGeometry args={[0.34, 50 * C, 0.03]} />
          <meshStandardMaterial map={regle()} roughness={0.6} />
        </mesh>
        <mesh ref={eau} geometry={geoEau} material={mats.eau} renderOrder={2} />
        <mesh geometry={vase} material={verre} renderOrder={3} castShadow />
        <group ref={trait}>
          <mesh position={[-bord * 0.35, 0, -0.09]}>
            <boxGeometry args={[0.5, 0.028, 0.03]} />
            <meshBasicMaterial color="#d0221c" />
          </mesh>
          <Etiquette position={[bord * 0.42, 0.02, 0.2]} variante="fg-mesure">{`${fr(h)} cm`}</Etiquette>
        </group>
        {ouvert && <Particules nombre={26} {...gouttes} taille={0.07} couleur="#e8f8ff" opacite={0.85} />}
      </group>
      <group position={[X0 + 0.95, SOL + 0.18, 1.62]} rotation={[-0.25, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.15, 0.5, 0.2]} />
          <meshPhysicalMaterial color="#2b3a55" roughness={0.45} clearcoat={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.102]}>
          <planeGeometry args={[1.0, 0.36]} />
          <meshBasicMaterial map={chrono} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
}

// ——— Feuille de valeurs ———————————————————————————————————————————————————————————————————————

function peindreFeuille(x, l, h, g) {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#fffdf2';
  x.fillRect(0, 0, l, h);
  x.fillStyle = '#e8effa';
  x.fillRect(30, 110, l - 60, 120);
  x.strokeStyle = '#7f98b6';
  x.lineWidth = 4;
  const hl = 106;
  for (let i = 0; i <= G.COLONNES; i++) {
    x.beginPath();
    x.moveTo(30, 230 + i * hl);
    x.lineTo(l - 30, 230 + i * hl);
    x.stroke();
  }
  x.strokeRect(30, 110, l - 60, 120 + G.COLONNES * hl);
  x.beginPath();
  x.moveTo(l / 2, 110);
  x.lineTo(l / 2, 230 + G.COLONNES * hl);
  x.stroke();
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const ecrire = (t, cx, cy, s, c) => {
    x.fillStyle = c;
    x.font = `700 ${s}px system-ui, sans-serif`;
    const w = x.measureText(t).width;
    if (w > l / 2 - 60) x.font = `700 ${Math.floor((s * (l / 2 - 60)) / w)}px system-ui, sans-serif`;
    x.fillText(t, cx, cy);
  };
  ecrire(g.libre.nomX, l / 4 + 8, 172, 52, '#13264d');
  ecrire(g.libre.nomY, (3 * l) / 4 - 8, 172, 52, COULEUR.libre);
  g.libre.colonnes.forEach((c, i) => {
    ecrire(c.x === null ? '·' : fr(c.x), l / 4 + 8, 230 + (i + 0.5) * hl, 62, '#13264d');
    ecrire(c.y === null ? '·' : fr(c.y), (3 * l) / 4 - 8, 230 + (i + 0.5) * hl, 62, COULEUR.libre);
  });
}
function Feuille({ g }) {
  const tex = useEcran((x, l, h) => peindreFeuille(x, l, h, g), g.libre, { largeur: 760, hauteur: 1010 });
  const boisP = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('brun'), 1, 1.3), roughness: 0.6 }), []);
  return (
    <group position={[-1.95, 2.65, 0.5]} rotation={[-0.2, 0.1, 0]}>
      <mesh position={[0, 0, -0.06]} material={boisP} castShadow receiveShadow>
        <boxGeometry args={[3.3, 4.5, 0.1]} />
      </mesh>
      <mesh position={[0, -0.12, 0.002]} receiveShadow>
        <planeGeometry args={[3.05, 4.05]} />
        <meshStandardMaterial map={tex} roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.02, 0.07]} castShadow>
        <boxGeometry args={[1.3, 0.3, 0.12]} />
        <meshStandardMaterial color="#c9ced4" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[0, 2.2, 0.05]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.16, 0.035, 12, 30]} />
        <meshStandardMaterial color="#c9ced4" metalness={0.85} roughness={0.28} />
      </mesh>
      {[-1.1, 1.1].map((x) => (
        <mesh key={x} position={[x, -2.6, -0.14]} rotation={[0.2, 0, 0]} material={boisP} castShadow>
          <boxGeometry args={[0.14, 0.9, 0.14]} />
        </mesh>
      ))}
    </group>
  );
}

// ——— Scène —————————————————————————————————————————————————————————————————————————————————————

const TAN = Math.tan((19 * Math.PI) / 180);
const cadrage = (aspect) => {
  const d = Math.max(9.5, 9.7 / aspect) / 2 / TAN;
  return { position: [1.0, 3.75 + d * 0.1, d], cible: [1.0, 3.75, 0] };
};
const LABEL = { carre: 'Une plaque carrée sur son quadrillage, à côté du tableau à graphique', bassin: 'Un récipient sous le robinet, à côté du tableau à graphique', libre: 'La feuille de valeurs, à côté du tableau à graphique' };

export default function Scene3D({ store, actions, api }) {
  const { g, choisi, formes } = useRepere(store);
  return (
    <SceneSVT api={api} cadrage={cadrage} label={LABEL[g.scene]} controles={{ min: 3, max: 32 }} exposition={1}>
      {g.scene === 'bassin' ? (
        <>
          <Exterieur etendueOmbres={9} soleil={[-0.4, 0.75, 0.62]} cible={[0, 3, 0]} />
          <MurEnceinte longueur={80} hauteur={9} position={[0, 0, -8]} />
          <Neem position={[-8, 0, -5]} scale={2.8} />
          <Robinet g={g} actions={actions} />
        </>
      ) : (
        <>
          <Laboratoire table={[22, 13]} etendueOmbres={9} soleil={[-0.4, 0.8, 0.6]} />
          {g.scene === 'carre' ? <PlaqueCarree g={g} /> : <Feuille g={g} />}
          <Crayon position={[-0.6, 0.09, 2.6]} rotation={[0, 0.5, 0]} scale={2} />
          {g.scene === 'carre' && <Equerre position={[-3.2, 0.03, 2.3]} rotation={[0, 0.3, 0]} scale={1.6} />}
        </>
      )}
      <TableauBlanc {...{ g, choisi, formes, actions }} />
    </SceneSVT>
  );
}
