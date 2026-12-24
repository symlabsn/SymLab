'use client';
// Place du village : château d'eau à cuve ouverte, pompe solaire, borne-fontaine et tableau.
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CUVE, TARIFS } from '@/lab-engine/models/chateau/modele';
import { ecrireAffine } from '@/lab-engine/models/chateau/moteur';
import { TableauGraphique } from '../commun/TableauGraphique';
import { BorneFontaine, CUVE3D, ChateauEau, Seau, StationPompe } from '../commun/eau-village';
import { Ardoise } from '../commun/marche';
import { Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Baobab, Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Maison } from '../svt3d/village';
import { graphe } from './figure';

const zoneHerbe = (q) => {
  const [x, z] = [-10 + q() * 20, -10 + q() * 13];
  return Math.abs(x) < 3.4 && z > -3 ? [x < 0 ? x - 4 : x + 4, z] : [x, z];
};
const cadrage = (aspect) => {
  const d = Math.max(0.98, 0.98 / aspect);
  return { position: [0.1, 2.9 * d, 9 * d], cible: [0.1, 2.05, -0.8] };
};
const TOUR = [-0.85, 0, -1.7];
const POSE = { position: [1.75, 3, -1.6], rotation: [-0.04, -0.1, 0] };
const [L, H] = [1.75, 1.6];
/** Débits visibles : ceux de l'étape en cours. */
function debits(m) {
  if (m.mode === 'mystere') return { p: 3, c: 3 };
  if (m.mode === 'tarifs') return { p: 0, c: 4 };
  if (m.mode === 'journee') {
    const e = m.etapes.find((k) => m.t < k.jusqua) ?? m.etapes[2];
    return { p: e.pompe, c: e.conso };
  }
  return { p: m.pompe, c: m.conso };
}
function lignesDe(m, r) {
  if (m.mode === 'tarifs') return TARIFS.map((t, i) => [`${t.id}(x) = ${ecrireAffine(t.a, t.b)}`, 84, ['#9cc4ff', '#ffb48a'][i]]);
  if (m.mode === 'mystere') return [['V(x) = ?', 110, '#ffd873'], [`${m.releves.length} relevé${m.releves.length > 1 ? 's' : ''}`, 60]];
  const clair = ['#9cc4ff', '#ffb48a', '#8ff0a8', '#dcb3ff', '#ffe08a'];
  if (r.morceaux.length === 1) return [[`V(x) = ${ecrireAffine(r.morceaux[0].a, r.morceaux[0].b)}`, 96, clair[0]], [`V(${fr(m.t)}) = ${fr(r.volume)}`, 74]];
  return r.morceaux.map((k, i) => [m.mode === 'journee' && i > 0 && !m.resolues.includes(`morceau${i}`) ? `de ${fr(k.de)} h à ${fr(k.jusqua)} h : ?` : `de ${fr(k.de)} à ${fr(k.jusqua)} h : ${ecrireAffine(k.a, k.b)}`, 66, clair[i % 5]]);
}
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const tarif = m.mode === 'tarifs';
  const { p, c } = debits(m);
  const g = graphe(m, r);
  const k = (tarif ? 40 : r.volume) / CUVE;
  const py = g.poignee.y / g.axeY.max;
  const px = g.poignee.x / g.axeX.max;
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Château d’eau, pompe solaire, borne-fontaine et tableau du volume" controles={{ min: 2.4, max: 20, polaire: 1.5 }} fov={40}>
      <Exterieur soleil={[-0.35, 0.75, 0.55]} etendueOmbres={7} brume={[26, 110]} />
      <Interactif nom="Cuve du château d’eau" position={TOUR} hauteurNom={5.4} halo={false} actif={sel === 'chateau-cuve'} onSelect={() => actions.voir('chateau-cuve')}>
        <ChateauEau k={k} max={CUVE} arrivee={p} />
        {!tarif && <Etiquette position={[0, CUVE3D.bas + Math.max(0.12, k * CUVE3D.h), 1.25]} variante="fg-mesure">{`${fr(r.volume)} m³`}</Etiquette>}
      </Interactif>
      <Interactif nom="Pompe solaire" position={[-2.35, 0, 0.35]} rotation={[0, 0.35, 0]} hauteurNom={1.5} halo={false} actif={sel === 'pompe-solaire'} onSelect={() => actions.voir('pompe-solaire')}>
        <StationPompe debit={p} />
        {!tarif && <Etiquette position={[0, 0.72, 0.35]} variante="fg-aire">{m.mode === 'mystere' ? 'pompe : ?' : `pompe ${fr(p)} m³/h`}</Etiquette>}
      </Interactif>
      <Interactif nom="Borne-fontaine" position={[0.15, 0, 1.35]} hauteurNom={1.5} halo={false} actif={sel === 'borne-fontaine'} onSelect={() => actions.voir('borne-fontaine')}>
        <BorneFontaine debit={c / 8} />
        {!tarif && <Etiquette position={[0, 1.3, 0.2]} variante="fg-diagonale">{m.mode === 'mystere' ? 'robinets : ?' : `robinets ${fr(c)} m³/h`}</Etiquette>}
      </Interactif>
      <Habitant qui="femme" allure={2} pose="puiser" position={[1.35, 0, 1.75]} rotation={[0, 2.95, 0]} />
      <Habitant qui="enfant" allure={1} pose="montrer" position={[-1.3, 0, 2.2]} rotation={[0, -0.5, 0]} />
      <Seau position={[1.0, 0, 2.3]} couleur="#1f8a5a" k={0.9} />
      <Ardoise l={1.6} h={0.62} lignes={lignesDe(m, r)} position={[2.35, 1.4, -0.4]} rotation={[-0.08, -0.12, 0]} />
      {[1.75, 2.95].map((x) => (
        <mesh key={x} position={[x, 0.65, -0.58 + (x - 2.35) * 0.12]} castShadow>
          <boxGeometry args={[0.07, 1.3, 0.06]} />
          <meshStandardMaterial color="#6b4526" roughness={0.9} />
        </mesh>
      ))}
      <TableauGraphique
        monde={POSE}
        l={L}
        h={H}
        marge={tarif ? 0.6 : 0.42}
        pieds={1.7}
        {...g}
        onTouche={() => actions.voir('tableau-volume')}
        poignee={{ ...g.poignee, onGlisse: (x) => (tarif ? actions.achat(x) : actions.temps(x)), onTouche: () => actions.voir('tableau-volume') }}
      >
        <Etiquette position={[(px - 0.5) * L + (px > 0.6 ? -0.42 : 0.45), (py - 0.5) * H - 0.12, 0.15]} variante="fg-aire">{tarif ? `A : ${fr(r.prix[0])} F` : `V(${fr(m.t)}) = ${fr(r.volume)}`}</Etiquette>
        {tarif && <Etiquette position={[(px - 0.5) * L + (px > 0.6 ? -0.42 : 0.45), (r.prix[1] / g.axeY.max - 0.5) * H + (r.prix[1] > r.prix[0] ? 0.2 : -0.34), 0.15]} variante="fg-diagonale">{`B : ${fr(r.prix[1])} F`}</Etiquette>}
        {m.mode === 'mystere' && <Etiquette position={[0.3, H / 2 - 0.1, 0.1]} variante="fg-mesure">droite cachée</Etiquette>}
      </TableauGraphique>
      <Neem position={[-5.4, 0, -6]} graine={4} />
      <Baobab position={[7.5, 0, -14]} />
      <Maison n={1} position={[4.9, 0, -7]} rotation={[0, -0.5, 0]} />
      <Maison n={3} position={[-7.6, 0, -9.5]} rotation={[0, 0.5, 0]} />
      <Herbes zone={zoneHerbe} nombre={380} />
    </SceneSVT>
  );
}
