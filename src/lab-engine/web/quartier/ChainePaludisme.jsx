'use client';
// Chaîne de transmission du paludisme (SVT 6e, L9) : une personne malade, un anophèle agrandi, une
// personne saine. À chaque étape le moustique vole, pique ou digère, et deux loupes montrent le
// sang et le foie. Une barrière posée arrête la chaîne à l'endroit où elle agit.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { Etiquette, Exterieur, Interactif, Particules, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Bulle, Foie, Sang } from '../svt3d/loupe';
import { Anophele } from '../svt3d/moustiques';
import { MurEnceinte } from '../svt3d/objets';
import { EauStagnante, Moustiquaire, Natte, fondre } from '../svt3d/village';

const XA = -1.75;
const XC = 1.75;
export const cadragePaludisme = (aspect) => {
  const d = Math.max(5.2, 7.2 / Math.max(0.5, aspect));
  return { position: [0, 1.0 + d * 0.42, 0.2 + d * 0.92], cible: [0, 0.95, 0] };
};

const LIT = () => {
  const b = (l, h, p) => new THREE.BoxGeometry(l, h, p);
  return [
    [b(1.02, 0.09, 2.0), '#7d5230', [0, 0.27, 0]],
    ...[[-0.46, -0.96], [0.46, -0.96], [-0.46, 0.96], [0.46, 0.96]].map(([x, z]) => [b(0.07, 0.5, 0.07), '#6b4426', [x, 0.25, z]]),
    [b(0.98, 0.12, 1.92), '#ece6d9', [0, 0.37, 0]],
    [b(0.46, 0.08, 0.28), '#fbf8f0', [0, 0.45, -0.8]],
  ];
};
function Lit(props) {
  const geo = useMemo(() => fondre(LIT()), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), []);
  return <mesh geometry={geo} material={mat} castShadow receiveShadow {...props} />;
}

/** Durée écoulée (secondes d'animation) depuis le dernier changement de `cle`. */
function useDepuis(cle) {
  const debut = useRef({ cle, t: null });
  if (debut.current.cle !== cle) debut.current = { cle, t: null };
  return () => {
    debut.current.t ??= TEMPS.value;
    return TEMPS.value - debut.current.t;
  };
}
/** Renseigne un état React quand l'animation avance (par pas), pour les rares choses qui en dépendent. */
function useAvance(cle, duree, pas = 24) {
  const depuis = useDepuis(cle);
  const { anime } = useAmbiance();
  const [v, setV] = useState({ cle, k: 0 });
  useFrame(() => {
    const k = anime ? Math.round(Math.min(1, depuis() / duree) * pas) / pas : 1;
    if (v.cle !== cle || v.k !== k) setV({ cle, k });
  });
  return v.cle === cle ? v.k : 0;
}

// Où se tient le moustique (agrandi) à chaque étape : position, orientation, échelle.
const BRAS_A = [XA + 0.42, 0.555, 0.02];
const BRAS_C = [XC - 0.42, 0.555, 0.02];
const LIEUX = [
  { p: [0.05, 1.75, -0.5], r: 0.4, e: 1.1, vol: true },
  { p: BRAS_A, r: Math.PI, e: 1.45, vol: false },
  { p: [-0.05, 0.85, 0.2], r: 0.25, e: 2.3, vol: false },
  { p: BRAS_C, r: 0, e: 1.45, vol: false },
  { p: [0.15, 1.95, -0.7], r: 2.6, e: 1.1, vol: true },
];

