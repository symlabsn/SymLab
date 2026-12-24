'use client';
// Test de dépistage : quatre personnes, cassette géante, goutte de sang, liquide, minuteur de quinze minutes, fiche des résultats.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LECTURES, LISTE_PERSONNES, MINUTES, PERSONNES, statut } from '@/lab-engine/models/vih/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Chambre } from '../groupes/Transfusion';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { Habitant } from '../svt3d/habitants';
import { prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [LC, PC] = [2.3, 0.86];
const arrondi = (l, h, r) => { const s = new THREE.Shape(); s.moveTo(-l / 2 + r, -h / 2); s.lineTo(l / 2 - r, -h / 2); s.quadraticCurveTo(l / 2, -h / 2, l / 2, -h / 2 + r); s.lineTo(l / 2, h / 2 - r); s.quadraticCurveTo(l / 2, h / 2, l / 2 - r, h / 2); s.lineTo(-l / 2 + r, h / 2); s.quadraticCurveTo(-l / 2, h / 2, -l / 2, h / 2 - r); s.lineTo(-l / 2, -h / 2 + r); s.quadraticCurveTo(-l / 2, -h / 2, -l / 2 + r, -h / 2); return s; };
/** Fenêtre de lecture : le liquide monte, puis les bandes C et T apparaissent. */
function peindreBande(g, W, H, m, r) {
  const k = m.mn / MINUTES; g.fillStyle = '#fdfdfb'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(120,140,160,.1)'; for (let i = 0; i < 60; i++) g.fillRect((i / 60) * W, 0, 2, H);
  if (m.tampon) { const x = W * Math.min(1.05, k * 2.2); const d = g.createLinearGradient(0, 0, x, 0); const p = Math.max(0, 1 - k * 1.3); d.addColorStop(0, `rgba(214,72,72,${0.1 + 0.4 * p})`); d.addColorStop(0.92, `rgba(200,40,60,${0.12 + 0.55 * p})`); d.addColorStop(1, 'rgba(200,40,60,0)'); g.fillStyle = d; g.fillRect(0, 0, x, H); }
  const bande = (x, a) => { if (a <= 0) return; const d = g.createLinearGradient(x - W * 0.035, 0, x + W * 0.035, 0); d.addColorStop(0, 'rgba(176,20,82,0)'); d.addColorStop(0.3, `rgba(176,20,82,${a})`); d.addColorStop(0.7, `rgba(176,20,82,${a})`); d.addColorStop(1, 'rgba(176,20,82,0)'); g.fillStyle = d; g.fillRect(x - W * 0.035, H * 0.05, W * 0.07, H * 0.9); };
  const v = Math.max(0, Math.min(1, (k - 0.55) / 0.45)); if (r.afficheT) bande(W * 0.36, 0.9 * v); if (r.afficheC) bande(W * 0.74, 0.95 * v);
}
function Cassette({ m, r }) {
  const corps = useMemo(() => { const g = new THREE.ExtrudeGeometry(arrondi(LC - 0.08, PC - 0.08, 0.15), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.04, bevelSegments: 6, curveSegments: 14 }); return g; }, []);
  const cadre = useMemo(() => { const s = arrondi(1.0, 0.4, 0.07); s.holes.push(new THREE.Path(arrondi(0.88, 0.28, 0.04).getPoints(8))); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 10 }); }, []);
  const bande = useToile((g, w, h) => peindreBande(g, w, h, m, r), JSON.stringify([Math.round(m.mn * 4), m.tampon, m.personne, m.rdv, m.cassettes]), 760, 242);
  const textes = useToile((g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.15}px ${POLICE}`; g.fillText('T', w * 0.587, h * 0.15); g.fillText('C', w * 0.753, h * 0.15); g.font = `800 ${h * 0.12}px ${POLICE}`; g.fillText('S', w * 0.2, h * 0.16); g.font = `700 ${h * 0.1}px ${POLICE}`; g.fillStyle = '#1f62d6'; g.fillText('VIH', w * 0.93, h * 0.5); g.fillStyle = '#5b6b84'; g.fillText(PERSONNES[m.personne].nom, w * 0.66, h * 0.88); }, `cass${m.personne}`, 1200, 450);
  const goutte = useRef(); useAnime((_, dt) => { const o = goutte.current; o.userData.k = (o.userData.k ?? 0) + ((m.sang ? 1 : 0) - (o.userData.k ?? 0)) * Math.min(1, dt * (m.sang ? 2.2 : 12)); o.scale.set(0.115 * o.userData.k + 1e-4, 0.115 * o.userData.k + 1e-4, 0.03); });
  return (
    <group>
      <mesh geometry={corps} castShadow receiveShadow><meshPhysicalMaterial color="#f6f8fb" roughness={0.42} clearcoat={0.35} /></mesh><mesh position={[0, 0, 0.158]}><planeGeometry args={[LC, PC]} /><meshBasicMaterial map={textes} transparent toneMapped={false} /></mesh>
      <mesh position={[0.38, 0, 0.161]}><planeGeometry args={[0.9, 0.29]} /><meshBasicMaterial map={bande} toneMapped={false} /></mesh><mesh geometry={cadre} position={[0.38, 0, 0.155]} castShadow><meshPhysicalMaterial color="#e6ecf3" roughness={0.4} clearcoat={0.4} /></mesh>
      <mesh position={[-0.69, 0, 0.158]}><circleGeometry args={[0.15, 40]} /><meshStandardMaterial color={m.tampon ? '#e9c3c0' : '#dfe5ec'} roughness={0.8} /></mesh><mesh position={[-0.69, 0, 0.162]} castShadow><torusGeometry args={[0.165, 0.028, 16, 48]} /><meshPhysicalMaterial color="#e6ecf3" roughness={0.4} clearcoat={0.4} /></mesh>
      <mesh ref={goutte} position={[-0.69, 0, 0.165]}><sphereGeometry args={[1, 28, 18]} /><meshPhysicalMaterial color="#a8161b" roughness={0.12} clearcoat={1} /></mesh>
    </group>
  );
}
/** Pipette souple (sang) ; petit flacon à goutte (liquide). Pointe à l'origine. */
const Pipette = (p) => <group {...p}><mesh position={[0, 0.17, 0]} castShadow><cylinderGeometry args={[0.026, 0.01, 0.34, 18]} /><meshPhysicalMaterial color="#c9252b" roughness={0.12} clearcoat={1} transparent opacity={0.9} /></mesh><mesh position={[0, 0.44, 0]} castShadow><cylinderGeometry args={[0.028, 0.026, 0.2, 18]} /><meshPhysicalMaterial color="#e9f2f7" roughness={0.12} transparent opacity={0.55} /></mesh><mesh position={[0, 0.63, 0]} castShadow><capsuleGeometry args={[0.055, 0.12, 8, 20]} /><meshPhysicalMaterial color="#e9f2f7" roughness={0.2} transparent opacity={0.7} /></mesh></group>;
const Flaconnet = (p) => <group {...p}><mesh position={[0, 0.08, 0]} castShadow><coneGeometry args={[0.035, 0.16, 20]} /><meshStandardMaterial color="#f4f7fa" roughness={0.4} /></mesh><mesh position={[0, 0.16, 0]} rotation={[Math.PI, 0, 0]}><cylinderGeometry args={[0.035, 0.035, 0.02, 20]} /><meshStandardMaterial color="#f4f7fa" /></mesh><mesh position={[0, 0.21, 0]} castShadow><cylinderGeometry args={[0.08, 0.08, 0.08, 26]} /><meshStandardMaterial color="#1f62d6" roughness={0.45} /></mesh><mesh position={[0, 0.45, 0]} castShadow><capsuleGeometry args={[0.12, 0.2, 10, 28]} /><meshPhysicalMaterial color="#bfe0f5" roughness={0.18} transparent opacity={0.75} clearcoat={0.8} /></mesh></group>;
function Minuteur({ m }) {
  const tex = useToile((g, w, h) => { const c = w / 2; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.beginPath(); g.moveTo(c, c); g.arc(c, c, w * 0.42, -Math.PI / 2, -Math.PI / 2 + (m.mn / MINUTES) * Math.PI * 2); g.closePath(); g.fillStyle = m.mn >= MINUTES ? '#bfe8cd' : '#ffe0b0'; g.fill(); g.strokeStyle = '#10233f'; g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i / 15) * Math.PI * 2; g.lineWidth = i % 5 ? 4 : 9; g.beginPath(); g.moveTo(c + Math.cos(a) * w * 0.4, c + Math.sin(a) * w * 0.4); g.lineTo(c + Math.cos(a) * w * 0.45, c + Math.sin(a) * w * 0.45); g.stroke(); } g.font = `800 ${h * 0.27}px ${POLICE}`; g.fillText(fr(m.mn, 0), c, c * 0.95); g.font = `700 ${h * 0.12}px ${POLICE}`; g.fillText('min', c, c * 1.38); }, `min${Math.round(m.mn * 4)}`, 420, 420);
  return <group><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.42, 0.42, 0.16, 56]} /><meshPhysicalMaterial color="#e06a1a" roughness={0.4} clearcoat={0.5} /></mesh><mesh position={[0, 0, 0.082]}><circleGeometry args={[0.37, 56]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh><mesh position={[0, 0.48, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.1, 22]} /><meshStandardMaterial color="#8f98a3" metalness={0.8} roughness={0.25} /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.24, -0.42, 0]} rotation={[0, 0, s * 0.5]} castShadow><capsuleGeometry args={[0.035, 0.1, 6, 14]} /><meshStandardMaterial color="#8f98a3" metalness={0.8} roughness={0.25} /></mesh>)}</group>;
}
const [LF, HF] = [1.86, 1.5];
export function dessinerFiche(g, W, H, m) {
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, W, H); g.fillStyle = '#1f62d6'; g.fillRect(0, 0, W, H * 0.15); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `800 ${H * 0.082}px ${POLICE}`; g.fillText('Résultats confidentiels', W * 0.04, H * 0.08);
  LISTE_PERSONNES.forEach((p, i) => { const y = H * (0.265 + i * 0.205); const s = statut(m, p); const f = m.fiches.filter((x) => x.p === p && x.juste).at(-1); const on = m.personne === p; g.fillStyle = on ? '#e2ebfb' : '#f3f2ea'; g.beginPath(); g.roundRect(W * 0.03, y - H * 0.088, W * 0.94, H * 0.176, 12); g.fill(); if (on) { g.strokeStyle = '#1f62d6'; g.lineWidth = 5; g.stroke(); } g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${H * 0.075}px ${POLICE}`; g.fillText(PERSONNES[p].nom, W * 0.06, y); g.textAlign = 'right'; g.fillStyle = s === 'positif' ? '#8a4bb0' : s ? '#1f7a44' : f ? '#b36a00' : '#8a97a8'; g.fillText(s ? LECTURES[s] : f ? (f.lu === 'nul' ? 'à refaire' : 'trop tôt') : '…', W * 0.94, y); });
}
export function PosteDepistage({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.2); const [pip, fla] = [useRef(), useRef()];
  // Les bandes de la cassette en cours : calculées pour toute la durée de la migration.
  const vues = { afficheC: m.tampon && !r.abimee, afficheT: m.tampon && !r.abimee && r.anticorps };
  useAnime(() => { for (const [ref, nom, repos, dessus] of [[pip, 'sang', [0.92, 0.66, 1.18], [-1.17, 0.9, 1.2]], [fla, 'tampon', [1.24, 0.66, 1.02], [-1.17, 0.92, 1.2]]]) { const k = g.current.nom === nom && g.current.u < 1 ? plateau(g.current.u, 0.35, 0.7) : 0; ref.current.position.set(...repos.map((x, i) => x + (dessus[i] - x) * k)); ref.current.position.y += 0.35 * Math.sin(Math.PI * k) * (k < 1 ? 1 : 0); } });
  const fiche = useToile((c, w, h) => dessinerFiche(c, w, h, m), JSON.stringify([m.fiches, m.personne]), 900, Math.round((900 * HF) / LF));
  return (
    <>
      <Chambre />
      {LISTE_PERSONNES.map((p, i) => { const on = m.personne === p; return (
        <Interactif key={p} nom={`${PERSONNES[p].nom} : ${PERSONNES[p].dit}`} halo={false} hauteurNom={2.05} onSelect={() => actions.personne(p)} position={[-1.72 + i * 0.78, 0, on ? -0.75 : -1.25]}>
          <group rotation={[0, -Math.PI / 2 + 0.12, 0]}><Habitant qui={i % 2 ? 'femme' : 'homme'} allure={[1, 0, 4, 3][i]} teint={[2, 0, 3, 1][i]} pose="debout" manches={false} detail={on ? 'proche' : 'auto'} phase={i * 2} /></group>
          <Ecriteau texte={PERSONNES[p].nom} sous={on ? (m.rdv ? 'trois mois plus tard' : PERSONNES[p].dit.replace('a pris un risque il y a 10 jours', 'risque pris il y a 10 jours')) : ''} l={on ? 1.2 : 0.7} h={on ? 0.36 : 0.22} fond={on ? '#fff0c2' : '#fdfbf4'} position={[0, on ? 2.1 : 1.82, 0.1]} />
        </Interactif>); })}
      <mesh position={[-0.28, 0.31, 1.0]} castShadow receiveShadow><boxGeometry args={[3.5, 0.62, 0.86]} /><meshStandardMaterial color="#dfe8ee" roughness={0.5} /></mesh><mesh position={[-0.28, 0.635, 1.0]} castShadow receiveShadow><boxGeometry args={[3.6, 0.04, 0.94]} /><meshStandardMaterial color="#5f9fb3" roughness={0.4} /></mesh>
      <Interactif {...prise('cassette-test', { nom: !m.sang ? 'Déposer la goutte de sang' : !m.tampon ? 'Ajouter le liquide' : 'Cassette de dépistage', hauteurNom: 0.75, onSelect: !m.sang ? actions.sang : !m.tampon ? actions.tampon : () => actions.voir('cassette-test') })} position={[-0.5, 0.96, 0.98]} rotation={[-0.72, 0, 0]}><Cassette m={m} r={vues} /></Interactif>
      <Interactif nom="Déposer la goutte de sang" halo={false} hauteurNom={0.9} onSelect={actions.sang}><group ref={pip}><Pipette /></group></Interactif><Interactif nom="Ajouter le liquide" halo={false} hauteurNom={0.9} onSelect={actions.tampon}><group ref={fla}><Flaconnet /></group></Interactif>
      <Interactif {...prise('minuteur-test', { hauteurNom: 0.75 })} position={[2.02, 1.18, 0.1]}><Minuteur m={m} /></Interactif><mesh position={[2.02, 0.34, 0.05]} castShadow receiveShadow><boxGeometry args={[0.8, 0.68, 0.6]} /><meshStandardMaterial color="#dfe8ee" roughness={0.5} /></mesh>
      <Interactif nom={m.rdv ? 'Revenir à aujourd’hui' : 'Revoir la personne trois mois plus tard'} halo={false} hauteurNom={0.5} onSelect={() => actions.rdv(m.rdv ? 0 : 1)} position={[1.36, 1.18, -0.1]}><Calendrier rdv={m.rdv} /></Interactif>
      <Interactif nom="Fiche des résultats" halo={false} hauteurNom={0.95} onSelect={() => {}} position={[1.72, 2.66, -0.5]}><mesh castShadow position={[0, 0, -0.035]}><boxGeometry args={[LF + 0.08, HF + 0.08, 0.06]} /><meshStandardMaterial color="#1b3d78" roughness={0.6} /></mesh><mesh><planeGeometry args={[LF, HF]} /><meshBasicMaterial map={fiche} toneMapped={false} /></mesh></Interactif>
    </>
  );
}
function Calendrier({ rdv }) {
  const tex = useToile((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = rdv ? '#7a4bb0' : '#1f8f52'; g.fillRect(0, 0, w, h * 0.34); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.17}px ${POLICE}`; g.fillText('rendez-vous', w / 2, h * 0.18, w * 0.9); g.fillStyle = '#10233f'; g.font = `800 ${h * 0.22}px ${POLICE}`; g.fillText(rdv ? '3 mois' : 'aujour-', w / 2, h * 0.54); g.fillText(rdv ? 'après' : 'd’hui', w / 2, h * 0.79); }, `cal${rdv}`, 360, 340);
  return <group><mesh castShadow position={[0, 0, -0.03]}><boxGeometry args={[0.58, 0.55, 0.05]} /><meshStandardMaterial color="#c9b48a" roughness={0.6} /></mesh><mesh><planeGeometry args={[0.54, 0.51]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh><mesh position={[0, -0.72, -0.04]} castShadow><cylinderGeometry args={[0.022, 0.022, 0.9, 12]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.35} /></mesh><mesh position={[0, -1.15, -0.04]} castShadow><cylinderGeometry args={[0.2, 0.22, 0.05, 28]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.35} /></mesh></group>;
}
