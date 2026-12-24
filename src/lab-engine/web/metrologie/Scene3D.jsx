'use client';
// Banc de métrologie : cinq postes de mesure. Les graduations se lisent dans la scène ; devant
// l'éprouvette, la caméra prend la place de l'œil, trop haut, en face ou trop bas.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStore } from 'zustand';
import { LOTS, affichage } from '@/lab-engine/models/metrologie/modele';
import { Interactif, Laboratoire, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { metalBrosse, repeter } from '../svt3d/textures';
import { Moniteur } from '../paillasse/appareils';
import { BalanceElectronique, Eprouvette, GrandBecher, Statif, ThermometreVerre, inox, useToile } from '../paillasse/verres';

const POLICE = 'system-ui, sans-serif';
/** Poste des longueurs : unités de scène par centimètre, et abscisse du zéro. */
const K = 0.72;
const X0 = -3.35;
const H100 = 3.4;

/** Graduations d'une règle : `mm` ou seulement les centimètres. */
function useReglet(cm, mm, fond, encre) {
  return useToile(
    (g, l, h) => {
      g.fillStyle = fond;
      g.fillRect(0, 0, l, h);
      g.fillStyle = g.strokeStyle = encre;
      const px = l / (cm + 1);
      const n = mm ? cm * 10 : cm;
      for (let i = 0; i <= n; i++) {
        const v = mm ? i / 10 : i;
        const x = (v + 0.5) * px;
        const e = Number.isInteger(v);
        g.lineWidth = e ? 5 : 3;
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h * (e ? 0.42 : i % 5 === 0 ? 0.33 : 0.22));
        g.stroke();
        if (e) {
          g.font = `700 ${h * 0.3}px ${POLICE}`;
          g.textAlign = 'center';
          g.fillText(String(v), x, h * 0.75);
        }
      }
      g.font = `600 ${h * 0.17}px ${POLICE}`;
      g.fillText(mm ? 'cm, divisé en mm' : 'cm', l * 0.93, h * 0.94);
    },
    `${cm}|${mm}|${fond}`,
    3072,
    256,
  );
}
function Lame({ cm, mm, fond, encre = '#12203a', p, ep = 0.03, transparent = false }) {
  const tex = useReglet(cm, mm, fond, encre);
  const L = (cm + 1) * K;
  return (
    <group position={[X0 + (cm / 2) * K, ep / 2, p / 2]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[L, ep, p]} />
        <meshPhysicalMaterial color={fond} roughness={0.3} clearcoat={0.6} transparent={transparent} opacity={transparent ? 0.9 : 1} />
      </mesh>
      <mesh position={[0, ep / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[L, p]} />
        <meshPhysicalMaterial map={tex} roughness={0.3} clearcoat={0.5} transparent={transparent} opacity={transparent ? 0.95 : 1} />
      </mesh>
    </group>
  );
}
function Coulisse({ L, texte }) {
  const tex = useReglet(13, true, '#cfd4da', '#12203a');
  const acier = inox();
  const mors = useMemo(() => {
    const f = new THREE.Shape([[0, 0], [0, 1.75], [-0.16, 1.75], [-0.62, 0.55], [-0.62, 0]].map((p) => new THREE.Vector2(...p)));
    const g = new THREE.ExtrudeGeometry(f, { depth: 0.14, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 });
    g.rotateX(Math.PI / 2);
    return g;
  }, []);
  const ecran = useToile(
    (g, l, h) => {
      g.fillStyle = '#c6d8b0';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16210f';
      g.textAlign = 'right';
      g.textBaseline = 'middle';
      g.font = `700 ${h * 0.62}px "DejaVu Sans Mono", Menlo, monospace`;
      g.fillText(texte, l * 0.74, h * 0.54);
      g.font = `700 ${h * 0.34}px ${POLICE}`;
      g.fillText('mm', l * 0.96, h * 0.64);
    },
    texte,
    384,
    140,
  );
  return (
    <group position={[X0, 0.12, -0.72]}>
      <mesh position={[(13 / 2) * K, 0.05, 0]} material={acier} castShadow>
        <boxGeometry args={[14.6 * K, 0.1, 0.5]} />
      </mesh>
      <mesh position={[(13 / 2) * K, 0.102, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14 * K, 0.42]} />
        <meshStandardMaterial map={tex} metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh geometry={mors} material={acier} position={[0, 0.14, -0.25]} castShadow />
      <group position={[L * K, 0, 0]}>
        <mesh geometry={mors} material={acier} position={[0, 0.14, -0.25]} scale={[-1, 1, 1]} castShadow />
        <mesh position={[0.78, 0.17, 0.02]} castShadow>
          <boxGeometry args={[1.5, 0.2, 0.66]} />
          <meshStandardMaterial color="#2b3038" roughness={0.45} />
        </mesh>
        <mesh position={[0.78, 0.272, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.24, 0.45]} />
          <meshBasicMaterial map={ecran} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
function Longueur({ m, r, actions, sel }) {
  const L = LOTS[m.lot].longueur;
  const i = r.instrument.id;
  const laiton = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#d8a748', metalness: 0.9, roughness: 0.26 }), []);
  return (
    <>
      <mesh position={[0, 0.02, 0.15]} receiveShadow>
        <boxGeometry args={[12, 0.04, 5]} />
        <meshStandardMaterial color="#274a7c" roughness={0.92} />
      </mesh>
      <group position={[0, 0.04, 0]}>
        <mesh position={[X0 + (L / 2) * K, 0.2, i === 'coulisse' ? 0.18 : -0.24]} rotation={[0, 0, Math.PI / 2]} material={laiton} castShadow>
          <cylinderGeometry args={[0.2, 0.2, L * K, 40]} />
        </mesh>
        {i === 'regle' && (
          <Interactif nom="Règle" halo={false} hauteurNom={0.8} actif={sel === 'regle-mm'} onSelect={() => actions.voir('regle-mm')}>
            <Lame cm={12} mm fond="#eaf3fb" p={1.15} transparent />
          </Interactif>
        )}
        {i === 'ruban' && (
          <Interactif nom="Mètre ruban" halo={false} hauteurNom={0.8} actif={sel === 'ruban-cm'} onSelect={() => actions.voir('ruban-cm')}>
            <Lame cm={12} mm={false} fond="#f5c531" p={0.85} ep={0.015} />
            <mesh position={[X0 - 0.03, 0.05, 0.42]} material={inox()} castShadow>
              <boxGeometry args={[0.05, 0.16, 0.7]} />
            </mesh>
            <mesh position={[X0 + 12.9 * K, 0.42, 0.42]} castShadow>
              <boxGeometry args={[1.15, 0.84, 1.05]} />
              <meshStandardMaterial color="#d2422f" roughness={0.45} />
            </mesh>
          </Interactif>
        )}
        {i === 'coulisse' && (
          <Interactif nom="Pied à coulisse" halo={false} hauteurNom={0.8} actif={sel === 'pied-coulisse'} onSelect={() => actions.voir('pied-coulisse')}>
            <Coulisse L={L} texte={r.ecran} />
          </Interactif>
        )}
      </group>
    </>
  );
}

function Cadenas({ k = 1 }) {
  const laiton = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 1, 1), color: '#cf9d3d', metalness: 0.85, roughness: 0.3 }), []);
  return (
    <group scale={k} rotation={[-Math.PI / 2, 0, -1.15]} position={[-0.1, 0.12, 0]}>
      <mesh material={laiton} castShadow>
        <boxGeometry args={[0.62, 0.56, 0.22]} />
      </mesh>
      <mesh position={[0, 0.28, 0]} material={inox()} castShadow>
        <torusGeometry args={[0.21, 0.05, 14, 32, Math.PI]} />
      </mesh>
      <mesh position={[0, -0.08, 0.115]}>
        <circleGeometry args={[0.07, 24]} />
        <meshStandardMaterial color="#3a2c10" roughness={0.6} />
      </mesh>
    </group>
  );
}
function Masse({ m, r, actions, sel }) {
  const fin = r.instrument.id === 'precision';
  return (
    <group rotation={[0, -0.22, 0]} position={[0.2, 0, 0]}>
      <Interactif key={r.instrument.id} nom={r.instrument.nom} rayon={1.5} halo={false} hauteurNom={1.6} actif={sel === r.instrument.materiel} onSelect={() => actions.voir(r.instrument.materiel)}>
        <BalanceElectronique texte={r.ecran} teinte={fin ? '#eef1f4' : '#c9584a'} scale={1.15}>
          {!fin && (
            <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
              <sphereGeometry args={[0.7, 48, 16, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38]} />
              <meshPhysicalMaterial color="#f7f7f4" roughness={0.25} clearcoat={0.8} side={THREE.DoubleSide} />
            </mesh>
          )}
          {fin && (
            <mesh position={[0, 0.5, 0]} renderOrder={8}>
              <cylinderGeometry args={[0.8, 0.8, 1, 48, 1, true]} />
              <meshPhysicalMaterial color="#eaf4fa" roughness={0.03} transparent opacity={0.13} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
          )}
          <group position={[0, fin ? 0.02 : 0.16, 0]}>
            <Cadenas k={m.lot === 'A' ? 1 : 0.86} />
          </group>
        </BalanceElectronique>
      </Interactif>
    </group>
  );
}

