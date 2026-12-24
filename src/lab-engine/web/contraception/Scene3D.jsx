'use client';
// Éviter une grossesse : où agit chaque méthode, calendrier de fécondité, efficacité, conseils au poste de santé.
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { CAS, FEMMES, METHODES, SITES, bilan, duree, grossesses, joursFeconds, methode, ovulation } from '@/lab-engine/models/contraception/modele';
import { temperature } from '@/lab-engine/models/puberte/modele';
import { useAnime } from '../figures/Objets3D';
import { Exterieur, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Diaphragme, ObjetMethode, Pince, Sterilet } from '../svt3d/contraceptifs';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { Cailloux } from '../svt3d/objets';
import { AppareilFeminin, BUTEES, Nageurs, Ovule, Support } from '../svt3d/reproducteurs';
import { bois, repeter } from '../svt3d/textures';
import { PosteSante } from '../svt3d/village';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { inox, useToile } from '../paillasse/verres';

const cap = (t) => t[0].toUpperCase() + t.slice(1);

// ——— Où agit chaque méthode
/** Mousse du spermicide, au fond du vagin. */
function Mousse() {
  const l = useMemo(() => { const r = alea(4); return Array.from({ length: 46 }, () => [(r() - 0.5) * 1.5, -3.9 - r() * 1.1, 0.1 + r() * 0.35, 0.1 + r() * 0.13]); }, []);
  return l.map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={s}><sphereGeometry args={[1, 14, 10]} /><meshPhysicalMaterial color="#e6d6ff" roughness={0.15} clearcoat={1} transparent opacity={0.85} /></mesh>);
}
/** Hormones de la pilule ou de l'implant : elles arrivent par le sang et entourent l'ovaire. */
function Hormones() {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(9); return Array.from({ length: 40 }, () => [r(), r() * 6.28, r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    l.forEach(([a, b, c], i) => { const u = (a + t * 0.08) % 1; const R = 0.7 + 2.4 * (1 - u); const s = i % 2 ? 1 : -1; o.position.set(s * 4.75 + Math.cos(b + t * 0.3) * R, 0.95 + Math.sin(b + t * 0.3) * R * 0.75, 0.5 + 0.3 * c); o.scale.setScalar(0.12 * Math.min(1, u * 8, (1 - u) * 8)); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, 40]} frustumCulled={false}><octahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#8d5bff" emissive="#7a3cff" emissiveIntensity={0.7} /></instancedMesh>;
}
const Cadenas = (p) => (
  <group {...p}>
    <mesh castShadow><boxGeometry args={[0.8, 0.62, 0.25]} /><meshStandardMaterial color="#8d5bff" metalness={0.3} roughness={0.35} /></mesh>
    <mesh position={[0, 0.32, 0]} material={inox()}><torusGeometry args={[0.26, 0.07, 12, 28, Math.PI]} /></mesh>
  </group>
);
/** Film transparent qui retient les spermatozoïdes à l'entrée. */
const Film = () => <mesh position={[0, -6.85, 0.25]}><sphereGeometry args={[0.72, 32, 16, 0, 6.3, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#cfe6ff" transparent opacity={0.55} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>;
function Barriere({ id }) {
  return {
    abstinence: null,
    preservatif: <Film />,
    pilule: <><Hormones /><Cadenas position={[5.05, 0.9, 0.75]} /><Cadenas position={[-5.05, 0.9, 0.75]} /></>,
    implant: <><Hormones /><Cadenas position={[5.05, 0.9, 0.75]} /><Cadenas position={[-5.05, 0.9, 0.75]} /></>,
    sterilet: <Sterilet position={[0, 2.35, 0.32]} scale={2.5} />,
    diaphragme: <Diaphragme position={[0, -3.35, 0.2]} rotation={[-0.35, 0, 0]} scale={0.95} />,
    spermicide: <Mousse />,
    sterilisation: <><Pince position={[2.75, 4.36, 0.25]} rotation={[0, 0, -0.1]} scale={1.9} /><Pince position={[-2.75, 4.36, 0.25]} rotation={[0, 0, 0.1]} scale={1.9} /></>,
  }[id];
}
function Methodes({ m, actions, sel }) {
  const x = methode(m.methode);
  const rep = m.reponses[m.methode];
  const butee = !rep || x.site === 'ovaire' ? null : BUTEES[x.site];
  const ok = rep === x.site;
  return (
    <group position={[-0.55, 0, 0]}>
      <Support l={4.9} h={4.6} />
      <Interactif nom="Appareil féminin ouvert" onSelect={() => actions.auMateriel('modele-barriere')} actif={sel === 'modele-barriere'} halo={false} hauteurNom={2} position={[0, 2.68, -0.08]}>
        <group scale={0.34}>
          <AppareilFeminin grand={0} jaune={0} mm={7} />
          {!(rep && m.methode === 'abstinence') && <Nageurs key={`${m.methode}${Boolean(rep)}`} butee={butee} />}
          {!(rep && x.site === 'ovaire') && <Ovule t={0.33} r={0.3} />}
          {rep && <Barriere id={m.methode} />}
        </group>
      </Interactif>
      <Ecriteau texte={cap(x.nom)} sous={rep ? (ok ? `juste : ${SITES[x.site]}` : `pas ${SITES[rep]}`) : 'où agit-elle ?'} fond={rep ? (ok ? '#dff5e5' : '#fde0d8') : '#fdfbf4'} l={1.95} h={0.54} position={[-1.5, 0.14, 0.55]} />
      <group position={[3.95, 0, -0.25]}>
        <mesh position={[0, 2.35, -0.42]} castShadow receiveShadow><boxGeometry args={[2.3, 4.7, 0.06]} /><meshStandardMaterial {...repeter(bois('clair'), 1, 2)} roughness={0.8} /></mesh>
        {[-1.15, 0, 1.15].map((a) => <mesh key={a} position={[a, 2.35, 0]} castShadow><boxGeometry args={[0.06, 4.7, 0.84]} /><meshStandardMaterial {...repeter(bois('clair'), 0.4, 2)} roughness={0.8} /></mesh>)}
        {[0.1, 1.24, 2.38, 3.52, 4.68].map((y) => <mesh key={y} position={[0, y, 0]} castShadow receiveShadow><boxGeometry args={[2.36, 0.06, 0.86]} /><meshStandardMaterial {...repeter(bois('clair'), 1.2, 0.4)} roughness={0.8} /></mesh>)}
        {METHODES.map((q, i) => (
          <Interactif key={q.id} nom={cap(q.nom)} onSelect={() => actions.methode(q.id)} actif={m.methode === q.id} halo={false} hauteurNom={0.95} position={[i % 2 ? 0.57 : -0.57, 3.55 - Math.floor(i / 2) * 1.14, 0.05]}>
            <ObjetMethode id={q.id} />
            <mesh position={[0, 0.5, 0.05]}><boxGeometry args={[1, 1, 0.7]} /><meshBasicMaterial color="#ffd166" transparent opacity={m.methode === q.id ? 0.14 : 0.001} depthWrite={false} /></mesh>
            {m.reponses[q.id] && <mesh position={[0.4, 0.88, 0.32]}><sphereGeometry args={[0.07, 16, 12]} /><meshStandardMaterial color={m.reponses[q.id] === q.site ? '#2fbf6b' : '#e2572b'} emissive={m.reponses[q.id] === q.site ? '#2fbf6b' : '#e2572b'} emissiveIntensity={0.5} /></mesh>}
          </Interactif>
        ))}
      </group>
    </group>
  );
}

// ——— Calendrier
const [CX, CY] = [0.62, 0.66];
const place = (j) => [((j - 1) % 7) * CX - CX * 3, 1.5 - Math.floor((j - 1) / 7) * CY];
function Fecondite({ m, r, actions, sel }) {
  const N = duree(m);
  const vrais = joursFeconds(ovulation(m));
  const montre = m.suivant;
  const cle = `${m.femme}${m.suivant}${m.jour}${m.marque}${m.feconds.join()}`;
  const tex = useToile((g, l, h) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, l, h); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#1553c1'; g.fillRect(0, 0, l, h * 0.13); g.fillStyle = '#fff'; g.font = `800 ${h * 0.065}px system-ui, sans-serif`; g.fillText(`${FEMMES[m.femme].nom} : ${m.suivant ? 'cycle suivant, ' : ''}${N} jours`, l / 2, h * 0.07, l * 0.92);
    for (let j = 1; j <= N; j++) {
      const [x, y] = place(j);
      const [px, py] = [l / 2 + (x / 4.6) * l, h * (0.5 - (y - 0.32) / 4)];
      const [w, k] = [(CX / 4.6) * l * 0.88, (CY / 4) * h * 0.88];
      g.fillStyle = j <= 5 ? '#ffc4c8' : '#eef3fa'; g.fillRect(px - w / 2, py - k / 2, w, k);
      g.fillStyle = '#16203a'; g.font = `800 ${h * 0.062}px system-ui, sans-serif`; g.fillText(`${j}`, px, py);
      if (j === m.jour) { g.strokeStyle = '#1553c1'; g.lineWidth = 7; g.strokeRect(px - w / 2, py - k / 2, w, k); }
    }
    g.fillStyle = '#8b2f38'; g.font = `600 ${h * 0.042}px system-ui, sans-serif`; g.textAlign = 'left'; g.fillText('rose : règles', l * 0.05, h * 0.965);
  }, cle, 1024, 890);
  const dessiner = (g, l, h) => {
    dessinerGraphe(g, l, h, { axeX: { min: 0, max: 35, pas: 5 }, axeY: { min: 36, max: 37.6, pas: 0.4 }, titreX: 'jour du cycle', titreY: 'température au réveil (°C)', series: [{ couleur: '#ffd166', points: Array.from({ length: N }, (_, i) => [i + 1, temperature(i + 1, N, false)]) }] });
    const X = (x) => l * 0.115 + (x / 35) * (l - l * 0.145);
    g.setLineDash([12, 10]); g.lineWidth = 5; g.strokeStyle = '#7fb3ff'; g.beginPath(); g.moveTo(X(m.jour), h * 0.14); g.lineTo(X(m.jour), h * 0.84); g.stroke();
    if (m.marque && !m.suivant) { g.strokeStyle = r.bonneMarque ? '#7ee0a4' : '#ff8a6b'; g.beginPath(); g.moveTo(X(m.marque), h * 0.14); g.lineTo(X(m.marque), h * 0.84); g.stroke(); }
    g.setLineDash([]);
  };
  return (
    <group position={[-0.5, 0, 0]}>
      <Interactif nom="Calendrier du cycle" onSelect={() => actions.auMateriel('calendrier-fecondite')} actif={sel === 'calendrier-fecondite'} halo={false} hauteurNom={2.4} position={[0, 2.3, 0]}>
        <mesh position={[0, -0.32 + 0.32, -0.06]} castShadow receiveShadow><boxGeometry args={[4.8, 4.2, 0.1]} /><meshStandardMaterial {...repeter(bois('clair'), 2, 1.6)} roughness={0.8} /></mesh>
        <mesh position={[0, 0, 0]}><planeGeometry args={[4.6, 4]} /><meshStandardMaterial map={tex} roughness={0.8} /></mesh>
        {Array.from({ length: N }, (_, i) => i + 1).map((j) => {
          const [x, y] = place(j);
          const f = m.feconds.includes(j);
          const faux = f && montre && !vrais.includes(j);
          const manque = montre && !f && vrais.includes(j);
          return (
            <group key={j} position={[x, y - 0.32, 0.02]}>
              <mesh onClick={(ev) => { ev.stopPropagation(); actions.toucher(j); }}><planeGeometry args={[CX * 0.95, CY * 0.95]} /><meshBasicMaterial transparent opacity={0.001} depthWrite={false} /></mesh>
              {(f || manque) && <mesh position={[0.17, -0.17, 0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.1, 0.12, 0.09, 24]} /><meshPhysicalMaterial color={manque ? '#e2572b' : faux ? '#a7b0bd' : '#2fbf6b'} roughness={0.3} clearcoat={0.8} /></mesh>}
              {(montre ? j === ovulation(m) : m.marque === j) && <group position={[-0.17, 0.16, 0.08]}><mesh castShadow><sphereGeometry args={[0.1, 20, 14]} /><meshPhysicalMaterial color="#ffc83d" roughness={0.25} clearcoat={1} /></mesh></group>}
            </group>
          );
        })}
      </Interactif>
      {[-1.9, 1.9].map((x) => <mesh key={x} position={[x, 0.12, -0.1]} castShadow><boxGeometry args={[0.2, 0.24, 1]} /><meshStandardMaterial {...repeter(bois('gris'), 0.4, 0.4)} roughness={0.85} /></mesh>)}
      <Interactif nom="Courbe de température" onSelect={() => actions.auMateriel('releve-temperature')} actif={sel === 'releve-temperature'} halo={false} hauteurNom={2} position={[4.15, 0, -0.6]} rotation={[0, -0.25, 0]}><Moniteur dessiner={dessiner} cle={cle} l={3} h={1.95} pied={2} /></Interactif>
    </group>
  );
}

// ——— Cent couples
function Pions({ n }) {
  const [corps, tete] = [useRef(), useRef()];
  const ordre = useMemo(() => { const r = alea(12); const l = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } const rang = []; l.forEach((v, i) => { rang[v] = i; }); return rang; }, []);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    for (let i = 0; i < 100; i++) {
      const [x, z] = [((i % 10) - 4.5) * 0.44, (Math.floor(i / 10) - 4.5) * 0.44];
      const e = ordre[i] < n;
      for (const [k, s] of [[0, -1], [1, 1]]) {
        const j = i * 2 + k;
        const h = k ? 0.3 : 0.27;
        o.position.set(x + s * 0.085, h / 2, z); o.scale.set(1, h / 0.3, 1); o.updateMatrix(); corps.current.setMatrixAt(j, o.matrix);
        o.position.set(x + s * 0.085, h + 0.06, z); o.scale.setScalar(1); o.updateMatrix(); tete.current.setMatrixAt(j, o.matrix);
        corps.current.setColorAt(j, c.set(e ? '#f07b2a' : k ? '#3f7fc4' : '#35a37c')); tete.current.setColorAt(j, c.set('#7a4c33'));
      }
    }
    for (const q of [corps, tete]) { q.current.instanceMatrix.needsUpdate = true; q.current.instanceColor.needsUpdate = true; }
  }, [n, ordre]);
  return (
    <>
      <instancedMesh ref={corps} args={[undefined, undefined, 200]} castShadow receiveShadow frustumCulled={false}><cylinderGeometry args={[0.045, 0.085, 0.3, 18]} /><meshPhysicalMaterial roughness={0.4} clearcoat={0.5} /></instancedMesh>
      <instancedMesh ref={tete} args={[undefined, undefined, 200]} castShadow frustumCulled={false}><sphereGeometry args={[0.065, 18, 14]} /><meshPhysicalMaterial roughness={0.4} clearcoat={0.5} /></instancedMesh>
    </>
  );
}
function Efficacite({ m, r, actions, sel }) {
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillStyle = '#e8f1fb'; g.font = `800 ${h * 0.062}px system-ui, sans-serif`; g.fillText('Grossesses en un an, pour 100 couples', l * 0.04, h * 0.07, l * 0.92);
    ['aucune', ...METHODES.map((x) => x.id)].forEach((id, i) => {
      const y = h * (0.17 + i * 0.092);
      const v = m.comparees.includes(id) ? grossesses(id, 12) : id === m.essai ? r.grossesses : null;
      g.fillStyle = id === m.essai ? '#ffd166' : '#a9bdd6'; g.font = `700 ${h * 0.05}px system-ui, sans-serif`; g.fillText(id === 'aucune' ? 'sans méthode' : methode(id).court, l * 0.04, y, l * 0.28);
      if (v === null) { g.fillStyle = '#5b7391'; g.fillText('?', l * 0.35, y); return; }
      g.fillStyle = '#f07b2a'; g.fillRect(l * 0.34, y - h * 0.026, Math.max(2, (v / 100) * l * 0.5), h * 0.052);
      g.fillStyle = '#fff'; g.fillText(m.comparees.includes(id) ? bilan(id).replace('environ ', '') : `${v}`, l * 0.36 + (v / 100) * l * 0.5, y, l * 0.2);
    });
  };
  return (
    <group position={[-0.3, 0, 0]}>
      <Interactif nom="Cent couples pendant un an" onSelect={() => actions.lecture()} actif={sel === 'plateau-couples'} halo={false} hauteurNom={1} position={[-0.6, 0, 0.5]} rotation={[0.16, 0, 0]}>
        <mesh position={[0, 0.3, 0]} castShadow receiveShadow><boxGeometry args={[4.7, 0.14, 4.7]} /><meshStandardMaterial {...repeter(bois('clair'), 2, 2)} roughness={0.7} /></mesh>
        <group position={[0, 0.37, 0]}><Pions n={r.grossesses} /></group>
      </Interactif>
      <Interactif nom="Tableau des résultats" onSelect={() => actions.auMateriel('ecran-efficacite')} actif={sel === 'ecran-efficacite'} halo={false} hauteurNom={2.2} position={[3.3, 0, -1.6]} rotation={[0, -0.18, 0]}><Moniteur dessiner={dessiner} cle={`${m.essai}${m.comparees.join()}${r.grossesses}`} l={3.3} h={2.4} pied={1.3} /></Interactif>
      <Ecriteau texte={`${m.essai === 'aucune' ? 'Sans méthode' : cap(methode(m.essai).nom)} : ${Math.floor(m.mois)} mois`} sous={`${r.grossesses} grossesses pour 100 couples`} l={2.5} h={0.52} position={[-0.6, 0.05, 3.2]} />
    </group>
  );
}

