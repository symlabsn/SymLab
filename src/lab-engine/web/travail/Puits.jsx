'use client';
// Poste « Puits » : coupe du terrain et du puits ; l'eau remonte à la main, au treuil ou par une pompe solaire.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { une } from '../commun/mesures';
import { matBois } from '../commun/marche';
import { PanneauSolaire, Seau } from '../commun/eau-village';
import { TEINTES, VecteurForce } from '../forces/Vecteurs';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Exterieur, Interactif } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { enduit, repeter, sol } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { Afficheur, useFilm } from './Defile';

/** Hauteur dessinée (unités) pour un mètre de profondeur. */
export const K = 0.13;
const RP = 0.62;
const FOND = 9;
/** Couches du terrain, de haut en bas : [haut, bas, texture, teinte]. */
const COUCHES = [[0, -0.32, 'terreau', '#e7c9a4'], [-0.32, -1.5, 'sable', '#ffffff'], [-1.5, -2.5, 'laterite', '#e8b495'], [-2.5, -FOND, 'argile', '#e2cfae']];
const matCouche = (t, c) => une(`couche-${t}`, () => new THREE.MeshStandardMaterial({ ...repeter(sol(t), 1, 1), color: c, roughness: 1 }));
/** Rectangle du plan de coupe, texture à l'échelle du terrain. */
function Pan({ x0, x1, y0, y1, t, c }) {
  const g = useMemo(() => {
    const g = new THREE.PlaneGeometry(x1 - x0, y0 - y1);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
    const [p, uv] = [g.attributes.position, g.attributes.uv];
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2.6, p.getY(i) / 2.6);
    return g;
  }, [x0, x1, y0, y1]);
  useEffect(() => () => g.dispose(), [g]);
  return <mesh geometry={g} material={matCouche(t, c)} receiveShadow />;
}
function Terrain({ fond }) {
  const eau = fond + 0.55;
  return (
    <group>
      {COUCHES.map(([y0, y1, t, c]) => (
        <group key={t}>
          <Pan x0={-12} x1={-RP - 0.1} y0={y0} y1={y1} t={t} c={c} />
          <Pan x0={RP + 0.1} x1={12} y0={y0} y1={y1} t={t} c={c} />
          {y1 < fond && <Pan x0={-RP - 0.1} x1={RP + 0.1} y0={Math.min(y0, fond)} y1={y1} t={t} c={c} />}
        </group>
      ))}
      {/* nappe : terrain mouillé sous le niveau de l'eau */}
      {[[-12, -RP - 0.1], [RP + 0.1, 12]].map(([a, b]) => (
        <mesh key={a} position={[(a + b) / 2, eau - 1.9, 0.004]}>
          <planeGeometry args={[b - a, 3.8]} />
          <meshBasicMaterial color="#2b78a8" transparent opacity={0.34} depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[0, fond - 1.9, 0.004]}>
        <planeGeometry args={[RP * 2 + 0.2, 3.8]} />
        <meshBasicMaterial color="#2b78a8" transparent opacity={0.34} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, -40]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 80]} />
        <meshStandardMaterial {...une('dessus-puits', () => repeter(sol('savane'), 30, 20))} />
      </mesh>
    </group>
  );
}
const matPierre = () => une('pierre-puits', () => new THREE.MeshStandardMaterial({ ...repeter(enduit('#c9bda6'), 3, 2), side: THREE.DoubleSide, roughness: 0.95 }));
/** Demi-puits : cuvelage derrière le plan de coupe, margelle coupée, eau au fond. */
function Cuvelage({ fond }) {
  const h = -fond;
  const profil = une('profil-margelle', () => [[0.92, 0], [0.92, 0.74], [0.88, 0.8], [0.7, 0.8], [RP, 0.74], [RP, 0]]);
  const [marg, tranche] = une('geo-margelle', () => {
    const p = profil.map(([x, y]) => new THREE.Vector2(x, y));
    return [new THREE.LatheGeometry(p, 48, Math.PI / 2, Math.PI), new THREE.ShapeGeometry(new THREE.Shape(p))];
  });
  const anneaux = Math.max(1, Math.round(h / 0.45));
  return (
    <group>
      <mesh geometry={marg} material={matPierre()} castShadow receiveShadow />
      <mesh geometry={tranche} position={[0, 0, 0.003]}>
        <meshStandardMaterial color="#b9ad97" roughness={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={tranche} position={[0, 0, 0.003]} rotation={[0, Math.PI, 0]}>
        <meshStandardMaterial color="#b9ad97" roughness={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, fond / 2, 0]} material={matPierre()} receiveShadow>
        <cylinderGeometry args={[RP, RP, h, 40, 1, true, Math.PI / 2, Math.PI]} />
      </mesh>
      {Array.from({ length: anneaux }, (_, i) => (
        <mesh key={i} position={[0, (-h * (i + 0.5)) / anneaux, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RP - 0.005, 0.014, 6, 40, Math.PI]} />
          <meshStandardMaterial color="#8d826d" roughness={1} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (RP + 0.05), fond / 2, 0.004]}>
          <planeGeometry args={[0.1, h]} />
          <meshStandardMaterial color="#b9ad97" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, fond + 0.275, 0]}>
        <cylinderGeometry args={[RP - 0.01, RP - 0.01, 0.55, 36, 1, false, Math.PI / 2, Math.PI]} />
        <meshPhysicalMaterial color="#2f86b8" roughness={0.08} clearcoat={1} transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, fond + 0.275, 0.006]}>
        <planeGeometry args={[RP * 2, 0.55]} />
        <meshPhysicalMaterial color="#3f9bcb" roughness={0.1} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
