'use client';
// Corde du temps dans la cour de l'école : 46 m pour 4 600 millions d'années. Trois loupes : toute la corde, les six
// derniers mètres, les dix derniers centimètres. L'élève y plante dix piquets.
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { ERES, FAITS, LONGUEUR, LOUPES, MA_PAR_M, bienPlace } from '@/lab-engine/models/chronologie/modele';
import { direMetre } from '@/lab-engine/models/chronologie/moteur';
import { useAnime } from '../figures/Objets3D';
import { matBois } from '../commun/marche';
import { useToile } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { alea } from '../svt3d/bruit';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { repeter, sol } from '../svt3d/textures';
import { ERE_COULEUR, prises } from './noms';

const POLICE = 'system-ui, sans-serif';
const [XA, LARGE] = [2.12, 4.5]; // « aujourd'hui » est à droite, en x = XA
const echelle = (loupe) => LARGE / LOUPES[loupe].max;
const LONG = LONGUEUR + 0.4;
export const ERES_L = Object.entries(ERES);

/** Corde tressée : la couleur suit l'ère, calculée dans la matière d'après l'âge du point. */
function Corde({ s }) {
  const u = useMemo(() => ({ uS: { value: 0.1 }, uR: { value: 0.03 } }), []);
  const mat = useMemo(() => {
    const q = new THREE.MeshStandardMaterial({ roughness: 0.85 });
    q.onBeforeCompile = (x) => {
      Object.assign(x.uniforms, u);
      x.vertexShader = x.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCorde;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCorde = (modelMatrix*vec4(position,1.)).xyz;');
      const [a, b, c] = [66, 252, 540].map((v) => (v / MA_PAR_M).toFixed(4)); const col = (k) => { const z = new THREE.Color(ERE_COULEUR[k]); return `vec3(${z.r.toFixed(3)},${z.g.toFixed(3)},${z.b.toFixed(3)})`; };
      x.fragmentShader = x.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCorde; uniform float uS, uR; float brin;')
        .replace('#include <color_fragment>', `#include <color_fragment>\n float mt = (${XA.toFixed(3)} - vCorde.x)/uS; vec3 ere = mt < ${a} ? ${col('cenozoique')} : mt < ${b} ? ${col('mesozoique')} : mt < ${c} ? ${col('paleozoique')} : ${col('precambrien')};\n float ang = atan(vCorde.y - uR, vCorde.z); float ph = vCorde.x/uR*1.1 + ang*1.; brin = abs(fract(ph*.4775)-.5)*2.; float fil = sin((ph + brin)*26. - ang*9.); diffuseColor.rgb = ere*(.5+.5*smoothstep(0.,.45,brin))*(.93+.09*fil);`)
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vec3((brin-.5)*.5*sign(fract(vCorde.x/uR*.525)-.5), 0., 0.));');
    };
    return q;
  }, [u]);
  useEffect(() => () => mat.dispose(), [mat]);
  const ref = useRef();
  useAnime(() => { const r = Math.min(0.24, Math.max(0.026, s.current * 0.0055)); u.uS.value = s.current; u.uR.value = r; const [a, b] = [XA - Math.min(LONG * s.current, 14), XA]; ref.current.position.set((a + b) / 2, r, 0); ref.current.scale.set(b - a, r, r); });
  return <mesh ref={ref} material={mat} castShadow receiveShadow><cylinderGeometry args={[1, 1, 1, 28, 1]} ref={(g) => { if (g && !g.userData.ok) { g.rotateZ(Math.PI / 2); g.userData.ok = true; } }} /></mesh>;
}
/** Graduations au sol, devant la corde : tous les 1 m, 10 cm ou 1 mm. */
function Graduations({ loupe, z }) {
  const s = echelle(loupe); const [pas, grand] = { corde: [1, 10], metres: [0.1, 1], centimetres: [0.001, 0.01] }[loupe]; const n = Math.round(LOUPES[loupe].max / pas);
  const o = useMemo(() => new THREE.Object3D(), []);
  const l = Array.from({ length: n + 1 }, (_, i) => i);
  return (
    <>
      <instancedMesh key={loupe} ref={(x) => { if (!x) return; l.forEach((i) => { const g = i % Math.round(grand / pas) === 0; o.position.set(XA - i * pas * s, 0.012, z + (g ? 0.06 : 0)); o.scale.set(g ? 0.022 : 0.012, 1, g ? 0.24 : 0.12); o.updateMatrix(); x.setMatrixAt(i, o.matrix); }); x.instanceMatrix.needsUpdate = true; }} args={[undefined, undefined, n + 1]} frustumCulled={false}><boxGeometry args={[1, 0.014, 1]} /><meshStandardMaterial color="#fffdf6" emissive="#fffdf6" emissiveIntensity={0.25} /></instancedMesh>
      {l.filter((i) => i % Math.round(grand / pas) === 0 && (loupe !== 'centimetres' || (i / 10) % 2 === 0)).map((i) => <Chiffre key={`${loupe}${i}`} x={XA - i * pas * s} z={z + 0.32} t={i === 0 ? 'aujourd’hui' : direMetre(i * pas).replace(/,0+(?= )/, '')} s={i === 0 ? '' : `${fr(i * pas * MA_PAR_M, 0)} Ma`} />)}
    </>
  );
}
function Chiffre({ x, z, t, s }) {
  const tex = useToile((g, l, h) => { g.clearRect(0, 0, l, h); g.fillStyle = 'rgba(16,35,63,.86)'; g.beginPath(); g.roundRect(2, 2, l - 4, h - 4, 22); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * (s ? 0.4 : 0.36)}px ${POLICE}`; g.fillText(t, l / 2, s ? h * 0.3 : h * 0.53, l * 0.9); g.fillStyle = '#ffe08a'; g.font = `700 ${h * 0.34}px ${POLICE}`; g.fillText(s, l / 2, h * 0.72, l * 0.9); }, `${t}${s}`, 300, 150);
  return <mesh position={[x, 0.115, z + 0.06]} rotation={[-0.95, 0, 0]} renderOrder={6}><planeGeometry args={[0.52, 0.26]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>;
}
/** Dessin d'un événement sur son fanion, dans un carré de côté c. */
export function dessinerFait(g, f, x, y, c, k = '#fff') {
  g.save(); g.translate(x, y); g.scale(c / 100, c / 100); g.fillStyle = g.strokeStyle = k; g.lineWidth = 8; g.lineCap = g.lineJoin = 'round';
  const l = (...p) => { g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke(); }; const r = (a, b, q, w = 0) => { g.beginPath(); g.arc(a, b, q, 0, 7); if (w) g.stroke(); else g.fill(); }; const e = (a, b, p, q, t = 0) => { g.beginPath(); g.ellipse(a, b, p, q, t, 0, 7); g.fill(); };
  if (f === 'terre') { r(0, 0, 36, 1); g.beginPath(); g.ellipse(-8, -8, 16, 11, 0.5, 0, 7); g.fill(); e(14, 14, 12, 8, -0.4); }
  if (f === 'vie') { r(0, 0, 38, 1); [[-14, -10], [12, -14], [-4, 12], [18, 12], [-22, 10]].forEach(([a, b], i) => e(a, b, 8, 4.5, i)); }
  if (f === 'oxygene') { r(-15, 0, 22, 1); r(18, 0, 22, 1); }
  if (f === 'coquilles') { g.beginPath(); g.arc(0, 18, 38, Math.PI, 0); g.closePath(); g.stroke(); [-24, -8, 8, 24].forEach((a) => l([0, 18], [a * 1.1, -12 + Math.abs(a) * 0.35])); }
  if (f === 'forets') { [[-24, 0], [2, -12], [27, 2]].forEach(([a, b]) => { l([a, 38], [a, b + 10]); g.beginPath(); g.moveTo(a, b - 26); g.lineTo(a + 17, b + 14); g.lineTo(a - 17, b + 14); g.fill(); }); }
  if (f === 'dinosaures') { g.lineWidth = 11; l([-44, 6], [-22, 0], [8, 0], [26, -28], [40, -30]); g.lineWidth = 9; l([-14, 2], [-16, 36]); l([4, 2], [6, 36]); e(-4, -2, 20, 12); }
  if (f === 'oiseaux') { g.lineWidth = 9; l([-42, -14], [-18, -24], [0, 0], [18, -24], [42, -14]); e(0, 8, 8, 18); }
  if (f === 'fin') { r(-12, 14, 20); [[-2, -14, 34, -44], [8, -2, 42, -28], [-16, -16, 14, -44]].forEach(([a, b, p, q]) => l([a, b], [p, q])); }
  if (f === 'toumai') { e(0, -8, 28, 28); g.fillRect(-16, 10, 32, 24); g.fillStyle = 'rgba(0,0,0,.6)'; e(-11, -4, 8, 8); e(11, -4, 8, 8); g.fillRect(-9, 21, 18, 3); }
  if (f === 'sapiens') { r(0, -28, 11); g.lineWidth = 11; l([0, -14], [0, 12]); g.lineWidth = 8; l([-20, 4], [0, -8], [20, 4]); l([-14, 40], [0, 12], [14, 40]); }
  g.restore();
}
/** Piquet et son fanion, posé à la distance `metre` d'aujourd'hui. */
function Piquet({ f, metre, s, etat, actions, montrer, h = 1.05, recule = 0 }) {
  const ref = useRef(); const drap = useRef(); const x = useRef(null);
  const c = etat === 'main' ? '#e8a200' : etat === 'juste' ? '#1b8a4c' : '#c42a24';
  const tex = useToile((g, l, k) => { g.fillStyle = c; g.fillRect(0, 0, l, k); dessinerFait(g, f, l * 0.5, k * 0.5, k * 0.82); }, `${f}${c}`, 220, 160);
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(0.4, 0.29, 14, 6); g.translate(0.2, 0, 0); return g; }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useAnime((t, dt) => {
    const but = metre; x.current = x.current === null || dt >= 1 ? but : x.current + (but - x.current) * (1 - Math.exp(-dt * 9)); const px = XA - x.current * s.current; ref.current.position.set(px, 0, -0.02 - recule); ref.current.visible = px > XA - LARGE - 0.5;
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.035 * p.getX(i) * 5 * Math.sin(p.getX(i) * 11 - t * 4 + metre)); p.needsUpdate = true;
  });
  return (
    <group ref={ref}>
      <Interactif nom={FAITS[f].nom} halo={false} hauteurNom={h + 0.32} onSelect={() => { actions.voir('piquets-temps'); actions.fait(f); }}>
        <mesh position={[0, h / 2, 0]} material={matBois('clair')} castShadow><cylinderGeometry args={[0.014, 0.02, h, 12]} /></mesh>
        <mesh position={[0, h + 0.01, 0]} castShadow><sphereGeometry args={[0.026, 14, 10]} /><meshStandardMaterial color={c} /></mesh>
        <mesh ref={drap} geometry={geo} position={[0.012, h - 0.16, 0]} castShadow><meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.8} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.3} /></mesh>
      </Interactif>
      {montrer && <Etiquette position={[0.1, h + 0.2, 0]} variante={etat === 'main' ? 'sv-etiquette--valeur' : ''}>{FAITS[f].nom}{etat === 'main' ? `, ${direMetre(metre)}` : ''}</Etiquette>}
    </group>
  );
}
const GAMME = (f) => (FAITS[f].ma > 600 ? 'corde' : FAITS[f].ma > 10 ? 'metres' : 'centimetres');
/** La cour et ses élèves, en mètres, accrochés au bout « aujourd'hui » de la corde. */
function Cour({ s, loupe }) {
  const ref = useRef(); const [pres, setPres] = useState(loupe !== 'centimetres');
  const solMat = useMemo(() => repeter(sol('sable'), 0.25), []);
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(110, 70); g.rotateX(-Math.PI / 2); const u = g.attributes.uv; const p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i), p.getZ(i)); return g; }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useAnime(() => { ref.current.scale.setScalar(s.current); const v = s.current < 4; if (v !== pres) setPres(v); });
  const eleves = useMemo(() => { const h = alea(8); return [-45.6, -40, -33, -29, -21.5, -14, -9.4, -5.4, -3.5, -2.45, -0.75].map((x, i) => [x + 0.4 * (h() - 0.5), -1.25 - 0.9 * h(), i]); }, []);
  return (
    <group ref={ref} position={[XA, 0, 0]}>
      {pres && (
        <>
          <mesh geometry={geo} position={[-23, 0.004, -8]} receiveShadow><meshStandardMaterial {...solMat} /></mesh>
          {eleves.map(([x, z, i]) => <Habitant key={i} qui="enfant" allure={i} pose={i % 3 === 0 ? 'mainLevee' : i % 3 === 1 ? 'montrer' : 'debout'} taille={0.92 + 0.02 * (i % 4)} detail="loin" phase={i} position={[x, 0, z]} rotation={[0, -Math.PI / 2 + 0.5 * Math.sin(i * 2.1), 0]} />)}
          <group position={[-37, 0, -13]}><BatimentClasse largeur={13} profondeur={6} hauteur={3.2} /></group>
          <group position={[-21, 0, -14]}><BatimentClasse largeur={13} profondeur={6} hauteur={3.2} couleur="#e7cfa6" /></group>
          <group position={[-3.2, 0, -10]}><BatimentClasse largeur={9} profondeur={5} hauteur={3} /></group>
          {[[-44.5, -8, 5], [-29, -8.4, 6], [-12.5, -8, 7], [-7.2, -6.2, 5], [3.5, -7, 8]].map(([x, z, g]) => <Neem key={x} graine={g} position={[x, 0, z]} scale={0.8} />)}
        </>
      )}
    </group>
  );
}
/** Grains de sable et cailloux vus de très près, pour la loupe de 10 cm. */
function Grains({ s }) {
  const ref = useRef(); const n = 900; const o = useMemo(() => new THREE.Object3D(), []);
  const l = useMemo(() => { const h = alea(3); const c = new THREE.Color(); return Array.from({ length: n }, () => { const q = h(); return { x: (h() - 0.5) * 9, z: -3.5 + h() * 5.4, r: 0.012 + 0.035 * h() ** 3, a: [h() * 6, h() * 6, h() * 6], c: c.set(q > 0.8 ? '#8a5f34' : q > 0.5 ? '#f3dfb2' : '#d9ac6c').clone() }; }); }, []);
  useAnime(() => { const k = Math.max(0, Math.min(1, (s.current - 6) / 25)); ref.current.visible = k > 0; });
  return <instancedMesh ref={(x) => { ref.current = x; if (!x || x.userData.ok) return; l.forEach((g, i) => { o.position.set(g.x, g.r * 0.5 - 0.01, g.z); o.rotation.set(...g.a); o.scale.setScalar(g.r); o.updateMatrix(); x.setMatrixAt(i, o.matrix); x.setColorAt(i, g.c); }); x.instanceMatrix.needsUpdate = true; x.userData.ok = true; }} args={[undefined, undefined, n]} frustumCulled={false} castShadow receiveShadow raycast={() => null}><icosahedronGeometry args={[1, 1]} /><meshPhysicalMaterial roughness={0.4} clearcoat={0.4} flatShading /></instancedMesh>;
}
export function PosteCorde({ m, actions, sel }) {
  const prise = prises(actions, sel);
  const but = echelle(m.loupe); const s = useRef(but); const [arrive, setArrive] = useState(true);
  useAnime((t, dt) => { const d = Math.log(but / s.current); s.current = dt >= 1 || Math.abs(d) < 0.004 ? but : s.current * Math.exp(d * (1 - Math.exp(-dt * 3))); const ok = Math.abs(d) < 0.03; if (ok !== arrive) setArrive(ok); });
  const max = LOUPES[m.loupe].max;
  const eres = ERES_L.map(([k, e]) => { const [a, b] = [Math.min(max, e.de / MA_PAR_M), e.a / MA_PAR_M]; return [k, e, a, b, (a - b) * but]; }).filter(([, , a, b]) => a > b);
  const places = Object.entries(m.places);
  return (
    <>
      <Cour s={s} loupe={m.loupe} /><Grains s={s} />
      <Interactif {...prise('corde-temps', { hauteurNom: 0.7 })}><Corde s={s} /></Interactif>
      {arrive && <Graduations loupe={m.loupe} z={m.loupe === 'centimetres' ? 0.42 : 0.16} />}
      {arrive && eres.map(([k, e, a, b, l], i) => (l > 0.25 ? <group key={k} position={[XA - ((a + b) / 2) * but, 0, m.loupe === 'centimetres' ? 1.5 : 1.3]}><PlaqueEre k={k} nom={e.nom} l={Math.min(1.5, Math.max(0.36, l - 0.06))} court={l < 0.9} sous={`${fr(e.de, 0)} à ${fr(e.a, 0)} Ma`} /></group> : null))}
      {places.filter(([f]) => f !== m.fait || m.places[f] !== m.metre).map(([f, x]) => <Piquet key={f} f={f} metre={x} s={s} etat={bienPlace(f, x) ? 'juste' : 'faux'} actions={actions} montrer={arrive && GAMME(f) === m.loupe} h={0.8 + 0.28 * (Object.keys(FAITS).indexOf(f) % 3)} recule={0.05} />)}
      <Piquet key={`main${m.fait}`} f={m.fait} metre={m.metre} s={s} etat={m.places[m.fait] === m.metre ? (bienPlace(m.fait, m.metre) ? 'juste' : 'faux') : 'main'} actions={actions} montrer h={1.75} />
    </>
  );
}
function PlaqueEre({ k, nom, l, sous, court }) {
  const tex = useToile((g, L, H) => { g.fillStyle = ERE_COULEUR[k]; g.fillRect(0, 0, L, H); g.fillStyle = '#10233f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${H * 0.4}px ${POLICE}`; g.fillText(nom, L / 2, H * 0.34, L * 0.94); g.font = `700 ${H * 0.28}px ${POLICE}`; g.fillText(sous, L / 2, H * 0.74, L * 0.94); }, `${nom}${l.toFixed(2)}`, Math.round(720 * (l / 1.5)), 170);
  void court;
  return <group rotation={[-0.75, 0, 0]} position={[0, 0.12, 0]}><mesh castShadow><boxGeometry args={[l, 0.35, 0.02]} /><meshStandardMaterial color={ERE_COULEUR[k]} /></mesh><mesh position={[0, 0, 0.012]}><planeGeometry args={[l - 0.02, 0.33]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh></group>;
}
