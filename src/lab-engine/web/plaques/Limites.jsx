'use client';
// Une tranche de Terre : rift puis océan, subduction, collision. Tout suit le temps du modèle.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { LIMITES, REPERES3, limite } from '@/lab-engine/models/plaques/modele';
import { useAnime } from '../figures/Objets3D';
import { Moniteur } from '../paillasse/appareils';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { alea, fbm2, lisse } from '../svt3d/bruit';
import { Corps, matDessus, matRoche, paysage } from '../svt3d/coupe';
import { EnFusion, Fontaine, Panache, Relief } from '../svt3d/volcan';
import { prises } from './noms';

/** 1 unité = 200 km en largeur. En hauteur, la lithosphère (100 km) mesure 0,5 ; le relief est exagéré. */
const KM = 200;
const [X, Z, SOL] = [3.2, 1.1, 2.25];
const FOND = 0.0;
const eau = () => (eau.m ??= new THREE.MeshPhysicalMaterial({ color: '#2f8fc4', roughness: 0.08, transparent: true, opacity: 0.55, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
const borne = (a, x, b) => Math.max(a, Math.min(b, x));
/** Marches d'escalier adoucies : blocs qui s'effondrent le long de failles. */
const marches = (x, n) => { const k = x * n; const i = Math.floor(k); return (i + lisse(0.72, 1, k - i)) / n; };

/** Temps affiché, qui rejoint doucement le temps du modèle. */
function useTemps(m) {
  const t = useRef(m.temps);
  const cle = useRef(m.limite);
  useAnime((_, dt) => { if (cle.current !== m.limite || m.temps < t.current - 4) { t.current = m.temps; cle.current = m.limite; } t.current += (m.temps - t.current) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 6)); if (Math.abs(t.current - m.temps) < 0.004) t.current = m.temps; });
  return t;
}
/** Filets de manteau qui avancent lentement : `chemin(u, i, o)` place chaque trait. */
function Filets({ chemin, n = 46, vitesse = 0.035, couleur = '#ffd08a' }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const r = alea(31); return Array.from({ length: n }, () => [r(), r(), 0.8 + 0.4 * r()]); }, [n]);
  useAnime((t) => { l.forEach(([a, b, c], i) => { const u = (a + t * vitesse * c) % 1; chemin(u, i, b, o); o.scale.multiplyScalar(Math.min(1, u * 6, (1 - u) * 6) + 1e-4); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); }); ref.current.instanceMatrix.needsUpdate = true; });
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} raycast={() => null} frustumCulled={false} renderOrder={4}><capsuleGeometry args={[0.012, 0.13, 4, 8]} /><meshBasicMaterial color={couleur} transparent opacity={0.75} toneMapped={false} /></instancedMesh>;
}
/** Flèche blanche posée au-dessus d'une plaque : sens du mouvement. */
function Fleche({ x, y, sens, z = 0.55 }) {
  const ref = useRef();
  useAnime((t) => { ref.current.position.x = x + sens * 0.05 * Math.sin(t * 2.4); });
  return <group ref={ref} position={[x, y, z]} rotation={[0, 0, sens > 0 ? -Math.PI / 2 : Math.PI / 2]}><mesh castShadow><cylinderGeometry args={[0.032, 0.032, 0.42, 16]} /><meshStandardMaterial color="#ffffff" roughness={0.35} /></mesh><mesh position={[0, 0.29, 0]} castShadow><coneGeometry args={[0.085, 0.18, 24]} /><meshStandardMaterial color="#ffffff" roughness={0.35} /></mesh></group>;
}
/** Foyers de séismes : points qui s'allument à tour de rôle. `placer(i, h, v)` renvoie faux si le foyer n'existe pas encore. */
function Foyers({ n, placer, graine = 5 }) {
  const ref = useRef();
  const o = useMemo(() => new THREE.Object3D(), []);
  const h = useMemo(() => { const r = alea(graine); return Array.from({ length: n }, () => [r(), r(), r(), r() * 9]); }, [n, graine]);
  const c = useMemo(() => [new THREE.Color('#8a1c12'), new THREE.Color('#ff5a2c'), new THREE.Color()], []);
  useAnime((t) => {
    h.forEach((q, i) => { const ok = placer(q, o.position); const e = Math.max(0, Math.sin(t * 1.3 + q[3])) ** 14; o.scale.setScalar(ok ? 0.021 + 0.03 * e : 1e-5); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); ref.current.setColorAt(i, c[2].lerpColors(c[0], c[1], 0.35 + 0.65 * e)); });
    ref.current.instanceMatrix.needsUpdate = true; ref.current.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false} renderOrder={5}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial toneMapped={false} /></instancedMesh>;
}
const Touche = ({ id, m, actions, children }) => <Interactif nom={REPERES3[id].nom} halo={false} actif={m.repere === id} hauteurNom={SOL + 0.9} onSelect={() => actions.repere(id)}>{children}</Interactif>;
const NomDe = ({ id, m, position }) => (m.repere === id ? <Etiquette position={position}>{REPERES3[id].nom}</Etiquette> : null);

