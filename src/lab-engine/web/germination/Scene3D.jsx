'use client';
// Jardin expérimental de l'école en 3D (SVT 6e, L8). Sur la table : quatre boîtes de germination
// (carton pour l'obscurité, réfrigérateur vitré pour le froid), une graine géante ouverte dont on
// touche les parties, trois bacs à vitre où une graine de niébé ou une bouture de manioc pousse
// jusqu'au 70e jour, racines visibles, et le carnet d'observation. Tout vient du modèle.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { BOITES, NOM_PARTIE, germees, graines } from '@/lab-engine/models/germination/modele';
import * as J from '@/lab-engine/models/germination/jardin';
import { Etiquette, Exterieur, Interactif, SceneSVT, useAmbiance } from '../svt3d/Ambiance';
import { Arrosoir, Sac, TasCompost } from '../svt3d/ferme';
import { Herbes, Neem } from '../svt3d/flore';
import { ANCRES_GRAINE, BAC, BacVitre, BoiteGermoir, Carton, GraineGeante, PLACES_FRIGO, PiedsManioc, Refrigerateur, TableJardin, VerreGraines, useJourFluide } from '../svt3d/jardinage';
import { BatimentClasse, MurEnceinte, Sol } from '../svt3d/objets';
import { useEcran } from '../svt3d/verrerie';

const T = 0.78;
const TERRAIN = [16, 11];
const plat = () => 0;
const XB = (i) => -1.0 + i * 0.155;
const FRIGO = [-0.78, 0, -0.27];
const LOUPE = [-0.14, 0, 0.16];
const CARNET = [0.66, 0, 0.35];
const POSE_BAC = { 1: [0.29, BAC.h + 0.018, -0.12], 2: [0.69, BAC.h + 0.018, -0.12], 3: [1.09, BAC.h + 0.018, -0.12] };
const virgule = (x) => String(x).replace('.', ',');

// ——— Germoir ———————————————————————————————————————————————————————————————————————————————

function Boite({ g, nom, i, jour, choisie, actions, rangFrigo }) {
  const b = g.boites[nom];
  const ref = useRef();
  const { anime } = useAmbiance();
  const gs = useMemo(() => graines(g, nom), [g, nom]);
  const cible = useMemo(() => new THREE.Vector3(...(rangFrigo >= 0 ? PLACES_FRIGO[rangFrigo].map((v, k) => v + FRIGO[k]) : [XB(i), 0, 0.24])), [rangFrigo, i]);
  const place = useRef(false);
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (!place.current || !anime) ref.current.position.copy(cible);
    else if (ref.current.position.distanceTo(cible) > 0.0005) ref.current.position.lerp(cible, 1 - Math.exp(-Math.min(dt, 0.05) * 4));
    place.current = true;
  });
  return (
    <group ref={ref}>
      <Interactif onSelect={() => actions.choisirBoite(nom)} nom={`Boîte ${nom}`} rayon={0.068} hauteurNom={0.12} actif={choisie}>
        <BoiteGermoir boite={b} graines={gs} jour={jour} n={i} essai={g.graine} />
        {b.lumiere === 'obscurite' && <Carton l={0.126} h={0.105} p={0.126} leve={choisie} />}
      </Interactif>
      <Etiquette position={[0, 0, 0.078]} variante={`cu-tag${choisie ? ' cu-tag--choisi' : ''}`}>
        <strong>{nom}</strong>
        {g.jour ? ` ${germees(g, nom)}/10` : ''}
      </Etiquette>
    </group>
  );
}

function Germoir({ g, sel, actions }) {
  const jour = useJourFluide(g.jour, 1.4);
  const froides = BOITES.filter((b) => g.boites[b].temperature === 'frigo');
  return (
    <>
      <Interactif position={FRIGO} onSelect={() => actions.voir('refrigerateur')} nom="Réfrigérateur vitré, 5 °C" rayon={0.27} hauteurNom={0.55} actif={sel === 'refrigerateur'}>
        <Refrigerateur actif={froides.length > 0} />
      </Interactif>
      {BOITES.map((b, i) => (
        <Boite key={b} g={g} nom={b} i={i} jour={jour} choisie={sel === `boite-${b}`} actions={actions} rangFrigo={froides.indexOf(b)} />
      ))}
      <Interactif position={[-0.42, 0, -0.1]} onSelect={() => actions.voir('graines-niebe')} nom="Graines de niébé qui trempent" rayon={0.05} hauteurNom={0.13} halo={false}>
        <VerreGraines />
      </Interactif>
    </>
  );
}

// ——— Graine ouverte ————————————————————————————————————————————————————————————————————————

