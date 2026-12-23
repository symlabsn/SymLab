'use client';
// Fleur démontable : entière sur son support, éclatée le long de son axe, ou pièce après pièce posée
// en cercles sur la planche. Quand il ne reste que le pistil, l'ovaire s'ouvre et montre ses ovules.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { NOMBRE, demontee } from '@/lab-engine/models/fleur/modele';
import { Suiveur } from '../anatomie/pieces';
import { Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { mergeSimple, tube } from '../svt3d/faune';
import { corps } from '../svt3d/geometrie';
import { OVAIRE, anthere, etamine, etendard, matieres, petale, pistil, sepale } from './geometrie';

const DEUX_PI = Math.PI * 2;
/** Hauteur du bas de la fleur au-dessus de la planche ; elle descend quand la fleur se vide. */
const HAUT = 0.62;
const BAS = 0.24;
const INCLINE = 0.3;

export const cadrageFleur = (mode) => (aspect) => {
  const etroit = aspect < 0.95;
  const f = etroit ? 1.02 / aspect : Math.max(1, 1.1 / aspect);
  const v = {
    entiere: { d: 2.5, c: [0, 0.92, 0.02], e: [0.12, 0.72] },
    eclatee: { d: 3.7, c: [0, 1.02, 0], e: [0.35, 0.36] },
    planche: { d: 5.5, c: [0.04, 0.02, 0.18], e: [0, 1.35] },
    ovaire: { d: 1.25, c: [0.02, 0.53, 0], e: [0.16, 0.2] },
  }[mode];
  const d = v.d * f;
  const cible = [v.c[0] + d * (etroit ? 0.03 : 0), v.c[1] - d * (etroit ? 0.1 : 0.05), v.c[2]];
  const q = new THREE.Vector3(v.e[0], v.e[1], 1).normalize().multiplyScalar(d);
  return { position: [cible[0] + q.x, cible[1] + q.y, cible[2] + q.z], cible };
};
export const LIMITES_FLEUR = { min: 0.45, max: 11, polaire: 1.5 };
export const modeFleur = (f) => (f.ouvert ? 'ovaire' : f.detachees.sepale ? 'planche' : f.eclat > 25 ? 'eclatee' : 'entiere');

const AXE = new THREE.Vector3(0, 1, 0);
const m4 = (p, q = new THREE.Quaternion()) => new THREE.Matrix4().compose(new THREE.Vector3(...p), q, new THREE.Vector3(1, 1, 1));
/** Écart de chaque sorte de pièce quand on éclate la fleur : le long de l'axe, et vers l'extérieur. */
const ECART = { sepale: [-0.32, 0.18], petale: [-0.04, 0.3], etamine: [0.3, 0.12], pistil: [0.62, 0] };
/** Anneau de la planche, demi-tour de table et redressement des pièces posées. */
const ANNEAU = { sepale: [1.3, 0.12, 0.05], petale: [0.62, -0.35, 0.13], etamine: [0.13, -1.1, 0.045] };

/** Pièce qui rejoint en douceur sa place : dans la fleur, écartée, ou posée sur la planche. */
function PieceMobile({ sorte, i, n, dec = 0, posee, eclat, haut, children, onPrendre, refs }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const angle = -((i + dec) / n) * DEUX_PI + Math.PI / 2;
  const cible = useMemo(() => {
    const tourne = new THREE.Quaternion().setFromAxisAngle(AXE, angle);
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    if (posee) {
      const [r, pitch0, y] = ANNEAU[sorte];
      const pitch = pitch0 + (sorte === 'etamine' && i % 2 ? 0.24 : 0);
      p.set(r, 0, 0).applyQuaternion(tourne);
      p.y = y;
      q.copy(tourne).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), pitch));
      return { p, q };
    }
    const [a, r] = ECART[sorte];
    const M = m4([0, haut, 0], new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), INCLINE)).multiply(m4([0, a * eclat, 0], tourne)).multiply(m4([r * eclat, 0, 0]));
    M.decompose(p, q, new THREE.Vector3());
    return { p, q };
  }, [posee, eclat, haut, sorte, angle]);
  const pret = useRef(false);
  const depart = useRef({ cible: null, d: 1 });
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = pret.current && anime ? 1 - Math.exp(-Math.min(dt, 0.05) * (posee ? 3.4 : 6)) : 1;
    pret.current = true;
    if (depart.current.cible !== cible) depart.current = { cible, d: Math.max(1e-3, g.position.distanceTo(cible.p)), posee };
    const reste = g.position.distanceTo(cible.p);
    if (reste < 1e-4 && g.quaternion.angleTo(cible.q) < 1e-3) return;
    g.position.lerp(cible.p, k);
    // Au départ, la pièce se soulève avant de rejoindre la planche.
    if (posee && k < 1) g.position.y += Math.min(0.02, reste * 0.03);
    g.quaternion.slerp(cible.q, k);
    invalidate();
  });
  return (
    <group
      ref={(g) => {
        ref.current = g;
        if (refs && i === refs.i) refs.groupes.current[refs.id] = g;
      }}
      onClick={(e) => {
        e.stopPropagation();
        onPrendre?.();
      }}
    >
      {children}
    </group>
  );
}

