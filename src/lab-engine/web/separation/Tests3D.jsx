'use client';
// Quatre échantillons : sulfate de cuivre anhydre et évaporation d'une goutte.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ECHANTILLONS } from '@/lab-engine/models/separation/modele';
import { useAmbiance, Interactif, Particules } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { revolution } from '../svt3d/geometrie';
import { Ecriteau, VerreMontre } from '../paillasse/appareils';
import { Flacon, inox } from '../paillasse/verres';

const COULEURS = { depart: '#a87b4d', filtrat: '#cfe2e6', distillat: '#d5edf9', huile: '#e8bf2c' };
const X = [-1.8, -0.62, 0.56, 1.74];
/** Tas de poudre : grains blancs qui bleuissent au contact de l'eau. */
function Poudre({ bleu }) {
  const { anime } = useAmbiance();
  const ref = useRef();
  const fond = useRef();
  const k = useRef(bleu ? 1 : 0);
  const o = useMemo(() => new THREE.Object3D(), []);
  const g = useMemo(() => {
    const x = alea(17);
    return Array.from({ length: 420 }, () => {
      const d = Math.sqrt(x()) * 0.24;
      return [x() * 6.283, d, (1 - (d / 0.24) ** 1.5) * 0.13 * (0.55 + 0.45 * x()), 0.013 + x() * 0.016, x()];
    });
  }, []);
  const [A, B, c] = useMemo(() => [new THREE.Color('#fbfbf6'), new THREE.Color('#1667d8'), new THREE.Color()], []);
  const peindre = () => {
    g.forEach(([, d, , , u], i) => ref.current.setColorAt(i, c.copy(A).lerp(B, Math.min(1, Math.max(0, k.current * 1.8 - (d / 0.24) * 0.8)) * (0.82 + 0.18 * u))));
    ref.current.instanceColor.needsUpdate = true;
    fond.current.color.copy(A).lerp(B, k.current);
  };
  useEffect(() => {
    g.forEach(([a, d, y, s, u], i) => {
      o.position.set(Math.cos(a) * d, 0.035 + y, Math.sin(a) * d);
      o.rotation.set(u * 9, a, u * 5);
      o.scale.setScalar(s);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    peindre();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useFrame(({ invalidate }, dt) => {
    const but = bleu ? 1 : 0;
    if (k.current === but) return;
    k.current = anime && bleu ? Math.min(1, k.current + Math.min(dt, 0.05) / 1.6) : but;
    peindre();
    invalidate();
  });
  return (
    <>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <coneGeometry args={[0.225, 0.13, 36]} />
        <meshStandardMaterial ref={fond} color="#fbfbf6" roughness={0.9} />
      </mesh>
      <instancedMesh ref={ref} args={[null, null, 420]} receiveShadow frustumCulled={false}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.75} />
      </instancedMesh>
    </>
  );
}
/** Coupelle de porcelaine posée sur une plaque chaude, et ce qui reste au fond. */
function Coupelle({ residu, chaud }) {
  const geo = useMemo(() => revolution([[0, 0.02], [0.16, 0.025], [0.26, 0.09], [0.31, 0.17], [0.325, 0.17], [0.27, 0.07], [0.17, 0], [0, 0]], 48), []);
  const grains = useMemo(() => {
    const x = alea(23);
    return Array.from({ length: 90 }, () => [x() * 6.283, Math.sqrt(x()) * 0.17, 0.011 + x() * 0.017, x()]);
  }, []);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color="#f7f7f3" roughness={0.18} clearcoat={0.8} side={THREE.DoubleSide} />
      </mesh>
      {residu === 'huile' && (
        <mesh position={[0, 0.045, 0]} scale={[1, 0.1, 1]}>
          <sphereGeometry args={[0.2, 28, 12]} />
          <meshPhysicalMaterial color="#e0b21f" roughness={0.05} clearcoat={1} transparent opacity={0.85} />
        </mesh>
      )}
      {residu === 'terre' && (
        <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.19, 30]} />
          <meshStandardMaterial color="#7a4d2a" roughness={1} />
        </mesh>
      )}
      {(residu === 'sel' || residu === 'terre') && grains.slice(0, residu === 'sel' ? 90 : 40).map(([a, d, s, u], i) => (
        <mesh key={i} position={[Math.cos(a) * d, 0.03 + s * 0.5 + (d > 0.15 ? 0.012 : 0), Math.sin(a) * d]} rotation={[u, a, u * 2]} castShadow>
          <boxGeometry args={[s, s, s]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.12} clearcoat={1} />
        </mesh>
      ))}
      {chaud > 0 && <Vapeur key={chaud} />}
    </group>
  );
}
/** Petit nuage de vapeur, qui s'éteint seul après trois secondes. */
function Vapeur() {
  const t = useRef(0);
  return (
    <Particules nombre={26} taille={0.16} couleur="#ffffff" opacite={0.35} graine={6} init={(i, p, x, premier) => { p.x = (x() - 0.5) * 0.22; p.z = (x() - 0.5) * 0.22; p.y = premier ? -5 - x() : 0.06; p.v = 0.25 + x() * 0.25; if (premier) p.d = x() * 1.4; }} maj={(p, dt) => { if (p.i === 0) t.current += dt; if (p.d > 0) { p.d -= dt; if (p.d <= 0) p.y = 0.06; return true; } p.y += p.v * dt; if (p.y > 0.75) { if (t.current < 2.2) return false; p.y = -9; p.v = 0; } return true; }} />
  );
}
export function Tests3D({ m, r, actions, sel }) {
  const de = (e, t) => m.essais.find((x) => x.ech === e && x.test === t);
  return (
    <group>
      <mesh position={[-0.03, 0.17, -1.4]} castShadow receiveShadow>
        <boxGeometry args={[4.75, 0.34, 0.8]} />
        <meshStandardMaterial color="#c9b08a" roughness={0.7} />
      </mesh>
      <mesh position={[-0.03, 0.1, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[4.75, 0.2, 0.85]} />
        <meshStandardMaterial color="#e6e9ec" roughness={0.45} />
      </mesh>
      <mesh position={[-0.03, 0.21, -0.55]} material={inox()} receiveShadow>
        <boxGeometry args={[4.6, 0.03, 0.75]} />
      </mesh>
      {ECHANTILLONS.map((e, i) => {
        const ok = r.dispo.includes(e.id);
        const s = de(e.id, 'sulfate');
        const c = de(e.id, 'coupelle');
        return (
          <group key={e.id} position={[X[i], 0, 0]}>
            <Interactif nom={ok ? majuscule(e.nom) : `${majuscule(e.nom)} : à préparer`} onSelect={() => actions.echantillon(e.id)} actif={m.echantillon === e.id} rayon={0.38} hauteurNom={1.25} position={[0, 0.34, -1.35]}>
              <Flacon etiquette={e.nom} sous={ok ? '' : 'à préparer'} couleur={COULEURS[e.id]} niveau={ok ? 0.72 : 0.001} r={0.3} h={0.95} />
            </Interactif>
            <Interactif nom="Coupelle d’évaporation" onSelect={() => (sel === 'coupelles-evaporation' || m.poste === 'tests' ? actions.tester('coupelle', e.id) : actions.auMateriel('coupelles-evaporation'))} rayon={0.36} hauteurNom={0.6} position={[0, 0.225, -0.55]} halo={false}>
              <Coupelle residu={c ? { depart: 'terre', filtrat: 'sel', distillat: null, huile: 'huile' }[e.id] : null} chaud={c ? m.essais.indexOf(c) + 1 : 0} />
            </Interactif>
            <Interactif nom="Sulfate de cuivre anhydre" onSelect={() => actions.tester('sulfate', e.id)} actif={sel === 'sulfate-cuivre'} rayon={0.42} hauteurNom={0.55} position={[0, 0.02, 0.5]}>
              <VerreMontre r={0.42} />
              <Poudre bleu={s?.resultat === 'devient bleu'} />
              {s && !s.resultat.includes('bleu') && (
                <mesh position={[0, 0.17, 0]} scale={[1, 0.18, 1]}>
                  <sphereGeometry args={[0.09, 20, 12]} />
                  <meshPhysicalMaterial color="#e0b21f" transparent opacity={0.75} roughness={0.05} clearcoat={1} />
                </mesh>
              )}
            </Interactif>
          </group>
        );
      })}
      <Ecriteau texte="sulfate de cuivre anhydre" l={1.35} h={0.24} position={[-0.03, 0, 1.12]} />
    </group>
  );
}
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
