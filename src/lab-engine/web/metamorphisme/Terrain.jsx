'use client';
// Tranche de croûte : sous une chaîne de montagnes (métamorphisme général) ou autour d'un granite (contact).
// La matière de chaque couche est calculée dans la masse ; l'érosion fait remonter les roches profondes.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ROCHES, ZONES, temperatureContact } from '@/lab-engine/models/metamorphisme/modele';
import { useAnime } from '../figures/Objets3D';
import { Ecriteau } from '../paillasse/appareils';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { Corps, matDessus, paysage } from '../svt3d/coupe';
import { ASPECTS, materiauRoche } from '../svt3d/roche-solide';
import { prises } from './noms';

const [X0, X1, Z] = [-2.75, 1.95, 0.95];
const XS = -0.4;
const SOL = 2.62;
const LARG = X1 - X0;
/** Creuse un trait d'union : loin du forage, les limites ondulent ; au forage, elles sont à la valeur du modèle. */
const ecart = (x) => 1 - Math.exp(-(((x - XS) / 0.35) ** 2));
const enX = (u) => X0 + LARG * u;

function useMatieres(liste) {
  const l = useMemo(() => liste.map(([id, o = {}, echelle = 1]) => { const r = materiauRoche({ ...ASPECTS[id], ...o }, { echelle }); return r; }), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => l.forEach((r) => r.mat.dispose()), [l]);
  return l;
}
/** Ligne d'égale température, avec son étiquette collée sur la tranche. */
function Isotherme({ T, y, couleur }) {
  const tex = useToile((g, l, h) => { g.clearRect(0, 0, l, h); g.fillStyle = 'rgba(14,22,38,.82)'; g.beginPath(); g.roundRect(4, 4, l - 8, h - 8, 26); g.fill(); g.fillStyle = couleur; g.font = `800 ${h * 0.6}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${T} °C`, l / 2, h * 0.54); }, `${T}${couleur}`, 256, 88);
  return (
    <group position={[0, y, Z + 0.012]}>
      {Array.from({ length: 32 }, (_, i) => <mesh key={i} position={[X0 + ((i + 0.5) / 32) * LARG, 0, 0]}><planeGeometry args={[(LARG / 32) * 0.62, 0.016]} /><meshBasicMaterial color={couleur} toneMapped={false} /></mesh>)}
      <mesh position={[X1 - 0.3, 0, 0.006]}><planeGeometry args={[0.44, 0.15]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>
    </group>
  );
}
/** Acacias minuscules, pour l'échelle. */
function Arbres({ hauteur, cle, n = 70 }) {
  const [a, b] = [useRef(), useRef()];
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(12); return Array.from({ length: n }, () => [X0 + 0.08 + r() * (LARG - 0.16), (r() - 0.5) * 2 * (Z - 0.08), 0.7 + 0.6 * r()]); }, [n]);
  const vu = useRef(null);
  useAnime(() => { const k = cle(); if (vu.current === k) return; vu.current = k; l.forEach(([x, z, s], i) => { const y = hauteur(x, z); const ok = y - SOL < 0.2 && Math.abs(x - XS) > 0.14; o.position.set(x, y + 0.025 * s, z); o.scale.setScalar(ok ? s : 1e-4); o.updateMatrix(); a.current.setMatrixAt(i, o.matrix); o.position.y = y + 0.055 * s; o.updateMatrix(); b.current.setMatrixAt(i, o.matrix); }); a.current.instanceMatrix.needsUpdate = b.current.instanceMatrix.needsUpdate = true; });
  return <><instancedMesh ref={a} args={[undefined, undefined, n]} frustumCulled={false} raycast={() => null}><cylinderGeometry args={[0.003, 0.005, 0.05, 6]} /><meshStandardMaterial color="#5b4630" /></instancedMesh><instancedMesh ref={b} args={[undefined, undefined, n]} frustumCulled={false} castShadow raycast={() => null}><sphereGeometry args={[0.03, 10, 6, 0, 6.3, 0, 1.6]} /><meshStandardMaterial color="#4c6d2c" roughness={0.95} /></instancedMesh></>;
}
/** Derrick, tige et couronne : la pointe est à la hauteur `y()`. */
function Forage({ sol, pointe, actions, sel }) {
  const prise = prises(actions, sel);
  const [tour, tige, bout] = [useRef(), useRef(), useRef()];
  useAnime((t) => { const [s, y] = [sol(), pointe()]; tour.current.position.y = s; const h = Math.max(0.02, s + 0.5 - y); tige.current.position.y = y + h / 2; tige.current.scale.y = h; bout.current.position.y = y; bout.current.rotation.y = t * 3; });
  return (
    <Interactif {...prise('carotteuse', { hauteurNom: SOL + 1.2 })} position={[XS, 0, Z + 0.05]}>
      <group ref={tour}>{[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2 + Math.PI / 4; return <mesh key={i} position={[Math.cos(a) * 0.09, 0.3, Math.sin(a) * 0.09]} rotation={[Math.sin(a) * -0.2, 0, Math.cos(a) * 0.2]} castShadow><cylinderGeometry args={[0.011, 0.014, 0.62, 8]} /><meshStandardMaterial color="#d8372a" roughness={0.45} /></mesh>; })}{[0.08, 0.26, 0.44].map((y, i) => <mesh key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}><ringGeometry args={[0.155 - i * 0.035, 0.172 - i * 0.035, 4]} /><meshStandardMaterial color="#d8372a" side={THREE.DoubleSide} /></mesh>)}<mesh position={[0, 0.6, 0]}><boxGeometry args={[0.09, 0.05, 0.09]} /><meshStandardMaterial color="#f2f2ee" /></mesh></group>
      <mesh ref={tige} material={inox()}><cylinderGeometry args={[0.02, 0.02, 1, 16]} /></mesh>
      <group ref={bout}><mesh><cylinderGeometry args={[0.042, 0.036, 0.11, 20]} /><meshStandardMaterial color="#ffd23c" emissive="#ff9a00" emissiveIntensity={0.7} roughness={0.35} /></mesh>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[Math.cos(i * 1.57) * 0.034, -0.06, Math.sin(i * 1.57) * 0.034]}><coneGeometry args={[0.012, 0.03, 8]} /><meshStandardMaterial color="#30343a" /></mesh>)}</group>
      <mesh position={[0, 0, 0]} visible={false}><boxGeometry args={[0.2, 6, 0.1]} /></mesh>
    </Interactif>
  );
}
/** Carotte remontée, debout sur son socle, coupée net pour montrer l'intérieur. */
function Carotte({ id, chaud }) {
  const r = useMemo(() => materiauRoche(ASPECTS[id], { echelle: 1.9 }), [id]);
  useEffect(() => () => r.mat.dispose(), [r]);
  const ref = useRef(); const u = useRef(0);
  useEffect(() => { u.current = 0; }, [id]);
  useAnime((t, dt) => { u.current = Math.min(1, u.current + (dt >= 1 ? 1 : dt * 1.6)); ref.current.position.y = 0.2 + 0.5 * (1 - u.current) ** 2; ref.current.rotation.y = 0.4 + 0.25 * Math.sin(t * 0.35); r.chauffer(chaud ? 0.12 + 0.05 * Math.sin(t * 2) : 0); });
  return (
    <group>
      <mesh position={[0, 0.06, 0]} material={plastiqueNoir()} castShadow><cylinderGeometry args={[0.42, 0.46, 0.12, 48]} /></mesh>
      <mesh position={[0, 0.15, 0]} material={inox()} castShadow><cylinderGeometry args={[0.33, 0.36, 0.08, 48]} /></mesh>
      <group ref={ref}><mesh position={[0, 0.72, 0]} material={r.mat} castShadow receiveShadow><cylinderGeometry args={[0.27, 0.27, 1.44, 56, 24]} /></mesh></group>
    </group>
  );
}

