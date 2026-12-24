'use client';
// Coffret de neuf roches ; la roche choisie vient sur le plateau : marteau, acide, plaque de verre, lame mince.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COFFRET, ROCHES } from '@/lab-engine/models/metamorphisme/modele';
import { useAnime } from '../figures/Objets3D';
import { matBois } from '../commun/marche';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { alea, lisse } from '../svt3d/bruit';
import { Microscope } from '../svt3d/microscope';
import { LameMince, enFeuillets, fendre, formeRoche, useRoche } from '../svt3d/roche-solide';
import { FlaconCompteGouttes, materiauVerre } from '../svt3d/verrerie';
import { prises } from './noms';

function Petite({ id }) {
  const g = useMemo(() => formeRoche(id, 4), [id]);
  useEffect(() => () => g.dispose(), [g]);
  return <mesh geometry={g} material={useRoche(id, 1.1)} scale={0.225} castShadow receiveShadow />;
}
function Coffret({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const bois = useMemo(() => matBois('fonce'), []);
  const [PX, PZ] = [0.62, 0.52];
  return (
    <group position={[-1.62, 0.36, -0.5]} rotation={[0.5, 0.12, 0]}>
      <Interactif {...prise('coffret-roches', { hauteurNom: 0.9 })}>
        <mesh material={bois} position={[0, -0.03, 0]} castShadow receiveShadow><boxGeometry args={[PX * 3 + 0.12, 0.06, PZ * 3 + 0.12]} /></mesh>
        {[-1.5, -0.5, 0.5, 1.5].map((k) => <group key={k}><mesh material={bois} position={[k * PX, 0.07, 0]} castShadow><boxGeometry args={[0.04, 0.17, PZ * 3 + 0.12]} /></mesh><mesh material={bois} position={[0, 0.07, k * PZ]} castShadow><boxGeometry args={[PX * 3 + 0.12, 0.17, 0.04]} /></mesh></group>)}
        <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[PX * 3, PZ * 3]} /><meshStandardMaterial color="#1e3b52" roughness={1} /></mesh>
      </Interactif>
      {COFFRET.map((id, i) => {
        const pris = m.roche === id;
        return (
          <Interactif key={id} nom={ROCHES[id].nom} rayon={0.24} hauteurNom={0.42} actif={pris} halo={false} onSelect={() => actions.roche(id)} position={[((i % 3) - 1) * PX, 0.005, (Math.floor(i / 3) - 1) * PZ]}>
            <Petite id={id} />
            <mesh position={[0, 0.02, 0.2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.5, 0.07]} /><meshStandardMaterial color={pris ? '#ffd45c' : '#f4efe0'} roughness={0.9} /></mesh>
          </Interactif>
        );
      })}
    </group>
  );
}
/** Mousse d'une goutte d'acide sur la calcite. */
function Mousse({ g, actif }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(3); return Array.from({ length: 110 }, () => [r() * 6.28, Math.sqrt(r()), r(), 0.5 + r()]); }, []);
  useAnime((t) => { const u = !actif ? 0 : g.current.nom === 'essai' ? lisse(0.45, 0.95, g.current.u) : 1; l.forEach(([a, d, p, s], i) => { const v = (p + t * 0.5 * s) % 1; o.position.set(Math.cos(a) * d * 0.17 * u, 0.012 + 0.07 * v * (1 - d * 0.6), Math.sin(a) * d * 0.15 * u); o.scale.setScalar(Math.max(1e-4, u * s * 0.017 * Math.sin(v * Math.PI))); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[undefined, undefined, 110]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 12, 8]} /><meshPhysicalMaterial color="#ffffff" roughness={0.1} transparent opacity={0.72} clearcoat={1} /></instancedMesh>;
}
const EXH = 0.66;
export function PosteEchantillons({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  const id = r.vraie;
  const f = ROCHES[id];
  const forme = m.roche === 'mystere' ? 'mystere' : id;
  const { g } = useGeste(m, 1.9);
  const geo = useMemo(() => { const e = formeRoche(forme, 6); return { e, d: fendre(e, id) }; }, [forme, id]);
  useEffect(() => () => { geo.e.dispose(); geo.d.forEach((x) => x.dispose()); }, [geo]);
  const mat = useRoche(id, 1.45);
  const lames = enFeuillets(id);
  const verre = useMemo(() => materiauVerre({ opacite: 0.2, bord: 0.8 }), []);
  const bois = useMemo(() => matBois('clair'), []);
  const moities = [useRef(), useRef()];
  const [entier, marteau, goutte, flacon, eclat, trait] = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];
  const u = (nom) => (g.current.nom === 'essai' && m.essai === nom ? g.current.u : 1);
  useAnime((t) => {
    const k = m.essai === 'marteau' ? lisse(0.5, 0.85, u('marteau')) : 0;
    entier.current.visible = k === 0;
    moities.forEach((q, i) => { q.current.visible = k > 0; const s = i ? 1 : -1; if (lames) { q.current.position.set(i ? 0.5 * k : -0.16 * k, i ? 0.34 * Math.sin(k * Math.PI) - 0.06 * k : 0, i ? 0.12 * k : 0); q.current.rotation.set(0, 0, i ? -1.0 * k : 0); } else { q.current.position.set(s * 0.2 * k, 0, 0); q.current.rotation.set(0, s * -0.42 * k, 0); } });
    const h = u('marteau'); const actif = m.essai === 'marteau' && h < 1;
    marteau.current.position.set(...(actif ? [0.95, 0.95 + 0.25 * Math.sin(Math.min(1, h / 0.35) * Math.PI), 0.1] : [0.1, 0.05, 1.28]));
    marteau.current.rotation.set(actif ? 0 : Math.PI / 2, actif ? 0 : 0, actif ? -0.35 + 0.75 * lisse(0.3, 0.5, h) - 0.55 * lisse(0.6, 0.95, h) : 1.35);
    const a = u('acide'); const b = m.essai === 'acide' && a < 1;
    const v = b ? lisse(0, 0.25, a) * (1 - lisse(0.7, 1, a)) : 0;
    flacon.current.position.set(1.15 - 1.05 * v, 0.03 + 1.25 * v, 1.12 - 1.05 * v); flacon.current.rotation.z = 2.5 * v;
    goutte.current.visible = b && a > 0.3 && a < 0.5; goutte.current.position.y = 1.15 - 0.55 * ((a - 0.3) / 0.2) ** 2;
    const w = m.essai === 'verre' ? u('verre') : 0;
    eclat.current.visible = m.essai === 'verre';
    const x = -0.42 + 0.84 * lisse(0.25, 0.8, w);
    eclat.current.position.set(x, 0.075 + 0.02 * Math.abs(Math.sin(t * 20)) * (w > 0.25 && w < 0.8 ? 0.2 : 0), 0);
    trait.current.visible = m.essai === 'verre' && f.raye; trait.current.scale.x = Math.max(0.001, x + 0.42); trait.current.position.x = (x - 0.42) / 2;
  });
  return (
    <>
      <Coffret m={m} actions={actions} sel={sel} />
      <group position={[0.42, 0, 0.35]}>
        <mesh material={bois} position={[0, 0.03, 0]} castShadow receiveShadow><cylinderGeometry args={[0.98, 1.02, 0.06, 64]} /></mesh>
        <group position={[0, 0.06, 0]} scale={EXH}>
          <Interactif {...prise('coffret-roches', { nom: m.roche === 'mystere' ? 'Roche mystère' : f.nom, hauteurNom: 1.25 })}>
            <mesh ref={entier} geometry={geo.e} material={mat} castShadow receiveShadow />
            {geo.d.map((x, i) => <mesh key={i} ref={moities[i]} geometry={x} material={mat} castShadow receiveShadow visible={false} />)}
          </Interactif>
          <group position={[0, 0.83, 0]}>{m.essai === 'acide' && f.acide && <Mousse g={g} actif />}{m.essai === 'acide' && !f.acide && <mesh scale={[1, 0.25, 1]}><sphereGeometry args={[0.055, 20, 12]} /><meshPhysicalMaterial color="#dff0f8" roughness={0.02} transparent opacity={0.65} clearcoat={1} /></mesh>}</group>
        </group>
        <mesh ref={goutte}><sphereGeometry args={[0.022, 14, 10]} /><meshPhysicalMaterial color="#dff0f8" roughness={0.02} transparent opacity={0.8} /></mesh>
        <group ref={flacon} position={[1.15, 0.03, 1.12]}><Interactif {...prise('acide-roches', { hauteurNom: 0.6, rayon: 0.2, onSelect: () => actions.essai('acide') })}><group scale={4.4}><FlaconCompteGouttes etiquette="Acide dilué" teinte="#4a6b7a" /></group></Interactif></group>
      </group>
      <group ref={marteau}>
        <Interactif {...prise('marteau-geologue', { hauteurNom: 0.4, rayon: 0.3, onSelect: () => actions.essai('marteau') })}>
          <mesh position={[0.28, -0.12, 0]} rotation={[0, 0, 1.2]} castShadow><capsuleGeometry args={[0.035, 0.72, 6, 14]} /><meshStandardMaterial color="#a5462b" roughness={0.6} /></mesh>
          <mesh position={[-0.09, 0.02, 0]} rotation={[0, 0, 0.0]} material={inox()} castShadow><boxGeometry args={[0.12, 0.2, 0.12]} /></mesh>
          <mesh position={[-0.09, 0.2, 0]} rotation={[0, Math.PI / 4, 0]} material={inox()} castShadow><coneGeometry args={[0.075, 0.24, 4]} /></mesh>
          <mesh position={[-0.09, -0.11, 0]} material={inox()} castShadow><cylinderGeometry args={[0.055, 0.055, 0.06, 20]} /></mesh>
        </Interactif>
      </group>
      <Interactif {...prise('plaque-verre-roches', { hauteurNom: 0.4, rayon: 0.5, onSelect: () => actions.essai('verre') })} position={[-1.12, 0.02, 1.35]} rotation={[0, 0.12, 0]}>
        <mesh position={[0, 0.02, 0]} material={verre} renderOrder={3}><boxGeometry args={[1.15, 0.035, 0.5]} /></mesh>
        <mesh ref={trait} position={[0, 0.04, 0]} visible={false} renderOrder={4}><boxGeometry args={[1, 0.004, 0.016]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh ref={eclat} geometry={geo.e} material={mat} scale={0.14} visible={false} castShadow />
      </Interactif>
      <group position={[1.4, 0, -0.62]}>
        <Interactif {...prise('lames-minces-roches', { hauteurNom: 3, onSelect: () => actions.essai('lame') })}>
          <mesh position={[0, 0.03, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.42, 0.46, 0.06, 40]} /></mesh>
          <mesh position={[0, 0.6, -0.08]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.05, 0.06, 1.1, 20]} /></mesh>
          <group position={[0, 1.78, 0]} rotation={[-0.08, -0.12, 0]} scale={0.8}>
            <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[1.08, 1.08, 0.08, 96]} /><meshStandardMaterial color="#14171c" roughness={0.4} metalness={0.3} /></mesh>
            <LameMince id={id} polarise={m.polarise} angle={0} />
          </group>
        </Interactif>
        <Ecriteau texte={`${m.roche === 'mystere' ? 'roche mystère' : f.nom.toLowerCase()} au microscope`} sous={m.polarise ? 'lumière polarisée, champ de 3 mm' : 'lumière naturelle, champ de 3 mm'} l={1.6} h={0.34} position={[0, 0.5, 0.28]} />
      </group>
      <group position={[-0.02, 0, -1.25]} rotation={[0, 0.5, 0]} scale={4.6}><Microscope vis={57} objectif={4} prep="eau" nomPrep={f.nom} lampe={60} centre={[0, 0]} /></group>
    </>
  );
}
