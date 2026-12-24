'use client';
// Une écharde dans la peau : microbes, signaux d'alerte, petit vaisseau qui s'élargit, plasma, globules blancs, pus.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { DUREE_PLAIE, ETAPES, NOM_ETAPE, evolution } from '@/lab-engine/models/immunite/modele';
import { useAnime } from '../figures/Objets3D';
import { Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useToile } from '../paillasse/verres';
import { plateau, useGeste } from '../solutions/Verrerie';
import { Interactif } from '../svt3d/Ambiance';
import { alea, lisse } from '../svt3d/bruit';
import { Ecoulement, Leucocyte, ParoiVaisseau } from '../svt3d/cellules-sang';
import { BlocPeau, ECHARDE, Echarde, PEAU, hauteurPeau, surface } from '../svt3d/peau';
import { FlaconCompteGouttes } from '../svt3d/verrerie';
import { COULEUR, N_GLOBULES, ORDRE_AFFICHE, passages, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const BILLE = new THREE.SphereGeometry(1, 14, 10);
const PROF_VAISSEAU = 1.7;
const R_VAISSEAU = (rougeur) => 0.185 * (1 + 0.62 * rougeur);
const N_MICROBES = 360;
/** Places des microbes : d'abord dans le canal, puis de plus en plus loin de la pointe. */
const NICHES = (() => { const r = alea(17); return Array.from({ length: N_MICROBES }, (_, i) => { if (i < 26) { const t = 0.35 + 0.65 * r(); return [ECHARDE.x0 + (ECHARDE.x1 - ECHARDE.x0) * t + (r() - 0.5) * 0.12, ECHARDE.d1 * t + (r() - 0.5) * 0.05, 0.05 + r() * 0.08, r() * 6.28]; } const R = 0.08 + 0.72 * Math.sqrt(i / N_MICROBES); const a = i * 2.39996 + r() * 0.5; return [ECHARDE.x1 + 0.03 + Math.cos(a) * R * 1.35, Math.max(0.4, 0.98 + Math.sin(a) * R * 0.8), 0.05 + r() * 0.12, r() * 6.28]; }); })();
const CIBLES = Array.from({ length: N_GLOBULES }, (_, i) => { const a = i * 2.39996 + 0.9; const R = 0.16 + 0.5 * Math.sqrt(i / N_GLOBULES); return [ECHARDE.x1 + 0.04 + Math.cos(a) * R * 1.25, 1.0 + Math.sin(a) * R * 0.72]; });

/** Valeurs du modèle, rejointes en douceur, partagées par toute la scène. */
function useSuivi(m, r) {
  const s = useRef({ t: m.t, rougeur: 0, gonflement: 0, microbes: 5, alerte: 0, globules: 0 });
  useAnime((_, dt) => {
    const k = dt >= 1 ? 1 : 1 - Math.exp(-dt * 5); const x = s.current; const a = Math.min(1, 0.32 * Math.exp(-m.t / 14) + r.p.microbes / (r.p.microbes + 40));
    for (const [c, v] of [['t', m.t], ['rougeur', r.p.rougeur], ['gonflement', r.p.gonflement], ['microbes', r.p.microbes], ['globules', r.p.globules], ['alerte', a]]) x[c] += (v - x[c]) * k;
  });
  return s;
}
function Essaim({ n, geo = BILLE, poser, children, ...props }) {
  const ref = useRef(); const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t, dt) => { for (let i = 0; i < n; i++) { poser(o, t, i, dt); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); } ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[geo, undefined, n]} frustumCulled={false} raycast={() => null} {...props}>{children}</instancedMesh>;
}
function Microbes({ s }) {
  return (
    <Essaim n={N_MICROBES} castShadow poser={(o, t, i) => {
      const x = s.current; const [a, d, z, w] = NICHES[i]; const vie = lisse(0, 1, x.microbes - i + 0.2);
      o.position.set(a + Math.sin(t * 1.3 + w) * 0.008, hauteurPeau(a, d, x.gonflement) + Math.cos(t * 1.1 + w) * 0.008, z); o.rotation.set(0, 0, w); o.scale.setScalar(Math.max(1e-5, 0.029 * vie * (0.9 + 0.2 * Math.sin(w))));
    }}><meshPhysicalMaterial color={COULEUR.microbe} roughness={0.35} clearcoat={0.8} emissive="#8a5a00" emissiveIntensity={0.35} /></Essaim>
  );
}
/** Substances d'alerte : elles partent de la peau blessée et descendent vers le vaisseau. */
function Alerte({ s }) {
  const l = useMemo(() => { const r = alea(31); return Array.from({ length: 70 }, () => [r(), r(), r()]); }, []);
  return (
    <Essaim n={70} poser={(o, t, i) => {
      const x = s.current; const [a, b, c] = l[i]; const u = (a + t * 0.09) % 1; const vu = b < x.alerte * 1.1 && x.t > 0.05 ? 1 : 0;
      const X = ECHARDE.x1 + (b * 2.6 - 1.3 * x.alerte - 0.1) * (0.35 + 0.65 * u) * 0.9; const d = 0.75 + c * 0.4 + u * (PROF_VAISSEAU - 0.95 - c * 0.35);
      o.position.set(X + 0.03 * Math.sin(t * 2 + i), hauteurPeau(X, d, x.gonflement), 0.06 + 0.07 * c); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(1e-5, 0.017 * vu * Math.min(1, u * 7, (1 - u) * 7)));
    }}><meshBasicMaterial color={COULEUR.alerte} toneMapped={false} /></Essaim>
  );
}
/** Plasma qui sort du vaisseau élargi et fait gonfler le derme. */
function Plasma({ s }) {
  const l = useMemo(() => { const r = alea(44); return Array.from({ length: 80 }, () => [r(), r(), r(), r()]); }, []);
  return (
    <Essaim n={80} renderOrder={5} poser={(o, t, i) => {
      const x = s.current; const [a, b, c, e] = l[i]; const u = (a + t * 0.07) % 1; const vu = b < (x.rougeur - 0.2) * 1.4 ? 1 : 0; const sens = e < 0.72 ? -1 : 1;
      const X = (c - 0.5) * 2.5; const d = PROF_VAISSEAU + sens * (R_VAISSEAU(x.rougeur) + 0.03 + u * (sens < 0 ? 0.75 : 0.22));
      o.position.set(X + 0.05 * Math.sin(u * 5 + i), hauteurPeau(X, d, x.gonflement), 0.05 + 0.1 * e); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(1e-5, (0.022 + 0.018 * e) * vu * Math.min(1, u * 6, (1 - u) * 5)));
    }}><meshPhysicalMaterial color={COULEUR.plasma} roughness={0.1} clearcoat={1} transparent opacity={0.8} /></Essaim>
  );
}
/** Globules blancs : ils roulent sur la paroi, la traversent, rampent jusqu'aux microbes et les avalent. */
function Globules({ m, s }) {
  const l = useRef([]); const quand = passages(m.defenses, m.lave);
  useAnime((t) => {
    const x = s.current; const yv = hauteurPeau(0, PROF_VAISSEAU, x.gonflement); const R = R_VAISSEAU(x.rougeur);
    l.current.forEach((g, i) => {
      if (!g) return;
      const q = quand[i]; const w = q ? Math.min(1, Math.max(0, (x.t - q[0] + 3) / 3.6)) : 0; const mort = q ? 1 - lisse(q[1], q[1] + 4, x.t) : 0;
      const [cx, cd] = CIBLES[i]; const xs = cx * 0.7 + (i % 2 ? 0.34 : -0.3); const roule = Math.min(1, w / 0.38); const passe = lisse(0.34, 0.58, w); const va = lisse(0.55, 1, w);
      const yLumen = yv + R * 0.5; const yHors = yv + R + 0.24; const yBut = hauteurPeau(cx, cd, x.gonflement);
      g.position.set((xs - 1.0 * (1 - roule)) * (1 - va) + cx * va + 0.02 * Math.sin(t * 0.9 + i), (yLumen + (yHors - yLumen) * passe) * (1 - va) + yBut * va + 0.015 * Math.cos(t * 0.8 + 2 * i), 0.13 + 0.09 * (i % 3) * va);
      const mince = Math.sin(Math.PI * passe); const e = 0.135 * Math.min(1, w * 9) * mort;
      g.scale.set(Math.max(1e-5, e * (1 - 0.45 * mince)), Math.max(1e-5, e * (1 + 0.5 * mince)), Math.max(1e-5, e * (1 - 0.25 * mince)));
      g.rotation.z = roule < 1 ? -roule * 6 : 0.25 * Math.sin(t * 0.5 + i); g.children[1].visible = w >= 1 && x.t > (q?.[0] ?? 0) + 0.8;
    });
  });
  return Array.from({ length: N_GLOBULES }, (_, i) => (
    <group key={i} ref={(g) => { l.current[i] = g; }} raycast={() => null}>
      <Leucocyte type="polynucleaire" rotation={[0, 0, i]} />
      <group>{[0.4, 2.3, 4.4].slice(0, 1 + (i % 3)).map((a) => <mesh key={a} geometry={BILLE} position={[Math.cos(a + i) * 0.52, Math.sin(a + i) * 0.52, 0.5]} scale={0.17}><meshStandardMaterial color={COULEUR.microbe} emissive="#8a5a00" emissiveIntensity={0.4} /></mesh>)}</group>
    </group>
  ));
}
/** Pus : microbes et globules blancs morts, autour de la pointe. */
function Pus({ s }) {
  const ref = useRef();
  useAnime(() => { const x = s.current; const k = lisse(0.3, 0.62, x.globules) * lisse(7, 15, x.t) * (0.4 + 0.6 * lisse(2, 40, x.microbes)); ref.current.position.set(ECHARDE.x1 + 0.03, hauteurPeau(ECHARDE.x1, 0.9, x.gonflement), 0.02); ref.current.scale.set(Math.max(1e-4, 0.4 * k), Math.max(1e-4, 0.33 * k), Math.max(1e-4, 0.09 * k)); });
  return <mesh ref={ref} geometry={BILLE} raycast={() => null}><meshPhysicalMaterial color="#f0e4b0" roughness={0.25} clearcoat={0.8} transparent opacity={0.8} /></mesh>;
}
function Vaisseau({ m, s }) {
  const ref = useRef(); const paroi = useRef(); const grave = m.defenses === 'faibles';
  const largeur = R_VAISSEAU(0) * 0.86; const flux = useRef();
  useAnime(() => { const x = s.current; const R = R_VAISSEAU(x.rougeur); ref.current.position.y = hauteurPeau(0, PROF_VAISSEAU, x.gonflement); paroi.current.scale.set(1, R, R); flux.current.scale.set(1, R / R_VAISSEAU(0), R / R_VAISSEAU(0)); });
  const [vitesse, nombre] = [0.55, 46];
  return (
    <group ref={ref} position={[0, 1, 0.02]}>
      <group ref={paroi}><ParoiVaisseau l={2 * PEAU.b + 0.02} r={1} ep={0.17} couleurs={['#f0a596', '#c9584b', '#d98776']} /></group>
      <group ref={flux}><Ecoulement l={2 * PEAU.b - 0.05} r={largeur} nombre={nombre + (m.t > 2 ? 26 : 0)} taille={0.072} vitesse={vitesse} blancs={grave ? [] : ['lymphocyte']} plaquettes={7} /></group>
      <Essaim n={26} poser={(o, t, i) => { const x = s.current; const vu = i < (x.microbes - 200) / 5 ? 1 : 0; const u = (i * 0.618 + t * 0.1) % 1; o.position.set((u - 0.5) * 2.9, 0.16 * Math.sin(i * 2.3), 0.12 + 0.05 * Math.cos(i)); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(1e-5, 0.03 * vu * Math.min(1, u * 9, (1 - u) * 9))); }}><meshStandardMaterial color={COULEUR.microbe} emissive="#8a5a00" emissiveIntensity={0.7} /></Essaim>
    </group>
  );
}
/** Flacon d'antiseptique : il vient au-dessus de la plaie, puis un film brun reste sur la peau. */
function Antiseptique({ m, g, s }) {
  const ref = useRef(); const film = useRef(); const gouttes = useRef();
  useAnime((t) => {
    const on = g.current.nom === 'laver' && g.current.u < 1; const u = on ? plateau(g.current.u, 0.3, 0.75) : 0;
    ref.current.position.set(-1.72 + 2.55 * u, 3.3 * u, 1.12 - 1.0 * u); ref.current.rotation.set(0, 0, 2.2 * lisse(0.6, 1, u)); gouttes.current.visible = on && g.current.u > 0.3 && g.current.u < 0.75;
    gouttes.current.children.forEach((c, i) => { const q = (t * 1.6 + i / 5) % 1; c.position.set(0.3, 3.4 - q * 0.6, 0.08); });
    const age = m.lave === null ? 9 : m.t - m.lave; const k = m.lave === null || (on && g.current.u < 0.4) ? 0 : 1 - lisse(3, 9, age); film.current.scale.set(0.5 * k + 1e-4, 0.07 * k + 1e-4, 0.42 * k + 1e-4); film.current.position.set(ECHARDE.x0, surface(ECHARDE.x0, s.current.gonflement) + 0.01, -0.12);
  });
  return (
    <>
      <group ref={ref}><FlaconCompteGouttes etiquette="Antiseptique" scale={8} /></group>
      <mesh ref={film} geometry={BILLE}><meshPhysicalMaterial color="#8a4412" transparent opacity={0.55} roughness={0.06} clearcoat={1} depthWrite={false} /></mesh>
      <group ref={gouttes} visible={false}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} geometry={BILLE} scale={[0.035, 0.05, 0.035]}><meshPhysicalMaterial color="#8a4412" roughness={0.05} clearcoat={1} /></mesh>)}</group>
    </>
  );
}
/** Écran : les quatre signes, puis les courbes des microbes et des globules blancs. */
export function dessinerPlaie(g, W, H, m, r) {
  g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle';
  const signes = [['rougeur', r.p.rougeur, `${fr(r.p.rougeur * 100, 0)} %`, '#ff6b57'], ['chaleur', (r.temperature - 33) / 4, `${fr(r.temperature, 1)} °C`, '#ffb03a'], ['gonflement', r.p.gonflement, `${fr(r.p.gonflement * 100, 0)} %`, '#f4d683'], ['douleur', r.douleur, `${fr(r.douleur * 100, 0)} %`, '#d79bff']];
  signes.forEach(([n, v, t, c], i) => { const x = W * (0.03 + i * 0.242); const l = W * 0.222; g.textAlign = 'left'; g.fillStyle = '#dbe7f8'; g.font = `700 ${H * 0.062}px ${POLICE}`; g.fillText(n, x, H * 0.055, l); g.fillStyle = '#22395c'; g.fillRect(x, H * 0.1, l, H * 0.05); g.fillStyle = c; g.fillRect(x, H * 0.1, l * Math.min(1, v), H * 0.05); g.font = `800 ${H * 0.07}px ${POLICE}`; g.fillText(t, x, H * 0.2, l); });
  const l = evolution(m.defenses, m.lave); const k = Math.max(1, Math.round((m.t / DUREE_PLAIE) * (l.length - 1))); const pts = []; for (let i = 0; i <= k; i += Math.max(1, Math.floor(k / 110))) pts.push([(i / (l.length - 1)) * DUREE_PLAIE, l[i]]); pts.push([m.t, r.p]);
  const max = m.defenses === 'faibles' ? 400 : 100;
  g.save(); g.translate(0, H * 0.25); g.beginPath(); g.rect(0, 0, W, H * 0.75); g.clip();
  dessinerGraphe(g, W, H * 0.75, { axeX: { min: 0, max: DUREE_PLAIE, pas: 12 }, axeY: { min: 0, max, pas: max / 4 }, titreX: `${fr(m.t, 0)} h après la blessure`, titreY: 'milliers', series: [{ couleur: '#c9a4ff', points: pts.map(([t, p]) => [t, p.globules * max]) }, { couleur: '#ffd166', points: pts.map(([t, p]) => [t, p.microbes]) }] });
  g.restore(); g.textAlign = 'right'; g.font = `800 ${H * 0.058}px ${POLICE}`; g.fillStyle = '#ffd166'; g.fillText('microbes', W * 0.96, H * 0.31); g.fillStyle = '#c9a4ff'; g.fillText('globules blancs', W * 0.96, H * 0.38);
}
function Etape({ e, n, juste, faux, onClick, ...props }) {
  const tex = useToile((g, w, h) => {
    g.fillStyle = n ? (juste ? '#d6f3dd' : faux ? '#fbdfd6' : '#dfeafc') : '#fdfbf4'; g.fillRect(0, 0, w, h); g.textBaseline = 'middle';
    g.fillStyle = n ? (juste ? '#1f8f45' : faux ? '#c9481f' : '#1553c1') : '#c6cedb'; g.beginPath(); g.arc(h * 0.5, h / 2, h * 0.34, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `800 ${h * 0.44}px ${POLICE}`; g.fillText(n || '?', h * 0.5, h * 0.53);
    g.fillStyle = '#10233f'; g.textAlign = 'left'; g.font = `800 ${h * 0.3}px ${POLICE}`; const mots = NOM_ETAPE[e].split(' '); const lignes = ['']; for (const x of mots) { const l = lignes.at(-1); if (g.measureText(`${l} ${x}`).width > w - h * 1.1) lignes.push(x); else lignes[lignes.length - 1] = l ? `${l} ${x}` : x; }
    lignes.forEach((x, i) => g.fillText(x, h * 1.0, h * (0.52 + (i - (lignes.length - 1) / 2) * 0.36)));
  }, `${e}${n}${juste}${faux}`, 620, 128);
  return (
    <Interactif nom={n ? 'Retirer de la liste' : 'Ajouter à la liste'} halo={false} hauteurNom={0.3} onSelect={onClick} {...props}>
      <mesh castShadow receiveShadow><boxGeometry args={[1.52, 0.31, 0.03]} /><meshStandardMaterial color="#e9e2d0" roughness={0.6} /></mesh><mesh position={[0, 0, 0.017]}><planeGeometry args={[1.5, 0.29]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </Interactif>
  );
}
const LEGENDE = [['microbes', COULEUR.microbe], ['signal d’alerte', COULEUR.alerte], ['plasma', COULEUR.plasma], ['globule blanc', COULEUR.globule]];
export function Legende({ items, l = 1.7, h = 0.36, ...props }) {
  const tex = useToile((g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `800 ${H * 0.29}px ${POLICE}`; items.forEach(([t, c], i) => { const [x, y] = [W * (0.06 + (i % 2) * 0.44), H * (0.28 + Math.floor(i / 2) * 0.46)]; g.fillStyle = c; g.beginPath(); g.arc(x, y, H * 0.13, 0, 7); g.fill(); g.fillStyle = '#10233f'; g.fillText(t, x + H * 0.22, y + H * 0.01, W * 0.36); }); }, `legende${items.map(([t]) => t).join()}`, 1100, Math.round((1100 * h) / l));
  return <group {...props}><group position={[0, h / 2 + 0.02, 0]} rotation={[-0.35, 0, 0]}><mesh castShadow receiveShadow><boxGeometry args={[l, h, 0.03]} /><meshStandardMaterial color="#e9e2d0" /></mesh><mesh position={[0, 0, 0.017]}><planeGeometry args={[l - 0.02, h - 0.02]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></group></group>;
}
export function PostePlaie({ m, r, actions, sel }) {
  const prise = prises(actions, sel); const { g } = useGeste(m, 2.6); const s = useSuivi(m, r);
  const titre = useToile((c, w, h) => { c.fillStyle = '#27476f'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${h * 0.56}px ${POLICE}`; c.fillText('Range les 5 étapes', w / 2, h * 0.54); }, 'titre-etapes', 760, 110);
  return (
    <>
      <group position={[-0.42, 0, -0.1]}>
        <mesh position={[0, 0.06, -PEAU.p / 2]} castShadow receiveShadow><boxGeometry args={[2 * PEAU.b + 0.3, 0.12, PEAU.p + 0.35]} /><meshPhysicalMaterial color="#3b2a20" roughness={0.45} clearcoat={0.5} /></mesh>
        <group position={[0, 0.12, 0]}>
          <Interactif {...prise('peau-coupee', { hauteurNom: 3.7 })}>
            <BlocPeau etat={() => s.current} /><Echarde gonflement={() => s.current.gonflement} />
            <Vaisseau m={m} s={s} /><Pus s={s} /><Microbes s={s} /><Alerte s={s} /><Plasma s={s} /><Globules m={m} s={s} />
          </Interactif>
          <Interactif {...prise('antiseptique-plaie', { hauteurNom: 1.2, onSelect: () => actions.laver() })}><Antiseptique m={m} g={g} s={s} /></Interactif>
        </group>
      </group>
      <Legende items={LEGENDE} position={[-0.98, 0, 0.75]} />
      <Interactif nom="Mesures" halo={false} hauteurNom={3.7} onSelect={() => actions.voir('peau-coupee')} position={[1.86, 0, -0.75]} rotation={[0, -0.12, 0]}><Moniteur dessiner={(c, w, h) => dessinerPlaie(c, w, h, m, r)} cle={`${m.defenses}${m.lave}${Math.round(m.t * 5)}`} l={1.5} h={1.16} pied={2.36} /></Interactif>
      <group position={[1.86, 0.4, 0.1]} rotation={[-0.05, -0.12, 0]} scale={0.86}>
        <mesh position={[0, 0.98, 0]} castShadow receiveShadow><boxGeometry args={[1.68, 2.02, 0.05]} /><meshStandardMaterial color="#27476f" roughness={0.6} /></mesh>
        <mesh position={[0, 1.84, 0.027]}><planeGeometry args={[1.6, 0.23]} /><meshBasicMaterial map={titre} toneMapped={false} /></mesh>
        {ORDRE_AFFICHE.map((e, i) => { const n = m.ordre.indexOf(e) + 1; return <Etape key={e} e={e} n={n} juste={m.ordreVu && (r.juste || ETAPES[n - 1] === e)} faux={m.ordreVu && ETAPES[n - 1] !== e} onClick={() => actions.ranger(e)} position={[0, 1.54 - i * 0.345, 0.045]} />; })}
      </group>
    </>
  );
}