// ——— Écartement
function Ecartement({ m, actions, t }) {
  const v = m.vitesse;
  // Demi-ouverture du plancher océanique, étirement du continent (0 à 1).
  const o = useRef({ a: 0, e: 0 });
  useAnime(() => { const km = limite('ecartement', v, t.current).km; o.current.a = Math.max(0, km - 60) / 2 / KM; o.current.e = Math.min(1, km / 60); });
  const cle = () => t.current * 1000 + v;
  const bord = (d) => { const e = o.current.e; const u = borne(0, d / 1.1, 1); return e * (1 - marches(u, 4)); };
  // Surface solide à l'abscisse x : [hauteur, s attaché à la roche, océan ?]
  const surface = (x) => {
    const { a, e } = o.current; const d = Math.abs(x);
    if (d >= a) return [SOL - 0.44 * bord(d - a), Math.sign(x || 1) * (d - a) + 10, 0];
    const age = d / Math.max(0.05, a);
    return [SOL - 0.44 * e + 0.1 * Math.exp(-((d / 0.28) ** 2)) - 0.07 * Math.exp(-((d / 0.045) ** 2)) - 0.1 * Math.sqrt(age) * Math.min(1, a), d, 1];
  };
  const croute = (x) => { const { a } = o.current; const d = Math.abs(x); return d >= a ? 0.3 - 0.19 * bord(d - a) : 0.1; };
  const base = (x) => { const { a, e } = o.current; const d = Math.abs(x); const loin = d >= a ? 0.52 - 0.34 * bord(d - a) * (1 - 0.6 * Math.min(1, a)) : 0.12 + 0.3 * Math.sqrt(d / Math.max(a, 0.6)) * Math.min(1, a); return Math.max(0.11, loin) + 0 * e; };
  const xs = (u) => (u - 0.5) * 2 * X;
  const P = {
    croute: (u, p) => { const x = xs(u); const [y, s] = surface(x); p[0] = p[2] = x; p[1] = y; p[3] = y - croute(x); p[4] = s; },
    manteau: (u, p) => { const x = xs(u); const [y, s] = surface(x); p[0] = p[2] = x; p[1] = y - croute(x); p[3] = y - croute(x) - base(x); p[4] = s; },
    asthe: (u, p) => { const x = xs(u); const [y] = surface(x); p[0] = p[2] = x; p[1] = y - croute(x) - base(x); p[3] = FOND; p[4] = x; },
    mer: (u, p) => { const x = xs(u); const [y] = surface(x); const { e } = o.current; const n = SOL - 0.13; p[0] = p[2] = x; p[1] = e >= 1 && o.current.a > 0.02 ? Math.max(y, n) : y; p[3] = y; p[4] = x; },
  };
  const relief = (s, z, x) => { const [, , mer] = surface(x); return (mer ? 0.028 : 0.05) * fbm2(s * 4, z * 4, { octaves: 4 }) * (mer ? 1 : 1 - 0.3 * bord(Math.abs(x) - o.current.a)); };
  const c1 = useMemo(() => [new THREE.Color('#2b2f35'), new THREE.Color('#6e6a5a'), new THREE.Color('#ff7a2a')], []);
  const teinte = (s, z, y, c, x) => { const { a } = o.current; const d = Math.abs(x); if (d < a) { c.lerpColors(c1[0], c1[1], Math.min(1, d / 2)); if (d < 0.05) c.lerp(c1[2], 0.75 * (1 - d / 0.05)); } else { paysage(s, z, y, SOL - 0.22, c, 2); } };
  const magma = useRef();
  useAnime((tt) => { const { e } = o.current; const k = 0.35 + 0.65 * e; magma.current.scale.set(k * (1 + 0.03 * Math.sin(tt * 2)), k, 1); const y = surface(0)[0]; magma.current.position.y = y - 0.12; });
  const forme = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.035, 0.09); s.quadraticCurveTo(-0.05, -0.12, -0.34, -0.3); s.quadraticCurveTo(-0.5, -0.46, -0.28, -0.52); s.quadraticCurveTo(0, -0.44, 0.28, -0.52); s.quadraticCurveTo(0.5, -0.46, 0.34, -0.3); s.quadraticCurveTo(0.05, -0.12, 0.035, 0.09); return s; }, []);
  const r = limite('ecartement', v, m.temps);
  const ouvert = r.etat !== 'fosse';
  return (
    <>
      <Touche id="asthenosphere" m={m} actions={actions}><Corps profil={P.asthe} cle={cle} face={matRoche('asthenosphere', { chaud: 0.34 })} dessus={false} echelle={0.35} nv={5} /></Touche>
      <Touche id="lithosphere" m={m} actions={actions}><Corps profil={P.manteau} cle={cle} face={matRoche('manteau')} dessus={false} echelle={0.6} /></Touche>
      <Touche id={ouvert ? 'croute-neuve' : 'dorsale'} m={m} actions={actions}><Corps profil={P.croute} cle={cle} face={matRoche(ouvert ? 'granite' : 'granite')} dessus={matDessus()} relief={relief} teinte={teinte} nu={240} nz={26} echelle={0.8} /></Touche>
      <Plancher o={o} surface={surface} cle={cle} m={m} actions={actions} />
      <Touche id="dorsale" m={m} actions={actions}><group ref={magma} position={[0, 1.8, Z + 0.012]}><EnFusion echelle={[3, 3]} vitesse={0.05}><shapeGeometry args={[forme, 20]} /></EnFusion></group></Touche>
      {ouvert && <Corps profil={P.mer} cle={cle} face={eau()} echelle={1} nz={2} nv={1} ombre={false} ordre={6} z={[-Z, Z - 0.004]} />}
      <group position={[0, 0, 0]}>{[-0.6, 0, 0.6].map((z, i) => <group key={z} position={[0.01 * i, SOL - 0.42, z]}><Fontaine y0={0.02} h={ouvert ? 0.05 : 0.02 + 0.09 * Math.min(1, r.km / 60)} n={40} rayon={0.12} taille={0.009} force={r.km > 20 ? 1 : 0} /></group>)}</group>
      <Foyers n={16} placer={([a, b, c], p) => { p.set((a - 0.5) * 0.4, surface(0)[0] - 0.04 - 0.14 * b, Z + 0.03 - 0 * c); return m.temps > 0; }} />
      <Filets chemin={(u, i, b, q) => { const s = i % 2 ? 1 : -1; const k = lisse(0.3, 0.6, u); const R = 0.25 + 1.1 * b; q.position.set(s * (0.06 + 0.25 * b + (u > 0.35 ? (u - 0.35) * 3.6 : 0)), 0.12 + Math.min(1, u / 0.42) * (0.95 - 0.35 * b) - 0.18 * Math.max(0, u - 0.6), Z + 0.02); q.rotation.set(0, 0, -s * k * Math.PI * 0.5); q.scale.setScalar(0.9 + 0 * R); }} />
      <Fleche x={-2.1} y={SOL + 0.42} sens={-1} /><Fleche x={2.1} y={SOL + 0.42} sens={1} />
      <NomDe id="dorsale" m={m} position={[0.1, SOL - 0.05, Z]} /><NomDe id="lithosphere" m={m} position={[-1.9, SOL - 0.55, Z + 0.05]} /><NomDe id="asthenosphere" m={m} position={[-1.7, 0.75, Z + 0.05]} /><NomDe id="croute-neuve" m={m} position={[0.55, SOL - 0.32, Z + 0.05]} />
    </>
  );
}
/** Basalte du plancher : une couche sombre, plus claire quand elle vieillit et se couvre de sédiments. */
function Plancher({ o, surface, cle, m, actions }) {
  const profil = (u, p) => { const x = (u - 0.5) * 2 * Math.min(X, o.current.a); const [y, s] = surface(x * 0.9995); p[0] = p[2] = x; p[1] = y + 0.004; p[3] = y - (o.current.a > 0.01 ? 0.1 : 0); p[4] = s; };
  return <Touche id="croute-neuve" m={m} actions={actions}><Corps profil={profil} cle={cle} face={matRoche('basalte')} dessus={false} nu={120} z={[-Z - 0.05, Z + 0.006]} echelle={0.8} bouts={false} /></Touche>;
}

