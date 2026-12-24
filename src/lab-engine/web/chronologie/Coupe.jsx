'use client';
// Bloc de terrain dont l'histoire se rejoue : dépôts sous la mer, plis, granite, érosion, faille, filon ;
// et rail en bois où l'élève range les événements.
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COUPES, contredite, juste } from '@/lab-engine/models/chronologie/modele';
import { useAnime } from '../figures/Objets3D';
import { matBois } from '../commun/marche';
import { useToile } from '../paillasse/verres';
import { Interactif, Particules } from '../svt3d/Ambiance';
import { alea, fbm2 } from '../svt3d/bruit';
import { Corps, matDessus, matRoche, paysage } from '../svt3d/coupe';
import { ASPECTS, materiauRoche } from '../svt3d/roche-solide';
import { BLOC, FORMES, REPERES, TYPE_COULEUR, TYPE_NOM, avance, cotes, erosion, glisse, hautBloc, hautFilon, maree, prises, profilCouche, profilDome, xFaille, xFilon } from './noms';

const { x0: X0, x1: X1, z: Z, mer: MER } = BLOC;
const POLICE = 'system-ui, sans-serif';
const FACE = { argile: ['argile', {}], calcaire: ['calcaire', {}], gres: ['gres', {}] };
const TEINTES = { A: '#ffffff', B: '#f7efe2', C: '#fff6e4', D: '#ffffff' };
const FOND_MARIN = { argile: '#7f8a84', calcaire: '#dccfa9', gres: '#d3a05f' };
const sommet = (coupe) => FORMES[coupe].E + FORMES[coupe].dessus;

