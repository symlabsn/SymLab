'use client';
// Compter les levures : deux cultures, l'une avec air, l'autre sans air, et un rectangle de la lame quadrillée de chacune.
// Le nombre de levures affichées est celui du modèle ; on les touche une par une pour les marquer.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { N0, CULTURES, dansRectangle } from '@/lab-engine/models/fermentation/modele';
import { Erlenmeyer, Tuyau } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { Bulles } from '../paillasse/ecran';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { Microscope } from '../svt3d/microscope';
import { COULEUR, PLACES, RECT, prises } from './noms';

const RAYON = 0.098;
const SPH = new THREE.SphereGeometry(1, 26, 18);
/** Quadrillage gravé : 20 petits carrés, contour double. */
function dessinerGrille(g, L, H) {
  g.fillStyle = '#e9f1ee'; g.fillRect(0, 0, L, H); const b = L * 0.035; const [w, h] = [L - 2 * b, H - 2 * b];
  g.strokeStyle = 'rgba(38,64,92,.55)'; g.lineWidth = 3; for (let i = 1; i < RECT.nx; i++) { g.beginPath(); g.moveTo(b + (i * w) / RECT.nx, b); g.lineTo(b + (i * w) / RECT.nx, H - b); g.stroke(); } for (let i = 1; i < RECT.nz; i++) { g.beginPath(); g.moveTo(b, b + (i * h) / RECT.nz); g.lineTo(L - b, b + (i * h) / RECT.nz); g.stroke(); }
  g.strokeStyle = 'rgba(24,46,72,.9)'; g.lineWidth = 6; g.strokeRect(b, b, w, h); g.lineWidth = 2.5; g.strokeRect(b * 0.45, b * 0.45, L - 0.9 * b, H - 0.9 * b);
}
function Levures({ m, c, actions, actif }) {
  const n = dansRectangle(c, m.tc); const corps = useRef(); const bourg = useRef(); const noyau = useRef(); const vac = useRef(); const anneau = useRef(); const age = useRef(new Float32Array(70).map((_, i) => (i < n ? 1 : 0)));
  const o = useMemo(() => new THREE.Object3D(), []); const [ble, or] = useMemo(() => [new THREE.Color('#f2dca6'), new THREE.Color('#ffd23a')], []);
  const tore = useMemo(() => { const t = new THREE.TorusGeometry(1, 0.14, 10, 36); t.rotateX(Math.PI / 2); return t; }, []);
  useEffect(() => () => tore.dispose(), [tore]);
  const pousse = m.tc > 0 && n < CULTURES[c].k / 2 - 1;
  useAnime((t, dt) => {
    for (let i = 0; i < 70; i++) {
      const [x, z, s, a, h] = PLACES[c][i]; const la = i < n; age.current[i] = la ? Math.min(1, age.current[i] + dt * 1.6) : Math.max(0, age.current[i] - dt * 4); const k = age.current[i] * age.current[i] * (3 - 2 * age.current[i]);
      const r = Math.max(1e-4, RAYON * s * k); const dx = Math.sin(t * 0.9 + a) * 0.004; const [X, Z] = [x + dx, z + Math.cos(t * 0.8 + a * 2) * 0.004];
      o.rotation.set(0, a, 0); o.position.set(X, r * 0.72, Z); o.scale.set(r * 1.12, r * 0.74, r * 0.94); o.updateMatrix(); corps.current.setMatrixAt(i, o.matrix); corps.current.setColorAt(i, m.marques[c].includes(i) ? or : ble);
      const u = h > 0.45 ? (pousse && actif ? (t * 0.09 + h * 7) % 1 : (h * 7) % 1) * 0.55 : 0; const q = Math.max(1e-4, r * u); const e = r * (1 + u * 0.7); o.position.set(X + Math.cos(-a) * e, r * 0.72, Z + Math.sin(-a) * e); o.scale.set(q, q * 0.78, q); o.updateMatrix(); bourg.current.setMatrixAt(i, o.matrix); bourg.current.setColorAt(i, m.marques[c].includes(i) ? or : ble);
      o.position.set(X + Math.cos(a) * r * 0.34, r * 0.9, Z + Math.sin(a) * r * 0.34); o.scale.set(r * 0.32, r * 0.3, r * 0.32); o.updateMatrix(); noyau.current.setMatrixAt(i, o.matrix);
      o.position.set(X - Math.cos(a) * r * 0.36, r * 0.86, Z - Math.sin(a) * r * 0.36); o.scale.set(r * 0.42, r * 0.36, r * 0.42); o.updateMatrix(); vac.current.setMatrixAt(i, o.matrix);
      const on = la && m.marques[c].includes(i); o.rotation.set(0, 0, 0); o.position.set(X, 0.016, Z); o.scale.setScalar(on ? r * 1.42 : 1e-4); o.updateMatrix(); anneau.current.setMatrixAt(i, o.matrix);
    }
    for (const q of [corps, bourg, noyau, vac, anneau]) q.current.instanceMatrix.needsUpdate = true; corps.current.instanceColor.needsUpdate = true; bourg.current.instanceColor.needsUpdate = true; corps.current.computeBoundingSphere();
  });
  const toucher = (e) => { e.stopPropagation(); if (e.delta > 5 || e.instanceId === undefined || e.instanceId >= n) return; actions.marquer(c, e.instanceId); };
  const peau = { roughness: 0.22, clearcoat: 0.9, transparent: true, opacity: 0.78, depthWrite: false };
  return (
    <>
      <instancedMesh ref={anneau} args={[tore, undefined, 70]} frustumCulled={false} raycast={() => null}><meshBasicMaterial color="#e0671c" toneMapped={false} /></instancedMesh>
      <instancedMesh ref={noyau} args={[SPH, undefined, 70]} frustumCulled={false} raycast={() => null}><meshStandardMaterial color="#7d3f8c" roughness={0.5} /></instancedMesh>
      <instancedMesh ref={vac} args={[SPH, undefined, 70]} frustumCulled={false} raycast={() => null}><meshStandardMaterial color="#fffdf4" roughness={0.3} /></instancedMesh>
      <instancedMesh ref={corps} args={[SPH, undefined, 70]} frustumCulled={false} renderOrder={4} castShadow onClick={toucher} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><meshPhysicalMaterial {...peau} /></instancedMesh>
      <instancedMesh ref={bourg} args={[SPH, undefined, 70]} frustumCulled={false} renderOrder={4} raycast={() => null}><meshPhysicalMaterial {...peau} /></instancedMesh>
    </>
  );
}
function Lame({ m, c, actions, ...props }) {
  const tex = useToile(dessinerGrille, 'grille', 1024, Math.round((1024 * (RECT.p + 0.18)) / (RECT.l + 0.18)));
  return (
    <group {...props}>
      <mesh position={[0, -0.05, 0]} castShadow receiveShadow><boxGeometry args={[RECT.l + 0.42, 0.09, RECT.p + 0.4]} /><meshPhysicalMaterial color="#b9d3d6" roughness={0.08} clearcoat={1} transparent opacity={0.85} /></mesh>
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[RECT.l + 0.18, RECT.p + 0.18]} /><meshStandardMaterial map={tex} roughness={0.35} /></mesh>
      <Levures m={m} c={c} actions={actions} actif={m.marche} />
    </group>
  );
}
/** Flacon de culture, plus trouble quand les levures sont nombreuses. */
function Culture({ m, r, c, x }) {
  const k = Math.min(1, (r[c].pop - N0) / 90); const actif = m.tc > 0 && r[c].g < 1.96;
  const couleur = useMemo(() => `#${new THREE.Color('#eef0e2').lerp(new THREE.Color('#d9bd7c'), 0.15 + 0.85 * k).getHexString()}`, [Math.round(k * 20)]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group position={[x, 0, -1.45]}>
      <mesh position={[0, 0.05, 0]} material={plastiqueNoir()} receiveShadow castShadow><cylinderGeometry args={[0.6, 0.62, 0.1, 48]} /></mesh>
      <Erlenmeyer position={[0, 0.1, 0]} scale={1.1} y={0.52} couleur={couleur} opacite={0.55 + 0.4 * k} bouche />
      <group position={[0, 0.1, 0]} scale={1.1}><Bulles force={c === 'air' ? 0.7 : actif ? 0.25 : 0.02} y={0.52} rayon={c === 'air' ? 0.12 : 0.33} taille={c === 'air' ? 0.05 : 0.028} graine={x > 0 ? 3 : 6} /></group>
      {c === 'air' && <Tuyau points={[[-0.75, 0.05, 0.2], [-0.7, 1.2, 0.1], [-0.25, 1.75, 0], [-0.02, 1.6, 0], [-0.02, 1.2, 0], [-0.02, 0.2, 0]]} r={0.022} />}
      <mesh position={[0.07, 1.42, 0]} material={inox()}><cylinderGeometry args={[0.018, 0.018, 0.3, 12]} /></mesh>
      <Ecriteau texte={CULTURES[c].nom} sous={r[c].juste ? `${2 * r[c].n} millions par mL` : `${m.propose[c]} comptée${m.propose[c] > 1 ? 's' : ''}`} l={1.2} h={0.4} fond={COULEUR[c]} encre="#ffffff" position={[0, 0.02, 0.68]} />
    </group>
  );
}
export function PosteComptage({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  return (
    <group position={[0.18, 0, 0]}>
      <Interactif {...prise('flacon-levures', { nom: 'Cultures de levures', hauteurNom: 2.1 })}><Culture m={m} r={r} c="air" x={-1.21} /><Culture m={m} r={r} c="sansAir" x={1.21} /></Interactif>
      <group position={[0, 0, -1.62]} rotation={[0, 0.5, 0]}><Microscope scale={4.4} vis={57} objectif={40} prep="eau" nomPrep="Levures" /></group>
      <Interactif {...prise('cellule-comptage', { hauteurNom: 1.1 })} position={[0, 0.1, 0.72]} rotation={[0.16, 0, 0]}>
        <Lame m={m} c="air" actions={actions} position={[-1.21, 0.09, 0]} scale={0.83} />
        <Lame m={m} c="sansAir" actions={actions} position={[1.21, 0.09, 0]} scale={0.83} />
      </Interactif>
    </group>
  );
}

