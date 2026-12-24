'use client';
// Organes de défense : corps transparent, loupe sur le lieu où passe le globule blanc, tableau « primaire ou secondaire ».
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LISTE_ORGANES, ORGANES, VOYAGES } from '@/lab-engine/models/defense/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { Interactif } from '../svt3d/Ambiance';
import { geoAnticorps } from '../svt3d/anticorps';
import { alea } from '../svt3d/bruit';
import { Leucocyte, matHematie } from '../svt3d/cellules-sang';
import { CorpsDefenses } from '../svt3d/defenses';
import { Bulle, globule } from '../svt3d/loupe';
import { COULEUR, TYPE, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [E, BAS, PIED] = [4.75, 0.585, 0.12];
const FOND = { moelle: '#a03238', sang: '#8a2320', thymus: '#cf8f8a', ganglion: '#8d86c4', tissu: '#dc9a8c' };
const NOM_LIEU = { moelle: 'dans la moelle rouge', sang: 'dans le sang', thymus: 'dans le thymus', ganglion: 'dans un ganglion', tissu: 'dans la peau' };
/** À partir de quelle avancée le globule blanc est actif. */
const ACTIF = { B: [0.2, 0.36], T: [0.42, 0.6], phagocyte: [0.1, 0.3] };
const BILLE = new THREE.SphereGeometry(1, 16, 12);
/** Globule blanc suivi : des récepteurs apparaissent sur sa membrane quand il devient actif. */
function Suivi({ type, avance }) {
  const ref = useRef(); const rec = useRef(); const o = useMemo(() => new THREE.Object3D(), []); const N = 34; const haut = useMemo(() => new THREE.Vector3(0, 1, 0), []); const n = useMemo(() => new THREE.Vector3(), []);
  const geo = useMemo(() => (type === 'B' ? geoAnticorps('X', '#2f7fd8', '#8cc4f7') : type === 'T' ? new THREE.CapsuleGeometry(0.16, 1.1, 4, 8) : BILLE), [type]);
  useAnime((t) => {
    const [a, b] = ACTIF[type]; const k = Math.min(1, Math.max(0, (avance() - a) / (b - a))); ref.current.rotation.set(0.2 * Math.sin(t * 0.5), t * 0.3, 0.1); ref.current.position.y = 0.03 * Math.sin(t * 1.3);
    for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N; const q = Math.sqrt(1 - y * y); const w = i * 2.39996; n.set(Math.cos(w) * q, y, Math.sin(w) * q); o.position.copy(n).multiplyScalar(type === 'B' ? 1.16 : 1.05); o.quaternion.setFromUnitVectors(haut, n); o.scale.setScalar(Math.max(1e-4, (type === 'phagocyte' ? 0.05 : 0.15) * k)); o.updateMatrix(); rec.current.setMatrixAt(i, o.matrix); }
    rec.current.instanceMatrix.needsUpdate = true;
  });
  return <group ref={ref} scale={0.36}><Leucocyte type={TYPE[type]} /><instancedMesh ref={rec} args={[geo, undefined, N]} frustumCulled={false}>{type === 'B' ? <meshPhysicalMaterial vertexColors roughness={0.4} clearcoat={0.5} /> : <meshPhysicalMaterial color={COULEUR[type]} roughness={0.4} clearcoat={0.5} />}</instancedMesh></group>;
}
/** Voisinage du globule blanc selon le lieu. */
function Decor({ lieu }) {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(lieu.length * 7 + 3); return Array.from({ length: 24 }, (_, i) => { const a = i * 2.39996; const R = 0.45 + 0.42 * Math.sqrt((i + 0.5) / 24); return [Math.cos(a) * R, Math.sin(a) * R, -0.12 - 0.12 * r(), r(), r()]; }); }, [lieu]);
  useAnime((t) => ref.current.children.forEach((c, i) => { if (!l[i]) return; const [x, y, , a, b] = l[i]; if (lieu === 'sang') { const u = ((x + 1.05 + t * 0.32) % 2.1) - 1.05; c.position.x = u; c.visible = Math.hypot(u, y) < 0.93; c.rotation.set(t * 0.6 + a * 6, i, 0.4); } else c.position.set(x + 0.02 * Math.sin(t * 0.9 + a * 6), y + 0.02 * Math.cos(t * 0.8 + b * 6), c.position.z); }));
  const items = l.map(([x, y, z, a, b], i) => {
    const p = { position: [x, y, z] };
    if (lieu === 'sang' || (lieu === 'moelle' && i % 3 === 0)) return <mesh key={i} {...p} rotation={[a * 3, b * 3, 0]} geometry={globule()} material={matHematie('#d5362c')} scale={0.15} />;
    if (lieu === 'moelle') return <Leucocyte key={i} {...p} type={i % 3 === 1 ? 'blaste' : 'monocyte'} scale={0.13 + 0.05 * a} />;
    if (lieu === 'thymus') return i % 6 === 0 ? <mesh key={i} {...p} scale={[0.22, 0.17, 0.08]} rotation={[0, 0, a * 3]} geometry={BILLE}><meshPhysicalMaterial color="#f3c3b6" roughness={0.5} transparent opacity={0.85} /></mesh> : <Leucocyte key={i} {...p} type="lymphocyte" scale={0.12} />;
    if (lieu === 'ganglion') return i % 7 === 3 ? <mesh key={i} {...p} scale={0.05} geometry={BILLE}><meshPhysicalMaterial color={COULEUR.microbe} roughness={0.3} clearcoat={0.7} /></mesh> : <Leucocyte key={i} {...p} type="lymphocyte" scale={0.125 + 0.03 * a} />;
    return <mesh key={i} position={[x * 0.2, y, z]} rotation={[0, 0, Math.PI / 2 + 0.25 * (a - 0.5)]}><cylinderGeometry args={[0.014 + 0.014 * b, 0.014 + 0.014 * b, 1.9 * Math.sqrt(Math.max(0.05, 1 - y * y)), 8]} /><meshPhysicalMaterial color={['#f6cabb', '#efb5a5', '#e39d8f'][i % 3]} roughness={0.5} /></mesh>;
  });
  return <group ref={ref}>{items}</group>;
}
function Ligne({ o, f, vu, onClick, ...props }) {
  const juste = vu && f === ORGANES[o].famille; const faux = vu && !juste;
  const tex = useToile((g, w, h) => {
    g.fillStyle = juste ? '#d6f3dd' : faux ? '#fbdfd6' : '#fdfbf4'; g.fillRect(0, 0, w, h); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#10233f'; g.font = `800 ${h * 0.4}px ${POLICE}`; g.fillText(ORGANES[o].nom, w * 0.03, h * 0.54, w * 0.52);
    const [x, l] = [w * 0.58, w * 0.4]; g.fillStyle = f ? COULEUR[f] : '#c6cedb'; g.beginPath(); g.roundRect(x, h * 0.14, l, h * 0.72, h * 0.3); g.fill(); g.fillStyle = f ? '#fff' : '#41506a'; g.textAlign = 'center'; g.font = `800 ${h * 0.4}px ${POLICE}`; g.fillText(f || 'à choisir', x + l / 2, h * 0.54);
  }, `${o}${f}${vu}`, 900, 88);
  return <Interactif nom="Changer de rôle" halo={false} hauteurNom={0.3} onSelect={onClick} {...props}><mesh castShadow><boxGeometry args={[2.18, 0.22, 0.035]} /><meshStandardMaterial color="#e9e2d0" roughness={0.6} /></mesh><mesh position={[0, 0, 0.019]}><planeGeometry args={[2.15, 0.21]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>;
}
export function PosteCorps({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const u = useRef(m.u); const cible = useRef(m.u); cible.current = m.u;
  useAnime((_, dt) => { u.current += (cible.current - u.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 7)); });
  const avance = useMemo(() => () => u.current, []);
  const plans = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, 1, 0), -PIED)], []);
  const voyage = useMemo(() => ({ type: m.voyageur, avance, couleur: { B: '#8fd0ff', T: '#ffb066', phagocyte: '#e3b8ff' }[m.voyageur] }), [m.voyageur, avance]);
  const Partie = useMemo(() => function PartieDuCorps({ id, children }) { const h = { moelle: 0.95, thymus: 1.0, rate: 0.9, amygdales: 1.12, ganglions: 1.06 }[id]; return <Interactif nom={ORGANES[id].nom} halo={false} hauteurNom={h} onSelect={() => actions.montrer(id)}>{children}</Interactif>; }, [actions]);
  const titre = useToile((c, w, h) => { c.fillStyle = '#27476f'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${h * 0.56}px ${POLICE}`; c.fillText('Organe primaire ou secondaire ?', w / 2, h * 0.54, w * 0.96); }, 'titre-familles', 900, 92);
  return (
    <>
      <Interactif {...prise('torse-defenses', { hauteurNom: 3.4 })} position={[-0.72, 0, -0.1]}>
        <CorpsDefenses position={[0, PIED - BAS * E, 0]} scale={E} choisi={m.organe} Partie={Partie} plans={plans} voyage={voyage} />
        <mesh position={[0, PIED / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[0.86, 0.92, PIED, 64]} /><meshPhysicalMaterial color="#3b2a20" roughness={0.45} clearcoat={0.5} /></mesh>
      </Interactif>
      <Interactif nom={`Le ${VOYAGES[m.voyageur].nom}, agrandi`} halo={false} hauteurNom={0.9} position={[1.36, 2.93, -0.3]} onSelect={() => actions.voyager()}>
        <Bulle key={r.lieu} rayon={0.68} fond={FOND[r.lieu]}><Decor lieu={r.lieu} /><Suivi key={m.voyageur} type={m.voyageur} avance={avance} /></Bulle>
      </Interactif>
      <Ecriteau texte={VOYAGES[m.voyageur].nom} sous={NOM_LIEU[r.lieu]} fond="#10233f" encre="#ffffff" l={1.3} h={0.36} position={[1.4, 1.9, 0.02]} />
      <group position={[1.62, 1.12, 0.2]} rotation={[-0.06, -0.06, 0]}>
        <mesh position={[0, 0.02, -0.03]} castShadow receiveShadow><boxGeometry args={[2.32, 1.58, 0.05]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh>
        <mesh position={[0, 0.66, 0]}><planeGeometry args={[2.2, 0.225]} /><meshBasicMaterial map={titre} toneMapped={false} /></mesh>
        {LISTE_ORGANES.map((o, i) => <Ligne key={o} o={o} f={m.tri[o] ?? ''} vu={m.triVu} onClick={() => actions.trier(o, m.tri[o] === 'primaire' ? 'secondaire' : 'primaire')} position={[0, 0.4 - i * 0.255, 0.02]} />)}
        {[-0.95, 0.95].map((x) => <mesh key={x} position={[x, -0.95, -0.06]} castShadow><boxGeometry args={[0.07, 0.5, 0.05]} /><meshStandardMaterial color="#8a97a5" metalness={0.6} roughness={0.35} /></mesh>)}
      </group>
    </>
  );
}
