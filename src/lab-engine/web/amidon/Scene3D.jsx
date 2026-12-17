'use client';
// Paillasse « plantes sous cloche » en 3D : deux géraniums panachés en pot, chacun sous une cloche
// de verre posée sur sa plaque, éclairé par sa lampe de bureau ; capteurs de CO₂ dans les bouchons,
// reliés à une console qui trace les courbes ; coupelle de potasse ou bécher de bicarbonate selon
// l'air choisi. À droite, le poste du test : plaque chauffante et bécher d'eau bouillante, tube
// d'alcool au bain-marie, cristallisoir de rinçage, boîte de Petri et flacon d'eau iodée. La
// feuille prélevée passe d'un récipient à l'autre ; ses couleurs viennent du modèle.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { CLOCHES, LUMIERES, NOM_AIR, facteurEau } from '@/lab-engine/models/amidon/modele';
import { Etiquette, Interactif, Laboratoire, Particules, SceneSVT, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { CacheAluminium, Geranium, PotTerre, centreFeuille, limbeGeranium, textureFeuillePanachee, FEUILLES_GERANIUM } from '../svt3d/plantes';
import { Becher, BoitePetri, Cable, Cloche, ConsoleAcquisition, Cristallisoir, Ebullition, FlaconCompteGouttes, LampeBureau, PlaqueChauffante, PlaqueVerre, TubeEssai, useEcran } from '../svt3d/verrerie';
import { COULEUR_CLOCHE, TEINTES } from './couleurs';

/** Emplacement des deux cloches sur la paillasse (m). */
const STATION = { A: [-0.8, 0, 0.04], B: [-0.16, 0, 0.04] };
const HAUT_PLAQUE = 0.01;
const H_CLOCHE = 0.38;
const CONSOLE = [-0.48, 0, -0.36];
/** Poste du test. */
const POSTE = {
  bouillante: [0.4, 0, -0.12],
  bainMarie: [0.64, 0, -0.14],
  rincage: [0.88, 0, -0.1],
  petri: [0.64, 0, 0.2],
  iode: [0.88, 0, 0.24],
};
/** Où se trouve la feuille en test selon le dernier traitement subi. */
const PLACE_TEST = {
  aucun: { p: [POSTE.petri[0], 0.02, POSTE.petri[2]], r: [0, 0.4, 0], s: 1 },
  'eau-bouillante': { p: [POSTE.bouillante[0], 0.115, POSTE.bouillante[2] - 0.01], r: [Math.PI / 2 - 0.2, 0, 0], s: 0.85 },
  alcool: { p: [POSTE.bainMarie[0] + 0.012, 0.1, POSTE.bainMarie[2]], r: [Math.PI / 2, 0, 0.1], s: 0.42 },
  rincage: { p: [POSTE.rincage[0], 0.03, POSTE.rincage[2]], r: [0, 1.2, 0], s: 1 },
  'eau-iodee': { p: [POSTE.petri[0], 0.02, POSTE.petri[2]], r: [0, 0.4, 0], s: 1 },
};
/** Couleurs d'affichage des zones fraîches (mêmes que sur la plante). */
const VIVANT = { verte: '#3f7a2c', blanche: '#e2d9b0' };
const teinte = (c) => VIVANT[c] ?? TEINTES[c];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Centre (dans la scène) du limbe de la feuille k de la plante de la cloche c. */
const centreMonde = (c, k) => add(STATION[c], add([0, HAUT_PLAQUE, 0], centreFeuille(k)));

// ——— Écran de la console : courbes des deux capteurs ——————————————————————————————————————

function dessinerEcran(releves, heures) {
  return (g, W, H) => {
    g.fillStyle = '#0b1726';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#7fb2ff';
    g.font = 'bold 22px system-ui, sans-serif';
    g.fillText('CO₂ (ppm)', 18, 32);
    g.fillStyle = '#c6d4e6';
    g.font = '18px system-ui, sans-serif';
    g.fillText(`t = ${String(heures).replace('.', ',')} h`, W - 130, 32);
    const x0 = 58;
    const y0 = H - 34;
    const l = W - x0 - 18;
    const h = H - 110;
    const max = Math.max(500, ...releves.flatMap((r) => [r.A, r.B]));
    const t0 = releves[0]?.h ?? 0;
    const duree = Math.max(6, (releves[releves.length - 1]?.h ?? t0) - t0);
    g.strokeStyle = 'rgba(160,190,230,0.18)';
    g.lineWidth = 1;
    g.fillStyle = '#8ea3bf';
    g.font = '15px system-ui, sans-serif';
    const pas = max > 1000 ? 400 : 100;
    for (let v = 0; v <= max; v += pas) {
      const y = y0 - (v / max) * h;
      g.beginPath();
      g.moveTo(x0, y);
      g.lineTo(x0 + l, y);
      g.stroke();
      g.fillText(String(v), 10, y + 5);
    }
    g.fillText('heures', x0 + l - 52, H - 10);
    for (const c of CLOCHES) {
      g.strokeStyle = c === 'A' ? '#5aa0ff' : '#ff8a4c';
      g.lineWidth = 4;
      g.beginPath();
      releves.forEach((r, i) => {
        const x = x0 + ((r.h - t0) / duree) * l;
        const y = y0 - (r[c] / max) * h;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.stroke();
    }
    const der = releves[releves.length - 1] ?? { A: 0, B: 0 };
    g.font = 'bold 26px system-ui, sans-serif';
    g.fillStyle = '#5aa0ff';
    g.fillText(`A ${der.A}`, 200, 34);
    g.fillStyle = '#ff8a4c';
    g.fillText(`B ${der.B}`, 300, 34);
  };
}

// ——— Matériel dans les cloches ————————————————————————————————————————————————————————————

/** Coupelle de potasse : pastilles blanches dans un petit cristallisoir. */
function CoupellePotasse({ onSelect, ...props }) {
  const pastilles = useMemo(() => {
    const out = [];
    let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 0.022;
      out.push([Math.cos(a) * d, 0.006 + r() * 0.004, Math.sin(a) * d]);
    }
    return out;
  }, []);
  return (
    <Interactif {...props} onSelect={onSelect} nom="Potasse" rayon={0.04} hauteurNom={0.05} halo={false}>
      <Cristallisoir rayon={0.03} hauteur={0.016} remplissage={0} />
      {pastilles.map((p, i) => (
        <mesh key={i} position={p} scale={[1, 0.45, 1]}>
          <sphereGeometry args={[0.0045, 10, 8]} />
          <meshStandardMaterial color="#f7f7f4" roughness={0.35} />
        </mesh>
      ))}
    </Interactif>
  );
}

/** Bécher de bicarbonate et de vinaigre qui pétille (CO₂). */
function BecherBicarbonate({ onSelect, ...props }) {
  return (
    <Interactif {...props} onSelect={onSelect} nom="Bicarbonate + vinaigre" rayon={0.03} hauteurNom={0.07} halo={false}>
      <Becher rayon={0.02} hauteur={0.042} remplissage={0.55} couleur="#f1efe6" opaciteLiquide={0.6} volume={50}>
        <Ebullition rayon={0.016} hauteur={0.022} force={0.6} vapeur={false} />
      </Becher>
    </Interactif>
  );
}

// ——— Échanges (calque) : lumière, CO₂, dioxygène, eau ——————————————————————————————————————

/**
 * Particules d'un flux dont l'intensité (0 à 1) vient du modèle. `trajet(r)` renvoie
 * { de, vers } ; les particules dormantes attendent hors de la vue.
 */
function Flux({ intensite, trajet, couleur, taille = 0.012, nombre = 40, vitesse = 0.6, graine = 1, additif = false }) {
  const ref = useRef(intensite);
  ref.current = intensite;
  return (
    <Particules
      nombre={nombre}
      taille={taille}
      couleur={couleur}
      opacite={0.9}
      additif={additif}
      graine={graine}
      init={(i, p, r, premier) => {
        p.age = 0;
        if (r() > ref.current) {
          p.dormant = true;
          p.vie = 0.3 + r() * 0.8;
          p.y = -999;
          return;
        }
        p.dormant = false;
        const { de, vers } = trajet(r);
        p.de = de;
        p.vers = vers;
        p.t = premier ? r() : 0;
        p.v = vitesse * (0.7 + r() * 0.6);
        p.d = Math.hypot(vers[0] - de[0], vers[1] - de[1], vers[2] - de[2]) || 0.1;
        p.ox = (r() - 0.5) * 0.01;
        p.oz = (r() - 0.5) * 0.01;
      }}
      maj={(p, dt) => {
        if (p.dormant) {
          p.age += dt;
          return p.age < p.vie;
        }
        p.t += (p.v * dt) / p.d;
        const t = Math.min(1, p.t);
        const s = Math.sin(t * Math.PI) * 0.015;
        p.x = p.de[0] + (p.vers[0] - p.de[0]) * t + p.ox + s;
        p.y = p.de[1] + (p.vers[1] - p.de[1]) * t;
        p.z = p.de[2] + (p.vers[2] - p.de[2]) * t + p.oz;
        return p.t < 1;
      }}
    />
  );
}

function Echanges({ c, cloche, rythme }) {
  const S = STATION[c];
  const lum = cloche.lumiere / 100;
  const potasse = cloche.air === 'potasse';
  const eau = facteurEau(cloche.turgescence);
  const leaf = (r) => centreMonde(c, Math.floor(r() * FEUILLES_GERANIUM.length));
  const dansCloche = (r) => {
    const a = r() * Math.PI * 2;
    const d = 0.08 + r() * 0.05;
    return add(S, [Math.cos(a) * d, 0.04 + r() * 0.26, Math.sin(a) * d]);
  };
  return (
    <group>
      <Flux intensite={lum * 0.9} couleur="#ffe066" taille={0.014} additif nombre={36} vitesse={0.8} graine={21} trajet={(r) => ({ de: add(S, [(r() - 0.5) * 0.06, 0.68, (r() - 0.5) * 0.06]), vers: leaf(r) })} />
      <Flux intensite={Math.min(1, rythme * 0.9)} couleur="#3d4450" taille={0.017} nombre={40} vitesse={0.12} graine={22} trajet={(r) => ({ de: dansCloche(r), vers: leaf(r) })} />
      {potasse && <Flux intensite={0.5} couleur="#3d4450" taille={0.017} nombre={20} vitesse={0.1} graine={23} trajet={(r) => ({ de: dansCloche(r), vers: add(S, [0.09, 0.02, 0.08]) })} />}
      <Flux intensite={Math.min(1, rythme * 0.9)} couleur="#7cc8ff" taille={0.018} nombre={40} vitesse={0.12} graine={24} trajet={(r) => {
        const de = leaf(r);
        return { de, vers: add(de, [(r() - 0.5) * 0.08, 0.1 + r() * 0.08, (r() - 0.5) * 0.08]) };
      }} />
      <Flux intensite={cloche.arrosage === 'arrosee' ? Math.max(0.15, eau * Math.max(lum, 0.2)) : 0} couleur="#2f8fff" taille={0.008} nombre={24} vitesse={0.06} graine={25} trajet={(r) => {
        const k = Math.floor(r() * FEUILLES_GERANIUM.length);
        return { de: add(S, [0, HAUT_PLAQUE + 0.04, 0]), vers: centreMonde(c, k) };
      }} />
      <Etiquette position={add(S, [-0.08, 0.33, 0.14])} variante="am-tag am-tag--co2">
        CO₂ {rythme > 0.1 ? 'absorbé' : potasse ? 'retenu par la potasse' : 'non absorbé'}
      </Etiquette>
      <Etiquette position={add(S, [0.08, 0.4, 0.14])} variante="am-tag am-tag--o2">
        O₂ {rythme > 0.1 ? 'rejeté' : 'non rejeté'}
      </Etiquette>
      <Etiquette position={add(S, [0.09, 0.05, 0.14])} variante="am-tag am-tag--eau">
        eau {cloche.arrosage === 'arrosee' ? 'puisée par les racines' : 'manque'}
      </Etiquette>
    </group>
  );
}

// ——— Une cloche complète ————————————————————————————————————————————————————————————————

function Poste({ c, p, r, selection, extra, actions }) {
  const k = p.cloches[c];
  const S = STATION[c];
  const feuilles = p.feuilles.filter((f) => f.cloche === c);
  const coupe = extra?.racines === c;
  const suivante = LUMIERES[(LUMIERES.indexOf(k.lumiere) + 1) % LUMIERES.length];
  return (
    <group position={S}>
      <Interactif onSelect={() => actions.choisirCloche(c)} nom={`Cloche ${c}`} rayon={0.22} hauteurNom={0.06} actif={selection === `cloche-${c}`}>
        <PlaqueVerre />
      </Interactif>
      <group position={[0, HAUT_PLAQUE, 0]}>
        <Interactif onSelect={() => actions.racines(c)} nom="Voir les racines" rayon={0.08} hauteurNom={0.12} halo={false}>
          <PotTerre sec={k.arrosage === 'seche'} coupe={coupe} />
        </Interactif>
        <group position={[0, 0.095, 0]}>
          <Geranium feuilles={feuilles} turgescence={k.turgescence} selection={selection} onFeuille={actions.choisirFeuille} />
        </group>
        {k.air === 'potasse' && <CoupellePotasse position={[0.095, 0, 0.075]} onSelect={() => actions.voir('potasse')} />}
        {k.air === 'enrichi' && <BecherBicarbonate position={[0.095, 0, 0.075]} onSelect={() => actions.voir('bicarbonate-co2')} />}
        <group raycast={() => null}>
          <Cloche hauteur={H_CLOCHE} />
        </group>
        {/* sonde de CO₂ glissée dans le bouchon */}
        <Interactif onSelect={() => actions.voir('capteur-co2')} nom="Capteur de CO₂" rayon={0.03} hauteurNom={0.1} halo={false} position={[0, H_CLOCHE - 0.07, 0]}>
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.007, 0.007, 0.12, 14]} />
            <meshStandardMaterial color="#20252c" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.045, 0]}>
            <cylinderGeometry args={[0.0075, 0.0075, 0.012, 14]} />
            <meshStandardMaterial color="#9aa4ad" roughness={0.3} metalness={0.6} />
          </mesh>
        </Interactif>
      </group>
      <Interactif onSelect={() => actions.lumiere(c, suivante)} nom={`Lampe ${c} : ${k.lumiere} % (toucher : ${suivante} %)`} rayon={0.09} hauteurNom={0.8} halo={false}>
        <LampeBureau intensite={k.lumiere / 100} position={[0.02, 0, -0.3]} hauteur={0.74} porte={0.3} />
      </Interactif>
      <Etiquette position={[0, 0.0, 0.24]} variante={`am-plaque am-plaque--${c}`}>
        Cloche {c} · {Math.round(k.co2)} ppm
      </Etiquette>
      {coupe && (
        <>
          <Etiquette position={[-0.04, 0.07, 0.07]} variante="am-tag">
            racines
          </Etiquette>
          <Etiquette position={[0.045, 0.035, 0.07]} variante="am-tag">
            poils absorbants
          </Etiquette>
          <Etiquette position={[0, 0.125, 0.07]} variante="am-tag">
            {k.arrosage === 'seche' ? 'terre sèche' : 'terre humide'}
          </Etiquette>
        </>
      )}
      {!k.lumiere && extra?.echanges && (
        <Etiquette position={[0, 0.5, 0]} variante="am-tag">
          lampe éteinte : pas de fabrication
        </Etiquette>
      )}
    </group>
  );
}

