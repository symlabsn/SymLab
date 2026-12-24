'use client';
// Volcanisme : maquettes, paysage d'éruption, volcan ouvert, produits, volcans du monde.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { AUTRES, DUREE_MAQUETTE, JOURS, JOUR_ERUPTION, MAMELLES, PARTIES, PHASES, PRODUITS, STYLES, VOLCANS, activite, aTrouver, avanceLave, dome, gonflement, maquette, phase, seismes, volcan } from '@/lab-engine/models/volcan/modele';
import { fr } from '@/lab-engine/core/atelier';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { Herbes, Neem } from '../svt3d/flore';
import { bosseler, rocher } from '../svt3d/geometrie';
import { Habitant } from '../svt3d/habitants';
import { CarteMonde, surCarte } from '../svt3d/planete';
import { Cailloux } from '../svt3d/objets';
import { bois, repeter } from '../svt3d/textures';
import { TableTri } from '../svt3d/tri';
import { Cloche } from '../svt3d/verrerie';
import { Maison } from '../svt3d/village';
import { Blocs, Bouffees, Coulee, Dome, EnFusion, FORMES, Fontaine, Nuee, Panache, Relief, altitude } from '../svt3d/volcan';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { GrandBecher } from '../paillasse/verres';

const cap = (t) => t[0].toUpperCase() + t.slice(1);
const planche = (x, y) => <meshStandardMaterial {...repeter(bois('clair'), x, y)} roughness={0.8} />;
const teinte = (ok) => (ok === undefined || ok === null ? '#fdfbf4' : ok ? '#dff5e5' : '#fde0d8');
const BOULE = new THREE.SphereGeometry(1, 24, 18);

