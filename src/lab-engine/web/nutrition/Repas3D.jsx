'use client';
// La cour et la natte du repas : les aliments rangés par famille, le plat commun où l'on sert les
// portions, et le personnage fictif qui vit sa journée derrière la natte.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FACTEUR, INFO_ALIMENT, INFO_PERSONNE, NOM_FAMILLE, NOM_REPAS, deFamille } from '@/lab-engine/models/nutrition/modele';
import { Etiquette, Exterieur, Interactif, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { crinting, repeter } from '../svt3d/textures';
import { Maison, Mobilier, Natte } from '../svt3d/village';
import { A_COTE, ENCOMBREMENT, Etal, Servi } from './aliments3d';
import { COULEUR_FAMILLE } from './affichage';

export const cadrageRepas = (aspect) => {
  if (aspect >= 1) return { position: [0.03, 1.42, 2.62], cible: [0.03, 0.41, -0.3] };
  const k = 1 / Math.max(0.55, aspect);
  return { position: [-0.02, 1.66 * k, 2.36 * k], cible: [-0.02, 0.06, 0.02] };
};
const PLAT = [-0.4, 0.36];
/** Place de chaque aliment sur la natte, par famille. */
const COLONNES = {
  energetique: [[-1.02, -0.72], [-0.74, -0.72], [-1.02, -0.44], [-0.6, -0.42], [-0.74, -0.16], [-0.46, -0.66], [-0.47, -0.2]],
  batisseur: [[-0.1, -0.74], [0.22, -0.74], [-0.13, -0.46], [0.12, -0.46], [0, -0.18]],
  protecteur: [[0.52, -0.74], [0.8, -0.74], [0.5, -0.46], [0.77, -0.46], [0.56, -0.18]],
  eau: [[0.86, -0.16]],
};
const PLACES = Object.fromEntries(Object.entries(COLONNES).flatMap(([f, l]) => deFamille(f).map((a, i) => [a, l[i]])));
const NAPPES = [['energetique', -0.75, -0.44, 0.84, 0.86], ['batisseur', 0.04, -0.46, 0.68, 0.86], ['protecteur', 0.68, -0.46, 0.54, 0.86]];

/** Grossit un instant quand la quantité change : on voit la portion arriver. */
function Arrivee({ n, children }) {
  const ref = useRef();
  const e = useRef({ n, t: 1 });
  const { anime } = useAmbiance();
  useFrame(({ invalidate }, dt) => {
    const s = e.current;
    if (s.n !== n) {
      s.t = anime ? 0 : 1;
      s.n = n;
    }
    if (s.t >= 1 && ref.current.userData.fini) return;
    s.t = Math.min(1, s.t + dt * 2.4);
    const u = 1 - s.t;
    ref.current.position.y = u * u * 0.16;
    ref.current.scale.setScalar(1 + 0.12 * Math.sin(s.t * Math.PI));
    ref.current.userData.fini = s.t >= 1;
    invalidate();
  });
  return <group ref={ref}>{children}</group>;
}

/** Range les aliments servis en rond dans le plat commun. */
function placer(l) {
  if (l.length === 1) return { e: 1.25, p: [[0, 0]] };
  const tri = l.map((a, i) => [a, i]).sort((a, b) => ENCOMBREMENT[b[0]] - ENCOMBREMENT[a[0]]);
  const centre = l.length > 5 ? tri[0][1] : -1;
  const tour = l.filter((_, i) => i !== centre);
  const total = tour.reduce((s, a) => s + ENCOMBREMENT[a] * 2, 0);
  const e = Math.min(1.15, (Math.PI * 2 * 0.225) / total);
  let a = -Math.PI / 2 - (ENCOMBREMENT[tour[0]] / total) * Math.PI * 2;
  const p = l.map((x, i) => {
    if (i === centre) return [0, 0];
    const d = (ENCOMBREMENT[x] / total) * Math.PI * 2;
    a += d;
    const r = Math.min(0.2, 0.285 - ENCOMBREMENT[x] * e * 0.75);
    const q = [Math.cos(a) * r, Math.sin(a) * r];
    a += d;
    return q;
  });
  return { e: centre >= 0 ? e * 0.8 : e, p };
}

function PlatCommun({ plateau, actions }) {
  const servis = Object.keys(plateau);
  const dedans = servis.filter((a) => !A_COTE.includes(a));
  const cote = servis.filter((a) => A_COTE.includes(a));
  const { e, p } = useMemo(() => (dedans.length ? placer(dedans) : { e: 1, p: [] }), [dedans.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const geo = useMemo(() => new THREE.LatheGeometry([[0.001, 0.006], [0.2, 0.006], [0.21, 0], [0.225, 0.008], [0.315, 0.05], [0.325, 0.056], [0.32, 0.058], [0.225, 0.017], [0.2, 0.013], [0.001, 0.013]].map(([r, y]) => new THREE.Vector2(r, y)), 80), []);
  const retirer = (a) => ({ onSelect: () => actions.portion(a, -1), nom: `${INFO_ALIMENT[a].nom} : ${plateau[a]} (retirer)`, halo: false, hauteurNom: 0.16 });
  return (
    <group position={[PLAT[0], 0.014, PLAT[1]]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color="#eef1f2" roughness={0.2} clearcoat={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.0565, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.323, 0.0045, 10, 96]} />
        <meshPhysicalMaterial color="#1f55a5" roughness={0.25} clearcoat={0.8} />
      </mesh>
      {dedans.map((a, i) => (
        <Interactif key={a} position={[p[i][0], 0.014, p[i][1]]} scale={e} {...retirer(a)}>
          <Arrivee n={plateau[a]}>
            <Servi type={a} n={plateau[a]} />
          </Arrivee>
        </Interactif>
      ))}
      {cote.map((a) => (
        <Interactif key={a} position={{ eau: [-0.46, 0, 0.12], lait: [-0.5, 0, -0.14], soda: [-0.42, 0, 0.32], huile: [0.36, 0, -0.16] }[a]} {...retirer(a)}>
          <Arrivee n={plateau[a]}>
            <Servi type={a} n={plateau[a]} />
          </Arrivee>
        </Interactif>
      ))}
    </group>
  );
}

const QUI = { awa: { qui: 'enfant', allure: 1, teint: 1 }, ibra: { qui: 'homme', allure: 2, teint: 2 }, mame: { qui: 'femme', allure: 4, teint: 0 } };
/** Marche d'un bord à l'autre de la cour, demi-tour compris. */
const allerRetour = (l, v) => (g, t) => {
  const T = (4 * l) / v;
  const u = ((t % T) + T) % T;
  const va = u < T / 2;
  g.position.x = va ? -l + u * v : l - (u - T / 2) * v;
  g.rotation.y = va ? 0 : Math.PI;
  return v;
};
function Ballon() {
  const ref = useRef();
  useFrame(() => {
    const u = (TEMPS.value * 1.7) % 1;
    if (ref.current) ref.current.position.y = 0.12 + 0.62 * 4 * u * (1 - u);
  });
  return (
    <mesh ref={ref} position={[0.32, 0.5, -0.2]} castShadow>
      <sphereGeometry args={[0.12, 28, 18]} />
      <meshStandardMaterial color="#d8701f" roughness={0.75} />
    </mesh>
  );
}
function Briques() {
  return (
    <group position={[0, 1.79, 0]}>
      {[[0, 0, 0], [0, 0.1, 0.02]].map((p, i) => (
        <mesh key={i} position={p} castShadow>
          <boxGeometry args={[0.2, 0.09, 0.4]} />
          <meshStandardMaterial color="#b9b1a4" roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}
/** Le personnage fictif, dans son activité du jour. */
function Personnage({ personne, activite }) {
  const q = QUI[personne];
  const suivre = useMemo(() => (activite === 'calme' || (personne === 'mame' && activite === 'forte') ? null : allerRetour(personne === 'awa' ? 0.75 : 1.2, activite === 'forte' && personne === 'awa' ? 1.5 : 0.8)), [activite, personne]);
  const pose = activite === 'calme' ? 'sol' : activite === 'moyenne' ? 'marche' : { awa: 'puiser', ibra: 'porter', mame: 'puiser' }[personne];
  return (
    <group position={[personne === 'awa' || activite === 'calme' ? 0 : 0.7, 0, activite === 'calme' ? -1.75 : personne === 'awa' ? -1.4 : -3]}>
      <Habitant key={`${personne}${activite}`} {...q} pose={pose} suivre={suivre} rotation={[0, suivre ? 0 : -Math.PI / 2, 0]}>
        {activite === 'forte' && personne === 'awa' && <Ballon />}
        {activite === 'forte' && personne === 'ibra' && <Briques />}
      </Habitant>
    </group>
  );
}

export default function Repas({ n, actions }) {
  const nappe = useMemo(() => repeter(crinting(), 4, 4), []);
  const plateau = n.journee[n.repas];
  const i = INFO_PERSONNE[n.personne];
  return (
    <>
      <Exterieur soleil={[0.5, 0.75, 0.55]} etendueOmbres={3.4} intensite={3.1} cible={[0, 0, -0.4]} />
      <Maison n={1} position={[-2.7, 0, -4.3]} rotation={[0, 0.35, 0]} />
      <Mobilier variante={1} position={[2.5, 0, -3.3]} />
      <Neem graine={3} position={[2.5, 0, -6]} scale={0.8} />
      <Natte l={2.5} p={1.9} position={[-0.1, 0, -0.08]} />
      {NAPPES.map(([f, x, z, l, p]) => (
        <mesh key={f} position={[x, 0.0165, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[l, p]} />
          <meshStandardMaterial normalMap={nappe.normalMap} normalScale={[0.3, 0.3]} color={{ energetique: '#e9c977', batisseur: '#dd9b8c', protecteur: '#a2c890' }[f]} roughness={0.95} />
        </mesh>
      ))}
      {NAPPES.map(([f, x, z, , p]) => (
        <Etiquette key={f} position={[x, 0.02, z + p / 2 + 0.03]} variante={`cu-tag nu-famille nu-famille--${f}`}>
          {NOM_FAMILLE[f]}
        </Etiquette>
      ))}
      {Object.entries(PLACES).map(([a, [x, z]]) => (
        <Interactif key={a} position={[x, 0.018, z]} onSelect={() => actions.portion(a, 1)} nom={`${INFO_ALIMENT[a].nom} : ajouter ${INFO_ALIMENT[a].portion}`} rayon={0.13} hauteurNom={0.2} surligne={null}>
          <Etal type={a} />
          {plateau[a] > 0 && (
            <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.122, 0.134, 48]} />
              <meshBasicMaterial color={COULEUR_FAMILLE[INFO_ALIMENT[a].famille]} toneMapped={false} />
            </mesh>
          )}
        </Interactif>
      ))}
      <PlatCommun plateau={plateau} actions={actions} />
      <Etiquette position={[PLAT[0], 0.02, PLAT[1] + 0.4]} variante="cu-tag cu-tag--choisi">
        {NOM_REPAS[n.repas]}
        {Object.keys(plateau).length ? '' : ' : touche un aliment'}
      </Etiquette>
      <Personnage personne={n.personne} activite={n.activite} />
      <Etiquette position={[-0.1, 0.02, -1.1]} variante="cu-tag">
        {i.nom}, {i.qui} : {i.activites[n.activite]} (repos × {String(FACTEUR[n.activite]).replace('.', ',')})
      </Etiquette>
    </>
  );
}