function Volume({ m, r, actions, sel }) {
  const V = LOTS[m.lot].volume;
  const fin = r.instrument.id === 'eprouvette';
  return (
    <Interactif key={r.instrument.id} nom={r.instrument.nom} rayon={0.8} halo={false} hauteurNom={4.2} actif={sel === r.instrument.materiel} onSelect={() => actions.voir(r.instrument.materiel)}>
      {fin ? <Eprouvette h={H100} rayon={0.3} v={V} couleur="#c2272d" opacite={0.62} chiffre={10} /> : <GrandBecher rayon={0.85} h={2.1} vmax={250} niveau={V / 250} couleur="#c2272d" opacite={0.62} />}
    </Interactif>
  );
}
export const hauteurVolume = (V, fin) => (fin ? 0.085 + (V / 100) * H100 : 0.02 + (V / 250) * 2.1 * 0.86);

function Cadran({ T }) {
  const face = useToile(
    (g, l, h) => {
      g.fillStyle = '#fdfdf8';
      g.fillRect(0, 0, l, h);
      g.translate(l / 2, h / 2);
      g.strokeStyle = g.fillStyle = '#12203a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      for (let v = 0; v <= 100; v += 5) {
        const a = Math.PI * (0.75 + (v / 100) * 1.5);
        const d = v % 10 === 0;
        g.lineWidth = d ? 7 : 4;
        g.beginPath();
        g.moveTo(Math.cos(a) * l * (d ? 0.37 : 0.4), Math.sin(a) * l * (d ? 0.37 : 0.4));
        g.lineTo(Math.cos(a) * l * 0.45, Math.sin(a) * l * 0.45);
        g.stroke();
        if (v % 20 === 0) {
          g.font = `700 ${l * 0.085}px ${POLICE}`;
          g.fillText(String(v), Math.cos(a) * l * 0.29, Math.sin(a) * l * 0.29);
        }
      }
      g.font = `700 ${l * 0.085}px ${POLICE}`;
      g.fillText('°C', 0, l * 0.24);
      g.setTransform(1, 0, 0, 1, 0, 0);
    },
    'cadran',
    512,
    512,
  );
  const a = -Math.PI * (0.75 + (T / 100) * 1.5);
  return (
    <group position={[0.1, 2.25, 0]} rotation={[-0.12, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.16, 56]} />
      </mesh>
      <mesh position={[0, 0, 0.083]}>
        <circleGeometry args={[0.66, 56]} />
        <meshStandardMaterial map={face} roughness={0.5} />
      </mesh>
      <group position={[0, 0, 0.095]} rotation={[0, 0, a]}>
        <mesh position={[0.22, 0, 0]}>
          <boxGeometry args={[0.6, 0.028, 0.012]} />
          <meshStandardMaterial color="#c0281c" roughness={0.4} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
        <cylinderGeometry args={[0.05, 0.05, 0.04, 20]} />
      </mesh>
      <mesh position={[0, -1.35, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.035, 0.03, 1.4, 14]} />
      </mesh>
    </group>
  );
}
function Temperature({ m, r, actions, sel }) {
  const T = LOTS[m.lot].temperature;
  const fin = r.instrument.id === 'verre';
  return (
    <group position={[0, 0, 0]}>
      <GrandBecher rayon={0.75} h={1.7} niveau={0.62} />
      <Interactif key={r.instrument.id} nom={r.instrument.nom} halo={false} hauteurNom={3.6} actif={sel === r.instrument.materiel} onSelect={() => actions.voir(r.instrument.materiel)}>
        {fin ? (
          <group position={[0, 0.1, 0.1]} scale={1.6}>
            <ThermometreVerre T={T} min={0} max={100} l={2.7} chiffre={10} />
          </group>
        ) : (
          <Cadran T={T} />
        )}
      </Interactif>
    </group>
  );
}

