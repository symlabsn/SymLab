'use client';
// Prisme droit en carton : charnières sur les arêtes, patron à plat sur le tapis de coupe,
// couches de 1 cm, puis l'étal de la vendeuse. 1 cm = 0,14 unité sur l'établi.
import { Edges, useCursor } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { nf } from '@/lab-engine/models/figures/modele';
import * as P from '@/lab-engine/models/prisme/modele';
import { Etiquette, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { repeter } from '../svt3d/textures';
import { useAnime } from '../figures/Objets3D';
import { Crayon, Equerre } from '../figures/materiel';
import { carreaux, kraft, tapis } from './carton';
import Etal from './Etal';

const K = 0.14;
const EP = 0.16; // épaisseur du carton, en cm
const COUL = { base: '#7db4f0', laterale: '#ffb050' };
const rad = (d) => (d * Math.PI) / 180;

/** Une face de carton que l'on peut toucher ; sa couleur dit son rôle une fois reconnu. */
function Carton({ id, geometry, position, role, choisie, transparent, onTouche }) {
  const [survol, setSurvol] = useState(false);
  useCursor(survol);
  const tex = useMemo(() => repeter(kraft(), 0.1, 0.1), []);
  return (
    <mesh
      geometry={geometry}
      position={position}
      name={id}
      castShadow={!transparent}
      receiveShadow
      onClick={(e) => {
        if (e.delta > 6) return;
        e.stopPropagation();
        onTouche(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setSurvol(true);
      }}
      onPointerOut={() => setSurvol(false)}
    >
      <meshStandardMaterial
        key={transparent ? 't' : 'o'}
        {...tex}
        color={role ? COUL[role] : '#ffffff'}
        emissive="#f59e0b"
        emissiveIntensity={choisie ? 0.55 : survol ? 0.14 : 0}
        roughness={0.9}
        transparent={transparent}
        opacity={transparent ? 0.2 : 1}
        depthWrite={!transparent}
      />
      <Edges threshold={20} color={choisie ? '#b45309' : '#6b4a22'} lineWidth={choisie ? 3 : 1.4} />
    </mesh>
  );
}

/** Rectangles articulés l'un après l'autre à partir de la face posée. */
function Chaine({ ids, sens, cotes, h, charniere, face }) {
  const [i, ...reste] = ids;
  if (i === undefined) return null;
  const c = cotes[i];
  return (
    <group ref={charniere(i, sens)}>
      {face(`face-${i + 1}`, c, [(sens * c) / 2, EP / 2, 0], h)}
      <group position={[sens * c, 0, 0]}>
        <Chaine {...{ ids: reste, sens, cotes, h, charniere, face }} />
      </group>
    </group>
  );
}

function Solide({ p, r, face, actions }) {
  const S = useMemo(() => P.polygone({ base: p.base, a: p.a, b: p.b }), [p.base, p.a, p.b]);
  const n = S.length;
  const { h } = p;
  const xs = S.map((u) => u.x);
  const milieu = (Math.min(...xs) + Math.max(...xs)) / 2;
  const ym = Math.max(...S.map((u) => u.y));
  const { droite, gauche } = P.chaines(n);
  const R = droite.reduce((s, i) => s + r.cotes[i], 0);
  const G = gauche.reduce((s, i) => s + r.cotes[i], 0);
  const plat = p.depliage > 0.5;
  const groupe = useRef();
  const charnieres = useRef(new Map());
  const etat = useRef({ t: p.depliage, q: p.debout ? 1 : 0 });
  const charniere = (i, sens) => (g) => {
    if (g) charnieres.current.set(`f${i}`, { g, axe: 'z', angle: sens * rad(P.angleExterieur(S, sens > 0 ? i : (i + 1) % n)), ferme: true });
    else charnieres.current.delete(`f${i}`);
  };
  const base = (nom, sens) => (g) => {
    if (g) charnieres.current.set(nom, { g, axe: 'x', angle: (sens * Math.PI) / 2, ferme: false });
    else charnieres.current.delete(nom);
  };
  useAnime((_, dt) => {
    const e = etat.current;
    const butQ = p.debout && p.depliage === 0 ? 1 : 0;
    const vers = (v, but, vit) => v + Math.sign(but - v) * Math.min(Math.abs(but - v), dt * vit);
    // Le solide se couche avant de s'ouvrir, et se referme avant de se redresser.
    if (p.depliage > 0 ? e.q <= 0.001 : true) e.t = vers(e.t, p.depliage, 0.6);
    if (butQ === 0 || e.t <= 0.001) e.q = vers(e.q, butQ, 1.2);
    const doux = (x) => x * x * (3 - 2 * x);
    const t = doux(e.t);
    const a = (Math.PI / 2) * doux(e.q);
    for (const c of charnieres.current.values()) c.g.rotation[c.axe] = c.angle * (c.ferme ? 1 - t : t);
    if (groupe.current) {
      groupe.current.rotation.x = -a;
      groupe.current.position.set(-(milieu * (1 - t) + ((r.cotes[0] + R - G) / 2) * t), (h / 2) * Math.sin(a), (ym / 2) * Math.sin(a));
    }
  });
  const geoBase = useMemo(() => new THREE.ExtrudeGeometry(new THREE.Shape(S.map((u) => new THREE.Vector2(u.x, u.y))), { depth: EP, bevelEnabled: false }), [S]);
  const geoFaces = useMemo(
    () =>
      r.cotes.map((c) => {
        const g = new THREE.BoxGeometry(c, EP, h);
        // Textures en centimètres, pour que le carton ait le même grain partout.
        const [po, no, uv] = [g.attributes.position, g.attributes.normal, g.attributes.uv];
        for (let i = 0; i < uv.count; i++) if (Math.abs(no.getY(i)) > 0.5) uv.setXY(i, po.getX(i), po.getZ(i));
        return g;
      }),
    [r.cotes, h],
  );
  const geoCouche = useMemo(() => {
    const c = { x: S.reduce((s, u) => s + u.x, 0) / n, y: S.reduce((s, u) => s + u.y, 0) / n };
    return new THREE.ExtrudeGeometry(new THREE.Shape(S.map((u) => new THREE.Vector2(c.x + (u.x - c.x) * 0.955, c.y + (u.y - c.y) * 0.955))), { depth: 0.94, bevelEnabled: false });
  }, [S, n]);
  useEffect(() => () => geoFaces.forEach((g) => g.dispose()), [geoFaces]);
  const vitre = p.couches > 0;
  const props = (id) => ({ id, role: p.roles[id], choisie: face === id, transparent: vitre, onTouche: actions.toucher });
  const rect = (id, _c, position) => <Carton key={id} geometry={geoFaces[Number(id.slice(5)) - 1]} position={position} {...props(id)} />;
  return (
    <group position={[0, 0.03, 0]} scale={K}>
      <group ref={groupe}>
        {rect('face-1', r.cotes[0], [r.cotes[0] / 2, EP / 2, 0])}
        <group position={[r.cotes[0], 0, 0]}>
          <Chaine ids={droite} sens={1} cotes={r.cotes} h={h} charniere={charniere} face={rect} />
        </group>
        <Chaine ids={gauche} sens={-1} cotes={r.cotes} h={h} charniere={charniere} face={rect} />
        <group position={[0, 0, h / 2]} ref={base('b1', 1)}>
          <Carton geometry={geoBase} position={[0, 0, -EP]} {...props('base-1')} />
        </group>
        <group position={[0, 0, -h / 2]} ref={base('b2', -1)}>
          <Carton geometry={geoBase} {...props('base-2')} />
        </group>
        {Array.from({ length: p.couches }, (_, i) => (
          <mesh key={i} geometry={geoCouche} position={[0, 0, -h / 2 + i + 0.03]} castShadow receiveShadow>
            <meshPhysicalMaterial map={carreaux()} color={i % 2 ? '#2fb6a3' : '#8fe3d6'} roughness={0.35} clearcoat={0.3} />
          </mesh>
        ))}
        {p.montrer && !plat && (
          <>
            {S.map((u, i) => {
              const v = S[(i + 1) % n];
              return (
                <Etiquette key={i} position={[(u.x + v.x) / 2 + ((v.y - u.y) / r.cotes[i]) * 0.6, (u.y + v.y) / 2 - ((v.x - u.x) / r.cotes[i]) * 0.6, h / 2 + 0.2]} variante="fg-mesure">
                  {`${nf(r.cotes[i])} cm`}
                </Etiquette>
              );
            })}
            <Etiquette position={[S[1].x + 0.9, S[1].y + 0.2, 0]} variante="fg-aire">{`hauteur : ${nf(h)} cm`}</Etiquette>
          </>
        )}
        {p.montrer && plat && (
          <>
            {[[0, 0], ...droite.map((i, k) => [i, r.cotes[0] + droite.slice(0, k).reduce((s, j) => s + r.cotes[j], 0)]), ...gauche.map((i, k) => [i, -gauche.slice(0, k + 1).reduce((s, j) => s + r.cotes[j], 0)])].map(([i, x]) => (
              <Etiquette key={i} position={[x + r.cotes[i] / 2, 0.3, 0]} variante="fg-mesure">
                {`${nf(r.cotes[i])} cm`}
              </Etiquette>
            ))}
            <Etiquette position={[-G - 3.2, 0.3, 0]} variante="fg-aire">{`hauteur : ${nf(h)} cm`}</Etiquette>
          </>
        )}
      </group>
      <Etiquette position={[-P.FEUILLE.x / 4, 0.3, plat ? P.FEUILLE.y / 2 - 1.2 : 6.5]} variante={plat ? (r.patron.tient ? 'fg-aire' : 'fg-diagonale') : 'fg-mesure'}>
        {plat ? `patron : ${nf(r.patron.longueur)} cm sur ${nf(r.patron.largeur)} cm${r.patron.tient ? ', il tient sur la feuille' : ', il dépasse'}` : `feuille de carton : ${P.FEUILLE.x} cm sur ${P.FEUILLE.y} cm`}
      </Etiquette>
    </group>
  );
}

function Etabli(props) {
  const L = P.FEUILLE.x * K;
  const l = P.FEUILLE.y * K;
  return (
    <>
      <Laboratoire table={[8.4, 5.8]} etendueOmbres={5} soleil={[-0.5, 0.85, 0.3]} />
      <mesh position={[0, 0.013, 0]} receiveShadow castShadow>
        <boxGeometry args={[L + 0.12, 0.026, l + 0.12]} />
        <meshStandardMaterial color="#174f41" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.0275, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[L, l]} />
        <meshStandardMaterial map={tapis(P.FEUILLE.x, P.FEUILLE.y)} roughness={0.75} />
      </mesh>
      <Crayon position={[1.4, 0.04, -2.3]} rotation={[0, 0.12, 0]} couleur="#17823b" />
      <Equerre position={[3.2, 0.003, 1.2]} rotation={[0, 0.35, 0]} />
      <Solide {...props} />
    </>
  );
}

// Solide fermé : vue rapprochée. Patron ouvert : vue de dessus de toute la feuille.
const cadrageSolide = (aspect) => {
  const d = aspect > 0.95 ? 4.3 : 4.1 / aspect;
  return { position: [d * 0.4, d * 0.56, d * 0.76], cible: [-0.1, 0.35, 0] };
};
const cadragePatron = (aspect) => {
  const d = aspect > 0.95 ? Math.max(6.1, 6.9 / aspect) : 6 / aspect;
  return { position: [0, d * 0.9, d * 0.44], cible: [0, 0, 0.1] };
};
const cadrageEtal = (aspect) => {
  const k = aspect > 1 ? 1 : Math.min(1.7, 1 / aspect);
  return { position: [0.5, 4.4 + 2.3 * k, 1 + 7.2 * k], cible: [0.1, 5, 0] };
};

export default function Scene3D({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const face = useStore(store, (s) => s.extra?.face ?? null);
  const objet = p.station === 'objet';
  return (
    <SceneSVT key={objet ? 'etal' : 'etabli'} api={api} cadrage={objet ? cadrageEtal : p.depliage > 0.5 ? cadragePatron : cadrageSolide} label={objet ? 'Étal de la vendeuse d’arachides, avec tes boîtes en carton' : 'Prisme droit en carton sur un tapis quadrillé : touche une face, déplie le patron'} controles={objet ? { min: 1.5, max: 22, polaire: 1.5 } : { min: 1.4, max: 12, polaire: 1.4 }} exposition={objet ? 1 : 0.95}>
      {objet ? <Etal p={p} r={r} /> : <Etabli {...{ p, r, face, actions }} />}
    </SceneSVT>
  );
}