// ——— Poste du test à l'eau iodée ——————————————————————————————————————————————————————————

function FeuilleTest({ f, couleurs }) {
  const g = useRef();
  const { anime } = useAmbiance();
  const derniere = f.test[f.test.length - 1] ?? 'aucun';
  const place = PLACE_TEST[derniere];
  const tex = useMemo(
    () =>
      textureFeuillePanachee({
        centre: teinte(couleurs['verte-eclairee']),
        marge: teinte(couleurs.blanche),
        bande: f.cache ? teinte(couleurs['verte-cachee']) : null,
        nervures: couleurs['verte-eclairee'] === 'verte' ? 0.35 : 0.18,
        zone: couleurs['verte-eclairee'] === 'verte',
      }),
    [couleurs, f.cache],
  );
  const cible = useMemo(() => ({ p: new THREE.Vector3(...place.p), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(...place.r)), s: place.s }), [place]);
  const premier = useRef(true);
  useFrame((_, dt) => {
    if (!g.current) return;
    const k = premier.current || !anime ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3.5);
    premier.current = false;
    g.current.position.lerp(cible.p, k);
    g.current.quaternion.slerp(cible.q, k);
    const s = THREE.MathUtils.lerp(g.current.scale.x, cible.s, k);
    g.current.scale.set(s, 1, 1);
  });
  const taille = FEUILLES_GERANIUM[Number(f.id[1]) - 1]?.taille ?? 0.046;
  return (
    <group ref={g}>
      <mesh geometry={limbeGeranium()} scale={[taille, taille * 0.4, taille]} castShadow>
        <meshStandardMaterial map={tex} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {f.cache && !f.test.length && <CacheAluminium taille={taille} />}
    </group>
  );
}

