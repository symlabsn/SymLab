'use client';
// Le ponton : une pirogue que l'on charge de sacs et, devant, une longue planche graduée. Chaque
// condition est un ruban de couleur fixé par un taquet mobile ; la partie commune se teinte en vert.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { PIROGUE, enfoncement, situation } from '@/lab-engine/models/inequations/modele';
import { valeur } from '@/lab-engine/models/rationnels/fraction';
import { fr } from '@/lab-engine/core/atelier';
import { SacToile } from '../commun/boutique';
import { Eau } from '../commun/eau';
import Frac from '../commun/Frac';
import { Glisser } from '../commun/Glisser';
import { useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Baobab, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { bois, repeter, sol } from '../svt3d/textures';
import { Maison } from '../svt3d/village';
import { Pirogue } from '../svt3d/vehicules';
import { useEcran } from '../svt3d/verrerie';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const planches = () => mat('planches', () => new THREE.MeshStandardMaterial({ ...repeter(bois('gris'), 1, 1), roughness: 0.85 }));
const poteau = () => mat('poteau', () => new THREE.MeshStandardMaterial({ ...repeter(bois('sombre'), 1, 2), roughness: 0.9 }));
const tissu = (c) => mat(`tissu${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.6, sheen: 0.6, sheenColor: new THREE.Color('#ffffff') }));
export const TEINTES = ['#d2422f', '#1f63c4'];
const VERT = '#1f9d4d';

/** Repère de la planche : L unités de long, posée inclinée vers l'élève. */
const L = 6.9;
const PLANCHE = { y: 0.98, z: 2.62, pente: -0.82 };
const RANG = [0.56, 0.24];
const px = (s, x) => ((x - s.min) / (s.max - s.min) - 0.5) * (L - 0.7);

function Planche({ s, m, r, actions, actif }) {
  const tex = useEcran(
    (c, l, h) => {
      c.fillStyle = '#f3e7cc';
      c.fillRect(0, 0, l, h);
      for (let k = 0; k < 60; k++) {
        c.strokeStyle = `rgba(120,78,30,${0.05 + (k % 5) * 0.012})`;
        c.beginPath();
        c.moveTo(0, k * 7.3);
        c.bezierCurveTo(l * 0.3, k * 7.3 + 9, l * 0.6, k * 7.3 - 9, l, k * 7.3 + 3);
        c.stroke();
      }
      const X = (x) => l / 2 + (px(s, x) / L) * l;
      const Y = h * 0.62;
      c.fillStyle = '#1b2740';
      c.fillRect(0, Y - 3, l, 6);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (let x = s.min; x <= s.max; x += 0.5) {
        const e = Number.isInteger(x);
        c.fillStyle = '#1b2740';
        c.fillRect(X(x) - (e ? 3 : 1.5), Y - (e ? 22 : 12), e ? 6 : 3, e ? 44 : 24);
        if (!e) continue;
        c.font = `800 ${s.max - s.min > 14 ? 50 : 58}px system-ui, sans-serif`;
        c.fillStyle = x === 0 ? '#0a7a3c' : '#1b2740';
        c.fillText(`${x < 0 ? '−' : ''}${Math.abs(x)}`, X(x), Y + 66);
      }
    },
    s.id,
    { largeur: 2048, hauteur: 430 },
  );
  const plan = useMemo(() => new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(PLANCHE.pente, 0, 0)), new THREE.Vector3(0, PLANCHE.y, PLANCHE.z)), []);
  const lire = (p) => s.min + ((p.x / (L - 0.7)) + 0.5) * (s.max - s.min);
  return (
    <group position={[0, PLANCHE.y, PLANCHE.z]} rotation={[PLANCHE.pente, 0, 0]}>
      <Interactif nom="Planche graduée" hauteurNom={1} halo={false} actif={actif === 'planche-graduee'} onSelect={() => actions.voir('planche-graduee')}>
        <mesh material={poteau()} position={[0, 0, -0.06]} castShadow receiveShadow>
          <boxGeometry args={[L + 0.16, 1.66, 0.09]} />
        </mesh>
        <mesh receiveShadow>
          <planeGeometry args={[L, 1.55]} />
          <meshStandardMaterial map={tex} roughness={0.55} />
        </mesh>
      </Interactif>
      {m.poses.map((p, k) => (
        <Ruban key={`${s.id}${k}`} {...{ s, p, k, plan, lire, actions }} actif={actif === 'rubans-solutions'} />
      ))}
      {r.commun && !r.commun.vide && <Commune s={s} c={r.commun} />}
      <Bouee {...{ s, m, r, plan, lire, actions }} />
    </group>
  );
}

function Ruban({ s, p, k, plan, lire, actions }) {
  const v = valeur(p.demi.borne);
  const x0 = px(s, v);
  const bout = p.demi.cote === 'g' ? -L / 2 : L / 2;
  const l = Math.max(0.05, Math.abs(bout - x0));
  const y = RANG[k];
  const sens = p.demi.cote === 'g' ? -1 : 1;
  // Crochet : dos sur la borne, branches vers les solutions si la borne est comprise.
  const b = p.demi.inclus ? sens : -sens;
  return (
    <group>
      <mesh position={[(bout + x0) / 2, y, 0.03]} material={tissu(TEINTES[k])} castShadow>
        <boxGeometry args={[l, 0.17, 0.035]} />
      </mesh>
      <mesh position={[bout + sens * 0.12, y, 0.03]} rotation={[0, 0, (-sens * Math.PI) / 2]} material={tissu(TEINTES[k])} castShadow>
        <coneGeometry args={[0.17, 0.26, 3]} />
      </mesh>
      <Glisser plan={plan} onGlisse={(q) => actions.borne(k, lire(q))} onTouche={() => actions.crochet(k)}>
        <group position={[x0, y, 0.08]}>
          <mesh visible={false}>
            <boxGeometry args={[0.5, 0.36, 0.3]} />
          </mesh>
          {[[0, 0, 0.055, 0.34], [b * 0.07, 0.145, 0.16, 0.055], [b * 0.07, -0.145, 0.16, 0.055]].map(([x, yy, w, h], n) => (
            <mesh key={n} position={[x, yy, 0]} castShadow>
              <boxGeometry args={[w, h, 0.12]} />
              <meshPhysicalMaterial color={p.juste ? VERT : '#20262f'} roughness={0.35} clearcoat={0.6} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.085, 0.12, 24]} />
            <meshPhysicalMaterial color="#e9b949" roughness={0.3} clearcoat={0.7} />
          </mesh>
        </group>
      </Glisser>
      {p.pose && (
        <Etiquette position={[x0, y + (k ? -0.02 : 0.3), 0.32]} variante={k ? 'fg-mesure' : 'fg-diagonale'}>
          <Frac q={p.demi.borne} />
        </Etiquette>
      )}
    </group>
  );
}

function Commune({ s, c }) {
  const a = c.bas ? px(s, valeur(c.bas.borne)) : -L / 2;
  const b = c.haut ? px(s, valeur(c.haut.borne)) : L / 2;
  return (
    <mesh position={[(a + b) / 2, -0.19, 0.02]} material={tissu(VERT)} castShadow>
      <boxGeometry args={[Math.max(0.06, b - a), 0.13, 0.04]} />
    </mesh>
  );
}

/** Bouée d'essai : verte si le nombre vérifie toutes les conditions, orange sinon. */
function Bouee({ s, m, r, plan, lire, actions }) {
  const ok = r.valeurs.every((v) => v.ok);
  const ref = useRef();
  const vu = useRef(px(s, m.x));
  useAnime((t, dt) => {
    vu.current = t ? THREE.MathUtils.damp(vu.current, px(s, m.x), 10, dt) : px(s, m.x);
    if (ref.current) ref.current.position.x = vu.current;
  });
  return (
    <Glisser plan={plan} onGlisse={(p) => actions.essayer(lire(p))} onFin={() => actions.noter()} onTouche={() => actions.voir('bouee-test')}>
      <group ref={ref} position={[px(s, m.x), -0.19, 0.12]}>
        <mesh castShadow>
          <torusGeometry args={[0.13, 0.055, 18, 40]} />
          <meshPhysicalMaterial color={ok ? '#1f9d4d' : '#f07b22'} roughness={0.35} clearcoat={0.8} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2 + 0.78]} castShadow>
            <torusGeometry args={[0.13, 0.058, 14, 8, 0.4]} />
            <meshPhysicalMaterial color="#ffffff" roughness={0.35} clearcoat={0.8} />
          </mesh>
        ))}
        <mesh position={[0, -0.24, 0]} rotation={[0, 0, Math.PI]} castShadow>
          <coneGeometry args={[0.05, 0.13, 16]} />
          <meshStandardMaterial color="#1b2740" />
        </mesh>
        <Etiquette position={[0, -0.72, 0.1]} variante="fg-aire">{`x = ${fr(m.x)}`}</Etiquette>
      </group>
    </Glisser>
  );
}

/** Réglette × (−1) : deux drapeaux, 2 et 5, tournent d'un demi-tour autour de 0. */
function Reglette({ tours }) {
  const ref = useRef();
  const a = useRef(tours * Math.PI);
  useAnime((t, dt) => {
    a.current = t ? THREE.MathUtils.damp(a.current, tours * Math.PI, 2.6, dt) : tours * Math.PI;
    if (ref.current) ref.current.rotation.y = a.current;
  });
  const n = tours % 2;
  return (
    <group position={[0, 1.6, 1.98]}>
      <mesh position={[0, 0.04, 0]} material={mat('laiton', () => new THREE.MeshPhysicalMaterial({ color: '#d9a441', metalness: 0.9, roughness: 0.25 }))} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 0.24, 24]} />
      </mesh>
      <group ref={ref} position={[0, 0.16, 0]}>
        <mesh position={[0.95, 0, 0]} material={poteau()} castShadow>
          <boxGeometry args={[2.3, 0.05, 0.09]} />
        </mesh>
        {[[2, '#e9b949'], [5, '#8e44ad']].map(([v, c]) => (
          <group key={v} position={[v * 0.4, 0, 0]}>
            <mesh position={[0, 0.17, 0]} castShadow>
              <sphereGeometry args={[0.12, 28, 18]} />
              <meshPhysicalMaterial color={c} roughness={0.3} clearcoat={0.8} />
            </mesh>
            <Etiquette position={[0, 0.46, 0]} variante={v === 2 ? 'fg-aire' : 'fg-mesure'}>{n ? `−${v}` : String(v)}</Etiquette>
          </group>
        ))}
      </group>
    </group>
  );
}

const V = 3; // l'enfoncement est montré trois fois plus grand
const SACS = Array.from({ length: 14 }, (_, i) => {
  const rang = i < 8 ? 0 : 1;
  const k = rang ? i - 8 : i;
  return [(rang ? 1.5 : 1.8) - Math.floor(k / 2) * 0.62 + (k % 2 ? 0 : 0.24), 0.44 + rang * 0.36, (k % 2 ? 0.26 : -0.26)];
});
function Bateau({ m, r, actions, actif }) {
  const ref = useRef();
  const n = m.sit === 'pirogue' ? m.x : 3;
  const h = 0.36 - (enfoncement(r.masse) / 100) * V;
  const y = useRef(h);
  useAnime((t, dt) => {
    y.current = t ? THREE.MathUtils.damp(y.current, h, 2.2, dt) : h;
    if (!ref.current) return;
    const v = TEMPS.value;
    ref.current.position.y = y.current + (t ? Math.sin(v * 1.1) * 0.012 : 0);
    ref.current.rotation.set(t ? Math.sin(v * 0.8) * 0.012 : 0, 0, t ? Math.sin(v * 0.6) * 0.008 : 0);
  });
  // Ligne de charge : à fleur d'eau quand la pirogue porte exactement sa charge maximale.
  const ligne = -(0.36 - (enfoncement(PIROGUE.max) / 100) * V);
  return (
    <group position={[0, 0, -2.9]}>
      <group ref={ref} position={[0, h, 0]}>
        <Interactif nom="Pirogue et sa ligne de charge" hauteurNom={1.7} halo={false} actif={actif} onSelect={() => actions.voir('pirogue-chargee')}>
          <Pirogue>
            {SACS.slice(0, n).map((p, i) => (
              <SacToile key={i} texte="50 kg" position={[p[0], p[1] - 0.12, p[2]]} rotation={[0, i * 0.7, 0]} scale={1.05} />
            ))}
            <Habitant qui="homme" allure={2} pose="assis" position={[-2.55, 0.06, 0]} />
            <group position={[0, ligne, 0]}>
              <mesh position={[0, 0.02, 0.785]} rotation={[-0.12, 0, 0]} castShadow>
                <boxGeometry args={[1.05, 0.34, 0.03]} />
                <meshPhysicalMaterial color="#ffffff" roughness={0.4} clearcoat={0.5} />
              </mesh>
              <mesh position={[0, 0, 0.806]} rotation={[-0.12, 0, 0]}>
                <boxGeometry args={[1.05, 0.05, 0.02]} />
                <meshStandardMaterial color="#d21f1f" emissive="#d21f1f" emissiveIntensity={0.25} />
              </mesh>
            </group>
          </Pirogue>
        </Interactif>
      </group>
      {m.sit === 'pirogue' && (
        <Etiquette position={[0.3, 1.55, 0]} variante={r.surcharge ? 'fg-diagonale' : 'fg-aire'}>{`${m.x} sacs : ${fr(r.masse)} kg${r.surcharge ? ', trop chargée' : ''}`}</Etiquette>
      )}
    </group>
  );
}

function Ponton() {
  return (
    <group>
      <instancedMesh
        args={[mat('g-planche', () => new THREE.BoxGeometry(0.33, 0.08, 3.5)), planches(), 34]}
        receiveShadow
        castShadow
        ref={(im) => {
          if (!im) return;
          const t = new THREE.Matrix4();
          for (let i = 0; i < 34; i++) im.setMatrixAt(i, t.makeTranslation((i - 16.5) * 0.36, 0.5 + ((i * 37) % 5) * 0.004, 2.75));
          im.instanceMatrix.needsUpdate = true;
          im.computeBoundingSphere();
        }}
      />
      {[-5.6, -2.8, 0, 2.8, 5.6].map((x) => (
        <mesh key={x} position={[x, 0.05, 0.98]} material={poteau()} castShadow>
          <cylinderGeometry args={[0.12, 0.13, 1.5, 16]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 2.6, 0.78, 2.18]} material={poteau()} castShadow>
          <boxGeometry args={[0.12, 0.42, 0.7]} />
        </mesh>
      ))}
    </group>
  );
}
function Rive() {
  const terre = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 14, 5), roughness: 1 }), []);
  return (
    <group position={[0, 0, -13]}>
      <mesh position={[0, -1.35, -14]} rotation={[-0.045, 0, 0]} material={terre} receiveShadow>
        <boxGeometry args={[120, 2, 30]} />
      </mesh>
      <Maison n={1} position={[-6.4, 0.3, -5]} rotation={[0, 0.25, 0]} />
      <Maison n={3} position={[2.2, 0.35, -6]} rotation={[0, -0.12, 0]} />
      <Baobab position={[7.4, 0.2, -4.6]} scale={0.8} />
      <Neem position={[-1.9, 0.25, -5.4]} scale={0.85} graine={3} />
      <Neem position={[-12, 0.3, -6]} graine={8} />
      <Habitant qui="femme" allure={1} pose="porter" position={[-3.2, 0.2, -1.6]} rotation={[0, 0.4, 0]} />
      <Habitant qui="enfant" allure={2} position={[3.6, 0.2, -1.4]} rotation={[0, -1.7, 0]} />
      <Pirogue scale={0.8} position={[8.2, -0.02, 2]} rotation={[0, 0.35, 0]} />
    </group>
  );
}

const cadrage = (aspect) => {
  const d = Math.max(12.2, 12.4 / aspect);
  return { position: [0.15, d * 0.4 + 0.6, d * 0.9 + 0.6], cible: [0, 0.95, 0.6] };
};
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const s = situation(m.sit);
  return (
    <SceneSVT api={api} cadrage={cadrage} label="Ponton, pirogue à charger et planche graduée" controles={{ min: 3, max: 24, polaire: 1.5 }}>
      <Exterieur soleil={[-0.45, 0.7, 0.6]} etendueOmbres={9} solVisible={false} brume={[26, 95]} />
      <Eau taille={[140, 70]} position={[0, 0, -8]} couleur="#5d8f92" maille={2.4} />
      <Rive />
      <Bateau m={m} r={r} actions={actions} actif={sel === 'pirogue-chargee'} />
      <Ponton />
      <Planche s={s} m={m} r={r} actions={actions} actif={sel} />
      {m.tours > 0 && <Reglette tours={m.tours} />}
      {[0, 1, 2, 3].map((i) => (
        <SacToile key={i} texte="50 kg" position={[-4.75 + (i % 2) * 0.42, 0.55, 1.75 + Math.floor(i / 2) * 0.45]} rotation={[0, i, 0]} scale={1.05} />
      ))}
    </SceneSVT>
  );
}
