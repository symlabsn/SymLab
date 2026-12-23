'use client';
// Angles en 3D : la planche aimantée avec trois baguettes autour de O, la planche avec deux
// baguettes coupées par une sécante, et le passage à niveau (deux rails, une route).
import { useFrame, useThree } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import * as A from '@/lab-engine/models/angles/modele';
import { Etiquette, Exterieur, Laboratoire, SceneSVT, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { useCommandes } from '../svt3d/commandes';
import { Baobab, Herbes } from '../svt3d/flore';
import { Cailloux } from '../svt3d/objets';
import { bois, metalBrosse, repeter, sol } from '../svt3d/textures';
import { Aimant, Crayon, Equerre, K, Pelote, PlancheQuadrillee, Punaise, Rapporteur, Y, v3 } from '../figures/materiel';

export const COULEUR_ANGLE = ['#f5b000', '#2f9a57', '#f5b000', '#2f9a57', '#e0702a', '#7a5bd0', '#e0702a', '#7a5bd0'];
const rad = (d) => (d * Math.PI) / 180;

/** Baguette de bois peinte qui matérialise une droite ou une demi-droite. */
function Baguette({ o, d, avant, arriere = 0, couleur, y = Y + 0.028 }) {
  const tex = useMemo(() => repeter(bois('clair'), 0.2, 3), []);
  const mi = A.vers(o, d, (avant - arriere) / 2);
  return (
    <mesh position={v3(mi, y)} rotation={[0, rad(d), 0]} castShadow receiveShadow>
      <boxGeometry args={[(avant + arriere) * K, 0.024, 0.045]} />
      <meshPhysicalMaterial normalMap={tex.normalMap} color={couleur} roughness={0.5} clearcoat={0.3} />
    </mesh>
  );
}

/** Secteur coloré, que l'on peut toucher pour le choisir. */
function SecteurAngle({ o, debut, ouverture, rayon, couleur, choisi, onTouche, k = K, y = Y + 0.01, opacite = 0.55 }) {
  const [survol, setSurvol] = useState(false);
  useCursor(survol && !!onTouche);
  const p = [o.x * k, y, -o.y * k];
  return (
    <group position={p}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={2}
        onClick={
          onTouche &&
          ((e) => {
            e.stopPropagation();
            onTouche();
          })
        }
        onPointerOver={() => setSurvol(true)}
        onPointerOut={() => setSurvol(false)}
      >
        <circleGeometry args={[rayon * k, 40, rad(debut), rad(ouverture)]} />
        <meshBasicMaterial color={couleur} transparent opacity={choisi ? 0.95 : survol ? 0.75 : opacite} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
      </mesh>
      {choisi && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} renderOrder={3}>
          <ringGeometry args={[rayon * k, rayon * k * 1.06, 40, 1, rad(debut), rad(ouverture)]} />
          <meshBasicMaterial color="#0a2257" side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

function Table({ children }) {
  return (
    <>
      <Laboratoire table={[8.4, 5.6]} etendueOmbres={5} soleil={[-0.5, 0.85, -0.25]} />
      <PlancheQuadrillee />
      <Pelote position={[-1.9, 0.22, -2.1]} couleur="#1c5fc4" />
      <Crayon position={[0.6, 0.04, -2.05]} rotation={[0, 0.12, 0]} couleur="#17823b" />
      <Crayon position={[0.9, 0.04, -2.3]} rotation={[0, -0.18, 0]} couleur="#f0a81e" />
      <Equerre position={[2.9, 0.003, 1.2]} rotation={[0, 0.35, 0]} />
      {children}
    </>
  );
}

function Autour({ a, r, actions, rapporteur }) {
  const O = A.ORIGINE;
  const [p, q, s] = a.rayons;
  const nom = A.nomSomme(r.aoc);
  const bout = (d, l = A.LONG_RAYON) => A.vers(O, d, l);
  const COUL = ['#1553c1', '#c0392b', '#17823b'];
  return (
    <Table>
      <SecteurAngle o={O} debut={p} ouverture={q - p} rayon={3.4} couleur="#f5b000" />
      <SecteurAngle o={O} debut={q} ouverture={s - q} rayon={3} couleur="#2f9a57" />
      {rapporteur && <Rapporteur o={O} a={bout(p)} b={bout(Math.min(p + 179, s))} />}
      {a.rayons.map((d, i) => (
        <Baguette key={i} o={O} d={d} avant={A.LONG_RAYON} couleur={COUL[i]} y={Y + 0.028 + i * 0.002} />
      ))}
      <Punaise p={O} r={0.07} />
      <Etiquette position={v3({ x: O.x - 0.2, y: O.y - 0.9 }, Y + 0.05).toArray()} variante="fg-point">
        O
      </Etiquette>
      {a.montrer && (
        <>
          <Etiquette position={v3(bout((p + q) / 2, 4.6), Y + 0.05).toArray()} variante="fg-angle">
            AOB = {r.aob}°
          </Etiquette>
          <Etiquette position={v3(bout((q + s) / 2, 5.6), Y + 0.05).toArray()} variante="fg-angle">
            BOC = {r.boc}°
          </Etiquette>
        </>
      )}
      <Etiquette position={v3({ x: O.x, y: O.y - 2 }, Y + 0.05).toArray()} variante={nom ? 'fg-aire' : 'fg-mesure'}>
        {a.montrer ? `${r.aob}° + ${r.boc}° = ${r.aoc}°` : 'AOB + BOC'}
        {nom ? ` : ${nom}` : ''}
      </Etiquette>
      {a.rayons.map((d, i) => (
        <Aimant key={i} p={bout(d)} nom={'ABC'[i]} couleur={COUL[i]} onGlisse={(z) => actions.rayon(i, A.direction(O, z))} />
      ))}
    </Table>
  );
}

function Secante({ a, r, actions, rapporteur }) {
  const { A: P, B: Q } = A.intersections(a);
  const o = { x: 0, y: 0 };
  const L = 8.6;
  const n0 = a.paire.at(-1);
  const rap = rapporteur && n0 ? A.secteur(a, n0) : null;
  return (
    <Table>
      <Baguette o={P} d={a.d1} avant={L} arriere={L} couleur="#5b93e6" />
      <Baguette o={Q} d={a.d2} avant={L} arriere={L} couleur="#5b93e6" />
      <Baguette o={o} d={a.s} avant={7.6} arriere={7.6} couleur="#e06a5a" y={Y + 0.05} />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
        const s = A.secteur(a, n);
        const choisi = a.paire.includes(n);
        return (
          <group key={n}>
            <SecteurAngle o={s.o} debut={s.debut} ouverture={s.ouverture} rayon={1.75} couleur={COULEUR_ANGLE[n - 1]} choisi={choisi} opacite={a.paire.length ? 0.32 : 0.55} onTouche={() => actions.choisir(n)} />
            <Etiquette position={v3(A.vers(s.o, s.debut + s.ouverture / 2, choisi && a.montrer ? 2.5 : 1.15), Y + 0.06).toArray()} variante={choisi ? 'fg-aire an-num' : 'fg-point an-num'}>
              {n}
              {choisi && a.montrer ? ` : ${r.angles[n - 1]}°` : ''}
            </Etiquette>
          </group>
        );
      })}
      <Punaise p={P} />
      <Punaise p={Q} />
      {rap && <Rapporteur o={rap.o} a={A.vers(rap.o, rap.debut, 4)} b={A.vers(rap.o, rap.debut + rap.ouverture, 4)} />}
      <Aimant p={A.vers(P, a.d1, L)} nom="d₁" couleur="#1553c1" onGlisse={(z) => actions.droite('d1', A.direction(P, z))} />
      <Aimant p={A.vers(Q, a.d2, L)} nom="d₂" couleur="#1553c1" onGlisse={(z) => actions.droite('d2', A.direction(Q, z))} />
      <Aimant p={A.vers(o, a.s, 7.4)} nom="s" couleur="#c0392b" onGlisse={(z) => actions.secante(A.direction(o, z))} />
      <Etiquette position={v3({ x: -8.6, y: 0 }, Y + 0.05).toArray()} variante={r.paralleles ? 'fg-aire' : 'fg-diagonale'}>
        {r.paralleles ? '(d₁) // (d₂)' : '(d₁) et (d₂) se coupent'}
      </Etiquette>
    </Table>
  );
}

