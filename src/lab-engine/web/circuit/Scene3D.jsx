'use client';
// 3D Simulation Engine (circuits) — la paillasse en 3D avec React Three Fiber.
// Tout ce qui est dessiné vient du montage et du résultat calculé par le modèle : on ne
// dessine jamais une valeur, une lampe allumée ou un écran qui ne viendrait pas du calcul.
// Gestes : glisser un appareil (souris ou doigt), toucher une borne puis une autre pour
// poser un fil, toucher le levier de l'interrupteur, faire tourner et zoomer la caméra.
import { useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { courantsFils } from '@/lab-engine/models/circuit/courants';
import { BORNES } from '@/lab-engine/models/circuit/modele';
import Fleches from '../commun/Fleches';
import { Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { Douille, Generateur, Interrupteur, Lampe, Multimetre, Pile, Resistor } from './Appareils3D';
import { BORNES_INFO, COULEURS_FILS, GEOMETRIE, nomBorne, positionBorne } from './geometrie';

const PLAN = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const FOV = 38;
const TABLE = [14, 7.4];
const SOLEIL = [-0.4, 0.85, 0.42];
// Hauteur des étiquettes au-dessus des appareils : celle de K1 (un bouton) monte plus haut
// pour ne jamais recouvrir ses bornes, même sur un petit écran.
// Celles des multimètres et du générateur sont derrière l'appareil, pour laisser voir l'écran.
const PLACE_ETIQUETTE = { multimetre: [1.5, -0.75], generateur: [1.15, -0.45], interrupteur: [1.2, 0] };

/** Distance de la caméra pour voir `largeur` dm de paillasse, quelle que soit la forme de l'écran. */
function distancePour(largeur, fov, aspect, minimum) {
  const v = (fov * Math.PI) / 180;
  const h = 2 * Math.atan(Math.tan(v / 2) * aspect);
  return Math.max(minimum, (1.04 * largeur) / 2 / Math.tan(h / 2));
}

/**
 * Cadrage : la caméra vise le centre du matériel posé et s'éloigne juste assez pour tout voir.
 * Écran en portrait (téléphone) : vue plus plongeante, pour garder la paillasse lisible.
 */
function cadrage(composants, aspect, fov = FOV) {
  const xs = composants.flatMap((c) => [c.x - GEOMETRIE[c.type].rayon, c.x + GEOMETRIE[c.type].rayon]);
  const zs = composants.flatMap((c) => [c.z - GEOMETRIE[c.type].rayon, c.z + GEOMETRIE[c.type].rayon]);
  const [x0, x1] = xs.length ? [Math.min(...xs), Math.max(...xs)] : [-3, 3];
  const [z0, z1] = zs.length ? [Math.min(...zs), Math.max(...zs)] : [-2, 2];
  // Décalage : la colonne du matériel couvre la gauche de l'écran, les commandes la droite.
  const large = aspect >= 1;
  const cible = new THREE.Vector3((x0 + x1) / 2 + (large ? 0.075 : 0.05) * (x1 - x0), 0, (z0 + z1) / 2 - (large ? 0.35 : 0.9));
  const elevation = large ? 0.86 : 1.02;
  const direction = new THREE.Vector3(0, Math.sin(elevation), Math.cos(elevation));
  const v = (fov * Math.PI) / 180;
  const dLargeur = distancePour(Math.max(4.5, x1 - x0 + 0.8), fov, aspect, 4);
  const dProfondeur = (1.15 * ((z1 - z0 + 0.6) * Math.sin(elevation) + 1.3 * Math.cos(elevation))) / (2 * Math.tan(v / 2));
  return { cible: cible.toArray(), position: cible.clone().addScaledVector(direction, Math.min(16, Math.max(dLargeur, dProfondeur))).toArray() };
}

function curseur(v) {
  if (typeof document !== 'undefined') document.body.style.cursor = v;
}

/** Borne : plot métallique en 3D et bouton accessible posé dessus (doigt, souris, clavier). */
function Borne3D({ c, nom, vertical, active, cible, actions }) {
  const pos = useMemo(() => {
    const g = GEOMETRIE[c.type].bornes[nom];
    return [g[0], g[1], g[2]];
  }, [c.type, nom]);
  const info = BORNES_INFO[nom];
  const nomLisible = nomBorne([c], { c: c.id, b: nom });
  return (
    <group position={pos}>
      {vertical ? (
        active && (
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.066, 0.066, 0.1, 24]} />
            <meshStandardMaterial color="#f5b000" emissive="#f5b000" emissiveIntensity={0.6} />
          </mesh>
        )
      ) : (
        <group position={[0, 0, -0.035]}>
          <Douille couleur={active ? '#f5b000' : info.couleur} />
        </group>
      )}
      {(active || cible) && (
        <mesh rotation={vertical ? [-Math.PI / 2, 0, 0] : [0, 0, 0]}>
          <ringGeometry args={[0.075, 0.105, 24]} />
          <meshBasicMaterial color={active ? '#f5b000' : '#1553c1'} transparent opacity={active ? 1 : 0.55} side={THREE.DoubleSide} />
        </mesh>
      )}
      <Html center zIndexRange={[8, 6]} style={{ pointerEvents: 'none' }}>
        <button
          type="button"
          className={`lb-borne3d${c.type === 'multimetre' ? ' lb-borne3d--douille' : ''}${active ? ' is-active' : ''}${cible ? ' is-cible' : ''}`}
          aria-label={active ? `${nomLisible} : fil en cours, touche une autre borne` : nomLisible}
          aria-pressed={active}
          data-borne={`${c.id}:${nom}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            actions.toucherBorne({ c: c.id, b: nom });
          }}
        />
      </Html>
    </group>
  );
}

/** Nom de la partie mobile touchée (levier), cherché en remontant du maillage à l'appareil. */
function partieDe(o) {
  for (let x = o; x; x = x.parent) if (x.userData?.partie) return x.userData.partie;
  return null;
}

function Equipement3D({ c, resultat, selectionne, outil, filDe, actions, controls }) {
  const drag = useRef(null);
  const g = GEOMETRIE[c.type];
  const [haut, recul] = PLACE_ETIQUETTE[c.type] ?? [0.7, 0];
  const verticales = c.type !== 'generateur' && c.type !== 'multimetre';
  const debut = (e) => {
    e.stopPropagation();
    const p = new THREE.Vector3();
    if (!e.ray.intersectPlane(PLAN, p)) return;
    drag.current = { dx: c.x - p.x, dz: c.z - p.z, x0: e.clientX, y0: e.clientY, bouge: false, partie: partieDe(e.object) };
    e.target.setPointerCapture(e.pointerId);
    if (controls) controls.enabled = false;
  };
  const deplacer = (e) => {
    const d = drag.current;
    if (!d) return;
    e.stopPropagation();
    if (!d.bouge && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 6) return;
    if (outil !== 'deplacer') return;
    const p = new THREE.Vector3();
    if (!e.ray.intersectPlane(PLAN, p)) return;
    d.bouge = true;
    actions.deplacer(c.id, p.x + d.dx, p.z + d.dz);
  };
  const fin = (e) => {
    const d = drag.current;
    if (!d) return;
    e.stopPropagation();
    e.target.releasePointerCapture?.(e.pointerId);
    if (controls) controls.enabled = true;
    drag.current = null;
    if (!d.bouge) actions.toucherComposant(c.id, d.partie);
  };
  const lecture = c.type === 'multimetre' ? resultat.lectures[c.id] : null;
  const etiquette =
    c.type === 'resistor'
      ? `${c.etiquette} · ${c.cache ? '? Ω' : `${c.R} Ω`}`
      : c.type === 'generateur'
        ? `${c.etiquette} · ${(c.E ?? 0).toFixed(1).replace('.', ',')} V`
        : c.type === 'lampe'
          ? `${c.etiquette}${c.grillee ? ' · grillée' : ''}`
          : c.type === 'interrupteur'
            ? `${c.etiquette} · ${c.ferme ? 'fermé' : 'ouvert'}`
            : c.etiquette;
  return (
    <group position={[c.x, 0, c.z]} rotation={[0, c.rot, 0]}>
      <group
        onPointerDown={debut}
        onPointerMove={deplacer}
        onPointerUp={fin}
        onPointerOver={(e) => {
          e.stopPropagation();
          curseur(outil === 'deplacer' ? 'grab' : 'pointer');
        }}
        onPointerOut={() => curseur('auto')}
      >
        {c.type === 'generateur' && <Generateur c={c} gen={resultat.generateurs[c.id]} />}
        {c.type === 'pile' && <Pile />}
        {c.type === 'resistor' && <Resistor c={c} />}
        {c.type === 'lampe' && <Lampe c={c} lampe={resultat.lampes[c.id]} />}
        {c.type === 'interrupteur' && <Interrupteur c={c} />}
        {c.type === 'multimetre' && <Multimetre c={c} lecture={lecture} />}
      </group>
      {BORNES[c.type].map((b) => (
        <Borne3D key={b} c={c} nom={b} vertical={verticales} active={filDe?.c === c.id && filDe?.b === b} cible={Boolean(filDe) && filDe.c !== c.id} actions={actions} />
      ))}
      {selectionne && (
        <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[g.rayon, g.rayon + 0.05, 48]} />
          <meshBasicMaterial color="#1553c1" transparent opacity={0.9} />
        </mesh>
      )}
      <Html position={[0, haut, recul]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        {c.type === 'interrupteur' ? (
          <button
            type="button"
            className={`lb-etiquette3d lb-etiquette3d--bouton${selectionne ? ' lb-etiquette3d--choisie' : ''}`}
            style={{ pointerEvents: 'auto' }}
            aria-label={`${c.ferme ? 'Ouvrir' : 'Fermer'} l’interrupteur ${c.etiquette}`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              actions.toucherComposant(c.id, 'levier');
            }}
          >
            {etiquette} <span aria-hidden="true">⏻</span>
          </button>
        ) : (
          <span className={`lb-etiquette3d${selectionne ? ' lb-etiquette3d--choisie' : ''}`}>{etiquette}</span>
        )}
      </Html>
    </group>
  );
}

function directionSortie(c, borne) {
  if (c.type !== 'generateur' && c.type !== 'multimetre') return [0, 1, 0];
  return [Math.sin(c.rot), 0.25, Math.cos(c.rot)];
}

/** Fiche banane : manchon de plastique et broche. */
function Fiche({ p, dir, couleur }) {
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir), [dir]);
  return (
    <group position={p} quaternion={q}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.046, 0.2, 18]} />
        <meshPhysicalMaterial color={couleur} roughness={0.35} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

function Fil3D({ f, I, composants, selectionne, actions }) {
  const ca = composants.find((x) => x.id === f.de.c);
  const cb = composants.find((x) => x.id === f.a.c);
  const trace = useMemo(() => {
    if (!ca || !cb) return null;
    const a = new THREE.Vector3(...positionBorne(ca, f.de.b));
    const b = new THREE.Vector3(...positionBorne(cb, f.a.b));
    const da = new THREE.Vector3(...directionSortie(ca, f.de.b)).normalize();
    const db = new THREE.Vector3(...directionSortie(cb, f.a.b)).normalize();
    const d = a.distanceTo(b);
    const milieu = a.clone().add(b).multiplyScalar(0.5);
    milieu.y = Math.max(a.y, b.y) + 0.16 + 0.07 * d;
    const courbe = new THREE.CatmullRomCurve3([a, a.clone().addScaledVector(da, 0.24), milieu, b.clone().addScaledVector(db, 0.24), b]);
    return { courbe, a, b, da, db, geo: new THREE.TubeGeometry(courbe, 56, selectionne ? 0.034 : 0.026, 12, false), large: new THREE.TubeGeometry(courbe, 24, 0.075, 6, false) };
  }, [ca, cb, f.de.b, f.a.b, selectionne]);
  useEffect(
    () => () => {
      trace?.geo.dispose();
      trace?.large.dispose();
    },
    [trace],
  );
  if (!trace) return null;
  const couleur = COULEURS_FILS[f.couleur] ?? '#d6332b';
  return (
    <group>
      <mesh geometry={trace.geo} castShadow receiveShadow>
        <meshPhysicalMaterial color={couleur} roughness={0.42} clearcoat={0.4} emissive={selectionne ? '#1553c1' : '#000000'} emissiveIntensity={selectionne ? 0.5 : 0} />
      </mesh>
      <Fiche p={trace.a} dir={trace.da} couleur={couleur} />
      <Fiche p={trace.b} dir={trace.db} couleur={couleur} />
      {Math.abs(I) > 5e-4 && <Fleches courbe={trace.courbe} I={Math.sign(I)} vitesse={0.25 + Math.min(1.6, Math.sqrt(Math.abs(I)) * 1.8)} taille={0.8} pas={0.42} dessus />}
      <mesh
        geometry={trace.large}
        visible={false}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          actions.toucherFil(f.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          curseur('pointer');
        }}
        onPointerOut={() => curseur('auto')}
      />
    </group>
  );
}

function Contenu({ store, actions }) {
  const composants = useStore(store, (s) => s.montage.composants);
  const montage = useStore(store, (s) => s.montage);
  const resultat = useStore(store, (s) => s.resultat);
  const selection = useStore(store, (s) => s.selection);
  const outil = useStore(store, (s) => s.outil);
  const filDe = useStore(store, (s) => s.extra.filDe ?? null);
  const montre = useStore(store, (s) => s.extra.courant !== false);
  const controls = useThree((s) => s.controls);
  const courants = useMemo(() => (montre ? courantsFils(montage, resultat) : {}), [montage, resultat, montre]);
  return (
    <>
      <Laboratoire table={TABLE} soleil={SOLEIL} etendueOmbres={5} />
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} onClick={() => actions.toucherVide()} visible={false}>
        <planeGeometry args={TABLE} />
        <meshBasicMaterial />
      </mesh>
      {composants.map((c) => (
        <Equipement3D key={c.id} c={c} resultat={resultat} selectionne={selection === c.id} outil={outil} filDe={filDe} actions={actions} controls={controls} />
      ))}
      {montage.fils.map((f) => (
        <Fil3D key={f.id} f={f} I={courants[f.id] ?? 0} composants={composants} selectionne={selection === f.id} actions={actions} />
      ))}
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  // Le cadrage suit le matériel posé au moment où l'on recentre, pas chaque glissement.
  const cadre = useMemo(() => (aspect) => cadrage(store.getState().montage.composants, aspect), [store]);
  return (
    <SceneSVT api={api} cadrage={cadre} fov={FOV} label="Paillasse en 3D" controles={{ min: 2, max: 18, polaire: 1.35 }} distanceVise={6}>
      <Contenu store={store} actions={actions} />
    </SceneSVT>
  );
}