// ——— Subduction
const [XF, RAYON, PENTE] = [-0.55, 0.62, Math.PI / 4];
/** Point du dessus de la plaque à la distance s de la fosse (s > 0 : en profondeur). */
function pente(s) {
  const y0 = SOL - 0.34;
  if (s <= 0) return [XF + s, y0 - 0.05 * Math.exp(s * 3), 0];
  const arc = RAYON * PENTE;
  if (s < arc) { const a = s / RAYON; return [XF + RAYON * Math.sin(a), y0 - 0.05 - RAYON * (1 - Math.cos(a)), a]; }
  const d = s - arc;
  return [XF + RAYON * Math.sin(PENTE) + d * Math.cos(PENTE), y0 - 0.05 - RAYON * (1 - Math.cos(PENTE)) - d * Math.sin(PENTE), PENTE];
}
const SMAX = (() => { let s = 0; while (pente(s)[1] > 0.32 && s < 6) s += 0.01; return s; })();
const XV = 0.62;
function Subduction({ m, actions, t }) {
  const v = m.vitesse;
  const o = useRef({ p: 0, w: 7.5, alt: 0 });
  useAnime(() => { const r = limite('subduction', v, t.current); o.current = { p: r.plonge / KM, w: r.largeur / KM, alt: r.altitude / 4000 }; });
  const cle = () => t.current * 1000 + v;
  const EP = [0.09, 0.42];
  const s0 = -(X + XF);
  const bout = () => Math.min(SMAX, 0.35 + o.current.p);
  const bande = (h, b) => (u, p) => { const s = s0 + (bout() - s0) * u; const [x, y, a] = pente(s); const [nx, ny] = [-Math.sin(a), -Math.cos(a)]; p[0] = x + nx * h; p[1] = y + ny * h; p[2] = x + nx * b; p[3] = y + ny * b; p[4] = s - o.current.p; if (p[3] < 0) p[3] = 0; };
  const dessusCont = (x) => { const d = x - XF; return SOL - 0.3 * (1 - lisse(0.02, 0.5, d)) + 0.42 * o.current.alt * Math.exp(-(((x - XV) / 0.5) ** 2)) + 0.12 * o.current.alt * Math.exp(-(((x - XV - 1) / 0.7) ** 2)); };
  const toit = (x) => { const [x1] = pente(RAYON * PENTE); if (x <= XF) return SOL - 0.36; if (x < x1) return SOL - 0.39 - RAYON * (1 - Math.cos(Math.asin((x - XF) / RAYON))); return pente(RAYON * PENTE)[1] - (x - x1); };
  const xc = (u) => XF + 0.02 + (X - XF - 0.02) * u;
  const moho = (x) => Math.max(toit(x), SOL - 0.34 - 0.16 * o.current.alt * Math.exp(-(((x - XV) / 0.7) ** 2)));
  const basL = (x) => Math.max(toit(x), SOL - 0.86);
  const P = {
    cont: (u, p) => { const x = xc(u); p[0] = p[2] = x; p[1] = dessusCont(x); p[3] = moho(x); p[4] = x; },
    contM: (u, p) => { const x = xc(u); p[0] = p[2] = x; p[1] = moho(x); p[3] = basL(x); p[4] = x; },
    // Manteau à gauche et sous la plaque, puis à droite au-dessus d'elle.
    sous: (u, p) => { const x = -X + 2 * X * u; const y = x < XF ? SOL - 0.9 : Math.min(SOL - 0.9, toit(x) - 0.55); p[0] = p[2] = x; p[1] = Math.max(0.001, y); p[3] = 0; p[4] = x; },
    coin: (u, p) => { const x = xc(u); p[0] = p[2] = x; p[1] = basL(x); p[3] = Math.max(0, Math.min(basL(x), toit(x))); p[4] = x; },
    // Avant l'arrivée de la plaque, le manteau occupe la place de la plaque.
    comble: (u, p) => { const x = xc(u); const lim = pente(bout())[0]; p[0] = p[2] = x; const y = Math.max(0, Math.min(basL(x), toit(x))); p[1] = x > lim - 0.1 ? y : Math.max(0.001, Math.min(SOL - 0.9, toit(x) - 0.55)); p[3] = Math.max(0, Math.min(SOL - 0.9, toit(x) - 0.55)); p[4] = x; },
    autre: (u, p) => { const w = o.current.w; const x1 = XF - w - 0.05; const x = Math.min(x1, -X + (x1 + X) * u); p[0] = p[2] = Math.max(-X, x); const y = SOL - 0.3 * (1 - lisse(0, 0.5, x1 - p[0])); p[1] = x1 < -X + 0.02 ? SOL - 0.4 : y; p[3] = SOL - 0.42; p[4] = p[0] + w; },
    mer: (u, p) => { const x = -X + (XF + 0.45 + X) * u; const n = SOL - 0.12; const w1 = XF - o.current.w - 0.05; const f = x > XF + 0.02 ? dessusCont(x) : x < w1 ? SOL - 0.3 * (1 - lisse(0, 0.5, w1 - x)) : pente(x - XF)[1]; p[0] = p[2] = x; p[1] = Math.max(n, f); p[3] = f; p[4] = x; },
  };
  const teinteC = (s, z, y, c) => paysage(s, z, y, SOL - 0.12, c, 0.62);
  const rel = (s, z, x) => { const k = 0.05 + 0.2 * o.current.alt * Math.exp(-(((x - XV) / 0.45) ** 2)); return k * fbm2(s * 3.4 + 4, z * 3.4, { octaves: 5 }); };
  const r = limite('subduction', v, m.temps);
  const actif = r.foyer >= 100;
  const gouttes = useRef();
  useAnime((tt) => { gouttes.current.visible = r.foyer >= 100; gouttes.current.children.forEach((g, i) => { const u = (tt * 0.12 + i / 7) % 1; const y0 = pente(0.95)[1] + 0.05; g.position.set(XV - 0.02 + 0.05 * Math.sin(i * 2 + u * 5), y0 + (SOL - 0.32 - y0) * u, Z + 0.02); const k = 0.035 + 0.035 * Math.sin(Math.PI * u); g.scale.set(k, k * 1.6, 0.012); }); });
  return (
    <>
      <Touche id="asthenosphere" m={m} actions={actions}>
        <Corps profil={P.sous} cle={cle} face={matRoche('asthenosphere', { chaud: 0.34 })} dessus={false} echelle={0.35} nv={4} />
        <Corps profil={P.coin} cle={cle} face={matRoche('asthenosphere', { chaud: 0.34 })} dessus={false} echelle={0.35} nv={4} />
        <Corps profil={P.comble} cle={cle} face={matRoche('asthenosphere', { chaud: 0.34 })} dessus={false} echelle={0.35} nv={4} z={[-Z + 0.01, Z - 0.012]} />
      </Touche>
      <Touche id="plaque-plongeante" m={m} actions={actions}><Corps profil={bande(EP[0], EP[0] + EP[1])} cle={cle} face={matRoche('manteau')} dessus={false} nu={140} echelle={0.6} z={[-Z - 0.004, Z + 0.004]} /></Touche>
      <Touche id="croute-neuve" m={m} actions={actions}><Corps profil={bande(0, EP[0])} cle={cle} face={matRoche('basalte')} dessus={matRoche('basalte')} nu={140} echelle={0.8} z={[-Z - 0.005, Z + 0.005]} /></Touche>
      <Touche id="lithosphere" m={m} actions={actions}><Corps profil={P.contM} cle={cle} face={matRoche('manteau')} dessus={false} echelle={0.6} z={[-Z - 0.002, Z + 0.002]} /></Touche>
      <Touche id="volcan" m={m} actions={actions}>
        <Corps profil={P.cont} cle={cle} face={matRoche('granite')} dessus={matDessus()} relief={rel} teinte={teinteC} nu={150} nz={34} echelle={0.8} z={[-Z - 0.002, Z + 0.002]} />
        {actif && [-0.62, 0.05, 0.68].map((z, i) => { const k = 0.3 + 0.22 * Math.min(1, r.altitude / 4000); return <group key={z} position={[XV + 0.05 * Math.sin(i * 3), SOL + 0.36 * (r.altitude / 4000) - 0.02, z]} scale={k}><Relief forme="mixte" />{i !== 1 && <Panache y0={0.4} h={1.15} large={0.09} n={42} couleur="#8d8781" vent={0.5} />}<Fontaine y0={0.36} h={0.16} n={40} taille={0.018} /></group>; })}
      </Touche>
      <Corps profil={P.autre} cle={cle} face={matRoche('granite')} dessus={matDessus()} teinte={teinteC} relief={(s, z) => 0.05 * fbm2(s * 4, z * 4, { octaves: 4 })} nu={60} nz={20} echelle={0.8} />
      <Touche id="fosse" m={m} actions={actions}><Corps profil={P.mer} cle={cle} face={eau()} nz={2} nv={1} ombre={false} ordre={6} z={[-Z, Z - 0.004]} /></Touche>
      <group ref={gouttes}>{Array.from({ length: 7 }, (_, i) => <mesh key={i} raycast={() => null}><sphereGeometry args={[1, 18, 12]} /><meshBasicMaterial color="#ff6a1c" toneMapped={false} /></mesh>)}</group>
      <Touche id="foyers" m={m} actions={actions}><Foyers n={64} placer={([a, b, c], p) => { const s = a * SMAX; const [x, y] = pente(s); p.set(x + 0.02 * b, y - 0.03 - 0.07 * b, Z + 0.03); return m.temps > 0 && s < bout() - 0.2 && c < 2; }} /></Touche>
      <Filets n={26} chemin={(u, i, b, q) => { q.position.set(-X + 0.2 + u * 2.2 + b * 0.4, 0.2 + 0.85 * b, Z + 0.02); q.rotation.set(0, 0, -Math.PI / 2); q.scale.setScalar(0.9); }} />
      <Fleche x={-2.15} y={SOL + 0.42} sens={1} /><Fleche x={2.45} y={SOL + 0.62} sens={-1} />
      <NomDe id="fosse" m={m} position={[XF, SOL - 0.2, Z + 0.05]} /><NomDe id="plaque-plongeante" m={m} position={[0.15, SOL - 1.15, Z + 0.05]} /><NomDe id="volcan" m={m} position={[XV, SOL + 0.95, 0]} /><NomDe id="foyers" m={m} position={[0.75, SOL - 1.2, Z + 0.05]} /><NomDe id="lithosphere" m={m} position={[2.1, SOL - 0.55, Z + 0.05]} /><NomDe id="asthenosphere" m={m} position={[2.2, 0.7, Z + 0.05]} /><NomDe id="croute-neuve" m={m} position={[-1.8, SOL - 0.38, Z + 0.05]} />
    </>
  );
}

