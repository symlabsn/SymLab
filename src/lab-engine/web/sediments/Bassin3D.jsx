'use client';
// Un bassin coupé en deux : chaque dépôt tombe dans l'eau et recouvre le précédent. Enfoui sous d'autres
// sédiments, l'empilement se tasse, perd son eau et devient une pile de roches.
import { useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { cimente } from '@/lab-engine/models/sediments/modele';
import { Suiveur } from '../anatomie/pieces';
import { useLiberer, useVers } from '../fougere/pieces';
import { FondFlou } from '../respiration/decors';
import { Chevalet } from '../sols/pieces';
import { Exterieur, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { alea, clamp, fbm2 } from '../svt3d/bruit';
import { rocher } from '../svt3d/geometrie';
import { repeter, sol, vaguelettes } from '../svt3d/textures';
import { geoCoquille, matiere, useMatCoquille } from './matieres';

const [L, P, H] = [6.6, 3.4, 5.4];
const M = 0.082; // unités par mètre
export const cadrageBassin = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 16.2 * (etroit ? 1.02 / aspect : 1);
  const cible = [etroit ? 0.3 : 0, 1.95 - (aspect < 0.9 ? d * 0.06 : 0), 0];
  return { position: [cible[0] + d * 0.3, cible[1] + d * 0.2, d * 0.93], cible };
};
export const LIMITES_BASSIN = { min: 2.5, max: 32, polaire: 1.55 };
const onde = (x, z, k) => 0.05 * Math.sin(x * 0.9 + k * 1.7) + 0.045 * fbm2(x * 0.8 + k * 3, z * 0.8);

/** Pavé dont le dessus et le dessous ondulent ; y de 0 à 1, mis à l'échelle à chaque image. */
function geoCouche(k) {
  const [nx, nz, ny] = [70, 34, 6];
  const pos = [];
  const info = [];
  const uv = [];
  const idx = [];
  const face = (n, m, f) => {
    const b = pos.length / 3;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        const [x, t, z, u, v] = f(i / n, j / m);
        pos.push(x, t, z);
        info.push(onde(x, z, k - 1), onde(x, z, k), t);
        uv.push(u, v);
        if (i < n && j < m) {
          const q = b + i * (m + 1) + j;
          idx.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2);
        }
      }
  };
  face(nx, ny, (a, b) => [(a - 0.5) * L, b, P / 2, a * L * 0.42, b]);
  face(nz, ny, (a, b) => [L / 2, b, P / 2 - a * P, L * 0.42 + a * P * 0.42, b]);
  face(nx, ny, (a, b) => [(0.5 - a) * L, b, -P / 2, a * L * 0.42, b]);
  face(nz, ny, (a, b) => [-L / 2, b, -P / 2 + a * P, a * P * 0.42, b]);
  face(nx, nz, (a, b) => [(a - 0.5) * L, 1, P / 2 - b * P, a * L * 0.42, b * P * 0.42]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.userData = { info };
  return g;
}
const TEINTE = { galets: ['#ffffff', '#d9c9ae'], sable: ['#ffffff', '#e2b98a'], argile: ['#cfc4b4', '#ffffff'], coquilles: ['#fffaf0', '#f0dfbd'], sel: ['#ffffff', '#fbe9e2'] };
/** Une couche du bassin. `vif.current.y[k]` : base et sommet affichés, partagés avec les légendes. */
function Couche({ k, strate, enfoui, vif, choisi, onSelect }) {
  const g = useMemo(() => geoCouche(k), [k]);
  useEffect(() => () => g.dispose(), [g]);
  const m = useMemo(() => {
    const t = matiere(strate.type);
    const e = { galets: 1, sable: 1, argile: 1, coquilles: 0.9, sel: 1.1 }[strate.type];
    const q = new THREE.MeshPhysicalMaterial({ ...repeter(t, e), roughness: 1, clearcoat: strate.type === 'sel' ? 0.6 : 0 });
    return q;
  }, [strate.type]);
  useEffect(() => () => m.dispose(), [m]);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const etat = useRef(null);
  const c1 = useMemo(() => new THREE.Color(TEINTE[strate.type][0]), [strate.type]);
  const c2 = useMemo(() => new THREE.Color(TEINTE[strate.type][1]), [strate.type]);
  useFrame((_, dt) => {
    const e = (etat.current ??= { h: anime ? 0 : strate.a - strate.de, c: cimente(enfoui) });
    const f = anime ? 1 - Math.exp(-Math.min(dt, 0.05) * 1.7) : 1;
    e.h += (strate.a - strate.de - e.h) * f;
    e.c += (cimente(enfoui) - e.c) * f;
    const base = k === 0 ? 0 : (vif.current.y[k - 1]?.[1] ?? 0);
    vif.current.y[k] = [base, base + e.h * M];
    const p = g.attributes.position;
    const { info } = g.userData;
    for (let i = 0; i < p.count; i++) {
      const [b, h, t] = [info[i * 3], info[i * 3 + 1], info[i * 3 + 2]];
      const bas = base + (k ? b : 0);
      p.setY(i, bas + (Math.max(bas + 0.01, base + e.h * M + h) - bas) * t);
    }
    p.needsUpdate = true;
    m.color.copy(c1).lerp(c2, e.c);
    m.emissive.set(choisi ? '#ffb000' : '#000000');
    m.emissiveIntensity = choisi ? 0.28 : 0;
    // Les côtés gardent la même échelle de texture quand la couche se tasse.
    for (const t of [m.map, m.normalMap, m.roughnessMap]) t.repeat.y = Math.max(0.15, e.h * M * 0.42) * (strate.type === 'sel' ? 1.1 : 1);
    if (Math.abs(strate.a - strate.de - e.h) > 0.01 || Math.abs(cimente(enfoui) - e.c) > 0.002) {
      e.n = (e.n ?? 0) + 1;
      if (e.n % 6 === 0) g.computeVertexNormals();
      if (anime) invalidate();
    } else if (!e.fini || e.fini !== strate.a) {
      g.computeVertexNormals();
      e.fini = strate.a;
    }
  });
  return (
    <mesh
      geometry={g}
      material={m}
      frustumCulled={false}
      receiveShadow
      castShadow
      onClick={(e) => (e.stopPropagation(), e.delta < 6 && onSelect())}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = '')}
    />
  );
}
/** Coquillages posés sur la coupe d'une couche de coquilles : les futurs fossiles. */
function Fossiles({ k, vif }) {
  const g = useMemo(() => geoCoquille(), []);
  useEffect(() => () => g.dispose(), [g]);
  const m = useMatCoquille();
  const ref = useRef();
  const l = useMemo(() => {
    const r = alea(k * 7 + 5);
    return Array.from({ length: 13 }, (_, i) => [(i / 12 - 0.5) * (L - 0.7) + (r() - 0.5) * 0.3, 0.25 + 0.5 * r(), (r() - 0.5) * 5, 0.26 + 0.2 * r()]);
  }, [k]);
  useFrame(() => {
    const y = vif.current.y[k];
    if (!y || !ref.current) return;
    const h = y[1] - y[0];
    ref.current.children.forEach((c, i) => {
      c.visible = h > 0.2;
      c.position.y = y[0] + h * l[i][1] + onde(l[i][0], P / 2, k) * 0.7;
    });
  });
  return (
    <group ref={ref}>
      {l.map(([x, , a, e], i) => (
        <mesh key={i} geometry={g} material={m} position={[x, 0, P / 2 + 0.05]} rotation={[0, 0, a]} scale={e} castShadow receiveShadow />
      ))}
    </group>
  );
}
const COULEUR = { galets: '#9b8c78', sable: '#e6c27c', argile: '#8b8f8f', coquilles: '#f3e6cd', sel: '#ffffff' };
/** Pluie de sédiments pendant quelques secondes après chaque nouveau dépôt. */
function Chute({ type, haut, vif, n }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const gros = type === 'galets' || type === 'coquilles';
  const N = gros ? 80 : 420;
  const g = useMemo(() => (type === 'galets' ? rocher(0.11, 3, { detail: 2, rugosite: 0.12 }) : type === 'coquilles' ? geoCoquille().scale(0.3, 0.3, 0.3) : type === 'sel' ? new THREE.BoxGeometry(0.06, 0.06, 0.06) : new THREE.IcosahedronGeometry(type === 'argile' ? 0.016 : 0.028, 1)), [type]);
  useEffect(() => () => g.dispose(), [g]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const q = useMemo(() => {
    const r = alea(n + 3);
    return Array.from({ length: N }, () => [(r() - 0.5) * (L - 0.3), (r() - 0.5) * (P - 0.3), r(), r() * 6]);
  }, [N, n]);
  const ref = useRef();
  const debut = useRef(null);
  useFrame(() => {
    if (!ref.current) return;
    debut.current ??= TEMPS.value;
    const t = TEMPS.value - debut.current;
    ref.current.visible = anime && t < 5;
    if (!ref.current.visible) return;
    const fond = vif.current.y[n - 1]?.[1] ?? 0;
    for (let i = 0; i < N; i++) {
      const [x, z, d, a] = q[i];
      const u = clamp((t - d * 2.6) / (type === 'argile' ? 2.4 : 1.7));
      o.position.set(x + 0.12 * Math.sin(t * 2 + a), haut + (fond - haut) * u, z);
      o.rotation.set(a + t * 1.4, a * 2, t);
      o.scale.setScalar(u <= 0 || u >= 1 ? 0 : 1);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
    invalidate();
  });
  return (
    <instancedMesh ref={ref} args={[g, undefined, N]} frustumCulled={false} castShadow>
      <meshStandardMaterial color={COULEUR[type]} roughness={0.6} side={THREE.DoubleSide} />
    </instancedMesh>
  );
}
function Mer({ niveau, visible }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const m = useMemo(() => {
    const n = vaguelettes().normalMap.clone();
    n.repeat.set(3, 1.6);
    n.needsUpdate = true;
    return {
      haut: new THREE.MeshPhysicalMaterial({ color: '#4aa7c6', transparent: true, opacity: 0.55, roughness: 0.1, clearcoat: 1, normalMap: n, normalScale: new THREE.Vector2(0.35, 0.35), depthWrite: false }),
      cote: new THREE.MeshPhysicalMaterial({ color: '#58b4d2', transparent: true, opacity: 0.2, roughness: 0.05, clearcoat: 1, depthWrite: false }),
    };
  }, []);
  useLiberer(m);
  const ref = useRef();
  const haut = useRef();
  const v = useRef(1);
  useVers(niveau, 1.3, (y) => {
    if (!ref.current) return;
    ref.current.scale.y = Math.max(0.01, y);
    ref.current.position.y = y / 2;
    haut.current.position.y = y;
  });
  useVers(visible ? 1 : 0, 2, (k) => {
    v.current = k;
    m.haut.opacity = 0.55 * k;
    m.cote.opacity = 0.2 * k;
    if (ref.current) ref.current.visible = haut.current.visible = k > 0.02;
  });
  useFrame(() => {
    if (!anime || !visible) return;
    m.haut.normalMap.offset.set(TEMPS.value * 0.03, TEMPS.value * 0.02);
    invalidate();
  });
  return (
    <>
      <mesh ref={ref} material={m.cote} renderOrder={3}>
        <boxGeometry args={[L - 0.01, 1, P - 0.01]} />
      </mesh>
      <mesh ref={haut} material={m.haut} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}>
        <planeGeometry args={[L - 0.02, P - 0.02]} />
      </mesh>
    </>
  );
}
/** Sédiments plus récents qui pèsent sur la pile : une dalle épaisse, à une échelle réduite. */
function Charge({ enfoui, vif }) {
  const ref = useRef();
  const eau = useRef();
  const g = useMemo(() => new THREE.SphereGeometry(0.045, 12, 10), []);
  useEffect(() => () => g.dispose(), [g]);
  const t = useMemo(() => repeter(sol('savane'), 2, 1), []);
  const h = useRef(0);
  useVers(enfoui / 3000, 1.6, (v) => (h.current = v));
  const q = useMemo(() => {
    const r = alea(19);
    return Array.from({ length: 70 }, () => [(r() - 0.5) * L, r(), r()]);
  }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const { anime } = useAmbiance();
  const avant = useRef(0);
  useFrame(() => {
    const haut = vif.current.y[vif.current.n - 1]?.[1] ?? 0;
    const e = 0.35 + 1.6 * h.current;
    if (ref.current) {
      ref.current.visible = h.current > 0.01;
      ref.current.scale.y = e;
      ref.current.position.y = haut + 0.1 + e / 2 + (1 - Math.min(1, h.current * 12)) * 1.5;
    }
    // L'eau chassée des pores sort sur les côtés tant que la pile se tasse.
    const bouge = Math.abs(h.current - avant.current) > 1e-4;
    avant.current = h.current;
    if (!eau.current) return;
    eau.current.visible = bouge && anime;
    if (!eau.current.visible) return;
    q.forEach(([x, a, b], i) => {
      const u = (TEMPS.value * 0.7 + a) % 1;
      o.position.set(x, haut * b - 0.25 * u * u, P / 2 + 0.05 + 0.35 * u);
      o.scale.setScalar(1 - 0.5 * u);
      o.updateMatrix();
      eau.current.setMatrixAt(i, o.matrix);
    });
    eau.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <mesh ref={ref} castShadow receiveShadow>
        <boxGeometry args={[L, 1, P]} />
        <meshStandardMaterial {...t} color="#b7a892" roughness={0.95} />
      </mesh>
      <instancedMesh ref={eau} args={[g, undefined, 70]} frustumCulled={false}>
        <meshPhysicalMaterial color="#5fb8e0" roughness={0.05} clearcoat={1} transparent opacity={0.85} />
      </instancedMesh>
    </>
  );
}
export default function Bassin3D({ s, res, actions, choisi, calque }) {
  const vif = useRef({ y: [], n: 0 });
  vif.current.n = s.pile.length;
  vif.current.y.length = Math.min(vif.current.y.length, s.pile.length);
  const dernier = s.pile.at(-1);
  const somme = res.strates.at(-1)?.a ?? 0;
  const niveau = dernier === 'sel' ? somme * M + 0.35 : Math.max(H - 0.5, somme * M + 0.5);
  const t = useMemo(() => repeter(sol('basalte'), 1.4, 0.3), []);
  const ids = useMemo(() => s.pile.map((_, i) => `c${i}`), [s.pile]);
  const ancre = useCallback((id, _oeil, sortie) => {
    const k = Number(id.slice(1));
    const y = vif.current.y[k];
    if (!y) return false;
    sortie.set(k % 2 ? 1.4 : -1.5, (y[0] + y[1]) / 2, P / 2 + 0.08);
    return true;
  }, []);
  return (
    <>
      <Exterieur soleil={[-0.42, 0.78, 0.72]} etendueOmbres={9} cible={[0, 2, 0]} intensite={3.1} solVisible={false} horizon={false} />
      <FondFlou nom="mare" y={-4} />
      <mesh position={[0, -0.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[L + 0.5, 0.55, P + 0.5]} />
        <meshStandardMaterial {...t} color="#b9aea4" roughness={0.9} />
      </mesh>
      {res.strates.map((x, k) => (
        <Couche key={`${k}-${x.type}`} k={k} strate={x} enfoui={s.enfoui} vif={vif} choisi={choisi === `c${k}`} onSelect={() => actions.legende(`c${k}`)} />
      ))}
      {s.pile.map((x, k) => x === 'coquilles' && <Fossiles key={`f${k}`} k={k} vif={vif} />)}
      {dernier && s.enfoui === 0 && <Chute key={`d${s.pile.length}`} type={dernier} haut={niveau - 0.1} vif={vif} n={s.pile.length} />}
      <Mer niveau={niveau} visible={s.enfoui === 0} />
      <Charge enfoui={s.enfoui} vif={vif} />
      <Chevalet texte={s.enfoui ? `Enfoui à ${s.enfoui.toLocaleString('fr-FR')} m` : `${Math.round(somme)} m de dépôts`} largeur={2.6} hauteur={0.55} position={[-1.6, -0.55, P / 2 + 0.75]} />
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </>
  );
}
