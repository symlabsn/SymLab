'use client';
// Terrain d'essai du club de robotique dans la cour de l'école : quadrillage à la chaux, balises,
// manche à air et drone. Échelle réelle, une case = 1 m.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { BALISES, TERRAIN, VENTS, base, cible, passages, plus, position, possible, somme } from '@/lab-engine/models/drone/modele';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Vecteur, une } from '../commun/mesures';
import { CIEL_CLAIR, Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse, MurEnceinte } from '../svt3d/objets';
import { fondre } from '../svt3d/village';
import { DroneEnVol, MancheAir } from './Engin';
import { COULEURS, auSol, court } from './figure';

const [L, P] = TERRAIN;
const VERT = '#1f9a55';
function Quadrillage() {
  const geo = useMemo(() => {
    const l = [];
    for (let i = 0; i <= L; i++) l.push([new THREE.PlaneGeometry(i % 5 ? 0.022 : 0.045, P).rotateX(-Math.PI / 2), '#ffffff', [i - L / 2, 0, 0]]);
    for (let j = 0; j <= P; j++) l.push([new THREE.PlaneGeometry(L, j % 5 ? 0.022 : 0.045).rotateX(-Math.PI / 2), '#ffffff', [0, 0, j - P / 2]]);
    return fondre(l);
  }, []);
  return (
    <>
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[L + 0.8, P + 0.8]} />
        <meshStandardMaterial color="#c98f5f" transparent opacity={0.5} roughness={1} />
      </mesh>
      <mesh geometry={geo} position={[0, 0.016, 0]}>
        <meshBasicMaterial color="#fdf8ee" transparent opacity={0.85} toneMapped={false} />
      </mesh>
    </>
  );
}
function Balise({ nom, p, couleur, atteinte = false, onSelect, actif }) {
  const [x, z] = auSol(p);
  const geo = une(`balise${couleur}`, () => fondre([
    [new THREE.CylinderGeometry(0.44, 0.48, 0.05, 40), couleur, [0, 0.025, 0]],
    [new THREE.CylinderGeometry(0.31, 0.31, 0.052, 40), '#ffffff', [0, 0.027, 0]],
    [new THREE.CylinderGeometry(0.2, 0.2, 0.054, 40), couleur, [0, 0.029, 0]],
    [new THREE.CylinderGeometry(0.018, 0.018, 0.9, 8), '#f4f1e8', [0.42, 0.45, 0]],
    [new THREE.PlaneGeometry(0.34, 0.22), couleur, [0.6, 0.78, 0]],
  ]));
  return (
    <Interactif nom={`Balise ${nom}`} position={[x, 0, z]} hauteurNom={1.2} halo={false} actif={actif} onSelect={onSelect}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <Etiquette position={[-0.5, 0.22, 0.35]} variante={atteinte ? 'fg-aire' : 'fg-mesure'}>{nom}</Etiquette>
    </Interactif>
  );
}
const milieu = (a, b, d = 0.42) => {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
  const l = Math.hypot(dx, dz) || 1;
  return [(a[0] + b[0]) / 2 - (dz / l) * d, 0.18, (a[1] + b[1]) / 2 + (dx / l) * d];
};
function Fleche({ de, u, couleur, texte, r = 0.06, tirets = 0, y = 0.07, variante = 'fg-diagonale', d }) {
  const [a, b] = [auSol(de), auSol(plus(de, u))];
  return (
    <>
      <Vecteur a={a} b={b} couleur={couleur} r={r} tirets={tirets} y={y} />
      {texte && Math.hypot(...u) > 0 && <Etiquette position={milieu(a, b, d)} variante={variante}>{texte}</Etiquette>}
    </>
  );
}
/** Flèche en préparation : on tire sa pointe pour changer le déplacement. */
function Preparation({ m, de, actions }) {
  const plan = useMemo(() => planHorizontal(0), []);
  const [x, z] = auSol(plus(de, m.u));
  // En rouge si le déplacement (sans le vent) sort du terrain.
  const ok = possible(m.mode === 'vent' ? { ...m, mode: 'trajet', etapes: [] } : m);
  return (
    <>
      <Fleche de={de} u={m.u} couleur={ok ? '#12233f' : '#c0271c'} tirets={0.32} r={0.04} texte={court(m.u)} variante="fg-mesure" d={-0.45} />
      <Glisser plan={plan} onGlisse={(p) => actions.preparer([Math.round(p.x + L / 2) - de[0], Math.round(P / 2 - p.z) - de[1]])} onTouche={() => actions.voir('tablette-vol')}>
        <mesh position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.24, 0.36, 36]} />
          <meshBasicMaterial color="#ffb21c" toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[x, 0.2, z]} visible={false}>
          <cylinderGeometry args={[0.62, 0.62, 0.5, 12]} />
        </mesh>
      </Glisser>
    </>
  );
}
const cadrage = (aspect) => {
  const d = Math.max(1, 1.02 / aspect);
  return { position: [0, 12.2 * d, 12.6 * d], cible: [0, 0, 0.4] };
};
const VENT_NUL = [0, 0];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const pos = position(m);
  const vent = m.mode === 'vent' ? VENTS[m.scenario].vent : null;
  const c = cible(m);
  const p = passages(m);
  const voir = (id) => () => actions.voir(id);
  const u0 = m.mode === 'multiple' ? base(m) : null;
  // Le multiple est dessiné à côté de AB, pour ne pas le cacher.
  const n0 = u0 ? [(-u0[1] / Math.hypot(...u0)) * 0.24, (u0[0] / Math.hypot(...u0)) * 0.24] : null;
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Terrain quadrillé du club de robotique avec un drone" controles={{ min: 2.5, max: 42, polaire: 1.45 }} fov={40}>
      <Exterieur soleil={[-0.45, 0.85, 0.4]} etendueOmbres={12} brume={[45, 160]} ciel={CIEL_CLAIR} />
      <Quadrillage />
      <Balise nom="A" p={m.depart} couleur="#1553c1" actif={sel === 'balises-sol'} onSelect={voir('balises-sol')} />
      {m.mode === 'trajet' && BALISES.map((b) => <Balise key={b.nom} nom={b.nom} p={b.p} couleur="#d9483b" atteinte={p.some((q) => q[0] === b.p[0] && q[1] === b.p[1])} actif={sel === 'balises-sol'} onSelect={voir('balises-sol')} />)}
      {c && <Balise nom="C" p={c} couleur="#d9483b" atteinte={r.touche} actif={sel === 'balises-sol'} onSelect={voir('balises-sol')} />}

      {m.mode === 'trajet' && (
        <>
          {m.etapes.map((e, i) => <Fleche key={i} de={p[i]} u={e} couleur={COULEURS[i]} texte={court(e)} />)}
          {m.echange && [m.etapes[1], m.etapes[0]].map((e, i) => <Fleche key={`x${i}`} de={i ? plus(m.depart, m.etapes[1]) : m.depart} u={e} couleur={COULEURS[1 - i]} tirets={0.3} r={0.045} />)}
          {(m.direct || m.echange) && <Fleche de={m.depart} u={somme(m)} couleur={VERT} r={0.075} texte={m.direct ? court(somme(m)) : 'somme'} variante="fg-aire" y={0.1} />}
          {m.etapes.length < 4 && <Preparation m={m} de={pos} actions={actions} />}
        </>
      )}
      {m.mode === 'vent' && (
        <>
          {m.vole ? (
            <>
              <Fleche de={m.depart} u={m.u} couleur={COULEURS[0]} texte={`commande ${court(m.u)}`} />
              <Fleche de={plus(m.depart, m.u)} u={vent} couleur="#22b8d6" texte="vent" />
              <Fleche de={m.depart} u={r.total} couleur={VERT} r={0.075} texte={court(r.total)} variante="fg-aire" y={0.1} d={-0.45} />
            </>
          ) : (
            <Preparation m={m} de={m.depart} actions={actions} />
          )}
          <Fleche de={[0.6, 9]} u={vent} couleur="#22b8d6" texte={`vent ${court(vent)}`} variante="fg-mesure" />
        </>
      )}
      {m.mode === 'multiple' && (
        <>
          <Fleche de={m.depart} u={u0} couleur={COULEURS[0]} texte={`AB  ${court(u0)}`} d={-0.5} />
          <Etiquette position={[auSol(plus(m.depart, u0))[0] + 0.3, 0.2, auSol(plus(m.depart, u0))[1] - 0.4]} variante="fg-mesure">B</Etiquette>
          {m.vole && m.k !== 0 && <Fleche de={plus(m.depart, n0)} u={[u0[0] * m.k, u0[1] * m.k]} couleur={COULEURS[1]} r={0.07} texte={`${String(m.k).replace('.', ',').replace('-', '−')} × AB`} d={0.5} />}
        </>
      )}

      <Interactif nom="Drone" position={[0, 0, 0]} hauteurNom={2.6} halo={false} actif={sel === 'drone-club'} onSelect={voir('drone-club')}>
        <DroneEnVol cible={auSol(pos)} incline={vent ? [-vent[0] * 0.12, vent[1] * 0.12] : VENT_NUL} />
      </Interactif>
      <Interactif nom="Manche à air" position={[-L / 2 - 1.1, 0, -P / 2 - 0.4]} hauteurNom={3.7} halo={false} actif={sel === 'manche-air'} onSelect={voir('manche-air')}>
        <MancheAir vent={vent ? [vent[0], -vent[1]] : VENT_NUL} />
      </Interactif>
      <Interactif nom="Tablette de vol" position={[-1.6, 0, P / 2 + 1.1]} hauteurNom={2} halo={false} actif={sel === 'tablette-vol'} onSelect={voir('tablette-vol')}>
        <Habitant qui="enfant" allure={1} pose="montrer" rotation={[0, Math.PI / 2, 0]} />
        <mesh position={[0.2, 0.93, -0.42]} rotation={[-0.9, 0, 0]} castShadow>
          <boxGeometry args={[0.32, 0.22, 0.02]} />
          <meshStandardMaterial color="#1c2733" emissive="#2f7de0" emissiveIntensity={0.25} roughness={0.25} />
        </mesh>
      </Interactif>
      <Habitant qui="enfant" allure={2} pose="debout" position={[-0.6, 0, P / 2 + 1.4]} rotation={[0, Math.PI / 2 + 0.3, 0]} />
      <Habitant qui="homme" allure={0} pose="debout" position={[-2.9, 0, P / 2 + 1.5]} rotation={[0, Math.PI / 2 - 0.4, 0]} />
      <Habitant qui="femme" allure={3} pose="montrer" position={[L / 2 + 1.2, 0, 1]} rotation={[0, Math.PI - 0.2, 0]} />
      <MurEnceinte longueur={44} position={[0, 0, -P / 2 - 8.5]} />
      <BatimentClasse position={[4.5, 0, -P / 2 - 5.2]} largeur={11} />
      <Neem position={[-L / 2 - 4, 0, -P / 2 - 3.6]} graine={5} scale={1.15} />
    </SceneSVT>
  );
}
