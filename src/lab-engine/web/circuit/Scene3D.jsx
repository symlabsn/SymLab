'use client';
// 3D Simulation Engine (circuits) — la paillasse en 3D avec React Three Fiber.
// Tout ce qui est dessiné vient du montage et du résultat calculé par le modèle : on ne
// dessine jamais une valeur, une lampe allumée ou un écran qui ne viendrait pas du calcul.
// Gestes : glisser un appareil (souris ou doigt), toucher une borne puis une autre pour
// poser un fil, toucher le levier de l'interrupteur, faire tourner et zoomer la caméra.
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BORNES, anneaux } from '@/lab-engine/models/circuit/modele';
import { BORNES_INFO, COULEURS_ANNEAUX, COULEURS_FILS, GEOMETRIE, INCLINAISON_MULTIMETRE, nomBorne, positionBorne } from './geometrie';
import { angleSelecteur, creerTexture, dessinerGenerateur, dessinerMultimetre, dessinerPile } from './textures';

const PLAN = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const CIBLE = [0, 0, 0.25];
const POSITION_CAMERA = [0, 6.4, 6.9];
/** Distance de la caméra pour voir `largeur` dm de paillasse, quelle que soit la forme de l'écran. */
// Hauteur des étiquettes au-dessus des appareils : celle de K1 (un bouton) monte plus haut
// pour ne jamais recouvrir ses bornes, même sur un petit écran.
const HAUTEUR_ETIQUETTE = { multimetre: 1.35, generateur: 1.05, interrupteur: 1.2 };

function distancePour(largeur, fov, aspect, minimum) {
  const v = (fov * Math.PI) / 180;
  const h = 2 * Math.atan(Math.tan(v / 2) * aspect);
  return Math.max(minimum, (1.04 * largeur) / 2 / Math.tan(h / 2));
}

/**
 * Cadrage : la caméra vise le centre du matériel posé et s'éloigne juste assez pour tout voir.
 * Écran en portrait (téléphone) : vue plus plongeante, pour garder la paillasse lisible.
 */
function cadrage(composants, fov, aspect) {
  const xs = composants.flatMap((c) => [c.x - GEOMETRIE[c.type].rayon, c.x + GEOMETRIE[c.type].rayon]);
  const zs = composants.flatMap((c) => [c.z - GEOMETRIE[c.type].rayon, c.z + GEOMETRIE[c.type].rayon]);
  const [x0, x1] = xs.length ? [Math.min(...xs), Math.max(...xs)] : [-3, 3];
  const [z0, z1] = zs.length ? [Math.min(...zs), Math.max(...zs)] : [-2, 2];
  const cible = new THREE.Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2 + 0.2);
  const elevation = aspect < 1 ? 1.05 : 0.77;
  const direction = new THREE.Vector3(0, Math.sin(elevation), Math.cos(elevation));
  const v = (fov * Math.PI) / 180;
  const dLargeur = distancePour(Math.max(4.5, x1 - x0 + 0.8), fov, aspect, 4);
  const dProfondeur = (1.15 * ((z1 - z0 + 0.6) * Math.sin(elevation) + 1.3 * Math.cos(elevation))) / (2 * Math.tan(v / 2));
  return { cible, position: cible.clone().addScaledVector(direction, Math.min(16, Math.max(dLargeur, dProfondeur))) };
}

function curseur(v) {
  if (typeof document !== 'undefined') document.body.style.cursor = v;
}

function Paillasse() {
  return (
    <group>
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <boxGeometry args={[8.6, 0.3, 5.6]} />
        <meshStandardMaterial color="#cfa173" roughness={0.75} />
      </mesh>
      <mesh position={[0, -0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8.2, 5.2]} />
        <meshStandardMaterial color="#e2c39c" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.75, -2.75]}>
        <boxGeometry args={[8.6, 1.2, 0.1]} />
        <meshStandardMaterial color="#a77b52" roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Borne : plot métallique en 3D et bouton accessible posé dessus (doigt, souris, clavier). */