/** Pistil : ovaire entier, ou ouvert en long avec ses ovules sur un bord. */
function geoOvaireOuvert() {
  const o = OVAIRE;
  const demi = corps({
    points: [0, 0.05, 0.12, 0.2].map((y, i) => new THREE.Vector3([0, 0, 0.004, 0.012][i], y, 0)),
    rayons: (t) => {
      const e = Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.86)) ** 0.7;
      return [o.large * (0.28 + 0.72 * e) * 1.55, o.haut * (0.22 + 0.78 * e) * 1.5];
    },
    segments: 40,
    radial: 40,
    haut: [1, 0, 0],
  });
  // On garde la moitié arrière : tout ce qui dépasse le plan de coupe est ramené dedans.
  const p = demi.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0) p.setZ(i, -p.getZ(i) * 0.86 - 0.0006);
  demi.computeVertexNormals();
  const r = alea(6);
  const ovules = [];
  const fils = [];
  for (let i = 0; i < 14; i++) {
    const y = 0.022 + (i / 13) * 0.152;
    const s = i % 2 ? 1 : -1;
    const x = 0.004 * (y / 0.2) + s * 0.0075;
    const g = new THREE.SphereGeometry(0.0062 + r() * 0.0006, 20, 14);
    g.scale(1, 0.92, 0.95);
    g.translate(x, y, -0.004);
    ovules.push(g);
    fils.push(tube([[s * 0.021, y - 0.004, -0.012], [x + s * 0.004, y - 0.002, -0.008], [x, y, -0.005]], 0.0014, 0.0012, 6, 8));
  }
  return { demi, ovules: mergeSimple(ovules), fils: mergeSimple(fils) };
}
function Pistil({ ouvert, m }) {
  const g = useMemo(() => pistil(), []);
  const o = useMemo(() => geoOvaireOuvert(), []);
  const dedans = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe08e', roughness: 0.45, side: THREE.BackSide, clearcoat: 0.4 }), []);
  const mOvule = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f4f1cf', roughness: 0.3, clearcoat: 0.8, sheen: 0.4 }), []);
  useEffect(() => () => [dedans, mOvule].forEach((x) => x.dispose()), [dedans, mOvule]);
  return (
    <>
      {ouvert ? (
        <>
          <mesh geometry={o.demi} material={m.ovaire} castShadow />
          <mesh geometry={o.demi} material={dedans} />
          <mesh geometry={o.ovules} material={mOvule} castShadow />
          <mesh geometry={o.fils} material={dedans} />
        </>
      ) : (
        <mesh geometry={g.ovaire} material={m.ovaire} castShadow />
      )}
      <mesh geometry={g.style} material={m.style} castShadow />
      <mesh geometry={g.stigmate} material={m.stigmate} />
    </>
  );
}

/** Support : socle lourd, tige de métal et pince qui tient le pédoncule. */
function Support({ haut }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: '#b9c0c8', metalness: 0.9, roughness: 0.28 }), []);
  const m = matieres();
  const pedoncule = useMemo(() => tube([[0, 0, 0], [0, -0.09, 0.01], [0.004, -0.19, 0.0], [0.0, -0.3, -0.05]], 0.021, 0.013, 12, 24), []);
  const receptacle = useMemo(() => new THREE.SphereGeometry(0.032, 20, 14).scale(1, 0.8, 1), []);
  useFrame((_, dt) => {
    if (ref.current) ref.current.position.y += (haut - ref.current.position.y) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 3.4) : 1);
  });
  return (
    <>
      <mesh position={[0, 0.03, -1.62]} material={metal} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.06, 0.3]} />
      </mesh>
      <mesh position={[0, 0.7, -1.62]} material={metal} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 1.4, 20]} />
      </mesh>
      <group ref={ref} position={[0, haut, 0]}>
        <group rotation={[INCLINE, 0, 0]}>
          <mesh geometry={pedoncule} material={m.tige} castShadow />
          <mesh geometry={receptacle} material={m.tige} position={[0, -0.012, 0]} />
        </group>
        <mesh position={[0, -0.22, -0.88]} rotation={[Math.PI / 2, 0, 0]} material={metal} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 1.5, 14]} />
        </mesh>
        <mesh position={[0, -0.22, -0.11]} material={metal} castShadow>
          <boxGeometry args={[0.07, 0.06, 0.05]} />
        </mesh>
        <mesh position={[0, -0.22, -1.62]} material={metal} castShadow>
          <boxGeometry args={[0.1, 0.09, 0.1]} />
        </mesh>
      </group>
    </>
  );
}
/** Planche blanche à trois cercles : un anneau par sorte de pièce. */
function Planche({ visible }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#f7f8f4';
    g.fillRect(0, 0, 1024, 1024);
    for (const [r, t] of [[0.6, '#d2513f'], [1.24, '#d2513f'], [1.6, '#6c8a35']]) {
      g.strokeStyle = t;
      g.globalAlpha = 0.5;
      g.lineWidth = 4;
      g.setLineDash([14, 12]);
      g.beginPath();
      g.arc(512, 512, (r / 1.75) * 512, 0, DEUX_PI);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow visible={visible}>
      <circleGeometry args={[1.75, 72]} />
      <meshStandardMaterial map={tex} roughness={0.75} />
    </mesh>
  );
}