// ——— Maquettes (1 unité = 10 cm)
const TEINTES = { fluide: '#d3301f', epaisse: '#d8993a' };
const Regle = ({ h = 3.2, ...p }) => <group {...p}><mesh position={[0, h / 2, 0]} castShadow><boxGeometry args={[0.24, h, 0.04]} /><meshStandardMaterial color="#f3d98a" roughness={0.5} /></mesh>{Array.from({ length: Math.floor(h * 2) + 1 }, (_, i) => <mesh key={i} position={[-0.12 + (i % 2 ? 0.04 : 0.07), i * 0.5, 0.022]}><boxGeometry args={[i % 2 ? 0.08 : 0.14, 0.014, 0.004]} /><meshBasicMaterial color="#1b2430" /></mesh>)}{[1, 2, 3].map((k) => <Ecriteau key={k} texte={`${k * 10}`} l={0.22} h={0.13} fond="#f3d98a" position={[0.0, k - 0.21, 0.03]} />)}</group>;
function Maquette({ m, r, actions, sel }) {
  const q = maquette(m.pate, m.comprimes);
  const u = m.secondes / DUREE_MAQUETTE;
  const fluide = m.pate === 'fluide';
  const jet = m.comprimes > 0 && u > 0.12 && u < 0.86 ? 1 : 0;
  const tableau = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#e8f1fb'; g.font = `800 ${h * 0.085}px system-ui, sans-serif`; g.fillText('Mes essais', l * 0.05, h * 0.1);
    [['fluide', 0, 'fluide, sans gaz'], ['fluide', 3, 'fluide, avec gaz'], ['epaisse', 0, 'épais, sans gaz'], ['epaisse', 3, 'épais, avec gaz']].forEach(([p, c, t], i) => { const y = h * (0.28 + i * 0.18); const vu = m.essais.includes(`${p}${c ? '-gaz' : ''}`); g.fillStyle = vu ? '#ffd166' : '#6d84a3'; g.font = `700 ${h * 0.068}px system-ui, sans-serif`; g.fillText(t, l * 0.05, y, l * 0.46); g.fillText(vu ? (p === 'fluide' ? (c ? 'coule loin, petits jets' : 'coule calmement') : c ? 'projette avec force' : 'forme un dôme') : '?', l * 0.53, y, l * 0.44); });
  };
  return (
    <group position={[-0.3, 0, 0]}>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow><cylinderGeometry args={[3.5, 3.55, 0.08, 80]} /><meshPhysicalMaterial color="#dfe6ee" roughness={0.35} clearcoat={0.6} /></mesh>
      <Interactif nom="Maquette de volcan" onSelect={() => actions.auMateriel('maquette-volcan')} actif={sel === 'maquette-volcan'} halo={false} hauteurNom={1.8} position={[0, 0.08, 0]} scale={3}>
        <Relief forme="mixte" />
        <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.052, 0.052, 0.4, 32]} /><meshStandardMaterial color="#5b4a40" /></mesh>
        <mesh position={[0, 0.349 + 0.012 * Math.min(1, u * 4), 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.058, 36]} /><meshPhysicalMaterial color={TEINTES[m.pate]} roughness={0.15} clearcoat={1} /></mesh>
        {fluide ? [1.35, 2.35, 0.35].map((a, i) => <Coulee key={a} forme="mixte" a={a} l={0.06 + (q.distance - i * 5) / 36} largeur={0.1 - i * 0.02} graine={i + 2} sirop={TEINTES.fluide} avance={lisse(0.05 + i * 0.08, 0.95, u)} />)
          : <><Dome forme="mixte" t={m.comprimes ? 0.4 * lisse(0, 0.12, u) * (1 - lisse(0.12, 0.2, u)) + 0.15 * u : lisse(0, 0.8, u)} pate={TEINTES.epaisse} rayon={0.075} /><Coulee forme="mixte" a={1.4} l={0.17} largeur={0.09} sirop={TEINTES.epaisse} avance={lisse(0.3, 1, u)} /></>}
        <Fontaine y0={0.36} h={q.hauteur / 30} force={jet} n={fluide ? 60 : 160} rayon={fluide ? 0.13 : 0.62} taille={fluide ? 0.007 : 0.011} couleur={TEINTES[m.pate]} sol={0.02} />
      </Interactif>
      <Regle position={[-1.5, 0.08, -1.7]} />
      <Interactif nom="Sirop fluide" onSelect={() => actions.pate('fluide')} actif={fluide} rayon={0.55} hauteurNom={1.2} position={[-3.75, 0, 1.55]}><GrandBecher rayon={0.4} h={0.95} niveau={0.7} couleur={TEINTES.fluide} opacite={0.9} vmax={200} /><Ecriteau texte="sirop fluide" l={0.95} h={0.2} position={[0, 0, 0.62]} /></Interactif>
      <Interactif nom="Purée épaisse" onSelect={() => actions.pate('epaisse')} actif={!fluide} rayon={0.6} hauteurNom={1.2} position={[-3.95, 0, 0.1]}><mesh position={[0, 0.28, 0]} castShadow><cylinderGeometry args={[0.55, 0.36, 0.56, 48, 1, true]} /><meshPhysicalMaterial color="#5a87b8" roughness={0.3} clearcoat={0.8} side={THREE.DoubleSide} /></mesh><mesh position={[0, 0.5, 0]} scale={[0.5, 0.16, 0.5]} geometry={BOULE}><meshPhysicalMaterial color={TEINTES.epaisse} roughness={0.55} /></mesh><Ecriteau texte="purée épaisse" l={0.95} h={0.2} position={[0, 0, 0.65]} /></Interactif>
      <Interactif nom="Comprimés effervescents" onSelect={() => actions.comprimer()} actif={sel === 'comprimes-gaz'} rayon={0.55} hauteurNom={0.7} position={[3.85, 0, 0.75]}>
        <mesh position={[0, 0.03, 0]} castShadow receiveShadow><cylinderGeometry args={[0.6, 0.52, 0.06, 40]} /><meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={1} /></mesh>
        {[0, 1, 2].map((i) => <mesh key={i} position={i < m.comprimes ? [-1.6 - i * 0.1, 0.11, 0.7 + i * 0.1] : [Math.cos(i * 2.1) * 0.26, 0.11, Math.sin(i * 2.1) * 0.26]} visible={!(i < m.comprimes)} castShadow><cylinderGeometry args={[0.2, 0.2, 0.1, 32]} /><meshStandardMaterial color="#fdfdf6" roughness={0.8} /></mesh>)}
        <Ecriteau texte={`${m.comprimes} dans la maquette`} l={1.3} h={0.22} position={[0, 0, 0.72]} />
      </Interactif>
      <Ecriteau texte={u >= 1 ? `coulée ${q.distance} cm, jets ${r.hauteurMaquette} cm` : `${fluide ? 'Sirop fluide' : 'Purée épaisse'}, ${m.comprimes ? `gaz : ${m.comprimes} comprimé${m.comprimes > 1 ? 's' : ''}` : 'sans gaz'}`} sous={u >= 1 ? (q.explosive ? 'modèle d’une éruption explosive' : 'modèle d’une éruption effusive') : `${fr(m.secondes, 0)} s sur ${DUREE_MAQUETTE}`} l={2.9} h={0.5} position={[-1.35, 0.02, 3.62]} rotation={[-0.35, 0, 0]} />
      <Moniteur dessiner={tableau} cle={m.essais.join()} l={2.7} h={1.75} pied={1.75} position={[3.2, 0, -1.7]} rotation={[0, -0.25, 0]} />
    </group>
  );
}

