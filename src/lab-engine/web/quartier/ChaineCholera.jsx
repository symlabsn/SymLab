'use client';
// Chaîne de transmission du choléra (SVT 6e, L11) : un malade alité, un coin souillé près du puits,
// la pluie qui entraîne la saleté, le verre d'eau, puis le trajet de l'eau dans le corps. Les
// loupes montrent les vibrions ; chaque barrière agit à son endroit. Représentation sobre.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { Etiquette, Exterieur, Interactif, Particules, useAmbiance } from '../svt3d/Ambiance';
import { CorpsTransparent, PresentoirCorps } from '../svt3d/corps';
import { Vibrions } from '../svt3d/eau';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { MurEnceinte } from '../svt3d/objets';
import { repeter, sol } from '../svt3d/textures';
import { EauTraitee, Latrine, LaveMains, Natte, Puits } from '../svt3d/village';
import { CoinSale, Doigts, EauQuiCoule, useAvance } from './commun3d';

const X = { malade: -4.9, coin: -2.35, puits: 0.1, repas: 2.75, corps: 5.2 };
const LIEUX = ['malade', 'coin', 'puits', 'repas', 'corps'];
/** Part du trajet complet (bouche, estomac, intestin) que suit l'eau avalée. */
const FIN_TRAJET = 0.27;
export const cadrageCholera = (aspect) => {
  const d = Math.max(7, 10.4 / Math.max(0.5, aspect));
  return { position: [0.1, 1 + d * 0.45, d * 0.92], cible: [0.1, 0.75, 0] };
};

/** Rigole : l'eau de pluie coule du coin souillé vers le puits. */
function Rigole({ active }) {
  const { geo, mat } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([[0.35, 0, 0.18], [0.75, 0, 0.42], [1.1, 0, 0.3], [1.55, 0, 0.36], [1.75, 0, 0.2]].map((p) => new THREE.Vector3(...p)));
    const g = new THREE.TubeGeometry(c, 50, 0.09, 10, false);
    g.scale(1, 0.09, 1);
    return { geo: g, mat: new THREE.MeshPhysicalMaterial({ ...repeter(sol('sable'), 6, 1), color: '#6f5a34', roughness: 0.15, clearcoat: 1 }) };
  }, []);
  if (!active) return null;
  return (
    <>
      <mesh geometry={geo} material={mat} position={[0, 0.008, 0]} receiveShadow />
      <Particules
        nombre={140}
        taille={0.03}
        couleur="#cfe3f2"
        opacite={0.75}
        init={(i, p, r) => {
          p.x = -0.6 + r() * 3.4;
          p.z = -0.9 + r() * 2;
          p.y = r() * 2.8;
        }}
        maj={(p, dt) => {
          p.y -= dt * 5;
          p.x += dt * 0.35;
          return p.y > 0;
        }}
      />
    </>
  );
}

function VerreEau({ ...props }) {
  return (
    <group {...props}>
      <mesh castShadow>
        <cylinderGeometry args={[0.04, 0.03, 0.1, 24, 1, true]} />
        <meshPhysicalMaterial color="#eaf6ff" transparent opacity={0.45} roughness={0.05} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.008, 0]}>
        <cylinderGeometry args={[0.036, 0.03, 0.078, 24]} />
        <meshPhysicalMaterial color="#a9d8ee" transparent opacity={0.75} roughness={0.05} />
      </mesh>
    </group>
  );
}