/** Repères des légendes : [groupe, point dans le repère de la pièce]. */
const LIEUX = {
  sepale: ['sepale', [0.2, -0.03, 0]],
  petale: ['petale', [0.4, 0.28, 0]],
  filet: ['etamine', [0.12, 0.2, 0]],
  anthere: ['etamine', null],
  stigmate: ['pistil', [0.004, 0.477, 0]],
  style: ['pistil', [0.031, 0.33, 0]],
  ovaire: ['pistil', [0.012, 0.09, 0.02]],
  ovule: ['pistil', [0.0075, 0.07, 0]],
};

export default function Fleur3D({ f, actions, choisi, calque }) {
  const m = matieres();
  const fini = demontee(f);
  const haut = f.detachees.petale >= 5 ? BAS + 0.1 : f.detachees.sepale ? 0.5 : HAUT;
  const eclat = f.eclat / 100;
  const groupes = useRef({});
  const g = useMemo(
    () => ({
      petales: [etendard(), ...[1, 2, 3, 4].map((i) => petale(i))],
      sepale: sepale(),
      etamines: Array.from({ length: 10 }, (_, i) => etamine(i)),
      anthere: anthere(),
    }),
    [],
  );
  const prendre = (sorte, organe) => () => actions.piece(sorte, organe);
  const { size } = useThree();
  const ids = useMemo(() => {
    const l = f.ouvert ? ['stigmate', 'style', 'ovaire', 'ovule'] : ['sepale', 'petale', 'filet', 'anthere', 'stigmate', 'style', 'ovaire'];
    if (size.width >= 600) return l;
    const rang = (id) => (id === choisi ? 0 : f.vus.includes(id) ? 2 : 1);
    return [...l].sort((a, b) => rang(a) - rang(b)).slice(0, 4);
  }, [f.ouvert, f.vus, choisi, size.width]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      const [nom, p] = LIEUX[id];
      const o = groupes.current[nom];
      if (!o) return false;
      const q = p ?? g.etamines[3].bout;
      o.localToWorld(sortie.set(...q));
      return true;
    },
    [g],
  );
  const pose = (sorte, i) => i < f.detachees[sorte];
  const N = NOMBRE;
  return (
    <>
      <Laboratoire table={[16, 9]} etendueOmbres={3.2} plateau="resine" soleil={[-0.5, 0.85, 0.45]} />
      <pointLight position={[1.6, 2.6, 2.2]} intensity={3.2} distance={8} decay={1.6} color="#fff3e2" />
      <Planche visible />
      <Support haut={haut} />
      {g.petales.map((geo, i) => (
        <PieceMobile key={`p${i}`} sorte="petale" i={i} n={N.petale} posee={pose('petale', i)} eclat={eclat} haut={haut} onPrendre={prendre('petale', 'petale')} refs={{ i: 4, id: 'petale', groupes }}>
          <mesh geometry={geo} material={i ? m.petale : m.etendard} castShadow receiveShadow />
        </PieceMobile>
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <PieceMobile key={`s${i}`} sorte="sepale" i={i} n={N.sepale} dec={0.5} posee={pose('sepale', i)} eclat={eclat} haut={haut} onPrendre={prendre('sepale', 'sepale')} refs={{ i: 3, id: 'sepale', groupes }}>
          <mesh geometry={g.sepale} material={m.calice} castShadow />
          <mesh geometry={g.sepale} material={m.rouge} receiveShadow />
        </PieceMobile>
      ))}
      {g.etamines.map((e, i) => (
        <PieceMobile key={`e${i}`} sorte="etamine" i={i} n={N.etamine} dec={0.5} posee={pose('etamine', i)} eclat={eclat} haut={haut} onPrendre={prendre('etamine', 'filet')} refs={{ i: 3, id: 'etamine', groupes }}>
          <mesh geometry={e.filet} material={m.filet} castShadow />
          <mesh
            geometry={g.anthere}
            material={m.anthere}
            position={e.bout}
            rotation={[0, e.incline, 0]}
            castShadow
            onClick={(x) => {
              x.stopPropagation();
              actions.piece('etamine', 'anthere');
            }}
          />
        </PieceMobile>
      ))}
      <PieceMobile sorte="pistil" i={0} n={1} dec={0.25} posee={false} eclat={eclat} haut={haut} onPrendre={() => (fini ? actions.ouvrir() : actions.organe('ovaire'))} refs={{ i: 0, id: 'pistil', groupes }}>
        <Pistil ouvert={f.ouvert} m={m} />
      </PieceMobile>
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
