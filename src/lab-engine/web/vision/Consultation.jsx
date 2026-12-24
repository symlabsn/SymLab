'use client';
// Consultation : un patient, ce qu'il voit, son œil ouvert et les verres d'essai.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DEFAUTS, PATIENTS } from '@/lab-engine/models/vision/modele';
import { useSuivi } from '../cadre/pieces';
import { une } from '../commun/mesures';
import { Tablette } from '../lentilles/Banc';
import { CRISTALLIN, OeilCoupe } from '../optique/OeilCoupe';
import { VerreLentille } from '../optique/Projection';
import { Pied } from '../optique/Rail';
import { inox } from '../paillasse/verres';
import { Etiquette, Interactif, Laboratoire } from '../svt3d/Ambiance';
import { Habitant, yeuxDe } from '../svt3d/habitants';
import { Foyer, Rayons } from './Accommodation';
import { VueNette } from './images';
import { prises } from './noms';

const nb = (x, d = 1) => Number(x.toFixed(d)).toLocaleString('fr-FR').replace('-', '−');
const CORPS = { binta: ['enfant', 2, 1], awa: ['enfant', 5, 3], ibou: ['homme', 1, 0], modou: ['homme', 2, 2], fatou: ['femme', 3, 1], mystere: ['femme', 0, 4] };
const TEINTE = { convergent: '#1f7a45', divergent: '#b23a24', cylindrique: '#6a3fa0' };
/** Lunettes posées sur le nez, dans le repère de repos du corps. */
function Lunettes({ qui, verre }) {
  const { centre: [x, y, z], rayon } = yeuxDe(qui);
  const X = x + rayon * 1.9;
  const r = Math.min(z * 0.86, rayon * 2.1);
  const m = une(`lun-${verre}`, () => new THREE.MeshStandardMaterial({ color: verre === 'aucun' ? '#22262c' : TEINTE[verre], roughness: 0.3, metalness: 0.4 }));
  const t = r * 0.1;
  return (
    <group>
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh position={[X, y, z * s]} rotation={[0, Math.PI / 2, 0]} material={m} castShadow><torusGeometry args={[r, t, 12, 40]} /></mesh>
          <mesh position={[X, y, z * s]} rotation={[0, Math.PI / 2, 0]} renderOrder={6}><circleGeometry args={[r, 32]} /><meshPhysicalMaterial color="#e2f2ff" transparent opacity={0.16} roughness={0.02} clearcoat={1} envMapIntensity={2} side={THREE.DoubleSide} depthWrite={false} /></mesh>
          <mesh position={[X - rayon * 3.6, y + r * 0.35, (z + r) * s * 1.02]} material={m}><boxGeometry args={[rayon * 7.4, t * 1.6, t * 1.3]} /></mesh>
        </group>
      ))}
      <mesh position={[X, y + r * 0.35, 0]} material={m}><boxGeometry args={[t * 1.4, t * 1.6, Math.max(0.004, 2 * (z - r))]} /></mesh>
    </group>
  );
}
/** Verre cylindrique : bombé dans un seul sens. */
const cylindre = () => une('vi-cylindre', () => { const g = new THREE.CylinderGeometry(0.75, 0.75, 0.9, 40, 1, true, -0.62, 1.24); g.rotateY(-Math.PI / 2); g.translate(0.61, 0, 0); return g; });
function Verre({ type, force, taille = 1 }) {
  if (type === 'aucun') return null;
  if (type === 'cylindrique') return <group scale={taille}><mesh geometry={cylindre()} renderOrder={6}><meshPhysicalMaterial color="#dcd0f4" transparent opacity={0.4} roughness={0.03} clearcoat={1} envMapIntensity={2.4} side={THREE.DoubleSide} depthWrite={false} /></mesh></group>;
  const c = type === 'convergent';
  return <group rotation={[0, Math.PI / 2, 0]} scale={taille}><VerreLentille key={`${type}${force}`} rayon={0.46} centre={c ? 0.05 + 0.045 * force : 0.03} bord={c ? 0.02 : 0.05 + 0.04 * force} /></group>;
}
const C = [0.32, 1.2, 0.5];
const R = 0.98;
const XV = -1.05;
export function PosteConsultation({ m, r, actions, sel }) {
  const I = prises(actions, sel);
  const p = PATIENTS[m.patient];
  const v = r.vue;
  const [qui, allure, teint] = CORPS[m.patient];
  const h = { enfant: 1.26, femme: 1.66, homme: 1.76 }[qui];
  const oeil = useRef();
  const long = 1 + (p.trop > 0 ? 0.055 : 0.04) * p.trop;
  useSuivi(long, (k) => oeil.current?.scale.set(R * k, R, R), 4);
  // Le visage est à la même hauteur pour tous : le bureau cache le bas du corps.
  const S = { enfant: 3.3, femme: 2.75, homme: 2.65 }[qui];
  const y0 = 2.72 - h * 0.92 * S;
  const lunettes = useMemo(() => (m.verre === 'aucun' ? null : { tete: <Lunettes qui={qui} verre={m.verre} /> }), [qui, m.verre]);
  const dx = (long - 1) * R * 0.9;
  const loin = m.test !== 'pres';
  const VERRES = [['convergent', 1.55], ['divergent', 2], ['cylindrique', 1]];
  return (
    <>
      <Laboratoire table={[16, 7]} soleil={[-0.35, 0.85, 0.5]} etendueOmbres={4.5} />
      <Interactif {...I('patient-vue', { rayon: 0.7, hauteurNom: 3.4, position: [2.0, 0, -1.25] })}>
        <group position={[0, y0, 0]} rotation={[0, Math.PI + 0.7, 0]} scale={S}>
          <Habitant key={m.patient} qui={qui} allure={allure} teint={teint} pose="debout" detail="proche" surOs={lunettes} />
        </group>
      </Interactif>
      <Etiquette position={[1.9, 1.85, -0.3]}>{`${p.nom}, ${p.age} ans`}</Etiquette>
      <Interactif {...I('oeil-coupe', { rayon: R, hauteurNom: 2.4, position: [C[0], 0, C[2]] })}>
        <group ref={oeil} position={[0, C[1], 0]} scale={R}><OeilCoupe effort={Math.min(1, v.effort / 10)} pupille={0.17} muscles={false} /></group>
        <Pied z={-0.3} h={C[1] - R + 0.1} r={0.42} />
      </Interactif>
      <Rayons C={[C[0] + (long - 1) * R * CRISTALLIN, C[1], C[2]]} R={R} xo={loin ? -2.75 : -2.2} parallele={loin} ecart={v.net ? 0 : v.deux ? v.horizontal : v.pire} haut={0.22} verre={m.verre === 'aucun' ? null : XV} dv={(m.verre === 'convergent' ? -0.05 : m.verre === 'divergent' ? 0.05 : 0) * m.force} plan={v.deux ? 1 : 0} couleur={v.deux ? '#39c2ff' : '#ffd23a'} />
      {v.deux && <Rayons C={[C[0] + (long - 1) * R * CRISTALLIN, C[1], C[2]]} R={R} xo={-2.75} parallele ecart={v.vertical} haut={0.22} verre={m.verre === 'aucun' ? null : XV} />}
      <Foyer C={C} R={R} ecart={v.net ? 0 : v.pire} dx={dx} />
      {!loin && (
        <group position={[-2.25, C[1], C[2]]} rotation={[0, Math.PI / 2 - 0.5, 0]}>
          <mesh castShadow><boxGeometry args={[0.44, 0.8, 0.045]} /><meshStandardMaterial color="#14181f" roughness={0.3} /></mesh>
          <mesh position={[0, 0, 0.0235]}><planeGeometry args={[0.4, 0.74]} /><meshBasicMaterial color="#cfe4fb" toneMapped={false} /></mesh>
        </group>
      )}
      {/* Verre d'essai devant l'œil. */}
      <group position={[XV, 0, C[2]]}>
        <mesh position={[0, 0.05, 0]} material={inox()} castShadow receiveShadow><cylinderGeometry args={[0.28, 0.32, 0.09, 32]} /></mesh>
        <mesh position={[0, 0.42, 0]} material={inox()} castShadow><cylinderGeometry args={[0.028, 0.028, 0.74, 14]} /></mesh>
        <group position={[0, C[1], 0]}>
          <mesh rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[0.46, 0.035, 14, 52]} /><meshStandardMaterial color={TEINTE[m.verre] ?? '#8a93a0'} roughness={0.35} metalness={0.5} /></mesh>
          <Verre type={m.verre} force={m.force} />
        </group>
      </group>
      <Etiquette position={[XV, C[1] + 0.68, C[2]]} variante="fg-mesure">{m.verre === 'aucun' ? 'sans verre' : `${m.verre}, ${nb(m.force)} δ`}</Etiquette>
      <Interactif {...I('verres-correcteurs', { rayon: 0.6, hauteurNom: 0.6, position: [-0.55, 0, 1.55] })}>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow><boxGeometry args={[1.95, 0.14, 0.66]} /><meshStandardMaterial color="#3a2415" roughness={0.5} /></mesh>
        <mesh position={[0, 0.142, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.85, 0.56]} /><meshStandardMaterial color="#5c1f2b" roughness={1} /></mesh>
        {VERRES.map(([t, f], i) => (
          <group key={t} position={[(i - 1) * 0.6, 0.34, 0]} rotation={[0, -Math.PI / 2 + 0.35, 0.35]} scale={0.5} onClick={(e) => { e.stopPropagation(); actions.verre(t); }}>
            {t !== m.verre && <><Verre type={t} force={f} /><mesh rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[0.47, 0.04, 12, 44]} /><meshStandardMaterial color={TEINTE[t]} roughness={0.35} metalness={0.5} /></mesh></>}
          </group>
        ))}
      </Interactif>
      <Interactif {...I('vue-patient', { rayon: 1, hauteurNom: 1.05, position: [-0.75, 3.05, -1.3] })}>
        <Tablette l={2.65} h={1.66} titre={`Ce que voit ${p.nom}`} rotation={[0, 0.1, 0]}>
          <VueNette l={2.65} h={1.66} quoi={{ loin: 'tableau', pres: 'message', cadran: 'cadran' }[m.test]} ex={v.net ? 0 : v.horizontal} ey={v.net ? 0 : v.vertical} />
        </Tablette>
      </Interactif>
      {r.avisJuste && <Etiquette position={[C[0], 2.34, C[2]]} variante="fg-aire">{DEFAUTS[p.defaut].nom.toLowerCase()}</Etiquette>}
    </>
  );
}