// ——— Paysage d'éruption
const S = 37;
const FORME = { coulee: 'bouclier', fontaine: 'bouclier', dome: 'mixte', panache: 'cone', nuee: 'cone' };
/** Secousses : tout ce qui est dessous tremble un peu quand les séismes sont nombreux. */
function Tremble({ force, children, ...props }) {
  const ref = useRef();
  useAnime((t) => { const k = force * Math.max(0, Math.sin(t * 1.7)) ** 8; ref.current.position.set(0.02 * k * Math.sin(t * 61), 0.012 * k * Math.sin(t * 73), 0); });
  return <group {...props}><group ref={ref}>{children}</group></group>;
}
function Eruption({ m, r, actions, sel }) {
  const forme = FORME[r.style];
  const act = activite(m.silice, m.gaz, m.jour);
  const lave = avanceLave(m.silice, m.gaz, m.jour);
  const d = dome(m.silice, m.gaz, m.jour);
  const chaud = 1 - 0.75 * lisse(25, 30, m.jour);
  const { H, p, rc, creux } = FORMES[forme];
  const sommet = H * (1 - rc) ** p - creux;
  const signe = lisse(4, 12, m.jour);
  const dessiner = (g, l, h) => {
    const n = Math.max(1, Math.round(m.jour * 4));
    const pts = Array.from({ length: n + 1 }, (_, i) => (m.jour * i) / n);
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: JOURS, pas: 6 }, axeY: { min: 0, max: 100, pas: 25 }, titreX: 'temps (jours)', titreY: '', series: [{ couleur: '#ff8a6b', points: pts.map((j) => [j, seismes(j)]) }, { couleur: '#7fd0ff', points: pts.map((j) => [j, gonflement(j, m.gaz)]) }] });
    g.textAlign = 'left'; g.font = `800 ${h * 0.068}px system-ui, sans-serif`; g.fillStyle = '#ff8a6b'; g.fillText('séismes par jour', l * 0.14, h * 0.075); g.textAlign = 'right'; g.fillStyle = '#7fd0ff'; g.fillText('sol gonflé (cm)', l * 0.97, h * 0.075);
  };
  return (
    <group>
      <Interactif nom={cap(PHASES[phase(m.jour)])} onSelect={() => actions.auMateriel('volcan-paysage')} actif={sel === 'volcan-paysage'} halo={false} hauteurNom={0.7} position={[0.5, -0.35, forme === 'bouclier' ? -58 : -104]} scale={[S, S * (1 + 0.02 * signe * (1 - act)), S]}>
        <Relief forme={forme} /><Blocs forme={forme} n={30} />
        <EnFusion chaud={0.25 + 0.75 * act} position={[0, sommet + 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[rc * 0.86, 40]} /></EnFusion>
        {[[1.2, 0.86, 0.045], [1.95, 0.72, 0.034], [0.55, 0.62, 0.03]].map(([a, l, w], i) => <Coulee key={`${forme}${a}`} forme={forme} a={a} l={r.style === 'dome' ? 0.26 : l} largeur={r.style === 'dome' ? 0.07 : w} graine={i + 1} avance={r.style === 'dome' && i ? 0 : lisse(i * 0.12, 1, Math.min(1, lave / (r.style === 'dome' ? 0.18 : 1)))} chaud={r.style === 'dome' ? 0.5 * chaud : chaud} vitesse={r.style === 'dome' ? 0.004 : 0.05} />)}
        {d > 0.01 && <Dome forme={forme} t={d} />}
        <Fontaine y0={sommet + 0.01} h={r.style === 'fontaine' ? 0.1 + 0.02 * m.gaz : r.style === 'coulee' ? 0.03 : 0.2} force={r.style === 'dome' ? 0 : act} rayon={r.style === 'panache' || r.style === 'nuee' ? 0.3 : 0.07} n={150} taille={0.0042} sol={sommet - 0.12} />
        <Panache y0={sommet + 0.02} h={r.genre === 'explosif' ? 0.42 + 0.014 * (r.hauteur / 1000) : 0.2} large={r.genre === 'explosif' ? 0.042 : 0.016} couleur={r.genre === 'explosif' ? '#6b635f' : '#e9ecee'} n={r.genre === 'explosif' ? 130 : 50} force={r.genre === 'explosif' ? act : Math.max(act, 0.35 * signe * (1 - lisse(27, 30, m.jour)))} />
        {r.style === 'nuee' && <><Nuee forme={forme} force={act} a={0.7} l={0.72} /><Nuee forme={forme} force={act * 0.8} a={2.2} l={0.5} n={50} /></>}
        {r.genre === 'explosif' && <Panache y0={sommet + 0.02} h={0.13} large={0.014} couleur="#f1efec" n={40} force={0.7 * signe * (1 - act)} />}
      </Interactif>
      <Maison n={1} position={[-4.6, 0, -10]} rotation={[0, 0.5, 0]} /><Maison n={2} position={[4.4, 0, -13]} rotation={[0, -0.35, 0]} /><Maison n={0} position={[-9.6, 0, -17]} rotation={[0, 0.1, 0]} />
      <Neem position={[-7.4, 0, -14]} /><Neem position={[7.6, 0, -10]} scale={0.9} /><Neem position={[10.5, 0, -20]} scale={0.9} />
      <Herbes zone={(a) => [(a() - 0.5) * 22, -5 - a() * 9]} nombre={460} /><Cailloux zone={(a) => [(a() - 0.5) * 9, 1.5 - a() * 4]} nombre={50} taille={[0.01, 0.035]} />
      <Tremble force={seismes(m.jour) / 80}>
        {m.evacue === null ? <><group position={[-0.95, 0, 0.35]} rotation={[0, 1.15, 0]}><Habitant qui="femme" allure={2} teint={1} pose={m.jour >= JOUR_ERUPTION && m.jour < 27 ? 'montrer' : 'debout'} detail="proche" /></group><group position={[-0.4, 0, 0.1]} rotation={[0, 1.4, 0]}><Habitant qui="enfant" allure={1} teint={2} taille={1.2} phase={2} detail="proche" /></group></> : <Ecriteau texte="Village évacué" sous={`jour ${m.evacue}`} l={1.5} h={0.45} position={[-0.75, 0.1, 0.35]} rotation={[0, 0.15, 0]} fond={m.evacue >= 6 && m.evacue < JOUR_ERUPTION ? '#dff5e5' : '#fff0c2'} />}
        <Interactif nom="Sismographe et mesure du sol" onSelect={() => actions.auMateriel('station-volcan')} actif={sel === 'station-volcan'} halo={false} hauteurNom={1.9} position={[1, 0, 0.3]} rotation={[0, -0.2, 0]}><Moniteur dessiner={dessiner} cle={`${m.gaz}${Math.round(m.jour * 4)}`} l={1.4} h={0.86} pied={0.78} /></Interactif>
        <Ecriteau texte={`Jour ${fr(m.jour, 0)} : ${PHASES[phase(m.jour)]}`} sous={m.jour >= JOUR_ERUPTION ? STYLES[r.style] : `magma à ${r.temperature} °C, ${m.gaz} % de gaz`} l={1.7} h={0.36} position={[0.1, 0.02, 1.15]} rotation={[-0.6, 0, 0]} />
      </Tremble>
    </group>
  );
}