export default function ChaineCholera({ store, actions, api }) {
  const c = useStore(store, (s) => s.montage.chaine);
  const arret = useStore(store, (s) => s.extra?.arret ?? null);
  const vue = useStore(store, (s) => s.extra?.vueChaine ?? 0);
  const { qualite } = useAmbiance();
  const e = c.etape;
  const a = (id) => c.barrieres.includes(id);
  const avance = useAvance(`${e}|${arret ?? ''}`, e === 4 ? 12 : 7, 48);
  const detail = qualite === 'haute' ? 'proche' : 'loin';
  const latrines = a('latrines');
  // Une seule loupe à la fois, celle du lieu regardé : les voisines passeraient derrière les boutons.
  const lieu = arret === 'latrines' ? 'coin' : arret === 'puits' ? 'puits' : arret ? 'repas' : LIEUX[e];
  const propre = arret === 'mains' || arret === 'traitee' ? arret : a('traitee') ? 'traitee' : a('mains') ? 'mains' : null;
  const souille = !a('puits') && !latrines && (e >= 3 ? 1 : e === 2 ? avance : 0);
  const avale = Math.min(1, avance / 0.45);
  const multiplie = Math.max(0, (avance - 0.45) / 0.55);
  useEffect(() => {
    if (!api?.current) return;
    const etroit = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;
    // Téléphone : on recule et on décale, pour que la loupe reste à gauche des boutons.
    const v = (p, d, dep) => api.current.viser(etroit ? [p[0] + 0.32, p[1] + 0.12, p[2]] : p, etroit ? d * 1.35 : d, dep);
    if (arret === 'latrines') v([X.coin + 0.5, 1.0, 0.1], 5.2, [0.05, 0.34, 1]);
    else if (arret === 'puits') v([X.puits + 0.45, 0.9, 0.1], 5.6, [0.02, 0.38, 1]);
    else if (arret) v([X.repas + 0.42, 0.85, 0.2], 4.4, [0.03, 0.34, 1]);
    else if (e === 0) v([X.malade + 0.5, 0.7, 0.1], 4.2, [0.05, 0.5, 1]);
    else if (e === 1) v([X.coin + 0.55, 0.72, 0.1], 4.4, [0.05, 0.42, 1]);
    else if (e === 2) v([X.puits + 0.42, 0.85, 0.1], 5.9, [-0.04, 0.42, 1]);
    else if (e === 3) v([X.repas + 0.42, 0.85, 0.2], 4.4, [0.03, 0.34, 1]);
    else v([X.corps + 0.16, 0.95, 0], 3.2, [0.05, 0.14, 1]);
  }, [e, arret, vue, api]);
  return (
    <>
      <Exterieur soleil={[-0.45, 0.75, 0.55]} etendueOmbres={7} sol="sable" intensite={3.6} />
      <MurEnceinte position={[0, 0, -3.6]} longueur={18} hauteur={1.8} />
      <Neem position={[-7.4, 0, -4.8]} graine={12} scale={0.8} />
      {/* Malade, soigné tout de suite. */}
      <Interactif position={[X.malade, 0, 0]} onSelect={() => actions.allerEtape(0)} nom="Personne malade" rayon={0.95} hauteurNom={0.9} halo={false}>
        <Natte position={[0, 0, 0.25]} l={2.1} p={1.3} />
        <Habitant qui="homme" allure={2} teint={2} pose="couche" detail={detail} position={[0.72, 0.04, 0.3]} rotation={[0, Math.PI, 0]} phase={1} />
        <Habitant qui="femme" allure={3} teint={1} pose="accroupi" detail={detail} position={[0.05, 0, -0.6]} rotation={[0, -Math.PI / 2 + 0.5, 0]} phase={2} />
        <VerreEau position={[0.55, 0.06, -0.3]} />
      </Interactif>
      <Bulle position={[X.malade + 1.15, 1.22, -0.3]} rayon={lieu === 'malade' ? 0.5 : 0.0001} rotation={[-0.14, 0, 0]} fond="#a5503f">
        <Vibrions vivants={26} graine={2} />
      </Bulle>
      {lieu === 'malade' && (
        <Etiquette position={[X.malade + 1.15, 0.58, -0.2]} variante="cu-tag">
          dans son intestin : des vibrions
        </Etiquette>
      )}
      {/* Coin souillé, ou latrines. */}
      <Interactif position={[X.coin, 0, 0]} onSelect={() => actions.basculerBarriere('latrines')} nom={latrines ? 'Latrines, loin du puits' : 'Sol souillé : pas de latrines'} rayon={0.95} hauteurNom={latrines ? 2.6 : 0.75}>
        {latrines ? <Latrine position={[-0.35, 0, -0.35]} /> : <CoinSale />}
        <Rigole active={!latrines && !arret && e === 2} />
      </Interactif>
      <Bulle position={[X.coin + 0.98, 1.3, -0.15]} rayon={lieu === 'coin' ? 0.42 : 0.0001} rotation={[-0.14, 0, 0]} fond="#7d6138">
        {!latrines && e >= 1 && <Vibrions vivants={20} graine={5} />}
      </Bulle>
      {lieu === 'coin' && (
        <Etiquette position={[X.coin + 0.98, 0.74, -0.1]} variante="cu-tag">
          {latrines ? 'sol propre : aucun vibrion' : e >= 1 ? 'sur le sol : des vibrions' : 'le sol, vu de près'}
        </Etiquette>
      )}
      {/* Puits. */}
      <Interactif position={[X.puits, 0, -0.1]} onSelect={() => actions.basculerBarriere('puits')} nom={a('puits') ? 'Puits protégé et couvert' : 'Puits ouvert'} rayon={1.1} hauteurNom={2.35}>
        {/* L'eau du puits reste claire : on ne voit pas les microbes. */}
        <Puits souille={0.12 * (souille || 0)} couvert={a('puits')} />
      </Interactif>
      <Bulle position={[X.puits + 1.38, 1.4, 0.1]} rayon={lieu === 'puits' ? 0.46 : 0.0001} rotation={[-0.14, 0, 0]} fond="#4f9cc4">
        <Vibrions vivants={souille ? Math.round(16 * souille) : 0} graine={9} />
      </Bulle>
      {lieu === 'puits' && (
        <Etiquette position={[X.puits + 1.38, 0.8, 0.15]} variante="cu-tag">
          {a('puits') ? 'puits protégé : aucun vibrion' : souille ? 'eau claire, mais avec des vibrions' : 'l’eau du puits, vue de près'}
        </Etiquette>
      )}
      {/* Boire et manger. */}
      <Interactif position={[X.repas, 0, 0]} onSelect={() => actions.allerEtape(3)} nom="Boire et manger" rayon={0.9} hauteurNom={1.5} halo={false}>
        <Natte position={[0, 0, 0.3]} l={1.6} p={1.5} />
        {propre === 'mains' && (
          <group position={[-0.5, 0, 0.25]}>
            <LaveMains />
            <EauQuiCoule y={0.83} />
          </group>
        )}
        {propre === 'traitee' && <EauTraitee position={[-0.5, 0, 0.35]} rotation={[0, 0.25, 0]} />}
        <Habitant qui="enfant" allure={1} teint={0} pose={propre === 'mains' ? 'laver' : 'boire'} detail={detail} position={[propre === 'mains' ? 0.06 : 0.14, 0, propre === 'mains' ? 0.42 : 0.1]} rotation={[0, propre === 'mains' ? Math.PI - 0.25 : -1.25, 0]} phase={4}>
          {propre !== 'mains' && <VerreEau position={[0.135, 1.075, -0.03]} rotation={[0, 0, 0.5]} />}
        </Habitant>
      </Interactif>
      <Bulle position={[X.repas + 0.95, 1.25, 0]} rayon={lieu === 'repas' ? 0.5 : 0.0001} rotation={[-0.14, -0.05, 0]} fond={propre === 'mains' ? '#5f9fc0' : '#4f9cc4'}>
        {propre === 'mains' ? <Doigts /> : <Vibrions vivants={propre === 'traitee' || e < 3 ? 0 : 18} morts={propre === 'traitee' ? 12 : 0} graine={12} />}
      </Bulle>
      {lieu === 'repas' && (
        <Etiquette position={[X.repas + 0.95, 0.59, 0.1]} variante="cu-tag">
          {propre === 'mains' ? 'mains lavées au savon : plus de vibrions' : propre === 'traitee' ? 'eau traitée : les vibrions sont morts' : e >= 3 ? 'dans le verre : des vibrions invisibles à l’œil nu' : 'l’eau du verre, vue de près'}
        </Etiquette>
      )}
      {/* Corps transparent : de la bouche à l'intestin. */}
      <Interactif position={[X.corps, 0, 0]} onSelect={() => actions.allerEtape(4)} nom="Maquette transparente du corps" rayon={0.7} hauteurNom={1.75} halo={false}>
        <PresentoirCorps l={1.15} h={1.68} />
        <CorpsTransparent position={[0, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} scale={1.22} trajet={e === 4 ? FIN_TRAJET * avale : null} choisi={e === 4 && multiplie > 0 ? 'intestin' : null} detail={detail} />
      </Interactif>
      {e === 4 && (
        <Bulle position={[X.corps + 0.62, 1.12, 0.32]} rayon={0.29} rotation={[-0.05, -0.08, 0]} fond="#a5503f">
          <Vibrions vivants={avale < 1 ? 0 : Math.round(3 + multiplie * 55)} graine={14} taille={0.19} />
        </Bulle>
      )}
      <Etiquette position={[X.corps - 0.05, 0.72, 0.42]} variante="cu-tag cu-tag--choisi">
        {e !== 4 ? 'le corps, vu par transparence' : avale < 1 ? 'l’eau avalée descend vers l’intestin' : multiplie < 0.9 ? 'les vibrions se multiplient' : 'malade : SRO et centre de santé tout de suite'}
      </Etiquette>
    </>
  );
}
