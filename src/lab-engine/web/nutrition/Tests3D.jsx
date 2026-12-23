'use client';
// Paillasse des tests : neuf échantillons, quatre réactifs et un papier. Les gouttes tombent, le
// mélange change de couleur, la liqueur de Fehling est chauffée au bain-marie, le papier sèche.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ECHANTILLONS, INFO_ECHANTILLON, REACTIFS, positif } from '@/lab-engine/models/nutrition/modele';
import { Etiquette, Interactif, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Becher, Ebullition, FlaconCompteGouttes, PlaqueChauffante, materiauLiquide, useEcran, useVerre } from '../svt3d/verrerie';
import { revolution } from '../svt3d/geometrie';
import { COURT_ECHANTILLON, NOM_REACTIF, TEINTE_REACTIF, teinteReaction } from './affichage';

export const cadrageTests = (aspect) => {
  const d = aspect < 1 ? 1.12 / Math.max(0.42, aspect) : 0.94;
  return { position: [aspect < 1 ? 0.04 : 0.02, d * 0.42, 0.06 + d * 0.9], cible: aspect < 1 ? [0.04, 0.0, 0.03] : [0.02, 0.055, 0.03] };
};
const PLACE = { 'eau-iodee': [-0.23, 0.1], biuret: [-0.12, 0.1], 'nitrate-argent': [-0.01, 0.1], fehling: [0.17, 0.08], papier: [-0.12, 0.27] };
const FLACON = { 'eau-iodee': ['Eau iodée', '#5a2d0c'], biuret: ['Biuret', '#1d4a86'], 'nitrate-argent': ['Nitrate d’argent', '#3a2a22'], fehling: ['Fehling', '#173f8a'] };
const POTS = ECHANTILLONS.map((e, i) => [e, -0.33 + i * 0.084, -0.16]);
/** Hauteur de l'étagère des échantillons : ils restent visibles derrière les flacons. */
const ETAGERE = 0.115;
const T_GOUTTES = 1.5;

/** Temps (s) écoulé depuis que `cle` a changé ; très grand si rien ne vient de se passer. */
function useDepuis(cle, actif) {
  const r = useRef({ cle, t: 99 });
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    if (r.current.cle !== cle) r.current = { cle, t: actif && anime ? 0 : 99 };
    r.current.t += Math.min(dt, 0.1) * rythme();
  });
  return r;
}

/** Tube à essai dont le contenu change de couleur après l'arrivée des gouttes. */
function TubeReaction({ e, r, verse, enCours, attente = 0 }) {
  const verre = useVerre({ opacite: 0.12, bord: 0.65 });
  const geo = useMemo(() => {
    const R = 0.0125;
    const fond = Array.from({ length: 9 }, (_, i) => [R * Math.sin((i / 8) * (Math.PI / 2)), R * (1 - Math.cos((i / 8) * (Math.PI / 2)))]);
    const dedans = fond.map(([x, y]) => [Math.max(0.0001, x * 0.89), y + 0.0014]);
    return { tube: revolution([...fond, [R, 0.13], [R + 0.0015, 0.132]], 30), liquide: revolution([...dedans, [R * 0.89, 1], [0.0001, 1]], 28) };
  }, []);
  const mat = useMemo(() => materiauLiquide('#ffffff', 0.7), []);
  const depot = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.9, transparent: true }), []);
  const niveau = useRef();
  const amas = useRef();
  const depuis = useDepuis(`${e}${r}${verse}`, enCours);
  const plus = positif(e, r);
  const c = useMemo(() => ({ avant: new THREE.Color(INFO_ECHANTILLON[e].couleur), ajout: new THREE.Color(INFO_ECHANTILLON[e].couleur).lerp(new THREE.Color(TEINTE_REACTIF[r]), 0.6), fin: new THREE.Color(r === 'nitrate-argent' && !plus ? INFO_ECHANTILLON[e].couleur : teinteReaction(e, r)) }), [e, r, plus]);
  const trouble = ['lait', 'amidon', 'riz', 'niebe', 'arachide'].includes(e) ? 0.92 : e === 'huile' ? 0.8 : 0.55;
  useFrame(({ invalidate }) => {
    const t = depuis.current.t;
    const a = verse ? Math.min(1, t / T_GOUTTES) : 0;
    const b = verse ? THREE.MathUtils.smoothstep(t, T_GOUTTES * 0.6 + attente, T_GOUTTES + attente + 1.6) : 0;
    mat.color.copy(c.avant).lerp(c.ajout, a).lerp(c.fin, b);
    mat.opacity = trouble + (0.95 - trouble) * (plus ? b : a * 0.35);
    // Le fond arrondi garde sa forme : seul le haut du profil monte.
    const h = 0.056 + 0.012 * a;
    const p = geo.liquide.attributes.position;
    if (niveau.current !== h) {
      niveau.current = h;
      const lignes = 11;
      for (let i = 0; i < p.count; i++) if (i % lignes >= 9) p.setY(i, h);
      p.needsUpdate = true;
    }
    const d = plus && (r === 'fehling' || r === 'nitrate-argent') ? b : 0;
    amas.current.visible = d > 0.02;
    amas.current.scale.set(1, 0.3 + d * 1.1, 1);
    depot.opacity = d;
    if (t < 6) invalidate();
  });
  return (
    <group>
      <mesh geometry={geo.liquide} material={mat} renderOrder={3} frustumCulled={false} />
      <mesh ref={amas} position={[0, 0.011, 0]} material={depot} renderOrder={4}>
        <sphereGeometry args={[0.0106, 20, 12]} />
        <primitive object={depot} attach="material" color={r === 'fehling' ? '#a5321a' : '#ffffff'} />
      </mesh>
      <mesh geometry={geo.tube} material={verre} renderOrder={6} />
    </group>
  );
}

