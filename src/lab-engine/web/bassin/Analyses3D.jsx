'use client';
// Table d'analyse de l'eau : un échantillon, cinq analyses à faire. Bandelette à nitrates et son
// nuancier, sonde à dioxygène et sa console, boîte de Petri après une nuit d'étuve, réactif du
// plomb, tamis à plastiques. Les teintes et les colonies suivent les valeurs du modèle.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { INFO_ANALYSE, INFO_STATION, depasse } from '@/lab-engine/models/bassin/modele';
import { Etiquette, Interactif, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Becher, BoitePetri, Cable, ConsoleAcquisition, FlaconCompteGouttes, TubeEssai, useEcran } from '../svt3d/verrerie';
import { Bouteille, Sachet } from '../svt3d/objets';
import { couleurEchantillon, teinteBandelette, teintePlomb, texteValeur } from './affichage';

export const cadrageAnalyses = (aspect) => {
  const d = Math.max(1.24, 1.12 / Math.max(0.42, aspect));
  return { position: [0.02, d * 0.42, 0.12 + d * 0.86], cible: aspect < 1 ? [0.02, -0.12, 0.2] : [0.02, -0.02, 0.13] };
};
const PLACE = { nitrates: [-0.27, 0.1], microbes: [-0.1, 0.19], dioxygene: [0.19, -0.07], plomb: [0.27, 0.15], plastiques: [0.09, 0.22] };
const NOM = { nitrates: 'Bandelette à nitrates', microbes: 'Boîte de Petri', dioxygene: 'Sonde à dioxygène', plomb: 'Réactif du plomb', plastiques: 'Tamis à plastiques' };

function Resultat({ a, b, y = 0.2 }) {
  if (!b.faites.includes(a)) return null;
  const v = b.echantillon.valeurs[a];
  const juge = a in b.avis;
  return (
    <Etiquette position={[0, y, 0]} variante={`cu-tag${juge ? (depasse(a, v) ? ' bv-tag--source' : ' bv-tag--protege') : ''}`}>
      {texteValeur(a, v)}
    </Etiquette>
  );
}
/** Bandelette posée devant son nuancier de cinq roses. */
const NUANCES = [0, 10, 25, 50, 100];
function Bandelette({ fait, v }) {
  const carte = useEcran(
    (g, l, h) => {
      g.fillStyle = '#fbfaf5';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#10233f';
      g.font = 'bold 34px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText('NITRATES (mg/L)', l / 2, 44);
      NUANCES.forEach((n, i) => {
        g.fillStyle = teinteBandelette(n);
        g.strokeStyle = '#9aa7b8';
        g.fillRect(18 + i * 98, 66, 84, 110);
        g.strokeRect(18 + i * 98, 66, 84, 110);
        g.fillStyle = '#10233f';
        g.fillText(String(n), 60 + i * 98, 222);
      });
    },
    'carte',
    { largeur: 512, hauteur: 240 },
  );
  return (
    <group>
      <mesh position={[0, 0.0025, -0.055]} castShadow receiveShadow>
        <boxGeometry args={[0.17, 0.004, 0.082]} />
        <meshStandardMaterial color="#f4f1e8" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.0052, -0.055]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.166, 0.078]} />
        <meshStandardMaterial map={carte} roughness={0.7} />
      </mesh>
      <group position={[0, 0.003, 0.02]} rotation={[0, 0.08, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.11, 0.002, 0.013]} />
          <meshStandardMaterial color="#f8f8f4" roughness={0.6} />
        </mesh>
        <mesh position={[0.042, 0.0016, 0]}>
          <boxGeometry args={[0.016, 0.002, 0.013]} />
          <meshStandardMaterial color={fait ? teinteBandelette(v) : '#fbf3ea'} roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}