// ——— Montagne : 1 unité = 10 km, en hauteur comme en largeur
const KM = 10;
const LIM = [[200, '#ffe27a'], [400, '#ffb03c'], [600, '#ff7a2e'], [750, '#ff3f22']].map(([T, c]) => [T, (T - 15) / 30 / KM, c]);
const FOND = 0;
function Montagne({ m, actions, sel }) {
  const e = useRef(m.erosion); const z = useRef(m.profondeur);
  useAnime((t, dt) => { const k = dt >= 1 ? 1 : 1 - Math.exp(-dt * 3.2); e.current += (m.erosion - e.current) * k; z.current += (m.profondeur - z.current) * k; if (Math.abs(e.current - m.erosion) < 0.01) e.current = m.erosion; });
  const cle = () => Math.round(e.current * 200);
  // Relief : haute chaîne au départ, plateau usé à la fin. Au forage, l'altitude du sol est la référence des profondeurs.
  const topo = (x, zz = 0) => { const k = Math.max(0.03, 1 - e.current / 20) ** 1.3; const a = Math.exp(-(((x + 0.35) / 1.25) ** 2)); const c = 1 - Math.abs(fbm2(x * 1.7 + 4, zz * 1.7 + 2, { octaves: 5 })) * 1.7; return SOL + ecart(x) * k * a * (0.2 + 0.62 * Math.max(0, c)) + 0.02 * k * fbm2(x * 6, zz * 6); };
  const limite = (i, x) => SOL - LIM[i][1] + e.current / KM + ecart(x) * (0.05 * Math.sin(x * 3.1 + i) + 0.09 * fbm2(x * 1.3, i * 5 + 1, { octaves: 3 }));
  const couche = (i) => (u, p) => {
    const x = enX(u); const t = topo(x, Z);
    let h = i === 0 ? t : Math.min(t, limite(i - 1, x)); let b = i === 4 ? FOND : Math.min(t, limite(i, x));
    b = Math.max(FOND, b); h = Math.max(b, h);
    if (h - b < 0.004) { h = b = Math.min(h, t - 0.05); }
    p[0] = p[2] = x; p[1] = h; p[3] = b; p[4] = x;
  };
  const mats = useMatieres([['argile', { pli: 0.16, feuillet: 0.8 }, 1.9], ['ardoise', { pli: 0.17, feuillet: 0.8 }, 1.9], ['micaschiste', { pli: 0.22 }, 2.1], ['gneiss', { pli: 0.27 }, 2], ['migmatite', { pli: 0.42 }, 2]]);
  useAnime((t) => { mats.forEach((r) => r.monter(e.current / KM)); const k = Math.max(0, 1 - e.current / 4); mats[4].chauffer(k * (0.5 + 0.06 * Math.sin(t * 1.3))); mats[3].chauffer(0.05 * k); });
  const relief = (s, zz, x, y) => { const t = topo(x, Z); return t - y < 0.003 ? topo(x, zz) - t : 0; };
  const teinte = (s, zz, y, c) => paysage(s, zz, y, SOL - 0.09, c, 0.62);
  const noms = ['roches sédimentaires', 'épizone : ardoise', 'mésozone : micaschiste', 'catazone : gneiss', m.erosion > 3 ? 'ancien début de fusion : migmatite' : 'début de fusion'];
  const milieu = (i) => { const h = i === 0 ? SOL : Math.min(SOL, limite(i - 1, -2.1)); const b = i === 4 ? FOND : Math.max(FOND, limite(i, -2.1)); return [(h + b) / 2, h - b]; };
  const e0 = m.erosion / KM;
  return (
    <>
      {mats.map((r, i) => <Corps key={i} profil={couche(i)} cle={cle} face={r.mat} dessus={matDessus()} relief={relief} teinte={teinte} z={[-Z, Z]} nu={200} nz={26} nv={6} />)}
      <Arbres hauteur={(x, zz) => topo(x, zz)} cle={cle} />
      {LIM.map(([T, d, c]) => <Isotherme key={T} T={T} y={SOL - d} couleur={c} />)}
      <Forage sol={() => topo(XS, Z)} pointe={() => SOL - z.current / KM} actions={actions} sel={sel} />
      {noms.map((n, i) => { const [y, h] = [milieu(i)[0], milieu(i)[1]]; const h2 = i === 0 ? Math.max(0, LIM[0][1] - e0) : i < 4 ? Math.min(SOL, SOL - LIM[i - 1][1] + e0) - Math.max(0, SOL - LIM[i][1] + e0) : 1; return h > 0.16 && h2 > 0.16 ? <Etiquette key={n} position={[-1.75, Math.max(0.12, y), Z + 0.05]}>{n}</Etiquette> : null; })}
    </>
  );
}

