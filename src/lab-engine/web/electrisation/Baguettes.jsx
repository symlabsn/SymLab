'use client';
// Baguettes, chiffons et confettis ; postes « Frotter » et « Deux baguettes ».
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SIGNES } from '@/lab-engine/models/electrisation/modele';
import { fr } from '@/lab-engine/core/atelier';
import { une } from '../commun/mesures';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { VecteurForce } from '../forces/Vecteurs';
import { Ecriteau } from '../paillasse/appareils';
import { Statif, inox, plastiqueNoir } from '../paillasse/verres';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3 } from '../svt3d/bruit';
import { rythme } from '../svt3d/commandes';
import { metalBrosse, repeter } from '../svt3d/textures';
import { Bilan, Pastilles, ROUGE, BLEU } from './Charges';

const MATS = {
  ebonite: () => une('m-ebonite', () => new THREE.MeshPhysicalMaterial({ color: '#17171a', roughness: 0.28, clearcoat: 0.6 })),
  pvc: () => une('m-pvc', () => new THREE.MeshPhysicalMaterial({ color: '#b9bec4', roughness: 0.42, clearcoat: 0.3 })),
  verre: () => une('m-verre', () => new THREE.MeshPhysicalMaterial({ color: '#cfeee6', roughness: 0.04, transparent: true, opacity: 0.42, clearcoat: 1, side: THREE.DoubleSide })),
  acier: () => une('m-acier', () => new THREE.MeshStandardMaterial({ ...repeter(metalBrosse(), 3, 1), color: '#c9ced4', metalness: 0.92, roughness: 0.28 })),
  mystere: () => une('m-mystere', () => new THREE.MeshPhysicalMaterial({ color: '#7b3fb0', roughness: 0.3, clearcoat: 0.7 })),
};
export const matBaguette = (id) => MATS[id]();
/** Baguette couchée le long de x, centrée ; le PVC est un tuyau creux. */
export function Baguette({ id, l = 2.6, r = 0.085 }) {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh material={matBaguette(id)} castShadow receiveShadow renderOrder={id === 'verre' ? 3 : 0}>
        {id === 'pvc' ? <cylinderGeometry args={[r * 1.1, r * 1.1, l, 32, 1, true]} /> : <capsuleGeometry args={[r, l - 2 * r, 10, 28]} />}
      </mesh>
      {id === 'pvc' && (
        <mesh>
          <cylinderGeometry args={[r * 0.85, r * 0.85, l, 28, 1, true]} />
          <meshStandardMaterial color="#6f757c" side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
}
const TEINTES_CHIFFON = { laine: ['#8f2f3b', 0.95, 0], soie: ['#efe3c8', 0.38, 1] };
/** Chiffon serré autour de la baguette : manchon plissé, coins qui pendent. */
const geoChiffon = () =>
  une('chiffon', () => {
    const g = new THREE.CylinderGeometry(1, 1, 1, 56, 26, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const a = Math.atan2(z, x);
      const plis = 0.05 * Math.sin(a * 5 + y * 9) + 0.035 * Math.sin(a * 9 - y * 14) + fbm3(x * 1.4, y * 3, z * 1.4, 3) * 0.09;
      // Le bas (a proche de −x après rotation) pend : deux pans de tissu.
      const pan = Math.max(0, Math.cos(a - Math.PI)) ** 6;
      const r = 0.15 + plis * 0.55 + pan * (0.42 + 0.1 * Math.sin(y * 11));
      p.setXYZ(i, Math.cos(a) * r, y * 0.78 * (1 + 0.1 * Math.sin(a * 3)), Math.sin(a) * r * (1 - pan * 0.55));
    }
    g.rotateZ(Math.PI / 2);
    g.computeVertexNormals();
    return g;
  });
const matChiffon = (id) =>
  une(`m-${id}`, () => {
    const [c, r, soie] = TEINTES_CHIFFON[id];
    const t = document.createElement('canvas');
    t.width = t.height = 128;
    const g = t.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 128, 128);
    const a = alea(5);
    for (let i = 0; i < 1500; i++) {
      const [x, y] = [a() * 128, a() * 128];
      g.strokeStyle = `rgba(${a() > 0.5 ? '255,255,255' : '0,0,0'},${soie ? 0.05 : 0.22})`;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (a() - 0.5) * 14, y + (a() - 0.5) * 14);
      g.stroke();
    }
    const b = new THREE.CanvasTexture(t);
    b.wrapS = b.wrapT = THREE.RepeatWrapping;
    b.repeat.set(3, 2);
    return new THREE.MeshPhysicalMaterial({ color: c, roughness: r, bumpMap: b, bumpScale: soie ? 0.4 : 2.4, sheen: soie ? 1 : 0.6, sheenColor: new THREE.Color(soie ? '#ffffff' : '#ff9aa6'), sheenRoughness: soie ? 0.25 : 0.8, side: THREE.DoubleSide });
  });
