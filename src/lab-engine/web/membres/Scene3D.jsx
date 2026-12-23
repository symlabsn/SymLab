'use client';
// « Courir, voler, nager » en 3D : bloc-diagramme d'une berge du fleuve (savane, ciel, fleuve vu
// en coupe) où un cheval, un pigeon biset et un tilapia du Nil, articulés et en vraie grandeur, se
// déplacent chacun dans son milieu ou dans un autre. Chaque milieu défile sous l'animal à la
// vitesse donnée par le modèle ; couches « organes locomoteurs » et « squelette » ; étiquettes des
// segments ; barres d'échelle.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useStore } from 'zustand';
import * as M from '@/lab-engine/models/membres/modele';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { Etiquette, Exterieur, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { BergeFleuve, Echelle, PERCHOIR, Y_EAU } from '../svt3d/berge';
import { Baobab, Neem } from '../svt3d/flore';
import { Cheval, Pigeon, SOL_PIGEON, TilapiaNageur } from '../svt3d/locomotion';

const ARBRE_MORT = [-0.15, 0, -0.95];
/** Positions des animaux selon le milieu où ils se trouvent (repère de la scène). */
export const PLACES = {
  cheval: { terre: [-1.7, 0, 0.15], eau: [2.3, Y_EAU - 1.3, 0.15] },
  pigeon: { perche: [ARBRE_MORT[0] + PERCHOIR[0], PERCHOIR[1] - SOL_PIGEON, ARBRE_MORT[2] + PERCHOIR[2]], air: [0.9, 2.25, 0.35], terre: [-0.9, -SOL_PIGEON, 0.6] },
  tilapia: { eau: [2.35, -1.05, 0.62] },
};
/** Point visé par la caméra et distance, pour chaque animal et chaque situation. */
const VISEE = {
  'cheval-terre': [[-1.45, 1.0, 0.15], 5.4],
  'cheval-eau': [[2.3, -0.5, 0.2], 4.2],
  'pigeon-perche': [PLACES.pigeon.perche, 1.25],
  'pigeon-air': [PLACES.pigeon.air, 1.55],
  'pigeon-terre': [[-0.9, 0.12, 0.6], 1.05],
  'tilapia-eau': [[2.35, -1.05, 0.62], 1.05],
};

const ALLURE_SCENE = { pas: 'pas', trot: 'trot', galop: 'galop', nage: 'nage', battu: 'battu', plane: 'plane', marche: 'marche', lente: 'lente', rapide: 'rapide' };

/**
 * Où est chaque animal et ce qu'il fait : l'animal choisi va dans le milieu de l'essai (si c'est
 * possible) ; les autres restent chez eux, au repos, ou à leur allure la plus rapide en mode
 * « les trois en mouvement ». Un animal est caché si l'animal choisi occupe son décor.
 */
function distribuer(s, comparer) {
  const choisi = M.animal(s.animal);
  const ok = M.possible(choisi, s.milieu);
  const milieuChoisi = ok ? s.milieu : choisi.milieu;
  const allureChoisie = ok ? M.allureDe(choisi, s.milieu, s.allure) : null;
  const etat = {};
  for (const id of M.ANIMAUX_IDS) {
    const a = M.animal(id);
    if (id === choisi.id) etat[id] = { milieu: milieuChoisi, allure: allureChoisie, visible: true };
    else {
      const al = comparer ? M.allureMax(a) : null;
      etat[id] = { milieu: a.milieu, allure: al, visible: true };
    }
  }
  // Le décor occupé par l'animal choisi hors de son milieu n'accueille plus son habitant.
  if (milieuChoisi !== choisi.milieu)
    for (const id of M.ANIMAUX_IDS) if (id !== choisi.id && M.animal(id).milieu === milieuChoisi) etat[id].visible = false;
  return etat;
}

function cle(id, e) {
  if (id === 'pigeon' && e.milieu === 'air' && !e.allure) return 'pigeon-perche';
  return `${id}-${e.milieu}`;
}

/** Groupe qui glisse en douceur vers sa place et tourne vers l'angle demandé. */
function Place({ position, angle = 0, children }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 4) : 1;
    g.position.x += (position[0] - g.position.x) * k;
    g.position.y += (position[1] - g.position.y) * k;
    g.position.z += (position[2] - g.position.z) * k;
    g.rotation.y += (angle - g.rotation.y) * k;
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

/** Étiquette rattachée à un os (elle suit le membre en mouvement). */
function EtiquetteOs({ os, position = [0, 0, 0], children, variante = '' }) {
  if (!os) return null;
  return createPortal(
    <Html position={position} center zIndexRange={[25, 0]} className={`sv-etiquette mb-os ${variante}`}>
      {children}
    </Html>,
    os,
  );
}

const ETIQ = {
  cheval: [
    ['hum_AG', [-0.3, -0.08, 0.14], 'bras · humérus', 'mb-os--1'],
    ['rad_AG', [0.3, -0.16, 0.12], 'avant-bras · radius', 'mb-os--2'],
    ['can_AG', [-0.28, -0.14, 0.12], 'main · canon', 'mb-os--3'],
    ['pat_AG', [0.26, -0.06, 0.12], 'sabot (ongle)', 'mb-os--3'],
  ],
  pigeon: [
    ['humG', [0, 0.035, 0.022], 'bras', 'mb-os--1'],
    ['ulnaG', [0, -0.03, 0.028], 'avant-bras', 'mb-os--2'],
    ['mainG', [0, 0.04, 0.03], 'main', 'mb-os--3'],
    ['pri' + 'G9', [-0.04, -0.03, 0.1], 'rémiges', 'mb-os--3'],
  ],
  tilapia: [
    ['q5', [-0.035, 0.05, 0], 'caudale : propulsion', 'mb-os--3'],
    ['pectG', [-0.03, -0.02, 0.03], 'pectorale : direction', 'mb-os--2'],
    ['q1', [-0.02, 0.1, 0], 'dorsale : stabilité', 'mb-os--1'],
  ],
};

function Etiquettes({ id, os }) {
  if (!os) return null;
  return ETIQ[id].map(([nom, p, texte, v]) => (
    <EtiquetteOs key={nom} os={os[nom]} position={p} variante={v}>
      {texte}
    </EtiquetteOs>
  ));
}

function Animal({ id, e, choisi, couche, angle, ralenti, actions, fiche }) {
  const a = M.animal(id);
  const [os, setOs] = useState(null);
  const al = e.allure;
  const v = al?.vitesse ?? 0;
  const f = al?.cadence ?? 1;
  const k = cle(id, e);
  const pos = id === 'cheval' ? PLACES.cheval[e.milieu] : id === 'pigeon' ? (k === 'pigeon-perche' ? PLACES.pigeon.perche : PLACES.pigeon[e.milieu]) : PLACES.tilapia.eau;
  const c = choisi ? couche : 'entier';
  let corpsAnimal;
  const commun = { ralenti, couche: c, onOs: setOs };
  if (id === 'cheval') corpsAnimal = <Cheval allure={e.milieu === 'eau' ? 'nage' : al ? ALLURE_SCENE[al.id] : null} vitesse={v} cadence={e.milieu === 'eau' ? 0.9 : f} {...commun} />;
  else if (id === 'pigeon') corpsAnimal = <Pigeon allure={al ? ALLURE_SCENE[al.id] : null} vitesse={v} cadence={f} scale={1} {...commun} />;
  else corpsAnimal = <TilapiaNageur allure={al ? ALLURE_SCENE[al.id] : null} cadence={f} {...commun} />;
  const rayon = id === 'cheval' ? 1.3 : 0.25;
  return (
    <Place position={pos} angle={(choisi ? angle : 0) + (id === 'pigeon' && c !== 'entier' && !al ? -Math.PI / 2 : 0)}>
      <Interactif onSelect={() => actions.choisirAnimal(id)} actif={choisi} rayon={rayon} nom={a.nom} hauteurNom={id === 'cheval' ? 2.2 : 0.22} halo={id === 'cheval' && e.milieu === 'terre'}>
        {corpsAnimal}
      </Interactif>
      {choisi && couche !== 'entier' && <Etiquettes id={id} os={os} />}
      {fiche && (
        <Etiquette position={[0, id === 'cheval' ? (e.milieu === 'eau' ? 1.9 : 2.25) : id === 'pigeon' ? 0.3 : 0.24, 0]} variante={`mb-fiche${choisi ? ' is-choisi' : ''}`}>
          <b>{a.nom}</b> · {e.allure ? `${e.allure.nom.toLowerCase()} · ${M.texteKmh(M.kmh(e.allure.vitesse))}` : 'au repos'}
        </Etiquette>
      )}
    </Place>
  );
}

export default function Scene3D({ store, actions, api }) {
  const s = useStore(store, (x) => x.montage);
  const comparer = useStore(store, (x) => !!x.extra?.comparer);
  const ralenti = useStore(store, (x) => (x.extra?.ralenti ? 0.25 : 1));
  const angle = useStore(store, (x) => x.extra?.angle ?? 0);
  const chronoId = useStore(store, (x) => x.extra?.chrono?.id ?? null);
  const etat = useMemo(() => distribuer(s, comparer), [s, comparer]);
  const distanceTerre = useRef(0);
  useEffect(() => {
    if (chronoId) distanceTerre.current = 0;
  }, [chronoId]);
  // Vitesse de défilement de chaque décor : celle de l'animal qui s'y déplace.
  const vitesses = { terre: 0, air: 0, eau: 0 };
  for (const id of M.ANIMAUX_IDS) {
    const e = etat[id];
    if (e.visible && e.allure && e.allure.vitesse) vitesses[e.milieu] = e.allure.vitesse * ralenti;
  }
  const cadrage = useMemo(
    () => (aspect) => {
      // Largeur utile : du cheval (x ≈ −3) à la rive droite (x ≈ 4) ; le panneau du matériel couvre
      // la gauche de la vue sur ordinateur, d'où une cible décalée vers la gauche.
      const d = Math.max(8.5, 3.9 / (0.344 * aspect));
      return { position: [-0.1, 0.75 + d * 0.21, 0.9 + d * 0.98], cible: [0.15, 0.35, -0.2] };
    },
    [],
  );
  // Vol de la caméra vers l'animal choisi.
  const visee = cle(s.animal, etat[s.animal]);
  const precedente = useRef(null);
  useEffect(() => {
    // Au chargement : vue d'ensemble ; ensuite, la caméra vole vers l'animal choisi (changement
    // d'animal, de milieu ou de couche d'anatomie).
    const cleVue = `${visee}|${s.couche}`;
    const avant = precedente.current;
    precedente.current = cleVue;
    if (avant === null || avant === cleVue) return undefined;
    const [p, d] = VISEE[visee] ?? VISEE['cheval-terre'];
    const t = setTimeout(() => api.current?.viser(p, s.couche === 'entier' ? d : d * (s.animal === 'cheval' ? 1.1 : 0.85)), 60);
    return () => clearTimeout(t);
  }, [visee, s.couche, api]);
  const choisi = M.animal(s.animal);
  const echelle = { cheval: [1, '1 m'], pigeon: [0.1, '10 cm'], tilapia: [0.1, '10 cm'] }[choisi.id];
  const posEchelle = (() => {
    const e = etat[choisi.id];
    const k = cle(choisi.id, e);
    const [p] = VISEE[k] ?? VISEE['cheval-terre'];
    if (choisi.id === 'cheval') return e.milieu === 'eau' ? [1.3, Y_EAU + 0.02, 1.05] : [-2.4, 0.01, 1.0];
    return [p[0] - 0.2, p[1] - (choisi.id === 'tilapia' ? 0.12 : 0.1), p[2] + 0.12];
  })();
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Berge du fleuve en 3D : cheval, pigeon et tilapia dans trois milieux" fov={38} controles={{ min: 0.35, max: 26, polaire: 1.62, polaireMin: 0.1 }} distanceVise={2}>
      <Exterieur solVisible={false} soleil={[-0.5, 0.75, 0.62]} etendueOmbres={7} brume={[26, 110]} cible={[0.5, 0, 0]} />
      <BergeFleuve vitesses={vitesses} distanceTerre={distanceTerre}>
        <Baobab position={[-6.2, 0, -8.5]} graine={6} />
        <Neem position={[6.4, 0, -7.5]} scale={0.9} />
        <Baobab position={[-3.4, 0, -12]} graine={8} scale={0.8} />
      </BergeFleuve>
      <AnimauxProches>
        {M.ANIMAUX_IDS.map((id) =>
          etat[id].visible ? <Animal key={id} id={id} e={etat[id]} choisi={id === s.animal} couche={s.couche} angle={angle} ralenti={ralenti} actions={actions} fiche={comparer} /> : null,
        )}
      </AnimauxProches>
      <Echelle longueur={echelle[0]} texte={echelle[1]} position={posEchelle} />
    </SceneSVT>
  );
}