function Echelle({ profondeur }) {
  const map = useToile((g, l, h) => {
    g.fillStyle = '#fffbe9';
    g.fillRect(0, 0, l, h);
    g.fillStyle = '#16203a';
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    for (let k = 0; k <= 30; k++) {
      const y = (k / 30) * h * 0.97 + h * 0.012;
      const gros = k % 5 === 0;
      g.fillRect(0, y - (gros ? 3 : 1.5), gros ? 54 : 26, gros ? 6 : 3);
      if (gros) {
        g.fillStyle = k === profondeur ? '#c9253a' : '#16203a';
        g.font = `800 ${k === profondeur ? 62 : 48}px system-ui`;
        g.fillText(`${k} m`, l - 10, Math.max(34, y));
        g.fillStyle = '#16203a';
      }
    }
  }, profondeur, 240, 1800);
  return (
    <mesh position={[RP + 0.42, -15.1 * K, 0.02]}>
      <planeGeometry args={[0.52, 30.9 * K]} />
      <meshStandardMaterial map={map} roughness={0.8} />
    </mesh>
  );
}
/** Cylindre tendu entre deux points relus à chaque image. */
function Corde({ bouts, r = 0.013, couleur = '#d8c9a0' }) {
  const ref = useRef();
  const v = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(0, 1, 0)], []);
  useFrame(() => {
    const [a, b] = bouts();
    v[0].set(...a);
    v[1].set(...b).sub(v[0]);
    const l = v[1].length();
    ref.current.scale.y = l;
    ref.current.position.set(a[0], a[1], a[2]).addScaledVector(v[1], 0.5);
    ref.current.quaternion.setFromUnitVectors(v[2], v[1].normalize());
  });
  return (
    <mesh ref={ref} castShadow>
      <cylinderGeometry args={[r, r, 1, 8]} />
      <meshStandardMaterial color={couleur} roughness={0.95} />
    </mesh>
  );
}
const Y_POULIE = 2.3;
const Z = -0.12;
function Portique({ film, s }) {
  const ref = useRef();
  useFrame(() => ref.current && (ref.current.rotation.z = (s * film.current.d * K) / 0.14));
  return (
    <group>
      {[-1.06, 1.06].map((x) => (
        <mesh key={x} position={[x, 1.25, Z - 0.3]} material={matBois('fonce')} castShadow>
          <cylinderGeometry args={[0.055, 0.07, 2.5, 12]} />
        </mesh>
      ))}
      <mesh position={[0, 2.5, Z - 0.3]} rotation={[0, 0, Math.PI / 2]} material={matBois('fonce')} castShadow>
        <cylinderGeometry args={[0.055, 0.06, 2.5, 12]} />
      </mesh>
      <mesh position={[0, 2.4, Z - 0.1]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 10]} />
      </mesh>
      <mesh position={[0, Y_POULIE + 0.06, Z - 0.05]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.05, 0.16, 0.03]} />
      </mesh>
      <group ref={ref} position={[0, Y_POULIE, Z]}>
        <mesh material={inox()} castShadow>
          <torusGeometry args={[0.13, 0.026, 12, 32]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]} material={inox()}>
            <boxGeometry args={[0.25, 0.025, 0.02]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Treuil({ film }) {
  const ref = useRef();
  useFrame(() => ref.current && (ref.current.rotation.z = (-film.current.d * K) / 0.13));
  return (
    <group position={[2.15, 0, Z]}>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.08, 0.8]} />
        <meshStandardMaterial color="#8d8a82" roughness={0.95} />
      </mesh>
      {[-0.26, 0.26].map((z) => (
        <mesh key={z} position={[0, 0.32, z]} castShadow>
          <boxGeometry args={[0.34, 0.5, 0.05]} />
          <meshStandardMaterial color="#d8a01f" roughness={0.45} metalness={0.3} />
        </mesh>
      ))}
      <group ref={ref} position={[0, 0.45, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={matBois('clair')} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.46, 24]} />
        </mesh>
        {[-0.09, -0.03, 0.03, 0.09].map((z) => (
          <mesh key={z} position={[0, 0, z]}>
            <torusGeometry args={[0.137, 0.014, 8, 28]} />
            <meshStandardMaterial color="#d8c9a0" roughness={0.95} />
          </mesh>
        ))}
        <mesh position={[0.08, 0, 0.29]} material={plastiqueNoir()}>
          <boxGeometry args={[0.18, 0.04, 0.02]} />
        </mesh>
      </group>
      <mesh position={[0.42, 0.28, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.36, 26]} />
        <meshPhysicalMaterial color="#1f6fae" roughness={0.4} clearcoat={0.5} />
      </mesh>
      <mesh position={[0.62, 0.28, 0]} rotation={[0, 0, Math.PI / 2]} material={plastiqueNoir()}>
        <cylinderGeometry args={[0.13, 0.15, 0.06, 26]} />
      </mesh>
    </group>
  );
}
function Pompe({ film, fond, actif }) {
  const masse = useRef();
  const jet = useRef();
  const haut = 1.12;
  const bas = fond + 0.42;
  useFrame(() => {
    const f = film.current;
    const u = f.dTotal ? f.d / f.dTotal : 0;
    if (masse.current) masse.current.position.y = bas + (haut - bas) * u;
  });
  const tuyau = une('tuyau-pompe', () => new THREE.MeshPhysicalMaterial({ color: '#8fc7ea', transparent: true, opacity: 0.55, roughness: 0.15, clearcoat: 1, depthWrite: false }));
  const eau = une('eau-tuyau', () => new THREE.MeshStandardMaterial({ color: '#1f7fc0', roughness: 0.3 }));
  return (
    <group>
      <group position={[0, 0, -0.02]}>
        <mesh position={[0, (haut + bas) / 2, 0]} material={tuyau} renderOrder={4}>
          <cylinderGeometry args={[0.075, 0.075, haut - bas, 20]} />
        </mesh>
        <mesh position={[0, (haut + bas) / 2, 0]} material={eau}>
          <cylinderGeometry args={[0.045, 0.045, haut - bas, 14]} />
        </mesh>
        <mesh ref={masse} renderOrder={5}>
          <cylinderGeometry args={[0.11, 0.11, 0.34, 24]} />
          <meshPhysicalMaterial color="#0b57a4" roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0.85, haut, 0]} rotation={[0, 0, Math.PI / 2]} material={tuyau} castShadow>
          <cylinderGeometry args={[0.075, 0.075, 1.7, 20]} />
        </mesh>
        <mesh position={[1.7, haut - 0.1, 0]} material={tuyau}>
          <cylinderGeometry args={[0.075, 0.08, 0.24, 20]} />
        </mesh>
        <mesh position={[0, fond + 0.24, 0]} castShadow>
          <capsuleGeometry args={[0.13, 0.26, 8, 24]} />
          <meshStandardMaterial color="#3f8f5d" roughness={0.35} metalness={0.4} />
        </mesh>
        <mesh ref={jet} position={[1.7, 0.66, 0]} visible={actif}>
          <cylinderGeometry args={[0.05, 0.075, 0.68, 16]} />
          <meshPhysicalMaterial color="#8fd0ee" transparent opacity={0.8} roughness={0.05} />
        </mesh>
      </group>
      <mesh position={[1.7, 0.2, -0.02]} castShadow receiveShadow>
        <cylinderGeometry args={[0.52, 0.44, 0.4, 36, 1, true]} />
        <meshStandardMaterial color="#c2571f" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1.7, 0.3, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.49, 36]} />
        <meshPhysicalMaterial color="#4aa3cc" roughness={0.05} clearcoat={1} />
      </mesh>
      <PanneauSolaire position={[2.6, 0, -1.6]} l={1.5} h={1} />
      <PanneauSolaire position={[-2.4, 0, -1.8]} l={1.5} h={1} />
    </group>
  );
}
const duree = (r) => Math.min(8, Math.max(3.5, r.t / 8));
/** Échelle : 1 m de flèche pour 240 N. */
const N = 1 / 240;
export function PostePuits({ m, r, actions, sel, vecteurs }) {
  const { film, actif } = useFilm(m, r, duree(r));
  film.current.dTotal = m.profondeur;
  const fond = -m.profondeur * K - 0.55;
  const eau = fond + 0.55;
  const pompe = m.moyen === 'pompe';
  // Brin libre de la corde : à gauche vers la personne, à droite vers le treuil.
  const s = m.moyen === 'treuil' ? 1 : -1;
  const haut = 1.0;
  const [bas] = [eau - 0.12];
  const y = () => {
    const u = film.current.d / m.profondeur;
    return m.mouvement === 'monter' ? bas + (haut - bas) * u : haut + (bas - haut) * u;
  };
  const seau = useRef();
  useFrame(() => seau.current && (seau.current.position.y = y()));
  // Une main après l'autre pendant la montée.
  const [main, setMain] = useState(false);
  useEffect(() => {
    if (!actif || m.moyen !== 'main') return undefined;
    const t = setInterval(() => setMain((x) => !x), 650);
    return () => clearInterval(t);
  }, [actif, m.moyen]);
  const xs = -s * 0.13;
  const prise = m.moyen === 'treuil' ? [2.03, 0.55, Z] : [-1.12, 1.42, Z];
  const e = 1.25 + m.eau / 65;
  return (
    <>
      <Exterieur soleil={une('soleil-puits', () => [-0.4, 0.62, 0.68])} etendueOmbres={6} solVisible={false} brume={une('brume-puits', () => [34, 105])} />
      <Terrain fond={fond} />
      <Interactif nom="Puits" rayon={0.3} halo={false} hauteurNom={2.8} actif={sel === 'puits-coupe'} onSelect={() => actions.lancer('puits-coupe')}>
        <Cuvelage fond={fond} />
        <Echelle profondeur={m.profondeur} />
        {!pompe && <Portique film={film} s={-s} />}
      </Interactif>
      {!pompe && (
        <>
          <Corde bouts={() => [[xs, y() + 0.27 * e + 0.14, Z], [xs, Y_POULIE, Z]]} />
          <Corde bouts={() => [[-xs, Y_POULIE + 0.03, Z], prise]} />
          <group ref={seau} position={[xs, bas, Z]}>
            <group scale={e}>
              <Seau couleur="#2f6fb0" k={0.95} />
              <mesh position={[0, 0.27, 0]}>
                <torusGeometry args={[0.152, 0.006, 8, 30, Math.PI]} />
                <meshStandardMaterial color="#c9ced3" metalness={0.8} roughness={0.3} />
              </mesh>
            </group>
            {vecteurs && (
              <>
                <VecteurForce de={[0, 0.14 * e, 0.2]} d={une('hb', () => [0, -1, 0])} l={r.F * N} couleur={TEINTES.P} nom="P" valeur={`${fr(r.F)} N`} cote={-0.62} dy={-0.1} bout={false} r={0.03} />
                <VecteurForce de={[0, 0.27 * e + 0.14, 0.2]} d={une('ht', () => [0, 1, 0])} l={r.F * N} couleur={TEINTES.F} nom="F" valeur={`${fr(r.F)} N`} cote={-0.62} dy={0.1} bout={false} r={0.03} />
              </>
            )}
          </group>
        </>
      )}
      {pompe && (
        <Interactif nom="Pompe solaire" rayon={0.3} halo={false} hauteurNom={1.6} actif={sel === 'pompe-solaire'} onSelect={() => actions.lancer('pompe-solaire')}>
          <Pompe film={film} fond={fond} actif={actif} />
        </Interactif>
      )}
      {m.moyen === 'treuil' && <Treuil film={film} />}
      {m.moyen === 'main' && <Habitant qui="femme" allure={2} pose={main ? 'tirer2' : 'tirer'} position={[-1.55, 0, Z]} />}
      {m.moyen !== 'main' && <Habitant qui="femme" allure={2} pose="debout" position={[-1.9, 0, -0.5]} rotation={[0, -0.5, 0]} />}
      <Interactif nom="Tableau de mesures" rayon={0.2} halo={false} hauteurNom={0.7} position={[-2.85, 1.15, -0.25]} rotation={[0, 0.12, 0]} actif={sel === 'tableau-mesures'} onSelect={() => actions.voir('tableau-mesures')}>
        <Afficheur film={film} titre={m.lance && r.limite ? 'PUISSANCE INSUFFISANTE' : `${m.eau} kg D’EAU`} texte={(f) => [['hauteur', `${fr(f.d, 1)} m`], ['durée', `${fr(f.t, 1)} s`], ['force', `${fr(r.F)} N`]]} l={1.5} h={0.76} />
        <mesh position={[0, -0.78, -0.05]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.76, 10]} />
        </mesh>
      </Interactif>
      <Neem position={[-4.6, 0, -5]} scale={1.2} />
      <Maison n={3} position={[3.6, 0, -6]} />
    </>
  );
}
