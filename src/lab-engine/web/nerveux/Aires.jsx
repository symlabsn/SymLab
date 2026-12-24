'use client';
// Aires du cerveau : maquette que l'on excite, que l'on abîme ou que l'on observe au travail ; l'élève répond.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ACTIVITES, AIRES } from '@/lab-engine/models/nerveux/modele';
import { matBois } from '../commun/marche';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Interactif, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { CENTRES, CerveauDetaille, couleurZone, surface } from '../svt3d/cerveau';
import { Habitant } from '../svt3d/habitants';
import { prises } from './noms';

const K = 1.62;
/** Place des noms autour du cerveau (unités du cerveau). */
const NOMS = { 'moteur-pied': [0.13, 0.5], 'moteur-main': [0.34, 0.42], 'moteur-visage': [0.5, 0.31], 'sensible-pied': [-0.16, 0.5], 'sensible-main': [-0.36, 0.42], 'sensible-visage': [-0.49, 0.31], vue: [-0.55, -0.12], ouie: [0.08, -0.38], parole: [0.5, -0.2], comprehension: [-0.33, -0.42] };
const centre = (id) => { const [x, y] = CENTRES[id]; return [x, y, surface(x, y)]; };
const COURT = { 'moteur-pied': 'bouger : pied', 'moteur-main': 'bouger : main', 'moteur-visage': 'bouger : visage', 'sensible-pied': 'sentir : pied', 'sensible-main': 'sentir : main', 'sensible-visage': 'sentir : visage', vue: 'voir', ouie: 'entendre', parole: 'parler', comprehension: 'comprendre les mots' };
/** Dit par l'élève : ce qui est entre guillemets dans l'effet, ou une courte description. */
const bulle = (m) => {
  if (m.outil === 'imagerie') return m.activite === 'repos' ? '' : { regarder: 'regarde le dessin', lire: 'lit un mot', ecouter: 'écoute', parler: '« Bonjour… »', lever: 'lève la main', toucher: '« C’est doux. »' }[m.activite];
  if (!m.aire) return '';
  if (m.outil === 'lesion') return { 'moteur-pied': 'le pied droit ne répond pas', 'moteur-main': 'la main droite ne répond pas', 'moteur-visage': 'la joue droite ne bouge pas', 'sensible-pied': '« Je ne sens rien au pied. »', 'sensible-main': '« Je ne sens rien à la main. »', 'sensible-visage': '« Je ne sens rien à la joue. »', vue: '« Je ne vois que la moitié. »', ouie: '« Le son est brouillé. »', parole: '« Bon… bon… »', comprehension: '« Quoi ? Quels mots ? »' }[m.aire];
  return AIRES[m.aire].choc.startsWith('«') ? AIRES[m.aire].choc : { 'moteur-pied': 'le pied se lève seul', 'moteur-main': 'la main se lève seule', 'moteur-visage': 'la bouche se crispe', parole: '« Bonj… »' }[m.aire];
};
function Electrode({ m }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const but = useMemo(() => {
    if (m.outil !== 'electrode' || !m.aire) return [0.55, 0.62, 0.6];
    const [x, y, z] = centre(m.aire);
    return [x * K, y * K, z * K + 0.01];
  }, [m.aire, m.outil]);
  useFrame((_, dt) => { const k = anime ? 1 - Math.exp(-Math.min(dt, 0.1) * 5) : 1; ref.current.position.lerp(new THREE.Vector3(...but), k); });
  return (
    <group ref={ref} position={but}>
      <group rotation={[1.15, 0, -0.35]}>
        <mesh position={[0, 0.16, 0]} material={inox()} castShadow><cylinderGeometry args={[0.007, 0.003, 0.32, 12]} /></mesh>
        <mesh position={[0, 0.5, 0]} castShadow><cylinderGeometry args={[0.03, 0.022, 0.4, 20]} /><meshStandardMaterial color="#1f6fe0" roughness={0.4} /></mesh>
      </group>
    </group>
  );
}
/** Nom d'une aire, relié à sa place par un trait fin. */
function Nom({ id }) {
  const [x, y, z] = centre(id);
  const [a, b] = NOMS[id];
  const g = useMemo(() => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x * K, y * K, z * K + 0.01), new THREE.Vector3(a * K, b * K, 0.3 * K)), 1, 0.006, 6), [x, y, z, a, b]);
  return <><mesh geometry={g}><meshBasicMaterial color={couleurZone(id)} toneMapped={false} /></mesh><Etiquette position={[a * K, b * K, 0.3 * K]}><span style={{ borderBottom: `3px solid ${couleurZone(id)}` }}>{COURT[id]}</span></Etiquette></>;
}
/** Écran d'imagerie : vue de côté, taches de couleur là où le cerveau travaille. */
function Imageur({ m }) {
  const aires = m.outil === 'imagerie' ? ACTIVITES[m.activite].aires : [];
  const t = useToile((c, l, h) => {
    c.fillStyle = '#07101c'; c.fillRect(0, 0, l, h);
    const X = (x) => l * 0.5 + x * l * 0.8; const Y = (y) => h * 0.47 - y * l * 0.8;
    c.fillStyle = '#26384f'; c.strokeStyle = '#5d7896'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(X(-0.47), Y(-0.06)); c.bezierCurveTo(X(-0.5), Y(0.2), X(-0.2), Y(0.36), X(0.05), Y(0.35)); c.bezierCurveTo(X(0.35), Y(0.34), X(0.54), Y(0.12), X(0.48), Y(-0.04)); c.bezierCurveTo(X(0.42), Y(-0.14), X(0.36), Y(-0.16), X(0.33), Y(-0.18)); c.bezierCurveTo(X(0.2), Y(-0.33), X(-0.1), Y(-0.28), X(-0.2), Y(-0.2)); c.bezierCurveTo(X(-0.4), Y(-0.22), X(-0.46), Y(-0.16), X(-0.47), Y(-0.06)); c.fill(); c.stroke();
    aires.forEach((a) => { const [x, y] = CENTRES[a]; const g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), l * 0.09); g.addColorStop(0, '#fff6b0'); g.addColorStop(0.4, '#ff9a1e'); g.addColorStop(1, 'rgba(214,40,20,0)'); c.fillStyle = g; c.beginPath(); c.arc(X(x), Y(y), l * 0.09, 0, 7); c.fill(); });
    c.fillStyle = '#d9e6f5'; c.textAlign = 'center'; c.font = `700 ${h * 0.082}px system-ui`; c.fillText(m.outil === 'imagerie' ? ACTIVITES[m.activite].nom : 'Imagerie en attente', l / 2, h * 0.94, l * 0.94);
  }, `img${aires}${m.outil}${m.activite}`, 768, 512);
  return (
    <group>
      <mesh position={[0, 1.12, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[1.32, 0.92, 0.06]} /></mesh>
      <mesh position={[0, 1.12, 0.033]}><planeGeometry args={[1.25, 0.85]} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
      <mesh position={[0, 0.16, -0.02]} material={inox()} castShadow><cylinderGeometry args={[0.035, 0.035, 1.1, 16]} /></mesh>
      <mesh position={[0, -0.39, 0]} material={plastiqueNoir()} castShadow><boxGeometry args={[0.6, 0.05, 0.36]} /></mesh>
    </group>
  );
}
export function PosteCerveau({ m, r, actions, sel }) {
  const I = prises(actions, sel);
  const force = Object.fromEntries([...m.reperees.map((a) => [a, 0.42]), ...(m.outil === 'lesion' ? [] : r.aires.map((a) => [a, 1]))]);
  const bouge = m.outil === 'imagerie' ? (m.activite === 'lever' ? 'mainLevee' : 'debout') : m.outil === 'electrode' ? { 'moteur-main': 'mainLevee', 'moteur-pied': 'piedLeve' }[m.aire] ?? 'debout' : 'debout';
  const dit = bulle(m);
  const noms = [...new Set([...m.reperees, ...r.aires])];
  return (
    <>
      <Laboratoire table={[14, 6.8]} soleil={[-0.3, 0.8, 0.6]} etendueOmbres={4} />
      <Interactif {...I('maquette-cerveau', { rayon: 0.9, hauteurNom: 0.85, position: [-0.6, 1.2, 0.1] })}>
        <CerveauDetaille scale={K} aires={force} abimee={m.outil === 'lesion' ? m.aire : null} onZone={(id) => actions.zone(id)} />
        <Electrode m={m} />
        {noms.map((id) => <Nom key={id} id={id} />)}
      </Interactif>
      <mesh position={[-0.84, 0.12, 0.1]} material={matBois('#7a5232')} castShadow receiveShadow><cylinderGeometry args={[0.42, 0.48, 0.08, 40]} /></mesh>
      <mesh position={[-0.84, 0.27, 0.1]} material={inox()} castShadow><cylinderGeometry args={[0.03, 0.03, 0.3, 14]} /></mesh>
      <Interactif nom="Élève" halo={false} hauteurNom={2.05} position={[1.25, 0, 0.1]} onSelect={() => actions.voir('maquette-cerveau')}>
        <group rotation={[0, -Math.PI / 2 + 0.22, 0]} scale={1.36}><Habitant qui="enfant" allure={1} pose={bouge} detail="proche" /></group>
        {dit && <Etiquette position={[-0.05, 1.86, 0.1]}>{dit}</Etiquette>}
      </Interactif>
      <Interactif {...I('imageur-cerveau', { rayon: 0.6, hauteurNom: 1.7, position: [0.62, 0, -1.25], rotation: [0, -0.1, 0] })}><group scale={1.2} position={[0, 0.5, 0]}><Imageur m={m} /></group></Interactif>
    </>
  );
}
