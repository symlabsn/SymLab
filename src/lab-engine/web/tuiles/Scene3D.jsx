'use client';
// Le chantier du carreleur : une terrasse se couvre de carreaux de ciment. Grand carreau de côté x,
// bandes de x sur 1, petits carreaux de 1 sur 1. Les parties retirées sont hachurées en rouge.
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as M from '@/lab-engine/models/tuiles/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Etiquette, Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Sac } from '../svt3d/ferme';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse, MurEnceinte, TasSable } from '../svt3d/objets';
import { bois, enduit, metalBrosse, repeter } from '../svt3d/textures';
import { useAnime } from '../figures/Objets3D';
import { geoDalle, matCarreau, matRetire, matTranche } from './carreaux';

const U = 0.42;
const EP = 0.1;
const cache = {};
const mat = (cle, f) => (cache[cle] ??= f());
const latte = () => mat('latte', () => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.2, 4), roughness: 0.7 }));
const chape = () => mat('chape', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#aaa69b'), 5, 4), roughness: 0.96 }));
const acier = () => mat('acier', () => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#aab4bd', metalness: 0.8, roughness: 0.35 }));

/** Un carreau qui descend à sa place, l'un après l'autre. */
function Carreau({ p, ordre, depart, ox, oz }) {
  const ref = useRef();
  const moins = p.signe < 0;
  const y = moins ? EP + 0.045 : EP + (p.genre === '1' && p.rendu ? 0.05 : 0);
  useAnime((t) => {
    if (!ref.current) return;
    const s = t ? Math.min(1, Math.max(0, (t - depart.current - ordre * 0.045) / 0.38)) : 1;
    const e = 1 - (1 - s) ** 3;
    ref.current.position.y = y + (1 - e) * 1.3;
    ref.current.visible = s > 0;
  });
  return (
    <group ref={ref} position={[ox + (p.x + p.l / 2) * U, y, oz + (p.y + p.h / 2) * U]}>
      <mesh geometry={geoDalle(p.l, p.h, U, moins ? 0.03 : 0.09, moins)} material={moins ? matRetire() : [matTranche(), matTranche(), matCarreau(p.genre), matTranche(), matTranche(), matTranche()]} castShadow={!moins} receiveShadow />
    </group>
  );
}

/** Latte graduée d'un côté : un tronçon par longueur (x ou 1), avec son étiquette. */
function Cotes({ troncons, sens, ox, oz, total }) {
  let s = 0;
  return troncons.map(([l, nom, rouge], i) => {
    const c = (s + l / 2) * U;
    s += l;
    const pos = sens === 'h' ? [ox + c, EP + 0.02, oz - 0.2] : [ox - 0.2, EP + 0.02, oz + c];
    return (
      <group key={i}>
        <mesh position={pos} material={rouge ? matRetire() : latte()} castShadow>
          <boxGeometry args={sens === 'h' ? [l * U - 0.03, 0.07, 0.11] : [0.11, 0.07, l * U - 0.03]} />
        </mesh>
        <Etiquette position={sens === 'h' ? [pos[0], 0.3, pos[2] - 0.22] : [pos[0] - 0.26, 0.3, pos[2]]} variante={rouge ? 'fg-diagonale' : 'fg-mesure'}>
          {nom}
        </Etiquette>
      </group>
    );
  });
}

function Terrasse({ m, r }) {
  const depart = useRef(-99);
  const cle = m.scene === 'factoriser' ? `f${m.lot}${m.rangees}` : `d${m.c}${m.a}${m.d}${m.b}`;
  useEffect(() => {
    depart.current = TEMPS.value;
  }, [cle]);
  const [l, h] = m.scene === 'factoriser' ? M.dimensions(m) : [m.c * m.x + Math.max(0, m.a), m.d * m.x + Math.max(0, m.b)];
  const [ox, oz] = [(-l * U) / 2, (-h * U) / 2];
  const suite = (k, u, x) => [...Array.from({ length: k }, () => [x, 'x']), ...(u > 0 ? [[u, String(u)]] : [])];
  const cotesL = m.scene === 'factoriser' ? suite(1, m.rangees, m.x) : m.a < 0 ? [[m.c * m.x + m.a, M.binome(m.c, m.a)], [-m.a, String(-m.a), true]] : suite(m.c, m.a, m.x);
  const cotesH = m.scene === 'factoriser' ? suite(1, M.LOTS[m.lot][0] - m.rangees, m.x) : m.b < 0 ? [[m.d * m.x + m.b, M.binome(m.d, m.b)], [-m.b, String(-m.b), true]] : suite(m.d, m.b, m.x);
  // Places vides quand il manque des petits carreaux.
  const vides = m.scene === 'factoriser' ? M.pieces({ ...m, lot: m.lot }).length : 0;
  const trous = [];
  if (m.scene === 'factoriser') {
    const b = M.LOTS[m.lot][0] - m.rangees;
    const q = M.LOTS[m.lot][1];
    for (let i = 0; i < m.rangees; i++) for (let j = 0; j < b; j++) if (i * b + j >= q) trous.push([m.x + i, m.x + j]);
  }
  void vides;
  // Le coin rendu est posé sur les hachures.
  const rendu = m.a < 0 && m.b < 0 && m.scene === 'developper';
  return (
    <group>
      {r.pieces.map((p, i) => (
        <Carreau key={`${cle}-${p.genre}-${i}`} p={rendu && i >= r.pieces.length - m.a * m.b ? { ...p, rendu } : p} ordre={i} {...{ depart, ox, oz }} />
      ))}
      {trous.map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[ox + (x + 0.5) * U, 0.035, oz + (y + 0.5) * U]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[U * 0.44, U * 0.6, 4, 1, Math.PI / 4]} />
          <meshBasicMaterial color="#d8362a" toneMapped={false} />
        </mesh>
      ))}
      <Cotes troncons={cotesL} sens="h" {...{ ox, oz }} />
      <Cotes troncons={cotesH} sens="v" {...{ ox, oz }} />
    </group>
  );
}