/** Trait de faille ou d'érosion : ruban sombre posé sur la face avant, recalculé avec le film. */
function Trait({ points, cle, couleur, l = 0.016, visible }) {
  const n = 60; const ref = useRef(); const vu = useRef(null);
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * 6), 3)); const idx = []; for (let i = 0; i < n; i++) { const k = 2 * i; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } g.setIndex(idx); return g; }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useAnime(() => {
    ref.current.visible = visible(); const k = cle(); if (vu.current === k) return; vu.current = k;
    const a = geo.attributes.position; const p = Array.from({ length: n + 1 }, (_, i) => points(i / n));
    p.forEach(([x, y], i) => { const [u, v] = [p[Math.max(0, i - 1)], p[Math.min(n, i + 1)]]; const d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; const [nx, ny] = [(-(v[1] - u[1]) / d) * l, ((v[0] - u[0]) / d) * l]; a.setXYZ(2 * i, x + nx, y + ny, Z + 0.012); a.setXYZ(2 * i + 1, x - nx, y - ny, Z + 0.012); });
    a.needsUpdate = true;
  });
  return <mesh ref={ref} geometry={geo} frustumCulled={false}><meshBasicMaterial color={couleur} side={THREE.DoubleSide} toneMapped={false} /></mesh>;
}
/** Mer qui recouvre le bloc pendant les dépôts, avec les grains qui tombent. */
function Mer({ coupe, t }) {
  const [boite, haut] = [useRef(), useRef()];
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#2f8fc4', roughness: 0.06, transparent: true, opacity: 0.4, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []);
  const surface = useMemo(() => { const g = new THREE.PlaneGeometry(X1 - X0, 2 * Z, 60, 24); g.rotateX(-Math.PI / 2); return g; }, []);
  useEffect(() => () => { mat.dispose(); surface.dispose(); }, [mat, surface]);
  useAnime((s) => {
    const k = maree(coupe, t.current); boite.current.visible = haut.current.visible = k > 0.01;
    const y = 0.02 + (MER - 0.02) * k; boite.current.scale.y = y; boite.current.position.y = y / 2; haut.current.position.y = y; mat.opacity = 0.16 + 0.24 * k;
    const p = surface.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 0.014 * Math.sin(p.getX(i) * 5 + s * 1.7) + 0.01 * Math.sin(p.getZ(i) * 8 - s * 1.3)); p.needsUpdate = true;
  });
  const fait = COUPES[coupe].evenements;
  return (
    <>
      <mesh ref={boite} material={mat} renderOrder={4}><boxGeometry args={[X1 - X0 - 0.004, 1, 2 * Z - 0.004]} /></mesh>
      <mesh ref={haut} geometry={surface} material={mat} renderOrder={5} />
      <Particules nombre={260} taille={0.026} couleur="#e9d9b4" opacite={0.95} graine={5} ordre={6}
        init={(i, p, r, debut) => { p.x = X0 + r() * (X1 - X0); p.z = (r() * 2 - 1) * (Z - 0.02); p.y = debut ? -50 : MER * (0.55 + 0.43 * r()); p.vy = 0.28 + 0.25 * r(); p.f = r() * 6; }}
        maj={(p, dt) => { const ev = fait[Math.min(fait.length - 1, Math.floor(t.current))]; if (!(t.current < fait.length && ev.type === 'depot' && maree(coupe, t.current) > 0.7)) { p.y = -50; return true; } p.y -= p.vy * dt; p.f += dt; p.x += 0.04 * Math.sin(p.f * 2) * dt; return p.y > 0.12; }} />
    </>
  );
}
/** Pluie de l'érosion et éboulis qui partent. */
function Averse({ coupe, t }) {
  const actif = () => { const k = avance(coupe, 'S', t.current); return k > 0.03 && k < 0.97; };
  const h = () => 1.25 + (1 - avance(coupe, 'S', t.current)) * 0.7;
  return (
    <>
      <Particules nombre={220} taille={0.022} couleur="#9fd0f2" graine={8} init={(i, p, r, debut) => { p.x = X0 + r() * (X1 - X0); p.z = (r() * 2 - 1) * Z; p.y = debut ? -50 : 2 + r() * 1.2; p.vy = 2.2 + r(); }} maj={(p, dt) => { if (!actif()) { p.y = -50; return true; } p.y -= p.vy * dt; return p.y > h(); }} />
      <Particules nombre={150} taille={0.04} couleur="#b99a68" graine={9} init={(i, p, r, debut) => { p.x = X0 + r() * (X1 - X0); p.z = (r() * 2 - 1) * Z; p.y = debut ? -50 : h() + 0.03; p.vx = 0.5 + r(); p.vy = 0.3 * r(); p.age = 0; p.vie = 1 + r(); }} maj={(p, dt) => { if (!actif()) { p.y = -50; return true; } p.age += dt; p.x += p.vx * dt; p.vy -= 1.2 * dt; p.y = Math.max(p.x < X1 ? h() + 0.02 : -1, p.y + p.vy * dt); return p.age < p.vie && p.y > -0.02; }} />
    </>
  );
}
/** Acacias du paysage actuel, pour l'échelle. */
function Acacias({ coupe, t }) {
  const n = 90; const [a, b] = [useRef(), useRef()]; const o = useMemo(() => new THREE.Object3D(), []); const vu = useRef(null);
  const l = useMemo(() => { const r = alea(33); return Array.from({ length: n }, () => [X0 + 0.08 + r() * (X1 - X0 - 0.16), (r() - 0.5) * 2 * (Z - 0.08), 0.7 + 0.8 * r()]); }, []);
  const V = FORMES[coupe].filon;
  useAnime(() => {
    const k = `${coupe}${t.current.toFixed(3)}`; if (vu.current === k) return; vu.current = k;
    const ok = maree(coupe, t.current) < 0.05 && avance(coupe, 'D', t.current) >= 0.99;
    l.forEach(([x, z, s], i) => { const y = hautBloc(coupe, x, t.current); const m = ok && !(V && Math.abs(x - xFilon(FORMES[coupe], 1.7)) < 0.25) ? s : 1e-4; o.position.set(x, y + 0.04 * s, z); o.scale.setScalar(m); o.updateMatrix(); a.current.setMatrixAt(i, o.matrix); o.position.y = y + 0.085 * s; o.updateMatrix(); b.current.setMatrixAt(i, o.matrix); });
    a.current.instanceMatrix.needsUpdate = b.current.instanceMatrix.needsUpdate = true;
  });
  return <><instancedMesh ref={a} args={[undefined, undefined, n]} frustumCulled={false} raycast={() => null}><cylinderGeometry args={[0.004, 0.007, 0.08, 6]} /><meshStandardMaterial color="#5b4630" /></instancedMesh><instancedMesh ref={b} args={[undefined, undefined, n]} frustumCulled={false} castShadow raycast={() => null}><sphereGeometry args={[0.045, 10, 6, 0, 6.3, 0, 1.6]} /><meshStandardMaterial color="#567a2f" roughness={0.95} /></instancedMesh></>;
}