// ——— Collision
const COUCHES = [['calcaire', 0.075], ['argile', 0.06], ['gres', 0.08], ['granite', 0.2]];
function Collision({ m, actions, t }) {
  const v = m.vitesse;
  const o = useRef({ c: 0, h: 0, r: 0 });
  useAnime(() => { const r = limite('collision', v, t.current); o.current = { c: r.km / 900, h: r.altitude / 5250, r: (r.epaisseur - 35) / 35 }; });
  const cle = () => t.current * 1000 + v;
  const env = (x) => Math.exp(-((x / 1.15) ** 2));
  // Soulèvement de l'ensemble, plis serrés au centre, chevauchements : dents de scie adoucies.
  const lever = (x) => 0.62 * o.current.h * env(x);
  const pli = (x, k) => { const c = o.current.c; const ph = x * (7.5 + 3 * c); return env(x * 0.85) * c * (0.13 * Math.sin(ph) + 0.05 * Math.sin(2 * ph + 0.9) + 0.05 * ((((ph + 1.2) / 6.283) % 1) + 1) % 1) * k; };
  const xs = (u) => (u - 0.5) * 2 * X;
  const s = (x) => x * (1 + 0.9 * o.current.c * env(x));
  const haut = (i) => (x) => { let y = SOL; for (let k = 0; k < i; k++) y -= COUCHES[k][1] * (1 + 0.55 * o.current.r * env(x)); return y + lever(x) + pli(x, 1 - 0.18 * i); };
  const moho = (x) => SOL - 0.415 - 0.62 * o.current.r * env(x);
  const bas = (x) => SOL - 0.88 - 0.6 * o.current.r * env(x);
  const couche = (i) => (u, p) => { const x = xs(u); p[0] = p[2] = x; p[1] = haut(i)(x); p[3] = i === COUCHES.length - 1 ? moho(x) : haut(i + 1)(x); p[4] = s(x); };
  const P = {
    manteau: (u, p) => { const x = xs(u); p[0] = p[2] = x; p[1] = moho(x); p[3] = bas(x); p[4] = s(x); },
    asthe: (u, p) => { const x = xs(u); p[0] = p[2] = x; p[1] = bas(x); p[3] = 0; p[4] = x; },
  };
  const rel = (a, z, x) => { const h = o.current.h * env(x); return (0.035 + 0.3 * h) * fbm2(a * 2.1 + 3, z * 2.6, { octaves: 5 }) + 0.12 * h * Math.abs(fbm2(a * 5, z * 5 + 9, { octaves: 3 })); };
  const teinte = (a, z, y, c) => paysage(a, z, y, SOL - 0.08, c, 0.72);
  return (
    <>
      <Touche id="asthenosphere" m={m} actions={actions}><Corps profil={P.asthe} cle={cle} face={matRoche('asthenosphere', { chaud: 0.34 })} dessus={false} echelle={0.35} nv={5} /></Touche>
      <Touche id="lithosphere" m={m} actions={actions}><Corps profil={P.manteau} cle={cle} face={matRoche('manteau')} dessus={false} echelle={0.6} /></Touche>
      <Touche id="racine" m={m} actions={actions}><Corps profil={couche(3)} cle={cle} face={matRoche('granite')} dessus={false} nu={180} nv={5} echelle={0.8} /></Touche>
      <Touche id="montagne" m={m} actions={actions}>
        {[2, 1, 0].map((i) => <Corps key={i} profil={couche(i)} cle={cle} face={matRoche(COUCHES[i][0])} dessus={i ? false : matDessus()} relief={i ? null : rel} teinte={i ? null : teinte} nu={260} nz={i ? 1 : 46} echelle={0.8} />)}
      </Touche>
      <Chevauchements o={o} haut={haut(0)} />
      <Touche id="foyers" m={m} actions={actions}><Foyers n={26} placer={([a, b], p) => { const x = (a - 0.5) * 2.4; p.set(x, SOL - 0.1 - 0.45 * b, Z + 0.03); return m.temps > 0; }} /></Touche>
      <Fleche x={-2.35} y={SOL + 0.42} sens={1} /><Fleche x={2.35} y={SOL + 0.42} sens={-1} />
      <NomDe id="montagne" m={m} position={[0, SOL + 1.15, 0]} /><NomDe id="racine" m={m} position={[0, SOL - 0.72, Z + 0.05]} /><NomDe id="foyers" m={m} position={[0.6, SOL - 0.3, Z + 0.05]} /><NomDe id="lithosphere" m={m} position={[-2.1, SOL - 0.65, Z + 0.05]} /><NomDe id="asthenosphere" m={m} position={[-1.7, 0.6, Z + 0.05]} />
    </>
  );
}
/** Grandes failles inverses, dessinées sur la tranche. */
function Chevauchements({ o, haut }) {
  const refs = useRef([]);
  const L = [[-0.95, 1], [-0.42, 1], [0.36, -1], [0.9, -1]];
  useAnime(() => L.forEach(([x, d], i) => { const g = refs.current[i]; if (!g) return; const c = o.current.c; g.visible = c > 0.08; g.position.set(x, haut(x) + 0.02, Z + 0.012); g.rotation.z = d * 0.62; g.scale.set(1, 0.2 + 0.95 * Math.min(1, c * 1.8), 1); }));
  return L.map((_, i) => <group key={i} ref={(g) => { refs.current[i] = g; }}><mesh position={[0, -0.32, 0]} raycast={() => null}><planeGeometry args={[0.014, 0.64]} /><meshBasicMaterial color="#1d0f08" /></mesh></group>);
}

