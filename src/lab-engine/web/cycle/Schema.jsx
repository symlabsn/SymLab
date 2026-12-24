'use client';
// Schéma du cycle posé sur la table : cinq boîtes de matières, huit flèches à étiqueter avec cinq cartes.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CARTES, FAMILLES, FLECHES } from '@/lab-engine/models/cycle/modele';
import { useAnime } from '../figures/Objets3D';
import { matBois } from '../commun/marche';
import { useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { CARTE_COULEUR, FAMILLE_COULEUR, LIGNES, PLACES, dessinerCarte, pointFleche, prises } from './noms';
import { Morceau, Tas, matMagma } from './Voyage';

const BOITES = { magma: ['magma'], magmatique: ['granite', 'basalte'], sediment: ['sable', 'boue'], sedimentaire: ['gres', 'argile'], metamorphique: ['gneiss', 'micaschiste'] };
const arrondi = (l, h, r) => { const s = new THREE.Shape(); const [x, y] = [-l / 2, -h / 2]; s.moveTo(x + r, y); s.lineTo(x + l - r, y); s.quadraticCurveTo(x + l, y, x + l, y + r); s.lineTo(x + l, y + h - r); s.quadraticCurveTo(x + l, y + h, x + l - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return new THREE.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }); };
/** Plaque inclinée vers l'élève, avec une face dessinée. */
function Plaque({ l, h, fond, dessiner, cle, px = 512, ...props }) {
  const geo = useMemo(() => arrondi(l, h, 0.05), [l, h]);
  useEffect(() => () => geo.dispose(), [geo]);
  const tex = useToile(dessiner, cle, px, Math.round((px * h) / l));
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow><meshStandardMaterial color={fond} roughness={0.55} /></mesh>
      <mesh position={[0, 0, 0.035]}><planeGeometry args={[l * 0.97, h * 0.94]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>
    </group>
  );
}
function Boite({ f }) {
  const [x, z] = PLACES[f];
  const l = BOITES[f];
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.05, 0]} material={matBois('fonce')} castShadow receiveShadow><cylinderGeometry args={[0.47, 0.5, 0.1, 56]} /></mesh>
      <mesh position={[0, 0.102, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.4, 0.46, 56]} /><meshStandardMaterial color={FAMILLE_COULEUR[f]} roughness={0.5} /></mesh>
      {f === 'magma'
        ? <group position={[0, 0.1, -0.06]}><mesh castShadow position={[0, 0.1, 0]}><cylinderGeometry args={[0.32, 0.22, 0.2, 48, 1, true]} /><meshStandardMaterial color="#3a3430" roughness={0.85} side={THREE.DoubleSide} /></mesh><mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]} material={matMagma()}><circleGeometry args={[0.305, 48]} /></mesh><pointLight position={[0, 0.5, 0.1]} color="#ff7a2a" intensity={0.5} distance={1.3} /></group>
        : l.map((id, i) => <group key={id} position={[i ? 0.17 : -0.15, 0.1, i ? 0.02 : -0.1]}>{f === 'sediment' ? <group position={[0, 0.04, 0]}><Tas id={id} rayon={0.21} /></group> : <group position={[0, 0.09, 0]}><Morceau id={id} taille={0.2} /></group>}</group>)}
      <Plaque l={0.98} h={0.2} fond="#fdfbf4" cle={f} dessiner={(g, L, H) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#10233f'; g.font = `800 ${H * 0.62}px system-ui, sans-serif`; g.fillText(FAMILLES[f], L / 2, H * 0.55, L * 0.95); }} position={[0, 0.17, 0.44]} rotation={[-0.75, 0, 0]} />
    </group>
  );
}
const TEINTE = { vide: '#9fb0c4', choisie: '#ffc21f', posee: '#3c78d8', juste: '#1f9d57', fausse: '#d8322b' };
function Fleche({ f: [id, de, vers], carte, etat, choisie, actions, n }) {
  const { tube, bout, dir, milieu } = useMemo(() => {
    const pts = Array.from({ length: 21 }, (_, i) => { const [x, z] = pointFleche(de, vers, id, (i / 20) * 0.9); return new THREE.Vector3(x, 0.05, z); });
    const [a, b] = [pointFleche(de, vers, id, 0.9), pointFleche(de, vers, id, 1)];
    return { tube: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.035, 12), bout: [(a[0] + b[0]) / 2, 0.05, (a[1] + b[1]) / 2], dir: Math.atan2(b[0] - a[0], b[1] - a[1]), milieu: pointFleche(de, vers, id, id === 'c' ? 0.36 : id === 'h' ? 0.3 : 0.5) };
  }, [id, de, vers]);
  useEffect(() => () => tube.dispose(), [tube]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.45 }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  const grains = useRef(); const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    mat.color.set(TEINTE[etat]); mat.emissive.set(choisie ? '#ffb000' : '#000000'); mat.emissiveIntensity = choisie ? 0.35 + 0.25 * Math.sin(t * 4) : 0;
    grains.current.visible = etat === 'juste';
    if (etat === 'juste') { for (let i = 0; i < 7; i++) { const [x, z] = pointFleche(de, vers, id, ((i / 7 + t * 0.18) % 1) * 0.94); o.position.set(x, 0.115, z); o.scale.setScalar(0.032); o.updateMatrix(); grains.current.setMatrixAt(i, o.matrix); } grains.current.instanceMatrix.needsUpdate = true; }
  });
  void n;
  const fond = !carte ? (choisie ? TEINTE.choisie : '#eef2f7') : etat === 'posee' ? CARTE_COULEUR[carte] : etat === 'juste' ? '#1b8a4c' : '#c42a24';
  return (
    <Interactif nom={carte ? `Flèche ${id} : ${CARTES[carte]}` : `Flèche ${id}, vide`} halo={false} actif={choisie} hauteurNom={0.6} onSelect={() => actions.fleche(id)}>
      <mesh geometry={tube} material={mat} castShadow />
      <mesh position={bout} rotation={[Math.PI / 2, 0, -dir]} material={mat} castShadow><coneGeometry args={[0.095, 0.24, 24]} /></mesh>
      <instancedMesh ref={grains} args={[undefined, undefined, 7]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#ffd23c" emissive="#ff9a00" emissiveIntensity={0.5} /></instancedMesh>
      <Plaque l={0.92} h={0.3} fond={fond} cle={`${id}|${carte}|${fond}`} position={[milieu[0], 0.2, milieu[1]]} rotation={[-0.85, 0, 0]}
        dessiner={(g, L, H) => {
          g.fillStyle = fond; g.fillRect(0, 0, L, H); g.textBaseline = 'middle';
          if (!carte) { g.textAlign = 'center'; g.fillStyle = '#10233f'; g.font = `800 ${H * 0.62}px system-ui, sans-serif`; g.fillText(`${id}  ?`, L / 2, H * 0.54); return; }
          dessinerCarte(g, carte, H * 0.42, H * 0.5, H * 0.6);
          const mots = LIGNES[carte];
          g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `800 ${H * (mots.length > 1 ? 0.34 : 0.4)}px system-ui, sans-serif`;
          mots.forEach((w, i) => g.fillText(w, H * 0.86, H * (mots.length > 1 ? 0.31 + i * 0.4 : 0.53), L - H * 0.94));
        }} />
    </Interactif>
  );
}
export function PosteSchema({ m, actions, sel }) {
  const prise = prises(actions, sel);
  return (
    <>
      <Interactif {...prise('table-cycle', { hauteurNom: 1.2 })}>{Object.keys(PLACES).map((f) => <Boite key={f} f={f} />)}</Interactif>
      {FLECHES.map((f) => { const c = m.pose[f[0]]; return <Fleche key={f[0]} f={f} carte={c} choisie={m.fleche === f[0] && !(m.verifie)} etat={!c ? 'vide' : !m.verifie ? 'posee' : c === f[3] ? 'juste' : 'fausse'} actions={actions} n={m.n} />; })}
      <Interactif {...prise('cartes-cycle', { hauteurNom: 0.5 })}>
        {Object.keys(CARTES).map((c, i) => (
          <group key={c} position={[-1.92 + i * 0.29, 0.13, 1.6 + 0.02 * i]} rotation={[-0.95, 0, 0]} onClick={(e) => { e.stopPropagation(); actions.voir('cartes-cycle'); actions.carte(c); }}>
            <Plaque l={0.26} h={0.34} px={200} fond={CARTE_COULEUR[c]} cle={c} dessiner={(g, L, H) => { g.fillStyle = CARTE_COULEUR[c]; g.fillRect(0, 0, L, H); dessinerCarte(g, c, L / 2, H / 2, L * 0.72); }} />
          </group>
        ))}
      </Interactif>
    </>
  );
}