/** Bloc de terrain au moment `t` du film (référence mise à jour en douceur). */
function Bloc({ coupe, t }) {
  const F = FORMES[coupe];
  const couches = ['A', 'B', 'C', 'D'];
  const roche = (id) => COUPES[coupe].evenements.find((e) => e.id === id).roche;
  const cle = () => Math.round(t.current * 900);
  const solides = useMemo(() => ({ granite: materiauRoche(ASPECTS.granite, { echelle: 1.5 }), cuit: materiauRoche(ASPECTS.corneenne, { echelle: 1.8 }), basalte: materiauRoche(ASPECTS.basalte, { echelle: 1.8 }) }), []);
  useEffect(() => () => Object.values(solides).forEach((x) => x.mat.dispose()), [solides]);
  useAnime((s) => {
    const n = COUPES[coupe].evenements.length; const feu = (id) => { const i = COUPES[coupe].evenements.findIndex((e) => e.id === id); if (i < 0) return 0; const w = t.current - i; return w <= 0 ? 0 : w < 1 ? 0.9 : Math.max(0, 0.9 - (w - 1) * 1.5) * (t.current < n ? 1 : 0.0); };
    solides.granite.chauffer(feu('G') * (0.75 + 0.08 * Math.sin(s * 2))); solides.basalte.chauffer(feu('V') * 1.2); solides.cuit.chauffer(feu('G') * 0.25);
  });
  const c1 = useMemo(() => new THREE.Color(), []);
  const teinteDe = (id) => (s, z, y, c) => {
    const f = 0.85 + 0.35 * fbm2(s * 5, z * 5, { octaves: 3 });
    c.set(FOND_MARIN[roche(id)]).multiplyScalar(f);
    if (id === 'D') { const k = maree(coupe, t.current); if (k < 1) { paysage(s, z, y, sommet(coupe) - 0.16 - (coupe === 'granite' && s > 1 ? glisse(coupe, t.current) : 0), c1, 3); c.lerp(c1, 1 - k); } }
  };
  const relief = (id) => (id === 'D' ? (s, z) => 0.05 * fbm2(s * 1.7 + 2, z * 1.7, { octaves: 4 }) - 0.05 * fbm2(s * 1.7 + 2, Z * 1.7, { octaves: 4 }) : null);
  const M = (x) => { const [id, o] = FACE[roche(x)]; return matRoche(id, { ...o, teinte: TEINTES[x] }); };
  const dome = F.dome; const filon = F.filon;
  return (
    <>
      {couches.flatMap((id) => cotes(coupe, id).map((c) => <Corps key={`${coupe}${id}${c}`} profil={(u, p) => profilCouche(coupe, id, c, u, p, t.current)} cle={cle} face={M(id)} dessus={matDessus()} teinte={teinteDe(id)} relief={relief(id)} z={[-Z, Z]} nu={c === '' ? 140 : 90} nz={16} nv={3} echelle={0.62} />))}
      {dome && <Corps profil={(u, p) => profilDome(coupe, u, p, t.current, dome.cuit)} cle={cle} face={solides.cuit.mat} dessus={solides.cuit.mat} z={[-Z + 0.01, Z + 0.004]} nu={110} nz={2} nv={5} bouts={false} />}
      {dome && <Corps profil={(u, p) => { profilDome(coupe, u, p, t.current); p[1] += 0.002; }} cle={cle} face={solides.granite.mat} dessus={solides.granite.mat} z={[-Z + 0.02, Z + 0.008]} nu={110} nz={2} nv={5} bouts={false} />}
      {filon && <Corps profil={(u, p) => { const h = hautFilon(coupe, t.current); const w = filon.l * (u - 0.5); p[0] = xFilon(F, h) + w; p[1] = h + (h > 1.6 ? 0.05 * Math.cos((u - 0.5) * 3) : 0); p[2] = xFilon(F, 0) + w; p[3] = 0; p[4] = u; }} cle={cle} face={solides.basalte.mat} dessus={solides.basalte.mat} z={[-Z + 0.02, Z + 0.008]} nu={10} nz={2} nv={20} />}
      <Trait cle={cle} couleur="#2a1712" visible={() => F.faille && avance(coupe, 'F', t.current) > 0.01} points={(w) => { if (!F.faille) return [0, 0]; const h = coupe === 'falaise' ? Math.min(1.96, erosion(coupe, 0.45, t.current)) : sommet(coupe); const k = avance(coupe, 'F', t.current); const y = h * Math.min(1, k * 3) * w; return [xFaille(F, y), Math.min(y, coupe === 'falaise' ? 1.6 : 9)]; }} />
      <Trait cle={cle} couleur="#0f6b78" l={0.014} visible={() => avance(coupe, 'S', t.current) > 0.98} points={(w) => { const g = coupe === 'granite' ? glisse(coupe, t.current) : 0; const b = g ? xFaille(F, F.E) : 9; const x = X0 + (X1 - X0) * w; const d = x > b + 0.02; return [x, erosion(coupe, d ? x - 0.42 * g : x, 99) - (d ? g : 0)]; }} />
      <Mer coupe={coupe} t={t} /><Averse coupe={coupe} t={t} /><Acacias coupe={coupe} t={t} />
    </>
  );
}