/** Pipette qui descend au-dessus du tube et laisse tomber des gouttes. */
function Pipette({ cle, actif, couleur, y = 0.16 }) {
  const ref = useRef();
  const gouttes = useRef();
  const verre = useVerre({ opacite: 0.2, bord: 0.7 });
  const depuis = useDepuis(cle, actif);
  useFrame(({ invalidate }) => {
    const t = depuis.current.t;
    const vu = t < T_GOUTTES + 0.5;
    ref.current.visible = vu;
    if (!vu) return;
    ref.current.position.y = y + 0.12 * Math.max(0, 1 - t / 0.3, (t - T_GOUTTES) / 0.5);
    gouttes.current.children.forEach((g, i) => {
      const u = (t - 0.35 - i * 0.24) / 0.22;
      g.visible = u > 0 && u < 1;
      g.position.y = -0.004 - u * u * 0.085;
    });
    invalidate();
  });
  return (
    <group ref={ref} visible={false}>
      <mesh material={verre} position={[0, 0.04, 0]} renderOrder={7}>
        <cylinderGeometry args={[0.0042, 0.0018, 0.08, 16, 1, true]} />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.003, 0.0014, 0.05, 12]} />
        <meshPhysicalMaterial color={couleur} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.095, 0]} castShadow>
        <capsuleGeometry args={[0.0068, 0.018, 6, 14]} />
        <meshStandardMaterial color="#1a1a1c" roughness={0.6} />
      </mesh>
      <group ref={gouttes}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} visible={false} scale={[1, 1.3, 1]}>
            <sphereGeometry args={[0.0024, 12, 10]} />
            <meshPhysicalMaterial color={couleur} roughness={0.05} clearcoat={1} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Papier filtre : tache humide ; la graisse reste translucide, l'eau s'évapore. */