/** x² − n² : le coin est ôté, puis la bande du haut pivote et vient fermer le rectangle. */
function Difference({ m }) {
  const bande = useRef();
  const v = useRef(m.coupe ? 1 : 0);
  const { x, n } = m;
  const [ox, oz] = [(-(x + n) * U) / 2, (-x * U) / 2];
  useAnime((t, dt) => {
    const but = m.coupe ? 1 : 0;
    v.current = t ? v.current + Math.sign(but - v.current) * Math.min(Math.abs(but - v.current), dt * 0.55) : but;
    const s = v.current * v.current * (3 - 2 * v.current);
    const g = bande.current;
    if (!g) return;
    const a = [(x - n) / 2, x - n / 2];
    const b = [x + n / 2, (x - n) / 2];
    g.position.set(ox + (a[0] + (b[0] - a[0]) * s) * U, EP + Math.sin(s * Math.PI) * 0.7, oz + (a[1] + (b[1] - a[1]) * s) * U);
    g.rotation.y = -s * (Math.PI / 2);
  });
  const l = [matTranche(), matTranche(), matCarreau('x2'), matTranche(), matTranche(), matTranche()];
  const cotes = m.coupe ? [[[x, 'x'], [n, String(n)]], [[x - n, `x − ${n}`]]] : [[[x, 'x']], [[x - n, `x − ${n}`], [n, String(n)]]];
  return (
    <group>
      <mesh position={[ox + (x / 2) * U, EP, oz + ((x - n) / 2) * U]} geometry={geoDalle(x, x - n, U, 0.09)} material={l} castShadow receiveShadow />
      <group ref={bande}>
        <mesh geometry={geoDalle(x - n, n, U, 0.09)} material={[matTranche(), matTranche(), matCarreau('x'), matTranche(), matTranche(), matTranche()]} castShadow receiveShadow />
      </group>
      {!m.coupe && <mesh position={[ox + (x - n / 2) * U, 0.05, oz + (x - n / 2) * U]} geometry={geoDalle(n, n, U, 0.03, true)} material={matRetire()} />}
      <Cotes troncons={cotes[0]} sens="h" {...{ ox, oz }} />
      <Cotes troncons={cotes[1]} sens="v" {...{ ox, oz }} />
      {!m.coupe && (
        <Etiquette position={[ox + (x - n / 2) * U, 0.35, oz + (x - n / 2) * U]} variante="fg-diagonale">
          {`− ${n * n}`}
        </Etiquette>
      )}
    </group>
  );
}

