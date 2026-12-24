'use client';
// Poste « Charrette » : un cheval attelé tire des sacs de mil sur du goudron, de la latérite ou du sable.
import { useMemo } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { une } from '../commun/mesures';
import { matBois } from '../commun/marche';
import { TEINTES, VecteurForce } from '../forces/Vecteurs';
import { useToile } from '../paillasse/verres';
import { Etiquette, Exterieur, Interactif } from '../svt3d/Ambiance';
import { fbm3 } from '../svt3d/bruit';
import { Baobab, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Cheval } from '../svt3d/locomotion';
import { Roue } from '../svt3d/vehicules';
import { Maison } from '../svt3d/village';
import { Afficheur, Defilant, SolDefilant, useFilm } from './Defile';

const cuir = () => une('cuir', () => new THREE.MeshStandardMaterial({ color: '#5a3320', roughness: 0.6 }));
/** Sac plein couché : coussin aux coins cousus. */
const geoSacCouche = () =>
  une('sac-couche', () => {
    const g = new THREE.BoxGeometry(0.7, 0.22, 0.46, 18, 6, 12);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i) / 0.35, p.getY(i) / 0.11, p.getZ(i) / 0.23];
      const c = (t) => Math.sqrt(Math.max(0, 1 - Math.abs(t) ** 5));
      const e = c(x) * c(z);
      const b = fbm3(x * 1.7, y * 1.4, z * 1.7, 3) * 0.12;
      p.setXYZ(i, p.getX(i) * (1 - 0.05 * z * z), p.getY(i) * (0.12 + 0.95 * e + b), p.getZ(i) * (1 - 0.06 * x * x));
    }
    g.computeVertexNormals();
    return g;
  });
