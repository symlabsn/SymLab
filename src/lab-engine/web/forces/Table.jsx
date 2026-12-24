'use client';
// Postes sur la table : objet suspendu ou posé, plaque tirée par deux fils, chariots en interaction.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COUPLES, DEMI, OBJETS, TROUS, place, pose, poulie, trou } from '@/lab-engine/models/forces/modele';
import { fr } from '@/lab-engine/core/atelier';
import { SacToile } from '../commun/boutique';
import { Glisser, planVertical } from '../commun/Glisser';
import { matBois } from '../commun/marche';
import { une } from '../commun/mesures';
import { BalanceElectronique, PLATEAU, Statif, inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Dynamometre, MasseMarquee } from '../poids/Instruments';
import { Etiquette, Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rocher } from '../svt3d/geometrie';
import { sol } from '../svt3d/textures';
import { TEINTES, VecteurForce } from './Vecteurs';

const tour = (p, n = 48) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n);
/** Valeur qui rejoint sa cible en douceur ; `poser(x)` applique la position. */
function useVers(but, poser, vitesse = 5) {
  const x = useRef(but);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  useEffect(() => {
    if (!anime) x.current = but;
    poser(x.current);
    invalidate();
  });
  useFrame((_, dt) => {
    const e = but - x.current;
    if (Math.abs(e) < 1e-4) return;
    x.current += e * Math.min(1, dt * vitesse);
    poser(x.current);
    invalidate();
  });
}

/* ---------- Objet suspendu ou posé ---------- */
const ecorcePasteque = () =>
  une('pasteque', () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#7fae4e';
    g.fillRect(0, 0, 512, 256);
    for (let k = 0; k < 11; k++)
      for (let y = 0; y < 256; y += 2) {
        const x = (k * 512) / 11 + 5 * Math.sin(y * 0.16 + k * 2) + 4 * Math.sin(y * 0.43 + k);
        const l = 15 + 6 * Math.sin(y * 0.31 + k * 5);
        g.fillStyle = 'rgba(24,66,28,.85)';
        g.fillRect(x - l / 2, y, l, 2);
      }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3 });
  });
const filet = () =>
  une('filet', () => {
    const pts = [];
    const R = 0.535;
    const P = (u, v) => new THREE.Vector3(R * Math.sin(v) * Math.cos(u), 0.52 - R * Math.cos(v), R * Math.sin(v) * Math.sin(u));
    for (let k = 0; k < 14; k++)
      for (const s of [1, -1]) for (let i = 0; i < 16; i++) {
        const f = (j) => P((k * 2 * Math.PI) / 14 + s * j * 0.11, 0.12 + (j / 16) * 2.45);
        pts.push(f(i), f(i + 1));
      }
    for (let k = 0; k < 14; k++) pts.push(P((k * 2 * Math.PI) / 14 + 1.76, 2.57), new THREE.Vector3(0, 1.32, 0));
    return new THREE.BufferGeometry().setFromPoints(pts);
  });