function PosteTest({ p, couleurs, actions }) {
  const f = p.feuilles.find((x) => x.id === p.enTest);
  const fait = (e) => !!f?.test.includes(e);
  const etiquette = (pos, texte, etape) => (
    <Etiquette position={pos} variante={`am-poste${fait(etape) ? ' is-fait' : ''}`}>
      {texte}
    </Etiquette>
  );
  return (
    <group>
      <Interactif position={POSTE.bouillante} onSelect={() => actions.traiter('eau-bouillante')} nom="Plonger la feuille dans l’eau bouillante" rayon={0.12} hauteurNom={0.22} halo={false}>
        <PlaqueChauffante allumee>
          <Becher rayon={0.038} hauteur={0.1} remplissage={0.62} couleur="#d8ecf6" volume={250}>
            <Ebullition rayon={0.03} hauteur={0.06} force={1} />
          </Becher>
        </PlaqueChauffante>
      </Interactif>
      <Interactif position={POSTE.bainMarie} onSelect={() => actions.traiter('alcool')} nom="Mettre la feuille dans l’alcool chaud (bain-marie)" rayon={0.08} hauteurNom={0.22} halo={false}>
        <mesh position={[0, 0.006, 0]} receiveShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.012, 28]} />
          <meshStandardMaterial color="#b98b5a" roughness={0.95} />
        </mesh>
        <Becher position={[0, 0.012, 0]} rayon={0.048} hauteur={0.11} remplissage={0.6} couleur="#dceff8" volume={400}>
          <TubeEssai position={[0.012, 0.012, 0]} rotation={[0, 0, -0.12]} rayon={0.012} hauteur={0.15} remplissage={0.55} couleur={fait('alcool') ? '#6fa53c' : '#f3f6ea'} opaciteLiquide={fait('alcool') ? 0.75 : 0.35} />
          <Ebullition rayon={0.03} hauteur={0.065} force={0.35} vapeur />
        </Becher>
      </Interactif>
      <Interactif position={POSTE.rincage} onSelect={() => actions.traiter('rincage')} nom="Rincer la feuille" rayon={0.08} hauteurNom={0.12} halo={false}>
        <Cristallisoir rayon={0.065} hauteur={0.045} remplissage={0.6} />
      </Interactif>
      <mesh position={[POSTE.petri[0], 0.004, POSTE.petri[2]]} receiveShadow>
        <boxGeometry args={[0.2, 0.008, 0.2]} />
        <meshStandardMaterial color="#f7f8f8" roughness={0.25} />
      </mesh>
      <BoitePetri position={[POSTE.petri[0], 0.008, POSTE.petri[2]]} rayon={0.058} liquide={fait('eau-iodee') ? '#b06d1c' : null} />
      <Interactif position={POSTE.iode} onSelect={() => actions.traiter('eau-iodee')} nom="Verser l’eau iodée" rayon={0.05} hauteurNom={0.14} halo={false}>
        <FlaconCompteGouttes etiquette="Eau iodée" />
      </Interactif>
      {f && <FeuilleTest f={f} couleurs={couleurs[f.id]} />}
      {etiquette([POSTE.bouillante[0], 0.15, POSTE.bouillante[2] + 0.1], '1 · Eau bouillante', 'eau-bouillante')}
      {etiquette([POSTE.bainMarie[0], 0.15, POSTE.bainMarie[2] + 0.08], '2 · Alcool chaud', 'alcool')}
      {etiquette([POSTE.rincage[0], 0.1, POSTE.rincage[2] + 0.08], '3 · Rinçage', 'rincage')}
      {etiquette([POSTE.iode[0], 0.13, POSTE.iode[2]], '4 · Eau iodée', 'eau-iodee')}
      <Etiquette position={[POSTE.petri[0], 0.03, POSTE.petri[2] + 0.13]} variante="am-poste am-poste--petri">
        {f ? `Feuille ${f.id}` : 'Zone de test'}
      </Etiquette>
    </group>
  );
}

