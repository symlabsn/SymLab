'use client';
// Poste « animaux » : un animal dans son milieu, sa peau devient transparente, l'élève touche les
// lieux que traverse le dioxygène ; les gaz circulent dans la partie déjà trouvée.
import { useCallback, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { INFO, rythmeRespiratoire, trajetComplet } from '@/lab-engine/models/respiration/modele';
import { Suiveur, VoileSombre } from '../anatomie/pieces';
import { Exterieur } from '../svt3d/Ambiance';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { AnimalRespirant, plierPoint, poserPoint, useSouffle } from './corps3d';
import { DECOR } from './decors';
import { Gaz } from './gaz3d';
import { REPERES } from './reperes';

const SOLEIL = { enfant: [0.35, 0.66, 0.66], pigeon: [-0.3, 0.7, 0.65], grenouille: [-0.35, 0.8, 0.5], tilapia: [0.12, 0.95, 0.3], criquet: [-0.3, 0.78, 0.55], ver: [-0.35, 0.75, 0.56] };
/** Rayon d'une bille et vitesse des gaz (mètres de l'animal). */
const BILLES = { enfant: [0.0048, 0.09], pigeon: [0.0011, 0.022], grenouille: [0.00046, 0.0085], tilapia: [0.0015, 0.05], criquet: [0.00023, 0.0036], ver: [0.00046, 0.0045] };
/** Le souffle fait aller et venir l'air ; dans la branchie et sous la peau, le passage est continu. */
const CONTINU = ['tilapia', 'ver'];

export const cadrageAnimal = (id) => (aspect) => {
  const { k, y, vue } = REPERES[id];
  const etroit = aspect < 0.95;
  const d = vue.d * k * (etroit ? 0.93 / aspect : 1) * 1.02;
  const cible = vue.cible.map((v, i) => v * k + (i === 1 ? y : 0));
  // Sur ordinateur, le panneau couvre le bas à droite : l'animal remonte et se décale un peu.
  if (aspect > 0.9) {
    cible[1] -= d * 0.06;
    cible[0] -= d * 0.012;
  } else {
    cible[1] -= d * 0.1;
    cible[0] += d * 0.05;
  }
  const n = Math.hypot(...vue.dir);
  return { position: cible.map((v, i) => v + (vue.dir[i] / n) * d), cible };
};
export const limitesAnimal = (id) => ({ min: REPERES[id].vue.d * REPERES[id].k * 0.22, max: REPERES[id].vue.d * REPERES[id].k * 2.2, polaire: id === 'tilapia' ? 1.62 : 1.55 });

export default function Animaux3D({ r, actions, choisi, calque, etroit }) {
  const id = r.animal;
  const rep = REPERES[id];
  const Decor = DECOR[id];
  const info = INFO[id];
  const fait = r.trajets[id];
  const complet = trajetComplet(r, id);
  const phase = useSouffle(rythmeRespiratoire(id, r));
  const groupe = useRef();
  // Les chemins sont écrits pour l'animal au repos : on les replace une fois l'animal dans sa pose.
  const modele = useRef(null);
  const images = useRef(0);
  const [pose, setPose] = useState(0);
  const recu = useCallback((m) => {
    modele.current = m;
    images.current = 0;
  }, []);
  useFrame(() => {
    if (modele.current && images.current < 8 && ++images.current === 8) setPose((x) => x + 1);
  });
  const troncons = useMemo(() => {
    const l = r.transparent ? rep.gaz.filter((t) => t.de < fait) : [];
    const placer = id === 'ver' ? plierPoint : (p) => (pose ? poserPoint(id, modele.current, p, groupe.current) : p);
    return l.map((t) => ({ ...t, p: t.p.map(placer) }));
  }, [rep, fait, r.transparent, id, pose]);
  const ids = useMemo(() => {
    const trouves = info.trajet.slice(0, fait).map((l) => l.id);
    if (etroit) return [...new Set([...trouves.slice(-3), choisi].filter(Boolean))].slice(-3);
    return [...info.trajet, ...info.pieges].map((l) => l.id);
  }, [info, fait, etroit, choisi]);
  const ancre = useCallback(
    (l, oeil, sortie) => {
      const p = rep.ancres[l];
      if (!p || !groupe.current) return false;
      groupe.current.localToWorld(sortie.set(...(id === 'ver' ? plierPoint(p) : poserPoint(id, modele.current, p, groupe.current))));
      return true;
    },
    [rep, id],
  );
  const [bille, vitesse] = BILLES[id];
  const voile = { enfant: 0.78, pigeon: 0.6, grenouille: 0, tilapia: 0.25, criquet: 0.72, ver: 0 }[id];
  return (
    <>
      <Exterieur soleil={SOLEIL[id]} etendueOmbres={id === 'enfant' ? 5 : 2.6} cible={[0, rep.y + 0.4, 0]} intensite={id === 'tilapia' ? 2.6 : id === 'ver' ? 3 : 3.8} brume={id === 'tilapia' ? [4, 13] : [30, 115]} solVisible={id === 'enfant'} horizon={id === 'enfant'} />
      {id === 'tilapia' && (
        <>
          <fog attach="fog" args={['#2b7f80', 3.2, 12]} />
          <hemisphereLight args={['#bff5ea', '#275b56', 0.9]} />
        </>
      )}
      <Decor />
      {voile > 0 && <VoileSombre force={r.transparent ? voile : 0} position={rep.vue.cible.map((v, i) => v * rep.k + (i === 1 ? rep.y : 0))} rayon={3} aplati={id === 'enfant' ? 0.46 : 1} />}
      <AnimauxProches>
        <group ref={groupe} position={[0, rep.y, 0]} scale={rep.k}>
          <AnimalRespirant key={id} id={id} transparent={r.transparent} phase={phase} choisi={choisi} effort={r.effort} onModele={recu} />
          <Gaz troncons={troncons} rayon={bille} vitesse={vitesse * (id === 'enfant' && r.effort ? 2 : 1)} phase={CONTINU.includes(id) ? null : phase} co2={complet} />
        </group>
      </AnimauxProches>
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