/** Échelle de profondeur gravée à gauche de la tranche (schématique sous la lithosphère). */
const ZONES = { ecartement: Ecartement, subduction: Subduction, collision: Collision };
export function PosteLimite({ m, r, actions, sel }) {
  const t = useTemps(m);
  const Zone = ZONES[m.limite];
  const prise = prises(actions, sel);
  const z = r.zone;
  const ecran = (g, l, h) => {
    g.fillStyle = '#0d1b2e'; g.fillRect(0, 0, l, h); g.textBaseline = 'middle'; g.textAlign = 'left';
    const lignes = [['temps écoulé', `${fr(m.temps, 1)} Ma`], ['déplacement total', `${fr(z.km, 0)} km`], { ecartement: ['largeur de l’océan', `${fr(z.largeur, 0)} km`], subduction: ['foyers jusqu’à', `${fr(z.foyer, 0)} km`], collision: ['altitude moyenne', `${fr(z.altitude, 0)} m`] }[m.limite]];
    lignes.forEach(([a, b], i) => { g.fillStyle = '#a9bdd6'; g.font = `700 ${h * 0.09}px system-ui, sans-serif`; g.fillText(a, l * 0.05, h * (0.12 + i * 0.31)); g.fillStyle = i === 2 ? '#ffb46b' : '#ffffff'; g.font = `800 ${h * 0.155}px system-ui, sans-serif`; g.fillText(b, l * 0.05, h * (0.26 + i * 0.31)); });
  };
  return (
    <>
      <mesh position={[0, -0.05, 0]} receiveShadow castShadow><boxGeometry args={[2 * X + 0.3, 0.1, 2 * Z + 0.3]} /><meshStandardMaterial color="#39424f" roughness={0.6} /></mesh>
      <group><Zone key={m.limite} m={m} actions={actions} t={t} /></group>
      <Interactif {...prise('tableau-plaques', { hauteurNom: 1.5 })} position={[2.3, 0, -2.1]} rotation={[0, -0.2, 0]}><Moniteur dessiner={ecran} cle={`${m.limite}${m.temps}${m.vitesse}`} l={1.9} h={1.2} pied={3.0} /></Interactif>
      <Etiquette position={[-1.55, -0.3, Z + 0.25]}>{LIMITES[m.limite].exemple}</Etiquette>
    </>
  );
}