// ——— Volcan ouvert
const [R, PROF] = [3.9, 0.6];
/** Face coupée : couches de lave et de cendres, croûte, chaleur autour de la chambre. */
function Coupe({ angle }) {
  const [geo, tex] = useMemo(() => {
    const [NX, NY] = [90, 40];
    const [pos, uv, idx] = [[], [], []];
    const top = (r) => altitude(r, angle, 'mixte');
    const Hm = 0.52;
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) { const r = i / NX; const y = -PROF + ((top(r) + PROF) * j) / NY; pos.push(r * Math.cos(angle), y, r * Math.sin(angle)); uv.push(r, (y + PROF) / (Hm + PROF)); if (i < NX && j < NY) { const k = i * (NY + 1) + j; idx.push(k, k + 1, k + NY + 1, k + 1, k + NY + 2, k + NY + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const [W, Hp] = [1000, 1120];
    const c = document.createElement('canvas'); c.width = W; c.height = Hp;
    const x = c.getContext('2d');
    const Y = (y) => Hp * (1 - (y + PROF) / (Hm + PROF));
    const zone = (f0, f1, couleur) => { x.fillStyle = couleur; x.beginPath(); for (let i = 0; i <= 100; i++) x.lineTo((i / 100) * W, Y(f0(i / 100))); for (let i = 100; i >= 0; i--) x.lineTo((i / 100) * W, Y(f1(i / 100))); x.fill(); };
    const onde = (y, s) => (r) => y + 0.02 * fbm2(r * 3 + s, s, { octaves: 3 });
    ['#7d6a5b', '#94795c', '#a88b66', '#8c7a6b'].forEach((k, i) => zone(onde(-PROF - 0.05 + i * 0.16, i), onde(-PROF + 0.12 + i * 0.16, i + 1), k));
    for (let k = 0; k < 9; k++) zone((r) => top(r) * (k / 9) - (k ? 0 : 0.02), (r) => top(r) * ((k + 1.02) / 9) + (k === 8 ? 0.03 : 0), k % 2 ? '#51443f' : k % 4 ? '#b59a80' : '#c9b196');
    const h = x.createRadialGradient(0, Y(-0.4), 60, 0, Y(-0.4), 640); h.addColorStop(0, 'rgba(255,90,20,.85)'); h.addColorStop(0.55, 'rgba(190,50,20,.45)'); h.addColorStop(1, 'rgba(150,40,20,0)'); x.fillStyle = h; x.fillRect(0, 0, W, Hp);
    const v = x.createLinearGradient(0, 0, 90, 0); v.addColorStop(0, 'rgba(255,110,20,.9)'); v.addColorStop(1, 'rgba(200,60,20,0)'); x.fillStyle = v; x.fillRect(0, 0, 90, Hp);
    const q = alea(6); for (let i = 0; i < 5200; i++) { x.fillStyle = q() > 0.5 ? 'rgba(255,245,225,.13)' : 'rgba(30,20,15,.18)'; x.fillRect(q() * W, q() * Hp, 2 + q() * 5, 1.5 + q() * 3); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return [g, t];
  }, [angle]);
  return <mesh geometry={geo} receiveShadow><meshStandardMaterial map={tex} roughness={0.9} side={THREE.DoubleSide} /></mesh>;
}
const ANCRES = { chambre: [0.3, -0.42, 0.3], cheminee: [0.06, 0.08, 0.06], cratere: [0, 0.47, 0], cone: [-0.42, 0.34, 0.1], coulee: [-0.42, 0.18, 0.42], secondaire: [0.52, 0.34, 0] };
const Morceau = ({ m, actions, id, children }) => <Interactif nom={m.trouves.includes(id) ? cap(PARTIES.find((q) => q.id === id).nom) : null} onSelect={() => actions.toucherPartie(id)} actif={false} halo={false} hauteurNom={0.1}>{children}</Interactif>;
function VolcanOuvert({ m, actions, sel }) {
  const socle = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, PROF, 120, 6, true, 0, Math.PI * 1.5); g.translate(0, -PROF / 2, 0); return g; }, []);
  const conduit = useMemo(() => boyau([[0.02, -0.12, 0.012], [0.12, -0.02, 0.012], [0.28, 0.1, 0.012], [0.44, 0.185, 0.012], [0.485, 0.27, 0.0]], 0.017, 50, 14), []);
  const petit = useMemo(() => bosseler(new THREE.CylinderGeometry(0.022, 0.1, 0.09, 40, 8, true), 0.008, 14, 2), []);
  const P = { m, actions };
  const cible = aTrouver(m);
  return (
    <group position={[-0.35, 0, 0]}>
      <group position={[0, PROF * R + 0.06, 0]} rotation={[0, -Math.PI / 4, 0]} scale={R}>
        <Interactif nom="Volcan ouvert" onSelect={() => actions.auMateriel('volcan-ouvert')} actif={sel === 'volcan-ouvert'} halo={false} hauteurNom={0.7}>
          <Coupe angle={0} /><Coupe angle={Math.PI / 2} />
          <mesh geometry={socle} rotation={[0, Math.PI / 2, 0]} receiveShadow castShadow><meshStandardMaterial color="#7a675a" roughness={0.95} side={THREE.DoubleSide} /></mesh>
        </Interactif>
        <Morceau {...P} id="cone"><Relief forme="mixte" a0={Math.PI / 2} a1={Math.PI * 2} /></Morceau>
        <Morceau {...P} id="chambre"><EnFusion position={[0, -0.4, 0]} scale={[0.4, 0.13, 0.4]} geometry={BOULE} echelle={[14, 7]} />{m.partie === 'chambre' && <mesh position={[0, -0.4, 0]} scale={[0.42, 0.145, 0.42]} geometry={BOULE}><meshBasicMaterial color="#ffe08a" transparent opacity={0.25} depthWrite={false} /></mesh>}</Morceau>
        <Morceau {...P} id="cheminee"><EnFusion position={[0, 0.04, 0]} echelle={[3, 12]} vitesse={0.12}><cylinderGeometry args={[0.03, 0.036, 0.7, 28]} /></EnFusion><mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.07, 0.07, 0.62, 12]} /><meshBasicMaterial transparent opacity={0.001} depthWrite={false} /></mesh></Morceau>
        <Morceau {...P} id="cratere"><EnFusion position={[0, 0.372, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.066, 36]} /></EnFusion><mesh position={[0, 0.43, 0]}><cylinderGeometry args={[0.1, 0.08, 0.09, 20]} /><meshBasicMaterial transparent opacity={0.001} depthWrite={false} /></mesh></Morceau>
        <Morceau {...P} id="coulee"><Coulee forme="mixte" a={2.15} l={0.86} largeur={0.085} graine={2} chaud={0.95} /></Morceau>
        <Morceau {...P} id="secondaire"><EnFusion geometry={conduit} echelle={[3, 18]} vitesse={0.08} /><mesh geometry={petit} position={[0.485, 0.24, -0.02]} castShadow><meshStandardMaterial color="#4f3f39" roughness={0.95} side={THREE.DoubleSide} /></mesh><EnFusion position={[0.485, 0.272, -0.02]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.021, 20]} /></EnFusion></Morceau>
        <Panache y0={0.4} h={0.3} large={0.014} couleur="#e8e8e8" n={46} vitesse={0.07} opacite={0.85} />
        {PARTIES.filter((x) => m.trouves.includes(x.id)).map((x) => <Etiquette key={x.id} position={ANCRES[x.id]}>{x.nom}</Etiquette>)}
      </group>
      <Ecriteau texte={cible ? `Touche : ${cible.nom}` : 'Toutes les parties sont trouvées'} sous={`${m.trouves.length} sur ${PARTIES.length}`} l={3} h={0.5} fond={cible ? '#fff6d6' : '#dff5e5'} position={[-2.75, 0.02, 3.1]} rotation={[-0.35, 0.1, 0]} />
    </group>
  );
}

