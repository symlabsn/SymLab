'use client';
// Le bassin versant en 3D (SVT 5e, L2) : une rivière de 20 km, quatre sources de pollution, leurs
// protections et cinq stations de prélèvement ; puis la table d'analyse du laboratoire de terrain.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { INFO_SOURCE, INFO_STATION, SOURCES, STATIONS, fumees, rejetA } from '@/lab-engine/models/bassin/modele';
import { Bacs, Charrette, Panache, Pluie, Apparait, TasOrdures } from '../cadre/pieces';
import { Etiquette, Exterieur, Halo, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Batiments, BlocTerrain, Bosquets, Epingle, NappeEau, Pirogue, Touffes } from '../svt3d/diorama';
import { Mouton } from '../svt3d/ferme';
import { Habitant } from '../svt3d/habitants';
import Analyses, { cadrageAnalyses } from './Analyses3D';
import { css, couleurEau } from './affichage';
import { Algues, BassinFiltre, Engrais, Epuration, Poissons, Rejet, Riviere, Traceurs, Usine, useBassinVu } from './pieces';
import { ARBRES, BACS, BAS, BATIMENTS, CHOUX, COUCHES, ECOLE, EPURATION, FILTRE, HERBES, L, P, REPLATS, ROSEAUX, TAS, USINE, bergeStation, couleurSol, hauteur, niveauEau, pointKm } from './terrains';

const NIVEAU = -BAS + 0.14;
const SOLEIL = [-0.45, 0.72, 0.52];
const PERSONNE = 0.118;
/** Point visé quand on touche une source : [x, z, hauteur de l'étiquette]. */
const OU_SOURCE = { champ: [REPLATS.champ.x, REPLATS.champ.z, 1.65], quartier: [REPLATS.quartier.x, REPLATS.quartier.z, 1.62], usine: [USINE[0], USINE[1], 1.2], decharge: [REPLATS.decharge.x, REPLATS.decharge.z, 0.95] };
const COULEUR_REJET = { quartier: '#6b5636', usine: '#b9bfae' };

const gens = (b) => {
  const q = (x, z, props, i) => <Habitant key={i} taille={PERSONNE} detail="loin" position={[x, Math.max(hauteur(x, z), 0), z]} phase={i} {...props} />;
  const pu = pointKm(5);
  const po = pointKm(11);
  return [
    [pu.x - 0.05, pu.z + 0.36, { qui: 'femme', allure: 3, teint: 3, rotation: [0, Math.PI, 0], pose: 'puiser' }],
    [pu.x + 0.3, pu.z + 0.62, { qui: 'femme', allure: 0, teint: 1, rotation: [0, 0.6, 0], pose: 'porter' }],
    [po.x + 0.1, po.z + 0.5, { qui: 'enfant', allure: 1, teint: 1, rotation: [0, 2.6, 0] }],
    [po.x - 0.2, po.z + 0.52, { qui: 'enfant', allure: 3, teint: 0, rotation: [0, 3.4, 0], pose: 'montrer' }],
    [3.0, 2.35, { qui: 'homme', allure: 2, teint: 2, rotation: [0, 1.2, 0] }],
    [ECOLE[0] - 0.35, ECOLE[1] + 0.78, { qui: 'enfant', allure: 0, teint: 2, rotation: [0, 0.4, 0] }],
    [ECOLE[0] - 0.05, ECOLE[1] + 0.84, { qui: 'enfant', allure: 2, teint: 3, rotation: [0, -0.6, 0] }],
    [ECOLE[0] + 0.3, ECOLE[1] + 0.75, { qui: 'femme', allure: 4, teint: 1, rotation: [0, -0.4, 0] }],
    ...(b.sources.champ.active ? [[REPLATS.champ.x + 0.55, REPLATS.champ.z + 0.45, { qui: 'homme', allure: 3, teint: 1, rotation: [0, -1.4, 0], pose: 'puiser' }]] : []),
    ...(b.sources.usine.active ? [[USINE[0] + 0.62, USINE[1] + 0.42, { qui: 'homme', allure: 0, teint: 4, rotation: [0, 0.8, 0], pose: 'porter' }]] : []),
  ].map(([x, z, p], i) => q(x, z, p, i));
};
const piste = (x) => -0.72 + 0.1 * Math.sin(x);