/** Lettre ronde posée sur la face du bloc. */
function Lettre({ e, coupe, rang, faute, actions }) {
  const [x, y] = REPERES[coupe][e.id];
  const c = TYPE_COULEUR[e.type];
  const tex = useToile((g, l) => { g.clearRect(0, 0, l, l); g.beginPath(); g.arc(l / 2, l / 2, l * 0.46, 0, 7); g.fillStyle = rang ? c : '#fffdf6'; g.fill(); g.lineWidth = l * 0.07; g.strokeStyle = faute ? '#ff2d1e' : rang ? '#fffdf6' : c; g.stroke(); g.fillStyle = rang ? '#fffdf6' : '#10233f'; g.font = `800 ${l * 0.56}px ${POLICE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e.id, l / 2, l * 0.54); }, `${e.id}|${rang ? 1 : 0}|${faute}|${c}`, 160, 160);
  const ref = useRef();
  useAnime((t) => { ref.current.scale.setScalar(faute ? 1.12 + 0.1 * Math.sin(t * 6) : 1); });
  return (
    <Interactif position={[x, y, Z + 0.03]} nom={e.nom} halo={false} hauteurNom={0.24} onSelect={() => { actions.voir('bloc-coupe'); if (!rang) actions.ranger(e.id); }}>
      <group ref={ref}><mesh renderOrder={8}><circleGeometry args={[0.125, 40]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh></group>
    </Interactif>
  );
}
/** Pictogramme d'un type d'événement, dans un carré de côté c centré en (x, y). */
export function dessinerType(g, type, x, y, c, encre = '#fff') {
  g.save(); g.translate(x, y); g.scale(c / 100, c / 100); g.strokeStyle = g.fillStyle = encre; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round';
  const l = (...p) => { g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke(); };
  const onde = (y0, a) => { g.beginPath(); for (let i = 0; i <= 24; i++) g.lineTo(-42 + 3.5 * i, y0 + a * Math.cos((i / 24) * 12.566)); g.stroke(); };
  if (type === 'depot') [-26, 0, 26].forEach((v) => l([-42, v], [42, v]));
  if (type === 'faille') { l([-42, -22], [-10, -22]); l([-42, 6], [2, 6]); l([4, -4], [42, -4]); l([18, 24], [42, 24]); g.lineWidth = 6; l([-22, -44], [26, 44]); }
  if (type === 'erosion') { onde(-8, 9); g.lineWidth = 7; [[-28, 14, -38, 40], [0, 14, -10, 40], [28, 14, 18, 40]].forEach(([a, b, p, q]) => l([a, b], [p, q])); }
  if (type === 'pli') { onde(-18, 14); onde(14, 14); }
  if (type === 'intrusion') { g.beginPath(); g.moveTo(-34, 40); g.bezierCurveTo(-34, -50, 34, -50, 34, 40); g.closePath(); g.stroke(); [[-10, 8], [8, -8], [10, 22], [-12, 28]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 5, 0, 7); g.fill(); }); }
  if (type === 'filon') { [-26, 0, 26].forEach((v) => { l([-42, v], [-16, v]); l([16, v], [42, v]); }); g.lineWidth = 16; l([0, 42], [0, -42]); }
  g.restore();
}
function Tuile({ e, i, etat, actions, dernier, x }) {
  const c = etat === 'juste' ? '#1b8a4c' : etat === 'faute' ? '#c42a24' : TYPE_COULEUR[e.type];
  const tex = useToile((g, l, h) => {
    g.fillStyle = c; g.fillRect(0, 0, l, h); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(0, 0, l, h * 0.17); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `800 ${h * 0.13}px ${POLICE}`; g.fillText(`n° ${i + 1}`, l / 2, h * 0.09); g.font = `800 ${h * 0.36}px ${POLICE}`; g.fillText(e.id, l / 2, h * 0.38); dessinerType(g, e.type, l / 2, h * 0.7, h * 0.24); g.font = `700 ${h * 0.125}px ${POLICE}`; g.fillText(TYPE_NOM[e.type], l / 2, h * 0.915, l * 0.95);
  }, `${e.id}${i}${c}${e.type}`, 300, 384);
  const ref = useRef(); const u = useRef(0);
  useAnime((t, dt) => { u.current = Math.min(1, u.current + (dt >= 1 ? 1 : dt * 3)); const k = 1 - (1 - u.current) ** 3; ref.current.position.y = 0.5 * (1 - k); });
  return (
    <group position={[x, 0.1, 0]}>
      <group ref={ref}>
        <Interactif nom={dernier ? `${e.nom} : toucher pour retirer` : e.nom} halo={false} hauteurNom={0.75} onSelect={() => { actions.voir('rail-evenements'); if (dernier) actions.retirer(); }}>
          <group position={[0, 0.32, 0]} rotation={[-0.62, 0, 0]} scale={0.88}>
            <mesh castShadow><boxGeometry args={[0.52, 0.66, 0.05]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>
            <mesh position={[0, 0, 0.027]}><planeGeometry args={[0.5, 0.64]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
          </group>
        </Interactif>
      </group>
    </group>
  );
}
function Rail({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const n = COUPES[m.coupe].evenements.length; const pas = 0.62; const xi = (i) => (i - (n - 1) / 2) * pas;
  const bon = m.verifie && juste(m); const f = m.verifie ? contredite(m.coupe, m.ordre) : null;
  const bouts = useToile((g, l, h) => { g.fillStyle = '#5b3d22'; g.fillRect(0, 0, l, h); g.fillStyle = '#ffe9c4'; g.font = `800 ${h * 0.6}px ${POLICE}`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('le plus ancien', h * 0.5, h * 0.54); g.textAlign = 'right'; g.fillText('le plus récent', l - h * 0.5, h * 0.54); g.strokeStyle = '#ffe9c4'; g.lineWidth = h * 0.09; const y = h * 0.52; g.beginPath(); g.moveTo(l * 0.3, y); g.lineTo(l * 0.7, y); g.moveTo(l * 0.7 - h * 0.35, y - h * 0.25); g.lineTo(l * 0.7, y); g.lineTo(l * 0.7 - h * 0.35, y + h * 0.25); g.stroke(); }, 'rail', 1400, 60);
  return (
    <group position={[0, 0, 1.92]}>
      <Interactif {...prise('rail-evenements', { hauteurNom: 0.9 })}>
        <mesh position={[0, 0.05, 0.02]} material={matBois('fonce')} castShadow receiveShadow><boxGeometry args={[n * pas + 0.2, 0.1, 0.42]} /></mesh>
        <mesh position={[0, 0.12, 0.19]} material={matBois('clair')} castShadow><boxGeometry args={[n * pas + 0.2, 0.05, 0.05]} /></mesh>
        <mesh position={[0, 0.05, 0.232]}><planeGeometry args={[n * pas + 0.18, 0.13]} /><meshBasicMaterial map={bouts} toneMapped={false} /></mesh>
        {Array.from({ length: n }, (_, i) => i >= m.ordre.length && <mesh key={i} position={[xi(i), 0.41, -0.02]} rotation={[-0.62, 0, 0]}><planeGeometry args={[0.45, 0.57]} /><meshStandardMaterial color="#efe2c8" transparent opacity={0.35} roughness={0.9} side={THREE.DoubleSide} depthWrite={false} /></mesh>)}
      </Interactif>
      {m.ordre.map((id, i) => <Tuile key={id} e={COUPES[m.coupe].evenements.find((e) => e.id === id)} i={i} x={xi(i)} etat={bon ? 'juste' : f && (f.ancien === id || f.recent === id) ? 'faute' : ''} dernier={i === m.ordre.length - 1 && !bon} actions={actions} />)}
    </group>
  );
}
export function PosteCoupe({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const t = useRef(m.film);
  useAnime((s, dt) => { const d = m.film - t.current; t.current = dt >= 1 || Math.abs(d) < 0.002 || d < -0.6 ? m.film : t.current + d * (1 - Math.exp(-dt * 7)); });
  const f = m.verifie ? contredite(m.coupe, m.ordre) : null;
  const n = COUPES[m.coupe].evenements.length;
  return (
    <>
      <mesh position={[0, -0.03, -0.45]} receiveShadow castShadow><boxGeometry args={[X1 - X0 + 0.16, 0.06, 2 * Z + 0.16]} /><meshStandardMaterial color="#2c333d" roughness={0.5} /></mesh>
      <group position={[0, 0, -0.45]}>
        <Interactif {...prise('bloc-coupe', { hauteurNom: 2.3 })}><Bloc key={m.coupe} coupe={m.coupe} t={t} /></Interactif>
        {m.film >= n && COUPES[m.coupe].evenements.map((e) => <Lettre key={`${m.coupe}${e.id}`} e={e} coupe={m.coupe} rang={m.ordre.includes(e.id)} faute={!!f && (f.ancien === e.id || f.recent === e.id)} actions={actions} />)}
      </group>
      <Rail m={m} actions={actions} sel={sel} />
    </>
  );
}