// ——— Produits
const GRAIN = rocher(1, 5, { detail: 2 });
const TasLapilli = () => { const l = useMemo(() => { const r = alea(3); return Array.from({ length: 34 }, (_, i) => { const a = i * 2.4; const d = 0.075 * Math.sqrt(i); return [Math.cos(a) * d, 0.06 + 0.2 * (1 - d / 0.46) * r(), Math.sin(a) * d * 0.75, 0.05 + 0.03 * r(), r() * 6]; }); }, []); return l.map(([x, y, z, s, a], i) => <mesh key={i} geometry={GRAIN} position={[x, y, z]} scale={s} rotation={[a, a * 2, 0]} castShadow><meshStandardMaterial color={['#2f2a29', '#4a3a35', '#5e3a30'][i % 3]} roughness={0.95} /></mesh>); };
const Cendres = () => { const geo = useMemo(() => bosseler(new THREE.ConeGeometry(0.42, 0.3, 48, 12), 0.03, 6, 3), []); return <group><mesh position={[0, 0.17, 0]} geometry={geo} castShadow><meshStandardMaterial color="#8c8783" roughness={1} /></mesh><mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.46, 0.44, 0.04, 40]} /><meshPhysicalMaterial color="#f3f5f7" roughness={0.25} clearcoat={1} /></mesh></group>; };
const Bombe = () => { const geo = useMemo(() => { const g = new THREE.SphereGeometry(1, 64, 48); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const a = x * 1.9; const e = 1 - 0.35 * x * x; const [Y, Z] = [y * e, z * e]; p.setXYZ(i, x * 1.35 + 0.12 * Math.sign(x) * Math.abs(x) ** 9, Y * Math.cos(a) - Z * Math.sin(a) * 0.8, Y * Math.sin(a) + Z * Math.cos(a) * 0.8); } g.computeVertexNormals(); return bosseler(g, 0.07, 3.1, 6); }, []); return <mesh geometry={geo} scale={[0.33, 0.24, 0.24]} position={[0, 0.26, 0]} rotation={[0, 0.3, 0.15]} castShadow><meshStandardMaterial color="#4a3631" roughness={0.9} /></mesh>; };
/** Pierre ponce claire et trouée, qui flotte dans un bac d'eau. */
function Ponce() {
  const ref = useRef();
  const geo = useMemo(() => rocher(0.24, 7, { detail: 5, aplati: 0.75, rugosite: 0.3 }), []);
  const trous = useMemo(() => { const p = geo.attributes.position; const r = alea(2); return Array.from({ length: 70 }, () => { const i = Math.floor(r() * p.count); return [p.getX(i) * 0.985, p.getY(i) * 0.985, p.getZ(i) * 0.985, 0.009 + r() * 0.014]; }); }, [geo]);
  useAnime((t) => { ref.current.position.y = 0.36 + Math.sin(t * 1.3) * 0.012; ref.current.rotation.z = Math.sin(t * 0.9) * 0.06; });
  return <group><mesh position={[0, 0.17, 0]}><boxGeometry args={[0.82, 0.32, 0.56]} /><meshPhysicalMaterial color="#8fc6e8" transparent opacity={0.5} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh><group ref={ref}><mesh geometry={geo} castShadow><meshStandardMaterial color="#d8d0c2" roughness={1} /></mesh>{trous.map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={s} geometry={BOULE}><meshStandardMaterial color="#8f8678" roughness={1} /></mesh>)}</group></group>;
}
const LaveVive = () => { const geo = useMemo(() => bosseler(new THREE.SphereGeometry(1, 64, 40), 0.12, 2.4, 9), []); return <group><mesh position={[0, 0.03, 0]} castShadow><boxGeometry args={[0.92, 0.06, 0.62]} /><meshStandardMaterial color="#6d655f" roughness={0.9} /></mesh><EnFusion geometry={geo} scale={[0.4, 0.17, 0.25]} position={[0, 0.12, 0]} chaud={0.85} echelle={[9, 5]} vitesse={0.02} /></group>; };
const Gaz = ({ couleur, opacite = 0.5, etiquette }) => <group><Cloche rayon={0.3} hauteur={0.74} col={0.05}><Bouffees n={26} couleur={couleur} opacite={opacite} placer={(o, t, i, [a, b, c, d]) => { const u = (a + t * 0.05) % 1; const w = b * 6.28 + t * 0.2; o.position.set(Math.cos(w) * 0.15 * c, 0.08 + 0.42 * u, Math.sin(w) * 0.15 * c); o.rotation.set(b * 6, t * 0.2 + c * 6, 0); o.scale.setScalar(0.09 * (0.6 + d) * Math.min(1, u * 5, (1 - u) * 5)); }} /></Cloche><Ecriteau texte={etiquette} l={0.42} h={0.15} position={[0, 0.02, 0.33]} /></group>;
const MODELES = { lave: LaveVive, cendres: Cendres, vapeur: () => <Gaz couleur="#ffffff" etiquette="H₂O" />, bombe: Bombe, soufre: () => <Gaz couleur="#e6d23a" etiquette="SO₂" />, lapilli: TasLapilli, carbone: () => <Gaz couleur="#9fb6cc" opacite={0.22} etiquette="CO₂" />, ponce: Ponce };
const BACS = [{ id: 'solide', titre: 'solide', sous: 'garde sa forme', couleur: '#7d6656' }, { id: 'liquide', titre: 'liquide', sous: 'coule', couleur: '#d9541e' }, { id: 'gaz', titre: 'gazeux', sous: 's’échappe', couleur: '#6f94b8' }];
const Produits = ({ m, actions, sel }) => <TableTri nomBacs="Bacs des produits" modeles={MODELES} choix={m.produit} ranges={m.bacs} actif={sel === 'bacs-produits'} onBacs={() => actions.auMateriel('bacs-produits')} onObjet={actions.produit} onRanger={actions.ranger} objets={PRODUITS.map((x) => ({ ...x, bac: x.etat }))} bacs={BACS} />;

