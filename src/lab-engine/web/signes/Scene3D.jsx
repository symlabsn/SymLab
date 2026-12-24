'use client';
// La route de la radio : chaussée graduée par des bornes kilométriques, moto que l'on fait rouler,
// antenne, drapeaux, zones peintes, balance de Roberval qui compare les deux membres, ardoise.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fr } from '@/lab-engine/core/atelier';
import { XMAX, enonceDe, estInequation, racines } from '@/lab-engine/models/signes/modele';
import { ecrireCalcul, ecrireEnonce, ecrireFacteur } from '@/lab-engine/models/signes/moteur';
import { useSuivi } from '../cadre/pieces';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Roberval, geoPoids, laiton } from '../commun/Roberval';
import { Etiquette, Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bois, enduit, repeter } from '../svt3d/textures';
import { Chaussee, Moto } from '../svt3d/vehicules';
import { Maison } from '../svt3d/village';
import { useEcran } from '../svt3d/verrerie';
import { useAnime } from '../figures/Objets3D';
import { lignesSignes } from './tableau';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const brun = () => mat('brun', () => new THREE.MeshStandardMaterial({ ...repeter(bois('sombre'), 1, 1), roughness: 0.8 }));
const beton = () => mat('beton', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#c9c4b8'), 2, 1), roughness: 0.95 }));
const uni = (c, o = 1) => mat(`u${c}${o}`, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.65, transparent: o < 1, opacity: o, side: THREE.DoubleSide, depthWrite: o === 1 }));
/** Un kilomètre de route mesure K unités dans la scène. */
const K = 0.5;
const ROUTE = 1.7;
const VERT = '#1f9d4d';
const ROUGE = '#d2422f';

/** Bornes kilométriques : un seul dessin pour les 19 nombres, un maillage par borne. */
function Bornes({ actif, onSelect }) {
  const n = 2 * XMAX + 1;
  const tex = useEcran(
    (c, l, h) => {
      const w = l / n;
      for (let i = 0; i < n; i++) {
        c.fillStyle = '#f5f2e8';
        c.fillRect(i * w, 0, w, h);
        c.fillStyle = i === XMAX ? '#17823b' : '#c8261e';
        c.fillRect(i * w, 0, w, h * 0.3);
        c.fillStyle = '#1b2740';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '800 66px system-ui, sans-serif';
        c.fillText(fr(i - XMAX), (i + 0.5) * w, h * 0.65);
      }
    },
    'bornes',
    { largeur: 1900, hauteur: 140 },
  );
  const g = useMemo(() => {
    const p = { corps: [], rouge: [], vert: [], face: [] };
    for (let i = 0; i < n; i++) {
      const x = (i - XMAX) * K;
      p.corps.push(new THREE.BoxGeometry(0.38, 0.52, 0.18).translate(x, 0.25, 0));
      p[i === XMAX ? 'vert' : 'rouge'].push(new THREE.CylinderGeometry(0.19, 0.19, 0.18, 24, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).scale(1, 0.4, 1).translate(x, 0.51, 0));
      const f = new THREE.PlaneGeometry(0.36, 0.5).translate(x, 0.26, 0.093);
      const uv = f.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / n);
      p.face.push(f);
    }
    return Object.fromEntries(Object.entries(p).map(([k, l]) => [k, mergeGeometries(l)]));
  }, [n]);
  return (
    <Interactif nom="Bornes kilométriques" position={[0, 0, -ROUTE / 2 - 0.42]} hauteurNom={0.95} halo={false} actif={actif} onSelect={onSelect}>
      <mesh geometry={g.corps} material={beton()} castShadow receiveShadow />
      <mesh geometry={g.rouge} material={uni('#c8261e')} castShadow />
      <mesh geometry={g.vert} material={uni('#17823b')} castShadow />
      <mesh geometry={g.face}>
        <meshStandardMaterial map={tex} roughness={0.8} />
      </mesh>
    </Interactif>
  );
}

