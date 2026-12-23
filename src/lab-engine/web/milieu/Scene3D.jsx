'use client';
// Le coin d'école en 3D réaliste (SV6-01) : la cour au soleil devant le mur de la classe, l'ombre
// du grand baobab, la mare. Tout est vivant : le margouillat fait ses pompes, les fourmis suivent
// leur piste, les têtards nagent, l'herbe et les feuilles bougent au vent, l'eau ondule.
// Toucher un élément le choisit (la caméra s'en approche) pour le classer ; les instruments
// posés affichent les lectures du modèle.
import { useEffect, useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import { NOM_STATION, bienClasse, lecture } from '@/lab-engine/models/milieu/modele';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { ColonneFourmis, Grenouille, Lezard, Tetards } from '../svt3d/faune';
import { Baobab, Champignons, Herbes, Neem, Nenuphars, zoneTouffes } from '../svt3d/flore';
import { Banc, BatimentClasse, Boue, Bouteille, Cailloux, Eau, MurClasse, MurEnceinte, Pierre, Quadrat, Sachet, Sol, TasSable, reliefSol } from '../svt3d/objets';
import { Hygrometre, Luxmetre, Thermometre } from '../svt3d/instruments';

export const CENTRES = { soleil: [-3.4, 0, 1.0], ombre: [1.2, 0, -1.85], mare: [3.75, 0, 1.45] };
const MARE = { x: 4.3, z: 1.0, r: 1.15 };
const TERRAIN = [16, 8];
const CREUX = [[MARE.x, MARE.z, MARE.r * 1.12, 0.32]];
const hauteur = reliefSol({ l: TERRAIN[0], p: TERRAIN[1], creux: CREUX });
const SOLEIL = [-0.3, 0.92, 0.22];
// Relief sous la colonne de fourmis (coordonnées locales au groupe des fourmis).
const BASE_FOURMIS = Math.max(0, hauteur(1.0, -1.55));
const solFourmis = (x, z) => hauteur(1.0 + x, -1.55 + z) - BASE_FOURMIS;
const BAOBAB = [-0.9, 0, -1.3];

/** Où se trouve chaque élément (point visé par la caméra) et où poser sa marque. */
export const POSITIONS = {
  lezard: [-2.9, 0, 1.45],
  sable: [-4.15, 0, 0.75],
  mur: [-3.6, 1.2, -0.6],
  sachet: [-3.45, 0, 1.9],
  baobab: [-0.9, 1.6, -1.3],
  champignon: [0.55, 0, -2.35],
  fourmis: [1.0, 0, -1.55],
  pierre: [1.9, 0, -1.25],
  banc: [1.35, 0.3, -2.6],
  eau: [4.45, 0, 0.8],
  boue: [3.2, 0, 1.6],
  tetards: [3.95, 0, 1.25],
  nenuphar: [4.85, 0, 0.55],
  grenouille: [3.3, 0, 1.85],
  bouteille: [5.15, 0, 1.6],
};
const HAUT_MARQUE = { lezard: 0.35, sable: 0.5, mur: 1.65, sachet: 0.3, baobab: 3.6, champignon: 0.35, fourmis: 0.3, pierre: 0.45, banc: 0.45, eau: 0.3, boue: 0.25, tetards: 0.3, nenuphar: 0.3, grenouille: 0.35, bouteille: 0.35 };
const RAYON = { lezard: 0.35, sable: 0.55, mur: 0.9, sachet: 0.3, baobab: 1.3, champignon: 0.22, fourmis: 0.45, pierre: 0.28, banc: 0.75, eau: 0.7, boue: 0.35, tetards: 0.35, nenuphar: 0.4, grenouille: 0.22, bouteille: 0.28 };
const DISTANCE = { mur: 4, baobab: 7, eau: 3.2, banc: 2.4, fourmis: 1.25 };
export const POSITIONS_ETIQUETTES = Object.fromEntries(Object.entries(POSITIONS).map(([id, p]) => [id, [p[0], (id === 'mur' || id === 'baobab' ? 0 : p[1]) + HAUT_MARQUE[id], p[2]]]));

/** Zone invisible mais touchable (pour les petits êtres vivants). */
function Zone({ rayon = 0.2, hauteur = 0.1 }) {
  return (
    <mesh position={[0, hauteur / 2, 0]}>
      <cylinderGeometry args={[rayon, rayon, hauteur, 16]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

/** Couleur du surlignage de chaque catégorie (filtre de la scène). */
export const TEINTE_CATEGORIE = { vivant: '#34c759', naturel: '#f2a33a', humain: '#ff4f9a' };

function Element({ id, choisi, onSelect, nom, children, position, surligne }) {
  return (
    <Interactif position={position} onSelect={() => onSelect(id)} actif={choisi === id} rayon={RAYON[id]} nom={nom} hauteurNom={HAUT_MARQUE[id] + 0.15} halo={id !== 'mur' && id !== 'baobab'} surligne={surligne}>
      {children}
    </Interactif>
  );
}

function Decor() {
  const herbeCour = useMemo(
    () =>
      zoneTouffes(
        [[-5.6, 2.2, 1], [-1.9, 2.6, 1], [-1.5, 0.3, 0.8], [-0.6, 1.7, 1.2], [3.0, -2.2, 1.4], [-2.2, -2.6, 1.2], [1.8, 2.6, 1], [0.2, 2.9, 1.4], [-5.6, -0.9, 0.9], [2.5, 0.2, 0.8], [0.3, 0.6, 1], [6.3, -0.9, 1.2], [6.5, 2.6, 1], [-0.2, -3.6, 1.4], [2.6, -3.4, 1.2]],
        0.32,
      ),
    [],
  );
  const herbeMare = useMemo(() => (r) => {
    const a = r() * Math.PI * 2;
    const d = MARE.r + 0.25 + r() * 0.55;
    if (Math.cos(a) < -0.3 && Math.sin(a) > 0.2) return [MARE.x + Math.cos(a) * (d + 0.5), MARE.z + Math.sin(a) * (d + 0.4)];
    return [MARE.x + Math.cos(a) * d, MARE.z + Math.sin(a) * d];
  }, []);
  const zoneCailloux = useMemo(() => (r) => [(r() - 0.5) * 13, (r() - 0.5) * 7.5], []);
  // Premier plan : touffes sèches et cailloux devant la caméra (le sol n'est jamais vide).
  const herbeAvant = useMemo(() => zoneTouffes([[-3.2, 4.4, 1], [1.4, 4.8, 1.3], [4.8, 3.9, 1], [-0.9, 6.2, 1.2], [3.4, 6.6, 1.1], [-5.2, 5.8, 1], [6.6, 5.4, 1]], 0.45), []);
  const zoneCaillouxAvant = useMemo(() => (r) => [(r() - 0.5) * 14, 4.3 + r() * 4], []);
  return (
    <>
      <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={hauteur} creux={CREUX} />
      <Herbes zone={herbeCour} nombre={1400} hauteur={[0.08, 0.3]} teintes="seche" graine={3} />
      <Herbes zone={herbeMare} nombre={900} hauteur={[0.2, 0.62]} teintes="verte" graine={8} force={0.08} largeur={0.02} />
      <Cailloux zone={zoneCailloux} nombre={60} />
      <Herbes zone={herbeAvant} nombre={700} hauteur={[0.1, 0.38]} teintes="seche" graine={21} />
      <Cailloux zone={zoneCaillouxAvant} nombre={30} graine={17} />
      {/* Le reste de l'école : mur d'enceinte, autre bâtiment, neems d'ombrage */}
      <MurEnceinte longueur={30} position={[0, 0, -7.5]} />
      <BatimentClasse largeur={9} position={[-9.5, 0, -4.2]} rotation={[0, 0.25, 0]} />
      <BatimentClasse largeur={7} position={[10.5, 0, -4.5]} rotation={[0, -0.3, 0]} couleur="#e9d2a8" />
      <Neem position={[6.2, 0, -5.6]} graine={12} densite={0.7} />
      <Neem position={[-6.4, 0, -6.2]} graine={15} densite={0.7} />
      <Neem position={[3.0, 0, -6.6]} graine={18} densite={0.6} scale={0.9} />
      {/* Racines du baobab qui affleurent */}
      <Pierre position={[-2.3, 0, -0.2]} rayon={0.12} graine={9} type="basalte" />
      <Pierre position={[2.9, 0, -1.9]} rayon={0.1} graine={11} />
    </>
  );
}

function Contenu({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const choisi = useStore(store, (s) => s.extra.element ?? null);
  const filtre = useStore(store, (s) => s.extra.filtre ?? null);
  const visible = (id) => !m.ramasses.includes(id);
  // Filtre : on surligne ce que l'élève a lui-même rangé dans la catégorie choisie (juste ou non).
  const surligne = (id) => (filtre && m.classement[id] === filtre ? TEINTE_CATEGORIE[filtre] : null);
  const choisir = (id) => actions.choisir(id);

  // La caméra vole vers la station choisie (pas au premier affichage : vue d'ensemble), puis vers
  // l'élément touché.
  const premier = useRef(true);
  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    const c = CENTRES[m.station];
    api.current?.viser?.([c[0], 0.3, c[2] - 0.2], 6.2);
  }, [m.station, api]);
  useEffect(() => {
    if (!choisi) return;
    const p = POSITIONS[choisi];
    if (p) api.current?.viser?.(p, DISTANCE[choisi] ?? 1.7);
  }, [choisi, api]);

  const c = CENTRES[m.station];
  const T = lecture(m, 'thermometre-air');
  const H = lecture(m, 'hygrometre');
  const L = lecture(m, 'luxmetre');
  const nom = (id) => ({ lezard: 'Lézard (margouillat)', sable: 'Sable', mur: 'Mur de la classe', sachet: 'Sachet plastique', baobab: 'Baobab', champignon: 'Champignons', fourmis: 'Fourmis', pierre: 'Pierre', banc: 'Banc', eau: 'Eau de la mare', boue: 'Boue', tetards: 'Têtards', nenuphar: 'Nénuphar', grenouille: 'Grenouille', bouteille: 'Bouteille' })[id];
  const E = (id, children, position = [POSITIONS[id][0], Math.max(0, hauteur(POSITIONS[id][0], POSITIONS[id][2])), POSITIONS[id][2]]) =>
    visible(id) ? (
      <Element key={id} id={id} choisi={choisi} onSelect={choisir} nom={nom(id)} position={position} surligne={surligne(id)}>
        {children}
      </Element>
    ) : null;

  return (
    <>
      <Exterieur soleil={SOLEIL} etendueOmbres={8.5} trou={TERRAIN} />
      <Decor />

      {/* Cour ensoleillée */}
      {E('mur', <MurClasse largeur={4.4} />, [-3.6, 0, -0.6])}
      {E('lezard', <Lezard scale={1.7} rotation={[0, 2.5, 0]} />)}
      {E('sable', <TasSable rayon={0.55} hauteur={0.26} />)}
      {E('sachet', <Sachet rotation={[0, 0.7, 0]} />)}

      {/* Ombre du baobab */}
      {E(
        'baobab',
        <>
          <Baobab />
          <Zone rayon={1.1} hauteur={3.2} />
        </>,
        BAOBAB,
      )}
      {E('champignon', <Champignons scale={2.4} />)}
      {E(
        'fourmis',
        <>
          <ColonneFourmis piste={[[-0.75, 0.004, 0.45], [-0.45, 0.004, 0.35], [-0.15, 0.004, 0.15], [0.15, 0.004, 0.05], [0.45, 0.004, -0.15], [0.7, 0.004, -0.3]]} nombre={14} echelle={4} vitesse={0.04} sol={solFourmis} />
          <Zone rayon={0.55} hauteur={0.06} />
          <mesh position={[0.72, 0.006 + solFourmis(0.72, -0.32), -0.32]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.07, 20]} />
            <meshStandardMaterial color="#2b1d12" roughness={1} />
          </mesh>
        </>,
        POSITIONS.fourmis,
      )}
      {E('pierre', <Pierre rayon={0.2} graine={4} />)}
      {E('banc', <Banc rotation={[0, 0.35, 0]} />, [1.35, 0, -2.6])}

      {/* Bord de la mare */}
      <Boue centre={[MARE.x, MARE.z]} rayon={MARE.r} largeur={0.45} hauteur={hauteur} />
      <group position={[MARE.x, 0, MARE.z]}>
        {visible('eau') && (
          <Interactif onSelect={() => choisir('eau')} actif={choisi === 'eau'} rayon={MARE.r * 1.05} nom={nom('eau')} halo={false} surligne={surligne('eau')}>
            <Eau rayon={MARE.r} opacite={0.42} couleur="#22382a" position={[0, -0.075, 0]} />
          </Interactif>
        )}
      </group>
      {E('boue', <Zone rayon={0.3} hauteur={0.05} />)}
      {E(
        'tetards',
        <>
          <Tetards centre={[0, -0.075, 0]} rayon={0.3} nombre={7} echelle={3} />
          <Zone rayon={0.35} hauteur={0.04} />
        </>,
      )}
      {E(
        'nenuphar',
        <Nenuphars
          position={[0, -0.07, 0]}
          feuilles={[
            [0, 0, 0.2, 0.4],
            [0.3, -0.12, 0.16, 2.2],
            [-0.18, 0.24, 0.14, 4.1],
            [0.12, 0.32, 0.12, 1.2],
          ]}
          fleur={[0.08, 0.1]}
        />,
      )}
      {E('grenouille', <Grenouille scale={3.2} rotation={[0, 2.2, 0]} />)}
      {E('bouteille', <Bouteille flotte rotation={[0, 0.8, 0]} position-y={-0.09} />)}

      {/* Station étudiée : cadre d'inventaire et instruments posés */}
      <Quadrat cote={2.2} position={[c[0], 0, c[2]]} />
      {m.poses.includes('thermometre-air') && <Thermometre valeur={T} position={[c[0] + 1.05, 0, c[2] - 0.75]} />}
      {m.poses.includes('hygrometre') && <Hygrometre valeur={H} position={[c[0] + 1.3, 0, c[2] - 0.25]} />}
      {m.poses.includes('luxmetre') && <Luxmetre valeur={L} position={[c[0] + 1.25, 0, c[2] + 0.35]} />}
      <Etiquette position={[c[0], 0.08, c[2] + 1.55]} variante="sv-etiquette--station">
        {NOM_STATION[m.station]}
        {T !== null ? ` · ${T} °C` : ''}
        {H !== null ? ` · ${H} %` : ''}
      </Etiquette>

      {/* Marques de classement (✓ / ✗) et élément choisi */}
      {Object.entries(POSITIONS_ETIQUETTES).map(([id, p]) =>
        !visible(id) || (id !== choisi && !m.classement[id]) || (filtre && id !== choisi && m.classement[id] !== filtre) ? null : (
          <Etiquette key={`e${id}`} position={p} variante={`mi-tag${id === choisi ? ' is-choisi' : ''} mi-tag--${m.classement[id] ? (bienClasse(m, id) ? 'juste' : 'faux') : 'vide'}`}>
            {id === choisi ? '▼' : bienClasse(m, id) ? '✓' : '✗'}
          </Etiquette>
        ),
      )}
    </>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(9.5, 5.6 / (0.344 * Math.max(0.5, aspect)));
  return { position: [0.2, d * 0.31, d * 0.95], cible: [0.2, 1.6, -0.3] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Coin d’école en 3D : cour ensoleillée, ombre du baobab, mare" controles={{ min: 0.8, max: 26, polaire: 1.38 }}>
      <Contenu store={store} actions={actions} api={api} />
    </SceneSVT>
  );
}