/** Le paysage complet ; `legendes` : sources et stations à toucher. */
export function Maquette({ b, actions }) {
  const vu = useBassinVu(b);
  const pluie = b.temps === 'pluie';
  const a = (s) => b.sources[s].active;
  const p = (s) => b.sources[s].protegee;
  const vert = css(couleurEau(b, 19.5));
  const teinte = useMemo(() => () => vert, [vert]);
  const air = fumees(b);
  return (
    <group>
      <BlocTerrain l={L} p={P} bas={BAS} hauteur={hauteur} couleur={couleurSol} couches={COUCHES} eau="#5b8f9c" />
      <NappeEau l={L} p={P} hauteur={hauteur} teinte={teinte} courant={[-0.02, 0.006]} />
      <Riviere vu={vu} />
      <Traceurs vu={vu} taille={b.vue === 'berge' ? 0.42 : 1} />
      <Algues vu={vu} />
      <Poissons vu={vu} />
      <Batiments liste={BATIMENTS} sol={hauteur} />
      <Bosquets arbres={ARBRES} />
      <Touffes type="herbe" l={HERBES} />
      {[[3.6, 2.6, 0.5, 0], [5.0, 1.75, 2.2, 1], [4.9, 3.1, -0.3, 2]].map(([x, z, r, v]) => (
        <Pirogue key={v} variante={v} position={[x, -0.02, z]} rotation={[0, r, 0]} scale={0.8} />
      ))}
      {[[0.75, 0.62, 0.4], [1.0, 0.78, 2.2], [2.0, -0.35, 1.4]].map(([x, z, r], i) => (
        <Mouton key={i} detail="loin" robe={i === 1 ? 'pie' : 'touabire'} anim="broute" phase={i} position={[x, hauteur(x, z), z]} rotation={[0, r, 0]} scale={0.16} />
      ))}
      {gens(b)}
      {/* Champ : choux et sacs d'engrais ; bande de roseaux au bord de l'eau. */}
      <Interactif position={[0, 0, 0]} onSelect={() => actions.basculer('champ')} nom={INFO_SOURCE.champ.nom} halo={false} hauteurNom={0}>
        <mesh position={[REPLATS.champ.x, REPLATS.champ.y + 0.1, REPLATS.champ.z]}>
          <boxGeometry args={[REPLATS.champ.l * 2, 0.3, REPLATS.champ.p * 2]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
        </mesh>
        <Touffes type="chou" l={CHOUX} />
        <Apparait on={a('champ')} position={[REPLATS.champ.x + 0.85, REPLATS.champ.y, REPLATS.champ.z + 0.72]}>
          <Engrais scale={1.35} />
        </Apparait>
      </Interactif>
      {p('champ') && <Touffes type="typha" l={ROSEAUX} />}
      {/* Quartier : tuyau d'eaux usées, puis station d'épuration. */}
      <Rejet s="quartier" on={rejetA(b, 'quartier', b.heure) > 0} couleur={p('quartier') ? '#8fbccb' : COULEUR_REJET.quartier} />
      <Apparait on={p('quartier')} position={[EPURATION[0], hauteur(...EPURATION), EPURATION[1]]}>
        <Epuration />
      </Apparait>
      {/* Atelier de batteries : fumées et rejet, puis bassin et filtre. */}
      <Interactif position={[USINE[0], hauteur(...USINE), USINE[1]]} onSelect={() => actions.basculer('usine')} nom={INFO_SOURCE.usine.nom} halo={false} hauteurNom={1.3}>
        <Usine />
        {a('usine') && (
          <group position={[-0.42, 0.9, -0.46]}>
            <Panache nombre={p('usine') ? 7 : 24} long={p('usine') ? 1.2 : 3.9} haut={p('usine') ? 0.5 : 0.7} gros={p('usine') ? 0.5 : 1.25} force={p('usine') ? 0.4 : 1.25} teintes={p('usine') ? ['#e4e2e0', '#d3d0ce'] : ['#5b5254', '#3f383b']} depart={0.05} />
          </group>
        )}
      </Interactif>
      <Rejet s="usine" on={rejetA(b, 'usine', b.heure) > 0} couleur={p('usine') ? '#a9cdd6' : COULEUR_REJET.usine} />
      <Apparait on={p('usine')} position={[FILTRE[0], hauteur(...FILTRE), FILTRE[1]]}>
        <BassinFiltre />
      </Apparait>
      {/* Dépôt sauvage : tas qui brûlent, puis bacs et charrette de collecte. */}
      <Interactif position={[REPLATS.decharge.x, REPLATS.decharge.y, REPLATS.decharge.z]} onSelect={() => actions.basculer('decharge')} nom={INFO_SOURCE.decharge.nom} halo={false} hauteurNom={0.75}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.5, 0.25, 1]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
        </mesh>
        {TAS.map(([x, z], i) => (
          <TasOrdures key={i} n={i} on={a('decharge') && !p('decharge')} brule={i % 3 === 0} position={[x - REPLATS.decharge.x, 0, z - REPLATS.decharge.z]} />
        ))}
      </Interactif>
      <Apparait on={p('decharge')}>
        {BACS.map(([x, z]) => (
          <Bacs key={x} position={[x, hauteur(x, z), z]} />
        ))}
      </Apparait>
      {p('decharge') && a('decharge') && <Charrette route={piste} sol={(x, z) => Math.max(hauteur(x, z), niveauEau(x))} de={0.6} a={2.9} />}
      <Etiquette position={[ECOLE[0] - 0.1, 1.85, ECOLE[1]]} variante={`cu-tag${air > 40 ? ' bv-tag--alerte' : ''}`}>
        École : fumées {Math.round(air)} sur 100
      </Etiquette>
      {pluie && <Pluie l={L} p={P} force={0.75} />}
    </group>
  );
}