/** Mât de radio en treillis, avec ses ondes. */
function Antenne({ hauteur = 1.35 }) {
  const geo = useMemo(() => {
    const p = [[], []];
    const barre = (a, b, r = 0.014) => {
      const u = new THREE.Vector3(...a);
      const v = new THREE.Vector3(...b);
      const g = new THREE.CylinderGeometry(r, r, u.distanceTo(v), 6);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().sub(u).normalize()));
      g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      return g;
    };
    const cote = (y) => 0.13 * (1 - (0.75 * y) / hauteur);
    const pieds = (y) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [i * cote(y), y, j * cote(y)]);
    const n = 7;
    for (let k = 0; k < n; k++) {
      const [a, b] = [pieds((k * hauteur) / n), pieds(((k + 1) * hauteur) / n)];
      const l = [];
      for (let i = 0; i < 4; i++) l.push(barre(a[i], b[i], 0.018), barre(a[i], b[(i + 1) % 4], 0.009), barre(b[i], b[(i + 1) % 4], 0.009));
      p[k % 2].push(...l);
    }
    return p.map((l) => mergeGeometries(l));
  }, [hauteur]);
  const ondes = useRef([]);
  useAnime((t) => {
    ondes.current.forEach((o, i) => {
      if (!o) return;
      const k = t ? (TEMPS.value * 0.35 + i / 3) % 1 : (i + 0.5) / 3;
      o.scale.setScalar(0.2 + k * 1.1);
      o.material.opacity = 0.55 * (1 - k);
    });
  });
  return (
    <>
      <mesh position={[0, 0.04, 0]} material={beton()} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.12, 0.6]} />
      </mesh>
      {geo.map((g, k) => (
        <mesh key={k} geometry={g} material={uni(k ? '#f3f1ea' : '#c8261e')} castShadow />
      ))}
      <mesh position={[0, hauteur + 0.18, 0]} material={uni('#dfe4e8')}>
        <cylinderGeometry args={[0.012, 0.02, 0.4, 8]} />
      </mesh>
      <mesh position={[0, hauteur + 0.4, 0]}>
        <sphereGeometry args={[0.05, 16, 12]} />
        <meshStandardMaterial color="#ff4a3a" emissive="#ff2a1a" emissiveIntensity={1.4} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(o) => (ondes.current[i] = o)} position={[0, hauteur + 0.3, 0]}>
          <torusGeometry args={[0.6, 0.016, 8, 60]} />
          <meshBasicMaterial color="#2b7fff" transparent depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

function Drapeau({ x, ...props }) {
  const toile = useRef();
  const geo = useMemo(() => new THREE.PlaneGeometry(0.44, 0.28, 12, 2).translate(0.22, 0, 0), []);
  useAnime((t) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 9 - (t ? TEMPS.value * 5 : 0)) * 0.05 * (p.getX(i) / 0.44));
    p.needsUpdate = true;
  });
  return (
    <group {...props}>
      <mesh position={[0, 0.5, 0]} material={brun()} castShadow>
        <cylinderGeometry args={[0.018, 0.022, 1, 10]} />
      </mesh>
      <mesh ref={toile} geometry={geo} position={[0.01, 0.86, 0]} material={uni('#f0a51e')} castShadow />
      <Etiquette position={[0, 1.2, 0]} variante="fg-aire">{fr(x)}</Etiquette>
    </group>
  );
}

/** Moto dont la roue tourne quand x change ; on la fait glisser le long de la route. */
function Motard({ x, actions, actif }) {
  const ref = useRef();
  const avance = useRef(0);
  useSuivi(x * K, (v) => {
    if (ref.current) ref.current.position.x = v;
    avance.current = v / 0.62;
  }, 4);
  const plan = useMemo(() => planHorizontal(0.4), []);
  return (
    <group ref={ref} position={[0, 0, 0.12]}>
      <Glisser plan={plan} onGlisse={(p) => actions.placer(p.x / K)} onTouche={() => actions.voir('moto-x')}>
        <group scale={0.66}>
          <Moto couleur="#1553c1" avance={avance}>
            <Habitant qui="homme" allure={1} pose="conduire" position={[-0.22, 0, 0]} />
          </Moto>
        </group>
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={uni('#f0a51e', 0.75)} visible={actif}>
          <ringGeometry args={[0.62, 0.7, 48]} />
        </mesh>
      </Glisser>
      <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0]} material={uni('#f0a51e')}>
        <planeGeometry args={[0.05, ROUTE - 0.25]} />
      </mesh>
      <Etiquette position={[0, 1.95, 0]} variante="fg-aire">x = {fr(x)}</Etiquette>
    </group>
  );
}