/** Chaque objet est posé en y = 0 ; son anneau est en y = ANSE, son centre de gravité en y = g. */
const ANSE = 1.32;
const CENTRE = { pasteque: 0.52, riz: 0.42, marmite: 0.36, pierre: 0.45 };
const Corde = ({ de, a = ANSE }) => (
  <mesh position={[0, (de + a) / 2, 0]}>
    <cylinderGeometry args={[0.014, 0.014, a - de, 8]} />
    <meshStandardMaterial color="#e9e2cd" roughness={0.9} />
  </mesh>
);
function Objet({ id }) {
  const pierre = useMemo(() => rocher(0.46, 21, { aplati: 0.9, detail: 3, rugosite: 0.24 }), []);
  const basalte = useMemo(() => sol('basalte'), []);
  if (id === 'pasteque')
    return (
      <>
        <mesh position={[0, 0.52, 0]} rotation={[0.25, 0.4, 0]} material={ecorcePasteque()} castShadow receiveShadow>
          <sphereGeometry args={[0.52, 48, 32]} />
        </mesh>
        <lineSegments geometry={filet()}>
          <lineBasicMaterial color="#f3e6c4" />
        </lineSegments>
      </>
    );
  if (id === 'riz')
    return (
      <>
        <SacToile texte="RIZ 4 kg" scale={2.35} />
        <Corde de={0.98} />
      </>
    );
  if (id === 'marmite')
    return (
      <>
        <mesh geometry={une('marmite', () => tour([[0, 0], [0.3, 0], [0.46, 0.08], [0.55, 0.26], [0.55, 0.42], [0.47, 0.56], [0.45, 0.62], [0.5, 0.66], [0.47, 0.67], [0.42, 0.63], [0.44, 0.56], [0.51, 0.42], [0.51, 0.26], [0.42, 0.1], [0, 0.05]], 64))} material={inox()} castShadow receiveShadow />
        <mesh geometry={une('couvercle', () => tour([[0.45, 0.66], [0.3, 0.74], [0.08, 0.78], [0.05, 0.8], [0.05, 0.84], [0.09, 0.86], [0.07, 0.9], [0, 0.9]], 64))} material={inox()} castShadow />
        <mesh position={[0, 0.62, 0]} material={inox()}>
          <torusGeometry args={[0.58, 0.018, 10, 60, Math.PI]} />
        </mesh>
        <Corde de={1.19} />
      </>
    );
  return (
    <>
      <mesh geometry={pierre} position={[0, 0.42, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...basalte} color="#b9b4aa" />
      </mesh>
      {[0, Math.PI / 2].map((a) => (
        <mesh key={a} position={[0, 0.43, 0]} rotation={[0, a, 0]}>
          <torusGeometry args={[0.46, 0.014, 8, 60]} />
          <meshStandardMaterial color="#e9e2cd" roughness={0.9} />
        </mesh>
      ))}
      <Corde de={0.88} />
    </>
  );
}
const DYNAMO = { id: 'd10', calibre: 50, pas: 1, chiffre: 10 };
/** Échelle des vecteurs : 1 unité de scène pour 20 N. */
const N = 1 / 20;
export function PosteSuspendre({ m, r, actions, sel, vecteurs }) {
  const a = r.appui;
  const bouge = useRef();
  const support = useRef();
  const leve = a.leve * 0.05;
  const h = PLATEAU + ANSE + 2.53 + 1.5 * (a.T / 50);
  useVers(leve, (x) => bouge.current && (bouge.current.position.y = PLATEAU + x));
  useVers(h + leve, (x) => support.current && (support.current.position.y = x));
  return (
    <>
      <Interactif nom="Balance graduée en newtons" position={[0, 0, 0]} rayon={0.3} halo={false} hauteurNom={0.75} actif={sel === 'balance-newtons'} onSelect={() => actions.voir('balance-newtons')}>
        <BalanceElectronique texte={fr(a.R)} unite="N" position={[0, 0, 0.12]} />
      </Interactif>
      <group ref={bouge}>
        <Interactif nom={OBJETS[m.objet].nom} rayon={0.62} halo={false} hauteurNom={0.6} actif={sel === 'objets-peser'} onSelect={() => actions.objetSuivant()}>
          <Objet id={m.objet} />
        </Interactif>
        {vecteurs && (
          <>
            <VecteurForce de={[0, CENTRE[m.objet], 0]} d={[0, -1, 0]} l={a.P * N} couleur={TEINTES.P} nom={m.objet === 'pierre' ? 'Poids' : 'Poids P'} valeur={m.objet === 'pierre' && a.R > 0 ? '' : `${fr(a.P)} N`} cote={-0.95} dy={0.2} bout={false} />
            <VecteurForce de={[0, ANSE, 0]} d={[0, 1, 0]} l={a.T * N} couleur={TEINTES.T} nom="Fil T" valeur={`${fr(a.T)} N`} cote={-0.85} />
            <VecteurForce de={[0.22, 0, 0]} d={[0, 1, 0]} l={a.R * N} couleur={TEINTES.R} nom="Plateau R" valeur={`${fr(a.R)} N`} cote={1.15} />
          </>
        )}
      </group>
      <Statif h={6.6} position={[-2.1, 0, -0.4]} socle={[1.5, 1.2]} />
      <Glisser plan={une('plan-support', () => planVertical(0))} onGlisse={(p) => actions.regler({ traction: ((p.y - PLATEAU - ANSE - 2.53) / 1.5) * 50 })} onTouche={() => actions.voir('dynamometre-50')} curseur="ns-resize">
        <group ref={support}>
          <mesh position={[-1.05, 0.09, -0.4]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 2.2, 16]} />
          </mesh>
          <mesh position={[-2.1, 0.09, -0.4]} castShadow>
            <boxGeometry args={[0.26, 0.3, 0.26]} />
            <meshStandardMaterial color="#8d2f2a" roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.09, -0.2]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
            <cylinderGeometry args={[0.03, 0.03, 0.44, 12]} />
          </mesh>
          <Dynamometre d={DYNAMO} f={a.T / 50} />
        </group>
      </Glisser>
    </>
  );
}

