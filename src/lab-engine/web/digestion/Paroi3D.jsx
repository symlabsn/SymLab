'use client';
// Paroi de l'intestin grêle : du tube lisse aux microvillosités, puis passage des nutriments vers le sang et la lymphe.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fr } from '@/lab-engine/core/atelier';
import { NUTRIMENTS, REPAS_MAX, concentration, surfaceUtile } from '@/lab-engine/models/digestion/modele';
import { useAnime } from '../figures/Objets3D';
import { Interactif } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3, clamp } from '../svt3d/bruit';
import { boyau } from '../svt3d/corps';
import { Ecriteau, Moniteur, dessinerGraphe } from '../paillasse/appareils';

const muqueuse = (c = '#e08a7a') => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.35, side: THREE.DoubleSide });
const M = (() => { let m; return () => (m ??= { rose: muqueuse(), profond: muqueuse('#c4695c'), muscle: muqueuse('#b5524a'), coupe: muqueuse('#f0b0a2'), sang: new THREE.MeshPhysicalMaterial({ color: '#d3202a', roughness: 0.3, clearcoat: 0.7 }), veine: new THREE.MeshPhysicalMaterial({ color: '#4a4fb8', roughness: 0.3, clearcoat: 0.7 }), lymphe: new THREE.MeshPhysicalMaterial({ color: '#e8d27a', roughness: 0.3, clearcoat: 0.7 }) }); })();

