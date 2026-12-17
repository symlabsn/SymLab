'use client';
// Mini-ferme de l'école en 3D : quatre parcelles de mil (sol, eau, fumure, ombrière, semence,
// jalon gradué, panneau) dont les pieds passent par tous les stades semaine après semaine, et deux
// enclos d'embouche (moutons dont l'embonpoint suit le modèle, mangeoire, abreuvoir, abri), une
// bascule à bétail et une balance de récolte. Tout est calculé par le modèle « mini-ferme ».
import { useEffect, useMemo } from 'react';
import { useStore } from 'zustand';
import * as C from '@/lab-engine/models/culture/modele';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { MurEnceinte, Sol } from '../svt3d/objets';
import { BottesMil } from '../svt3d/savane';
import { Abreuvoir, AbriTole, Arrosoir, BalanceRecolte, Bascule, Cloture, GoutteAGoutte, Jalon, Mangeoire, Mouton, Ombriere, Panneau, ParcelleMil, Sac, SolParcelle, TasCompost } from '../svt3d/ferme';

export const PLACE_PARCELLE = { A: [-3.3, 0, -1.2], B: [-1.1, 0, -1.2], C: [1.1, 0, -1.2], D: [3.3, 0, -1.2] };
export const PLACE_ENCLOS = { 1: [-1.2, 0, 1.55], 2: [1.2, 0, 1.55] };
export const BASCULE = [3.6, 0, 1.6];
export const BALANCE = [-3.45, 0, 1.6];
const TERRAIN = [18, 12];
const ENCLOS_L = 2.1;
const ENCLOS_P = 1.75;
const ROBES = [
  ['touabire', false],
  ['pie', true],
  ['tete-brune', false],
];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const plat = () => 0;
/** Ce qui distingue une parcelle (ou un enclos) du témoin, en mots courts, pour le panneau. */
function legendeParcelle(p) {
  const d = C.differencesParcelles(p, C.TEMOIN_PARCELLE);
  if (!d.length) return ['Témoin'];
  const noms = { eau: C.EAU[p.eau].court, fumure: C.FUMURE[p.fumure].court, lumiere: C.LUMIERE[p.lumiere].court, semence: `semence ${C.SEMENCE[p.semence].court}` };
  return d.map((k) => noms[k]);
}
function legendeEnclos(e) {
  const d = C.differencesEnclos(e, C.TEMOIN_ENCLOS);
  if (!d.length) return ['Témoin'];
  const noms = { alimentation: C.ALIMENTATION[e.alimentation].court, abreuvement: C.ABREUVEMENT[e.abreuvement].court, soins: C.SOINS[e.soins].court, abri: C.ABRI[e.abri].court };
  return d.map((k) => noms[k]);
}

// ——— Parcelle de mil ——————————————————————————————————————————————————————————————————————

function Parcelle({ nom, f, choisi, lecture, actions }) {
  const pr = f.parcelles[nom];
  const h = useMemo(() => C.hauteurs(f, nom), [f, nom]);
  const moyenne = C.moyenne(h);
  const etat = pr.eau === 'aucun' ? 'sec' : pr.eau === 'peu' ? 'peu' : pr.eau === 'exces' ? 'inonde' : 'humide';
  const eau = C.EAU[pr.eau].effet;
  const vigueur = clamp((0.25 + (pr.fumure !== 'aucune' ? 0.55 : 0) + (pr.semence === 'amelioree' ? 0.2 : 0)) * Math.min(1, eau + 0.25));
  const stress = { aucun: 1, peu: 0.55, exces: 0.45 }[pr.eau] ?? 0;
  const epi = clamp(C.facteurParcelle(pr) / 1.6, 0.06, 1);
  const rend = C.rendement(f, nom);
  const graine = 'ABCD'.indexOf(nom) + 1 + f.saison * 4;
  const lignes = useMemo(() => [`Parcelle ${nom}`, ...legendeParcelle(pr)].slice(0, 3), [nom, pr]);
  return (
    <group position={PLACE_PARCELLE[nom]}>
      <Interactif onSelect={() => actions.choisirParcelle(nom)} actif={choisi} rayon={1.3} nom={`Parcelle ${nom}`} hauteurNom={0.5}>
        <SolParcelle cote={C.COTE_PARCELLE} etat={etat} fumure={pr.fumure} graine={graine} />
        <group position={[0, 0.08, 0]}>
          <ParcelleMil hauteurs={h} semaine={f.semaine} vigueur={vigueur} stress={stress} epi={epi} ombre={pr.lumiere === 'ombre'} recolte={f.recolte} graine={graine} />
        </group>
      </Interactif>
      {pr.eau === 'goutte' && (
        <group rotation={[0, -Math.PI / 2, 0]}>
          <GoutteAGoutte cote={C.COTE_PARCELLE} graine={graine} actif={f.semaine > 0 && !f.recolte} />
        </group>
      )}
      {['peu', 'suffisant', 'exces'].includes(pr.eau) && !f.recolte && (
        <Arrosoir position={[0.35, 0, 1.16]} rotation={[0, Math.PI / 2, 0]} verse={lecture} debit={pr.eau === 'exces' ? 1.6 : pr.eau === 'peu' ? 0.5 : 1} />
      )}
      {pr.lumiere === 'ombre' && <Ombriere cote={C.COTE_PARCELLE} />}
      {pr.fumure === 'compost' && <TasCompost position={[0.8, 0, 1.18]} rayon={0.24} />}
      {pr.fumure === 'engrais' && <Sac texte="ENGRAIS" bande="#1d5fa8" position={[0.8, 0, 1.2]} rotation={[0, 0.4, 0]} />}
      {pr.semence === 'amelioree' && <Sac texte="SOUNA" bande="#2f7d3a" position={[-0.06, 0, 1.2]} rotation={[0, -0.3, 0]} />}
      <Jalon position={[-0.98, 0, 0.98]} lecture={f.semaine > 0 && !f.recolte ? moyenne : null} />
      <Panneau lignes={lignes} position={[-0.5, 0, 1.06]} largeur={0.5} />
      {f.recolte && <BottesMil position={[0.15, 0.08, 0.25]} rotation={[0, 0.6, 0]} />}
      <Etiquette position={[-0.98, 3.2, 0.98]} variante={`cu-tag${choisi ? ' cu-tag--choisi' : ''}`}>
        <strong>{nom}</strong> {f.recolte ? C.texteRendement(rend ?? 0) : f.semaine ? C.texteCm(moyenne) : 'semis'}
      </Etiquette>
    </group>
  );
}