/* ---------- Plaque tirée par deux fils ---------- */
const K = 0.045;
const CY = 3.05;
const Z = 0.16;
const plaquePercee = () =>
  une('plaque-poly', () => {
    const [l, h] = [44 * K, 30 * K];
    const s = new THREE.Shape();
    const c = 0.08;
    s.moveTo(-l / 2 + c, -h / 2);
    s.lineTo(l / 2 - c, -h / 2);
    s.quadraticCurveTo(l / 2, -h / 2, l / 2, -h / 2 + c);
    s.lineTo(l / 2, h / 2 - c);
    s.quadraticCurveTo(l / 2, h / 2, l / 2 - c, h / 2);
    s.lineTo(-l / 2 + c, h / 2);
    s.quadraticCurveTo(-l / 2, h / 2, -l / 2, h / 2 - c);
    s.lineTo(-l / 2, -h / 2 + c);
    s.quadraticCurveTo(-l / 2, -h / 2, -l / 2 + c, -h / 2);
    for (const x of [-DEMI, DEMI]) for (const y of Object.values(TROUS)) {
      const t = new THREE.Path();
      t.absarc(x * K, y * K, 0.05, 0, Math.PI * 2, true);
      s.holes.push(t);
    }
    return new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 20 });
  });
/** Grain du polystyrène : petites billes serrées. */
const matPoly = () =>
  une('mat-poly', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#dfe6ec';
    g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) {
      const [x, y] = [(i + (j % 2) / 2) * 12.8, j * 12.8];
      const d = g.createRadialGradient(x - 2, y - 2, 1, x, y, 8);
      d.addColorStop(0, '#ffffff');
      d.addColorStop(1, 'rgba(236,241,245,0)');
      g.fillStyle = d;
      g.fillRect(x - 8, y - 8, 16, 16);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1.6, 1.6);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 });
  });