/** Zone de route peinte entre deux positions (km). */
const Zone = ({ de, a, vrai }) => (
  <mesh position={[((de + a) / 2) * K, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]} material={uni(vrai ? VERT : ROUGE, vrai ? 0.62 : 0.32)}>
    <planeGeometry args={[(a - de) * K - 0.05, ROUTE - 0.1]} />
  </mesh>
);

function Poids({ v }) {
  if (v <= 0) return null;
  return (
    <>
      <mesh geometry={geoPoids()} material={laiton()} scale={1.1 + Math.cbrt(v) * 0.5} castShadow />
      <Etiquette position={[0, 0.72 + Math.cbrt(v) * 0.06, 0]} variante="fg-aire">{fr(v)}</Etiquette>
    </>
  );
}
function BalanceMembres({ e, r }) {
  const g = useMemo(() => r.gauche, [r.gauche]);
  return (
    <group>
      <mesh position={[0, 0.3, 0]} material={brun()} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.1, 1.15]} />
      </mesh>
      {[[-1.35, -0.4], [1.35, -0.4], [-1.35, 0.4], [1.35, 0.4]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.13, z]} material={brun()} castShadow>
          <boxGeometry args={[0.12, 0.28, 0.12]} />
        </mesh>
      ))}
      <group position={[0, 0.35, 0]}>
        <Roberval ecart={Math.max(-3, Math.min(3, (g - e.c) * 0.9))} gauche={<Poids v={g} />} droite={<Poids v={e.c} />} />
      </group>
      {e.c < 0 && <Etiquette position={[1.12, 1.6, 0]} variante="fg-diagonale">{fr(e.c)} : impossible</Etiquette>}
    </group>
  );
}