const Pile = ({ genre, l, h, n, ...props }) => (
  <group {...props}>
    {Array.from({ length: n }, (_, i) => (
      <mesh key={i} position={[Math.sin(i * 7) * 0.012, 0.075 + i * 0.075, Math.cos(i * 5) * 0.012]} rotation={[0, Math.sin(i * 3) * 0.05, 0]} geometry={geoDalle(l, h, U, 0.07)} material={[matTranche(), matTranche(), matCarreau(genre), matTranche(), matTranche(), matTranche()]} castShadow receiveShadow />
    ))}
  </group>
);

/** Scie à carrelage : table d'acier, disque et poignée. */
function Scie({ marche, ...props }) {
  const disque = useRef();
  useAnime((t, dt) => disque.current && t && marche && (disque.current.rotation.x += dt * 25));
  return (
    <group {...props}>
      <mesh position={[0, 0.42, 0]} material={acier()} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.05, 0.62]} />
      </mesh>
      {[[-0.48, -0.25], [0.48, -0.25], [-0.48, 0.25], [0.48, 0.25]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.2, z]} material={acier()} castShadow>
          <boxGeometry args={[0.05, 0.42, 0.05]} />
        </mesh>
      ))}
      <group ref={disque} position={[0.1, 0.52, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.012, 48]} />
          <meshStandardMaterial color="#dfe4e8" metalness={0.95} roughness={0.18} />
        </mesh>
      </group>
      <mesh position={[0.1, 0.66, -0.06]} castShadow>
        <boxGeometry args={[0.12, 0.2, 0.42]} />
        <meshPhysicalMaterial color="#e0861a" roughness={0.45} clearcoat={0.4} />
      </mesh>
    </group>
  );
}

function Seau(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.12, 0.3, 28, 1, true]} />
        <meshPhysicalMaterial color="#23272c" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 28]} />
        <meshStandardMaterial color="#8f8b82" roughness={1} />
      </mesh>
    </group>
  );
}

