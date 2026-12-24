'use client';
// Atelier d'impression au pochoir dans une cour : on déplace vraiment le pochoir (glisser, pivoter,
// retourner) et l'encre laisse l'image de la figure sur la toile.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { BEC, PHI1, composee, fermee, mouvement, paire, pointMotif, reussi } from '@/lab-engine/models/pagne/modele';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { Trait, Vecteur } from '../commun/mesures';
import { CIEL_CLAIR, Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { MurEnceinte } from '../svt3d/objets';
import { Bassines, Broche, CASE, Encres, Motif, Pochoir, Regle, Sechoir, TableToile, auSol } from './Atelier';

const HT = 0.9;
const PLAN = planHorizontal(HT);
const V = (p, y = 0.02) => {
  const [x, z] = auSol(p);
  return [x, y, z];
};
const TEINTES = ['bleu', 'orange', 'vert', 'violet', 'biais'];
/** Arc de cercle au sol, de l'angle `de` à l'angle `a` (degrés), autour de `c`. */
function Arc({ c, r, de, a, couleur }) {
  const [x, z] = auSol(c);
  const [i, j] = [Math.min(de, a), Math.max(de, a)];
  return (
    <mesh position={[x, 0.014, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[(r - 0.05) * CASE, (r + 0.05) * CASE, 64, 1, (i * Math.PI) / 180, ((j - i) * Math.PI) / 180]} />
      <meshBasicMaterial color={couleur} toneMapped={false} side={THREE.DoubleSide} />
    </mesh>
  );
}
const Poignee = ({ p, onGlisse, onTouche }) => (
  <Glisser plan={PLAN} position={V(p, 0)} onGlisse={(q) => onGlisse([q.x / CASE, -q.z / CASE])} onTouche={onTouche}>
    <mesh position={[0, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.032, 0.048, 32]} />
      <meshBasicMaterial color="#ffb21c" toneMapped={false} side={THREE.DoubleSide} />
    </mesh>
    <mesh visible={false}>
      <cylinderGeometry args={[0.085, 0.085, 0.1, 10]} />
    </mesh>
  </Glisser>
);
const cadrage = (aspect) => {
  const d = Math.max(1, 1.02 / aspect);
  return { position: [0, HT + 2.6 * d, 2.05 * d], cible: [0, HT, -0.34] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const voir = (id) => () => actions.voir(id);
  const fs = r.figures;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mvt = useMemo(() => mouvement(m), [m.n, m.mode]);
  const ok = reussi(m);
  const A = pointMotif(fs[0].pose, BEC);
  const encre = m.mode === 'trouver' ? TEINTES[m.enigme] : 'bleu';
  const dernier = fs[fs.length - 1];
  const axes = m.mode === 'deux' ? paire(m) : [];
  const teinte = { depart: encre, cible: encre, etape: 'pale', image: m.mode === 'rosace' ? 'bleu' : 'vert', essai: ok ? 'juste' : 'essai' };
  const A2 = m.mode === 'deux' && m.etapes === 2 ? pointMotif(fs[2].pose, BEC) : null;
  const angleDe = (p) => (Math.atan2(p[1], p[0]) * 180) / Math.PI;
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Atelier d’impression au pochoir avec une toile quadrillée" controles={{ min: 0.7, max: 14, polaire: 1.45 }} fov={40}>
      <Exterieur soleil={[-0.45, 0.85, 0.5]} etendueOmbres={4.2} cible={[0, 0.6, -0.4]} brume={[30, 120]} ciel={CIEL_CLAIR} />
      <group position={[0, HT, 0]}>
        <Interactif nom="Toile de coton" hauteurNom={0.25} halo={false} actif={sel === 'toile-coton'} onSelect={voir('toile-coton')}>
          <TableToile />
        </Interactif>
        <Interactif nom="Encres textiles" hauteurNom={0.3} halo={false} actif={sel === 'encre-textile'} onSelect={voir('encre-textile')}>
          <Encres />
        </Interactif>
        {fs.map((f, i) => (
          <Motif key={`${m.mode}${m.config}${m.enigme}${i}${f.genre}`} pose={f.pose} encre={teinte[f.genre]} opacite={f.genre === 'essai' ? 0.6 : f.genre === 'etape' ? 0.75 : 0.94} y={0.003 + i * 0.0006} attendre={f === dernier && mvt ? m.n : null} />
        ))}
        <Interactif nom="Pochoir" hauteurNom={0.3} halo={false} actif={sel === 'pochoir'} onSelect={voir('pochoir')}>
          <Pochoir mvt={mvt} cle={m.n} />
        </Interactif>

        {m.mode !== 'rosace' && <Etiquette position={V(A, 0.05)} variante="fg-mesure">A</Etiquette>}
        {fs[1] && m.mode !== 'rosace' && <Etiquette position={V(pointMotif(fs[1].pose, BEC), 0.05)} variante="fg-mesure">A′</Etiquette>}
        {A2 && <Etiquette position={V(A2, 0.05)} variante="fg-aire">A″</Etiquette>}

        {m.mode === 'trouver' && (
          <>
            {m.type === 'translation' && (
              <>
                <Vecteur a={auSol(A)} b={auSol([A[0] + m.u[0], A[1] + m.u[1]])} couleur="#c0271c" r={0.007} y={0.02} />
                <Poignee p={[A[0] + m.u[0], A[1] + m.u[1]]} onGlisse={(p) => actions.regler({ u: [p[0] - A[0], p[1] - A[1]] })} />
              </>
            )}
            {m.type === 'symetrie' && <Interactif nom="Règle" hauteurNom={0.2} halo={false} actif={sel === 'regles-axes'} onSelect={voir('regles-axes')}><Regle c={m.c} phi={m.phi} l={18} /></Interactif>}
            {m.type !== 'translation' && m.type !== 'symetrie' && <Broche c={m.c} />}
            {m.type !== 'translation' && <Poignee p={m.c} onGlisse={(c) => actions.regler({ c })} onTouche={voir(m.type === 'symetrie' ? 'regles-axes' : 'broche-centre')} />}
            {(m.type === 'rotation' || m.type === 'centrale') && (() => {
              const d = [A[0] - m.c[0], A[1] - m.c[1]];
              const [R, de] = [Math.hypot(...d), angleDe(d)];
              const g = m.type === 'centrale' ? 180 : m.angle;
              const b = [m.c[0] + R * Math.cos(((de + g) * Math.PI) / 180), m.c[1] + R * Math.sin(((de + g) * Math.PI) / 180)];
              return R > 0.3 ? (
                <>
                  <Trait a={V(m.c, 0.014)} b={V(A, 0.014)} r={0.003} couleur="#c0271c" tirets={0.05} />
                  <Trait a={V(m.c, 0.014)} b={V(b, 0.014)} r={0.003} couleur="#c0271c" tirets={0.05} />
                  <Arc c={m.c} r={Math.min(1.2, R)} de={de} a={de + g} couleur="#c0271c" />
                </>
              ) : null;
            })()}
            {ok && <Etiquette position={V(fs[1].pose.p, 0.32)} variante="fg-aire">Superposition exacte</Etiquette>}
          </>
        )}
        {m.mode === 'deux' && (
          <>
            {m.config !== 'centres' && axes.map((t, i) => (
              <Interactif key={i} nom={`Axe (D${i ? '′' : ''})`} hauteurNom={0.2} halo={false} actif={sel === 'regles-axes'} onSelect={voir('regles-axes')}>
                <Regle c={t.c} phi={t.phi} couleur={i ? '#c4793a' : '#d9b441'} l={10.6} />
                <Etiquette position={V([t.c[0] + 5.3 * Math.cos((t.phi * Math.PI) / 180) * (Math.abs(Math.sin((t.phi * Math.PI) / 180)) > 0.5 ? 1 : 0.95), Math.min(4.9, t.c[1] + 5.3 * Math.sin((t.phi * Math.PI) / 180))], 0.05)}>(D{i ? '′' : ''})</Etiquette>
              </Interactif>
            ))}
            {m.config === 'centres' && axes.map((t, i) => (
              <group key={i}>
                <Broche c={t.c} couleur={i ? '#1553c1' : '#c0271c'} />
                <Etiquette position={V([t.c[0], t.c[1] - 0.55], 0.03)}>{'PR'[i]}</Etiquette>
              </group>
            ))}
            {m.config !== 'secants' && <Vecteur a={auSol([-2, -4.2])} b={auSol([-2 + m.ecart, -4.2])} couleur="#7a4a9e" r={0.005} y={0.016} />}
            {m.config !== 'secants' && <Etiquette position={V([-2 + m.ecart / 2, -3.75], 0.03)}>{fr(m.ecart)} cases</Etiquette>}
            {m.config === 'secants' && <Arc c={[0, 0]} r={1.5} de={PHI1 - m.theta} a={PHI1} couleur="#7a4a9e" />}
            {m.config === 'secants' && <Etiquette position={V([2.1 * Math.cos(((PHI1 - m.theta / 2) * Math.PI) / 180), 2.1 * Math.sin(((PHI1 - m.theta / 2) * Math.PI) / 180)], 0.03)}>{fr(m.theta)}°</Etiquette>}
            {A2 && m.config !== 'secants' && <Vecteur a={auSol(A)} b={auSol(A2)} couleur="#1f9a55" r={0.007} y={0.02} />}
            {A2 && m.config === 'secants' && (
              <>
                <Trait a={V([0, 0], 0.016)} b={V(A, 0.016)} r={0.004} couleur="#1f9a55" />
                <Trait a={V([0, 0], 0.016)} b={V(A2, 0.016)} r={0.004} couleur="#1f9a55" />
                <Arc c={[0, 0]} r={2.7} de={angleDe(A) - 2 * m.theta} a={angleDe(A)} couleur="#1f9a55" />
              </>
            )}
            {m.trouve && <Etiquette position={m.config === 'secants' ? V([3.2 * Math.cos(((angleDe(A) - m.theta) * Math.PI) / 180), 3.2 * Math.sin(((angleDe(A) - m.theta) * Math.PI) / 180)], 0.08) : V([(A[0] + A2[0]) / 2, A[1] + 1.1], 0.03)} variante="fg-aire">{composee(m).type === 'translation' ? `translation : ${fr(2 * m.ecart)} cases` : m.theta === 90 ? 'symétrie de centre I' : `rotation : ${fr(2 * m.theta)}°`}</Etiquette>}
            {m.config === 'secants' && <Etiquette position={V([0.35, -0.4], 0.03)}>I</Etiquette>}
          </>
        )}
        {m.mode === 'rosace' && (
          <>
            <Broche c={[0, 0]} />
            <Arc c={[0, 0]} r={1.5} de={0} a={m.alpha} couleur="#7a4a9e" />
            <Etiquette position={V([2.05 * Math.cos((m.alpha * Math.PI) / 360), 2.05 * Math.sin((m.alpha * Math.PI) / 360)], 0.03)}>{fr(m.alpha)}°</Etiquette>
            {fermee(m) && <Etiquette position={V([0, -4.7], 0.03)} variante="fg-aire">Rosace fermée : {m.copies} × {fr(m.alpha)}° = {fr(m.copies * m.alpha)}°</Etiquette>}
          </>
        )}
      </group>

      <Habitant qui="femme" allure={1} pose="debout" position={[-0.45, 0, -1.62]} rotation={[0, -Math.PI / 2, 0]} />
      <Habitant qui="enfant" allure={2} pose="debout" position={[0.62, 0, -1.55]} rotation={[0, -Math.PI / 2 - 0.25, 0]} />
      <Sechoir position={[0.2, 0, -3.7]} />
      <Bassines position={[-2.5, 0, -1.7]} />
      <MurEnceinte longueur={18} position={[0, 0, -6.2]} couleur="#e2b48a" />
      <Neem position={[5.2, 0, -5]} graine={7} scale={1.05} />
    </SceneSVT>
  );
}
