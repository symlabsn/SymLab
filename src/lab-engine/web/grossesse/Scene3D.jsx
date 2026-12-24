'use client';
// De la fécondation à la naissance : trois boîtes, voyage de l'embryon, croissance, placenta, naissance.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { fr } from '@/lab-engine/core/atelier';
import { BOITES, ETAPES, ETATS, SUBSTANCES, avanceeTrompe, longueur, masse } from '@/lab-engine/models/grossesse/modele';
import { texteMasse } from '@/lab-engine/models/grossesse/moteur';
import { useAnime } from '../figures/Objets3D';
import { OVULES, Spermatozoides } from '../reproduction/gametes3d';
import { Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { Ecoulement, ParoiVaisseau } from '../svt3d/cellules-sang';
import { boyau } from '../svt3d/corps';
import { Bebe, Cordon, K_BEBE, Placenta, PocheDesEaux, UterusOuvert } from '../svt3d/grossesse';
import { Bulle } from '../svt3d/loupe';
import { AppareilFeminin, Ovule, Support } from '../svt3d/reproducteurs';
import { courbe } from '../svt3d/sculpture/anatomie/outils';
import { TROMPE } from '../svt3d/sculpture/anatomie/reproduction-trajets';
import { useSculpture } from '../svt3d/sculpture/charger';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';
import { useTic } from '../paillasse/horloge';
import { inox, useToile } from '../paillasse/verres';

// ——— Rencontre
function BoiteCulture({ id, choisi, ...props }) {
  const l = useMemo(() => { const r = alea({ ovules: 3, spermatozoides: 5, ensemble: 8 }[id]); return Array.from({ length: 90 }, () => { const a = r() * 6.28; const d = Math.sqrt(r()) * 0.66; return [Math.cos(a) * d, Math.sin(a) * d, r()]; }); }, [id]);
  return (
    <group {...props}>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow><cylinderGeometry args={[0.8, 0.8, 0.05, 56]} /><meshPhysicalMaterial color="#dfeefb" transparent opacity={0.55} roughness={0.08} clearcoat={1} /></mesh>
      <mesh position={[0, 0.13, 0]} castShadow><cylinderGeometry args={[0.8, 0.8, 0.24, 56, 1, true]} /><meshPhysicalMaterial color="#cfe4f7" transparent opacity={0.35} roughness={0.05} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.77, 56]} /><meshPhysicalMaterial color="#f7b7a8" transparent opacity={0.8} roughness={0.12} clearcoat={1} /></mesh>
      {l.slice(0, id === 'spermatozoides' ? 90 : id === 'ovules' ? 9 : 60).map(([x, z, q], i) => { const ov = id === 'ovules' || (id === 'ensemble' && i < 7); return <mesh key={i} position={[x, 0.115, z]} scale={ov ? 0.045 : 0.012} rotation={[0, q * 6, 0]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color={ov ? '#ffdf9a' : '#eef4ff'} emissive={ov ? '#f0a83c' : '#7fa2e0'} emissiveIntensity={0.4} /></mesh>; })}
      {choisi && <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.86, 0.97, 56]} /><meshBasicMaterial color="#ffd166" toneMapped={false} /></mesh>}
    </group>
  );
}
function Rencontre({ m, r, actions, sel }) {
  const o = OVULES.vache;
  const avance = useRef(0);
  avance.current = m.boite === 'ensemble' ? Math.min(2, (m.heure / 12) * 2) : 0;
  return (
    <group position={[0, 0, 0]}>
      <Interactif nom="Loupe sur la boîte" onSelect={() => actions.lecture()} actif={sel === 'loupe-gametes'} halo={false} hauteurNom={1.7} position={[0.2, 3.05, -0.9]}>
        <Bulle rayon={1.5} fond="#6e2a38">
          <group scale={0.4} position={[m.boite === 'ovules' ? 0 : m.boite === 'ensemble' ? 0.18 : 0.95, 0, 0.1]}>
            {m.boite !== 'spermatozoides' && <o.Ovule key={m.boite} etape={r.cellules ? 3 : 1} cellules={Math.max(1, r.cellules)} avance={avance} onSelect={() => actions.auMateriel('loupe-gametes')} />}
            {m.boite !== 'ovules' && <Spermatozoides key={`s${m.boite}`} espece="vache" nombre={r.cellules > 1 ? 9 : 32} surface={o.surface} noyau={o.noyau} avance={avance} taille={0.72} depart={[-2.1, 0, 0.4]} onSelect={() => actions.auMateriel('loupe-gametes')} />}
          </group>
        </Bulle>
        <mesh position={[0, -2.2, -0.35]} material={inox()} castShadow><cylinderGeometry args={[0.06, 0.06, 1.5, 16]} /></mesh>
        <mesh position={[0, -3.0, -0.35]} material={inox()} castShadow><cylinderGeometry args={[0.5, 0.6, 0.12, 40]} /></mesh>
      </Interactif>
      {Object.keys(BOITES).map((b, i) => (
        <Interactif key={b} nom={`${BOITES[b].nom} : ${BOITES[b].contenu}`} onSelect={() => actions.boite(b)} halo={false} hauteurNom={0.6} position={[-2 + i * 2.1, 0, 1.35]}>
          <BoiteCulture id={b} choisi={m.boite === b} />
          <Ecriteau texte={`${'ABC'[i]}`} sous={{ ovules: 'ovules', spermatozoides: 'spermatozoïdes', ensemble: 'les deux' }[b]} l={1.1} h={0.44} position={[0, 0, 1.05]} />
        </Interactif>
      ))}
      <Horloge h={m.heure} position={[2.75, 2.35, -1]} />
    </group>
  );
}
function Horloge({ h, ...props }) {
  const tex = useToile((g, l) => { const c = l / 2; g.fillStyle = '#fff'; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill(); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${l * 0.12}px system-ui, sans-serif`; for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; g.fillText(`${i}`, c + Math.cos(a) * c * 0.78, c + Math.sin(a) * c * 0.78); } }, 'horloge-g', 256, 256);
  const A = (v) => -(v / 12) * Math.PI * 2 + Math.PI / 2;
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.62, 0.62, 0.12, 48]} /><meshStandardMaterial color="#1553c1" roughness={0.4} /></mesh>
      <mesh position={[0, 0, 0.065]}><circleGeometry args={[0.55, 48]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>
      {[[h % 12, 0.3, 0.05], [(h * 12) % 12, 0.44, 0.03]].map(([v, l, e], i) => <group key={i} position={[0, 0, 0.08]} rotation={[0, 0, A(v)]}><mesh position={[l / 2, 0, 0]}><boxGeometry args={[l, e, 0.012]} /><meshStandardMaterial color="#16203a" /></mesh></group>)}
      <mesh position={[0, -1.45, -0.02]} material={inox()} castShadow><cylinderGeometry args={[0.04, 0.04, 1.8, 14]} /></mesh>
      <Ecriteau texte={`${fr(h, 0)} heures`} l={1.1} h={0.36} position={[0, -2.35, 0.4]} />
    </group>
  );
}

// ——— Voyage
const versUterus = courbe([...[...TROMPE].reverse().map(([x, y, z]) => [x, y, z + 0.15]), [0.9, 3.75, 0.2]]);
const montee = courbe([[0, -7, 0.3], [0, -3.4, 0.3], [0, -1, 0.2], [0, 1.6, 0.2], [0.5, 3.2, 0.2], [1.8, 3.95, 0.15], ...TROMPE.slice(1, 5).map(([x, y, z]) => [x, y, z + 0.12])]);
function placeEmbryon(j) {
  if (j < 4.3) return versUterus.pos(avanceeTrompe(j));
  const u = lisse(4.3, 7, j);
  return [0.9 - 0.45 * u, 3.75 - 0.75 * Math.sin(u * Math.PI) + 0.12 * u, 0.25];
}
function Nageurs({ part }) {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(7); return Array.from({ length: 60 }, () => [r(), r(), r(), r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    l.forEach(([a, b, c, d], i) => {
      // peu de spermatozoïdes arrivent jusqu'à la trompe
      const fin = a < 0.12 ? 1 : 0.25 + 0.55 * a;
      const u = ((b + t * (0.045 + 0.02 * c)) % 1) * fin;
      const p = montee.pos(u);
      const q = montee.dir(u);
      const w = u < 0.3 ? 0.65 : 0.16;
      o.position.set(p[0] + (c - 0.5) * w, p[1] + (d - 0.5) * 0.12 + Math.sin(t * 8 + i) * 0.02, p[2] + 0.1);
      o.rotation.set(0, 0, Math.atan2(q[1], q[0]) + Math.sin(t * 9 + i) * 0.25);
      const s = i / 60 < part ? 1 : 0.0001;
      o.scale.set(0.15 * s, 0.05 * s, 0.05 * s);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, 60]} frustumCulled={false}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#f4f8ff" emissive="#9fc2ff" emissiveIntensity={0.7} /></instancedMesh>;
}
/** Embryon en boule creuse, puis fixé dans la muqueuse (zoom). */
function Boule({ nide }) {
  const cel = useMemo(() => { const r = alea(2); return Array.from({ length: 90 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 90; const a = i * 2.39996; const q = Math.sqrt(1 - y * y); return [q * Math.cos(a), y, q * Math.sin(a), r()]; }); }, []);
  // tranche de muqueuse qui remplit le haut de la loupe et entoure l'embryon
  const muqueuse = useMemo(() => {
    const f = new THREE.Shape();
    for (let i = 0; i <= 60; i++) { const a = 0.3 + (i / 60) * (Math.PI - 0.6); f[i ? 'lineTo' : 'moveTo'](1.1 * Math.cos(a), 1.1 * Math.sin(a)); }
    for (let i = 0; i <= 80; i++) { const x = -1.05 + (i / 80) * 2.1; f.lineTo(x, 0.33 + 0.045 * Math.sin(x * 14) + (Math.abs(x) < 0.45 ? 0.14 * Math.cos((x / 0.45) * 1.57) : 0)); }
    return new THREE.ExtrudeGeometry(f, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 4 });
  }, []);
  const ref = useRef();
  useAnime((t) => { ref.current.rotation.y = nide ? 0 : t * 0.15; });
  return (
    <group>
      {nide && <mesh geometry={muqueuse} position={[0, 0, -0.2]}><meshPhysicalMaterial color="#b3303a" roughness={0.6} clearcoat={0.4} /></mesh>}
      <group ref={ref} position={[0, nide ? 0.1 : 0, 0.18]} scale={nide ? 0.42 : 0.55}>
        {cel.map(([x, y, z, q], i) => (z > 0.35 && x > -0.2 ? null : <mesh key={i} position={[x, y, z]} scale={0.2 + q * 0.04}><sphereGeometry args={[1, 14, 10]} /><meshPhysicalMaterial color="#f0b795" roughness={0.35} clearcoat={0.8} /></mesh>))}
        {cel.slice(0, 16).map(([x, y, z], i) => <mesh key={`m${i}`} position={[x * 0.34 - 0.1, 0.52 + z * 0.2, y * 0.2 - 0.1]} scale={0.2}><sphereGeometry args={[1, 14, 10]} /><meshPhysicalMaterial color="#d9785f" roughness={0.35} clearcoat={0.8} /></mesh>)}
      </group>
    </group>
  );
}
function Voyage({ m, r, actions, sel }) {
  const o = OVULES.vache;
  const avance = useRef(2);
  avance.current = m.jour < 0.5 ? m.jour * 4 : 2;
  const E = ETATS[r.etat];
  return (
    <group position={[-0.5, 0, 0]}>
      <Support l={4.9} h={4.6} />
      <group position={[0, 2.68, -0.08]} scale={0.34}>
        <Interactif nom="Appareil féminin" onSelect={() => actions.auMateriel('trajet-embryon')} actif={sel === 'trajet-embryon'} halo={false} hauteurNom={5.6} position={[0, 0, 0]}>
          <AppareilFeminin grand={0} jaune={12} mm={8} />
        </Interactif>
        {m.jour < 1 && <Nageurs part={1 - m.jour} />}
        <Ovule t={0} r={0.26} position={placeEmbryon(m.jour)} />
      </group>
      <Interactif nom="Loupe sur l’embryon" onSelect={() => actions.auMateriel('loupe-embryon')} actif={sel === 'loupe-embryon'} halo={false} hauteurNom={1.45} position={[3.75, 2.55, -0.1]}>
        <Bulle rayon={1.22} fond="#6e2a38">
          {E.cellules < 100 ? <group scale={0.5} position={[m.jour < 0.5 ? 0.2 : 0, 0, 0.1]}><o.Ovule etape={3} cellules={E.cellules} avance={avance} onSelect={() => actions.auMateriel('loupe-embryon')} />{m.jour < 1 && <Spermatozoides espece="vache" nombre={18} surface={o.surface} noyau={o.noyau} avance={avance} taille={0.7} depart={[-2, 0, 0.4]} />}</group> : <Boule nide={r.etat === 'nide'} />}
        </Bulle>
        <mesh position={[0, -1.75, -0.25]} material={inox()} castShadow><cylinderGeometry args={[0.04, 0.04, 1.5, 14]} /></mesh>
        <mesh position={[0, -2.5, -0.25]} material={inox()} castShadow><cylinderGeometry args={[0.35, 0.42, 0.08, 32]} /></mesh>
      </Interactif>
      <Ecriteau texte={`jour ${Math.floor(m.jour)}`} sous={E.nom} l={2.2} h={0.5} position={[-1.2, 0.14, 0.5]} />
    </group>
  );
}

// ——— Croissance
const S = 0.92;
function EmbryonJeune(props) {
  const { donnees } = useSculpture('embryon');
  return donnees ? <group {...props}><mesh geometry={donnees.geo} castShadow><meshPhysicalMaterial vertexColors roughness={0.4} clearcoat={0.6} /></mesh></group> : null;
}
function Croissance({ m, r, actions, sel }) {
  const L = longueur(m.mois);
  const q = L / 50;
  const u = 0.3 + 0.7 * Math.pow(q, 0.8);
  // la tête passe en bas vers le huitième mois
  const tourne = lisse(6.6, 7.8, m.mois) * Math.PI;
  const H = 0.14 + 2.4 * u * S;
  const place = [0.05 * u, -0.05 * u, 0];
  const k = K_BEBE * q;
  const ventre = new THREE.Vector3(0.045 * k, -0.08 * k, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), tourne).add(new THREE.Vector3(...place)).toArray();
  const haut = [-0.45 * u, 1.62 * u, -0.45 * u];
  const dessiner = (g, l, h) => {
    const graphe = (x, op) => { g.save(); g.translate(x, 0); g.beginPath(); g.rect(0, 0, l / 2, h); g.clip(); dessinerGraphe(g, l / 2, h, op); g.restore(); };
    const pts = (f) => Array.from({ length: Math.round(m.mois * 4) + 1 }, (_, i) => [i / 4, f(i / 4)]);
    graphe(0, { axeX: { min: 0, max: 9, pas: 3 }, axeY: { min: 0, max: 60, pas: 20 }, titreX: 'mois', titreY: 'longueur (cm)', series: [{ couleur: '#7ee0a4', points: pts(longueur) }] });
    graphe(l / 2, { axeX: { min: 0, max: 9, pas: 3 }, axeY: { min: 0, max: 4, pas: 1 }, titreX: 'mois', titreY: 'masse (kg)', series: [{ couleur: '#ffd166', points: pts((v) => masse(v) / 1000) }] });
  };
  const regle = useToile((g, l, h) => { g.fillStyle = '#f7e7bd'; g.fillRect(0, 0, l, h); g.fillStyle = '#16203a'; g.textAlign = 'right'; g.textBaseline = 'middle'; for (let c = 0; c <= 40; c++) { const y = h - (c / 40) * h; const d = c % 10 === 0; g.fillRect(0, y - 1.5, l * (d ? 0.5 : c % 5 ? 0.2 : 0.34), 3); if (d && c && c < 40) { g.font = `800 ${l * 0.3}px system-ui, sans-serif`; g.fillText(`${c}`, l * 0.96, y); } } }, 'regle-40', 160, 1400);
  return (
    <group position={[-0.45, 0, 0]}>
      <Interactif nom="Utérus ouvert" onSelect={() => actions.auMateriel('uterus-grossesse')} actif={sel === 'uterus-grossesse'} halo={false} hauteurNom={2.4} position={[0, H, 0]}>
        <group scale={S}>
          <group scale={u}><UterusOuvert /><PocheDesEaux scale={[1.5, 1.9, 1.42]} /><Placenta position={[-0.55, 1.62, -0.6]} rotation={[-0.5, 0, 0.42]} /></group>
          {m.mois >= 2 ? <group position={place} rotation={[0, 0, tourne]}><Bebe scale={k} /></group> : <EmbryonJeune position={place} scale={Math.max(6, K_BEBE * L)} />}
          <Cordon r={0.03 + 0.05 * q} pts={[haut, [-0.2 * u, 1.05 * u, 0.55 * u], [0.75 * u, 0.55 * u, 0.7 * u], [ventre[0] + 0.25 * u, ventre[1] + 0.1 * u, 0.55 * u], ventre]} />
        </group>
      </Interactif>
      <group position={[-2.05, 0.05, 0.1]}><mesh position={[0, (0.4 * K_BEBE * S) / 2, 0]} castShadow><boxGeometry args={[0.4, 0.4 * K_BEBE * S, 0.04]} /><meshStandardMaterial color="#e9cf93" /></mesh><mesh position={[0, (0.4 * K_BEBE * S) / 2, 0.023]}><planeGeometry args={[0.4, 0.4 * K_BEBE * S]} /><meshStandardMaterial map={regle} roughness={0.7} /></mesh></group>
      {m.mois < 4 && (
        <group position={[0.85, 3.3, 0.2]}>
          <Bulle rayon={0.85} fond="#7d3a44">{m.mois >= 2 ? <Bebe scale={3.6} position={[-0.1, 0, 0.05]} /> : <EmbryonJeune scale={150} position={[0, 0, 0.1]} />}</Bulle>
          <Ecriteau texte="agrandi" l={0.8} h={0.22} position={[0, -1.12, 0.2]} />
        </group>
      )}
      <Interactif nom="Courbes de croissance" onSelect={() => actions.auMateriel('courbes-foetus')} actif={sel === 'courbes-foetus'} halo={false} hauteurNom={2} position={[3.6, 0, -0.7]} rotation={[0, -0.2, 0]}><Moniteur dessiner={dessiner} cle={`${m.mois.toFixed(2)}`} l={3.3} h={1.7} pied={2.1} /></Interactif>
      <Ecriteau texte={`${fr(m.mois, m.mois % 1 ? 1 : 0)} mois : ${r.stade}`} sous={`${fr(L, L < 10 ? 1 : 0)} cm, ${texteMasse(r.masse)}`} l={2.1} h={0.5} position={[-0.3, 0, 2.0]} />
    </group>
  );
}

// ——— Placenta
const [HAUT, MUR, BAS] = [3.15, 2.02, 0.98];
function Passage({ s, revele }) {
  const ref = useRef();
  const l = useMemo(() => { const r = alea(6); return Array.from({ length: 34 }, () => [r(), r(), r(), r()]); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    const mere = s.sens !== 'mere';
    const [a, b] = mere ? [HAUT, BAS] : [BAS, HAUT];
    l.forEach(([p, q, w, z], i) => {
      const u = (p + t * (0.05 + 0.03 * q)) % 1;
      let y;
      const bord = MUR + (mere ? 0.42 : -0.42);
      if (!revele) y = a + (w - 0.5) * 0.7;
      else if (s.sens === 'non') y = a + (w - 0.5) * 0.5 * (1 - Math.sin(u * Math.PI)) + (bord - a) * Math.sin(u * Math.PI);
      else y = a + (w - 0.5) * 0.6 * (1 - lisse(0.1, 0.35, u)) + (b - a) * lisse(0.15, 0.85, u) + (z - 0.5) * 0.6 * lisse(0.7, 0.95, u);
      o.position.set((q - 0.5) * 4.6 + (u - 0.5) * 1.2 * (mere ? 1 : -1), y, 0.55 + 0.3 * z);
      o.rotation.set(t + i, t * 0.7 + i, 0);
      const f = s.id === 'globules' ? [0.15, 0.05, 0.15] : s.id === 'bacteries' ? [0.05, 0.13, 0.05] : [0.075, 0.075, 0.075];
      const e = Math.min(1, u * 14, (1 - u) * 14);
      o.scale.set(f[0] * e, f[1] * e, f[2] * e);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, 34]} frustumCulled={false}>{s.id === 'globules' ? <sphereGeometry args={[1, 18, 12]} /> : s.id === 'bacteries' ? <capsuleGeometry args={[1, 1.2, 6, 12]} /> : <icosahedronGeometry args={[1, 2]} />}<meshStandardMaterial color={s.couleur} emissive={s.couleur} emissiveIntensity={0.45} roughness={0.4} /></instancedMesh>;
}
/** Tissu du placenta entre les deux sangs : dents (villosités) baignées par le sang de la mère. */
function Barriere() {
  const geo = useMemo(() => {
    const f = new THREE.Shape();
    const [n, l] = [220, 5.6];
    f.moveTo(-l / 2, -0.24);
    for (let i = 0; i <= n; i++) { const x = -l / 2 + (i / n) * l; f.lineTo(x, 0.05 + 0.27 * Math.pow(0.5 + 0.5 * Math.sin(x * 6.2 + fbm2(x, 1) * 2), 1.6)); }
    f.lineTo(l / 2, -0.24);
    return new THREE.ExtrudeGeometry(f, { depth: 1.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 3 });
  }, []);
  const veines = useMemo(() => Array.from({ length: 5 }, (_, i) => { const x = -2.05 + i * 1.02; return boyau([[x - 0.3, -0.2, 0.62], [x - 0.12, 0.02, 0.66], [x, 0.16, 0.68], [x + 0.12, 0.02, 0.66], [x + 0.3, -0.2, 0.62]], 0.035, 30, 8); }), []);
  return <group position={[0, MUR, -0.6]}><mesh geometry={geo} castShadow receiveShadow><meshPhysicalMaterial color="#c9506a" roughness={0.5} clearcoat={0.5} /></mesh>{veines.map((g, i) => <mesh key={i} geometry={g} position={[0, 0, 0.5]}><meshPhysicalMaterial color={i % 2 ? '#4a5fae' : '#d62a24'} roughness={0.4} clearcoat={0.6} /></mesh>)}</group>;
}
function Echanges({ m, actions, sel }) {
  const s = SUBSTANCES.find((x) => x.id === m.substance);
  const rep = m.reponses[s.id];
  const ok = rep === s.sens;
  return (
    <group position={[-0.45, 0, 0]}>
      <Interactif nom="Sang de la mère" onSelect={() => actions.auMateriel('sang-mere')} actif={sel === 'sang-mere'} halo={false} hauteurNom={1} position={[0, HAUT, -0.15]}><ParoiVaisseau l={5.6} r={0.72} ep={0.1} ouverture={2.1} /><Ecoulement l={5.5} r={0.66} nombre={46} blancs={['lymphocyte']} plaquettes={6} vitesse={0.5} taille={0.14} /></Interactif>
      <Interactif nom="Placenta" onSelect={() => actions.auMateriel('barriere-placenta')} actif={sel === 'barriere-placenta'} halo={false} hauteurNom={0.4}><Barriere /></Interactif>
      <Interactif nom="Sang du bébé" onSelect={() => actions.auMateriel('sang-bebe')} actif={sel === 'sang-bebe'} halo={false} hauteurNom={-0.9} position={[0, BAS, -0.15]}><ParoiVaisseau l={5.6} r={0.58} ep={0.1} ouverture={2.1} couleurs={['#d8a0c0', '#a8568a', '#d9b7cf']} /><Ecoulement l={5.5} r={0.52} nombre={34} blancs={[]} plaquettes={4} vitesse={-0.4} taille={0.12} couleur="#b3264a" graine={9} /></Interactif>
      <Passage key={`${s.id}${rep}`} s={s} revele={Boolean(rep)} />
      <Ecriteau texte="sang de la mère" l={1.6} h={0.3} position={[-1.9, 3.9, 0.15]} />
      <Ecriteau texte="sang du bébé" l={1.5} h={0.3} position={[-1.9, 0, 0.95]} />
      <Ecriteau texte={s.nom} sous={rep ? (ok ? (s.danger ? 'il passe : danger !' : 'juste') : 'à revoir') : 'passe ou ne passe pas ?'} fond={rep ? (ok ? (s.danger ? '#ffe3d1' : '#dff5e5') : '#fde0d8') : '#fdfbf4'} l={2.2} h={0.56} position={[0.6, 0, 1.5]} />
      <group position={[3.75, 2.45, 0]}>
        <Bulle rayon={1.15} fond="#7d3a44"><group scale={0.5}><Bebe scale={5.2} position={[0.1, -0.25, 0.1]} /><Placenta position={[-0.6, 1.35, 0]} scale={0.75} rotation={[0, 0, 0.3]} /><Cordon r={0.07} pts={[[-0.5, 1.25, 0.2], [0.7, 0.9, 0.7], [0.95, -0.2, 0.8], [0.35, -0.65, 0.35]]} /></group></Bulle>
        <mesh position={[0, -1.75, -0.25]} material={inox()} castShadow><cylinderGeometry args={[0.04, 0.04, 1.3, 14]} /></mesh>
        <mesh position={[0, -2.4, -0.25]} material={inox()} castShadow><cylinderGeometry args={[0.35, 0.42, 0.08, 32]} /></mesh>
      </group>
    </group>
  );
}

// ——— Naissance
function Naissance({ m, r, actions, sel }) {
  const n = m.naissance;
  const col = r.col / 10;
  const S2 = 0.74;
  const [sort, reste, delivre] = [lisse(0.9, 2, n), lisse(2, 3, n), lisse(3.1, 4, n)];
  const y = -0.15 * lisse(0, 1, n) - 1.75 * sort - 3.0 * reste;
  const x = 0.05 - 0.75 * reste;
  const c = 1 - 0.75 * delivre - (n > 3 ? 0.1 : 0);
  const pl = [-0.6 + 0.35 * delivre, 1.62 - 5.0 * delivre, -0.6 + 0.6 * delivre];
  const k = K_BEBE * 0.94;
  const nombril = [x - 0.045 * k, y + 0.08 * k, 0.1];
  const cle = `${m.faites}${n.toFixed(1)}`;
  const dessiner = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillStyle = '#ffd166'; g.font = `800 ${h * 0.09}px system-ui, sans-serif`; g.fillText(`col ouvert : ${fr(r.col, 0)} cm`, l * 0.06, h * 0.12);
    g.fillStyle = '#27405f'; g.fillRect(l * 0.06, h * 0.2, l * 0.88, h * 0.05); g.fillStyle = '#ffd166'; g.fillRect(l * 0.06, h * 0.2, l * 0.88 * col, h * 0.05);
    ETAPES.forEach((e, i) => { const f = i < m.faites; g.fillStyle = f ? '#7ee0a4' : '#5b7391'; g.font = `${f ? 800 : 600} ${h * 0.068}px system-ui, sans-serif`; g.fillText(`${i + 1}. ${f ? e.nom : '…'}`, l * 0.06, h * (0.4 + i * 0.145), l * 0.9); });
  };
  return (
    <group position={[-0.35, 0, 0]}>
      <mesh position={[0.2, 0.09, 0.1]} castShadow receiveShadow><boxGeometry args={[7.6, 0.18, 2.6]} /><meshStandardMaterial color="#dbe7f1" roughness={0.9} /></mesh>
      <mesh position={[2.15, 0.42, 0.05]} castShadow receiveShadow><boxGeometry args={[3.3, 0.5, 1.9]} /><meshStandardMaterial color="#f4fbf6" roughness={0.95} /></mesh>
      <group position={[-2.05, 1.72, 0]} rotation={[0, 0, Math.PI / 2]} scale={S2}>
        <Interactif nom="Utérus" onSelect={() => actions.auMateriel('uterus-naissance')} actif={sel === 'uterus-naissance'} halo={false} hauteurNom={0} position={[0, 0, 0]}><UterusOuvert col={col * (1 - 0.6 * delivre)} canal contracte={m.faites > 0 && n < 4 ? 1 : 0} /></Interactif>
        <PocheDesEaux visible={n < 0.7} scale={[1.5, 1.85, 1.4]} />
        <group position={[x, y, 0]} rotation={[0, 0, Math.PI]}><Bebe scale={k} vif={n > 2.9 ? 2.5 : 0.6} /></group>
        <Placenta position={pl} rotation={[-0.5 * (1 - delivre), 0, 0.42]} />
        {c > 0.95 && <Cordon pts={[pl, [pl[0] + 0.9, (pl[1] * 2 + nombril[1]) / 3, 0.75], [nombril[0] - 0.6 * (1 - reste), (pl[1] + 2 * nombril[1]) / 3, 0.8], nombril]} r={0.08} />}
        {n > 3 && <Cordon pts={[nombril, [nombril[0] - 0.12, nombril[1] + 0.12, 0.3], [nombril[0] - 0.1, nombril[1] + 0.3, 0.42]]} r={0.075} />}
      </group>
      <mesh position={[-2.05, 0.35, -0.1]} castShadow><boxGeometry args={[1.6, 0.36, 0.9]} /><meshStandardMaterial color="#1b2f55" roughness={0.8} /></mesh>
      <Interactif nom="Écran de la naissance" onSelect={() => actions.auMateriel('ecran-naissance')} actif={sel === 'ecran-naissance'} halo={false} hauteurNom={2} position={[2.35, 0, -2.0]}><Moniteur dessiner={dessiner} cle={cle} l={3.1} h={1.75} pied={2.55} /></Interactif>
    </group>
  );
}
const e = (a, d, f) => (a < 1 ? f / a : d);
const CADRES = {
  rencontre: (a) => ({ position: [a < 1 ? 0.1 : 0.2, 3.5, e(a, 10.2, 8.4)], cible: [a < 1 ? 0.1 : 0.2, a < 1 ? 1.4 : 1.85, 0] }),
  voyage: (a) => ({ position: [a < 1 ? 0.6 : 0.85, 2.9, e(a, 12.6, 11.4)], cible: [a < 1 ? 0.6 : 0.85, a < 1 ? 1.5 : 2, 0] }),
  croissance: (a) => ({ position: [a < 1 ? 0.3 : 0.7, 3.1, e(a, 13, 10.4)], cible: [a < 1 ? 0.3 : 0.7, a < 1 ? 1.5 : 1.95, 0] }),
  echanges: (a) => ({ position: [a < 1 ? 0.5 : 0.45, 2.9, e(a, 12.8, 9.8)], cible: [a < 1 ? 0.5 : 0.45, a < 1 ? 1.3 : 1.8, 0] }),
  naissance: (a) => ({ position: [a < 1 ? 0.2 : -0.1, 3.5, e(a, 12.4, 12)], cible: [a < 1 ? 0 : -0.1, a < 1 ? 1.2 : 1.85, 0] }),
};
const NOMS = { rencontre: 'Trois boîtes et une loupe sur les gamètes', voyage: 'Embryon qui avance de la trompe à l’utérus', croissance: 'Bébé qui grandit dans l’utérus ouvert', echanges: 'Sang de la mère, placenta et sang du bébé', naissance: 'Étapes de la naissance, modèle ouvert' };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  useTic(m.marche, (dt) => actions.passer(dt));
  const V = { rencontre: Rencontre, voyage: Voyage, croissance: Croissance, echanges: Echanges, naissance: Naissance }[m.poste];
  return (
    <SceneSVT api={api} cadrage={CADRES[m.poste]} label={NOMS[m.poste]} controles={{ min: 1.4, max: 18, polaire: 1.55 }} distanceVise={3.8}>
      <Laboratoire plateau="resine" table={[14, 9]} etendueOmbres={4.8} soleil={[-0.45, 0.8, 0.55]} />
      <V m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}