const BOUT = 1.0;
/** Confettis : posés sur la table, une partie saute sur le bout de la baguette. */
function Confettis({ n, y, total = 40 }) {
  const ref = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const data = useMemo(() => {
    const r = alea(21);
    return Array.from({ length: total }, (_, i) => {
      const a = r() * 6.28;
      const d = Math.sqrt(r()) * 0.62;
      const u = r() * 6.28;
      return { sol: [BOUT + Math.cos(a) * d * 1.05, 0.03 + r() * 0.02, Math.sin(a) * d * 0.8], colle: [BOUT - 0.45 + r() * 0.72, -Math.abs(Math.cos(u)) * 0.12 - 0.01, Math.sin(u) * 0.13], rs: [r() * 0.5 - 0.25, r() * 6, r() * 0.5 - 0.25], rc: [r() * 3, r() * 3, r() * 3], t: 0, c: ['#ffffff', '#ffe08a', '#ff9aa6', '#9fd8ff', '#b7ecc0'][i % 5] };
    });
  }, [total]);
  const o = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    data.forEach((d, i) => ref.current.setColorAt(i, new THREE.Color(d.c)));
    ref.current.instanceColor.needsUpdate = true;
  }, [data]);
  const poser = (dt) => {
    let bouge = false;
    data.forEach((d, i) => {
      const but = i < n ? 1 : 0;
      const pas = dt * (1.6 + (i % 7) * 0.35);
      if (Math.abs(but - d.t) > 1e-3) {
        d.t += Math.sign(but - d.t) * Math.min(pas, Math.abs(but - d.t));
        bouge = true;
      }
      const k = d.t * d.t * (3 - 2 * d.t);
      for (let j = 0; j < 3; j++) o.position.setComponent(j, d.sol[j] + ((j === 1 ? y.current + d.colle[1] : d.colle[j]) - d.sol[j]) * k);
      o.position.y += Math.sin(Math.PI * d.t) * 0.08;
      o.rotation.set(d.rs[0] + d.rc[0] * k, d.rs[1] + d.rc[1] * k, d.rs[2] + d.rc[2] * k);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (bouge) invalidate();
  };
  useFrame((_, dt) => poser(anime ? Math.min(dt, 0.05) * rythme() : 1));
  return (
    <instancedMesh ref={ref} args={[null, null, total]} castShadow receiveShadow frustumCulled={false}>
      <boxGeometry args={[0.1, 0.004, 0.075]} />
      <meshStandardMaterial roughness={0.9} />
    </instancedMesh>
  );
}
const Y_HAUT = 1.75;
const Y_BAS = 0.42;
/** Charges le long de la partie frottée de la baguette : + au-dessus, − au-dessous. */
const surBaguette = (i, s) => [0.28 + (i % 8) * 0.135, s > 0 ? 0.15 + Math.floor(i / 8) * 0.13 : -0.15 - Math.floor(i / 8) * 0.13, 0.12];
const surChiffon = (i, s) => [-0.36 + (i % 6) * 0.145, (s > 0 ? 0.36 : 0.18) - Math.floor(i / 6) * 0.36, 0.3];
export function PosteFrotter({ m, r, actions, sel, loupe }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const barre = useRef();
  const chiffon = useRef();
  const y = useRef(Y_HAUT);
  const film = useRef({ n: m.frottements, t: 1 });
  useEffect(() => {
    if (m.frottements > film.current.n && anime) film.current.t = 0;
    film.current.n = m.frottements;
    invalidate();
  }, [m.frottements, anime, invalidate]);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05) * rythme();
    const but = m.pres ? Y_BAS : Y_HAUT;
    if (Math.abs(but - y.current) > 1e-3) {
      y.current = anime ? THREE.MathUtils.damp(y.current, but, 4, d) : but;
      invalidate();
    }
    barre.current.position.y = y.current;
    const f = film.current;
    if (f.t < 1) {
      f.t = Math.min(1, f.t + d / 1.7);
      invalidate();
    }
    // Aller vers la baguette, trois va-et-vient, retour sur la table.
    const la = Math.min(1, Math.min(f.t / 0.16, (1 - f.t) / 0.16));
    const k = la * la * (3 - 2 * la);
    const va = Math.sin(((f.t - 0.16) / 0.68) * Math.PI * 6) * 0.36 * (f.t > 0.16 && f.t < 0.84 ? 1 : 0);
    chiffon.current.position.set(2.2 + (0.85 + va - 2.2) * k, 0.2 + (y.current - 0.2) * k, 0.75 * (1 - k));
    chiffon.current.rotation.set(0, 0.5 * (1 - k), 0);
  });
  // Bilan dessiné : huit charges de chaque signe, plus ou moins quelques électrons.
  const e = Math.round((Math.abs(r.Q) / 50) * 6 + (r.Q ? 0.49 : 0));
  const s = Math.sign(r.Q);
  return (
    <group position={[-0.35, 0, 0]}>
      <Statif h={3} bras={une('bras-frotter', () => [])} position={[-1.75, 0, -0.1]} />
      <group ref={barre} position={[0, Y_HAUT, 0]}>
        <Interactif nom={m.baguette === 'acier' ? 'Barre d’acier' : 'Baguette'} rayon={0.2} halo={false} hauteurNom={0.5} actif={sel === 'baguettes-essai'} onSelect={() => actions.baguetteSuivante()}>
          <Baguette id={m.baguette} />
        </Interactif>
        {/* pince isolante qui coulisse sur la tige */}
        <mesh position={[-1.32, 0, 0]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.42, 0.26, 0.26]} />
        </mesh>
        <mesh position={[-1.72, 0, -0.08]} castShadow>
          <boxGeometry args={[0.24, 0.2, 0.22]} />
          <meshStandardMaterial color="#8d2f2a" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[-1.32, 0.2, 0]} rotation={[0, 0, 0]} material={inox()}>
          <cylinderGeometry args={[0.03, 0.03, 0.18, 12]} />
        </mesh>
        {loupe && <Bilan place={surBaguette} plus={8} moins={8 - s * e} taille={0.15} />}
      </group>
      <Interactif nom="Confettis" rayon={0.3} halo={false} position={[0, 0, 0]} hauteurNom={0.4} actif={sel === 'confettis-papier'} onSelect={() => actions.approcher()}>
        <mesh position={[BOUT, 0.012, 0]} receiveShadow>
          <cylinderGeometry args={[0.82, 0.82, 0.024, 56]} />
          <meshStandardMaterial color="#26486f" roughness={0.75} />
        </mesh>
        <Confettis n={r.colles} y={y} />
      </Interactif>
      <Interactif nom={m.chiffon === 'laine' ? 'Laine' : 'Soie'} rayon={0.3} halo={false} hauteurNom={0.7} actif={sel === 'chiffons-essai'} onSelect={() => actions.frotter()}>
        <group ref={chiffon}>
          <mesh geometry={geoChiffon()} material={matChiffon(m.chiffon)} castShadow receiveShadow />
          {loupe && <Bilan place={surChiffon} plus={6} moins={6 + s * e} taille={0.14} />}
        </group>
      </Interactif>
      <Ecriteau texte={m.air === 'sec' ? 'Air sec' : 'Air humide'} sous={`${fr(r.Q, 1)} nC`} l={1.1} h={0.42} position={[-0.75, 0.25, 0.95]} fond={m.air === 'sec' ? '#fdf3dc' : '#dcecfb'} />
    </group>
  );
}

