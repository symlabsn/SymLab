'use client';
// Le sol se forme sur la roche nue : un grand bloc suivi pendant 20 000 ans, ou deux blocs comparés
// (témoin et essai) quand on change la pluie, la végétation ou la pente.
import { useThree } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import { TEMOIN, ans } from '@/lab-engine/models/genese/modele';
import { Suiveur } from '../anatomie/pieces';
import { FondFlou } from '../respiration/decors';
import { Ruban } from '../sols/monolithe';
import { Chevalet } from '../sols/pieces';
import { Exterieur } from '../svt3d/Ambiance';
import { BlocGenese, CM, reliefPente } from './pieces';

const P = 3.6;
export const cadrageTemps = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 18.4 * (etroit ? 0.95 / aspect : 1);
  const cible = [etroit ? d * 0.035 : 0.2, -2.75 - (aspect < 0.9 ? d * 0.045 : 0), 0];
  return { position: [cible[0] + d * 0.34, cible[1] + d * 0.25, d * 0.91], cible };
};
export const cadrageFacteurs = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 18.6 * (etroit ? 0.98 / aspect : 1);
  const cible = [etroit ? d * 0.035 : 0.2, -2.6 - (aspect < 0.9 ? d * 0.07 : 0.2), 0];
  return { position: [cible[0] + d * 0.12, cible[1] + d * 0.25, d * 0.96], cible };
};
export const LIMITES_BLOC = { min: 2, max: 40, polaire: 1.6 };
const Decor = () => (
  <>
    <Exterieur soleil={[-0.42, 0.78, 0.72]} etendueOmbres={10} cible={[0, -3, 0]} intensite={3.3} solVisible={false} horizon={false} />
    <FondFlou nom="jardin" y={-6} />
  </>
);

export function Temps3D({ g, res, actions, choisi, calque }) {
  const vif = useRef({ S: 0, v: 0.8 });
  const couches = res.temoin.couches;
  const { size } = useThree();
  const ids = useMemo(() => couches.map((c) => c.id).filter((_, i, l) => size.width >= 600 || l.length < 6 || l[i] !== 'mere'), [couches, size.width]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      const c = vif.current.sol?.couches.find((x) => x.id === id);
      if (!c) return false;
      const x = -1.6 + 0.7 * (couches.findIndex((k) => k.id === id) % 2);
      const h = reliefPente(TEMOIN.pente)(x, P / 2);
      sortie.set(x, h - ((c.de + Math.min(c.a, c.de + 40)) / 2) * CM, P / 2 + 0.06);
      return true;
    },
    [couches],
  );
  return (
    <>
      <Decor />
      <BlocGenese milieu={TEMOIN} annees={ans(g)} choisi={choisi} onCouche={actions.legende} vif={vif} />
      <Ruban position={[2.6, -0.02, P / 2 + 0.12]} />
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
const X = 2.5;
export function Facteurs3D({ g }) {
  return (
    <>
      <Decor />
      {[
        ['Témoin', TEMOIN, -X, 4],
        ['Essai', g.milieu, X, 6],
      ].map(([nom, m, x, graine]) => (
        <group key={nom} position={[x, 0, 0]}>
          <BlocGenese milieu={m} annees={ans(g)} l={4.3} p={3.2} graine={graine} pluie haut={4} />
          <Ruban position={[1.8, (-1.8 * m.pente) / 100, 1.72]} largeur={0.4} />
          <mesh position={[-1.55, 0.62 + (1.55 * m.pente) / 100, 1.5]} castShadow>
            <cylinderGeometry args={[0.035, 0.035, 1.5, 10]} />
            <meshStandardMaterial color="#8a6b45" roughness={0.8} />
          </mesh>
          <Chevalet texte={nom} actif={nom === 'Essai'} largeur={1.5} hauteur={0.5} position={[-1.35, 1 + (1.55 * m.pente) / 100, 1.56]} />
        </group>
      ))}
    </>
  );
}
