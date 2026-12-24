'use client';
// Le sang : vaisseau ouvert, microscope et oculaire, tubes, analyse d'un millimètre cube de sang.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { CHAMP, DOSSIERS, NORMES, NOM_MALADIE, PATIENTS, avis, partFaucilles } from '@/lab-engine/models/sang/modele';
import { useAnime } from '../figures/Objets3D';
import { Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Ecoulement, Leucocyte, ParoiVaisseau, faucille, matHematie, matPlaquette, plaquette } from '../svt3d/cellules-sang';
import { globule } from '../svt3d/loupe';
import { Microscope } from '../svt3d/microscope';
import { useVerre } from '../svt3d/verrerie';
import { Ecriteau, Moniteur } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { TubesSang3D } from './Tubes3D';
import { peindreFrottis } from './frottis';

export const COULEUR_SANG = { A: '#cf2f27', B: '#dd7f74', C: '#c22a2a', D: '#cc3d34' };
const VISIBLES = { A: 96, B: 52, C: 60, D: 56 };
const BLANCS = { A: ['polynucleaire', 'lymphocyte'], B: ['polynucleaire', 'lymphocyte'], C: ['polynucleaire', 'lymphocyte', 'monocyte'], D: ['blaste', 'blaste', 'lymphocyte', 'blaste', 'blaste', 'polynucleaire', 'blaste', 'blaste', 'blaste'] };