function Papier({ e, verse, enCours }) {
  const depuis = useDepuis(`${e}${verse}`, enCours);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#b9ad84', roughness: 0.5, transparent: true, opacity: 0, depthWrite: false }), []);
  const lueur = useMemo(() => new THREE.MeshBasicMaterial({ color: '#fff2b8', transparent: true, opacity: 0, depthWrite: false }), []);
  const tache = useRef();
  const plus = positif(e, 'papier');
  const forme = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const r = 0.022 * (1 + 0.12 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 7));
      s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 1.2, Math.sin(a) * r);
    }
    return new THREE.ShapeGeometry(s);
  }, []);
  useFrame(({ invalidate }) => {
    const t = depuis.current.t;
    const mouille = verse ? Math.min(1, t / 0.8) : 0;
    const sec = THREE.MathUtils.smoothstep(t, 1.6, 3.6);
    mat.opacity = mouille * (plus ? 0.62 : 0.62 * (1 - sec));
    lueur.opacity = plus ? mouille * sec * 0.4 : 0;
    tache.current.scale.setScalar(0.3 + 0.7 * mouille);
    if (t < 5) invalidate();
  });
  return (
    <group>
      <mesh position={[0, 0.0012, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.15, 0.0014, 0.1]} />
        <meshStandardMaterial color="#fbf7ea" roughness={1} />
      </mesh>
      <group ref={tache} position={[0, 0.0024, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh geometry={forme} material={mat} />
        <mesh geometry={forme} material={lueur} scale={0.8} position={[0, 0, 0.0004]} />
      </group>
    </group>
  );
}

function Nom({ texte, choisi }) {
  const t = useEcran(
    (g, l, h) => {
      g.fillStyle = choisi ? '#ffcf3a' : '#fdfbf4';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#0a2257';
      g.font = 'bold 52px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(texte, l / 2, h / 2 + 18, l - 16);
    },
    `${texte}${choisi}`,
    { largeur: 256, hauteur: 96 },
  );
  return (
    <mesh position={[0, 0.012, 0.034]} rotation={[-0.5, 0, 0]} castShadow>
      <boxGeometry args={[0.074, 0.028, 0.0016]} />
      <meshStandardMaterial map={t} roughness={0.8} />
    </mesh>
  );
}

export default function Tests({ n, actions }) {
  const e = n.echantillon;
  const fait = (r) => n.notes[e]?.[r] !== undefined || n.reactif === r;
  const poste = (r, enfant, { rayon = 0.05, y = 0.17 } = {}) => {
    const note = n.notes[e]?.[r];
    return (
      <Interactif key={r} position={[PLACE[r][0], 0, PLACE[r][1]]} onSelect={() => actions.verser(r)} nom={NOM_REACTIF[r]} rayon={rayon} hauteurNom={y + 0.03} actif={n.reactif === r} surligne={!fait(r) ? '#ffcf3a' : null}>
        {enfant}
        {note !== undefined && (
          <Etiquette position={[0, y, 0]} variante={`cu-tag nu-note nu-note--${note === positif(e, r) ? 'juste' : 'faux'}`}>
            {note ? '+' : '−'}
          </Etiquette>
        )}
      </Interactif>
    );
  };
  const cle = (r) => `${e}${r}${fait(r)}`;
  return (
    <>
      <Laboratoire table={[1.6, 1.0]} etendueOmbres={1} plateau="bois" />
      {POTS.map(([x, px, pz]) => (
        <Interactif key={x} position={[px, ETAGERE + 0.007, pz]} onSelect={() => actions.echantillon(x)} nom={INFO_ECHANTILLON[x].nom} halo={false} hauteurNom={0.1} actif={x === e}>
          <Becher rayon={0.029} hauteur={0.05} remplissage={0.68} couleur={INFO_ECHANTILLON[x].couleur} opaciteLiquide={['eau', 'glucose', 'sel'].includes(x) ? 0.4 : 0.95} volume={50} />
          <Nom texte={COURT_ECHANTILLON[x]} choisi={x === e} />
        </Interactif>
      ))}
      {[[0.006, ETAGERE, -0.155, 0.76, 0.014, 0.1], [-0.35, ETAGERE / 2, -0.155, 0.014, ETAGERE, 0.09], [0.362, ETAGERE / 2, -0.155, 0.014, ETAGERE, 0.09]].map(([x, y, z, l, h, p]) => (
        <mesh key={x} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[l, h, p]} />
          <meshStandardMaterial color="#e8edf2" roughness={0.45} />
        </mesh>
      ))}
      {/* Portoir pour trois tubes : socle percé et réglette haute, le contenu reste visible. */}
      {[[0.016, 0.03, 0.054], [0.108, 0.006, 0.034]].map(([y, h, p]) => (
        <mesh key={y} position={[-0.12, y, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.33, h, p]} />
          <meshStandardMaterial color="#c79a5e" roughness={0.7} />
        </mesh>
      ))}
      {[-0.281, 0.041].map((x) => (
        <mesh key={x} position={[x, 0.066, 0.1]} castShadow>
          <boxGeometry args={[0.009, 0.09, 0.034]} />
          <meshStandardMaterial color="#b48449" roughness={0.7} />
        </mesh>
      ))}
      {['eau-iodee', 'biuret', 'nitrate-argent'].map((r) =>
        poste(
          r,
          <>
            <group position={[0, 0.026, 0]}>
              <TubeReaction e={e} r={r} verse={fait(r)} enCours={n.reactif === r} />
            </group>
            <Pipette cle={cle(r)} actif={n.reactif === r} couleur={TEINTE_REACTIF[r]} />
            <FlaconCompteGouttes position={[0, 0, -0.105]} etiquette={FLACON[r][0]} teinte={FLACON[r][1]} scale={0.95} />
          </>,
        ),
      )}
      {poste(
        'fehling',
        <>
          <PlaqueChauffante position={[0, 0, 0]} allumee={fait('fehling')}>
            <Becher rayon={0.042} hauteur={0.085} remplissage={0.7} couleur="#cfe8f5" opaciteLiquide={0.32} volume={250} />
            <group position={[0.012, 0.006, 0.004]} rotation={[0.08, 0, -0.16]}>
              <TubeReaction e={e} r="fehling" verse={fait('fehling')} enCours={n.reactif === 'fehling'} attente={1.2} />
            </group>
            {n.reactif === 'fehling' && <Ebullition rayon={0.036} hauteur={0.06} />}
          </PlaqueChauffante>
          <group position={[0.03, 0.06, 0]}>
            <Pipette cle={cle('fehling')} actif={n.reactif === 'fehling'} couleur={TEINTE_REACTIF.fehling} />
          </group>
          <FlaconCompteGouttes position={[0.125, 0, 0.01]} etiquette="Fehling" teinte="#173f8a" scale={0.95} />
        </>,
        { rayon: 0.12, y: 0.24 },
      )}
      {poste('papier', <Papier e={e} verse={fait('papier')} enCours={n.reactif === 'papier'} />, { rayon: 0.095, y: 0.045 })}
      <Etiquette position={[-0.12, 0.265, 0.02]} variante="cu-tag cu-tag--choisi">
        {INFO_ECHANTILLON[e].nom} : {REACTIFS.filter((r) => n.notes[e]?.[r] !== undefined).length} test(s) sur 5
      </Etiquette>
    </>
  );
}