function Plateau({ g, extra, actions }) {
  const vues = g.partiesVues;
  const Partie = useMemo(
    () =>
      function PartieGraine({ id, children }) {
        return (
          <Interactif onSelect={() => actions.partie(id)} nom={vues.includes(id) ? NOM_PARTIE[id] : 'Partie à découvrir'} rayon={0.04} hauteurNom={0.05} halo={false}>
            {children}
          </Interactif>
        );
      },
    [actions, vues],
  );
  return (
    <group position={LOUPE}>
      <mesh position={[0, 0.006, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.012, 0.23]} />
        <meshPhysicalMaterial color="#34475c" roughness={0.45} clearcoat={0.4} />
      </mesh>
      {g.grainOuverte ? (
        <group position={[0, 0.012, 0]}>
          <GraineGeante choisie={extra.partie ?? null} Partie={Partie} />
          {vues.map((p) => (
            <Etiquette key={p} position={[ANCRES_GRAINE[p][0], ANCRES_GRAINE[p][1] + 0.045, ANCRES_GRAINE[p][2]]} variante={extra.partie === p ? 'sv-etiquette--valeur' : 'cu-tag'}>
              {NOM_PARTIE[p]}
            </Etiquette>
          ))}
        </group>
      ) : (
        <Interactif position={[0, 0.012, -0.02]} onSelect={() => actions.ouvrir()} nom="Ouvrir une graine gonflée" rayon={0.07} hauteurNom={0.09}>
          <GraineFermee />
        </Interactif>
      )}
      <Interactif position={[0.19, 0.003, 0.0]} onSelect={() => actions.voir('scalpel')} nom="Scalpel (manipulé par l’adulte)" rayon={0.03} hauteurNom={0.05} halo={false}>
        <Scalpel />
      </Interactif>
      {extra.station === 'graine' && (
        <Etiquette position={[0, 0.0, 0.108]} variante="cu-tag">
          {g.grainOuverte ? 'Graine ouverte, agrandie 12 fois' : 'Graine de niébé, agrandie 12 fois'}
        </Etiquette>
      )}
    </group>
  );
}

function GraineFermee() {
  const geo = useMemo(() => {
    const m = new THREE.SphereGeometry(1, 64, 48);
    const p = m.attributes.position;
    const c = new Float32Array(p.count * 3);
    const k = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const creux = Math.exp(-((x / 0.4) ** 2)) * Math.max(0, z) ** 2 * 0.2;
      const o = Math.hypot((x - 0.04) / 0.44, y / 0.62);
      k.set('#e8d5a6');
      if (z > 0) {
        k.lerp(new THREE.Color('#191210'), THREE.MathUtils.smoothstep(1.06 - o, 0, 0.16));
        k.lerp(new THREE.Color('#fbf5e4'), THREE.MathUtils.smoothstep(1 - Math.hypot((x - 0.04) / 0.2, y / 0.13), 0, 0.2));
      }
      p.setXYZ(i, x * 0.055, y * 0.031 + 0.031, z * 0.04 * (1 - creux));
      c.set([k.r, k.g, k.b], i * 3);
    }
    m.setAttribute('color', new THREE.BufferAttribute(c, 3));
    m.computeVertexNormals();
    return m;
  }, []);
  return (
    <mesh geometry={geo} rotation={[0, -0.35, 0]} castShadow receiveShadow>
      <meshPhysicalMaterial vertexColors roughness={0.42} clearcoat={0.35} clearcoatRoughness={0.4} />
    </mesh>
  );
}

function Scalpel() {
  const lame = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0.006, 0);
    s.quadraticCurveTo(0.0065, 0.02, -0.001, 0.034);
    s.lineTo(-0.0015, 0.012);
    s.lineTo(0, 0);
    return new THREE.ExtrudeGeometry(s, { depth: 0.0005, bevelEnabled: false });
  }, []);
  return (
    <group rotation={[-Math.PI / 2, 0, 0.12]}>
      <mesh castShadow>
        <capsuleGeometry args={[0.0036, 0.11, 6, 12]} />
        <meshStandardMaterial color="#b9c2c9" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh geometry={lame} position={[-0.003, 0.058, 0]} castShadow>
        <meshStandardMaterial color="#e6ecf0" metalness={0.9} roughness={0.16} />
      </mesh>
    </group>
  );
}

// ——— Bacs à vitre et carnet ———————————————————————————————————————————————————————————————————