function Vaisseau({ m, actions, sel }) {
  const f = partFaucilles(m.patient, m.o2);
  const bouche = f > 0.5;
  return (
    <group position={[0, 1.55, 0]}>
      <Interactif nom="Petit vaisseau ouvert" onSelect={() => actions.auMateriel('vaisseau-ouvert')} actif={sel === 'vaisseau-ouvert'} halo={false} hauteurNom={1.7}>
        <ParoiVaisseau l={7.4} r={1.12} ep={0.16} couleurs={['#f0a79a', '#d9897a', '#e6b9a0']} ouverture={2.1} />
        <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={1}><cylinderGeometry args={[1.1, 1.1, 7.38, 48, 1, true]} /><meshPhysicalMaterial color="#f4d98a" transparent opacity={0.12} depthWrite={false} roughness={0.1} side={THREE.BackSide} /></mesh>
        <Ecoulement key={m.patient} l={7.2} r={1.08} nombre={VISIBLES[m.patient]} faucilles={f} blancs={BLANCS[m.patient]} plaquettes={{ A: 24, B: 22, C: 30, D: 6 }[m.patient]} vitesse={bouche ? 0.05 : 0.62 * (f ? 0.75 : 1)} bouchon={bouche ? 0.75 : 0} couleur={COULEUR_SANG[m.patient]} taille={m.patient === 'B' ? 0.19 : 0.225} />
      </Interactif>
      {[-2.6, 2.6].map((x) => <mesh key={x} position={[x, -1.42, -0.1]} material={inox()} castShadow receiveShadow><boxGeometry args={[0.24, 0.3, 1.5]} /></mesh>)}
    </group>
  );
}
function Oculaire({ m, actions, sel }) {
  const tex = useToile((g, N) => peindreFrottis(g, N, m), `${m.patient}|${m.objectif}|${m.vis}|${m.cx}|${m.cy}|${m.touchee?.x ?? ''}`, 1024, 1024);
  const [R, d] = [1.72, CHAMP[m.objectif]];
  const bord = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#16181c', roughness: 0.35, clearcoat: 0.7 }), []);
  return (
    <Interactif nom="Vue dans l’oculaire" halo={false} actif={sel === 'oculaire-frottis'} hauteurNom={1.95} position={[0.95, 1.98, 0]} onSelect={(e) => { if (e.uv) actions.toucher(m.cx + (e.uv.x - 0.5) * d, m.cy + (0.5 - e.uv.y) * d); }}>
      <mesh><circleGeometry args={[R, 96]} /><meshBasicMaterial map={tex} toneMapped={false} transparent /></mesh>
      <mesh material={bord} castShadow><torusGeometry args={[R + 0.06, 0.09, 18, 96]} /></mesh>
      <mesh material={bord} position={[0, 0, -0.12]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[R + 0.1, R + 0.1, 0.18, 72]} /></mesh>
    </Interactif>
  );
}
function Frottis({ m, actions, sel }) {
  return (
    <group>
      <Interactif nom="Microscope" onSelect={() => actions.auMateriel('microscope-sang')} actif={sel === 'microscope-sang'} rayon={1.3} hauteurNom={4.1} position={[-1.95, 0, 0.1]} rotation={[0, 0.85, 0]}>
        <group scale={9.4}><Microscope vis={m.vis} objectif={m.objectif} prep="sang" nomPrep={`Patient ${m.patient}`} huile={m.objectif === 100} lampe={55} centre={[m.cx / 1000, m.cy / 1000]} onObjectif={(o) => [10, 40, 100].includes(o) && actions.objectif(o)} /></group>
      </Interactif>
      <Oculaire m={m} actions={actions} sel={sel} />
      <mesh position={[0.95, 0.12, -0.12]} material={plastiqueNoir()} castShadow receiveShadow><boxGeometry args={[1.5, 0.24, 0.5]} /></mesh>
      <group position={[-2.6, 0, 1.75]}>
        {PATIENTS.map((p, i) => (
          <Interactif key={p} nom={`Lame du patient ${p}`} onSelect={() => actions.patient(p)} actif={m.patient === p} rayon={0.36} hauteurNom={0.3} position={[i * 0.86, 0, 0]}>
            <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[0.26, 0.03, 0.74]} /><meshPhysicalMaterial color="#e4f0f6" transparent opacity={0.7} roughness={0.05} /></mesh>
            <mesh position={[0, 0.048, 0.08]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.2, 0.38]} /><meshStandardMaterial color={p === 'B' ? '#e6a9a6' : '#d06a68'} transparent opacity={0.9} /></mesh>
            <Ecriteau texte={p} l={0.3} h={0.22} position={[0, 0, 0.5]} />
          </Interactif>
        ))}
      </group>
    </group>
  );
}
/** Cube de sang d'un millimètre de côté, très agrandi : chaque objet représente beaucoup de cellules. */
const CUBE = { hematies: 1e5, leucocytes: 4000, plaquettes: 10000 };
function Cube({ p, ...props }) {
  const a = DOSSIERS[p].analyse;
  const verre = useVerre({ opacite: 0.08, bord: 0.5 });
  const refs = [useRef(), useRef(), useRef()];
  const g = useRef();
  const nb = [Math.round(a.hematies / CUBE.hematies), Math.round(a.plaquettes / CUBE.plaquettes), Math.min(60, Math.round(a.leucocytes / CUBE.leucocytes))];
  const l = useMemo(() => { const r = alea(33); return Array.from({ length: 160 }, (_, i) => ({ p: [0, 1, 2].map((k) => ((((i * [0.7549, 0.5698, 0.4302][k]) % 1) + r() * 0.06) - 0.5) * 1.62), q: [r() * 6, r() * 6, r() * 6], w: r() })); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    const poser = (ref, de, n, s, max, filtre) => { for (let i = 0; i < max; i++) { const c = l[(de + i) % 160]; o.position.set(c.p[0], c.p[1] + Math.sin(t * 0.8 + c.q[0]) * 0.03, c.p[2]); o.rotation.set(c.q[0] + t * 0.2, c.q[1], c.q[2] + t * 0.15); o.scale.setScalar(i < n && (!filtre || filtre(c)) ? s : 1e-4); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; };
    const fa = (c) => p === 'C' && c.w < 0.4;
    poser(refs[0], 0, nb[0], 0.145, 60, (c) => !fa(c));
    poser(refs[1], 0, nb[0], 0.14, 60, fa);
    poser(refs[2], 60, nb[1], 0.055, 40);
    g.current.children.forEach((x, i) => { const c = l[100 + (i % 60)]; x.position.set(c.p[0], c.p[1] + Math.sin(t * 0.6 + i) * 0.03, c.p[2]); x.rotation.y = t * 0.3 + i; });
  });
  const type = (i) => (p === 'D' ? (i % 9 ? 'blaste' : 'lymphocyte') : i % 3 === 2 ? 'lymphocyte' : i % 7 === 3 ? 'monocyte' : 'polynucleaire');
  return (
    <group {...props}>
      <mesh material={verre} renderOrder={6}><boxGeometry args={[1.9, 1.9, 1.9]} /></mesh>
      <lineSegments><edgesGeometry args={[new THREE.BoxGeometry(1.9, 1.9, 1.9)]} /><lineBasicMaterial color="#8fb0cc" /></lineSegments>
      <instancedMesh ref={refs[0]} args={[globule(), matHematie(COULEUR_SANG[p]), 60]} frustumCulled={false} />
      <instancedMesh ref={refs[1]} args={[faucille(), matHematie('#a81f2a'), 60]} frustumCulled={false} />
      <instancedMesh ref={refs[2]} args={[plaquette(), matPlaquette(), 40]} frustumCulled={false} />
      <group ref={g}>{Array.from({ length: nb[2] }, (_, i) => <Leucocyte key={i} type={type(i)} scale={0.17} />)}</group>
    </group>
  );
}
function Analyse({ m, actions, sel }) {
  const a = DOSSIERS[m.patient].analyse;
  const dit = m.conclusions[m.patient];
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e';
    g.fillRect(0, 0, l, h);
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.fillStyle = '#7ee0a4';
    g.font = `800 ${h * 0.085}px system-ui, sans-serif`;
    g.fillText(`Patient ${m.patient}`, l * 0.04, h * 0.09);
    g.fillStyle = dit ? '#ffd166' : '#7f94b3';
    g.textAlign = 'right';
    g.fillText(dit ? NOM_MALADIE[dit] : 'conclusion : ?', l * 0.96, h * 0.09);
    Object.entries(NORMES).forEach(([k, n], i) => {
      const y = h * (0.26 + i * 0.2);
      const v = a[k];
      const max = n.max * 1.6;
      const x = (q) => l * (0.04 + 0.92 * Math.min(1, q / max));
      const s = (q) => (k === 'hematies' ? `${fr(q / 1e6, 1)} M` : fr(q, 1));
      g.textAlign = 'left';
      g.fillStyle = '#ffffff';
      g.font = `700 ${h * 0.062}px system-ui, sans-serif`;
      g.fillText(n.nom, l * 0.04, y);
      g.fillStyle = '#9fb4d0';
      g.font = `600 ${h * 0.046}px system-ui, sans-serif`;
      g.fillText(`normal : ${s(n.min)} à ${s(n.max)} ${n.unite}`, l * 0.32, y);
      g.textAlign = 'right';
      g.fillStyle = avis(k, v) === 'normal' ? '#7ee0a4' : '#ff8a6b';
      g.font = `800 ${h * 0.068}px system-ui, sans-serif`;
      g.fillText(s(v), l * 0.96, y);
      g.fillStyle = '#1d3a63';
      g.fillRect(l * 0.04, y + h * 0.055, l * 0.92, h * 0.045);
      g.fillStyle = 'rgba(126,224,164,.45)';
      g.fillRect(x(n.min), y + h * 0.055, x(n.max) - x(n.min), h * 0.045);
      g.fillStyle = avis(k, v) === 'normal' ? '#7ee0a4' : '#ff8a6b';
      g.fillRect(x(v) - l * 0.006, y + h * 0.04, l * 0.012, h * 0.075);
    });
  };
  return (
    <group>
      <Interactif nom="Fiche d’analyse" onSelect={() => actions.auMateriel('fiche-analyse')} actif={sel === 'fiche-analyse'} halo={false} hauteurNom={2.7} position={[0.15, 0, -1.9]}><Moniteur dessiner={dessiner} cle={`${m.patient}${dit}`} l={3.7} h={2.1} pied={2.35} /></Interactif>
      {[['A', -1.35, 'sang témoin normal'], [m.patient, 1.35, `patient ${m.patient}`]].map(([p, x, t], i) => (
        <Interactif key={i} nom={i ? 'Un millimètre cube du patient' : 'Un millimètre cube témoin'} onSelect={() => actions.auMateriel('cube-sang')} actif={sel === 'cube-sang'} halo={false} hauteurNom={2.2} position={[x, 0, 0.35]}>
          <mesh position={[0, 0.06, 0]} castShadow receiveShadow material={plastiqueNoir()}><boxGeometry args={[2.1, 0.12, 2.1]} /></mesh>
          <Cube key={p} p={p} position={[0, 1.09, 0]} />
          <Ecriteau texte={t} sous="1 hématie : 100 000, 1 leucocyte : 4 000" l={1.75} h={0.42} position={[0, 0, 1.3]} />
        </Interactif>
      ))}
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  vaisseau: (a) => ({ position: [-0.2, 2.6, e(a, 6.4, 4.6)], cible: [-0.2, a < 1 ? 0.8 : 1.35, 0] }),
  frottis: (a) => ({ position: [a < 1 ? 0.2 : -0.2, 2.9, e(a, 8.6, 7.6)], cible: [a < 1 ? 0.2 : -0.2, a < 1 ? 1 : 1.45, 0] }),
  tubes: (a) => ({ position: [0.15, 2.8, e(a, 7.6, 6.4)], cible: [0.15, a < 1 ? 0.8 : 1.2, 0] }),
  analyse: (a) => ({ position: [0.1, 3.5, e(a, 9.2, 8.2)], cible: [0.1, a < 1 ? 1 : 1.75, 0] }),
};
const NOMS = { vaisseau: 'Petit vaisseau sanguin ouvert', frottis: 'Microscope et vue dans l’oculaire', tubes: 'Deux tubes de sang dans un portoir', analyse: 'Un millimètre cube de sang et fiche d’analyse' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const p = { m, r, actions, sel };
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.4, max: 18, polaire: 1.55 }} distanceVise={3.6}>
      <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.5} soleil={[-0.45, 0.8, 0.5]} />
      {m.poste === 'vaisseau' && <Vaisseau {...p} />}
      {m.poste === 'frottis' && <Frottis {...p} />}
      {m.poste === 'tubes' && <TubesSang3D {...p} />}
      {m.poste === 'analyse' && <Analyse {...p} />}
    </SceneSVT>
  );
}