// ——— Granite : 1 unité = 2,4 km
const KMG = 2.4;
const [YC, AX, BY] = [-0.55, 1.05, SOL - 5 / KMG + 0.55];
/** Distance (km) où la température de contact descend à T. */
const portee = (T) => { let d = 0; while (d < 4 && temperatureContact(d) >= T) d += 0.01; return d; };
const AUREOLES = { argile: [['corneenne', portee(400)], ['schiste-tachete', portee(250)]], gres: [['quartzite', portee(300)]], calcaire: [['marbre', portee(300)]] };
function Intrusion({ m, actions, sel }) {
  const z = useRef(m.distance);
  useAnime((t, dt) => { z.current += (m.distance - z.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 3.2)); });
  const dome = (x, d) => { const [a, b] = [AX + d / KMG, BY + d / KMG]; const q = 1 - ((x - XS) / a) ** 2; return q <= 0 ? FOND : Math.max(FOND, YC + b * Math.sqrt(q)); };
  const topo = (x, zz = 0) => SOL + 0.05 * fbm2(x * 1.2 + 3, zz * 1.2, { octaves: 4 }) * ecart(x);
  const au = AUREOLES[m.encaissante];
  const bornes = [0, ...au.map(([, d]) => d)];
  const couche = (bas, haut) => (u, p) => { const x = enX(u); const b = bas === null ? FOND : dome(x, bas); let h = haut === null ? topo(x, Z) : dome(x, haut); if (h - b < 0.004) h = b; p[0] = p[2] = x; p[1] = h; p[3] = b; p[4] = x; };
  return (
    <>
      <Lits key={m.encaissante} ids={['granite', ...au.map(([k]) => k), m.encaissante]} bornes={bornes} couche={couche} topo={topo} />
      <Arbres hauteur={topo} cle={() => 1} />
      <Forage sol={() => topo(XS, Z)} pointe={() => SOL - 5 / KMG + z.current / KMG} actions={actions} sel={sel} />
      <Etiquette position={[XS, 0.18, Z + 0.05]}>granite, mis en place à 5 km de profondeur</Etiquette>
      {au.map(([k, d], i) => { const x = XS + (i ? -0.85 : 0.5); return <Etiquette key={k} position={[x, (dome(x, d) + dome(x, i ? au[i - 1][1] : 0)) / 2, Z + 0.05]}>{ROCHES[k].nom.toLowerCase()}</Etiquette>; })}
      <Etiquette position={[-2.0, 2.05, Z + 0.05]}>{`${ROCHES[m.encaissante].nom.toLowerCase()}, intact`.replace('argile compacte, intact', 'argile compacte, intacte')}</Etiquette>
    </>
  );
}
function Lits({ ids, bornes, couche, topo }) {
  const mats = useMatieres(ids.map((k) => [k, k === 'argile' || k === 'calcaire' || k === 'schiste-tachete' ? { feuillet: 0.7, pli: 0.03 } : {}, 1.9]));
  useAnime((t) => mats.forEach((r, i) => r.chauffer(i === 0 ? 0.34 + 0.05 * Math.sin(t * 1.4) : i === 1 && ids.length > 2 ? 0.05 : 0)));
  const relief = (s, zz, x, y) => (Math.abs(topo(x, Z) - y) < 0.003 ? topo(x, zz) - topo(x, Z) : 0);
  const teinte = (s, zz, y, c) => paysage(s, zz, y, SOL - 0.12, c, 3);
  return ids.map((k, i) => <Corps key={k} profil={couche(i ? bornes[i - 1] : null, i < bornes.length ? bornes[i] : null)} cle={() => i} face={mats[i].mat} dessus={i === ids.length - 1 ? matDessus() : false} relief={i === ids.length - 1 ? relief : null} teinte={i === ids.length - 1 ? teinte : null} z={[-Z, Z]} nu={200} nz={20} nv={6} />);
}
export function PosteTerrain({ m, r, actions, sel }) {
  const prise = prises(actions, sel);
  const c = r.carotte; const f = ROCHES[c.roche];
  return (
    <>
      <mesh position={[(X0 + X1) / 2, -0.03, 0]} receiveShadow castShadow><boxGeometry args={[LARG + 0.16, 0.06, 2 * Z + 0.16]} /><meshStandardMaterial color="#2c333d" roughness={0.5} /></mesh>
      <Interactif {...prise('coupe-terrain-roches', { hauteurNom: SOL + 0.9 })}>{m.terrain === 'montagne' ? <Montagne m={m} actions={actions} sel={sel} /> : <Intrusion m={m} actions={actions} sel={sel} />}</Interactif>
      <group position={[2.45, 0, 0.35]}>
        <Interactif {...prise('carotteuse', { nom: 'Carotte', hauteurNom: 2.2 })}><Carotte id={c.roche} chaud={c.roche === 'migmatite'} /></Interactif>
        <Ecriteau texte={f.nom} sous={`${fr(c.T, 0)} °C, ${fr(c.P, 0)} MPa${c.zone === 'aucune' ? '' : `, ${ZONES[c.zone]}`}`} l={1.12} h={0.34} position={[0.02, 0.2, 0.62]} />
      </group>
    </>
  );
}
