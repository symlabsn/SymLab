'use client';
// Chaîne de transmission de l'ascaridiase (SVT 6e, L10) : une cour, son coin sale ou ses latrines,
// un potager où joue un enfant, un repas, et une maquette transparente du corps. Les loupes
// montrent les œufs que l'œil ne voit pas ; chaque barrière agit à son endroit.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { Etiquette, Exterieur, Interactif, Particules, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Ascaris, CorpsTransparent, Grains, Laitue, OeufGeant, OeufsEntiers, PresentoirCorps, TRAJET } from '../svt3d/corps';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Bulle } from '../svt3d/loupe';
import { MurEnceinte, TasSable } from '../svt3d/objets';
import { repeter, sol } from '../svt3d/textures';
import { Latrine, LaveMains, LegumesLaves, Natte } from '../svt3d/village';
import { useAvance } from './commun3d';

const X = { coin: -3.7, potager: -1.15, repas: 1.35, corps: 3.75 };
export const cadrageAscaridiase = (aspect) => {
  const d = Math.max(6, 8.6 / Math.max(0.5, aspect));
  return { position: [0.1, 1 + d * 0.45, d * 0.92], cible: [0.1, 0.75, 0] };
};

/** Petits œufs et grains de terre vus à la loupe. */
const semis = (n, graine, r0, r1, z = 0) => {
  const r = alea(graine);
  return Array.from({ length: n }, () => {
    const a = r() * 6.28;
    const d = Math.sqrt(r()) * 0.88;
    return [Math.cos(a) * d, Math.sin(a) * d, z - r() * 0.12, r0 + r() * (r1 - r0)];
  });
};
const GRAINS = semis(150, 5, 0.06, 0.18, -0.1);
const OEUFS = semis(9, 8, 0.08, 0.11, 0.08);
const OEUFS_DOIGT = semis(7, 21, 0.09, 0.12, 0.1).map(([x, y, z, R]) => [x * 0.78, y * 0.75 - 0.22, z + 0.06, R * 0.85]);
const TERRE_DOIGT = semis(26, 22, 0.03, 0.08, 0.06).map(([x, y, z, R]) => [x * 0.85, y * 0.75 - 0.25, z + 0.03, R]);

/** Doigt dont le bas s'arrête au bord rond de la loupe. */
const DOIGTS = new Map();
function doigt(dx, dy) {
  const cle = `${dx}|${dy}`;
  if (DOIGTS.has(cle)) return DOIGTS.get(cle);
  const g = new THREE.CapsuleGeometry(0.235, 0.9, 12, 30, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + dx;
    const y = p.getY(i) + dy;
    const k = Math.min(1, 1 / Math.hypot(x, y));
    p.setXY(i, x * k - dx, y * k - dy);
  }
  g.computeVertexNormals();
  DOIGTS.set(cle, g);
  return g;
}
/** Bout de doigt géant dans la loupe : sale, avec de la terre et des œufs, ou propre. */
function Doigts({ sales }) {
  const peau = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8714c', roughness: 0.5, clearcoat: 0.15 }), []);
  const ongle = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e6bda2', roughness: 0.3, clearcoat: 0.6 }), []);
  return (
    <group>
      {[-0.5, 0.02, 0.52].map((x, i) => (
        <group key={i} position={[x, -0.6 + (i === 1 ? 0.12 : 0), -0.14]}>
          <mesh material={peau} geometry={doigt(x, -0.6 + (i === 1 ? 0.12 : 0))} />
          <mesh material={ongle} position={[0, 0.51, 0.15]} rotation={[-0.42, 0, 0]} scale={[0.15, 0.2, 0.08]}>
            <sphereGeometry args={[1, 24, 16]} />
          </mesh>
        </group>
      ))}
      {sales && <Grains places={TERRE_DOIGT} />}
      {sales && <OeufsEntiers places={OEUFS_DOIGT} />}
    </group>
  );
}