export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const [l, h] = m.scene === 'difference' ? [m.x + m.n, m.x] : m.scene === 'factoriser' ? [m.x + m.rangees + (r.manque < 0 ? 4 : 0), m.x + M.LOTS[m.lot][0] - m.rangees] : [m.c * m.x + Math.max(0, m.a), m.d * m.x + Math.max(0, m.b)];
  const cadrage = useCallback(
    (aspect) => {
      const [L, H] = [l * U + 1.7, h * U + 1.5];
      const d = Math.max(L / (0.69 * aspect), H / 0.72) * 0.94 + 0.7;
      return { position: [0.25, d * 0.66, d * 0.72], cible: [0.1, 0, -0.1] };
    },
    [l, h],
  );
  const vers = (id) => () => actions.voir(id);
  // Le matériel attend derrière la terrasse, quelle que soit sa taille.
  const [zf, xd] = [-(h * U) / 2 - 1.55, (l * U) / 2];
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Terrasse carrelée en construction" controles={{ min: 2, max: 24, polaire: 1.5 }}>
      <Exterieur soleil={[-0.5, 0.75, 0.42]} etendueOmbres={9} sol="sable" brume={[28, 90]} />
      <mesh position={[0, -0.03, 0]} material={chape()} receiveShadow castShadow>
        <boxGeometry args={[l * U + 1.1, 0.1, h * U + 1.1]} />
      </mesh>
      {m.scene === 'difference' ? <Difference m={m} /> : <Terrasse m={m} r={r} />}
      <Interactif position={[-1.75, 0, zf - 0.35]} nom="Grands carreaux de côté x" hauteurNom={1} rayon={1} actif={sel === 'carreau-x'} onSelect={vers('carreau-x')}>
        <Pile genre="x2" l={3} h={3} n={6} />
      </Interactif>
      <Interactif position={[0.3, 0, zf]} nom="Bandes et petits carreaux du lot" hauteurNom={1} rayon={1.2} actif={sel === 'lot-carreaux'} onSelect={vers('lot-carreaux')}>
        <Pile genre="x" l={4} h={1} n={7} position={[0, 0, -0.35]} />
        <Pile genre="1" l={1} h={1} n={6} position={[-0.4, 0, 0.45]} />
        <Pile genre="1" l={1} h={1} n={4} position={[0.25, 0, 0.5]} rotation={[0, 0.3, 0]} />
      </Interactif>
      <Interactif position={[2.35, 0, zf - 0.3]} rotation={[0, -0.35, 0]} nom="Scie à carrelage" hauteurNom={1} rayon={0.8} actif={sel === 'scie-carrelage'} onSelect={vers('scie-carrelage')}>
        <Scie marche={m.scene === 'difference' && m.coupe} />
      </Interactif>
      <Interactif position={[-xd - 0.2, 0.02, (h * U) / 2 + 0.75]} nom="Lattes qui marquent les côtés" hauteurNom={0.5} rayon={0.7} actif={sel === 'lattes-cotes'} onSelect={vers('lattes-cotes')}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[i * 0.05, 0.04 + i * 0.05, i * 0.12 - 0.2]} rotation={[0, 0.1 * i, 0]} material={latte()} castShadow>
            <boxGeometry args={[1.5, 0.05, 0.1]} />
          </mesh>
        ))}
      </Interactif>
      <Habitant qui="homme" allure={3} pose="accroupi" position={[xd + 0.75, 0.02, -0.15]} rotation={[0, Math.PI + 0.25, 0]} />
      <Habitant qui="enfant" allure={2} position={[-3.4, 0.02, zf - 0.8]} rotation={[0, -0.9, 0]} />
      <Seau position={[xd + 0.55, 0.02, 0.75]} />
      <group position={[3.7, 0, zf - 0.6]} scale={1.9}>
        <Sac texte="CIMENT" bande="#1f4f8f" couleur="#d9d4c5" />
        <Sac texte="CIMENT" bande="#1f4f8f" couleur="#d9d4c5" position={[0.34, 0, 0.05]} rotation={[0, 0.4, 0]} />
      </group>
      <TasSable rayon={1.1} hauteur={0.55} position={[-4.6, 0, zf - 1.7]} />
      <group position={[-0.6, 0, zf - 5.4]}>
        <BatimentClasse couleur="#f0dfbd" largeur={9} />
      </group>
      <MurEnceinte longueur={30} hauteur={1.8} position={[0, 0, -11.5]} />
      <Neem position={[4.6, 0, zf - 2.6]} />
      <Neem position={[-6.2, 0, zf - 4]} rotation={[0, 2, 0]} scale={1.15} />
      {m.scene === 'factoriser' && r.manque < 0 && (
        <Etiquette position={[((m.x + m.rangees) * U) / 2 + 0.9, 0.5, (-h * U) / 2]} variante="fg-diagonale">
          {`${fr(-r.manque)} en trop`}
        </Etiquette>
      )}
    </SceneSVT>
  );
}