function Moustique({ etape, arret, infection, plein }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const cle = `${etape}|${arret ?? ''}`;
  const depuis = useDepuis(cle);
  const depart = useRef(null);
  const derniere = useRef(cle);
  const [pose, setPose] = useState('vol');
  // Bloqué : il tourne au-dessus de la personne sans pouvoir se poser.
  const bloque = arret === 'moustiquaire' || arret === 'vetements';
  const but = useMemo(() => {
    if (!bloque) return LIEUX[etape];
    const s = etape === 0 || etape === 1 ? -1 : 1;
    return { p: [s * (arret === 'moustiquaire' ? 0.82 : 1.15), arret === 'moustiquaire' ? 1.25 : 1.05, 0.55], r: s < 0 ? Math.PI : 0, e: 1, vol: true, rebond: s };
  }, [etape, bloque, arret]);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    if (derniere.current !== cle || !depart.current) {
      derniere.current = cle;
      depart.current = { p: depart.current ? g.position.clone() : new THREE.Vector3(...but.p), r: g.rotation.y, e: g.scale.x };
    }
    const D = 2.2;
    const t = anime ? depuis() : 99;
    const k = Math.min(1, t / D);
    const q = k * k * (3 - 2 * k);
    v.set(...but.p);
    g.position.lerpVectors(depart.current.p, v, q);
    g.position.y += Math.sin(q * Math.PI) * 0.55;
    if (but.vol && k >= 1) {
      const w = TEMPS.value;
      g.position.x += Math.sin(w * 1.1) * 0.12 - (but.rebond ? but.rebond * 0.12 * Math.abs(Math.sin(w * 2.2)) : 0);
      g.position.y += Math.sin(w * 1.9) * 0.07;
    }
    let dr = but.r - depart.current.r;
    dr = Math.atan2(Math.sin(dr), Math.cos(dr));
    g.rotation.y = depart.current.r + dr * q;
    g.scale.setScalar(depart.current.e + (but.e - depart.current.e) * q);
    const suivante = but.vol || k < 0.96 ? 'vol' : 'posee';
    if (suivante !== pose) setPose(suivante);
  });
  return (
    <group ref={ref} position={LIEUX[0].p}>
      <Anophele pose={pose} plein={pose === 'posee' ? plein : etape === 2 ? 0.45 : 0} interieur={etape === 2 && pose === 'posee' && !arret} infection={infection} />
    </group>
  );
}

/** Plasmodiums qui passent par la trompe, du moustique vers la peau (ou l'inverse). */
function Passage({ lieu, sens }) {
  const [x, y, z] = lieu;
  return (
    <Particules
      nombre={14}
      taille={0.05}
      couleur="#7b3fc4"
      opacite={0.95}
      init={(i, p, r) => {
        p.vie = 1.1;
        p.age = r() * 1.1;
        p.x = x;
        p.z = z;
      }}
      maj={(p, dt) => {
        p.age += dt;
        const k = p.age / p.vie;
        const u = sens > 0 ? k : 1 - k;
        p.x = x + (x < 0 ? -1 : 1) * (0.05 + 0.13 * u);
        p.y = y + 0.13 * (1 - u) + 0.01;
        p.z = z + 0.02;
        return p.age < p.vie;
      }}
    />
  );
}