// ——— Monde
const CONE = new THREE.ConeGeometry(1, 1, 18, 1);
function PetitVolcan({ v, m, actions }) {
  const g = m.genres[v.id];
  const actif = m.volcan === v.id;
  const [x, y] = surCarte(v.lon, v.lat);
  const c = g ? (g === v.genre ? (g === 'effusif' ? '#ff7a1a' : '#b0263a') : '#8a8f98') : '#ffd23c';
  return (
    <Interactif nom={v.nom} onSelect={() => actions.volcan(v.id)} actif={actif} halo={false} hauteurNom={0.35} position={[x, y, 0]}>
      <mesh geometry={CONE} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.12]} scale={actif ? [0.17, 0.3, 0.17] : [0.12, 0.22, 0.12]} castShadow><meshStandardMaterial color={c} roughness={0.5} emissive={c} emissiveIntensity={0.25} /></mesh>
      {actif && <mesh position={[0, 0, 0.015]}><ringGeometry args={[0.2, 0.26, 40]} /><meshBasicMaterial color="#ffffff" /></mesh>}
      <mesh position={[0, 0, 0.1]}><sphereGeometry args={[0.24, 10, 8]} /><meshBasicMaterial transparent opacity={0.001} depthWrite={false} /></mesh>
    </Interactif>
  );
}
function Monde({ m, actions, sel }) {
  const v = volcan(m.volcan);
  const g = m.genres[v.id];
  const forme = v.genre === 'effusif' ? 'bouclier' : 'cone';
  const { H, p, rc, creux } = FORMES[forme];
  const som = H * (1 - rc) ** p - creux;
  return (
    <group position={[-0.25, 0, 0]}>
      <Interactif nom="Carte des volcans" onSelect={() => actions.auMateriel('carte-volcans')} actif={sel === 'carte-volcans'} halo={false} hauteurNom={2.3} position={[0, 2.62, -0.9]} rotation={[-0.12, 0, 0]}>
        <CarteMonde plaques={m.plaques} />
        {AUTRES.map(([a, b], i) => { const [x, y] = surCarte(a, b); return <mesh key={i} geometry={CONE} rotation={[Math.PI / 2, 0, 0]} position={[x, y, 0.045]} scale={[0.05, 0.09, 0.05]}><meshStandardMaterial color="#d8402b" roughness={0.6} /></mesh>; })}
        <mesh position={[...surCarte(MAMELLES.lon, MAMELLES.lat), 0.03]}><sphereGeometry args={[0.05, 16, 12]} /><meshStandardMaterial color="#1c8f4d" /></mesh>
        {VOLCANS.map((x) => <PetitVolcan key={x.id} v={x} m={m} actions={actions} />)}
      </Interactif>
      <Interactif nom={v.nom} onSelect={() => actions.auMateriel('modele-volcans')} actif={sel === 'modele-volcans'} halo={false} hauteurNom={1.6} position={[-2.1, 0.02, 2.15]} scale={1.35}>
        <Relief key={forme} forme={g === v.genre ? forme : 'mixte'} />
        {g === v.genre && (g === 'effusif' ? <><Coulee forme="bouclier" a={1.3} largeur={0.07} l={0.85} /><Coulee forme="bouclier" a={2.2} largeur={0.05} l={0.7} graine={3} /><Fontaine y0={som} h={0.14} n={70} taille={0.009} rayon={0.08} /></> : <><Panache y0={som} h={0.75} large={0.045} n={90} /><Nuee forme="cone" a={1.4} n={50} /></>)}
      </Interactif>
      <Ecriteau texte={`${v.nom}, ${v.pays}`} sous={g ? (g === v.genre ? `${g} : bien classé` : 'à revoir') : 'effusif ou explosif ?'} fond={teinte(g ? g === v.genre : null)} l={2.6} h={0.5} position={[0, 0.05, 2.9]} rotation={[-0.3, 0, 0]} />
    </group>
  );
}

