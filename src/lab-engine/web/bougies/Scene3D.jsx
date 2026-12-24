'use client';
// Fabrique de bougies : moules transparents, cire, emballage qui se déplie et fil chaud.
// Dimensions du modèle en centimètres ; le groupe est mis à l'échelle (10 cm par unité).
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { SOLIDES } from '@/lab-engine/models/bougies/modele';
import { useSuivi } from '../cadre/pieces';
import { Glisser, planVertical } from '../commun/Glisser';
import { matBois } from '../commun/marche';
import { Trait, une } from '../commun/mesures';
import { Etiquette, Interactif, Laboratoire, SceneSVT } from '../svt3d/Ambiance';
import { fondre } from '../svt3d/village';

export const CIRES = { cone: '#dd9a24', carree: '#c4513c', hexa: '#3f8f86' };
const E = 0.1;
const Lettre = ({ p, children, v = 'fg-mesure' }) => <Etiquette position={p} variante={v}>{children}</Etiquette>;
/** Tronc (ou solide entier si rh = 0) posé sur y = 0 ; une face de la pyramide regarde vers +x. */
function troncon(n, rb, rh, h, ouvert = false) {
  let g = new THREE.CylinderGeometry(rh, rb, h, n || 96, 1, ouvert).translate(0, h / 2, 0);
  if (n) {
    g.rotateY(n === 4 ? Math.PI / 4 : 0);
    g = g.toNonIndexed();
    g.computeVertexNormals();
  }
  return g;
}
const cire = (couleur, transparent) => une(`cire${couleur}${transparent}`, () => new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.35, sheen: 0.3, transparent, opacity: transparent ? 0.34 : 1, side: transparent ? THREE.DoubleSide : THREE.FrontSide, depthWrite: !transparent }));
const plastique = () => une('moule-clair', () => new THREE.MeshPhysicalMaterial({ color: '#e8f4fb', transparent: true, opacity: 0.24, roughness: 0.05, clearcoat: 1, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }));
const metal = (c = '#a9b0b7') => une(`metal${c}`, () => new THREE.MeshStandardMaterial({ color: c, metalness: 0.88, roughness: 0.28 }));
const clair = (c) => `#${new THREE.Color(c).lerp(new THREE.Color('#ffffff'), 0.45).getHexString()}`;
/** Arêtes du solide, en traits fins (pyramides seulement). */
function Aretes({ n, R, h, couleur = '#5a4526', r = 0.07 }) {
  if (!n) return null;
  const S = Array.from({ length: n }, (_, i) => { const t = ((2 * i + 1) * Math.PI) / n; return [R * Math.cos(t), 0, R * Math.sin(t)]; });
  return S.map((p, i) => (
    <group key={i}>
      <Trait a={p} b={S[(i + 1) % n]} r={r} couleur={couleur} lumineux={false} />
      <Trait a={p} b={[0, h, 0]} r={r} couleur={couleur} lumineux={false} />
    </group>
  ));
}
function Meche({ h }) {
  return (
    <mesh position={[0, h + 0.5, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.09, 1.3, 8]} />
      <meshStandardMaterial color="#f3ead6" roughness={0.9} />
    </mesh>
  );
}
// ——— Verser ———————————————————————————————————————————————————————————————————————————————————
function Verser({ m, r, actions, sel }) {
  const n = SOLIDES[m.solide].cotes;
  const { h } = m;
  const bas = h + 2.4; // hauteur de la pointe
  const [pointe, droit, plein] = useMemo(() => [troncon(n, 0.0001, r.R, h, true), troncon(n, r.R * 1.02, r.R * 1.02, h, true), troncon(n, r.R, r.R, 1)], [n, r.R, h]);
  const cone = useMemo(() => troncon(n, 0.0001, r.R, h), [n, r.R, h]);
  const [haut, dedans, jet] = [useRef(), useRef(), useRef()];
  useSuivi(m.versees, (v) => {
    const f = v - Math.floor(v);
    const enCours = f > 0.004;
    const reste = v > 2.996 ? 0 : enCours ? 1 - f : 1;
    if (haut.current) { haut.current.visible = reste > 0.002; haut.current.scale.setScalar(Math.max(0.01, Math.cbrt(reste) * 0.985)); }
    const niveau = Math.max(0.0005, (v / 3) * h);
    if (dedans.current) { dedans.current.scale.set(1, niveau, 1); dedans.current.visible = v > 0.003; }
    if (jet.current) { jet.current.visible = enCours && f < 0.97; const l = bas - niveau; jet.current.scale.set(1, l, 1); jet.current.position.y = niveau + l / 2; }
  }, 1.5);
  const L = r.R + 3;
  return (
    <group>
      <Interactif nom="Moule droit" position={[0, 0, 0]} hauteurNom={h * 0.55} halo={false} actif={sel === 'moule-droit'} onSelect={() => actions.voir('moule-droit')}>
        <mesh geometry={droit} material={plastique()} renderOrder={3} />
        <mesh ref={dedans} geometry={plein} material={cire(CIRES[m.solide], false)} castShadow />
        <mesh position={[0, 0.06, 0]} geometry={useMemo(() => troncon(n, r.R * 1.08, r.R * 1.08, 0.14), [n, r.R])} material={metal()} receiveShadow />
        {n ? Array.from({ length: n }, (_, i) => { const t = ((2 * i + 1) * Math.PI) / n; return <Trait key={i} a={[r.R * 1.02 * Math.cos(t), 0, r.R * 1.02 * Math.sin(t)]} b={[r.R * 1.02 * Math.cos(t), h, r.R * 1.02 * Math.sin(t)]} r={0.06} couleur="#8fb4c9" lumineux={false} />; }) : (
          <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} material={metal('#c4d4de')}>
            <torusGeometry args={[r.R * 1.02, 0.09, 8, 72]} />
          </mesh>
        )}
      </Interactif>
      {[1, 2, 3].map((i) => (
        <group key={i}>
          <Trait a={[-r.R - 0.3, (h * i) / 3, r.R * 0.3]} b={[-r.R - 1.5, (h * i) / 3, r.R * 0.3]} r={0.07} couleur="#12233f" lumineux={false} />
          <Lettre p={[-r.R - 2.7, (h * i) / 3, r.R * 0.3]} v={m.versees >= i ? 'fg-aire' : 'fg-diagonale'}>{i === 3 ? 'plein' : `${i}/3`}</Lettre>
        </group>
      ))}
      <Interactif nom="Moule pointu" position={[0, bas, 0]} hauteurNom={h * 1.15} halo={false} actif={sel === 'moule-pointu'} onSelect={() => actions.verser()}>
        <mesh geometry={pointe} material={plastique()} renderOrder={4} />
        <group ref={haut}><mesh geometry={cone} material={cire(CIRES[m.solide], false)} castShadow /></group>
        <mesh position={[0, -0.25, 0]} material={metal('#d6a93a')} castShadow>
          <cylinderGeometry args={[0.32, 0.22, 0.7, 20]} />
        </mesh>
      </Interactif>
      <mesh ref={jet} material={cire(CIRES[m.solide], false)}>
        <cylinderGeometry args={[0.12, 0.09, 1, 10]} />
      </mesh>
      {/* Potence : socle, tige, anneau qui porte le moule pointu */}
      <mesh position={[L, 0.2, -r.R * 0.4]} material={metal('#4a5056')} castShadow receiveShadow><boxGeometry args={[4, 0.4, 5]} /></mesh>
      <mesh position={[L, (bas + h + 1) / 2, -r.R * 0.4]} material={metal()} castShadow><cylinderGeometry args={[0.28, 0.28, bas + h + 1, 18]} /></mesh>
      <mesh position={[(L + r.R * 0.62) / 2, bas + h * 0.7, -r.R * 0.2]} rotation={[0, 0.22, 0]} material={metal()} castShadow><boxGeometry args={[L - r.R * 0.62, 0.4, 0.5]} /></mesh>
      <mesh position={[0, bas + h * 0.7, 0]} rotation={[Math.PI / 2, 0, 0]} material={metal()} castShadow><torusGeometry args={[r.R * 0.74, 0.2, 10, 64]} /></mesh>
      <Lettre p={[-r.R - 2.4, bas + h * 0.75, 0]}>{`même base, même hauteur : ${fr(h)} cm`}</Lettre>
    </group>
  );
}
// ——— Mesurer ——————————————————————————————————————————————————————————————————————————————————
function Mesurer({ m, r, actions, sel }) {
  const n = SOLIDES[m.solide].cotes;
  const geo = useMemo(() => troncon(n, r.R, 0.0001, m.h), [n, r.R, m.h]);
  const x = r.r;
  const su = m.resolues.includes('laterale');
  const c = Math.min(1, x / 4);
  return (
    <group>
      <Interactif nom={SOLIDES[m.solide].nom} position={[0, 0, 0]} hauteurNom={m.h + 2.2} halo={false} actif={sel === 'moule-pointu'} onSelect={() => actions.voir('moule-pointu')}>
        <mesh geometry={geo} material={cire(CIRES[m.solide], true)} renderOrder={3} />
        <Aretes n={n} R={r.R} h={m.h} />
        {!n && <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r.R, 0.07, 8, 96]} /><meshStandardMaterial color="#5a4526" /></mesh>}
      </Interactif>
      <Trait a={[0, 0, 0]} b={[0, m.h, 0]} r={0.12} couleur="#2f7de0" />
      <Trait a={[0, 0.02, 0]} b={[x, 0.02, 0]} r={0.12} couleur="#1f9a55" />
      <Trait a={[x, 0, 0]} b={[0, m.h, 0]} r={0.12} couleur="#f07a1f" />
      <Trait a={[c, 0.05, 0]} b={[c, c, 0]} r={0.06} couleur="#12233f" />
      <Trait a={[0, c, 0]} b={[c, c, 0]} r={0.06} couleur="#12233f" />
      <Lettre p={[0, m.h + 1, 0]} v="fg-aire">S</Lettre>
      <Lettre p={[-0.9, -0.1, 1]} v="fg-aire">O</Lettre>
      <Lettre p={[x + 1, 0.3, 0.4]} v="fg-aire">{n ? 'I' : 'A'}</Lettre>
      <Lettre p={[-0.4, m.h * 0.42, 0]}>{`SO = ${fr(m.h)} cm`}</Lettre>
      <Lettre p={[x * 0.55, -0.7, 2]} v="fg-diagonale">{`O${n ? 'I' : 'A'} = ${fr(x)} cm`}</Lettre>
      <Lettre p={[x * 0.5 + 2.2, m.h * 0.58, 0]} v="fg-diagonale">{`S${n ? 'I' : 'A'} = ${su ? `${fr(r.laterale)} cm` : '?'}`}</Lettre>
      {n > 0 && <Lettre p={[0, 0, r.r + 1.6]}>{`côté ${m.base} cm`}</Lettre>}
    </group>
  );
}
// ——— Patron ——————————————————————————————————————————————————————————————————————————————————
const papier = () => une('papier-cire', () => new THREE.MeshPhysicalMaterial({ color: '#e7c069', metalness: 0.35, roughness: 0.42, clearcoat: 0.4, side: THREE.DoubleSide }));
function PatronCone({ m, r, onOffset }) {
  const [ns, na] = [6, 96];
  const g = r.laterale;
  const theta = (2 * Math.PI * m.base) / g;
  const geo = useMemo(() => {
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.BufferAttribute(new Float32Array((ns + 1) * (na + 1) * 3), 3));
    const idx = [];
    for (let i = 0; i < ns; i++) for (let j = 0; j < na; j++) { const k = i * (na + 1) + j; idx.push(k, k + na + 1, k + 1, k + 1, k + na + 1, k + na + 2); }
    b.setIndex(idx);
    return b;
  }, []);
  const disque = useRef();
  useSuivi(m.deplie ? 1 : 0, (t) => {
    const b0 = Math.asin(m.base / g);
    const b = b0 + (Math.PI / 2 - b0) * t;
    const ouverture = theta / Math.sin(b);
    const p = geo.attributes.position;
    for (let i = 0; i <= ns; i++) for (let j = 0; j <= na; j++) {
      const s = (g * i) / ns;
      const f = (j / na - 0.5) * ouverture;
      p.setXYZ(i * (na + 1) + j, s * Math.sin(b) * Math.sin(f), (g - s) * Math.cos(b) + 0.06, s * Math.sin(b) * Math.cos(f));
    }
    p.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    if (disque.current) disque.current.position.z = (g + m.base) * t;
    onOffset(t);
  }, 2);
  return (
    <>
      <mesh geometry={geo} material={papier()} castShadow receiveShadow />
      <mesh ref={disque} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={papier()} receiveShadow><circleGeometry args={[m.base, 72]} /></mesh>
    </>
  );
}
function PatronPyramide({ m, r, onOffset }) {
  const n = SOLIDES[m.solide].cotes;
  const faces = useRef([]);
  const [tri, fond] = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -m.base / 2, 0, 0, m.base / 2, r.laterale, 0, 0], 3));
    g.computeVertexNormals();
    return [g, troncon(n, r.R, r.R, 0.05)];
  }, [n, m.base, r.laterale, r.R]);
  useSuivi(m.deplie ? 1 : 0, (t) => {
    const plie = Math.PI - Math.atan2(m.h, r.r);
    faces.current.forEach((f) => { if (f) f.rotation.z = plie * (1 - t); });
    onOffset(t);
  }, 2);
  return (
    <>
      <mesh geometry={fond} material={papier()} receiveShadow castShadow />
      {Array.from({ length: n }, (_, i) => (
        <group key={i} rotation={[0, (2 * Math.PI * i) / n, 0]}>
          <group position={[r.r, 0.05, 0]} ref={(o) => { faces.current[i] = o; }}>
            <mesh geometry={tri} material={papier()} castShadow receiveShadow />
            <Trait a={[0, 0.02, -m.base / 2]} b={[0, 0.02, m.base / 2]} r={0.05} couleur="#7a5a1e" lumineux={false} />
            <Trait a={[0, 0.02, m.base / 2]} b={[r.laterale, 0.02, 0]} r={0.05} couleur="#7a5a1e" lumineux={false} />
            <Trait a={[0, 0.02, -m.base / 2]} b={[r.laterale, 0.02, 0]} r={0.05} couleur="#7a5a1e" lumineux={false} />
          </group>
        </group>
      ))}
    </>
  );
}
export const decalagePatron = (m, r) => (m.solide === 'cone' ? -(r.laterale + 2 * m.base - r.laterale * Math.max(0, -Math.cos((r.angle * Math.PI) / 360))) / 2 : 0);
function Patron({ m, r, actions, sel }) {
  const n = SOLIDES[m.solide].cotes;
  const g = useRef();
  const dz = decalagePatron(m, r);
  const onOffset = (t) => { if (g.current) g.current.position.z = dz * t; };
  const demi = (r.angle * Math.PI) / 360;
  const [su, aire] = [m.resolues.includes('angle'), m.resolues.includes('aire')];
  return (
    <group ref={g}>
      <Interactif nom="Feuille d’emballage" position={[0, 0, 0]} hauteurNom={m.deplie ? 2.4 : m.h + 2} halo={false} actif={sel === 'feuille-emballage'} onSelect={() => actions.deplier(!m.deplie)}>
        {n ? <PatronPyramide m={m} r={r} onOffset={onOffset} /> : <PatronCone key={`${m.base}-${m.h}`} m={m} r={r} onOffset={onOffset} />}
      </Interactif>
      {m.deplie && !n && (
        <>
          <Trait a={[0, 0.2, 0]} b={[r.laterale * Math.sin(demi), 0.2, r.laterale * Math.cos(demi)]} r={0.1} couleur="#f07a1f" />
          <Trait a={[0, 0.2, 0]} b={[-r.laterale * Math.sin(demi), 0.2, r.laterale * Math.cos(demi)]} r={0.1} couleur="#f07a1f" />
          <Trait a={[0, 0.2, r.laterale + m.base]} b={[m.base, 0.2, r.laterale + m.base]} r={0.1} couleur="#1f9a55" />
          <Lettre p={[0, 0.5, r.laterale * 0.4]} v="fg-aire">{su ? `${fr(r.angle, 1)}°` : 'angle : ?'}</Lettre>
          <Lettre p={[r.laterale * 0.6 * Math.sin(demi), 0.6, r.laterale * 0.6 * Math.cos(demi) - 1]} v="fg-diagonale">{`${fr(r.laterale)} cm`}</Lettre>
          <Lettre p={[m.base * 0.5, 0.5, r.laterale + m.base - 1]}>{`${m.base} cm`}</Lettre>
        </>
      )}
      {m.deplie && n > 0 && (
        <>
          <Trait a={[r.r, 0.2, 0]} b={[r.r + r.laterale, 0.2, 0]} r={0.1} couleur="#f07a1f" />
          <Lettre p={[r.r + r.laterale * 0.45, 0.6, 1]} v="fg-diagonale">{`${fr(r.laterale)} cm`}</Lettre>
          <Lettre p={[0, 0.5, r.r * 0.75]}>{`côté ${m.base} cm`}</Lettre>
        </>
      )}
      {aire && <Lettre p={[0, m.deplie ? 0.6 : m.h * 0.5, m.deplie ? -1 : r.r + 1]} v="fg-mesure">{`aire latérale ≈ ${fr(r.aireLaterale, 1)} cm²`}</Lettre>}
    </group>
  );
}
// ——— Couper ——————————————————————————————————————————————————————————————————————————————————
function Couper({ m, r, actions, sel }) {
  const n = SOLIDES[m.solide].cotes;
  const { h, k } = m;
  const yk = h * (1 - k);
  const [haut, tronc] = useMemo(() => [troncon(n, r.R * k, 0.0001, h * k), troncon(n, r.R, r.R * k, h * (1 - k))], [n, r.R, h, k]);
  const face = useMemo(() => troncon(n, r.R * k * 0.995, r.R * k * 0.995, 0.03), [n, r.R, k]);
  const [petit, archet] = [useRef(), useRef()];
  const dx = r.R * (1 + k) + 2;
  const [petitSu, troncSu] = [m.resolues.includes('petit'), m.resolues.includes('tronc')];
  useSuivi(m.coupee ? 1 : 0, (t) => {
    if (petit.current) petit.current.position.set(dx * t, yk * (1 - t) + 5 * Math.sin(Math.PI * t), 0);
    if (archet.current) archet.current.position.z = (r.R + 1.4) * (1 - 2 * Math.min(1, t * 1.6));
  }, 2.4);
  const plan = useMemo(() => planVertical(0), []);
  const c = CIRES[m.solide];
  const l = r.R + 2.2;
  return (
    <group position={[-dx / 2, 0, 0]}>
      <mesh geometry={tronc} material={cire(c, false)} castShadow receiveShadow />
      <mesh geometry={face} position={[0, yk, 0]} material={cire(clair(c), false)} />
      <group ref={petit} position={[0, yk, 0]}>
        <mesh geometry={haut} material={cire(c, false)} castShadow receiveShadow />
        <Meche h={h * k} />
        {m.coupee && <Lettre p={[r.R * k * 0.4, h * k + 2, 0]} v="fg-diagonale">{`petite bougie : ${petitSu ? `${fr(r.petitVolume, 1)} cm³` : '?'}`}</Lettre>}
      </group>
      <Interactif nom="Fil chaud" position={[0, 0, 0]} hauteurNom={yk + 3} halo={false} actif={sel === 'fil-chaud'} onSelect={() => actions.voir('fil-chaud')}>
        <Glisser plan={plan} onGlisse={(p) => actions.fil(1 - p.y / E / h)} onTouche={() => actions.voir('fil-chaud')} desactive={m.coupee}>
          <group position={[0, yk, 0]}>
            <group ref={archet}>
              <Trait a={[-l, 0, 0]} b={[l, 0, 0]} r={0.09} couleur="#ff5a1f" />
              {[-l, l].map((x) => <mesh key={x} position={[x, 0.6, 0]} material={metal('#4a5056')} castShadow><cylinderGeometry args={[0.2, 0.2, 2, 12]} /></mesh>)}
              {[-l, l].map((x) => <mesh key={`p${x}`} position={[x, 2.1, 0]} material={matBois('fonce')} castShadow><cylinderGeometry args={[0.42, 0.34, 1.5, 16]} /></mesh>)}
              <mesh visible={false}><boxGeometry args={[2 * l + 1, 3.4, 2]} /></mesh>
            </group>
          </group>
        </Glisser>
        {!m.coupee && (
          <mesh position={[0, yk, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}>
            <ringGeometry args={[r.R * k, r.R * k + 1.2, n || 64, 1, n === 4 ? Math.PI / 4 : 0]} />
            <meshBasicMaterial color="#ff8a3a" transparent opacity={0.45} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
          </mesh>
        )}
      </Interactif>
      <Trait a={[-r.R - 1.6, 0, 0]} b={[-r.R - 1.6, h, 0]} r={0.08} couleur="#2f7de0" />
      <Trait a={[-r.R - 0.9, yk, 0]} b={[-r.R - 0.9, h, 0]} r={0.08} couleur="#f07a1f" />
      <Lettre p={[-r.R - 2.6, h * 0.28, 0]}>{`SO = ${fr(h)} cm`}</Lettre>
      <Lettre p={[-r.R - 2.6, h - (h * k) / 2, 0]} v="fg-diagonale">{`SO′ = ${fr(h * k)} cm`}</Lettre>
      <Lettre p={[0, yk * 0.4, r.r + 0.6]} v="fg-aire">{`tronc : ${troncSu ? `${fr(r.tronc, 1)} cm³` : '?'}`}</Lettre>
    </group>
  );
}
/** Bougies finies, broc et bobine de mèche au fond de l'établi. */
function Decor() {
  const l = [[-13, -11, 0, 2.4, 6, CIRES.hexa], [-8.5, -13, 4, 2.8, 7, '#f0e6cf'], [14, -12, 0, 2, 8, CIRES.carree], [18.5, -10, 6, 2.2, 5, CIRES.cone], [-18, -13, 0, 2, 9, '#7a5ea8']];
  return (
    <>
      {l.map(([x, z, n, R, h, c], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh geometry={une(`deco${i}`, () => troncon(n, R, i === 1 || i === 4 ? R * 0.96 : 0.0001, h))} material={cire(c, false)} castShadow receiveShadow />
          <Meche h={h} />
        </group>
      ))}
      <mesh position={[23, 0, -13]} castShadow geometry={une('broc-cire', () => fondre([[new THREE.CylinderGeometry(2.6, 3.1, 7, 32, 1, true), '#b9c2c9', [0, 3.5, 0]], [new THREE.TorusGeometry(1.9, 0.3, 8, 20, Math.PI * 1.1), '#8d969e', [3.2, 3.6, 0], [0, 0, -Math.PI / 2 - 0.15]], [new THREE.CylinderGeometry(2.5, 2.5, 0.1, 32), '#e2a63a', [0, 6, 0]]]))}>
        <meshStandardMaterial vertexColors metalness={0.6} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-23.5, 0, -10]} castShadow geometry={une('bobine', () => fondre([[new THREE.CylinderGeometry(1.9, 1.9, 0.4, 24), '#a9743f', [0, 0.2, 0]], [new THREE.CylinderGeometry(1.9, 1.9, 0.4, 24), '#a9743f', [0, 3.6, 0]], [new THREE.CylinderGeometry(1.45, 1.45, 3, 24), '#f3ead6', [0, 1.9, 0]]]))}>
        <meshStandardMaterial vertexColors roughness={0.85} />
      </mesh>
    </>
  );
}
const TABLE = [9, 6.4];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const { mode, h, k, deplie, solide } = m;
  const { R, laterale } = r;
  const ouvert = mode === 'patron' && deplie;
  const cadrage = useMemo(() => (aspect) => {
    const a = Math.min(1, aspect);
    const voir = (l, haut) => Math.max(l / a, haut) * E * 1.42;
    if (mode === 'verser') { const d = voir(2 * R + 13, 2 * h + 9); return { position: [0, (h + 2) * E + d * 0.22, d], cible: [0.05, (h + 1) * E, 0] }; }
    if (mode === 'mesurer') { const d = voir(2 * R + 9, h + 9); return { position: [d * 0.12, h * 0.45 * E + d * 0.36, d * 0.95], cible: [0.05, h * 0.36 * E, 0] }; }
    if (mode === 'couper') { const d = voir(2 * R + 2 * R * k + 9, h + 9); return { position: [0, h * 0.4 * E + d * 0.38, d * 0.94], cible: [0, h * 0.3 * E, 0] }; }
    if (!ouvert) { const d = voir(2 * R + 10, h + 9); return { position: [0, h * 0.4 * E + d * 0.4, d * 0.92], cible: [0, h * 0.36 * E, 0] }; }
    const t = solide === 'cone' ? Math.max(2 * laterale, laterale + 2 * R) + 5 : 2 * (r.r + laterale) + 5;
    const d = voir(t, t);
    return { position: [0, d * 0.93, d * 0.52], cible: [0, 0, 0.1] };
  }, [mode, h, k, ouvert, solide, R, laterale, r.r]);
  return (
    <SceneSVT api={api} cadrage={cadrage} label={`Fabrique de bougies, ${SOLIDES[solide].nom}`} controles={{ min: 0.6, max: 16, polaire: 1.5 }} fov={40}>
      <Laboratoire table={TABLE} plateau="bois" soleil={[-0.5, 0.8, 0.5]} etendueOmbres={4} />
      <group scale={E}>
        {mode === 'verser' && <Verser m={m} r={r} actions={actions} sel={sel} />}
        {mode === 'mesurer' && <Mesurer m={m} r={r} actions={actions} sel={sel} />}
        {mode === 'patron' && <Patron m={m} r={r} actions={actions} sel={sel} />}
        {mode === 'couper' && <Couper m={m} r={r} actions={actions} sel={sel} />}
        {!ouvert && <Decor />}
      </group>
    </SceneSVT>
  );
}