/** Tube ouvert en long : paroi lisse, ou couverte de grands plis en travers. */
function Boyau({ plis }) {
  const [dedans, dehors, tranches] = useMemo(() => {
    const L = 5.2;
    const surface = (r0, relief) => {
      const [nx, na] = [260, 60];
      const g = new THREE.PlaneGeometry(1, 1, nx, na);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = (p.getX(i)) * L;
        const a = Math.PI + (p.getY(i) + 0.5) * Math.PI;
        const b = relief ? 0.02 * fbm3(x * 2, Math.cos(a) * 2, Math.sin(a) * 2, 3) + (plis ? 0.27 * Math.pow(0.5 + 0.5 * Math.sin(x * 9 + Math.sin(a * 2) * 0.5), 5) * (0.72 + 0.28 * Math.sin(a * 3 + x)) : 0) : 0;
        const r = r0 - b;
        p.setXYZ(i, x, Math.sin(a) * r, Math.cos(a) * r);
      }
      g.computeVertexNormals();
      return g;
    };
    const t = [1, -1].map((s) => new THREE.BoxGeometry(L, 0.012, 0.14).translate(0, 0, s * 1.05));
    return [surface(0.98, true), surface(1.12, false), mergeGeometries(t)];
  }, [plis]);
  return (
    <group position={[0, 1.42, 0]} rotation={[0.42, 0, 0]}>
      <mesh geometry={dedans} material={M().rose} receiveShadow castShadow />
      <mesh geometry={dehors} material={M().muscle} castShadow receiveShadow />
      <mesh geometry={tranches} material={M().coupe} />
      {[1, -1].map((s) => <mesh key={s} position={[s * 2.6, 0, 0]} rotation={[0, s * Math.PI / 2, 0]}><ringGeometry args={[0.98, 1.12, 48, 1, Math.PI, Math.PI]} /><meshStandardMaterial color="#f0b0a2" side={THREE.DoubleSide} /></mesh>)}
    </group>
  );
}
// ——— Villosités ——————————————————————————————————————————————————————————————————————————————————
const H = 1.5;
const RV = 0.3;
const XS = [-1.55, 0, 1.55];
const profil = (h) => Array.from({ length: 20 }, (_, i) => { const u = i / 19; return new THREE.Vector2(RV * (1.35 - 0.35 * Math.min(1, u * 3.2)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.72) / 0.28) ** 2)), u * h); });
const peau = (g) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const k = 1 + 0.07 * fbm3(x * 5, y * 4, z * 5, 3); p.setXYZ(i, x * k, y, z * k); } g.computeVertexNormals(); return g; };
const reseau = (h) => {
  const s = h / H;
  const a = [];
  const v = [];
  const v3 = (x, y, z) => [x, y * s, z];
  a.push(boyau([v3(-0.15, -0.5, 0.0), v3(-0.16, 0.1, 0.02), v3(-0.17, 0.7, 0.03), v3(-0.13, 1.15, 0.03), v3(-0.02, 1.3, 0.04)], 0.027, 50, 9));
  v.push(boyau([v3(0.15, -0.5, 0.0), v3(0.16, 0.1, 0.02), v3(0.17, 0.7, 0.03), v3(0.13, 1.15, 0.03), v3(-0.02, 1.3, 0.04)], 0.03, 50, 9));
  for (let i = 0; i < 6; i++) {
    const y = 0.15 + i * 0.18;
    const z = i % 2 ? 0.11 : 0.06;
    a.push(boyau([v3(-0.165, y, 0.02), v3(-0.08, y + 0.05, z), v3(0, y + 0.06, z)], 0.013, 18, 7));
    v.push(boyau([v3(0.165, y + 0.05, 0.02), v3(0.08, y + 0.07, z), v3(0, y + 0.06, z)], 0.013, 18, 7));
  }
  return [mergeGeometries(a), mergeGeometries(v), boyau([v3(0, -0.5, -0.05), v3(0, 0.5, -0.04), v3(0, 1.05, -0.04)], (u) => 0.05 * (u > 0.94 ? Math.sqrt(Math.max(0.02, 1 - ((u - 0.94) / 0.06) ** 2)) : 1), 40, 12)];
};
function Villosite({ x, h }) {
  const [paroi, noyaux, [art, vein, lym]] = useMemo(() => {
    const g = peau(new THREE.LatheGeometry(profil(h), 36, Math.PI / 2, Math.PI));
    const n = [];
    for (let i = 0; i < 26; i++) { const t = (i % 13) / 13; const s = i < 13 ? -1 : 1; n.push([s * RV * (1.32 - 0.35 * Math.min(1, t * 3.2)) * Math.sqrt(1 - Math.max(0, (t - 0.72) / 0.28) ** 2) * 0.93, t * h + 0.03]); }
    return [g, n, reseau(h)];
  }, [h]);
  return (
    <group position={[x, 0.42, 0.62]}>
      <mesh geometry={paroi} material={M().rose} castShadow receiveShadow rotation={[0, 0, 0]} />
      <mesh geometry={art} material={M().sang} castShadow /><mesh geometry={vein} material={M().veine} castShadow /><mesh geometry={lym} material={M().lymphe} castShadow />
      {noyaux.map(([a, y], i) => <mesh key={i} position={[a, y, 0.012]}><sphereGeometry args={[0.024, 10, 8]} /><meshStandardMaterial color="#7a2f5a" /></mesh>)}
    </group>
  );
}
function Foret({ h }) {
  const ref = useRef();
  const g = useMemo(() => peau(new THREE.LatheGeometry(profil(1), 22)), []);
  const l = useMemo(() => { const r = alea(6); const s = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) s.push([-3 + i * 0.74 + (j % 2) * 0.36 + (r() - 0.5) * 0.16, -0.05 - j * 0.6 + (r() - 0.5) * 0.12, 0.85 + r() * 0.3, r() * 6, r() * 6]); return s; }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    l.forEach(([x, z, k, a, ph], i) => { o.position.set(x, 0.42, z); o.rotation.set(Math.sin(t * 1.1 + ph) * 0.05, a, Math.sin(t * 0.9 + ph + x) * 0.06); o.scale.set(0.95, h * k, 0.95); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[g, M().rose, l.length]} castShadow receiveShadow frustumCulled={false} />;
}
/** Nutriments : glucose et acides aminés vers le sang, graisses vers la lymphe, fibres qui passent sans entrer. */
function Nutriments({ h, debit }) {
  const refs = { glucose: useRef(), aa: useRef(), graisses: useRef() };
  const N = 30;
  const l = useMemo(() => { const r = alea(14); return Array.from({ length: N }, (_, i) => ({ v: XS[i % 3], ph: r(), s: r() < 0.5 ? -1 : 1, y: 0.35 + r() * 0.95, d: r() })); }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const temps = useRef(0);
  useAnime((t, dt) => {
    temps.current += (dt >= 1 ? 0 : dt) * 0.16;
    Object.entries(refs).forEach(([id, ref], j) => {
      const nb = Math.round(N * debit[id]);
      l.forEach((p, i) => {
        const u = (temps.current * (0.8 + p.d * 0.4) + p.ph + j * 0.31) % 1;
        const cote = id === 'graisses' ? 0 : 0.16;
        const y = (p.y * h) / H + 0.42;
        const [xl, xm] = [p.v + p.s * 0.62, p.v + (id === 'graisses' ? 0 : cote)];
        let x; let yy; let z;
        if (u < 0.45) { const k = u / 0.45; x = p.v + p.s * (0.62 + 0.1 * Math.sin(k * 5 + p.d * 6)); yy = y + (1 - k) * 0.9; z = 0.72 + Math.sin(k * 6 + p.d * 9) * 0.08; }
        else if (u < 0.65) { const k = (u - 0.45) / 0.2; x = xl + (xm - xl) * k; yy = y; z = 0.72; }
        else { const k = (u - 0.65) / 0.35; x = xm; yy = y - k * (y + 0.05); z = 0.68; }
        o.position.set(x, yy, z);
        o.rotation.set(t, i, 0);
        o.scale.setScalar(i < nb ? 1 : 1e-4);
        o.updateMatrix();
        ref.current.setMatrixAt(i, o.matrix);
      });
      ref.current.instanceMatrix.needsUpdate = true;
    });
  });
  return (
    <>
      <instancedMesh ref={refs.glucose} args={[null, null, N]} frustumCulled={false}><cylinderGeometry args={[0.042, 0.042, 0.03, 6]} /><meshPhysicalMaterial color={NUTRIMENTS.glucose.couleur} emissive="#1553c1" emissiveIntensity={0.25} roughness={0.3} clearcoat={0.6} /></instancedMesh>
      <instancedMesh ref={refs.aa} args={[null, null, N]} frustumCulled={false}><sphereGeometry args={[0.036, 14, 10]} /><meshPhysicalMaterial color={NUTRIMENTS.aa.couleur} emissive="#a02018" emissiveIntensity={0.2} roughness={0.3} clearcoat={0.6} /></instancedMesh>
      <instancedMesh ref={refs.graisses} args={[null, null, N]} frustumCulled={false}><capsuleGeometry args={[0.02, 0.08, 4, 10]} /><meshPhysicalMaterial color={NUTRIMENTS.graisses.couleur} emissive="#a87a00" emissiveIntensity={0.2} roughness={0.3} clearcoat={0.6} /></instancedMesh>
    </>
  );
}
function Villosites({ m }) {
  const h = m.aplaties ? 0.34 : H;
  const socle = useMemo(() => { const g = new THREE.BoxGeometry(6.6, 0.42, 2.9, 60, 1, 24); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, 0.21 + 0.03 * fbm2(p.getX(i) * 2, p.getZ(i) * 2, { octaves: 3 })); g.computeVertexNormals(); return g; }, []);
  const d = (n) => (m.apres <= 0 ? 0.34 : clamp((concentration(n, m.apres, false) - NUTRIMENTS[n].base) / NUTRIMENTS[n].hausse, 0.05, 1));
  const f = m.aplaties ? 0.3 : 1;
  return (
    <group position={[0, 0.18, 0]}>
      <mesh geometry={socle} material={M().profond} position={[0, 0.21, -0.83]} receiveShadow castShadow />
      <mesh position={[0, 0.0, -0.83]} material={M().muscle} receiveShadow castShadow><boxGeometry args={[6.6, 0.3, 2.9]} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.06, 0.62]} material={M().veine}><capsuleGeometry args={[0.07, 6.2, 6, 16]} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, -0.07, 0.66]} material={M().sang}><capsuleGeometry args={[0.055, 6.2, 6, 16]} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.2, 0.64]} material={M().lymphe}><capsuleGeometry args={[0.045, 6.2, 6, 16]} /></mesh>
      <Foret h={h} />
      {XS.map((x) => <Villosite key={`${x}${h}`} x={x} h={h} />)}
      <Nutriments h={h} debit={{ glucose: d('glucose') * f, aa: d('aa') * f, graisses: d('graisses') * f }} />
    </group>
  );
}
/** Cellules de la paroi et leur bordure en brosse : les microvillosités. */
function Microvillosites() {
  const ref = useRef();
  const cel = useMemo(() => { const g = new THREE.BoxGeometry(0.92, 1.5, 0.92, 8, 12, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const n = Math.hypot(x, z); const k = n > 0.46 ? 0.46 / n + (1 - 0.46 / n) * 0.55 : 1; p.setXYZ(i, x * k, y, z * k); } g.computeVertexNormals(); return g; }, []);
  const l = useMemo(() => { const r = alea(2); const s = []; for (let cz = 0; cz < 3; cz++) for (let cx = 0; cx < 6; cx++) for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) s.push([-2.35 + cx * 0.94 + (i - 5) * 0.08 + (r() - 0.5) * 0.012, 0.35 - cz * 0.94 + (j - 5) * 0.08 + (r() - 0.5) * 0.012, 0.9 + r() * 0.2, r() * 6]); return s; }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useAnime((t) => {
    l.forEach(([x, z, k, ph], i) => { o.position.set(x, 1.72, z); o.rotation.set(Math.sin(t * 1.2 + x * 2) * 0.05, 0, Math.sin(t + z * 2 + ph * 0.1) * 0.05); o.scale.set(1, k, 1); o.updateMatrix(); ref.current.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  const brin = useMemo(() => new THREE.CapsuleGeometry(0.026, 0.42, 5, 9).translate(0, 0.23, 0), []);
  return (
    <group>
      {Array.from({ length: 18 }, (_, i) => [-2.35 + (i % 6) * 0.94, 0.35 - Math.floor(i / 6) * 0.94]).map(([x, z], i) => (
        <group key={i} position={[x, 0.98, z]}>
          <mesh geometry={cel} castShadow receiveShadow><meshPhysicalMaterial color={i % 2 ? '#eba898' : '#e79c8c'} roughness={0.45} clearcoat={0.4} transparent opacity={0.82} /></mesh>
          <mesh position={[0, -0.32, 0.12]}><sphereGeometry args={[0.2, 24, 18]} /><meshPhysicalMaterial color="#7d3560" roughness={0.4} /></mesh>
        </group>
      ))}
      <instancedMesh ref={ref} args={[brin, M().rose, l.length]} castShadow frustumCulled={false} />
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.1, 0.5]} material={M().sang}><capsuleGeometry args={[0.1, 5.4, 6, 16]} /></mesh>
      <Ecriteau texte="cellules de la paroi, très grossies" l={2.3} h={0.26} position={[-0.4, 0, 1.25]} />
    </group>
  );
}
function Ecran({ m, r }) {
  const courbe = m.apres > 0;
  const dessiner = (g, l, h) => {
    if (courbe) {
      const s = (n) => Array.from({ length: Math.floor(m.apres / 5) + 1 }, (_, i) => [i * 5, concentration(n, i * 5, m.aplaties)]);
      dessinerGraphe(g, l, h, { axeX: { min: 0, max: REPAS_MAX, pas: 60 }, axeY: { min: 0, max: 2.5, pas: 0.5 }, titreX: 'minutes après le repas', titreY: 'dans le sang (g/L)', series: Object.keys(NUTRIMENTS).map((n) => ({ points: s(n), couleur: NUTRIMENTS[n].couleur, l: 7 })) });
      g.font = `800 ${h * 0.055}px system-ui, sans-serif`;
      g.textAlign = 'left';
      Object.values(NUTRIMENTS).forEach((n, i) => { g.fillStyle = n.couleur; g.fillText(n.nom, l * (0.42 + [0, 0.15, 0.39][i]), h * 0.05); });
      return;
    }
    g.fillStyle = '#0d1b2e';
    g.fillRect(0, 0, l, h);
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    [['tube lisse', 0.33, 0], ['+ grands plis (× 3)', 0.99, 1], ['+ villosités (× 10)', 9.9, 2], ['+ microvillosités (× 20)', 198, 3]].forEach(([t, s, i]) => {
      const y = h * (0.16 + i * 0.22);
      const on = i <= m.niveau;
      g.fillStyle = on ? '#ffffff' : '#5b6f8e';
      g.font = `700 ${h * 0.075}px system-ui, sans-serif`;
      g.fillText(t, l * 0.04, y);
      g.textAlign = 'right';
      g.fillStyle = on ? '#ffd166' : '#5b6f8e';
      g.fillText(on ? `${fr(s, s < 2 ? 2 : 0)} m²` : '?', l * 0.96, y);
      g.textAlign = 'left';
      g.fillStyle = '#1d3a63';
      g.fillRect(l * 0.04, y + h * 0.06, l * 0.92, h * 0.035);
      if (on) { g.fillStyle = '#ff8f7a'; g.fillRect(l * 0.04, y + h * 0.06, l * 0.92 * Math.max(0.004, s / 200), h * 0.035); }
    });
  };
  return <Moniteur dessiner={dessiner} cle={`${m.niveau}${m.aplaties}${Math.round(m.apres)}${fr(surfaceUtile(m.aplaties), 0)}${r.surface}`} l={3.5} h={1.9} pied={2.1} />;
}
export function Paroi3D({ m, r, actions, sel }) {
  return (
    <group>
      <Interactif nom="Écran : surface et sang" onSelect={() => actions.auMateriel('dosage-sang')} actif={sel === 'dosage-sang'} halo={false} hauteurNom={4.3} position={[0.3, 0, -3]}><Ecran m={m} r={r} /></Interactif>
      <Interactif nom="Paroi de l’intestin grêle" onSelect={() => actions.auMateriel('paroi-intestin')} actif={sel === 'paroi-intestin' || sel === 'nutriments-paroi'} halo={false} hauteurNom={2.5}>
        {m.niveau <= 1 ? <Boyau key={m.niveau} plis={m.niveau === 1} /> : m.niveau === 2 ? <Villosites m={m} /> : <Microvillosites />}
      </Interactif>
    </group>
  );
}