// ——— Placard (48 h à l'obscurité) ———————————————————————————————————————————————————————————

function Placard({ nuit }) {
  const g = useRef();
  const debut = useRef(null);
  const { anime } = useAmbiance();
  const vu = useRef(nuit);
  useEffect(() => {
    if (nuit !== vu.current && anime) debut.current = TEMPS.value;
    vu.current = nuit;
  }, [nuit, anime]);
  useFrame(() => {
    if (!g.current) return;
    if (debut.current === null) {
      g.current.visible = false;
      return;
    }
    const t = TEMPS.value - debut.current;
    const y = t < 0.7 ? 1.4 - (t / 0.7) * 1.07 : t < 1.6 ? 0.33 : 0.33 + ((t - 1.6) / 0.7) * 1.07;
    g.current.visible = t < 2.3;
    g.current.position.y = y;
    if (t >= 2.3) debut.current = null;
  });
  return (
    <group ref={g} position={[(STATION.A[0] + STATION.B[0]) / 2, 1.4, 0.02]} visible={false}>
      <mesh castShadow>
        <boxGeometry args={[1.08, 0.66, 0.56]} />
        <meshStandardMaterial color="#1c1c1e" roughness={0.95} />
      </mesh>
      <Etiquette position={[0, 0.1, 0.3]} variante="am-poste">
        48 h dans le noir…
      </Etiquette>
    </group>
  );
}

