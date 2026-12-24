'use client';
// Ions posés sur un plateau, compteur de charge et cristal de sel.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { chargeTexte, ecrireIon, formuleIonique, ionDe } from '@/lab-engine/models/matiere/modele';
import { Interactif } from '../svt3d/Ambiance';
import { Afficheur } from '../lumiere/Recepteurs';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { geoBoule, matAtome } from './Molecules3D';

/** Étiquette d'un ion, toujours tournée vers l'observateur. */
function Signe({ ion, r }) {
  const t = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.strokeStyle = 'rgba(8,20,40,0.85)';
      g.lineWidth = 14;
      g.lineJoin = 'round';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.5}px system-ui, "DejaVu Sans", sans-serif`;
      g.strokeText(ecrireIon(ion), l / 2, h / 2, l * 0.92);
      g.fillText(ecrireIon(ion), l / 2, h / 2, l * 0.92);
    },
    ion.id,
    256,
    128,
  );
  return (
    <sprite scale={[r * 1.9, r * 0.95, 1]} renderOrder={12}>
      <spriteMaterial map={t} transparent depthTest={false} />
    </sprite>
  );
}
/** Places en damier : une case sur deux pour les ions positifs, les ions négatifs autour. */
function disposer(nc, na) {
  const l = [];
  for (let x = -3; x <= 3; x++) for (let z = -2; z <= 2; z++) l.push([x, z]);
  const pairs = l.filter(([x, z]) => (x + z) % 2 === 0).sort((a, b) => Math.hypot(a[0], a[1] * 1.3) - Math.hypot(b[0], b[1] * 1.3) || a[0] - b[0]);
  const C = pairs.slice(0, nc);
  const proche = ([x, z]) => Math.min(3, ...C.map(([a, b]) => Math.hypot(a - x, b - z))) + 0.12 * Math.hypot(x, z);
  const A = l.filter(([x, z]) => (x + z) % 2 !== 0).sort((a, b) => proche(a) - proche(b)).slice(0, na);
  return { C, A };
}
const PAS = 0.62;
export function Cristal({ n = 5, pas = 0.3 }) {
  const refs = [useRef(), useRef()];
  const [ions] = [['Na', 'Cl'].map(ionDe)];
  useEffect(() => {
    const o = new THREE.Object3D();
    const k = [0, 0];
    for (let x = 0; x < n; x++)
      for (let y = 0; y < n; y++)
        for (let z = 0; z < n; z++) {
          const i = (x + y + z) % 2;
          o.position.set((x - (n - 1) / 2) * pas, y * pas, (z - (n - 1) / 2) * pas);
          o.scale.setScalar((i ? 0.63 : 0.37) * pas);
          o.updateMatrix();
          refs[i].current.setMatrixAt(k[i]++, o.matrix);
        }
    refs.forEach((r, i) => {
      r.current.count = k[i];
      r.current.instanceMatrix.needsUpdate = true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, pas]);
  return ions.map((ion, i) => (
    <instancedMesh key={ion.id} ref={refs[i]} args={[geoBoule(), matAtome(ion.couleur), Math.ceil(n ** 3 / 2)]} castShadow receiveShadow frustumCulled={false} />
  ));
}
export function Ions3D({ m, r, actions, sel }) {
  const [c, a] = [ionDe(m.cation), ionDe(m.anion)];
  const { C, A } = useMemo(() => disposer(m.nc, m.na), [m.nc, m.na]);
  const poser = (l, ion) =>
    l.map(([x, z], i) => (
      <group key={`${ion.id}${i}`} position={[x * PAS, 0.14 + ion.r, z * PAS]}>
        <mesh geometry={geoBoule()} material={matAtome(ion.couleur)} scale={ion.r} castShadow />
        <Signe ion={ion} r={Math.max(0.3, ion.r)} />
      </group>
    ));
  return (
    <group position={[0.1, 0, 0]}>
      <mesh position={[-0.55, 0.06, -0.35]} receiveShadow castShadow>
        <boxGeometry args={[4.1, 0.12, 2.9]} />
        <meshStandardMaterial color={r.neutre ? '#d9f0df' : '#e9eef5'} roughness={0.5} />
      </mesh>
      <group position={[-0.55, 0, -0.35]}>
        {poser(C, c)}
        {poser(A, a)}
      </group>
      <Interactif nom="Bacs d’ions" onSelect={() => actions.auMateriel('bacs-ions')} actif={sel === 'bacs-ions'} rayon={0.1} hauteurNom={0.9} halo={false}>
        {[[c, -1.6, 'nc'], [a, 0.4, 'na']].map(([ion, x, cle]) => (
          <group key={ion.id} position={[x, 0, 1.75]} onClick={(e) => (e.stopPropagation(), actions.poser(cle, 1))}>
            <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.5, 0.18, 0.72]} />
              <meshStandardMaterial color="#c9b08a" roughness={0.75} />
            </mesh>
            {[-0.48, 0, 0.48].map((d) => (
              <group key={d} position={[d, 0.18 + ion.r * 0.72, 0]}>
                <mesh geometry={geoBoule()} material={matAtome(ion.couleur)} scale={ion.r * 0.72} castShadow />
                <Signe ion={ion} r={0.24} />
              </group>
            ))}
            <Ecriteau texte={ion.nom} l={1.2} h={0.24} position={[0, 0, 0.5]} />
          </group>
        ))}
      </Interactif>
      <Interactif nom="Compteur de charge" onSelect={() => actions.auMateriel('compteur-charge')} actif={sel === 'compteur-charge'} rayon={0.7} hauteurNom={0.9} position={[-0.55, 0.3, -2.25]}>
        <Afficheur texte={r.charge === 0 ? '0' : `${r.charge > 0 ? '+' : '−'}${Math.abs(r.charge)}`} sous={r.neutre ? `neutre : ${formuleIonique(m.cation, m.anion)}` : 'charge totale'} l={1.7} />
      </Interactif>
      <Interactif nom="Cristal de sel" onSelect={() => actions.auMateriel('cristal-sel')} actif={sel === 'cristal-sel'} rayon={0.95} hauteurNom={1.8} position={[2.4, 0, -1.7]}>
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.05, 1.1, 0.12, 48]} />
          <meshStandardMaterial color="#1f3d6d" roughness={0.4} />
        </mesh>
        <group position={[0, 0.32, 0]} rotation={[0, 0.5, 0]}>
          <Cristal />
        </group>
        <Ecriteau texte="sel : NaCl" sous={`Na${chargeTexte(1)} et Cl${chargeTexte(-1)}`} l={1.05} h={0.38} position={[0, 0, 1.2]} />
      </Interactif>
    </group>
  );
}