const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  maquette: (a) => ({ position: [a < 1 ? 0 : 0.2, 4.6, e(a, 14.6, 11.6)], cible: [a < 1 ? 0 : 0.2, a < 1 ? 0.8 : 0.85, 0] }),
  eruption: (a) => ({ position: [a < 1 ? 0.15 : 0, 1.7, e(a, 6, 4.4)], cible: [a < 1 ? 0.15 : 0, a < 1 ? 1.35 : 1.62, 0] }),
  coupe: (a) => ({ position: [a < 1 ? 0 : 0, 5.4, e(a, 13.4, 12.2)], cible: [a < 1 ? 0 : 0, a < 1 ? 1.6 : 2.0, 0] }),
  produits: (a) => ({ position: [0, 4.2, e(a, 12.9, 10)], cible: [0, a < 1 ? 0.4 : 0.35, 0] }),
  monde: (a) => ({ position: [a < 1 ? 0 : 0.1, 3.4, e(a, 14.4, 12.6)], cible: [a < 1 ? 0 : 0.1, a < 1 ? 1.4 : 1.5, 0] }),
};
const NOMS = { maquette: 'Maquettes d’éruption', eruption: 'Volcan et village au fil des jours', coupe: 'Volcan ouvert d’un quart', produits: 'Produits rejetés par un volcan', monde: 'Carte des volcans du monde' };
const VUES = { maquette: Maquette, eruption: Eruption, coupe: VolcanOuvert, produits: Produits, monde: Monde };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = VUES[m.poste];
  const dehors = m.poste === 'eruption';
  return (
    <SceneSVT key={dehors ? 'dehors' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={dehors ? { min: 1, max: 14, polaire: 1.56 } : { min: 1.4, max: 18, polaire: 1.55 }} distanceVise={dehors ? 1.8 : 3.8}>
      {dehors ? <Exterieur etendueOmbres={4} soleil={[-0.55, 0.6, 0.6]} brume={[55, 210]} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={5.4} soleil={[-0.45, 0.8, 0.55]} />}
      <V m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}