const TACHE = (() => {
  const f = new THREE.Shape();
  for (let i = 0; i <= 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const r = 0.42 + 0.06 * Math.sin(a * 3 + 1) + 0.04 * Math.sin(a * 7) + 0.02 * Math.sin(a * 13 + 2);
    f[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  return f;
})();
const ZONE_HERBES = (r) => [(r() - 0.5) * 1.8, -0.95 + r() * 0.55];
/** Coin de terre où l'on a fait ses besoins : sol souillé, herbes. Représentation sobre. */
function CoinSale() {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1), color: '#6f5434', transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0.4]} position={[0, 0.004, 0]} material={mat} receiveShadow scale={[1.25, 0.8, 1]}>
        <shapeGeometry args={[TACHE]} />
      </mesh>
      <Herbes zone={ZONE_HERBES} nombre={620} teintes="verte" hauteur={[0.2, 0.85]} largeur={0.028} graine={6} />
    </>
  );
}

function Potager({ sale }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 2, 1.4), color: '#7d5c3c' }), []);
  return (
    <>
      <mesh position={[0, 0.03, 0]} material={mat} receiveShadow castShadow>
        <boxGeometry args={[1.5, 0.07, 1.0]} />
      </mesh>
      {[-0.5, 0, 0.5].flatMap((x) => [-0.28, 0.16].map((z) => <Laitue key={`${x}${z}`} position={[x, 0.065, z]} rotation={[0, x * 9 + z * 5, 0]} scale={1.15} />))}
      {sale && <TasSable rayon={0.2} hauteur={0.1} position={[0.72, 0, 0.72]} />}
    </>
  );
}

/** Eau et savon qui coulent sur les mains. */
const Eau = ({ y }) => (
  <Particules
    nombre={26}
    taille={0.035}
    couleur="#bfe4ff"
    opacite={0.85}
    init={(i, p, r) => {
      p.vie = 0.7;
      p.age = r() * 0.7;
      p.a = (r() - 0.5) * 0.05;
    }}
    maj={(p, dt) => {
      p.age += dt;
      const k = p.age / p.vie;
      p.x = p.a;
      p.y = y - k * k * 0.5;
      p.z = 0.24 + p.a;
      return p.age < p.vie;
    }}
  />
);