const PIVOT = 4.05;
function Pendule({ T }) {
  // Longueur du pendule qui bat à la période T : l = g·(T/2π)², dessinée à raison de 1 unité pour 20 cm.
  const l = (9.8 * (T / (2 * Math.PI)) ** 2) / 0.2;
  const ref = useRef();
  useFrame(() => {
    ref.current.rotation.z = 0.2 * Math.cos((2 * Math.PI * TEMPS.value) / T);
  });
  return (
    <group position={[-1.5, 0, -0.4]}>
      <Statif h={4.3} bras={[[PIVOT, 1.3]]} socle={[1.4, 1]} />
      <group ref={ref} position={[1.2, PIVOT, 0]}>
        <mesh position={[0, -l / 2, 0]}>
          <cylinderGeometry args={[0.012, 0.012, l, 8]} />
          <meshStandardMaterial color="#e9e4d4" roughness={0.9} />
        </mesh>
        <mesh position={[0, -l, 0]} castShadow material={inox()}>
          <sphereGeometry args={[0.17, 36, 24]} />
        </mesh>
      </group>
      {/* repère fixe au passage le plus bas */}
      <mesh position={[1.2, PIVOT - l - 0.75, -0.35]} castShadow>
        <boxGeometry args={[0.04, 1, 0.04]} />
        <meshStandardMaterial color="#d2422f" roughness={0.6} />
      </mesh>
    </group>
  );
}
/** Le chronomètre défile une seconde, puis s'arrête sur la durée mesurée. */
function useDefile(cible, cle) {
  const [v, setV] = useState(cible);
  const avant = useRef(cle);
  useEffect(() => {
    if (avant.current === cle) return undefined;
    avant.current = cle;
    let k = 0;
    const t = setInterval(() => {
      k += 1 / 16;
      setV(k >= 1 ? cible : cible * k);
      if (k >= 1) clearInterval(t);
    }, 60);
    return () => {
      clearInterval(t);
      setV(cible);
    };
  }, [cible, cle]);
  return v;
}
function Chrono({ valeur, cle }) {
  const texte = useDefile(valeur, cle).toFixed(2).replace('.', ',');
  const ecran = useToile(
    (g, l, h) => {
      g.fillStyle = '#c6d8b0';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16210f';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `700 ${h * 0.6}px "DejaVu Sans Mono", Menlo, monospace`;
      g.fillText(texte, l * 0.44, h * 0.54);
      g.font = `700 ${h * 0.32}px ${POLICE}`;
      g.fillText('s', l * 0.92, h * 0.64);
    },
    texte,
    420,
    160,
  );
  return (
    <group rotation={[-1.05, 0, 0]} position={[0, 0.42, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.62, 0.2, 48]} />
        <meshPhysicalMaterial color="#1d4f8f" roughness={0.35} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.04, 0.103]}>
        <planeGeometry args={[0.96, 0.37]} />
        <meshBasicMaterial map={ecran} toneMapped={false} />
      </mesh>
      {[[-0.38, 0.55, 0.7], [0.38, 0.55, -0.7], [0, 0.68, 0]].map(([x, y, t], i) => (
        <mesh key={i} position={[x, y, 0]} rotation={[0, 0, t]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.16, 18]} />
          <meshStandardMaterial color={i === 2 ? '#d9dde2' : '#d2422f'} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}
function Duree({ m, r, actions, sel }) {
  const s = m.series[m.n];
  return (
    <>
      <Interactif nom="Pendule" halo={false} hauteurNom={4.6} actif={sel === 'pendule-simple'} onSelect={() => actions.voir('pendule-simple')}>
        <Pendule key={m.lot} T={LOTS[m.lot].duree} />
      </Interactif>
      <Interactif nom="Chronomètre" position={[0.35, 0, 1.3]} rayon={0.8} halo={false} hauteurNom={1.3} actif={sel === 'chrono-main'} onSelect={() => actions.voir('chrono-main')}>
        <Chrono valeur={r.derniere ?? 0} cle={`${m.lot}${m.n}${s.length}`} />
      </Interactif>
      <Interactif nom="Carnet de mesures" position={[1.75, 0, -0.7]} rotation={[0, -0.18, 0]} halo={false} hauteurNom={3.2} actif={sel === 'carnet-mesures'} onSelect={() => actions.voir('carnet-mesures')}>
        <Moniteur
          l={2}
          h={2.5}
          pied={0.35}
          cle={`${m.n}|${s.join()}|${m.ecartes.join()}`}
          dessiner={(g, l, h) => {
            g.fillStyle = '#fdfbf4';
            g.fillRect(0, 0, l, h);
            g.fillStyle = '#0a2257';
            g.fillRect(0, 0, l, h * 0.13);
            g.fillStyle = '#fff';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.font = `800 ${h * 0.055}px ${POLICE}`;
            g.fillText(m.n === 10 ? '10 oscillations' : '1 oscillation', l / 2, h * 0.068);
            s.forEach((v, i) => {
              const y = h * (0.19 + i * 0.1);
              const barre = m.n === 10 && m.ecartes.includes(i);
              g.fillStyle = barre ? '#b0432f' : '#16203a';
              g.font = `700 ${h * 0.062}px ${POLICE}`;
              g.textAlign = 'left';
              g.fillText(`n° ${i + 1}`, l * 0.08, y);
              g.textAlign = 'right';
              g.fillText(`${v.toFixed(2).replace('.', ',')} s`, l * 0.92, y);
              if (barre) g.fillRect(l * 0.06, y - 3, l * 0.88, 6);
            });
            if (!s.length) {
              g.fillStyle = '#5b6777';
              g.font = `600 ${h * 0.05}px ${POLICE}`;
              g.fillText('aucune mesure', l / 2, h * 0.5);
            }
          }}
        />
      </Interactif>
    </>
  );
}

const VUES = { longueur: Longueur, masse: Masse, volume: Volume, temperature: Temperature, duree: Duree };
/** Place de la caméra selon le poste ; devant le volume, elle est à la hauteur de l'œil. */
function cadrageDe(g, oeil, V, fin) {
  if (g === 'longueur') return (a) => ({ position: [-0.2, 11.4 / Math.min(1, a * 0.86), 5.4 / Math.min(1, a * 0.86)], cible: [-0.2, 0, -0.2] });
  if (g === 'masse') return (a) => ({ position: [0.25, 3.7, Math.max(5.6, 4.8 / a)], cible: [0.25, 0.12, 0.5] });
  if (g === 'temperature' && fin) {
    const y = 0.1 + 1.6 * (0.2 + (V / 100) * 2.7);
    return () => ({ position: [0.1, y - 0.2, 2.5], cible: [0.1, y - 0.2, 0] });
  }
  if (g === 'temperature') return (a) => ({ position: [0.25, 2.5, Math.max(5.6, 4.6 / a)], cible: [0.15, 1.75, 0] });
  if (g === 'duree') return (a) => ({ position: [0.35, 3.2, Math.max(8.2, 7.2 / a)], cible: [0.3, 1.95, 0] });
  const y = hauteurVolume(V, fin);
  const d = fin ? 3.4 : 5.2;
  return () => ({ position: [0.12, Math.max(0.35, y + oeil * d * 0.46), d], cible: [0.12, y, 0] });
}

export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const g = m.grandeur;
  const V = LOTS[m.lot][g];
  const fin = r.instrument.id === 'eprouvette' || r.instrument.id === 'verre';
  const cadrage = useMemo(() => cadrageDe(g, m.oeil, V, fin), [g, m.oeil, V, fin]);
  const Vue = VUES[g];
  return (
    <SceneSVT api={api} cadrage={cadrage} label={`Banc de mesure : ${r.poste.objet}, ${r.instrument.nom}${r.ecran ? `, affichage ${affichage(LOTS[m.lot][g], r.instrument)}` : ''}`} controles={{ min: 1.4, max: 15, polaire: 1.95 }} distanceVise={4}>
      <Laboratoire table={[15, 9]} etendueOmbres={5.5} soleil={[-0.45, 0.8, 0.55]} />
      <Vue m={m} r={r} actions={actions} sel={sel} />
    </SceneSVT>
  );
}