export default function ChainePaludisme({ store, actions, api }) {
  const c = useStore(store, (s) => s.montage.chaine);
  const arret = useStore(store, (s) => s.extra?.arret ?? null);
  const station = useStore(store, (s) => s.extra?.vueChaine ?? 0);
  const { qualite } = useAmbiance();
  const e = c.etape;
  const a = (id) => c.barrieres.includes(id);
  const nuit = e === 1 || e === 3 || arret === 'moustiquaire' || arret === 'vetements';
  const avance = useAvance(`${e}|${arret ?? ''}`, e === 2 ? 11 : 9);
  const soigne = a('soin');
  const infection = e === 1 ? 0.12 : e === 2 ? 0.12 + 0.88 * avance : e >= 3 ? 1 : 0;
  // La personne saine tombe malade à la fin de la dernière étape.
  const malade2 = e === 4 && avance > 0.6;
  const detail = qualite === 'haute' ? 'proche' : 'loin';
  useEffect(() => {
    if (!api?.current) return;
    const etroit = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;
    const v = (p, d, dep) => api.current.viser(p, etroit ? d * 1.35 : d, dep);
    if (arret === 'eaux') v([0, 0.7, 0.4], 3.6, [0, 0.45, 1]);
    else if (arret === 'soin') v([XA, 0.95, 0], 4.2, [0.25, 0.45, 1]);
    else if (arret) v([e <= 1 ? XA + 0.75 : XC - 0.75, 0.75, 0.1], 3.9, [0, 0.45, 1]);
    else if (e === 0) v([XA - 0.5, 0.85, 0], 4.6, [0.2, 0.42, 1]);
    else if (e === 1) v([XA + 0.3, 0.55, 0.05], 2.5, [0.35, 0.5, 1]);
    else if (e === 2) v([0, 1.15, 0.2], 3.1, [0.1, 0.35, 1]);
    else if (e === 3) v([XC - 0.3, 0.55, 0.05], 2.5, [-0.35, 0.5, 1]);
    else v([XC + 0.75, 0.85, 0], 4.9, [-0.2, 0.42, 1]);
  }, [e, arret, station, api]);
  return (
    <>
      <Exterieur soleil={nuit ? [0.35, 0.8, 0.6] : [-0.45, 0.75, 0.55]} etendueOmbres={5} sol="sable" nuit={nuit} intensite={3.6} />
      {nuit && <pointLight position={[0, 2.6, 2.4]} intensity={9} distance={8} color="#ffdca8" />}
      <MurEnceinte position={[0, 0, -4.6]} longueur={14} hauteur={1.8} />
      <Neem position={[-5.2, 0, -5.6]} graine={12} scale={0.8} />
      {/* Personne malade. */}
      <Interactif position={[XA, 0, 0]} onSelect={() => actions.allerEtape(0)} nom="Personne malade" rayon={0.95} hauteurNom={1.0} halo={false}>
        <Natte position={[0, 0, 0.1]} l={1.9} p={2.6} />
        <Lit />
        <Habitant qui="homme" allure={2} teint={1} pose="couche" manches={a('vetements')} detail={detail} position={[0, 0.43, 0]} rotation={[0, -Math.PI / 2, 0]} phase={1} />
        <Moustiquaire l={1.3} p={2.2} h={1.75} posee={a('moustiquaire')} />
      </Interactif>
      <Bulle position={[XA - 1.15, 1.55, 0.15]} rayon={0.56} rotation={[-0.12, 0.25, 0]}>
        <Sang infectes={soigne ? 0 : 0.42} graine={3} />
      </Bulle>
      <Etiquette position={[XA - 1.15, 0.82, 0.15]} variante="cu-tag">
        {soigne ? 'son sang, après le traitement' : 'dans son sang : plasmodiums'}
      </Etiquette>
      {soigne && <Habitant qui="femme" allure={5} teint={3} pose="montrer" detail={detail} position={[XA - 0.15, 0, -1.55]} rotation={[0, -Math.PI / 2 + 0.2, 0]} phase={2} />}
      {/* Personne saine. */}
      <Interactif position={[XC, 0, 0]} onSelect={() => actions.allerEtape(4)} nom="Personne saine au départ" rayon={0.95} hauteurNom={1.0} halo={false}>
        <Natte position={[0, 0, 0.1]} l={1.9} p={2.6} />
        <Lit />
        <Habitant qui="enfant" allure={1} teint={0} pose="couche" manches={a('vetements')} taille={1.12} detail={detail} position={[0, 0.43, -0.12]} rotation={[0, -Math.PI / 2, 0]} phase={3} />
        <Moustiquaire l={1.3} p={2.2} h={1.75} couleur="#dff0e6" posee={a('moustiquaire')} />
      </Interactif>
      <Bulle position={[XC + 1.15, 1.55, 0.15]} rayon={0.56} rotation={[-0.12, -0.25, 0]} fond={e === 4 && avance < 0.6 ? '#5a2c1e' : '#7a1f1c'}>
        {e === 4 && avance < 0.6 ? <Foie avance={avance / 0.6} /> : <Sang infectes={malade2 ? (avance - 0.55) : 0} graine={8} />}
      </Bulle>
      <Etiquette position={[XC + 1.15, 0.82, 0.15]} variante="cu-tag">
        {e < 4 ? 'son sang : pas de parasite' : avance < 0.6 ? 'dans son foie : ils se multiplient' : 'dans son sang : elle tombe malade'}
      </Etiquette>
      {/* Eau stagnante : sans elle, pas de moustiques. */}
      <Interactif position={[0, 0, 0.75]} onSelect={() => actions.basculerBarriere('eaux')} nom="Eau stagnante" rayon={0.55} hauteurNom={0.5}>
        <EauStagnante type="bassine" vide={a('eaux')} larves graine={4} />
      </Interactif>
      {!(a('eaux') && arret === 'eaux') && <Moustique etape={e} arret={arret} infection={infection} plein={e === 1 ? 1 : 0.15} />}
      {!arret && avance > 0.3 && (e === 1 || e === 3) && <Passage lieu={e === 1 ? BRAS_A : BRAS_C} sens={e === 1 ? -1 : 1} />}
      {e === 2 && !arret && (
        <Etiquette position={[0, 1.95, 0.2]} variante="cu-tag">
          jour {Math.max(1, Math.round(avance * 12))} : {avance < 0.35 ? 'dans l’estomac du moustique' : avance < 0.75 ? 'ils se multiplient sur l’estomac' : 'ils gagnent les glandes salivaires'}
        </Etiquette>
      )}
    </>
  );
}
