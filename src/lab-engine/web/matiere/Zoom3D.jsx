'use client';
// Du verre d'eau à l'atome : un seul monde, dont chaque objet est mis à l'échelle de la vue.
// Unité de scène : la moitié de 10^e m, donc une vue de 6 unités mesure 3 × 10^e m.
import { useFrame, useThree } from '@react-three/fiber';
import { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ATOMES, ETAPES, moleculeDe, puissance } from '@/lab-engine/models/matiere/modele';
import { useAmbiance, Etiquette, Interactif, Laboratoire, Particules } from '../svt3d/Ambiance';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { bosseler, revolution, rocher } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { TEMPS } from '../svt3d/Ambiance';

const Echelle = createContext(null);
/** Objet dont la taille est écrite à l'étape `e` ; il grandit de dix fois à chaque étape suivante. */
function Niveau({ e, place = [0, 0, 0], de = 0.05, a = 24, children }) {
  const zoom = useContext(Echelle);
  const g = useRef();
  useFrame(() => {
    const k = 10 ** (e - zoom.current);
    g.current.visible = k > de && k < a;
    // l'objet pousse un peu plus vite que l'échelle à son apparition
    const nait = lisse(de, de * 3, k);
    g.current.scale.setScalar(Math.max(1e-6, k * (0.4 + 0.6 * nait)));
    g.current.position.set(place[0] * k, place[1] * k, place[2] * k);
  });
  return <group ref={g}>{children}</group>;
}
function Nom({ i, e, position }) {
  const x = ETAPES[i];
  return <Etiquette position={position} visible={e === x.e}>{`${x.nom} : ${x.taille}`}</Etiquette>;
}
/** Fond aquatique : invisible dans la salle, bleu dans l'eau, sombre entre les molécules. */
function Eau() {
  const zoom = useContext(Echelle);
  const m = useRef();
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        uniforms: { k: { value: 0 }, nuit: { value: 0 }, t: { value: 0 } },
        vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform float k, nuit, t; varying vec3 p;
          void main(){
            float h = p.y * .5 + .5;
            vec3 c = mix(vec3(.03,.16,.30), vec3(.42,.74,.88), smoothstep(.15, .95, h));
            float r = sin(p.x * 9. + p.z * 5. + t * .35) * sin(p.x * 4. - p.z * 11. - t * .22);
            c += vec3(.06,.09,.1) * smoothstep(.2, 1., r) * smoothstep(.45, 1., h);
            c = mix(c, mix(vec3(.012,.02,.05), vec3(.05,.09,.17), h), nuit);
            gl_FragColor = vec4(c, k);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame(() => {
    const e = zoom.current;
    mat.uniforms.k.value = lisse(-1.35, -1.85, e) || (e < -1.85 ? 1 : 0);
    mat.uniforms.nuit.value = e < -9.1 ? 1 : e > -8.1 ? 0 : (-8.1 - e) / 1;
    mat.uniforms.t.value = TEMPS.value;
    m.current.visible = mat.uniforms.k.value > 0.002;
  });
  return (
    <mesh ref={m} material={mat} renderOrder={-5} frustumCulled={false}>
      <sphereGeometry args={[60, 40, 28]} />
    </mesh>
  );
}
function Verre({ onSelect, actif }) {
  const verre = useVerre({ opacite: 0.1, bord: 0.6 });
  const geo = useMemo(() => revolution([[0, -1.2], [0.56, -1.2], [0.62, -1.15], [0.78, 1.2], [0.75, 1.2], [0.6, -1.04], [0, -1.04]], 64), []);
  const eau = useMemo(() => revolution([[0, -1.03], [0.595, -1.03], [0.7, 0.62], [0.72, 0.65], [0.6, 0.63], [0, 0.625]], 64), []);
  return (
    <Interactif nom="Verre d’eau" onSelect={onSelect} actif={actif} rayon={0.8} hauteurNom={1.5} halo={false}>
      <mesh geometry={eau} renderOrder={3}>
        <meshPhysicalMaterial color="#9fd6f0" transparent opacity={0.3} roughness={0.04} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geo} material={verre} renderOrder={6} castShadow />
    </Interactif>
  );
}
function peindre(geo, f) {
  const p = geo.attributes.position;
  const c = new Float32Array(p.count * 3);
  const k = new THREE.Color();
  for (let i = 0; i < p.count; i++) f(k, p.getX(i), p.getY(i), p.getZ(i)).toArray(c, i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}
function Graine() {
  const geo = useMemo(() => {
    const g = bosseler(new THREE.SphereGeometry(0.42, 56, 40), 0.05, 3, 4);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      p.setXYZ(i, x * 1.15 - 0.22 * Math.max(0, 0.35 - Math.hypot(x + 0.42, y)), y * 0.85, z * 0.7);
    }
    g.computeVertexNormals();
    return peindre(g, (c, x, y, z) => c.set('#3b2116').lerp(new THREE.Color('#8a5a38'), Math.min(1, Math.max(0, fbm3(x * 9, y * 9, z * 9) * 0.9 + 0.35))));
  }, []);
  return (
    <mesh geometry={geo} rotation={[0.3, 0.5, 0.35]}>
      <meshStandardMaterial vertexColors roughness={0.65} />
    </mesh>
  );
}
function Sable() {
  const geo = useMemo(() => rocher(0.55, 12, { aplati: 0.85, detail: 4, rugosite: 0.42 }), []);
  return (
    <mesh geometry={geo} rotation={[0.4, 0.9, 0.1]}>
      <meshPhysicalMaterial color="#e2b877" roughness={0.28} clearcoat={0.6} transparent opacity={0.93} />
    </mesh>
  );
}
function Cheveu() {
  // tube couvert d'écailles, comme au microscope électronique
  const geo = useMemo(() => {
    const L = 90;
    const g = new THREE.CylinderGeometry(0.7, 0.7, L, 48, 900, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const a = Math.atan2(z, x);
      const u = (y + 0.25 * fbm3(Math.cos(a) * 1.6, Math.sin(a) * 1.6, y * 0.6)) / 0.62;
      const r = 1 - 0.045 * (u - Math.floor(u));
      p.setXYZ(i, x * r, y, z * r + 0.0025 * y * y);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} rotation={[0, 0.2, 1.02]}>
      <meshStandardMaterial color="#5a3420" roughness={0.42} metalness={0.05} />
    </mesh>
  );
}
function Algue() {
  const f = useRef();
  const chloro = useMemo(() => bosseler(new THREE.SphereGeometry(0.82, 40, 30, 0, Math.PI * 2, 0.75, 2.4), 0.06, 4, 2), []);
  const fouet = useMemo(() => [-1, 1].map((s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.1, 0.95, 0], [0.45, 1.5, 0.1], [1.05, 1.75, 0], [1.6, 1.4, -0.15], [2.0, 1.55, 0]].map(([x, y, z]) => new THREE.Vector3(x * s, y, z))), 40, 0.035, 8)), []);
  useFrame(() => {
    if (f.current) f.current.children.forEach((c, i) => (c.rotation.z = (i ? 1 : -1) * 0.16 * Math.sin(TEMPS.value * 4)));
  });
  return (
    <group rotation={[0, 0.3, -0.35]}>
      <mesh renderOrder={4}>
        <sphereGeometry args={[1, 40, 30]} />
        <meshPhysicalMaterial color="#c9ecb0" transparent opacity={0.28} roughness={0.08} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh geometry={chloro}>
        <meshStandardMaterial color="#3f9a35" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.25, 0.1]}>
        <sphereGeometry args={[0.32, 28, 20]} />
        <meshStandardMaterial color="#dfe8c2" roughness={0.6} />
      </mesh>
      <mesh position={[0.52, 0.35, 0.62]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <meshStandardMaterial color="#e0521f" roughness={0.5} />
      </mesh>
      <group ref={f}>
        {fouet.map((g, i) => (
          <mesh key={i} geometry={g}>
            <meshStandardMaterial color="#d8f0c0" roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
function Bacterie() {
  const cils = useMemo(() => {
    const r = alea(8);
    return Array.from({ length: 70 }, () => [r() * 6.28, (r() - 0.5) * 3, 0.25 + r() * 0.35, r() - 0.5]);
  }, []);
  const corps = useMemo(() => bosseler(new THREE.CapsuleGeometry(0.68, 2.6, 18, 40), 0.03, 5, 3), []);
  const fouet = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 26 }, (_, i) => new THREE.Vector3(0.24 * Math.sin(i * 0.9), -1.9 - i * 0.2, 0.24 * Math.cos(i * 0.9)))), 160, 0.045, 8), []);
  return (
    <group rotation={[0.2, 0, 1.15]}>
      <mesh geometry={corps}>
        <meshPhysicalMaterial color="#d98f4e" roughness={0.45} clearcoat={0.5} />
      </mesh>
      {cils.map(([a, y, l, p], i) => (
        <mesh key={i} position={[Math.cos(a) * 0.85, y, Math.sin(a) * 0.85]} rotation={[0, -a, Math.PI / 2 + p * 0.6]}>
          <cylinderGeometry args={[0.012, 0.012, l + 0.3, 5]} />
          <meshStandardMaterial color="#e9bb8a" />
        </mesh>
      ))}
      <mesh geometry={fouet}>
        <meshStandardMaterial color="#c97f42" roughness={0.6} />
      </mesh>
    </group>
  );
}
function Virus() {
  const pics = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(0.98, 2).attributes.position;
    const vus = new Map();
    for (let i = 0; i < g.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(g, i);
      vus.set(v.toArray().map((x) => x.toFixed(2)).join(), v);
    }
    return [...vus.values()].map((v) => ({ v, q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()) }));
  }, []);
  return (
    <group rotation={[0.4, 0.5, 0]}>
      <mesh>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color="#8d6bc4" roughness={0.55} flatShading />
      </mesh>
      {pics.map(({ v, q }, i) => (
        <group key={i} position={v} quaternion={q}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.03, 0.045, 0.16, 8]} />
            <meshStandardMaterial color="#d3b9f0" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.07, 10, 8]} />
            <meshStandardMaterial color="#e8d8fb" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