// ——— Scène ——————————————————————————————————————————————————————————————————————————————

function Contenu({ store, actions, api }) {
  const p = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const selection = useStore(store, (s) => s.selection);
  const extra = useStore(store, (s) => s.extra);
  const ecran = useEcran(dessinerEcran(p.releves, p.heures), `${p.releves.length}-${p.releves[p.releves.length - 1]?.A}-${p.releves[p.releves.length - 1]?.B}-${p.heures}`);
  const enTest = p.feuilles.find((f) => f.id === p.enTest);
  const etape = enTest ? enTest.test[enTest.test.length - 1] ?? 'aucun' : null;

  // Vols de caméra : feuille choisie, feuille en test, racines.
  const premier = useRef(true);
  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    const f = p.feuilles.find((x) => x.id === selection && !x.prelevee);
    if (f) api.current?.viser?.(centreMonde(f.cloche, Number(f.id[1]) - 1), 0.42);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selection]);
  const premierTest = useRef(true);
  useEffect(() => {
    if (premierTest.current) {
      premierTest.current = false;
      return;
    }
    if (etape) api.current?.viser?.(add(PLACE_TEST[etape].p, [0, 0.03, 0]), 0.62);
    else api.current?.recentrer?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.enTest, etape]);
  const premierRacines = useRef(true);
  useEffect(() => {
    if (premierRacines.current) {
      premierRacines.current = false;
      return;
    }
    if (extra?.racines) api.current?.viser?.(add(STATION[extra.racines], [0, 0.06, 0]), 0.5);
    else api.current?.recentrer?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extra?.racines, extra?.vol]);

  return (
    <>
      <Laboratoire table={[2.9, 1.35]} etendueOmbres={1.8} soleil={[-0.35, 0.85, 0.45]} plateau="resine" />
      {CLOCHES.map((c) => (
        <Poste key={c} c={c} p={p} r={r} selection={selection} extra={extra} actions={actions} />
      ))}
      {extra?.echanges && CLOCHES.map((c) => <Echanges key={c} c={c} cloche={p.cloches[c]} rythme={r.rythmes[c]} />)}
      <Interactif position={CONSOLE} onSelect={() => actions.voir('capteur-co2')} nom="Console des capteurs" rayon={0.18} hauteurNom={0.3} halo={false}>
        <ConsoleAcquisition ecran={ecran} />
      </Interactif>
      <Cable de={add(STATION.A, [0, HAUT_PLAQUE + H_CLOCHE + 0.13, 0])} vers={add(CONSOLE, [-0.1, 0.06, -0.06])} mou={0.12} />
      <Cable de={add(STATION.B, [0, HAUT_PLAQUE + H_CLOCHE + 0.13, 0])} vers={add(CONSOLE, [0.1, 0.06, -0.06])} mou={0.12} />
      <PosteTest p={p} couleurs={r.couleurs} actions={actions} />
      <Placard nuit={extra?.nuit ?? 0} />
      <Etiquette position={[(STATION.A[0] + STATION.B[0]) / 2, 0.9, -0.3]} variante="am-horloge3d">
        {String(p.heures).replace('.', ',')} h {p.obscurite48h ? '· après 48 h d’obscurité' : ''}
      </Etiquette>
      {CLOCHES.map((c) => (
        <Etiquette key={c} position={add(STATION[c], [0, -0.005, 0.31])} variante="am-conditions">
          {p.cloches[c].lumiere ? `${p.cloches[c].lumiere} %` : 'éteinte'} · {p.cloches[c].arrosage === 'seche' ? 'sol sec' : 'arrosée'} · {NOM_AIR[p.cloches[c].air].replace(' (air privé de CO₂)', '')}
        </Etiquette>
      ))}
    </>
  );
}

const cadrage = (aspect) => {
  if (aspect < 1.25) {
    // Écran étroit : les deux cloches remplissent la vue ; le poste du test vient au prélèvement.
    const d = Math.max(1.35, 0.6 / (0.344 * Math.max(0.4, aspect)));
    return { position: [-0.48, 0.3 + d * 0.3, d * 0.95], cible: [-0.48, 0.3, 0] };
  }
  const d = Math.max(1.45, 1.1 / (0.344 * aspect));
  return { position: [0.06, 0.2 + d * 0.42, d * 0.9], cible: [0.06, 0.18, -0.02] };
};

export default function Scene3D({ store, actions, api }) {
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Paillasse 3D : deux géraniums panachés sous cloche, lampes, capteurs de CO₂, console et poste du test à l’eau iodée" controles={{ min: 0.2, max: 6, polaire: 1.42 }} distanceVise={0.6}>
      <Contenu store={store} actions={actions} api={api} />
    </SceneSVT>
  );
}