function Borne3D({ c, nom, vertical, active, cible, actions }) {
  const pos = useMemo(() => {
    const g = GEOMETRIE[c.type].bornes[nom];
    return [g[0], g[1], g[2]];
  }, [c.type, nom]);
  const info = BORNES_INFO[nom];
  const rotation = vertical ? [0, 0, 0] : [Math.PI / 2, 0, 0];
  const decalage = vertical ? [0, -0.05, 0] : [0, 0, -0.05];
  const nomLisible = nomBorne([c], { c: c.id, b: nom });
  return (
    <group position={pos}>
      <mesh position={decalage} rotation={rotation}>
        <cylinderGeometry args={[0.042, 0.05, 0.12, 16]} />
        <meshStandardMaterial color={info.couleur} metalness={nom === 'a' || nom === 'b' ? 0.6 : 0.1} roughness={0.35} emissive={active ? '#f5b000' : '#000000'} emissiveIntensity={active ? 0.9 : 0} />
      </mesh>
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

function Generateur({ c, gen }) {
  const t = useMemo(() => creerTexture(512, 266), []);
  const { invalidate } = useThree();
  useEffect(() => {
    dessinerGenerateur(t, { E: c.E, mode: gen?.mode, verrouille: c.verrouille });
    invalidate();
  }, [t, c.E, c.verrouille, gen?.mode, invalidate]);
  useEffect(() => () => t.texture.dispose(), [t]);
  return (
    <group>
      <mesh position={[0, 0.425, 0]} castShadow>
        <boxGeometry args={[1.6, 0.85, 1.0]} />
        <meshStandardMaterial color="#eef2f6" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.425, 0.501]}>
        <planeGeometry args={[1.56, 0.81]} />
        <meshStandardMaterial map={t.texture} roughness={0.6} />
      </mesh>
      <mesh position={[0.42, 0.6, 0.54]} rotation={[Math.PI / 2, ((c.E ?? 0) / 12) * 4.5, 0]}>
        <cylinderGeometry args={[0.1, 0.11, 0.08, 24]} />
        <meshStandardMaterial color="#26303d" roughness={0.4} />
      </mesh>
      <mesh position={[0.42, 0.6, 0.585]} rotation={[0, 0, -((c.E ?? 0) / 12) * 4.5]}>
        <boxGeometry args={[0.02, 0.09, 0.01]} />
        <meshBasicMaterial color="#f5b000" />
      </mesh>
    </group>
  );
}

function Pile() {
  const t = useMemo(() => creerTexture(256, 272), []);
  const { invalidate } = useThree();
  useEffect(() => {
    dessinerPile(t);
    invalidate();
  }, [t, invalidate]);
  return (
    <group>
      <mesh position={[0, 0.33, 0]} castShadow>
        <boxGeometry args={[0.62, 0.66, 0.24]} />
        <meshStandardMaterial color="#f2b51d" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.33, 0.121]}>
        <planeGeometry args={[0.6, 0.64]} />
        <meshStandardMaterial map={t.texture} roughness={0.5} />
      </mesh>
      <mesh position={[-0.14, 0.7, 0]}>
        <boxGeometry args={[0.09, 0.1, 0.012]} />
        <meshStandardMaterial color="#c9a23a" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.16, 0.72, 0]}>
        <boxGeometry args={[0.09, 0.14, 0.012]} />
        <meshStandardMaterial color="#c9a23a" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Socle({ largeur, profondeur }) {
  return (
    <mesh position={[0, 0.03, 0]} castShadow>
      <boxGeometry args={[largeur, 0.06, profondeur]} />
      <meshStandardMaterial color="#f4f5f1" roughness={0.6} />
    </mesh>
  );
}

function Plot({ x, z = 0, hauteur }) {
  return (
    <mesh position={[x, 0.06 + hauteur / 2, z]}>
      <cylinderGeometry args={[0.035, 0.045, hauteur, 14]} />
      <meshStandardMaterial color="#b9852f" metalness={0.7} roughness={0.3} />
    </mesh>
  );
}

function Resistor({ c }) {
  const bandes = c.cache ? ['#cbb89a', '#cbb89a', '#cbb89a', '#cbb89a'] : anneaux(c.R ?? 100).map((a) => COULEURS_ANNEAUX[a]);
  const xs = [-0.1, -0.045, 0.01, 0.11];
  return (
    <group>
      <Socle largeur={0.86} profondeur={0.36} />
      <Plot x={-0.32} hauteur={0.2} />
      <Plot x={0.32} hauteur={0.2} />
      <mesh position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.006, 0.006, 0.64, 8]} />
        <meshStandardMaterial color="#9aa3ab" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.055, 0.26, 6, 16]} />
        <meshStandardMaterial color={c.cache ? '#d9cbb0' : '#e6cf9f'} roughness={0.6} />
      </mesh>
      {bandes.map((couleur, i) => (
        <mesh key={i} position={[xs[i], 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.058, 0.058, 0.026, 18]} />
          <meshStandardMaterial color={couleur} roughness={0.5} metalness={i === 3 && !c.cache ? 0.6 : 0} />
        </mesh>
      ))}
    </group>
  );
}