// ——— Enclos d'embouche ——————————————————————————————————————————————————————————————————

const zonePen = (r) => [(r() - 0.5) * (ENCLOS_L - 0.3), (r() - 0.5) * (ENCLOS_P - 0.3)];

function Enclos({ nom, f, choisi, pese, actions }) {
  const en = f.enclos[nom];
  const p = useMemo(() => C.poids(f, nom), [f, nom]);
  const mange = en.alimentation !== 'paturage';
  const places = mange
    ? [
        [-0.55, -0.12, Math.PI / 2, 'mange'],
        [-0.1, -0.1, Math.PI / 2 + 0.25, 'mange'],
        [0.05, 0.42, 0, 'broute'],
      ]
    : [
        [-0.55, -0.25, 0.5, 'broute'],
        [0.1, 0.2, 2.5, 'broute'],
        [0.5, -0.4, -2.2, 'rumine'],
      ];
  const lignes = useMemo(() => [`Enclos ${nom}`, ...legendeEnclos(en)].slice(0, 3), [nom, en]);
  return (
    <group position={PLACE_ENCLOS[nom]}>
      <Interactif onSelect={() => actions.choisirEnclos(nom)} actif={choisi} rayon={1.25} nom={`Enclos ${nom}`} hauteurNom={1.1}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[ENCLOS_L, 1, ENCLOS_P]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {p.map((kg, k) => {
          if (pese && k === 0) return null;
          const [x, z, rot, anim] = places[k];
          const e = clamp((kg - 22) / 16);
          return <Mouton key={k} position={[x, 0, z]} rotation={[0, rot, 0]} embonpoint={e} scale={0.95 + 0.1 * e} robe={ROBES[k][0]} cornes={ROBES[k][1]} anim={anim} phase={k + Number(nom) * 3} />;
        })}
      </Interactif>
      <Cloture largeur={ENCLOS_L} profondeur={ENCLOS_P} plein={nom === '1' ? 'gauche' : 'droite'} />
      {!mange && <Herbes zone={zonePen} nombre={260} hauteur={[0.05, 0.16]} teintes="seche" graine={nom === '1' ? 3 : 8} sol={plat} />}
      <Mangeoire contenu={mange ? en.alimentation : 'vide'} position={[-0.35, 0, -0.6]} longueur={0.95} />
      <Abreuvoir plein={en.abreuvement === 'libre' ? 0.85 : 0.1} position={[0.62, 0, 0.45]} rotation={[0, Math.PI / 2, 0]} />
      {en.abri === 'ombre' && <AbriTole position={[0.55, 0, -0.42]} largeur={0.95} profondeur={0.75} hauteur={1.25} />}
      {en.soins === 'oui' && (
        <mesh position={[0.92, 0.06, -0.72]} castShadow>
          <boxGeometry args={[0.18, 0.12, 0.12]} />
          <meshStandardMaterial color="#f4f4f2" roughness={0.5} />
        </mesh>
      )}
      <Panneau lignes={lignes} position={[-0.6, 0, ENCLOS_P / 2 + 0.12]} largeur={0.46} />
      <Etiquette position={[0, 1.35, 0.2]} variante={`cu-tag${choisi ? ' cu-tag--choisi' : ''}`}>
        <strong>Enclos {nom}</strong> {C.texteKg(C.moyenne(p))}
      </Etiquette>
    </group>
  );
}

// ——— Décor ———————————————————————————————————————————————————————————————————————————————

function zoneBords(r) {
  for (;;) {
    const x = (r() - 0.5) * TERRAIN[0];
    const z = (r() - 0.5) * TERRAIN[1];
    if (x > -4.9 && x < 4.6 && z > -2.6 && z < 2.9) continue;
    return [x, z];
  }
}