/* ---------- Deux baguettes ---------- */
const DEMI = 1.3;
const Y = 1.55;
const chargesBout = (n) => une(`cb${n}`, () => Array.from({ length: n }, (_, i) => [DEMI - 0.14 - (i % 6) * 0.15, i < 6 ? 0.13 : -0.13, 0.09]));
const Signes = ({ s }) => <Pastilles texte={s > 0 ? '+' : s < 0 ? '−' : '?'} couleur={s > 0 ? ROUGE : s < 0 ? BLEU : '#7b3fb0'} places={chargesBout(12)} taille={0.16} />;
export function PosteInteraction({ m, r, actions, sel, loupe, vecteurs = true }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const tourne = useRef();
  const etat = useRef({ a: 0, v: 0 });
  const d = m.distance / 10;
  const attire = r.inter.effet === 'attraction';
  // La baguette suspendue s'arrête quand la torsion du fil compense la force ; jamais au contact.
  const ouvert = Math.min(0.62, r.inter.F * 0.11);
  const but = attire ? -Math.min(ouvert, Math.atan2(d * 0.72, DEMI)) : ouvert;
  useFrame((_, dt) => {
    const e = etat.current;
    if (!anime) Object.assign(e, { a: but, v: 0 });
    else {
      const h = Math.min(dt, 0.04) * rythme();
      for (let i = 0; i < 2; i++) {
        e.v += ((but - e.a) * 14 - e.v * 2.2) * (h / 2);
        e.a += e.v * (h / 2);
      }
      if (Math.abs(but - e.a) + Math.abs(e.v) > 2e-3) invalidate();
    }
    tourne.current.rotation.y = e.a;
  });
  useEffect(() => invalidate(), [but, invalidate]);
  const sa = m.suspendue === 'mystere' && m.reponse !== '+' ? 0 : SIGNES[m.suspendue];
  const sb = SIGNES[m.approchee];
  const l = Math.min(1.3, 0.22 + r.inter.F * 0.13);
  const cote = attire ? 1 : -1;
  return (
    <group position={[-0.7, 0, -0.35]}>
      <Statif h={3.6} bras={une('bras-inter', () => [[3.35, 1.25]])} position={[-1.2, 0, -0.45]} />
      <mesh position={[0, 2.62, -0.45]}>
        <cylinderGeometry args={[0.006, 0.006, 1.4, 6]} />
        <meshStandardMaterial color="#e9e4d6" />
      </mesh>
      <group position={[0, 0, -0.45]}>
        <group ref={tourne} position={[0, Y, 0]}>
          <Interactif nom="Baguette suspendue" rayon={0.2} halo={false} hauteurNom={0.5} actif={sel === 'etrier-fil'} onSelect={() => actions.voir('etrier-fil')}>
            <Baguette id={m.suspendue} l={DEMI * 2} />
            {/* étrier de fil métallique */}
            {[-0.16, 0.16].map((x) => (
              <mesh key={x} position={[x, 0.17, 0]} rotation={[0, Math.PI / 2, 0]} material={inox()}>
                <torusGeometry args={[0.2, 0.012, 8, 40]} />
              </mesh>
            ))}
            <mesh position={[0, 0.37, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()}>
              <cylinderGeometry args={[0.012, 0.012, 0.34, 8]} />
            </mesh>
          </Interactif>
          {loupe && <Signes s={sa} />}
          {vecteurs && <VecteurForce de={[DEMI - 0.1, 0, 0]} d={une(`fa${cote}`, () => [0, 0, cote])} l={l} couleur="#e8590c" nom="F" valeur={`${fr(r.inter.F, 2)} mN`} cote={0.25} dy={attire ? 0.75 : 0.2} r={0.026} />}
        </group>
      </group>
      {/* baguette approchée, sur son support qui glisse */}
      <Glisser plan={une('plan-inter', () => planHorizontal(Y))} position={[0, 0, 0]} onGlisse={(p) => actions.regler({ distance: (p.z + 0.35 + 0.45) * 10 })} onTouche={() => actions.voir('etrier-fil')} curseur="ns-resize">
        <group position={[2.0, 0, -0.45 + d]}>
          <mesh position={[0.95, 0.06, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.12, 0.42]} />
            <meshStandardMaterial color="#3b424c" roughness={0.45} metalness={0.4} />
          </mesh>
          <mesh position={[0.95, Y / 2, 0]} material={inox()} castShadow>
            <cylinderGeometry args={[0.04, 0.04, Y, 16]} />
          </mesh>
          <mesh position={[0.95, Y, 0]} material={plastiqueNoir()} castShadow>
            <boxGeometry args={[0.4, 0.26, 0.26]} />
          </mesh>
          <group position={[0.35, Y, 0]} rotation={[0, Math.PI, 0]}>
            <Baguette id={m.approchee} l={DEMI * 2} />
            {loupe && <Signes s={sb} />}
          </group>
          {vecteurs && <VecteurForce de={[-0.85, Y, 0]} d={une(`fb${cote}`, () => [0, 0, -cote])} l={l} couleur="#1f6fe0" r={0.026} />}
        </group>
      </Glisser>
    </group>
  );
}