function Sacs({ n }) {
  const map = useToile((g, l, h) => {
    g.fillStyle = '#d3bd92';
    g.fillRect(0, 0, l, h);
    g.strokeStyle = 'rgba(110,84,45,.28)';
    g.lineWidth = 1;
    for (let i = 0; i < l; i += 4) g.strokeRect(i, -1, 2, h + 2);
    for (let i = 0; i < h; i += 4) g.strokeRect(-1, i, l + 2, 2);
    g.fillStyle = '#1c5c3c';
    g.fillRect(0, h * 0.12, l, h * 0.07);
    g.fillRect(0, h * 0.81, l, h * 0.07);
    g.font = `800 ${h * 0.3}px system-ui`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('MIL 50 kg', l / 2, h * 0.5);
  }, 'mil', 384, 256);
  return Array.from({ length: n }, (_, k) => {
    const etage = Math.floor(k / 6);
    const i = k % 6;
    return (
      <mesh key={k} geometry={geoSacCouche()} position={[-0.72 + (i % 3) * 0.7 + (etage % 2) * 0.05, 0.12 + etage * 0.2, (i < 3 ? 1 : -1) * 0.27]} rotation={[0, Math.sin(k * 5.1) * 0.06, 0]} castShadow receiveShadow>
        <meshStandardMaterial map={map} roughness={0.95} />
      </mesh>
    );
  });
}
function Barre({ de, a, r = 0.035, mat }) {
  const { p, q, l } = useMemo(() => {
    const A = new THREE.Vector3(...de);
    const B = new THREE.Vector3(...a);
    const v = B.clone().sub(A);
    return { p: A.clone().add(B).multiplyScalar(0.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()), l: v.length() };
  }, [de, a]);
  return (
    <mesh position={p} quaternion={q} material={mat} castShadow>
      <cylinderGeometry args={[r * 0.85, r, l, 12]} />
    </mesh>
  );
}
const X = -1.35;
function Plateforme({ avance, charge }) {
  return (
    <group position={[X, 0, 0]}>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[0, 0.8, -0.57 + i * 0.19]} material={matBois(i % 2 ? 'clair' : 'gris')} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.045, 0.18]} />
        </mesh>
      ))}
      {[-0.8, 0, 0.8].map((x) => (
        <mesh key={x} position={[x, 0.75, 0]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[0.09, 0.07, 1.3]} />
        </mesh>
      ))}
      <mesh position={[0, 0.395, 0]} rotation={[Math.PI / 2, 0, 0]} material={cuir()}>
        <cylinderGeometry args={[0.04, 0.04, 1.5, 14]} />
      </mesh>
      {[-0.42, 0.42].map((z) => (
        <mesh key={z} position={[0, 0.58, z]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[0.16, 0.32, 0.08]} />
        </mesh>
      ))}
      {[-1, 1].flatMap((s) => [
        <mesh key={`r${s}`} position={[-0.1, 1.0, s * 0.68]} material={matBois('clair')} castShadow>
          <boxGeometry args={[2.0, 0.09, 0.035]} />
        </mesh>,
        ...[-0.95, -0.1, 0.75].map((x) => (
          <mesh key={`${s}${x}`} position={[x, 0.92, s * 0.68]} material={matBois('fonce')} castShadow>
            <boxGeometry args={[0.06, 0.26, 0.05]} />
          </mesh>
        )),
      ])}
      <Roue avance={avance} position={[0, 0.395, 0.84]} />
      <Roue avance={avance} position={[0, 0.395, -0.84]} />
      <group position={[-0.1, 0.82, 0]}>
        <Sacs n={Math.round(charge / 50)} />
      </group>
    </group>
  );
}
/** Longueur utile du film : court pour les petits trajets, jamais plus de 8 s. */
const duree = (r) => Math.min(8, Math.max(4, r.t / 25));
/** Échelle : 1 m de flèche pour 380 N. */
const N = 1 / 380;
export function PosteCharrette({ m, r, actions, sel, vecteurs }) {
  const { film, actif } = useFilm(m, r, duree(r));
  // Distance défilée, au format attendu par les roues.
  const avance = useMemo(() => ({ get current() { return film.current.avance; } }), [film]);
  const trot = m.vitesse >= 3;
  const bloque = m.lance && r.limite;
  return (
    <>
      <Exterieur soleil={une('soleil-char', () => [-0.45, 0.66, 0.6])} etendueOmbres={7} solVisible={false} brume={une('brume-char', () => [34, 105])} />
      <SolDefilant film={film} type="savane" />
      <Interactif nom="Piste" rayon={0.2} halo={false} hauteurNom={0.3} actif={sel === 'pistes-roulage'} onSelect={() => actions.pisteSuivante()}>
        <SolDefilant film={film} type={m.piste} l={90} p={4} tuile={m.piste === 'goudron' ? 1.6 : 2.6} y={0.015} teinte={m.piste === 'laterite' ? '#f3c3a4' : '#ffffff'} />
      </Interactif>
      {m.piste === 'goudron' && (
        <Defilant film={film} pas={3.2} n={9}>
          {() => (
            <mesh position={[0, 0.02, 1.45]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[1.5, 0.11]} />
              <meshStandardMaterial color="#ece8da" roughness={0.8} />
            </mesh>
          )}
        </Defilant>
      )}
      <Defilant film={film} pas={11} n={4}>
        {(i) => (
          <>
            {i % 2 ? <Baobab graine={i + 3} position={[0, 0, -11]} scale={1.1} /> : <Neem position={[1, 0, -6]} scale={1.25} />}
            {i === 1 && <Maison n={1} position={[5, 0, -7.5]} />}
            {i === 3 && <Maison n={2} position={[4.6, 0, -8]} />}
          </>
        )}
      </Defilant>
      <group>
        <Interactif nom="Cheval et charrette" rayon={0.3} halo={false} hauteurNom={2.5} actif={sel === 'charrette-cheval'} onSelect={() => actions.lancer('charrette-cheval')}>
          <Cheval position={[1.5, 0, 0]} allure={actif ? (trot ? 'trot' : 'pas') : null} vitesse={actif ? m.vitesse : 0} cadence={trot ? (m.vitesse / 3.9) * 1.4 : (m.vitesse / 1.75) * 0.95} />
          {/* harnais : collier, sangle, brancards */}
          <mesh position={[2.02, 1.2, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.72, 1.12, 1]} material={cuir()} castShadow>
            <torusGeometry args={[0.35, 0.055, 14, 36]} />
          </mesh>
          {[-1, 1].map((s) => (
            <Barre key={s} de={une(`br0${s}`, () => [-0.25, 0.8, s * 0.42])} a={une(`br1${s}`, () => [2.15, 1.02, s * 0.37])} mat={matBois('clair')} />
          ))}
        </Interactif>
        <Interactif nom="Sacs de mil" rayon={0.3} halo={false} hauteurNom={2} actif={sel === 'sacs-mil'} onSelect={() => actions.sacSuivant()}>
          <Plateforme avance={avance} charge={m.charge} />
        </Interactif>
        <Habitant qui="homme" allure={3} pose="conduire" position={[-0.66, 0.5, 0]} />
        <Interactif nom="Tableau de mesures" rayon={0.2} halo={false} hauteurNom={0.4} position={[X - 0.05, 0.98, 0.76]} actif={sel === 'tableau-mesures'} onSelect={() => actions.voir('tableau-mesures')}>
          <Afficheur film={film} titre={bloque ? 'TROP LOURD OU TROP VITE' : `CHARGE ${m.charge} kg`} texte={(f) => [['distance', `${fr(f.d)} m`], ['durée', `${fr(f.t)} s`], ['traction', `${fr(r.F)} N`]]} l={1.05} h={0.44} />
        </Interactif>
      </group>
      {vecteurs && (
        <>
          <VecteurForce de={[-0.22, 0.86, 0.5]} d={une('dc', () => [1, 0, 0])} l={r.F * N} couleur={TEINTES.F} nom="F" valeur={`${fr(r.F)} N`} cote={0.35} dy={0.22} />
          {!r.limite && <VecteurForce de={[X, 0.05, 1.0]} d={une('df', () => [-1, 0, 0])} l={r.F * N} couleur={TEINTES.f} nom="f" valeur={`${fr(r.F)} N`} cote={-0.1} dy={0.2} />}
          <VecteurForce de={[0.2, 0.05, 1.6]} d={une('dc', () => [1, 0, 0])} l={1.8} couleur="#0e7490" r={0.028} />
          <Etiquette position={[1.1, 0.05, 1.95]} variante="fg-mesure">{`déplacement : ${m.distance} m à ${fr(m.vitesse, 1)} m/s`}</Etiquette>
        </>
      )}
    </>
  );
}