// ——— Conseils au poste de santé
const ZC = (a) => [(a() - 0.5) * 9, -1.2 + a() * 4];
const NEEMS = [[-5.6, 0, -5.4], [6.4, 0, -6.4]];
function Conseils({ m, actions, sel }) {
  const c = CAS[m.cas];
  const rep = m.conseils[c.id];
  const ok = rep && c.bonnes.includes(rep);
  return (
    <group>
      <PosteSante position={[0.3, 0, -6]} ouvert />
      {NEEMS.map((p, i) => <Neem key={i} position={p} scale={0.8} />)}
      <Herbes zone={(a) => [(a() - 0.5) * 14, -8 - a() * 1.6]} nombre={300} /><Cailloux zone={ZC} nombre={30} taille={[0.01, 0.035]} />
      <Interactif nom="Conseil au poste de santé" onSelect={() => actions.auMateriel('poste-sante')} actif={sel === 'poste-sante'} halo={false} hauteurNom={1.95} position={[-1.12, 0, 0]}><Habitant qui="homme" allure={0} teint={2} pose={rep ? 'montrer' : 'debout'} detail="proche" /></Interactif>
      {c.qui.map((q, i) => <group key={`${c.id}${i}`} position={[1.05 + i * 0.2, 0, -0.1 + i * 0.62 - (c.qui.length - 1) * 0.3]} rotation={[0, Math.PI - (i ? -0.25 : 0.12), 0]}><Habitant qui={q} allure={m.cas + 1} teint={m.cas} phase={i + 1} taille={q === 'enfant' ? 1.24 : 1} detail="proche" /></group>)}
      <group>
        <mesh position={[0, 0.74, 0.05]} castShadow receiveShadow><boxGeometry args={[1.5, 0.05, 0.75]} /><meshStandardMaterial {...repeter(bois('clair'), 1, 0.5)} roughness={0.7} /></mesh>
        {[[-0.68, -0.26], [0.68, -0.26], [-0.68, 0.36], [0.68, 0.36]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.36, z]} castShadow><boxGeometry args={[0.05, 0.72, 0.05]} /><meshStandardMaterial {...repeter(bois('gris'), 0.2, 0.7)} roughness={0.85} /></mesh>)}
        {METHODES.map((q, i) => <Interactif key={q.id} nom={cap(q.nom)} onSelect={() => actions.conseiller(q.id)} actif={rep === q.id} halo={false} hauteurNom={0.26} position={[-0.54 + (i % 4) * 0.36, 0.765 + (i < 4 ? 0.1 : 0), i < 4 ? -0.12 : 0.24]}>{i < 4 && <mesh position={[0, -0.05, 0]} castShadow><boxGeometry args={[0.32, 0.1, 0.2]} /><meshStandardMaterial color="#4f9b78" roughness={0.7} /></mesh>}<ObjetMethode id={q.id} scale={0.25} /><mesh position={[0, 0.12, 0]}><boxGeometry args={[0.3, 0.26, 0.2]} /><meshBasicMaterial color={ok ? '#7ee0a4' : '#ffb199'} transparent opacity={rep === q.id ? 0.32 : 0.001} depthWrite={false} /></mesh></Interactif>)}
      </group>
      <Ecriteau texte={c.nom} sous={rep ? (ok ? `${methode(rep).nom} : bon conseil` : `${methode(rep).nom} : à revoir`) : 'que lui conseiller ?'} fond={rep ? (ok ? '#dff5e5' : '#fde0d8') : '#fdfbf4'} l={1.25} h={0.26} position={[0, 0.02, 0.72]} />
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  methodes: (a) => ({ position: [a < 1 ? 0.6 : 0.9, 2.9, e(a, 12.8, 11.4)], cible: [a < 1 ? 0.6 : 0.9, a < 1 ? 1.5 : 2, 0] }),
  fecondite: (a) => ({ position: [a < 1 ? 0.7 : 1.1, 2.9, e(a, 12.8, 11.6)], cible: [a < 1 ? 0.7 : 1.1, a < 1 ? 1.4 : 1.9, 0] }),
  efficacite: (a) => ({ position: [a < 1 ? 0.2 : 0.55, 5.6, e(a, 13.6, 12)], cible: [a < 1 ? 0.2 : 0.55, a < 1 ? 0.8 : 1.45, 0] }),
  conseils: (a) => ({ position: [a < 1 ? 0 : 0.25, 1.75, e(a, 5.2, 3.9)], cible: [a < 1 ? 0 : 0.25, a < 1 ? 0.75 : 0.9, 0] }),
};
const NOMS = { methodes: 'Modèle ouvert et étagère des méthodes', fecondite: 'Calendrier du cycle et courbe de température', efficacite: 'Cent couples suivis pendant un an', conseils: 'Conseil devant le poste de santé' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const dehors = m.poste === 'conseils';
  const V = { methodes: Methodes, fecondite: Fecondite, efficacite: Efficacite, conseils: Conseils }[m.poste];
  return (
    <SceneSVT key={dehors ? 'dehors' : 'labo'} api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={dehors ? { min: 1, max: 10, polaire: 1.54 } : { min: 1.4, max: 18, polaire: 1.55 }} distanceVise={dehors ? 1.8 : 3.8}>
      {dehors ? <Exterieur etendueOmbres={4.2} soleil={[-0.45, 0.66, 0.6]} /> : <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.55]} />}
      <V m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}