function Decor() {
  return (
    <>
      <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={plat} type="sable" tuile={1.6} />
      <Herbes zone={zoneBords} nombre={1600} hauteur={[0.1, 0.32]} teintes="seche" graine={21} sol={plat} />
      <MurEnceinte position={[0, 0, -4.6]} longueur={18} hauteur={1.9} />
      <Baobab position={[-7.2, 0, -6.2]} graine={7} scale={0.85} />
      <Neem position={[6.4, 0, -5.4]} graine={21} densite={0.8} />
      <Neem position={[-8.5, 0, 2.5]} graine={33} densite={0.7} scale={0.8} />
    </>
  );
}

// ——— Scène ——————————————————————————————————————————————————————————————————————————————

function Contenu({ store, actions, api }) {
  const f = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const extra = useStore(store, (s) => s.extra) ?? {};
  const lecture = !!extra.lecture;
  const pese = extra.bascule ?? null;
  const pesee = extra.pesee ?? null;
  // La caméra vole vers ce que l'élève choisit.
  useEffect(() => {
    if (!api?.current || !sel) return;
    const m = /^parcelle-([A-D])$/.exec(sel);
    const e = /^enclos-([12])$/.exec(sel);
    if (m) api.current.viser([PLACE_PARCELLE[m[1]][0], 1.0, PLACE_PARCELLE[m[1]][2] + 0.3], 5.6);
    else if (e) api.current.viser([PLACE_ENCLOS[e[1]][0], 0.4, PLACE_ENCLOS[e[1]][2]], 4.1);
    else if (sel === 'bascule-betail') api.current.viser([BASCULE[0], 0.6, BASCULE[2]], 2.6);
    else if (sel === 'balance-recolte') api.current.viser([BALANCE[0], 0.7, BALANCE[2]], 2.2);
  }, [sel, api]);
  const poidsPese = pese ? C.poids(f, pese)[0] : null;
  const kgPesee = pesee ? C.rendement(f, pesee) : null;
  const grammes = kgPesee == null ? null : C.grainsParcelle(kgPesee);
  return (
    <>
      <Exterieur soleil={[-0.5, 0.78, 0.45]} etendueOmbres={8} sol="sable" trou={TERRAIN} cible={[-0.3, 0, 0.2]} />
      <Decor />
      {C.PARCELLES.map((p) => (
        <Parcelle key={p} nom={p} f={f} choisi={sel === `parcelle-${p}`} lecture={lecture} actions={actions} />
      ))}
      {C.ENCLOS.map((e) => (
        <Enclos key={e} nom={e} f={f} choisi={sel === `enclos-${e}`} pese={pese === e} actions={actions} />
      ))}
      <Interactif position={BASCULE} onSelect={() => actions.peserEnclos(sel === 'enclos-2' ? '2' : pese === '1' ? '2' : '1')} actif={sel === 'bascule-betail'} rayon={0.7} nom="Bascule à bétail" hauteurNom={1.4} rotation={[0, -Math.PI / 2, 0]}>
        <Bascule affichage={poidsPese == null ? '-- kg' : `${poidsPese.toFixed(1).replace('.', ',')} kg`} />
        {pese && <Mouton position={[0, 0.1, 0]} embonpoint={clamp((poidsPese - 22) / 16)} robe={ROBES[0][0]} anim="rumine" phase={7} />}
      </Interactif>
      <Interactif position={BALANCE} onSelect={() => actions.peserParcelle(pesee && f.recolte ? C.PARCELLES[(C.PARCELLES.indexOf(pesee) + 1) % 4] : 'A')} actif={sel === 'balance-recolte'} rayon={0.6} nom="Balance de récolte" hauteurNom={1.1}>
        <BalanceRecolte affichage={grammes == null ? '---- g' : `${grammes} g`} remplissage={grammes == null ? 0 : grammes / 450} />
      </Interactif>
      {pesee && f.recolte && (
        <Etiquette position={[BALANCE[0], 1.25, BALANCE[2]]} variante="cu-tag cu-tag--choisi">
          Parcelle {pesee} : {C.texteGrammes(grammes ?? 0)} = {C.texteRendement(kgPesee ?? 0)}
        </Etiquette>
      )}
    </>
  );
}

// Le centre visé est un peu à gauche : sur ordinateur, la boîte à matériel couvre le bord gauche.
const cadrage = (aspect) => {
  if (aspect < 1.25) {
    const d = Math.max(9, 5.5 / (0.344 * Math.max(0.5, aspect)));
    return { position: [0.05, d * 0.6, -0.15 + d * 0.8], cible: [-0.2, 0.75, -0.45] };
  }
  const d = Math.max(8, 5 / (0.344 * aspect));
  return { position: [-0.2, d * 0.56, -0.2 + d * 0.83], cible: [-0.5, 0.85, -0.3] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Mini-ferme de l’école en 3D : parcelles de mil et enclos d’embouche des moutons" controles={{ min: 1.2, max: 28, polaire: 1.38 }} distanceVise={4}>
      <Contenu store={store} actions={actions} api={api} />
    </SceneSVT>
  );
}