function Bacs({ g, sel, actions }) {
  const jd = g.jardin;
  const jour = useJourFluide(jd.jour, 7);
  return J.BACS.map((n) => {
    const b = jd.bacs[n];
    const p = J.planteBac(jd, n);
    const choisi = sel === `bac-${n}`;
    const recolte = jd.recolte[n];
    return (
      <group key={n} position={POSE_BAC[n]}>
        <Interactif onSelect={() => actions.choisirBac(n)} nom={`Bac ${n} : ${J.texteBac(b)}`} rayon={0.2} hauteurNom={0.1} halo={false} actif={choisi}>
          <BacVitre bac={b} etat={(j) => ({ ...J.plante(b, j), vig: J.vigueur(b), ...(recolte ? { nouees: 0, fleurs: 0 } : null) })} jour={jour} n={Number(n) + (jd.essai % 7) * 4} choisi={choisi} />
        </Interactif>
        <Etiquette position={[0, -BAC.h - 0.02, BAC.p / 2 + 0.05]} variante={`cu-tag${choisi ? ' cu-tag--choisi' : ''}`}>
          <strong>Bac {n}</strong> {jd.jour ? (p.hauteur ? `${virgule(p.hauteur)} cm` : p.morte ? '0 cm' : 'rien au-dessus') : J.DEPART[b.depart].court}
        </Etiquette>
        {choisi && jd.jour > 0 && (
          <Etiquette position={[0.1, -0.17, BAC.p / 2 + 0.01]} variante="sv-etiquette--valeur">
            {p.racines ? `racines : ${virgule(p.racines)} cm` : p.stade}
          </Etiquette>
        )}
      </group>
    );
  });
}

function dessinerCarnet(jd) {
  return (x, W, H) => {
    x.fillStyle = '#fbf8ee';
    x.fillRect(0, 0, W, H);
    x.strokeStyle = '#c9d8ea';
    x.lineWidth = 1.5;
    for (let y = 62; y < H; y += 34) {
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(W, y);
      x.stroke();
    }
    x.strokeStyle = '#e79a9a';
    x.beginPath();
    x.moveTo(74, 0);
    x.lineTo(74, H);
    x.stroke();
    x.strokeStyle = '#b9b2a0';
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(W / 2, 0);
    x.lineTo(W / 2, H);
    x.stroke();
    x.fillStyle = '#173a7a';
    x.font = 'italic bold 25px Georgia, serif';
    x.fillText('Journal du jardin', 84, 40);
    const jours = J.joursNotes(jd).slice(-16);
    x.font = 'italic 21px Georgia, serif';
    if (!jours.length) x.fillText('Note ce que tu vois…', 84, 88);
    jours.forEach((j, i) => {
      const col = i < 8 ? 0 : W / 2;
      const y = 88 + (i % 8) * 34;
      x.fillStyle = '#a03030';
      x.fillText(`J${j}`, col + 16, y);
      x.fillStyle = '#173a7a';
      const l = jd.journal.filter((e) => e.essai === jd.essai && e.jour === j);
      x.fillText(l.map((e) => `${e.bac}: ${virgule(e.hauteur)} cm`).join('  '), col + 84, y, W / 2 - 96);
    });
  };
}

function Carnet({ jd, actions, actif }) {
  const map = useEcran(dessinerCarnet(jd), `${jd.essai}-${jd.journal.length}-${jd.journal.at(-1)?.jour}`, { largeur: 900, hauteur: 380 });
  return (
    <Interactif position={CARNET} onSelect={() => actions.noter()} nom="Carnet : noter ce que tu vois" rayon={0.17} hauteurNom={0.08} actif={actif} halo={false}>
      <mesh position={[0, 0.006, 0]} castShadow>
        <boxGeometry args={[0.346, 0.012, 0.152]} />
        <meshStandardMaterial color="#2c5d8f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.0135, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.336, 0.142]} />
        <meshStandardMaterial map={map} roughness={0.9} />
      </mesh>
      <group position={[0.2, 0.006, 0.0]} rotation={[Math.PI / 2, 0, 0.3]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.0042, 0.0042, 0.13, 6]} />
          <meshStandardMaterial color="#e2a51f" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.072, 0]}>
          <coneGeometry args={[0.0042, 0.015, 6]} />
          <meshStandardMaterial color="#e8cfa2" />
        </mesh>
      </group>
    </Interactif>
  );
}

// ——— Décor —————————————————————————————————————————————————————————————————————————————————