function Colonies({ v }) {
  // Une boîte se lit à l'œil : le nombre de colonies grandit avec le nombre de microbes, sans dépasser 160.
  const n = Math.min(160, Math.round(Math.max(0, Math.log10(Math.max(1, v)) - 1) ** 2 * 14));
  const ref = useRef();
  const l = useMemo(() => {
    const r = alea(6);
    return Array.from({ length: 160 }, () => {
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * 0.054;
      return [Math.cos(a) * d, Math.sin(a) * d, 0.0011 + r() * 0.0016];
    });
  }, []);
  const M = useMemo(() => new THREE.Matrix4(), []);
  useFrame(() => {
    if (!ref.current || ref.current.userData.n === n) return;
    ref.current.userData.n = n;
    l.forEach(([x, z, e], i) => ref.current.setMatrixAt(i, M.makeScale(e, e * 0.55, e).setPosition(x, i < n ? 0.0082 : -1, z)));
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 160]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 8]} />
      <meshStandardMaterial color="#7a2a6d" roughness={0.35} />
    </instancedMesh>
  );
}
function Sonde({ fait, v }) {
  const ecran = useEcran(
    (g, l, h) => {
      g.fillStyle = '#0c1e33';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#9fc6ff';
      g.font = 'bold 34px system-ui, sans-serif';
      g.fillText('Dioxygène dissous', 26, 54);
      g.fillStyle = fait ? (v < 5 ? '#ff8b7a' : '#7df0a4') : '#51657e';
      g.font = 'bold 116px system-ui, sans-serif';
      g.fillText(fait ? String(v.toFixed(1)).replace('.', ',') : '--,-', 26, 190);
      g.font = 'bold 44px system-ui, sans-serif';
      g.fillText('mg/L', 300, 190);
      g.fillStyle = '#9fc6ff';
      g.font = '28px system-ui, sans-serif';
      g.fillText('Limite pour les poissons : 5', 26, 262);
    },
    `${fait}-${v}`,
  );
  return <ConsoleAcquisition ecran={ecran} scale={0.72} />;
}
function Tamis({ fait, v }) {
  const n = fait ? Math.min(9, Math.ceil(v / 4)) : 0;
  return (
    <group>
      <mesh position={[0, 0.009, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.012, 0.1]} />
        <meshStandardMaterial color="#e9edf0" roughness={0.5} />
      </mesh>
      {[[0, 0.05, 0.16, 0.006], [0, -0.05, 0.16, 0.006], [0.08, 0, 0.006, 0.106], [-0.08, 0, 0.006, 0.106]].map(([x, z, l, p]) => (
        <mesh key={`${x}${z}`} position={[x, 0.018, z]} castShadow>
          <boxGeometry args={[l, 0.02, p]} />
          <meshStandardMaterial color="#cfd6db" roughness={0.5} />
        </mesh>
      ))}
      {Array.from({ length: n }, (_, i) => {
        const p = [-0.056 + (i % 4) * 0.038, 0.022, -0.026 + Math.floor(i / 4) * 0.028];
        return i % 3 === 2 ? <Bouteille key={i} position={p} scale={0.16} rotation={[0, i, 0]} /> : <Sachet key={i} position={p} scale={0.075} couleur={['#f3f3ef', '#3a6fb0', '#22252b'][(i >> 1) % 3]} rotation={[0, i * 1.3, 0]} />;
      })}
    </group>
  );
}

export default function Analyses({ b, actions }) {
  const e = b.echantillon;
  const { qualite } = useAmbiance();
  const fait = (a) => b.faites.includes(a);
  const v = (a) => e?.valeurs[a] ?? 0;
  const eau = e ? couleurEchantillon(e) : '#cfe8f5';
  const poste = (a, enfant, { rayon = 0.09, nomY = 0.12, resY = 0.13 } = {}) => (
    <Interactif key={a} position={[PLACE[a][0], 0, PLACE[a][1]]} onSelect={() => actions.analyser(a)} nom={`${NOM[a]} : ${INFO_ANALYSE[a].nom.toLowerCase()}`} rayon={rayon} hauteurNom={nomY} surligne={e && !fait(a) ? '#ffcf3a' : null}>
      {enfant}
      <Resultat a={a} b={b} y={resY} />
    </Interactif>
  );
  return (
    <>
      <Laboratoire table={[1.5, 0.95]} etendueOmbres={1.1} />
      <group position={[0, 0, -0.06]}>
        <Becher rayon={0.062} hauteur={0.15} remplissage={e ? 0.72 : 0} couleur={eau} opaciteLiquide={e ? 0.62 : 0} volume={500} />
        <Etiquette position={[-0.03, 0.195, 0]} variante="cu-tag cu-tag--choisi">
          {e ? `${INFO_STATION[e.station].nom}, heure ${e.heure}` : 'Aucun échantillon : va prélever'}
        </Etiquette>
      </group>
      {poste('nitrates', <Bandelette fait={fait('nitrates')} v={v('nitrates')} />, { rayon: 0.115, resY: 0.075 })}
      {poste(
        'microbes',
        <BoitePetri rayon={0.062} liquide="#f0dfae">
          {fait('microbes') && <Colonies v={v('microbes')} />}
        </BoitePetri>,
        { rayon: 0.085, resY: 0.075 },
      )}
      {poste('dioxygene', <Sonde fait={fait('dioxygene')} v={v('dioxygene')} />, { rayon: 0.13, nomY: 0.2, resY: 0.21 })}
      <Cable de={[0.115, 0.03, -0.13]} vers={[0.022, 0.172, -0.06]} mou={0.01} />
      <mesh position={[0.02, 0.1, -0.06]} rotation={[0, 0, 0.06]} castShadow>
        <cylinderGeometry args={[0.007, 0.006, 0.15, 14]} />
        <meshStandardMaterial color="#1f2a38" roughness={0.4} />
      </mesh>
      {poste(
        'plomb',
        <group>
          <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.1, 0.04, 0.05]} />
            <meshStandardMaterial color="#b58a56" roughness={0.75} />
          </mesh>
          <TubeEssai position={[-0.026, 0.012, 0]} rayon={0.0125} hauteur={0.12} remplissage={0.55} couleur={eau} opaciteLiquide={0.6} />
          <TubeEssai position={[0.026, 0.012, 0]} rayon={0.0125} hauteur={0.12} remplissage={0.55} couleur={fait('plomb') ? teintePlomb(v('plomb')) : '#f3efe2'} opaciteLiquide={0.82} />
          <FlaconCompteGouttes position={[0.05, 0, -0.06]} etiquette="Réactif plomb" teinte="#3b4a5e" />
        </group>,
        { rayon: 0.1, nomY: 0.18, resY: 0.18 },
      )}
      {poste('plastiques', <Tamis fait={fait('plastiques')} v={v('plastiques')} />, { rayon: 0.11, resY: 0.075 })}
      {qualite === 'haute' && <pointLight position={[0.1, 0.7, 0.4]} intensity={0.35} color="#fff4e0" />}
    </>
  );
}
