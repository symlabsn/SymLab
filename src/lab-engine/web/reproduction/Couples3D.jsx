'use client';
// Poste « mâle ou femelle » : les deux adultes face à face dans leur milieu ; des légendes montrent
// les caractères à observer, l'élève décide ensuite du sexe de chacun.
import { useFrame } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import { COUPLES } from '@/lab-engine/models/reproduction/modele';
import { Suiveur } from '../anatomie/pieces';
import { DECOR } from '../respiration/decors';
import { Etiquette, Exterieur, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { AnimauxProches } from '../svt3d/animaux-legers';
import { Criquet } from '../svt3d/especes';
import { AbriTole, Abreuvoir, Cloture, Mangeoire } from '../svt3d/ferme';
import { Herbes, Neem, zoneTouffes } from '../svt3d/flore';
import { Cailloux } from '../svt3d/objets';
import { Poule } from '../svt3d/savane';
import { T } from '../svt3d/sculpture/vache';
import { Bovin } from './betes';

/** Place des deux individus : position, tournure, échelle ; ancres au repos (mètres de l'animal). */
const PLACES = {
  poule: {
    a: { p: [-0.36, 0, 0.06], r: 0.12, k: 1 },
    b: { p: [0.36, 0, -0.02], r: Math.PI - 0.12, k: 1.2 },
    nom: [0.02, 0.5, 0],
    ancres: { crete: [0.14, 0.43, 0], faucilles: [-0.23, 0.42, 0.01], ergots: [-0.022, 0.056, 0.034], 'petite-crete': [0.146, 0.412, 0], bec: [0.186, 0.361, 0] },
    vue: { cible: [0.02, 0.24, 0], d: 2.02, dir: [0, 0.2, 1] },
  },
  vache: {
    a: { p: [-1.5, 0, 0.25], r: 0.3, k: 1 },
    b: { p: [1.55, 0, -0.15], r: Math.PI - 0.42, k: 0.94 },
    nom: [0.5, 2.15, 0],
    ancres: { cou: [0.36, 1.46, 0], bourses: [-0.545, 0.62, 0.02], mamelle: [-0.42, 0.66, 0.08], cornes: T(-0.02, 0.35, 0.2) },
    vue: { cible: [0.05, 0.85, 0], d: 7.5, dir: [0, 0.16, 1] },
  },
  criquet: {
    a: { p: [-1.0, 0.735, 0.1], r: 0.1, k: 31 },
    b: { p: [0.95, 0.735, 0.02], r: Math.PI - 0.1, k: 25 },
    nom: [0.012, 0.031, 0],
    ancres: { tariere: [-0.032, 0.0058, 0.0012], taille: [0.0, 0.0165, 0.001], bout: [-0.026, 0.0068, 0], antennes: [0.0378, 0.0207, 0.006] },
    vue: { cible: [0, 0.95, 0], d: 6.7, dir: [0.02, 0.22, 1] },
  },
};
export const cadrageCouple = (e) => (aspect) => {
  const v = PLACES[e].vue;
  const etroit = aspect < 0.95;
  const d = v.d * (etroit ? 1.16 / aspect : Math.max(1, 1.18 / aspect));
  const n = Math.hypot(...v.dir);
  const cible = [v.cible[0] + d * (etroit ? 0.05 : 0.0), v.cible[1] - d * (etroit ? 0.08 : 0.085), v.cible[2]];
  return { position: cible.map((x, i) => x + (v.dir[i] / n) * d), cible };
};
export const limitesCouple = (e) => ({ min: PLACES[e].vue.d * 0.16, max: PLACES[e].vue.d * 2.4, polaire: 1.53 });

const HERBES = { poule: zoneTouffes([[-1.4, -1.0, 1], [1.5, -0.9, 1.1], [0.3, -1.5, 1.2], [-0.9, 0.9, 0.5]], 0.28), vache: zoneTouffes([[-4, -2.6, 1.5], [4, -2.2, 1.6], [0.5, -3.6, 1.8], [-3.2, 1.9, 0.8], [3.4, 1.6, 0.8], [0.2, 1.7, 0.5]], 0.6) };
function CourFerme() {
  return (
    <>
      <group position={[-0.9, 0, -1.7]}>
        <AbriTole largeur={1.6} profondeur={0.9} hauteur={1.2} />
      </group>
      <group position={[0.4, 0, -1.7]}>
        <Cloture largeur={5} profondeur={1.6} hauteur={0.8} />
      </group>
      <Mangeoire position={[-0.95, 0, -0.95]} contenu="ration" longueur={0.7} rotation={[0, 0.25, 0]} />
      <Abreuvoir position={[1.15, 0, -0.95]} plein={0.8} rotation={[0, -0.4, 0]} />
      <Neem position={[3.4, 0, -5]} graine={6} />
      <Herbes zone={HERBES.poule} nombre={260} hauteur={[0.05, 0.16]} graine={5} largeur={0.008} />
      <Cailloux zone={(r) => [(r() - 0.5) * 3, (r() - 0.45) * 2]} nombre={70} taille={[0.004, 0.016]} />
    </>
  );
}
export function Paturage() {
  return (
    <>
      <group position={[0, 0, -7.9]}>
        <Cloture largeur={15} profondeur={9} hauteur={1.2} />
      </group>
      <Neem position={[-6, 0, -8.5]} graine={3} />
      <Neem position={[7.5, 0, -9]} graine={9} />
      <Abreuvoir position={[0.6, 0, -4.3]} plein={0.9} scale={1.6} />
      <Herbes zone={HERBES.vache} nombre={900} hauteur={[0.12, 0.36]} graine={4} />
      <Cailloux zone={(r) => [(r() - 0.5) * 10, (r() - 0.5) * 6]} nombre={60} taille={[0.015, 0.05]} />
    </>
  );
}

/** La poule picore de temps en temps ; le coq reste dressé, plus haut sur ses pattes. */
function Volaille({ male, onModele }) {
  const anim = useRef({ picore: 0, pas: 0, phase: male ? 2 : 0 });
  const m = useRef(null);
  const { anime } = useAmbiance();
  const recu = useCallback(
    (x) => {
      m.current = x;
      onModele?.(x);
    },
    [onModele],
  );
  useFrame(() => {
    if (!anime || !m.current) return;
    const t = TEMPS.value;
    if (male) m.current.os.corps.rotation.z = 0.1 + Math.sin(t * 0.6) * 0.03;
    else anim.current.picore = Math.max(0, Math.sin(t * 0.33 - 1)) ** 6;
  }, 0);
  return <Poule nom={male ? 'coq' : 'poule'} anim={anim.current} onModele={recu} />;
}

export default function Couples3D({ r, actions, choisi, calque, etroit }) {
  const e = r.espece;
  const pl = PLACES[e];
  const c = COUPLES[e];
  const groupes = useRef({});
  const Decor = e === 'poule' ? CourFerme : e === 'vache' ? Paturage : DECOR.criquet;
  const ids = useMemo(() => (etroit ? c.indices.filter((i) => i.id === choisi || !r.indices.includes(`${e}:${i.id}`)).map((i) => i.id).slice(0, 3) : c.indices.map((i) => i.id)), [c, e, etroit, choisi, r.indices]);
  const ancre = useCallback(
    (id, oeil, sortie) => {
      const i = c.indices.find((x) => x.id === id);
      const g = i && groupes.current[i.porteur];
      if (!g || !pl.ancres[id]) return false;
      g.localToWorld(sortie.set(...pl.ancres[id]));
      return true;
    },
    [c, pl],
  );
  return (
    <>
      <Exterieur soleil={e === 'criquet' ? [-0.3, 0.78, 0.55] : [-0.4, 0.62, 0.68]} etendueOmbres={{ poule: 1.5, vache: 5, criquet: 2.8 }[e]} cible={[0, 0.3, 0]} intensite={3.9} solVisible={e !== 'criquet'} horizon={e !== 'criquet'} />
      <Decor />
      <AnimauxProches>
        {['a', 'b'].map((i) => {
          const sexe = c[i];
          const q = pl[i];
          const note = r.sexes[`${e}-${i}`];
          return (
            <group key={`${e}${i}`} position={q.p} rotation={[0, q.r, 0]} scale={q.k} ref={(g) => (groupes.current[i] = g)}>
              {e === 'poule' && <Volaille male={sexe === 'male'} />}
              {e === 'vache' && <Bovin sexe={sexe} phase={i === 'a' ? 0 : 3} />}
              {e === 'criquet' && <Criquet nom={sexe === 'male' ? 'criquet' : 'criquet-femelle'} />}
              <Etiquette position={etroit && e === 'poule' ? [0.02, -0.03, 0.1] : pl.nom} variante={`cu-tag${note ? ' cu-tag--choisi' : ''}`}>
                {`Animal ${i === 'a' ? 1 : 2}${note ? ` : ${note === 'male' ? 'mâle' : 'femelle'}` : ''}`}
              </Etiquette>
            </group>
          );
        })}
      </AnimauxProches>
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