// ——— Passage à niveau ————————————————————————————————————————————————————————————————————————————

const M = 1.435 / A.ECART;
/** Barre droite posée au sol, de direction d (degrés), passant par o (cm de la planche). */
function Barre({ o, d, l, large, haut, y, mat, decal = 0 }) {
  return (
    <group position={[o.x * M, y, -o.y * M]} rotation={[0, rad(d), 0]}>
      <mesh position={[decal, 0, 0]} material={mat} castShadow receiveShadow>
        <boxGeometry args={[l, haut, large]} />
      </mesh>
    </group>
  );
}

let trainGeo = null;
function geoTrain() {
  if (trainGeo) return trainGeo;
  // Voiture de tête profilée (dessinée de côté, nez vers +x).
  const s = new THREE.Shape();
  s.moveTo(-7, 0.45);
  s.lineTo(6.5, 0.45);
  s.quadraticCurveTo(7.4, 0.6, 7.35, 1.1);
  s.quadraticCurveTo(7, 2.4, 5.4, 3.45);
  s.lineTo(-7, 3.5);
  s.closePath();
  const b = { bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 4, curveSegments: 16 };
  const tete = new THREE.ExtrudeGeometry(s, { depth: 2.4, ...b });
  tete.translate(0, 0, -1.2);
  const v = new THREE.Shape([new THREE.Vector2(-6.9, 0.45), new THREE.Vector2(6.9, 0.45), new THREE.Vector2(6.9, 3.5), new THREE.Vector2(-6.9, 3.5)]);
  const voiture = new THREE.ExtrudeGeometry(v, { depth: 2.4, ...b });
  voiture.translate(0, 0, -1.2);
  trainGeo = { tete, voiture };
  return trainGeo;
}
function Voiture({ tete = false, ...props }) {
  const g = geoTrain();
  const m = useMemo(
    () => ({
      blanc: new THREE.MeshPhysicalMaterial({ color: '#eef0ee', roughness: 0.3, clearcoat: 0.7 }),
      bande: new THREE.MeshPhysicalMaterial({ color: '#a4472b', roughness: 0.35, clearcoat: 0.6 }),
      vitre: new THREE.MeshPhysicalMaterial({ color: '#18222b', roughness: 0.08, clearcoat: 1 }),
      porte: new THREE.MeshPhysicalMaterial({ color: '#c9ced2', roughness: 0.35, clearcoat: 0.5 }),
      noir: new THREE.MeshStandardMaterial({ color: '#2a2c30', roughness: 0.7, metalness: 0.3 }),
    }),
    [],
  );
  const fen = tete ? [-6.1, -2.7, -0.9, 3.3] : [-5.8, -2.2, 0, 2.2, 5.8];
  return (
    <group {...props}>
      <mesh geometry={tete ? g.tete : g.voiture} material={m.blanc} castShadow />
      {[1, -1].map((s) => (
        <group key={s} position={[0, 0, s * 1.325]}>
          <mesh position={[tete ? -0.6 : 0, 0.95, 0]} material={m.bande}>
            <boxGeometry args={[tete ? 12.8 : 13.9, 0.42, 0.012]} />
          </mesh>
          <mesh position={[tete ? -0.4 : 0, 0.58, 0]} material={m.noir}>
            <boxGeometry args={[tete ? 13 : 13.9, 0.24, 0.012]} />
          </mesh>
          <mesh position={[tete ? -1 : 0, 2.98, 0]} material={m.bande}>
            <boxGeometry args={[tete ? 11.8 : 13.9, 0.07, 0.012]} />
          </mesh>
          {/* Portes : panneau clair, vitre haute et joint central. */}
          {(tete ? [-4.4, 1.6] : [-4, 4]).map((x) => (
            <group key={x} position={[x, 1.72, 0]}>
              <mesh material={m.porte}>
                <boxGeometry args={[1.36, 2.2, 0.03]} />
              </mesh>
              {[-0.34, 0.34].map((dx) => (
                <mesh key={dx} position={[dx, 0.42, 0]} material={m.vitre}>
                  <boxGeometry args={[0.44, 1, 0.05]} />
                </mesh>
              ))}
              <mesh material={m.noir}>
                <boxGeometry args={[0.025, 2.2, 0.036]} />
              </mesh>
            </group>
          ))}
          {fen.map((x) => (
            <mesh key={x} position={[x, 2.25, 0]} material={m.vitre}>
              <boxGeometry args={[1.5, 0.9, 0.014]} />
            </mesh>
          ))}
        </group>
      ))}
      {tete && (
        <mesh position={[6.42, 2.42, 0]} rotation={[0, 0, -0.98]} material={m.vitre}>
          <boxGeometry args={[1.5, 0.05, 2.1]} />
        </mesh>
      )}
      {[-4.6, 4.2].map((x) => (
        <group key={x} position={[x, 0.36, 0]}>
          <mesh material={m.noir}>
            <boxGeometry args={[2.6, 0.4, 2]} />
          </mesh>
          {[-0.85, 0.85].map((dx) => (
            <mesh key={dx} position={[dx, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.noir}>
              <cylinderGeometry args={[0.4, 0.4, 1.5, 24]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
/** Un passage toutes les 20 secondes, à 12 m/s : le train ralentit à l'approche d'une gare. */
const PERIODE = 20;
function Train({ d, roule }) {
  const g = useRef();
  const { anime } = useAmbiance();
  useFrame(() => {
    if (!g.current) return;
    const x = roule && anime ? -70 + (TEMPS.value % PERIODE) * 12 : roule ? 5 : -21;
    g.current.position.x = x;
    g.current.visible = x < 110;
  });
  return (
    <group rotation={[0, rad(d), 0]} position={[0, 0.19, 0]}>
      <group ref={g}>
        <Voiture tete />
        <Voiture position={[-14.4, 0, 0]} />
        <Voiture position={[-28.8, 0, 0]} tete rotation={[0, Math.PI, 0]} />
      </group>
    </group>
  );
}

function PassageNiveau({ a, r }) {
  const { A: P, B: Q } = A.intersections(a);
  const axe = (a.d1 + a.d2) / 2;
  const legendes = useCommandes((s) => s.legendes);
  const mats = useMemo(
    () => ({
      rail: new THREE.MeshStandardMaterial({ ...metalBrosse(), color: '#8d6f5d', metalness: 0.7, roughness: 0.5 }),
      dessus: new THREE.MeshStandardMaterial({ color: '#cfd4d8', metalness: 0.95, roughness: 0.22 }),
      traverse: new THREE.MeshStandardMaterial({ ...repeter(sol('sable'), 1, 0.2), color: '#a9a49a', roughness: 0.9 }),
      ballast: new THREE.MeshStandardMaterial({ ...repeter(sol('basalte'), 54, 1.4), color: new THREE.Color(3.4, 3.1, 2.8) }),
      route: new THREE.MeshStandardMaterial({ ...repeter(sol('basalte'), 26, 2.4), color: new THREE.Color(1.9, 1.95, 2.05), roughness: 0.95 }),
      peinture: new THREE.MeshStandardMaterial({ color: '#f5f4ee', roughness: 0.7 }),
      rouge: new THREE.MeshPhysicalMaterial({ color: '#c62f22', roughness: 0.4, clearcoat: 0.4 }),
    }),
    [],
  );
  // Traverses : perpendiculaires à l'axe de la voie, assez longues pour porter les deux rails.
  const traverses = useMemo(() => {
    const inst = [];
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rad(axe), 0));
    const u = [Math.cos(rad(axe)), Math.sin(rad(axe))];
    for (let k = -110; k <= 110; k++) {
      const x = k * 0.6;
      const ecart = Math.abs(1.435 + Math.abs(x) * Math.tan(rad(Math.abs(a.d1 - a.d2))) * 1);
      inst.push(m.clone().compose(new THREE.Vector3(u[0] * x, 0.075, -u[1] * x), q, new THREE.Vector3(1, 1, Math.min(6, ecart / 1.435))));
    }
    return inst;
  }, [axe, a.d1, a.d2]);
  const ref = useRef();
  useEffect(() => {
    traverses.forEach((t, i) => ref.current.setMatrixAt(i, t));
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [traverses]);
  const herbe = useMemo(
    () => (h) => {
      const t = h() * Math.PI * 2;
      const l = 4.5 + h() * 9;
      return [Math.cos(t) * l, Math.sin(t) * l];
    },
    [],
  );
  const dir = (d, l) => [Math.cos(rad(d)) * l, -Math.sin(rad(d)) * l];
  const perp = a.s - 90;
  const choix = a.paire.length ? a.paire : [1, 5];
  return (
    <>
      <Exterieur etendueOmbres={9} soleil={[-0.45, 0.65, 0.5]} sol="savane" />
      <Baobab position={[-9, 0, -11]} scale={0.8} />
      <Herbes zone={herbe} nombre={900} hauteur={[0.1, 0.3]} />
      <group rotation={[0, rad(axe), 0]}>
        <mesh position={[0, 0.035, 0]} material={mats.ballast} receiveShadow>
          <boxGeometry args={[134, 0.07, 3.4]} />
        </mesh>
      </group>
      <group rotation={[0, rad(axe), 0]}>
        <Cailloux zone={ballast} nombre={260} taille={[0.02, 0.05]} type="basalte" />
      </group>
      <instancedMesh ref={ref} args={[undefined, undefined, 221]} material={mats.traverse} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[0.24, 0.09, 2.3]} />
      </instancedMesh>
      {/* Route : la sécante est son trait blanc. */}
      <group rotation={[0, rad(a.s), 0]}>
        <mesh position={[0, 0.095, 0]} material={mats.route} receiveShadow>
          <boxGeometry args={[40, 0.14, 3.6]} />
        </mesh>
        <mesh position={[0, 0.168, 0]} material={mats.peinture} receiveShadow>
          <boxGeometry args={[40, 0.004, 0.07]} />
        </mesh>
        {[-1.7, 1.7].map((z) => (
          <mesh key={z} position={[0, 0.168, z]} material={mats.peinture}>
            <boxGeometry args={[40, 0.004, 0.05]} />
          </mesh>
        ))}
      </group>
      {[[P, a.d1], [Q, a.d2]].map(([o, d], i) => (
        <group key={i}>
          <Barre o={o} d={d} l={134} large={0.12} haut={0.02} y={0.125} mat={mats.rail} />
          <Barre o={o} d={d} l={134} large={0.02} haut={0.08} y={0.15} mat={mats.rail} />
          <Barre o={o} d={d} l={134} large={0.068} haut={0.02} y={0.185} mat={mats.dessus} />
        </group>
      ))}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
        const s = A.secteur(a, n);
        const on = choix.includes(n);
        return (
          <group key={n}>
            {on && <SecteurAngle o={s.o} debut={s.debut} ouverture={s.ouverture} rayon={2.6} couleur={COULEUR_ANGLE[n - 1]} k={M} y={0.176} opacite={0.85} />}
            {(on || legendes) && (
              <Etiquette position={[A.vers(s.o, s.debut + s.ouverture / 2, 3.4).x * M, 0.3, -A.vers(s.o, s.debut + s.ouverture / 2, 3.4).y * M]} variante={on ? 'fg-aire an-num' : 'fg-point an-num'}>
                {n}
                {on ? ` : ${r.angles[n - 1]}°` : ''}
              </Etiquette>
            )}
          </group>
        );
      })}
      {/* Barrières levées, de part et d'autre de la voie. */}
      {[1, -1].map((s) => {
        const [x, z] = dir(a.s, s * 3.6);
        const [px, pz] = dir(perp, s * 2.2);
        return (
          <group key={s} position={[x + px, 0, z + pz]} rotation={[0, rad(perp) + (s > 0 ? Math.PI : 0), 0]}>
            <mesh position={[0, 0.5, 0]} material={mats.peinture} castShadow>
              <boxGeometry args={[0.22, 1, 0.22]} />
            </mesh>
            <Bras roule={r.paralleles} mats={mats} />
          </group>
        );
      })}
      <Train d={axe} roule={r.paralleles} />
      <Etiquette position={[-1.6, 0.3, 3.4]} variante={r.paralleles ? 'fg-aire' : 'fg-diagonale'}>
        {r.paralleles ? 'rails parallèles : le train peut passer' : `les rails s’écartent de ${Math.abs(a.d1 - a.d2)}° : le train ne peut pas rouler`}
      </Etiquette>
    </>
  );
}
/** Bras de barrière : il se baisse quand le train approche. */
function Bras({ roule, mats }) {
  const g = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => invalidate(), [invalidate, roule]);
  useFrame((_, dt) => {
    if (!g.current) return;
    const t = TEMPS.value % PERIODE;
    const bas = roule && (!anime || (t > 1.5 && t < 10.5));
    const but = bas ? 0 : 1.3;
    g.current.rotation.z += (but - g.current.rotation.z) * (anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 2.2) : 1);
  });
  return (
    <group ref={g} position={[0, 0.95, 0.15]} rotation={[0, 0, 1.3]}>
      {Array.from({ length: 8 }, (_, k) => (
        <mesh key={k} position={[0.25 + k * 0.5, 0, 0]} material={k % 2 ? mats.peinture : mats.rouge} castShadow>
          <boxGeometry args={[0.5, 0.09, 0.04]} />
        </mesh>
      ))}
    </group>
  );
}

const ballast = (h) => [(h() - 0.5) * 22, (h() - 0.5) * 3.4];
const cadragePlanche = (aspect) => {
  const d = aspect > 0.95 ? Math.max(7.1, 8.3 / aspect) : 6.9 / aspect;
  return { position: [0, d * 0.88, d * 0.47 + 0.12], cible: [0, 0, 0.12] };
};
const cadrageVoie = (aspect) => {
  const k = aspect > 1 ? 1 : Math.min(1.6, 1 / aspect);
  return { position: [3.2 * k, 5.4 * k, 12 * k], cible: [-0.3, 1.1, -0.8] };
};

export default function Scene3D({ store, actions, api }) {
  const a = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const rapporteur = useStore(store, (s) => !!s.extra?.rapporteur);
  const objet = a.station === 'objet';
  return (
    <SceneSVT key={objet ? 'voie' : 'planche'} api={api} cadrage={objet ? cadrageVoie : cadragePlanche} label={objet ? 'Passage à niveau : deux rails et une route qui les coupe' : 'Planche aimantée : fais tourner les baguettes pour changer les angles'} controles={objet ? { min: 2, max: 30, polaire: 1.5 } : { min: 1.6, max: 12, polaire: 1.3 }} exposition={objet ? 1 : 0.95}>
      {objet ? <PassageNiveau a={a} r={r} /> : a.station === 'point' ? <Autour a={a} r={r} actions={actions} rapporteur={rapporteur} /> : <Secante a={a} r={r} actions={actions} rapporteur={rapporteur} />}
    </SceneSVT>
  );
}