const PIEDS = [
  [-3.3, -2.3, 0.4],
  [-2.35, -2.7, 2.1],
  [2.75, -2.1, 4],
  [3.6, -1.5, 1],
  [2.6, -3.2, 5],
];
function zoneHerbes(r) {
  for (;;) {
    const x = (r() - 0.5) * TERRAIN[0];
    const z = (r() - 0.5) * TERRAIN[1];
    if (Math.abs(x) < 2.1 && z > -1.1 && z < 2.2) continue;
    return [x, z];
  }
}
function Decor() {
  return (
    <>
      <Sol l={TERRAIN[0]} p={TERRAIN[1]} hauteur={plat} type="savane" tuile={1.6} />
      <Herbes zone={zoneHerbes} nombre={1100} hauteur={[0.08, 0.26]} teintes="verte" graine={14} sol={plat} />
      <PiedsManioc places={PIEDS} />
      <BatimentClasse position={[-4.6, 0, -5.6]} largeur={6} profondeur={3} />
      <MurEnceinte position={[4, 0, -5.4]} longueur={12} hauteur={1.8} />
      <Neem position={[3.9, 0, -3.9]} graine={12} densite={0.8} scale={0.8} />
      <TasCompost position={[1.75, 0, 0.5]} rayon={0.3} />
      <Sac position={[-1.62, 0, 0.1]} texte="SABLE" couleur="#efe6d2" bande="#b07a2f" rotation={[0, 0.5, 0]} />
      <Sac position={[-1.75, 0, -0.45]} texte="COMPOST" couleur="#e9e4d6" bande="#5b3d22" rotation={[0, 0.25, 0]} />
    </>
  );
}

// ——— Scène ——————————————————————————————————————————————————————————————————————————————————

function Contenu({ store, actions, api }) {
  const g = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const extra = useStore(store, (s) => s.extra) ?? {};
  const { station, vue } = extra;
  // La caméra vole vers la station ou l'objet choisi.
  useEffect(() => {
    if (!api?.current) return;
    const v = (p, d, depuis) => api.current.viser([p[0], p[1] + T, p[2]], d, depuis);
    const boite = /^boite-([A-D])$/.exec(sel ?? '');
    const bac = /^bac-([123])$/.exec(sel ?? '');
    if (boite) {
      const m = store.getState().montage;
      const froides = BOITES.filter((b) => m.boites[b].temperature === 'frigo');
      const k = froides.indexOf(boite[1]);
      if (k >= 0) v([FRIGO[0] + PLACES_FRIGO[k][0], PLACES_FRIGO[k][1] + 0.03, FRIGO[2] + 0.1], 0.62, [0.1, 0.3, 1]);
      else v([XB(BOITES.indexOf(boite[1])), 0.0, 0.26], 0.42, [0, 0.8, 0.75]);
    } else if (bac) v([POSE_BAC[bac[1]][0] + 0.06, 0.36, POSE_BAC[bac[1]][2]], 1.75, [-0.1, 0.36, 1]);
    else if (sel === 'refrigerateur') v([FRIGO[0], 0.2, FRIGO[2]], 1.15, [0.15, 0.36, 1]);
    else if (vue && station === 'graine') v([LOUPE[0], 0.0, LOUPE[2] + 0.005], 0.42, [0, 0.95, 0.8]);
    else if (vue && station === 'jardin') v([0.72, 0.33, 0], 2.1, [-0.06, 0.4, 1]);
    else if (vue && station === 'germoir') v([-0.77, 0.0, 0.19], 1.0, [0.05, 0.75, 0.9]);
  }, [sel, station, vue, api, store]);
  return (
    <>
      <Exterieur soleil={[-0.35, 0.72, 0.6]} etendueOmbres={3.6} sol="savane" trou={TERRAIN} cible={[0, 0.7, 0]} intensite={3.7} />
      <Decor />
      <group position={[0, T, 0]}>
        <TableJardin h={T} />
        <Germoir g={g} sel={sel} actions={actions} />
        <Plateau g={g} extra={extra} actions={actions} />
        <Bacs g={g} sel={sel} actions={actions} />
        <Carnet jd={g.jardin} actions={actions} actif={sel === 'carnet'} />
        <Interactif position={[-0.2, 0, -0.27]} onSelect={() => actions.voir('arrosoir')} nom="Arrosoir" rayon={0.12} hauteurNom={0.28} halo={false}>
          <group scale={0.62}>
            <Arrosoir verse={Boolean(extra.lecture) && station === 'jardin'} />
          </group>
        </Interactif>
      </group>
    </>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(2.15, 1.5 / (0.344 * Math.max(0.45, aspect)));
  return { position: [0.05, T + 0.2 + d * 0.42, d * 0.92], cible: [0.03, T + 0.2, 0] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Jardin expérimental en 3D : boîtes de germination, graine ouverte, bacs vitrés avec une graine de niébé et une bouture de manioc" controles={{ min: 0.12, max: 14, polaire: 1.5 }} distanceVise={1.2} exposition={0.95}>
      <Contenu store={store} actions={actions} api={api} />
    </SceneSVT>
  );
}