export default function ChaineAscaridiase({ store, actions, api }) {
  const c = useStore(store, (s) => s.montage.chaine);
  const arret = useStore(store, (s) => s.extra?.arret ?? null);
  const vue = useStore(store, (s) => s.extra?.vueChaine ?? 0);
  const { qualite } = useAmbiance();
  const e = c.etape;
  const a = (id) => c.barrieres.includes(id);
  const avance = useAvance(`${e}|${arret ?? ''}`, e === 4 ? 16 : e === 2 ? 11 : 7, 48);
  const detail = qualite === 'haute' ? 'proche' : 'loin';
  const latrines = a('latrines');
  const propre = arret === 'mains' || arret === 'legumes' ? arret : a('mains') ? 'mains' : a('legumes') ? 'legumes' : null;
  // Étape où l'on se trouve dans le trajet de la larve.
  const lieu = TRAJET[Math.min(TRAJET.length - 1, Math.round(avance * (TRAJET.length - 1)))].nom;
  const second = avance > 0.74;
  const phase = avance < 0.3 ? 'l’œuf avalé s’ouvre dans l’intestin' : { intestin: 'elle passe dans le sang', foie: 'dans le sang : foie, puis cœur', poumons: 'elle grandit dans les poumons', gorge: 'elle remonte dans la gorge', estomac: 'elle est avalée de nouveau' }[lieu] ?? '';
  const adulte = e === 4 ? avance > 0.97 : e === 0 && !a('deparasitage');
  useEffect(() => {
    if (!api?.current) return;
    const etroit = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;
    const v = (p, d, dep) => api.current.viser(p, etroit ? d * 1.35 : d, dep);
    if (arret === 'latrines') v([X.coin + 0.5, 1.0, 0.1], 5.2, [0.15, 0.34, 1]);
    else if (arret === 'mains' || arret === 'legumes') v([X.repas + 0.42, 0.72, 0.2], 3.9, [0.05, 0.38, 1]);
    else if (e === 0 || arret === 'deparasitage') v([X.corps + 0.12, 0.95, 0], 3.2, [0.12, 0.16, 1]);
    else if (e === 1) v([X.coin + 0.62, 0.72, 0.1], 4.4, [0.15, 0.42, 1]);
    else if (e === 2) v([X.potager + 0.2, 0.72, 0.1], 4.3, [0, 0.42, 1]);
    else if (e === 3) v([X.repas + 0.42, 0.72, 0.2], 3.9, [0.05, 0.38, 1]);
    else v([X.corps + 0.08, 1.05, 0], 2.7, [0.1, 0.12, 1]);
  }, [e, arret, vue, api]);
  return (
    <>
      <Exterieur soleil={[-0.45, 0.75, 0.55]} etendueOmbres={6} sol="sable" intensite={3.6} />
      <MurEnceinte position={[0, 0, -3.6]} longueur={16} hauteur={1.8} />
      <Neem position={[-6.4, 0, -4.6]} graine={12} scale={0.8} />
      {/* Coin sale, ou latrines. */}
      <Interactif position={[X.coin, 0, 0]} onSelect={() => actions.basculerBarriere('latrines')} nom={latrines ? 'Latrines' : 'Sol souillé : pas de latrines'} rayon={0.95} hauteurNom={latrines ? 2.6 : 0.75}>
        {latrines ? (
          <>
            <Latrine position={[-0.35, 0, -0.35]} />
            {a('mains') && <LaveMains position={[0.62, 0, 0.1]} />}
          </>
        ) : (
          <CoinSale />
        )}
      </Interactif>
      <Bulle position={[X.coin + 0.98, 1.3, 0.05]} rayon={0.5} rotation={[-0.14, 0.1, 0]} fond="#8a6a44">
        <Grains places={GRAINS} mouille />
        {!latrines && e >= 1 && <OeufsEntiers places={OEUFS} />}
      </Bulle>
      <Etiquette position={[X.coin + 0.98, 0.64, 0.05]} variante="cu-tag">
        {latrines ? 'terre propre : aucun œuf' : e >= 1 ? 'dans la terre : des œufs d’ascaris' : 'la terre, vue de près'}
      </Etiquette>
      {/* Potager : les œufs mûrissent. */}
      <Interactif position={[X.potager, 0, 0]} onSelect={() => actions.allerEtape(2)} nom="Potager et sol de la cour" rayon={1} hauteurNom={0.5} halo={false}>
        <Potager sale />
        <Habitant qui="enfant" allure={3} teint={1} pose="accroupi" detail={detail} position={[1.0, 0, 0.35]} rotation={[0, -2.3, 0]} phase={2} />
      </Interactif>
      <Bulle position={[X.potager - 0.02, 1.3, -0.1]} rayon={0.56} rotation={[-0.14, 0, 0]} fond="#6d4c2c">
        <Grains places={GRAINS} mouille />
        {(e >= 2 || (e === 1 && avance > 0.8)) && <OeufGeant maturation={e === 2 ? avance : e > 2 ? 1 : 0} scale={0.5} position={[0, 0, 0.05]} />}
      </Bulle>
      <Etiquette position={[X.potager - 0.02, 0.6, 0.1]} variante="cu-tag">
        {e === 2 ? `jour ${Math.round(avance * 21)} : ${avance < 0.25 ? 'une cellule' : avance < 0.7 ? 'l’œuf se divise' : avance < 1 ? 'une larve se forme' : 'œuf mûr, prêt à infester'}` : e > 2 ? 'œuf mûr, avec sa larve' : 'dans la terre du potager'}
      </Etiquette>
      {/* Repas : mains et légumes. */}
      <Interactif position={[X.repas, 0, 0]} onSelect={() => actions.allerEtape(3)} nom="Le repas" rayon={0.9} hauteurNom={1.45} halo={false}>
        <Natte position={[0, 0, 0.35]} l={1.6} p={1.5} />
        {propre === 'mains' && (
          <group position={[-0.5, 0, 0.25]}>
            <LaveMains />
            <Eau y={0.83} />
          </group>
        )}
        {propre === 'legumes' ? (
          <LegumesLaves position={[-0.1, 0.01, 0.62]} />
        ) : (
          <group position={[0.22, 0.02, 0.52]}>
            <mesh castShadow receiveShadow position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.2, 0.15, 0.04, 36]} />
              <meshPhysicalMaterial color="#e9edf0" roughness={0.35} clearcoat={0.5} />
            </mesh>
            <Laitue position={[0, 0.03, 0]} scale={0.9} />
          </group>
        )}
        <Habitant qui="enfant" allure={1} teint={0} pose={propre === 'mains' ? 'laver' : 'manger'} detail={detail} position={[propre === 'mains' ? 0.06 : 0.12, 0, propre === 'mains' ? 0.42 : -0.02]} rotation={[0, propre === 'mains' ? Math.PI - 0.25 : -1.25, 0]} phase={4} />
      </Interactif>
      <Bulle position={[X.repas + 0.88, 1.12, 0]} rayon={0.5} rotation={[-0.14, -0.1, 0]} fond={propre ? '#5f9fc0' : '#4a5a6a'}>
        {propre === 'legumes' ? <Laitue scale={6.2} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.2]} /> : <Doigts sales={!propre && e >= 3} />}
      </Bulle>
      <Etiquette position={[X.repas + 0.88, 0.46, 0.1]} variante="cu-tag">
        {propre === 'mains' ? 'mains lavées au savon : plus d’œufs' : propre === 'legumes' ? 'légumes lavés : les œufs partent avec l’eau' : e >= 3 ? 'sur les doigts : terre et œufs mûrs' : 'les doigts, vus de près'}
      </Etiquette>
      {/* Corps transparent. */}
      <Interactif position={[X.corps, 0, 0]} onSelect={() => actions.allerEtape(e === 4 ? 0 : 4)} nom="Maquette transparente du corps" rayon={0.7} hauteurNom={1.75} halo={false}>
        <PresentoirCorps l={1.15} h={1.68} />
        <CorpsTransparent position={[0, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} scale={1.22} trajet={e === 4 ? avance : null} vers={adulte ? 5 : 0} detail={detail} />
      </Interactif>
      {(e === 0 || arret === 'deparasitage') && (
        <Bulle position={[X.corps + 0.58, 1.12, 0.32]} rayon={0.27} rotation={[-0.05, -0.08, 0]} fond="#a5503f">
          {!a('deparasitage') && (
            <>
              <Ascaris vivant gros={2.2} longueur={1.7} graine={2} rotation={[Math.PI / 2, 0.25, 0]} position={[0, 0.2, 0]} />
              <Ascaris vivant gros={2.2} sexe="male" longueur={1.2} graine={4} rotation={[Math.PI / 2, -0.2, 0]} position={[0, -0.2, 0.03]} />
              <OeufsEntiers places={OEUFS.map(([x, y, z, R]) => [x * 0.95, y * 0.95, z, R * 0.45])} />
            </>
          )}
        </Bulle>
      )}
      <Etiquette position={[X.corps - 0.05, e === 4 ? 0.78 : 0.7, 0.42]} variante="cu-tag cu-tag--choisi">
        {e === 4 ? (adulte ? 'deux à trois mois plus tard : ver adulte' : second ? 'elle redescend vers l’intestin' : phase) : e === 0 || arret === 'deparasitage' ? (a('deparasitage') ? 'après le médicament : plus de vers' : 'dans l’intestin : vers adultes et œufs') : 'le corps, vu par transparence'}
      </Etiquette>
    </>
  );
}
