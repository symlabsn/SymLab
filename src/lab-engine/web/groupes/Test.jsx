'use client';
// Test de groupe : quatre tubes de sang, quatre flacons compte-gouttes, une carte à quatre cases que l'on balance, une loupe, des fiches.
import { useRef } from 'react';
import { GROUPES, LISTE_MALADES, LISTE_TESTS, MALADES, TESTS, carteJuste, reaction } from '@/lab-engine/models/groupes/modele';
import { signe } from '@/lab-engine/models/groupes/moteur';
import { CompteGouttes } from '../acides/Verrerie';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { Melange } from '../svt3d/agglutination';
import { Bulle } from '../svt3d/loupe';
import { COULEUR, FLACON, peindreGoutte, prises, suivant } from './noms';

const POLICE = 'system-ui, sans-serif'; const [LC, HC] = [2.5, 1.02]; const CARTE = [0.66, 0.74, 0.85]; const PENTE = -0.72;
const [Y0, Z0] = [1.1, -0.35];
const xCase = (i) => 0.14 + i * 0.24;
export function dessinerCarte(g, W, H, m, k) {
  g.fillStyle = '#fdfdfb'; g.fillRect(0, 0, W, H); g.fillStyle = '#c8241c'; g.fillRect(0, 0, W, H * 0.17); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `800 ${H * 0.1}px ${POLICE}`; g.fillText(`Carte de ${MALADES[m.malade].nom}`, W * 0.025, H * 0.09); g.textAlign = 'right'; g.font = `700 ${H * 0.075}px ${POLICE}`; g.fillText('test de groupe sanguin', W * 0.975, H * 0.09);
  LISTE_TESTS.forEach((t, i) => {
    const [X, Y, R] = [W * xCase(i), H * 0.54, W * 0.094]; const mis = m.verses.includes(t);
    g.fillStyle = { A: '#1b4fae', B: '#8a6100', D: '#33445e', T: '#33445e' }[t]; g.textAlign = 'center'; g.font = `800 ${H * 0.095}px ${POLICE}`; g.fillText(TESTS[t].court, X, H * 0.925); g.fillStyle = '#f1f4f7'; g.beginPath(); g.arc(X, Y, R * 1.08, 0, 7); g.fill(); g.strokeStyle = m.vue === t ? '#1553c1' : '#aeb9c6'; g.lineWidth = m.vue === t ? W * 0.008 : W * 0.003; g.stroke();
    if (m.sang) peindreGoutte(g, X, Y, R * (mis ? 0.93 : 0.62), mis && reaction(m.malade, t) ? k : 0, i * 5 + LISTE_MALADES.indexOf(m.malade) * 3 + 2, mis ? FLACON[t][0] : null);
  });
}
const uCase = (t) => (xCase(LISTE_TESTS.indexOf(t)) - 0.5) * LC;
function Carte({ m, r, g, actions }) {
  const k = Math.round(r.k * 24) / 24; const tex = useToile((c, w, h) => dessinerCarte(c, w, h, m, k), JSON.stringify([m.malade, m.sang, m.verses, m.vue, k]), 1200, Math.round((1200 * HC) / LC)); const ref = useRef(); const pip = useRef(); const etat = useRef(); etat.current = m.marche;
  useAnime((t, dt) => { const b = etat.current ? 1 : 0; const o = ref.current; o.userData.k = (o.userData.k ?? 0) + (b - (o.userData.k ?? 0)) * Math.min(1, dt * 4); o.rotation.set(PENTE + 0.1 * o.userData.k * Math.sin(t * 4), 0, 0.09 * o.userData.k * Math.cos(t * 4)); const on = g.current.nom === 'deposer' && g.current.u < 1; const w = on ? plateau(g.current.u, 0.2, 0.8) : 0; pip.current.visible = w > 0.01; pip.current.position.set((xCase(Math.min(3, Math.max(0, ((g.current.u - 0.2) / 0.6) * 3))) - 0.5) * LC, -0.02 + 0.6 * (1 - w), 0.16 + 0.5 * (1 - w)); });
  return (
    <group ref={ref}>
      <mesh castShadow receiveShadow position={[0, 0, -0.035]}><boxGeometry args={[LC + 0.05, HC + 0.05, 0.06]} /><meshStandardMaterial color="#ffffff" roughness={0.5} /></mesh>
      <mesh position={[0, 0, 0.001]} receiveShadow onClick={(e) => { e.stopPropagation(); const i = Math.round((e.uv.x - 0.14) / 0.24); actions.regarder(LISTE_TESTS[Math.min(3, Math.max(0, i))]); }}><planeGeometry args={[LC, HC]} /><meshPhysicalMaterial map={tex} roughness={0.35} clearcoat={0.5} /></mesh>
      <group ref={pip} rotation={[0.75, 0, 0]}><CompteGouttes scale={0.95} /></group>
    </group>
  );
}
/** Flacon compte-gouttes : il se lève, se retourne au-dessus de sa case, puis revient. */
function Goutteur({ t, i, m, g, actions }) {
  const ref = useRef(); const [c, bord] = FLACON[t]; const x0 = -1.72 + i * 0.36; const mis = m.verses.includes(t);
  const tex = useToile((d, w, h) => { d.fillStyle = '#fffdf6'; d.fillRect(0, 0, w, h); d.fillStyle = bord; d.fillRect(0, 0, w, h * 0.16); d.fillRect(0, h * 0.84, w, h * 0.16); d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillStyle = '#10233f'; d.font = `800 ${h * 0.34}px ${POLICE}`; d.fillText(TESTS[t].court, w / 2, h * 0.52, w * 0.5); }, `goutteur${t}`, 320, 200);
  useAnime(() => { const on = g.current.nom === `verser${t}` && g.current.u < 1; const k = on ? plateau(g.current.u, 0.3, 0.72) : 0; const bout = [CARTE[0] + uCase(t), CARTE[1] + 0.98, CARTE[2] - 0.02]; ref.current.position.set(x0 + (bout[0] - x0) * k, Y0 + (bout[1] - Y0) * k + 0.25 * Math.sin(Math.PI * k), Z0 + (bout[2] - Z0) * k); ref.current.rotation.z = Math.PI * k; });
  return (
    <group ref={ref}>
      <Interactif nom={mis ? `${TESTS[t].nom} : déjà versé` : `Verser : ${TESTS[t].nom}`} halo={false} hauteurNom={1.1} onSelect={() => actions.verser(t)}>
        <mesh position={[0, 0.25, 0]} castShadow><cylinderGeometry args={[0.15, 0.15, 0.5, 32]} /><meshPhysicalMaterial color={c} roughness={0.12} transparent opacity={0.78} clearcoat={1} /></mesh><mesh position={[0, 0.54, 0]} castShadow><cylinderGeometry args={[0.07, 0.15, 0.09, 32]} /><meshPhysicalMaterial color={c} roughness={0.12} transparent opacity={0.78} clearcoat={1} /></mesh>
        <mesh position={[0, 0.63, 0]} castShadow><cylinderGeometry args={[0.075, 0.085, 0.12, 28]} /><meshStandardMaterial color={bord} roughness={0.4} /></mesh><mesh position={[0, 0.75, 0]} castShadow><coneGeometry args={[0.042, 0.16, 22]} /><meshStandardMaterial color="#f4f6f8" roughness={0.4} /></mesh>
        <mesh position={[0, 0.25, 0]} rotation={[0, Math.PI, 0]}><cylinderGeometry args={[0.153, 0.153, 0.27, 36, 1, true, Math.PI * 0.32, Math.PI * 1.36]} /><meshStandardMaterial map={tex} roughness={0.7} side={2} /></mesh>
      </Interactif>
    </group>
  );
}
function TubeMalade({ p, m, i, actions }) {
  const on = m.malade === p; const tex = useToile((g, w, h) => { g.fillStyle = on ? '#1553c1' : '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = on ? '#ffffff' : '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * 0.6}px ${POLICE}`; g.fillText(MALADES[p].nom, w / 2, h * 0.54, w * 0.92); }, `tm${p}${on}`, 240, 90);
  return (
    <Interactif nom={`Tester le sang de ${MALADES[p].nom}`} halo={false} hauteurNom={0.95} onSelect={() => actions.malade(p)} position={[-0.45 + i * 0.3, 0, 0]}>
      <group position={[0, on ? 0.12 : 0, 0]}>
        <mesh position={[0, 0.38, 0]}><cylinderGeometry args={[0.07, 0.058, 0.5, 24]} /><meshPhysicalMaterial color="#8d1115" roughness={0.2} clearcoat={0.9} /></mesh><mesh position={[0, 0.42, 0]} renderOrder={4}><cylinderGeometry args={[0.078, 0.066, 0.62, 26, 1, true]} /><meshPhysicalMaterial color="#e9f4f8" transparent opacity={0.4} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><mesh position={[0, 0.77, 0]} castShadow><cylinderGeometry args={[0.092, 0.092, 0.15, 24]} /><meshStandardMaterial color="#7a4bb0" roughness={0.45} /></mesh>
      </group>
      <mesh position={[0, 0.1, 0.172]}><planeGeometry args={[0.28, 0.13]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </Interactif>
  );
}
// ——— Fiches des quatre malades : groupe et rhésus à noter
const [LF, HF] = [1.72, 1.9];
export function dessinerFiches(g, W, H, m, lisible) {
  g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${H * 0.062}px ${POLICE}`; g.fillText('Cartes de groupe', W * 0.05, H * 0.075); g.font = `700 ${H * 0.042}px ${POLICE}`; g.fillStyle = '#53627a'; g.textAlign = 'center'; g.fillText('groupe', W * 0.56, H * 0.155); g.fillText('rhésus', W * 0.83, H * 0.155);
  LISTE_MALADES.forEach((p, i) => {
    const y = H * (0.29 + i * 0.195); const on = m.malade === p; const c = m.cartes[p]; const juste = carteJuste(m, p); g.fillStyle = on ? '#e3edfb' : '#f3f6fa'; g.beginPath(); g.roundRect(W * 0.03, y - H * 0.083, W * 0.94, H * 0.166, H * 0.03); g.fill(); if (juste) { g.strokeStyle = '#1f9a4d'; g.lineWidth = W * 0.009; g.stroke(); }
    g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${H * 0.062}px ${POLICE}`; g.fillText(MALADES[p].nom, W * 0.065, y); g.textAlign = 'center';
    [[0.56, 0.24, c.g || '?', c.g ? COULEUR[c.g] : '#dbe2ea', c.g], [0.83, 0.2, c.rh ? signe(c.rh) : '?', c.rh ? '#1f9a58' : '#dbe2ea', c.rh]].forEach(([x, l, t, f, plein]) => { g.globalAlpha = on && lisible ? 1 : plein ? 0.85 : 0.6; g.fillStyle = f; g.beginPath(); g.roundRect(W * (x - l / 2), y - H * 0.055, W * l, H * 0.11, H * 0.03); g.fill(); g.fillStyle = plein ? '#fff' : '#53627a'; g.font = `800 ${H * 0.075}px ${POLICE}`; g.fillText(t, W * x, y + 2); g.globalAlpha = 1; });
  });
}
export function PosteTest({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.4); const p = MALADES[m.malade]; const mis = m.verses.includes(m.vue); const anti = m.vue !== 'T' && mis ? [m.vue] : []; const lie = mis && reaction(m.malade, m.vue) && r.k > 0.25;
  const tex = useToile((c, w, h) => dessinerFiches(c, w, h, m, r.lisible), JSON.stringify([m.cartes, m.malade, r.lisible]), 1000, Math.round((1000 * HF) / LF));
  const noter = (e) => { e.stopPropagation(); const [u, v] = [e.uv.x, 1 - e.uv.y]; const i = Math.round((v - 0.29) / 0.195); const q = LISTE_MALADES[i]; if (!q) return; if (q !== m.malade || u < 0.42) { if (q !== m.malade) actions.malade(q); return; } if (u < 0.7) actions.noter({ g: suivant(m.cartes[q].g) }); else actions.noter({ rh: m.cartes[q].rh === '+' ? '-' : '+' }); };
  return (
    <>
      <Bulle rayon={0.76} fond="#f6e8c4" position={[0.0, 2.72, -0.75]}><Melange key={m.malade} ags={GROUPES[p.groupe].antigenes} rh={p.rh === '+'} anti={anti} mele={mis} lie={!!lie} arrive={m.sang ? 1 : 0} graine={17} /></Bulle>
      <mesh position={[0.0, 0.98, -0.88]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.9, 18]} /><meshStandardMaterial color="#c3cbd4" metalness={0.8} roughness={0.25} /></mesh><mesh position={[0.0, 0.03, -0.88]}><cylinderGeometry args={[0.3, 0.34, 0.06, 36]} /><meshStandardMaterial color="#2b3440" roughness={0.45} /></mesh>
      <Ecriteau texte={`case ${TESTS[m.vue].court}`} sous={!m.sang ? 'vide' : !mis ? 'sang seul' : lie ? 'des amas' : r.lisible ? 'pas d’amas' : 'en attente'} fond={lie ? '#f7d5cf' : r.lisible ? '#e1f1df' : '#fdf6e3'} l={1.02} h={0.4} position={[0.05, 1.46, -0.5]} />
      <Interactif {...prise('serums-tests', { nom: undefined })}>{LISTE_TESTS.map((t, i) => <Goutteur key={t} t={t} i={i} m={m} g={g} actions={actions} />)}<mesh position={[-1.18, Y0 - 0.03, Z0]} castShadow receiveShadow><boxGeometry args={[1.56, 0.06, 0.44]} /><meshStandardMaterial color="#f2f6fa" roughness={0.35} /></mesh>{[-1.9, -0.46].map((x) => <mesh key={x} position={[x, Y0 / 2 - 0.03, Z0]} castShadow><boxGeometry args={[0.06, Y0 - 0.06, 0.4]} /><meshStandardMaterial color="#c3cfdb" roughness={0.4} metalness={0.3} /></mesh>)}</Interactif>
      <group position={[-1.24, 0, 0.85]}><mesh position={[0, 0.1, 0]} castShadow receiveShadow><boxGeometry args={[1.24, 0.2, 0.32]} /><meshStandardMaterial color="#dfe6ee" roughness={0.4} /></mesh>{LISTE_MALADES.map((x, i) => <TubeMalade key={x} p={x} m={m} i={i} actions={actions} />)}</group>
      <Interactif {...prise('carte-test', { nom: undefined })} position={CARTE}><Carte m={m} r={r} g={g} actions={actions} /><mesh position={[0, -0.45, -0.05]} castShadow><cylinderGeometry args={[0.16, 0.24, 0.34, 32]} /><meshStandardMaterial color="#2b3440" roughness={0.45} metalness={0.3} /></mesh></Interactif>
      <Interactif nom="Cartes de groupe" halo={false} hauteurNom={1.2} onSelect={() => {}} position={[1.62, 2.38, -0.35]} rotation={[-0.05, -0.1, 0]}><mesh castShadow position={[0, 0, -0.045]}><boxGeometry args={[LF + 0.1, HF + 0.1, 0.08]} /><meshStandardMaterial color="#33506f" roughness={0.45} metalness={0.3} /></mesh><mesh position={[0, 0, 0.001]} onClick={noter}><planeGeometry args={[LF, HF]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></Interactif>
      <mesh position={[1.62, 0.7, -0.5]} castShadow><cylinderGeometry args={[0.04, 0.04, 1.42, 18]} /><meshStandardMaterial color="#8c98a6" metalness={0.8} roughness={0.3} /></mesh>
    </>
  );
}