const HAUT = new THREE.Vector3(0, 1, 0);
function tendre(mesh, a, b) {
  if (!mesh) return;
  const v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], (b[2] ?? 0) - (a[2] ?? 0));
  const l = v.length();
  mesh.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ((a[2] ?? 0) + (b[2] ?? 0)) / 2);
  mesh.scale.set(1, l, 1);
  mesh.quaternion.setFromUnitVectors(HAUT, v.divideScalar(l || 1));
}
const S = ([x, y]) => [x * K, CY + y * K];
const RP = 0.17;
/** Centre de la poulie : le fil arrive en haut de la gorge, à la hauteur prévue par le modèle. */
const SP = (m, c) => {
  const [x, y] = S(poulie(m, c));
  return [x, y - RP];
};
export function PostePlaque({ m, r, actions, sel, vecteurs }) {
  const but = pose(m);
  const etat = useRef({ x: but.x, y: but.y, a: but.a, vx: 0, vy: 0, va: 0 });
  const plaque = useRef();
  const fils = useRef({});
  const pends = useRef({});
  const fleches = useRef();
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const poser = () => {
    const e = etat.current;
    if (!plaque.current) return;
    plaque.current.position.set(e.x * K, CY + e.y * K, Z);
    plaque.current.rotation.z = e.a;
    for (const c of ['gauche', 'droite']) {
      const s = c === 'gauche' ? -1 : 1;
      const A = S(place(e, trou(m, c)));
      const [px, py] = SP(m, c);
      // Le fil arrive en haut de la gorge, passe la poulie et pend de l'autre côté.
      const L = Math.hypot(A[0] - px, A[1] - py - RP);
      tendre(fils.current[c], [A[0], A[1], Z + 0.13], [px, py + RP, Z + 0.13]);
      const y = Math.min(py - 0.25, py - 2.5 + L - 0.62);
      tendre(fils.current[`${c}2`], [px + s * RP, py, Z + 0.13], [px + s * RP, y, Z + 0.13]);
      pends.current[c]?.position.set(px + s * RP, y - 0.14, Z + 0.13);
    }
    if (fleches.current) fleches.current.visible = !anime || Math.abs(e.x - but.x) + Math.abs(e.y - but.y) + 20 * Math.abs(e.a - but.a) < 2.5;
  };
  useEffect(() => {
    if (!anime) etat.current = { x: but.x, y: but.y, a: but.a, vx: 0, vy: 0, va: 0 };
    poser();
    invalidate();
  });
  useFrame((_, dt) => {
    const e = etat.current;
    const pas = Math.min(dt, 0.05) / 4;
    if (Math.abs(e.x - but.x) + Math.abs(e.y - but.y) + 20 * Math.abs(e.a - but.a) + Math.abs(e.vx) + Math.abs(e.vy) + 20 * Math.abs(e.va) < 0.02) return;
    for (let i = 0; i < 4; i++)
      for (const [q, v, k, f] of [['x', 'vx', 16, 6.5], ['y', 'vy', 26, 3.4], ['a', 'va', 30, 2.6]]) {
        e[v] += (-k * (e[q] - but[q]) - f * e[v]) * pas;
        e[q] += e[v] * pas;
      }
    poser();
    invalidate();
  });
  const AB = ['gauche', 'droite'].map((c) => {
    const A = S(place(but, trou(m, c)));
    const [px, py] = SP(m, c);
    return { c, A, d: [px - A[0], py + RP - A[1], 0], F: c === 'gauche' ? r.F1 : r.F2 };
  });
  return (
    <>
      {/* panneau de bois vertical sur deux pieds */}
      <mesh position={[0, CY, -0.12]} material={matBois('clair')} castShadow receiveShadow>
        <boxGeometry args={[6.1, 3.5, 0.12]} />
      </mesh>
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 0.7, -0.14]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[0.22, 1.4, 0.3]} />
        </mesh>
      ))}
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 0.06, 0]} material={matBois('fonce')} castShadow>
          <boxGeometry args={[0.3, 0.12, 1.6]} />
        </mesh>
      ))}
      {['gauche', 'droite'].map((c) => {
        const [px, py] = SP(m, c);
        const s = c === 'gauche' ? -1 : 1;
        return (
          <group key={c}>
            <Glisser plan={une('plan-poulie', () => planVertical(Z))} position={[px, py, 0]} onGlisse={(p) => actions.regler({ poulie: Math.round((s * 2 * (p.y - CY)) / K / 5) * 5 })} onTouche={() => actions.voir('poulies-masses')} curseur="ns-resize">
              <mesh position={[0, 0, Z + 0.02]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow>
                <cylinderGeometry args={[0.04, 0.04, 0.42, 14]} />
              </mesh>
              <mesh position={[0, 0, Z + 0.13]} castShadow>
                <torusGeometry args={[RP - 0.02, 0.035, 12, 40]} />
                <meshStandardMaterial color="#2f5fa8" roughness={0.4} metalness={0.2} />
              </mesh>
              <mesh position={[0, 0, Z + 0.13]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[RP - 0.03, RP - 0.03, 0.04, 36]} />
                <meshStandardMaterial color="#e6ebf2" roughness={0.45} />
              </mesh>
            </Glisser>
            <group ref={(g) => (pends.current[c] = g)}>
              <Interactif nom="Masse marquée" rayon={0.3} halo={false} hauteurNom={0.35} actif={sel === 'poulies-masses'} onSelect={() => actions.masseSuivante(c)}>
                <PileMasses g={m.masses[c]} />
              </Interactif>
            </group>
          </group>
        );
      })}
      {['gauche', 'gauche2', 'droite', 'droite2'].map((c) => (
        <mesh key={c} ref={(x) => (fils.current[c] = x)}>
          <cylinderGeometry args={[0.012, 0.012, 1, 8]} />
          <meshStandardMaterial color="#c9253a" roughness={0.7} />
        </mesh>
      ))}
      <group ref={plaque}>
        <Interactif nom="Plaque de polystyrène" rayon={0.3} halo={false} hauteurNom={0.9} actif={sel === 'plaque-polystyrene'} onSelect={() => (m.lachee ? actions.tenir() : actions.lacher())}>
          <mesh geometry={plaquePercee()} material={matPoly()} castShadow receiveShadow />
        </Interactif>
        {['gauche', 'droite'].flatMap((c) =>
          Object.entries(TROUS).map(([t, y]) => (
            <mesh
              key={c + t}
              position={[(c === 'gauche' ? -DEMI : DEMI) * K, y * K, 0.12]}
              rotation={[Math.PI / 2, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                actions.trou(c, t);
              }}
            >
              <cylinderGeometry args={[0.095, 0.095, 0.03, 24]} />
              <meshStandardMaterial color={m.trous[c] === t ? '#c9253a' : '#8ea2b5'} roughness={0.5} />
            </mesh>
          )),
        )}
        {!m.lachee && <Pinces />}
      </group>
      {/* droite qui passe par les deux poulies : elle montre l'alignement final */}
      {vecteurs && (
        <group ref={fleches}>
          {AB.map(({ c, A, d, F }) => (
            <VecteurForce key={c} de={[A[0], A[1], Z + 0.16]} d={d} l={F * 0.75} couleur={c === 'gauche' ? TEINTES.T : TEINTES.F} nom={c === 'gauche' ? 'F₁' : 'F₂'} valeur={`${fr(F, 1)} N`} cote={0} dy={0.24} bout={false} />
          ))}
        </group>
      )}
    </>
  );
}
function PileMasses({ g }) {
  // Décomposition en masses de laboratoire, la plus grosse en haut.
  const l = [];
  let q = g;
  for (const x of [200, 100, 50]) while (q >= x) {
    l.push(x);
    q -= x;
  }
  let y = 0;
  return l.map((x, i) => {
    const el = (
      <group key={i} position={[0, y, 0]}>
        <MasseMarquee g={x} crochet={i === 0} />
      </group>
    );
    y -= { 200: 0.29, 100: 0.24, 50: 0.2 }[x];
    return el;
  });
}
/** Deux pinces qui tiennent la plaque tant qu'on ne l'a pas lâchée. */
function Pinces() {
  return [-0.32, 0.32].map((x) => (
    <group key={x} position={[x, 0.72, 0.05]}>
      <mesh castShadow>
        <boxGeometry args={[0.2, 0.3, 0.26]} />
        <meshStandardMaterial color="#d99a1c" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.2, -0.05]} rotation={[0.5, 0, 0]} material={plastiqueNoir()}>
        <boxGeometry args={[0.14, 0.24, 0.05]} />
      </mesh>
    </group>
  ));
}

