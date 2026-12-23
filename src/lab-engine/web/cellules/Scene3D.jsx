'use client';
// Paillasse du microscope en 3D : microscope d'école (platine qui monte avec la vis, revolver qui
// tourne), boîte de lames, flacon de bleu de méthylène, et maquette de cellule sur son socle
// (végétale ou animale entaillée, à annoter ; ou cellule de racine qui se divise étape par
// étape). À droite : le panneau d'observation (ce que l'on voit dans l'oculaire, en direct).
import { Html } from '@react-three/drei';
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as C from '@/lab-engine/models/cellules/modele';
import { Etiquette, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { ANCRES, MaquetteAnimale, MaquetteDivision, MaquetteVegetale } from '../svt3d/cellule';
import { BoiteLames, Microscope } from '../svt3d/microscope';
import { Geranium } from '../svt3d/plantes';
import { Becher, FlaconCompteGouttes, TubeEssai } from '../svt3d/verrerie';
import Observation from './Observation';

const POS_MICRO = [-0.15, 0, 0.0];
const POS_MAQUETTE = [1.35, 0, 0.05];

/** Repère numéroté d'une structure de maquette, avec la palette d'étiquettes quand il est ouvert. */
function Repere({ q, structure, numero, m, ouvert, actions }) {
  const e = m.annotations[q][structure];
  const juste = C.annotationJuste(m, q, structure);
  return (
    <Html position={ANCRES[q][structure]} center zIndexRange={[30, 0]} className="cm-repere-ancre">
      <div className={`cm-repere${juste === true ? ' is-juste' : juste === false ? ' is-faux' : ''}${ouvert ? ' is-ouvert' : ''}`}>
        <button type="button" className="cm-repere-num" data-repere={`${q}-${structure}`} onClick={() => actions.ouvrirRepere(ouvert ? null : `${q}-${structure}`)} aria-label={`Structure ${numero}${e ? ` : ${C.NOM_ETIQUETTE[e]}` : ''}`}>
          {numero}
        </button>
        {e && <span className="cm-repere-nom">{C.NOM_ETIQUETTE[e]}</span>}
        {ouvert && (
          <div className="cm-palette" role="group" aria-label={`Étiquette de la structure ${numero}`}>
            {C.ETIQUETTES.map((x) => (
              <button key={x} type="button" className={e === x ? 'is-on' : ''} onClick={() => actions.annoter(q, structure, x)}>
                {C.NOM_ETIQUETTE[x]}
              </button>
            ))}
          </div>
        )}
      </div>
    </Html>
  );
}

function Reperes({ q, m, actions, ouvert }) {
  return C.STRUCTURES[q].map((s, i) => <Repere key={s} q={q} structure={s} numero={i + 1} m={m} ouvert={ouvert === `${q}-${s}`} actions={actions} />);
}

/** Maquette posée sur la paillasse selon le choix (végétale, animale, division). */
function Maquette({ m, actions, ouvert, surligne }) {
  if (m.maquette === 'division') {
    const e = C.ETAPES_DIVISION[m.etape];
    return (
      <group position={POS_MAQUETTE}>
        <Interactif onSelect={() => actions.voir('maquette-cellule')} nom="Maquette : division" rayon={0.16} halo={false}>
          <MaquetteDivision etape={m.etape} />
        </Interactif>
        <Etiquette position={[0, 0.46, 0]} variante="cm-etape3d">
          Étape {m.etape + 1} / {C.ETAPES_DIVISION.length} · {e.nom}
        </Etiquette>
        {m.etape >= 1 && m.etape <= 3 && (
          <Etiquette position={[0.12, 0.31, 0.06]} variante="cm-tag">
            chromosome
          </Etiquette>
        )}
        {m.etape >= 4 && (
          <Etiquette position={[0.0, 0.16, 0.1]} variante="cm-tag">
            nouvelle paroi
          </Etiquette>
        )}
      </group>
    );
  }
  const Comp = m.maquette === 'vegetale' ? MaquetteVegetale : MaquetteAnimale;
  return (
    <group position={POS_MAQUETTE} rotation={[0, m.maquette === 'vegetale' ? -0.35 : -0.2, 0]}>
      <Interactif onSelect={() => actions.voir('maquette-cellule')} nom={C.NOM_MAQUETTE[m.maquette]} rayon={0.17} halo={false}>
        <Comp surligne={surligne}>
          <Reperes q={m.maquette} m={m} actions={actions} ouvert={ouvert} />
        </Comp>
      </Interactif>
    </group>
  );
}

/** Verrerie et plante autour du microscope : un vrai plan de travail. */
function Decor() {
  return (
    <group>
      <group position={[-0.56, 0, -0.34]} scale={1.15}>
        <Geranium turgescence={1} />
      </group>
      <Becher position={[0.62, 0, -0.26]} remplissage={0.5} couleur="#8fd06a" opaciteLiquide={0.55} />
      <Becher position={[0.74, 0, -0.16]} rayon={0.028} hauteur={0.075} remplissage={0.62} couleur="#3f8fe6" opaciteLiquide={0.6} />
      <group position={[0.56, 0, -0.42]}>
        {['#e2574c', '#f0a63c', '#4fb3a5', '#5b7be0'].map((c, i) => (
          <TubeEssai key={c} position={[i * 0.032, 0.012, 0]} couleur={c} remplissage={0.35 + ((i * 7) % 4) * 0.1} opaciteLiquide={0.7} />
        ))}
        <mesh position={[0.048, 0.062, 0]} castShadow>
          <boxGeometry args={[0.14, 0.006, 0.04]} />
          <meshStandardMaterial color="#f2f5f9" roughness={0.4} />
        </mesh>
        <mesh position={[0.048, 0.006, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 0.012, 0.05]} />
          <meshStandardMaterial color="#f2f5f9" roughness={0.4} />
        </mesh>
        {[-0.022, 0.118].map((x) => (
          <mesh key={x} position={[x, 0.034, 0]} castShadow>
            <boxGeometry args={[0.006, 0.062, 0.04]} />
            <meshStandardMaterial color="#f2f5f9" roughness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const ouvert = useStore(store, (s) => s.extra?.repere ?? null);
  const station = useStore(store, (s) => s.extra?.station ?? 'microscope');
  // Vue d'ensemble : le microscope au premier plan, dans la partie laissée libre par le panneau
  // d'observation ; ou la maquette seule.
  const cadrage = useMemo(
    () => (aspect) => {
      const large = aspect > 1.05;
      if (station === 'maquette') {
        const d = Math.max(0.66, 0.6 / aspect);
        return { position: [POS_MAQUETTE[0] + 0.06, 0.26 + d * 0.42, POS_MAQUETTE[2] + d], cible: [POS_MAQUETTE[0], 0.24, POS_MAQUETTE[2]] };
      }
      const d = large ? 0.92 : Math.max(0.86, 0.52 / aspect);
      const cx = large ? POS_MICRO[0] + 0.1 * aspect : POS_MICRO[0] + 0.03;
      return { position: [cx, 0.2 + d * 0.22, d], cible: [cx, large ? 0.205 : 0.2, 0] };
    },
    [station],
  );
  const surligne = ouvert ? ouvert.split('-')[1] : null;
  return (
    <div className="cm-paillasse" data-station={station}>
      <SceneSVT api={api} cadrage={cadrage} label="Laboratoire en 3D : microscope optique, lames et maquette de cellule" fov={34} controles={{ min: 0.18, max: 2.4, polaire: 1.5 }} distanceVise={0.6} colonne={false}>
        <Laboratoire table={[3.8, 1.3]} plateau="verre" moderne etendueOmbres={1.1} soleil={[-0.5, 0.85, 0.5]} />
        <group position={POS_MICRO} rotation={[0, 0.85, 0]}>
          <Interactif onSelect={() => actions.voir('microscope')} nom="Microscope optique" rayon={0.16} halo={false} hauteurNom={0.42}>
            <Microscope vis={m.vis} objectif={m.objectif} prep={m.prep} nomPrep={m.prep ? C.COURT_PREPARATION[m.prep] : ''} colorant={m.colorant} huile={m.huile} lampe={m.lumiere} centre={[m.cx / 1000, m.cy / 1000]} onObjectif={(g) => actions.objectif(g)} onOculaire={() => actions.oculaire(true)} />
          </Interactif>
        </group>
        <group position={[-0.37, 0, 0.0]} rotation={[0, 0.5, 0]}>
          <Interactif onSelect={() => actions.voir('lames')} nom="Boîte de lames" rayon={0.08} halo={false} hauteurNom={0.08}>
            <BoiteLames preps={C.PREPARATIONS} prep={m.prep} noms={C.COURT_PREPARATION} onChoisir={(p) => actions.placer(p)} />
          </Interactif>
        </group>
        <group position={[0.03, 0, 0.06]}>
          <Interactif onSelect={() => actions.colorer()} nom="Bleu de méthylène" rayon={0.04} halo={false} hauteurNom={0.14}>
            <FlaconCompteGouttes etiquette="Bleu de méthylène" teinte="#1d3f9c" />
          </Interactif>
        </group>
        <Decor />
        <Maquette m={m} actions={actions} ouvert={ouvert} surligne={surligne} />
      </SceneSVT>
      <div className="cm-stations" role="radiogroup" aria-label="Poste de travail">
        {[
          ['microscope', 'Microscope'],
          ['maquette', 'Maquettes'],
        ].map(([id, label]) => (
          <button key={id} type="button" role="radio" aria-checked={station === id} className={station === id ? 'is-on' : ''} data-station-choix={id} onClick={() => actions.station(id)}>
            {label}
          </button>
        ))}
      </div>
      <Observation store={store} actions={actions} />
    </div>
  );
}