/** Grosse molécule : une chaîne repliée de petites boules. */
function Proteine() {
  const ref = useRef();
  useEffect(() => {
    const r = alea(5);
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    const d = new THREE.Vector3(1, 0, 0);
    const p = new THREE.Vector3();
    const tons = ['#2f3338', '#2f3338', '#d92e2a', '#2f62d0', '#f6f6f3', '#f6f6f3', '#f0c51f'];
    for (let i = 0; i < 900; i++) {
      d.add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.1)).addScaledVector(p, -0.55 * p.length()).normalize();
      p.addScaledVector(d, 0.075);
      const s = 0.045 + r() * 0.02;
      o.position.copy(p).add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.16));
      o.scale.setScalar(s);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
      ref.current.setColorAt(i, c.set(tons[Math.floor(r() * (i % 12 ? 6 : 7))]));
    }
    ref.current.instanceMatrix.needsUpdate = ref.current.instanceColor.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[null, null, 900]} frustumCulled={false}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial roughness={0.4} />
    </instancedMesh>
  );
}
/** Molécules d'eau : 33 par nanomètre cube, comme dans l'eau liquide. À l'étape −9, 1 unité = 0,5 nm. */
const RAYON = 2.75;
const K_EAU = 0.2; // unité de l'étape −9 pour 10⁻¹⁰ m
function Foule() {
  const { anime, qualite } = useAmbiance();
  const o2 = useRef();
  const h2 = useRef();
  const { places, forme } = useMemo(() => {
    const r = alea(3);
    const pas = (1000 / 33) ** (1 / 3) * K_EAU;
    const l = [];
    const n = Math.ceil(RAYON / pas);
    for (let i = -n; i <= n; i++)
      for (let j = -n; j <= n; j++)
        for (let k = -n; k <= n; k++) {
          const v = new THREE.Vector3(i + (j % 2 ? 0.5 : 0), j, k + (i % 2 ? 0.3 : 0)).multiplyScalar(pas);
          if ((i || j || k) && v.length() < RAYON)
            l.push({ p: v.add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(pas * 0.42)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), a: r() * 6, b: r() * 6, w: 0.8 + r() });
        }
    return { places: l, forme: moleculeDe('eau').places.map(([s, x, y, z]) => [s, new THREE.Vector3(x, y - 0.25, z).multiplyScalar(K_EAU)]) };
  }, []);
  const M = useMemo(() => ({ q: new THREE.Quaternion(), e: new THREE.Euler(), v: new THREE.Vector3(), c: new THREE.Vector3(), m: new THREE.Matrix4(), un: new THREE.Quaternion(), s: new THREE.Vector3() }), []);
  const poser = (t) => {
    places.forEach(({ p, q, a, b, w }, i) => {
      M.c.set(Math.sin(t * w * 2.1 + a), Math.sin(t * w * 1.7 + b), Math.sin(t * w * 1.9 + a + b)).multiplyScalar(0.055).add(p);
      M.q.setFromEuler(M.e.set(0.5 * Math.sin(t * w * 1.3 + b), 0.6 * Math.sin(t * w + a), 0.4 * Math.sin(t * w * 1.6))).premultiply(q);
      let h = 0;
      for (const [s, x] of forme) {
        M.v.copy(x).applyQuaternion(M.q).add(M.c);
        M.m.compose(M.v, M.un, M.s.setScalar((s === 'O' ? 1.3 : 0.85) * K_EAU));
        if (s === 'O') o2.current.setMatrixAt(i, M.m);
        else h2.current.setMatrixAt(i * 2 + h++, M.m);
      }
    });
    o2.current.instanceMatrix.needsUpdate = h2.current.instanceMatrix.needsUpdate = true;
  };
  useEffect(() => poser(0));
  const n = useRef(0);
  useFrame(() => {
    if (!anime || !o2.current.parent.parent.visible) return;
    if (qualite !== 'haute' && n.current++ % 2) return;
    poser(TEMPS.value);
  });
  return (
    <group>
      <instancedMesh ref={o2} args={[null, null, places.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshPhysicalMaterial color={ATOMES.O.couleur} roughness={0.3} clearcoat={0.6} />
      </instancedMesh>
      <instancedMesh ref={h2} args={[null, null, places.length * 2]} frustumCulled={false}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshPhysicalMaterial color={ATOMES.H.couleur} roughness={0.3} clearcoat={0.6} />
      </instancedMesh>
    </group>
  );
}
/** Molécule centrale : un de ses atomes d'hydrogène est au centre exact de la vue. */
function Centrale() {
  const f = moleculeDe('eau').places;
  const h = f[1];
  return (
    <group>
      {f.map(([s, x, y, z], i) => (
        <mesh key={i} position={[(x - h[1]) * 2, (y - h[2]) * 2, (z - h[3]) * 2]}>
          <sphereGeometry args={[s === 'O' ? 1.45 : 1, 48, 36]} />
          <meshPhysicalMaterial color={ATOMES[s].couleur} roughness={0.22} clearcoat={0.8} />
        </mesh>
      ))}
    </group>
  );
}
const [PLACE, PLACE_TEL] = [[-1.32, -1.95, 1.5], [-0.35, -1.75, 1.5]];
/** Règle fixe : deux unités, donc 10^e m. */
function Regle({ e, onSelect, actif }) {
  const place = useThree((s) => s.size.width < s.size.height) ? PLACE_TEL : PLACE;
  return (
    <Interactif nom="Échelle" onSelect={onSelect} actif={actif} rayon={1} halo={false} position={place}>
      {[0, -1, 1].map((x) => (
        <mesh key={x} position={[x, 0, 0]} renderOrder={20}>
          <boxGeometry args={x ? [0.03, 0.22, 0.03] : [2, 0.05, 0.03]} />
          <meshBasicMaterial color={actif ? '#ffc21f' : '#ffffff'} toneMapped={false} depthTest={false} transparent />
        </mesh>
      ))}
      <Etiquette position={[0, -0.26, 0]}>{`${puissance(e)} m`}</Etiquette>
    </Interactif>
  );
}
export function Zoom3D({ m, actions, sel }) {
  const zoom = useRef(m.e);
  const { anime } = useAmbiance();
  const salle = useRef();
  const visible = useRef(true);
  useFrame(({ invalidate }, dt) => {
    if (!anime) zoom.current = m.e;
    else if (Math.abs(zoom.current - m.e) > 1e-4) zoom.current += Math.sign(m.e - zoom.current) * Math.min(Math.abs(m.e - zoom.current), Math.min(dt, 0.05) * Math.max(0.8, Math.abs(m.e - zoom.current) * 1.6));
    const k = 10 ** (-1 - zoom.current);
    const voir = k < 9;
    // on cache les objets mais pas les lampes : changer leur nombre recompilerait tous les matériaux
    if (visible.current !== voir) {
      visible.current = voir;
      salle.current.traverse((o) => o.isMesh && (o.visible = voir));
    }
    salle.current.scale.setScalar(Math.min(k, 9));
    invalidate();
  }, -1);
  const { e } = m;
  const plus = () => actions.zoom(e - 1);
  return (
    <Echelle.Provider value={zoom}>
      <group ref={salle}>
        <group position={[0, -1.2, 0]}>
          <Laboratoire plateau="resine" table={[16, 13]} etendueOmbres={4} soleil={[-0.45, 0.8, 0.5]} />
        </group>
        <Verre onSelect={() => (sel === 'verre-zoom' ? plus() : actions.auMateriel('verre-zoom'))} actif={sel === 'verre-zoom'} />
      </group>
      <Eau />
      <directionalLight position={[-3, 6, 7]} intensity={1.4} color="#eaf6ff" />
      <group onClick={(x) => (x.stopPropagation(), plus())}>
        <Niveau e={-2} place={[1.0, 0.35, -0.35]}>
          <Graine />
          <Nom i={1} e={e} position={[0, 0.75, 0]} />
        </Niveau>
        <Niveau e={-3} place={[-1.05, 0.3, -0.35]}>
          <Sable />
          <Nom i={2} e={e} position={[0, 0.9, 0]} />
        </Niveau>
        <Niveau e={-4} place={[0.6, 0.9, -2]} de={0.03} a={9}>
          <Cheveu />
          <Nom i={3} e={e} position={[-0.6, 1.1, 0]} />
        </Niveau>
        <Niveau e={-5} place={[-0.95, 0.1, -0.8]}>
          <Algue />
          <Nom i={4} e={e} position={[0, 1.95, 0]} />
        </Niveau>
        <Niveau e={-6} place={[0.4, 0.65, -1.6]}>
          <Bacterie />
          <Nom i={5} e={e} position={[0, 1.15, 0]} />
        </Niveau>
        <Niveau e={-7} place={[-0.95, 0.45, -0.7]}>
          <Virus />
          <Nom i={6} e={e} position={[0, 1.4, 0]} />
        </Niveau>
        <Niveau e={-8} place={[0.95, 0.45, -0.6]}>
          <Proteine />
          <Nom i={7} e={e} position={[0, 1.05, 0]} />
        </Niveau>
        <Niveau e={-9} de={0.16} a={5}>
          <Foule />
        </Niveau>
        <Niveau e={-10} de={0.05} a={3}>
          <Centrale />
        </Niveau>
      </group>
      <Nom i={0} e={e} position={[0, 1.65, 0]} />
      <Nom i={8} e={e} position={[0, 2.0, 1]} />
      <Nom i={9} e={e} position={[0, 1.35, 0]} />
      <Particules nombre={70} taille={0.035} couleur="#e8f7ff" opacite={e < -1 && e > -9 ? 0.55 : 0} graine={2} init={(i, p, r) => { p.x = (r() - 0.5) * 12; p.y = (r() - 0.5) * 8; p.z = (r() - 0.5) * 8; p.vx = (r() - 0.5) * 0.12; p.vy = 0.03 + r() * 0.08; }} maj={(p, dt) => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.y > 4) p.y = -4; return true; }} />
      <Regle e={e} onSelect={() => actions.auMateriel('echelle-dix')} actif={sel === 'echelle-dix'} />
    </Echelle.Provider>
  );
}