/* ---------- Interaction entre deux chariots ---------- */
const YC = 0.62;
function Capteur({ s, texte }) {
  const t = useToile(
    (g, l, h) => {
      g.fillStyle = '#0d1a14';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#7dff9a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.55}px ui-monospace, monospace`;
      g.fillText(texte, l / 2, h * 0.54);
    },
    texte,
    384,
    150,
  );
  return (
    <group>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.82, 0.75]} />
        <meshStandardMaterial color="#e6e8ec" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.62, 0.377]}>
        <planeGeometry args={[0.8, 0.32]} />
        <meshBasicMaterial map={t} toneMapped={false} />
      </mesh>
      <mesh position={[s * 0.6, YC, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.4, 14]} />
      </mesh>
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.62, 24]} />
        </mesh>
      ))}
    </group>
  );
}
/** Barreau aimanté : pôle Nord rouge, pôle Sud bleu. `nord` : côté du pôle Nord (−1 ou 1). */
function Aimant({ nord }) {
  return [-1, 1].map((c) => (
    <mesh key={c} position={[c * 0.3, 0, 0]} castShadow>
      <boxGeometry args={[0.6, 0.3, 0.3]} />
      <meshPhysicalMaterial color={c === nord ? '#d2281e' : '#2f5fd0'} roughness={0.35} clearcoat={0.5} />
    </mesh>
  ));
}
const Lettre = ({ x, t }) => {
  const map = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.font = `800 ${h * 0.85}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(t, l / 2, h * 0.54);
    },
    t,
    64,
    64,
  );
  return (
    <mesh position={[x, 0, 0.152]}>
      <planeGeometry args={[0.2, 0.2]} />
      <meshBasicMaterial map={map} transparent />
    </mesh>
  );
};
class Spirale extends THREE.Curve {
  getPoint(t, p = new THREE.Vector3()) {
    const a = t * 9 * Math.PI * 2;
    return p.set(t, Math.cos(a) * 0.17, Math.sin(a) * 0.17);
  }
}
const CM = 0.16;
export function PosteAimants({ m, r, actions, sel, vecteurs }) {
  const s = COUPLES[m.couple].sens;
  const e = (m.distance * CM) / 2;
  const [g, d] = [-e, e];
  const ressort = m.couple === 'ressort';
  const L = Math.min(m.distance, 8) * CM;
  const l = Math.max(0.22, r.F * 0.9);
  const texte = `${fr(r.F, 2)} N`;
  const regle = useToile(
    (c, w, h) => {
      c.fillStyle = '#f5e7bf';
      c.fillRect(0, 0, w, h);
      c.fillStyle = c.strokeStyle = '#16203a';
      for (let k = 0; k <= 24; k++) {
        const x = (k / 24) * w;
        c.lineWidth = k % 2 ? 2 : 4;
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, h * (k % 2 ? 0.28 : 0.45));
        c.stroke();
        if (k % 2 === 0) {
          c.font = `700 ${h * 0.42}px system-ui`;
          c.textAlign = 'center';
          c.fillText(String(Math.abs(k - 12)), x, h * 0.92);
        }
      }
    },
    'regle-aimants',
    1536,
    96,
  );
  return (
    <>
      {/* rail d'aluminium et règle dont le zéro est au milieu */}
      <mesh position={[0, 0.02, 0]} material={inox()} receiveShadow castShadow>
        <boxGeometry args={[8.2, 0.05, 0.9]} />
      </mesh>
      <mesh position={[0, 0.05, 0.78]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24 * CM, 0.3]} />
        <meshStandardMaterial map={regle} roughness={0.7} />
      </mesh>
      {[[g, 1], [d, -1]].map(([x, c]) => (
        <Glisser key={c} plan={une('plan-chariot', () => planVertical(0))} onGlisse={(p) => actions.regler({ distance: (2 * Math.abs(p.x)) / CM })} onTouche={() => actions.voir('capteurs-force')} curseur="ew-resize">
          <group position={[x - c * 2, 0.045, 0]}>
            <Interactif nom="Capteur de force" rayon={0.3} halo={false} hauteurNom={1.25} actif={sel === 'capteurs-force'}>
              <Capteur s={c} texte={texte} />
            </Interactif>
          </group>
          <group position={[x, YC + 0.045, 0]}>
            {ressort ? (
              <mesh position={[-c * 0.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.32, 0.32, 1.2, 36]} />
                <meshStandardMaterial color={c > 0 ? '#2f7d74' : '#b9773f'} roughness={0.5} />
              </mesh>
            ) : m.couple === 'bille' && c < 0 ? (
              <>
                <mesh position={[0.34, 0, 0]} castShadow>
                  <sphereGeometry args={[0.34, 48, 32]} />
                  <meshStandardMaterial color="#dfe4ea" metalness={1} roughness={0.12} />
                </mesh>
                <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={inox()}>
                  <cylinderGeometry args={[0.05, 0.05, 0.62, 14]} />
                </mesh>
              </>
            ) : (
              <group position={[-c * 0.6, 0, 0]}>
                {/* aimant de gauche : pôle Nord vers la droite ; celui de droite dépend du couple */}
                <Aimant nord={c > 0 ? 1 : m.couple === 'identiques' ? -1 : 1} />
                <Lettre x={0.3} t={c > 0 || m.couple !== 'identiques' ? 'N' : 'S'} />
                <Lettre x={-0.3} t={c > 0 || m.couple !== 'identiques' ? 'S' : 'N'} />
              </group>
            )}
          </group>
        </Glisser>
      ))}
      {ressort && (
        <mesh position={[-L / 2, YC + 0.045, 0]} scale={[L, 1, 1]} material={inox()} castShadow>
          <tubeGeometry args={[une('spirale', () => new Spirale()), 260, 0.022, 8]} />
        </mesh>
      )}
      {vecteurs && r.F > 0 && (
        <>
          <VecteurForce de={[g - 0.3, YC + 0.42, 0.2]} d={[s, 0, 0]} l={l} couleur={TEINTES.T} />
          <VecteurForce de={[d + 0.3, YC + 0.42, 0.2]} d={[-s, 0, 0]} l={l} couleur={TEINTES.F} />
        </>
      )}
      {vecteurs && r.F > 0 && <Noms g={g} d={d} texte={texte} />}
    </>
  );
}
function Noms({ g, d, texte }) {
  return (
    <>
      <Etiquette position={[Math.min(g - 1.1, -1.5), YC + 0.95, 0]} variante="fg-mesure">{`F₁ = ${texte}`}</Etiquette>
      <Etiquette position={[Math.max(d + 1.1, 1.5), YC + 0.95, 0]} variante="fg-mesure">{`F₂ = ${texte}`}</Etiquette>
    </>
  );
}