function Lampe({ c, lampe }) {
  const eclat = lampe ? Math.min(lampe.eclat, 1.6) : 0;
  const grillee = c.grillee;
  return (
    <group>
      <Socle largeur={0.56} profondeur={0.42} />
      <Plot x={-0.2} z={0.1} hauteur={0.15} />
      <Plot x={0.2} z={0.1} hauteur={0.15} />
      <mesh position={[0, 0.14, -0.05]}>
        <cylinderGeometry args={[0.075, 0.085, 0.16, 20]} />
        <meshStandardMaterial color="#8c949c" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.36, -0.05]}>
        <sphereGeometry args={[0.15, 28, 20]} />
        <meshPhysicalMaterial color={grillee ? '#9aa0a6' : '#fff8e6'} transparent opacity={0.45} roughness={0.08} transmission={0.6} thickness={0.02} />
      </mesh>
      <mesh position={[0, 0.34, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.035, 0.006, 8, 20, grillee ? Math.PI : Math.PI * 2]} />
        <meshBasicMaterial color={grillee ? '#3b3b3b' : eclat > 0.02 ? '#ffd46b' : '#6b6b6b'} />
      </mesh>
      {eclat > 0.02 && !grillee && (
        <>
          <mesh position={[0, 0.36, -0.05]}>
            <sphereGeometry args={[0.16 + 0.05 * eclat, 20, 16]} />
            <meshBasicMaterial color={eclat < 0.15 ? '#ff8a3d' : '#ffd36b'} transparent opacity={Math.min(0.85, 0.25 + 0.5 * eclat)} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
          <pointLight position={[0, 0.4, -0.05]} intensity={2.2 * eclat} distance={3.2} decay={2} color="#ffd9a0" />
        </>
      )}
    </group>
  );
}

function Interrupteur({ c }) {
  const angle = c.ferme ? 0.02 : 0.5;
  return (
    <group>
      <Socle largeur={0.76} profondeur={0.34} />
      <Plot x={-0.28} hauteur={0.12} />
      <Plot x={0.28} hauteur={0.12} />
      <group position={[-0.28, 0.19, 0]} rotation={[0, 0, angle]}>
        <mesh position={[0.27, 0, 0]} userData={{ partie: 'levier' }}>
          <boxGeometry args={[0.56, 0.025, 0.08]} />
          <meshStandardMaterial color="#b7c0c8" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.5, 0.04, 0]} userData={{ partie: 'levier' }}>
          <boxGeometry args={[0.1, 0.07, 0.1]} />
          <meshStandardMaterial color="#1d2430" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function Multimetre({ c, lecture }) {
  const t = useMemo(() => creerTexture(256, 415), []);
  const { invalidate } = useThree();
  useEffect(() => {
    dessinerMultimetre(t, { etiquette: c.etiquette, mode: c.mode ?? 'OFF', calibre: c.calibre, lecture, fusibleFondu: c.fusibleFondu });
    invalidate();
  }, [t, c.etiquette, c.mode, c.calibre, c.fusibleFondu, lecture?.texte, lecture?.unite, lecture?.depassement, invalidate, lecture]);
  useEffect(() => () => t.texture.dispose(), [t]);
  const a = angleSelecteur(c.mode);
  return (
    <group rotation={[-INCLINAISON_MULTIMETRE, 0, 0]}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[0.74, 1.2, 0.2]} />
        <meshStandardMaterial color="#f2a33a" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.6, 0.101]}>
        <planeGeometry args={[0.66, 1.1]} />
        <meshStandardMaterial map={t.texture} roughness={0.5} />
      </mesh>
      <group position={[0, 1.2 - (232 / 415) * 1.1 - 0.05, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.13, 0.14, 0.06, 28]} />
          <meshStandardMaterial color="#1d2430" roughness={0.4} />
        </mesh>
        <mesh position={[Math.cos(a) * 0.08, 0.035, Math.sin(a) * 0.08]} rotation={[0, -a, 0]}>
          <boxGeometry args={[0.1, 0.012, 0.025]} />
          <meshBasicMaterial color="#f5b000" />
        </mesh>
      </group>
      <mesh position={[0, 0.35, -0.2]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.5, 0.6, 0.03]} />
        <meshStandardMaterial color="#d48a2c" />
      </mesh>
    </group>
  );
}