function StationRepere({ s, n, b, onSelect }) {
  const [x, z] = bergeStation(INFO_STATION[s].km);
  const y = Math.max(0, pointKm(INFO_STATION[s].km).y);
  const choisi = b.station === s;
  return (
    <Interactif position={[x, y, z]} onSelect={onSelect} nom={INFO_STATION[s].nom} hauteurNom={1.05} halo={false} actif={choisi}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.9, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      <Epingle haut={0.62} couleur={choisi ? '#ffc527' : '#2f7fe0'} choisi={choisi} />
      {choisi && (
        <>
          <group position={[0, 0.03, 0]}>
            <Halo rayon={0.4} actif />
          </group>
          <Etiquette position={[0, 1.02, 0]} variante="cu-tag cu-tag--choisi">
            {n}. {INFO_STATION[s].nom} (km {INFO_STATION[s].km})
          </Etiquette>
        </>
      )}
    </Interactif>
  );
}

const cadrageDe = (vue, station) => (aspect) => {
  const a = Math.max(0.45, aspect);
  if (vue === 'berge') {
    const p = pointKm(Math.min(19, INFO_STATION[station].km));
    const y = p.y + NIVEAU;
    const k = a < 0.8 ? 1.35 : 1;
    // Depuis la rive de devant, le regard remonte le courant.
    return station === 'lagune' ? { position: [5.6, NIVEAU + 0.85 * k, 4.6], cible: [3.9, NIVEAU + 0.1, 1.6] } : { position: [p.x + 1.15 * k, y + 0.62 * k, p.z + 1.05 * k], cible: [p.x - 0.35, y + 0.08, p.z - 0.25] };
  }
  const d = Math.max(11.5, 17.6 / a);
  return { position: [d * 0.08, NIVEAU + d * 0.62, d * 0.79], cible: [0.35, NIVEAU - 0.1, 0.25] };
};

export default function Scene3D({ store, actions, api }) {
  const b = useStore(store, (s) => s.montage);
  const { vue, station, temps } = b;
  const cadrage = useMemo(() => (vue === 'analyses' ? cadrageAnalyses : cadrageDe(vue, station)), [vue, station]);
  if (vue === 'analyses')
    return (
      <SceneSVT key="table" api={api} cadrage={cadrage} label="Table d’analyse de l’eau en 3D" controles={{ min: 0.35, max: 4, polaire: 1.5 }} distanceVise={0.8}>
        <Analyses b={b} actions={actions} />
      </SceneSVT>
    );
  return (
    <SceneSVT key="bassin" api={api} cadrage={cadrage} label="Bassin versant en 3D : rivière, sources de pollution et stations" controles={{ min: 0.4, max: 32, polaire: 1.54 }} distanceVise={4.5} exposition={0.95}>
      <Exterieur key={temps} soleil={SOLEIL} etendueOmbres={8} intensite={temps === 'pluie' ? 1.9 : 3.5} brume={temps === 'pluie' ? [26, 90] : [45, 140]} />
      <group position={[0, NIVEAU, 0]}>
        <Maquette b={b} actions={actions} />
        {vue === 'bassin' &&
          SOURCES.map((s) => {
            const [x, z, h] = OU_SOURCE[s];
            return b.sources[s].active ? (
              <Etiquette key={s} position={[x, h, z]} variante={`cu-tag bv-tag--${b.sources[s].protegee ? 'protege' : 'source'}`}>
                {b.sources[s].protegee ? `${INFO_SOURCE[s].protection}` : INFO_SOURCE[s].nom}
              </Etiquette>
            ) : null;
          })}
        {STATIONS.map((s, i) => (vue === 'bassin' || s === station ? <StationRepere key={s} s={s} n={i + 1} b={b} onSelect={() => actions.station(s)} /> : null))}
      </group>
    </SceneSVT>
  );
}