/** Tuile du produit : côtés |f₁| et |f₂|, verte si le produit est positif, rouge s'il est négatif. */
function Tuile({ e, r }) {
  const [u, v] = r.facteurs;
  const k = Math.min(0.36, 2.7 / Math.max(Math.abs(u), 1), 1.75 / Math.max(Math.abs(v), 1));
  const [l, h] = [Math.max(0.035, Math.abs(u) * k), Math.max(0.035, Math.abs(v) * k)];
  const p = u * v;
  const y0 = 0.72;
  const grille = useMemo(() => {
    const t = [];
    for (let x = 1; x < Math.abs(u); x++) t.push(new THREE.BoxGeometry(0.012, h, 0.012).translate(-l / 2 + x * k, 0, 0));
    for (let y = 1; y < Math.abs(v); y++) t.push(new THREE.BoxGeometry(l, 0.012, 0.012).translate(0, -h / 2 + y * k, 0));
    return t.length ? mergeGeometries(t) : null;
  }, [u, v, k, l, h]);
  return (
    <group>
      <mesh position={[0, 0.66, 0]} material={brun()} castShadow receiveShadow>
        <boxGeometry args={[3.3, 0.1, 0.6]} />
      </mesh>
      {[-1.45, 1.45].map((x) => (
        <mesh key={x} position={[x, 0.32, 0]} material={brun()} castShadow>
          <boxGeometry args={[0.12, 0.64, 0.5]} />
        </mesh>
      ))}
      <group position={[0, y0 + h / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[l, h, 0.12]} />
          <meshPhysicalMaterial color={p > 0 ? VERT : p < 0 ? ROUGE : '#f0a51e'} roughness={0.35} clearcoat={0.6} />
        </mesh>
        {grille && <mesh geometry={grille} position={[0, 0, 0.062]} material={uni('#ffffff', 0.75)} />}
        <Etiquette position={[0, h / 2 + 0.2, 0]} variante="fg-mesure">{`${ecrireFacteur(e.f[0])} = ${fr(u)}`}</Etiquette>
        <Etiquette position={[l / 2 + 0.62, 0, 0]} variante="fg-mesure">{`${ecrireFacteur(e.f[1])} = ${fr(v)}`}</Etiquette>
      </group>
      <Etiquette position={[-l / 2 - 0.75, y0 + h / 2, 0]} variante={p < 0 ? 'fg-diagonale' : 'fg-aire'}>{`produit = ${fr(p)}`}</Etiquette>
    </group>
  );
}

function Ardoise({ m, r }) {
  const e = enonceDe(m.enonce);
  const t = lignesSignes(m);
  const tex = useEcran(
    (c, l, h) => {
      c.fillStyle = '#1f3a34';
      c.fillRect(0, 0, l, h);
      c.fillStyle = 'rgba(255,255,255,.03)';
      for (let i = 0; i < 60; i++) c.fillRect((i * 211) % l, (i * 97) % h, 170, 3);
      const craie = (txt, x, y, taille, col = '#f4f6f2', al = 'center', max = l - 60) => ((c.font = `700 ${taille}px "Comic Sans MS", "Segoe Print", system-ui`), (c.textAlign = al), (c.textBaseline = 'middle'), (c.fillStyle = col), c.fillText(txt, x, y, max));
      craie(ecrireEnonce(e), l / 2, h * 0.12, 92, '#ffe08a');
      if (!estInequation(e) || !t) {
        craie(`x = ${fr(m.x)}`, l / 2, h * 0.33, 66);
        craie(ecrireCalcul(e, m.x), l / 2, h * 0.5, 76);
        craie(r.vrai ? 'phrase vraie' : 'phrase fausse', l / 2, h * 0.67, 62, r.vrai ? '#8ff0a8' : '#ff9d8a');
      } else {
        const [x0, x1] = [l * 0.27, l - 36];
        const [y0, dy] = [h * 0.29, h * (t.lignes.length > 2 ? 0.125 : 0.18)];
        const n = t.bornes.length;
        const cx = (i) => x0 + ((i + 0.5) / (n + 1)) * (x1 - x0);
        const bx = (i) => x0 + ((i + 1) / (n + 1)) * (x1 - x0);
        c.strokeStyle = 'rgba(255,255,255,.7)';
        c.lineWidth = 4;
        c.strokeRect(36, y0 - dy / 2, x1 - 36, dy * (t.lignes.length + 1));
        c.beginPath();
        c.moveTo(x0, y0 - dy / 2);
        c.lineTo(x0, y0 + dy * (t.lignes.length + 0.5));
        for (let i = 0; i < t.lignes.length; i++) c.moveTo(36, y0 + dy * (i + 0.5)), c.lineTo(x1, y0 + dy * (i + 0.5));
        c.stroke();
        craie('x', (36 + x0) / 2, y0, 52);
        t.bornes.forEach((b, i) => craie(b, bx(i), y0, 54, '#ffe08a'));
        t.lignes.forEach((g, k) => {
          const y = y0 + dy * (k + 1);
          craie(g.nom, (36 + x0) / 2, y, 48, '#f4f6f2', 'center', x0 - 60);
          g.cases.forEach((v, i) => craie(v, cx(i), y, g.teintes ? 46 : 68, g.teintes?.[i] === 'ok' ? '#8ff0a8' : g.teintes?.[i] === 'non' ? '#ff9d8a' : v === '?' ? 'rgba(255,255,255,.4)' : '#f4f6f2', 'center', ((x1 - x0) / (n + 1)) * 0.72));
          g.zeros.forEach((v, i) => craie(m.bornes === null && g.teintes ? '?' : v, bx(i), y, v === '|' ? 60 : 46, v === '|' ? 'rgba(255,255,255,.45)' : '#ffe08a'));
        });
      }
      craie(r.solution ? `S = ${r.solution}` : 'S = …', l / 2, h * 0.9, 70, r.solution ? '#8ff0a8' : 'rgba(255,255,255,.5)');
    },
    JSON.stringify([m.enonce, m.x, m.drapeaux, m.essais, m.bornes, r.solution]),
    { largeur: 1100, hauteur: 720 },
  );
  return (
    <>
      <mesh position={[0, 0, -0.03]} material={brun()} castShadow receiveShadow>
        <boxGeometry args={[3.72, 2.5, 0.08]} />
      </mesh>
      <mesh position={[0, 0, 0.016]} receiveShadow>
        <planeGeometry args={[3.52, 2.3]} />
        <meshStandardMaterial map={tex} roughness={0.92} />
      </mesh>
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, -1.85, -0.06]} material={brun()} castShadow>
          <boxGeometry args={[0.11, 1.5, 0.1]} />
        </mesh>
      ))}
    </>
  );
}