function Equipement3D({ c, resultat, selectionne, outil, filDe, actions, controls }) {
  const drag = useRef(null);
  const g = GEOMETRIE[c.type];
  const verticales = c.type !== 'generateur' && c.type !== 'multimetre';
  const debut = (e) => {
    e.stopPropagation();
    const p = new THREE.Vector3();
    if (!e.ray.intersectPlane(PLAN, p)) return;
    drag.current = { dx: c.x - p.x, dz: c.z - p.z, x0: e.clientX, y0: e.clientY, bouge: false, partie: e.object?.userData?.partie ?? null };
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
      <Html position={[0, HAUTEUR_ETIQUETTE[c.type] ?? 0.7, 0]} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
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

function Fil3D({ f, composants, selectionne, actions }) {
  const ca = composants.find((x) => x.id === f.de.c);
  const cb = composants.find((x) => x.id === f.a.c);
  const geom = useMemo(() => {
    if (!ca || !cb) return null;
    const a = new THREE.Vector3(...positionBorne(ca, f.de.b));
    const b = new THREE.Vector3(...positionBorne(cb, f.a.b));
    const da = new THREE.Vector3(...directionSortie(ca, f.de.b)).normalize();
    const db = new THREE.Vector3(...directionSortie(cb, f.a.b)).normalize();
    const d = a.distanceTo(b);
    const h = 0.18 + 0.1 * d;
    const milieu = a.clone().add(b).multiplyScalar(0.5);
    milieu.y = Math.max(a.y, b.y) + h;
    const courbe = new THREE.CatmullRomCurve3([a, a.clone().addScaledVector(da, 0.2), milieu, b.clone().addScaledVector(db, 0.2), b]);
    return new THREE.TubeGeometry(courbe, 40, selectionne ? 0.03 : 0.022, 8, false);
  }, [ca, cb, f.de.b, f.a.b, selectionne]);
  useEffect(() => () => geom?.dispose(), [geom]);
  if (!geom) return null;
  const couleur = COULEURS_FILS[f.couleur] ?? '#d6332b';
  return (
    <mesh
      geometry={geom}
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
    >
      <meshStandardMaterial color={couleur} roughness={0.45} emissive={selectionne ? '#1553c1' : '#000000'} emissiveIntensity={selectionne ? 0.5 : 0} />
    </mesh>
  );
}

function Contenu({ store, actions, api }) {
  const composants = useStore(store, (s) => s.montage.composants);
  const fils = useStore(store, (s) => s.montage.fils);
  const resultat = useStore(store, (s) => s.resultat);
  const selection = useStore(store, (s) => s.selection);
  const outil = useStore(store, (s) => s.outil);
  const filDe = useStore(store, (s) => s.extra.filDe ?? null);
  const { camera, invalidate } = useThree();
  const controls = useThree((s) => s.controls);
  const size = useThree((s) => s.size);
  const dernier = useRef(composants);
  dernier.current = composants;

  useEffect(() => {
    const cible = new THREE.Vector3(...CIBLE);
    const aspect = size.width / Math.max(1, size.height);
    const recentrer = () => {
      const c = cadrage(dernier.current, camera.fov, aspect);
      controls?.target.copy(c.cible);
      camera.position.copy(c.position);
      controls?.update();
      invalidate();
    };
    recentrer();
    if (!api) return;
    api.current = {
      zoom: (f) => {
        const t = controls?.target ?? cible;
        const v = camera.position.clone().sub(t).multiplyScalar(f);
        const l = Math.min(18, Math.max(3, v.length()));
        camera.position.copy(t.clone().add(v.setLength(l)));
        controls?.update();
        invalidate();
      },
      vueDessus: () => {
        controls?.target.set(0, 0, 0);
        camera.position.set(0, distancePour(8.4, camera.fov, aspect, 9.5), 0.01);
        controls?.update();
        invalidate();
      },
      recentrer,
    };
  }, [api, camera, controls, invalidate, size.width, size.height]);

  return (
    <>
      <hemisphereLight args={['#ffffff', '#b8c6d8', 1.05]} />
      <directionalLight position={[3, 8, 5]} intensity={1.25} />
      <directionalLight position={[-5, 4, -3]} intensity={0.35} />
      <Paillasse />
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} onClick={() => actions.toucherVide()} visible={false}>
        <planeGeometry args={[8.2, 5.2]} />
        <meshBasicMaterial />
      </mesh>
      {composants.map((c) => (
        <Equipement3D key={c.id} c={c} resultat={resultat} selectionne={selection === c.id} outil={outil} filDe={filDe} actions={actions} controls={controls} />
      ))}
      {fils.map((f) => (
        <Fil3D key={f.id} f={f} composants={composants} selectionne={selection === f.id} actions={actions} />
      ))}
      <OrbitControls makeDefault enableDamping={false} minDistance={3} maxDistance={18} maxPolarAngle={1.3} minPolarAngle={0.05} />
    </>
  );
}

export default function Scene3D({ store, actions, api }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ position: POSITION_CAMERA, fov: 38, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      onPointerMissed={() => actions.toucherVide()}
      aria-label="Paillasse en 3D"
    >
      <Contenu store={store} actions={actions} api={api} />
    </Canvas>
  );
}
