'use client';
// Étal de marché : deux commandes de bouteilles et de mangues, ardoises, pièces, tableau des droites.
import { useRef } from 'react';
import { useStore } from 'zustand';
import { ecrireLigne, direLigne, prix } from '@/lab-engine/models/systeme/moteur';
import { MAX_OBJETS, unitaire } from '@/lab-engine/models/systeme/modele';
import { Apparait } from '../cadre/pieces';
import { TableauGraphique } from '../commun/TableauGraphique';
import { Ardoise, Bissap, Etal, Mangue, Pieces, Plateau } from '../commun/marche';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Maison } from '../svt3d/village';
import { AXE, COULEURS, droitesDe } from './figure';

const H = 0.82;
/** Place du i-ème objet : bouteilles au fond, mangues devant, par rangées de six. */
const place = (sorte, i) => [((i % 6) - 2.5) * 0.265, 0.02, (sorte === 'x' ? -0.33 : 0.1) + Math.floor(i / 6) * 0.2];
function Objets({ n, sorte }) {
  const max = useRef(n);
  max.current = Math.min(MAX_OBJETS, Math.max(max.current, n));
  const Objet = sorte === 'x' ? Bissap : Mangue;
  return Array.from({ length: max.current }, (_, i) => (
    <Apparait key={i} on={i < n} position={place(sorte, i)} rotation={[0, sorte === 'x' ? i * 0.7 : 0.5 + Math.sin(i * 5) * 0.5, 0]}>
      <Objet scale={sorte === 'x' ? 1.05 : 1.05} />
    </Apparait>
  ));
}
function Commande({ i, l, active, actions, sel }) {
  const u = unitaire(l);
  const lignes = [[`Commande (${i + 1})`, 40, i ? '#8ff0a8' : '#9cc4ff'], [ecrireLigne(l), 92, u ? '#ffe08a' : '#ffffff'], [direLigne(l), 36, '#dfe8e2']];
  return (
    <group position={[i ? 0.97 : -0.97, 0, 0]}>
      <Interactif nom={`Commande (${i + 1})`} hauteurNom={0.62} halo={false} actif={sel === 'commandes'} onSelect={() => (actions.viser(i), actions.voir('commandes'))}>
        <Plateau l={1.72} p={0.98} teinte={active ? '#f0c063' : '#c79a55'} />
        <Objets n={l.a} sorte="x" />
        <Objets n={l.b} sorte="y" />
      </Interactif>
      <Interactif position={[0, 0.7, -0.72]} rotation={[-0.12, 0, 0]} nom="Ardoise" hauteurNom={0.4} halo={false} actif={sel === 'ardoises-prix'} onSelect={() => actions.voir('ardoises-prix')}>
        <Ardoise l={1.5} h={0.52} lignes={lignes} />
        {[-0.6, 0.6].map((x) => (
          <mesh key={x} position={[x, -0.52, -0.03]} castShadow>
            <boxGeometry args={[0.05, 0.55, 0.04]} />
            <meshStandardMaterial color="#6b4526" roughness={0.9} />
          </mesh>
        ))}
      </Interactif>
      <Interactif position={[-0.62, 0.004, 0.66]} nom="Pièces de 50 F" hauteurNom={0.35} halo={false} actif={sel === 'monnaie'} onSelect={() => actions.voir('monnaie')}>
        <Pieces n={l.c / 50} />
        <Etiquette position={[0.9, 0.1, 0.05]} variante={active ? 'fg-aire' : 'fg-mesure'}>{`(${i + 1})  ${prix(l.c)} F`}</Etiquette>
      </Interactif>
    </group>
  );
}
const cadrage = (aspect) => {
  const d = Math.max(0.92, 0.94 / aspect);
  const x = aspect < 0.9 ? 0.15 : 0.3;
  return { position: [x, 2.85 * d, 5.9 * d], cible: [x, 1.55, -0.6] };
};
const POSE = { position: [0.95, 3.0, -1.75], rotation: [-0.06, -0.1, 0] };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const ligne = useStore(store, (s) => s.extra?.ligne ?? 0);
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Étal de marché avec deux commandes et un tableau" controles={{ min: 1.6, max: 14, polaire: 1.5 }} fov={40}>
      <Exterieur soleil={[-0.5, 0.75, 0.55]} etendueOmbres={5.5} brume={[22, 90]} />
      <Etal l={3.95} p={1.75} h={H} toit={0} nappe="bleu">
        <group position={[0, 0.006, 0]}>
          {m.lignes.map((l, i) => (
            <Commande key={i} i={i} l={l} active={ligne === i} actions={actions} sel={sel} />
          ))}
        </group>
      </Etal>
      <TableauGraphique
        monde={POSE}
        axeX={AXE}
        axeY={AXE}
        l={2.1}
        h={1.55}
        marge={0.5}
        pieds={1.5}
        titreX="x : prix d’une bouteille (F)"
        titreY="y : prix d’une mangue (F)"
        onTouche={() => actions.voir('tableau-droites')}
        droites={droitesDe(m)}
        points={r.point.every(Boolean) ? [{ x: m.essai.x, y: m.essai.y, r: 0.13, couleur: '#ffe08a' }] : []}
        poignee={{ x: m.essai.x, y: m.essai.y, couleur: r.point.every(Boolean) ? '#1f9d4d' : r.point[0] ? COULEURS[0] : r.point[1] ? COULEURS[1] : '#f0a51e', onGlisse: actions.placer, onTouche: () => actions.voir('tableau-droites') }}
      >
        <Etiquette position={[(m.essai.x / 1000 - 0.5) * 2.1 + (m.essai.x > 700 ? -0.45 : 0.45), (m.essai.y / 1000 - 0.5) * 1.55 + 0.2, 0.15]} variante="fg-aire">{`(${prix(m.essai.x)} ; ${prix(m.essai.y)})`}</Etiquette>
      </TableauGraphique>
      <Habitant qui="femme" allure={0} pose="debout" position={[-2.45, 0, -0.75]} rotation={[0, -0.95, 0]} />
      <Etal l={2.4} p={1.1} toile="orange" nappe="vert" toit={2.2} position={[-4.6, 0, -4.2]} rotation={[0, 0.35, 0]}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <Mangue key={k} position={[-0.9 + (k % 5) * 0.24, 0.01 + Math.floor(k / 5) * 0.15, 0.1 + (k % 2) * 0.12]} rotation={[0, k, 0]} />
        ))}
      </Etal>
      <Habitant qui="homme" allure={1} pose="debout" position={[-4.7, 0, -5.4]} rotation={[0, -1.4, 0]} />
      <Etal l={2.6} p={1.1} toile="rouge" nappe="orange" toit={2.2} position={[4.7, 0, -5.4]} rotation={[0, -0.35, 0]}>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <Bissap key={k} position={[-0.9 + k * 0.28, 0, 0]} />
        ))}
      </Etal>
      <Neem position={[-7.6, 0, -8]} graine={3} />
      <Maison n={2} position={[2.4, 0, -11]} rotation={[0, -0.2, 0]} />
    </SceneSVT>
  );
}