const zoneHerbe = (q) => {
  const x = -13 + q() * 26;
  const z = q() < 0.6 ? -7 - q() * 7 : 2.2 + q() * 4;
  return [x, z];
};
const cadrage = (aspect) => {
  const d = Math.max(0.9, 1.12 / aspect);
  const cx = aspect < 0.9 ? 0 : 0.35;
  return { position: [cx, 4.5 * d, 10.4 * d], cible: [cx, 1.95, -1.4] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const e = enonceDe(m.enonce);
  const rac = racines(e);
  const bords = [-XMAX - 9, ...rac, XMAX + 9];
  const corde = r.antenne && m.x !== r.antenne.x;
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Route graduée, moto, antenne de radio et balance" controles={{ min: 2, max: 26, polaire: 1.5 }}>
      <Exterieur soleil={[-0.45, 0.72, 0.5]} etendueOmbres={8.5} brume={[30, 110]} />
      <Chaussee longueur={60} largeur={ROUTE} centrale={false} position={[0, 0.004, 0]} />
      {m.essais.map((t) => (
        <Zone key={t.rang} de={bords[t.rang]} a={bords[t.rang + 1]} vrai={t.vrai} />
      ))}
      <Bornes actif={sel === 'bornes-km'} onSelect={() => actions.voir('bornes-km')} />
      <Motard x={m.x} actions={actions} actif={sel === 'moto-x'} />
      {m.drapeaux.map((x) => (
        <Drapeau key={x} x={x} position={[x * K, 0, -ROUTE / 2 - 0.12]} />
      ))}
      {r.antenne && (
        <group position={[r.antenne.x * K, 0, -ROUTE / 2 - 1.05]}>
          <Antenne />
          <Etiquette position={[0.85, 0.75, 0]}>{`antenne : ${fr(r.antenne.x)}`}</Etiquette>
        </group>
      )}
      {corde && (
        <group position={[0, 0.035, ROUTE / 2 - 0.12]}>
          <mesh position={[((m.x + r.antenne.x) / 2) * K, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={uni('#ffffff')}>
            <planeGeometry args={[Math.abs(m.x - r.antenne.x) * K, 0.07]} />
          </mesh>
          <Etiquette position={[((m.x + r.antenne.x) / 2) * K, 0.16, 0.32]} variante="fg-mesure">{`distance ${fr(Math.abs(m.x - r.antenne.x))} km`}</Etiquette>
        </group>
      )}
      <Interactif position={[-2.35, 0, -3.5]} rotation={[0, 0.12, 0]} nom={e.genre === 'produit' ? 'Tuile du produit' : 'Balance des deux membres'} hauteurNom={2.6} halo={false} actif={sel === 'balance-membres'} onSelect={() => actions.voir('balance-membres')}>
        <group scale={1.15}>{e.genre === 'produit' ? <Tuile e={e} r={r} /> : <BalanceMembres e={e} r={r} />}</group>
      </Interactif>
      <Interactif position={[2.35, 2.6, -4.1]} rotation={[0, -0.12, 0]} nom="Tableau de signes" hauteurNom={1.5} halo={false} actif={sel === 'tableau-signes'} onSelect={() => actions.voir('tableau-signes')}>
        <group scale={1.12}>
          <Ardoise m={m} r={r} />
        </group>
      </Interactif>
      <Habitant qui="femme" allure={2} pose="montrer" position={[5.2, 0, -3.1]} rotation={[0, 3.6, 0]} />
      <Maison n={1} position={[-9.4, 0, -8.4]} rotation={[0, 0.5, 0]} />
      <Neem position={[-6.6, 0, -7.6]} graine={2} />
      <Baobab position={[8.6, 0, -9.5]} />
      <Herbes zone={zoneHerbe} nombre={520} />
    </SceneSVT>
  );
}
