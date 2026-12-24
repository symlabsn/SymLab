'use client';
// Dissection d'un œil de bœuf : chaque pièce sort du globe et se pose sur le plateau.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { une } from '../commun/mesures';
import { toile } from '../optique/Projection';
import { VerreMontre } from '../paillasse/appareils';
import { inox, plastiqueNoir } from '../paillasse/verres';
import { useGeste } from '../solutions/Verrerie';
import { Etiquette, Interactif, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { alea, fbm3, lisse } from '../svt3d/bruit';
import { bosseler } from '../svt3d/geometrie';
import { rythme } from '../svt3d/commandes';
import { prises } from './noms';

const R = 0.66;
/** Globe posé, cornée vers l'observateur : axe de l'œil = +y du repère local. */
const OEIL = { p: [0.22, 0.72, -0.3], r: [0.62, 0, 0.5] };
const Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...OEIL.r));
const dans = (y, x = 0, z = 0) => new THREE.Vector3(x, y, z).applyQuaternion(Q).add(new THREE.Vector3(...OEIL.p));
const arc = (r, a, b, n = 28, y = 0) => Array.from({ length: n + 1 }, (_, i) => new THREE.Vector2(Math.max(1e-4, r * Math.sin(a + ((b - a) * i) / n)), r * Math.cos(a + ((b - a) * i) / n) + y));
const tour = (cle, pts, n = 64) => une(`dis-${cle}`, () => new THREE.LatheGeometry(pts(), n));
const mat = (cle, o) => une(`dis-m-${cle}`, () => new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.25, side: THREE.DoubleSide, ...o }));
const COUPE = 1.42;
const OUVERTURE = 0.66;

const sclereTex = () =>
  toile('dis-sclere', 1024, 512, (g, l, h) => {
    g.fillStyle = '#e9e5df';
    g.fillRect(0, 0, l, h);
    const r = alea(4);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() > 0.5 ? `rgba(255,252,246,${r() * 0.2})` : `rgba(150,150,170,${r() * 0.12})`; g.beginPath(); g.arc(r() * l, r() * h, 4 + r() * 22, 0, 7); g.fill(); }
    const veine = (x, y, a, w) => { for (let k = 0; k < 46 && w > 0.4; k++) { const [c, d] = [x + Math.cos(a) * 9, y + Math.sin(a) * 9]; g.strokeStyle = `rgba(170,40,36,${0.18 + w * 0.1})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(c, d); g.stroke(); a += (r() - 0.5) * 0.7; if (r() > 0.9) veine(c, d, a + (r() > 0.5 ? 0.8 : -0.8), w * 0.6); [x, y, w] = [c, d, w * 0.975]; } };
    for (let i = 0; i < 16; i++) veine(r() * l, h * (0.55 + 0.45 * r()), -Math.PI / 2 + (r() - 0.5), 2.6 * r() + 1);
  });
const irisTex = () =>
  toile('dis-iris', 512, 512, (g, l) => {
    g.clearRect(0, 0, l, l);
    const r = alea(8);
    g.save();
    g.translate(l / 2, l / 2);
    const d = g.createRadialGradient(0, 0, 60, 0, 0, l / 2);
    d.addColorStop(0, '#24140a');
    d.addColorStop(0.45, '#5a3318');
    d.addColorStop(0.85, '#3a2010');
    d.addColorStop(1, '#150b06');
    g.fillStyle = d;
    g.beginPath();
    g.arc(0, 0, l / 2, 0, 7);
    g.fill();
    for (let i = 0; i < 520; i++) { const a = r() * 6.283; g.strokeStyle = r() > 0.5 ? `rgba(190,120,60,${r() * 0.35})` : `rgba(10,5,2,${r() * 0.45})`; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(Math.cos(a) * 80, Math.sin(a) * 60); g.lineTo(Math.cos(a + 0.05) * l * 0.49, Math.sin(a + 0.05) * l * 0.49); g.stroke(); }
    // Pupille du bœuf : ovale couchée.
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.ellipse(0, 0, 118, 66, 0, 0, 7);
    g.fill();
    g.restore();
  });
const fondTex = () =>
  toile('dis-fond', 1024, 512, (g, l, h) => {
    // v = 1 au bord, 0 au fond ; le tapis bleu-vert du bœuf occupe une moitié.
    const d = g.createLinearGradient(0, 0, l, 0);
    for (const [k, c] of [[0, '#1b1410'], [0.16, '#1a4a52'], [0.3, '#2fa7a0'], [0.42, '#3a7fc4'], [0.55, '#1c4552'], [0.66, '#1b1410'], [1, '#1b1410']]) d.addColorStop(k, c);
    g.fillStyle = d;
    g.fillRect(0, 0, l, h);
    const r = alea(17);
    for (let i = 0; i < 2600; i++) { g.fillStyle = r() > 0.5 ? `rgba(120,230,200,${r() * 0.09})` : `rgba(5,4,8,${r() * 0.16})`; g.beginPath(); g.ellipse(r() * l, r() * h, 2 + r() * 10, 1 + r() * 5, 0, 0, 7); g.fill(); }
    const b = g.createLinearGradient(0, 0, 0, h);
    b.addColorStop(0, 'rgba(14,9,7,0.95)');
    b.addColorStop(0.3, 'rgba(14,9,7,0)');
    g.fillStyle = b;
    g.fillRect(0, 0, l, h);
  });
const journal = (k) =>
  toile(`dis-journal-${k}`, 1024, 768, (g, l, h) => {
    g.fillStyle = '#efeadc';
    g.fillRect(0, 0, l, h);
    g.save();
    // k > 1 : la même page vue à travers le cristallin.
    g.translate(l / 2, h / 2);
    g.scale(k, k);
    g.translate(-l / 2, -h / 2);
    g.fillStyle = '#1d1d1f';
    g.font = '800 74px Georgia, serif';
    g.fillText('Le Petit Dakarois', 60, 92);
    g.fillRect(40, 116, l - 80, 5);
    g.font = '600 33px Georgia, serif';
    const mots = 'la pluie arrive enfin sur le bassin arachidier et les élèves du collège plantent trente manguiers dans la cour avec leur professeur de sciences de la vie et de la terre ; les parents apportent de l’eau et du compost puis tout le monde partage un grand plat de riz au poisson sous le fromager'.split(' ');
    let [x, y, c] = [44, 172, 0];
    for (let i = 0; i < 400; i++) { const m = mots[i % mots.length]; const w = g.measureText(`${m} `).width; if (x + w > 44 + c * 480 + 452) { x = 44 + c * 480; y += 41; if (y > h - 20) { if (++c > 1) break; x = 44 + c * 480; y = 172; } } g.fillText(m, x, y); x += w; }
    g.restore();
  });

/** Pièce qui passe de l'œil au plateau, en montant puis en redescendant. */
function Piece({ on, de, vers, rVers = [0, 0, 0], haut = 0.7, k = 1, children, ...props }) {
  const ref = useRef();
  const u = useRef(on ? 1 : 0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const [a, b, q] = useMemo(() => [new THREE.Vector3(...de), new THREE.Vector3(...vers), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rVers))], [de, vers, rVers]);
  const poser = () => {
    const s = u.current * u.current * (3 - 2 * u.current);
    ref.current.position.lerpVectors(a, b, s).y += Math.sin(Math.PI * s) * haut;
    ref.current.quaternion.slerpQuaternions(Q, q, s);
    ref.current.scale.setScalar(1 + (k - 1) * s);
  };
  useFrame((_, dt) => {
    const but = on ? 1 : 0;
    if (u.current !== but) {
      u.current = anime ? THREE.MathUtils.clamp(u.current + Math.sign(but - u.current) * Math.min(dt, 0.08) * rythme() * 0.85, 0, 1) : but;
      invalidate();
    }
    poser();
  });
  return <group ref={ref} {...props}>{children}</group>;
}
const FIXE = { graisse: [-1.5, 0.2, -0.62], cornee: [-1.62, 0.02, 0.3], iris: [-1.0, 0.045, 0.42], cristallin: [-0.52, 0.17, 1.0], avant: [1.5, 0.04, -0.72], vitree: [1.42, 0.09, 0.3] };

const amas = () =>
  une('dis-graisse', () => {
    const r = alea(21);
    return Array.from({ length: 30 }, (_, i) => {
      const [a, t] = [i * 2.4, 1.75 + 1.2 * r()];
      const q = 0.17 + r() * 0.13;
      return { p: [R * 0.98 * Math.sin(t) * Math.cos(a), R * 0.98 * Math.cos(t), R * 0.98 * Math.sin(t) * Math.sin(a)], q: [q * 1.25, q * 0.8, q * 1.1], r: [r() * 3, r() * 3, r() * 3], g: i % 3, c: ['#f0dfae', '#ead08e', '#f5e8c4'][i % 3] };
    });
  });
const grumeau = (i) => une(`dis-grumeau-${i}`, () => bosseler(new THREE.IcosahedronGeometry(1, 4), 0.32, 1.9, i * 3 + 1));
const sangle = () => une('dis-muscle', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.62, 0.22], [0.71, -0.05], [0.69, -0.35], [0.5, -0.66], [0.3, -0.92]].map(([x, y]) => new THREE.Vector3(x, y, 0))), 30, 0.055, 12));
function Graisse() {
  return (
    <>
      {amas().map((x, i) => <mesh key={i} geometry={grumeau(x.g)} position={x.p} rotation={x.r} scale={x.q} castShadow receiveShadow material={mat(`g${i % 3}`, { color: x.c, roughness: 0.42, clearcoat: 0.8 })} />)}
      {[0.3, 1.8, 3.4, 4.9].map((a) => <mesh key={a} geometry={sangle()} rotation={[0, a, 0]} scale={[1, 1, 3]} castShadow material={mat('muscle', { color: '#97342b', roughness: 0.5 })} />)}
    </>
  );
}
/** Rétine : voile posé au fond du globe (k = 0) ou soulevé en entonnoir (k = 1), toujours fixé au point aveugle. */
function Retine({ on, onClick }) {
  const [N, M] = [30, 72];
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const u = useRef(-1);
  const g = useMemo(() => new THREE.PlaneGeometry(1, 1, M, N), [M, N]);
  const tex = useMemo(() => toile('dis-retine', 512, 256, (c, l, h) => { c.fillStyle = '#f0c9b4'; c.fillRect(0, 0, l, h); const r = alea(3); const v = (x, y, a, w) => { while (y > 4 && w > 0.5) { const [p, q] = [x + Math.sin(a) * 8, y - Math.cos(a) * 8]; c.strokeStyle = `rgba(150,28,28,${0.35 + w * 0.12})`; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(p, q); c.stroke(); if (r() > 0.88) v(p, q, a + (r() > 0.5 ? 0.7 : -0.7), w * 0.6); a = a * 0.9 + (r() - 0.5) * 0.5; [x, y, w] = [p, q, w * 0.97]; } }; for (let i = 0; i < 9; i++) v((i + 0.5) * (l / 9), h, 0, 4.5); }), []);
  const poser = (k) => {
    const p = g.attributes.position;
    const P = [0.16, -R * 0.93, 0.1];
    for (let j = 0; j <= N; j++)
      for (let i = 0; i <= M; i++) {
        const [t, a] = [j / N, (i / M) * Math.PI * 2];
        const th = Math.PI - t * (Math.PI - COUPE - 0.12);
        const rr = R * 0.935;
        const x0 = rr * Math.sin(th) * Math.cos(a) + P[0] * (1 - t) ** 2;
        const z0 = rr * Math.sin(th) * Math.sin(a) + P[2] * (1 - t) ** 2;
        const y0 = rr * Math.cos(th);
        const pli = 1 + 0.42 * Math.sin(a * 6 + t * 5) * lisse(0.1, 0.7, t) + 0.2 * Math.sin(a * 13 + 2);
        const r1 = (0.035 + 0.3 * t ** 1.4 * (1 - 0.35 * lisse(0.75, 1, t))) * pli;
        const x1 = P[0] * (1 - t) + r1 * Math.cos(a) + 0.12 * t * t;
        const z1 = P[2] * (1 - t) + r1 * Math.sin(a);
        const y1 = P[1] + 1.02 * t - 0.12 * t * t + 0.05 * Math.sin(a * 3) * t;
        p.setXYZ(j * (M + 1) + i, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, z0 + (z1 - z0) * k);
      }
    p.needsUpdate = true;
    g.computeVertexNormals();
  };
  useFrame((_, dt) => {
    const but = on ? 1 : 0;
    if (u.current === but) return;
    if (u.current < 0) u.current = anime ? (on ? 0 : 0) : but;
    u.current = anime ? THREE.MathUtils.clamp(u.current + Math.sign(but - u.current) * Math.min(dt, 0.08) * 0.7, 0, 1) : but;
    poser(u.current * u.current * (3 - 2 * u.current));
    invalidate();
  });
  return (
    <mesh geometry={g} frustumCulled={false} onClick={onClick} renderOrder={3} castShadow>
      <meshPhysicalMaterial map={tex} color="#ffe9dc" transparent opacity={0.8} roughness={0.3} clearcoat={0.9} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}
const cristallinMat = () => mat('cristallin', { color: '#fff6dc', transparent: true, opacity: 0.34, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.4, depthWrite: false });
const geleeGeo = () =>
  une('dis-gelee', () => {
    const g = new THREE.SphereGeometry(1, 56, 36);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const k = 1 + 0.16 * fbm3(x * 1.6 + 4, y * 1.6, z * 1.6, 3);
      p.setXYZ(i, x * 0.44 * k, Math.max(-0.02, y * 0.2 * k), z * 0.36 * k);
    }
    g.computeVertexNormals();
    return g;
  });
const gelee = () => mat('gelee', { color: '#e8f6fb', transparent: true, opacity: 0.4, roughness: 0.03, clearcoat: 1, envMapIntensity: 2.6, depthWrite: false });

function Ciseaux({ g }) {
  const ref = useRef();
  const [a, b] = [useRef(), useRef()];
  useFrame(() => {
    if (!ref.current) return;
    const { nom, u } = g.current;
    const k = nom === 'couper' && u < 1 ? THREE.MathUtils.smoothstep(u, 0, 0.18) * (1 - THREE.MathUtils.smoothstep(u, 0.4, 0.62)) : 0;
    ref.current.position.set(-0.62 + 0.75 * k, 0.05 + 1.2 * k, -1.05 + 1.2 * k);
    ref.current.rotation.set(-0.35 * k, 0.4 - 0.2 * k, 0.9 * k);
    const o = 0.1 + 0.16 * k * (1 + Math.sin(u * 46));
    a.current.rotation.y = o;
    b.current.rotation.y = -o;
  });
  return (
    <group ref={ref}>
      {[a, b].map((r, i) => (
        <group key={i} ref={r}>
          <mesh position={[-0.28, i * 0.012, 0]} material={inox()} castShadow><boxGeometry args={[0.56, 0.012, 0.045]} /></mesh>
          <mesh position={[0.2, i * 0.012, 0]} material={inox()} castShadow><boxGeometry args={[0.4, 0.018, 0.03]} /></mesh>
          <mesh position={[0.47, i * 0.012, i ? -0.03 : 0.03]} rotation={[Math.PI / 2, 0, 0]} material={inox()} castShadow><torusGeometry args={[0.085, 0.016, 10, 28]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.02, 0]} material={plastiqueNoir()}><cylinderGeometry args={[0.02, 0.02, 0.03, 14]} /></mesh>
    </group>
  );
}
export function PosteDissection({ m, actions, sel }) {
  const I = prises(actions, sel);
  const { g } = useGeste(m, 2.2);
  const e = m.etape;
  const flaque = useRef();
  const partie = (id) => ({ onClick: (ev) => { if (ev.delta > 6) return; ev.stopPropagation(); actions.montrer(id); } });
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const f = flaque.current;
    if (!f) return;
    const but = e >= 2 ? 1 : 0;
    const k = f.scale.x + (but - f.scale.x) * Math.min(1, dt * 1.4);
    if (Math.abs(k - f.scale.x) > 1e-4) invalidate();
    f.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k));
  });
  useEffect(() => invalidate(), [e, invalidate]);
  const sclere = mat('sclere', { map: sclereTex(), roughness: 0.32 });
  const noir = mat('noir', { color: '#17100c', roughness: 0.5 });
  const E = useMemo(() => ({ c: dans(0), cr: dans(R * 0.36) }), []);
  const NOMS_E = { cornee: 'cornée', iris: 'iris', cristallin: 'cristallin', avant: 'moitié avant', vitree: 'humeur vitrée' };
  const lab = (id, on) => on && <Etiquette key={id} position={[FIXE[id][0], FIXE[id][1] + (id === 'avant' ? 0.72 : 0.42), FIXE[id][2]]}>{NOMS_E[id]}</Etiquette>;
  return (
    <>
      <Laboratoire table={[14, 6.8]} soleil={[-0.4, 0.85, 0.45]} etendueOmbres={3.5} />
      <mesh position={[0, 0.012, 0.05]} material={inox()} receiveShadow castShadow><boxGeometry args={[4.5, 0.03, 2.9]} /></mesh>
      {[[0, 1.5, 4.5, 0.05], [0, -1.4, 4.5, 0.05], [2.25, 0.05, 0.05, 2.9], [-2.25, 0.05, 0.05, 2.9]].map(([x, z, l, p]) => <mesh key={`${x}${z}`} position={[x, 0.06, z]} material={inox()} castShadow><boxGeometry args={[l, 0.12, p]} /></mesh>)}
      <Interactif {...I('oeil-boeuf', { rayon: 0.8, hauteurNom: 1.65, position: [OEIL.p[0], 0, OEIL.p[2]] })}>
        <mesh position={[0.05, 0.07, 0]} castShadow receiveShadow><torusGeometry args={[0.34, 0.07, 14, 44]} /><meshStandardMaterial color="#e9edf0" roughness={0.4} /></mesh>
        <group position={[0, OEIL.p[1], 0]} quaternion={Q}>
          {/* Coupe arrière du globe : sclérotique, choroïde, nerf. */}
          <mesh geometry={tour('arriere', () => arc(R, COUPE, Math.PI))} material={sclere} castShadow receiveShadow {...partie('sclerotique')} />
          <mesh geometry={tour('choroide', () => arc(R * 0.955, COUPE, Math.PI))} {...partie(e >= 7 ? 'choroide' : e >= 5 ? 'vitree' : 'sclerotique')}><meshPhysicalMaterial map={fondTex()} side={THREE.DoubleSide} roughness={0.35} clearcoat={0.6} iridescence={0.7} iridescenceIOR={1.6} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, R * Math.cos(COUPE), 0]} material={mat('tranche', { color: '#ded4c8' })}><ringGeometry args={[R * 0.945 * Math.sin(COUPE), R * Math.sin(COUPE), 64]} /></mesh>
          <mesh position={[0.17, -R * 0.915, 0.1]} rotation={[-Math.PI / 2, 0, 0]} {...partie('papille')}><circleGeometry args={[0.062, 26]} /><meshStandardMaterial color="#fbf3df" side={THREE.DoubleSide} /></mesh>
          <group position={[0.17, -R * 0.93, 0.1]} rotation={[0.1, 0, 0.35]} {...partie('nerf')}>
            <mesh position={[0, -0.24, 0]} castShadow material={mat('nerf', { color: '#efe3c4', roughness: 0.5 })}><cylinderGeometry args={[0.085, 0.1, 0.52, 26]} /></mesh>
            <mesh position={[0, -0.502, 0]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.07, 24]} /><meshStandardMaterial color="#cda97a" /></mesh>
          </group>
          {e >= 5 && <Retine on={e >= 7} {...partie(e >= 6 ? 'retine' : 'vitree')} />}
        </group>
      </Interactif>
      {/* Graisse et muscles. */}
      <mesh position={[FIXE.graisse[0], 0.06, FIXE.graisse[2]]} castShadow receiveShadow><cylinderGeometry args={[0.52, 0.42, 0.1, 44]} /><meshStandardMaterial color="#dfe6ea" roughness={0.3} /></mesh>
      <Piece on={e >= 1} de={E.c.toArray()} vers={FIXE.graisse} rVers={[0.3, 0.4, 2.6]} k={0.5} haut={0.9}><Graisse /></Piece>
      {/* Moitié avant du globe. */}
      <Piece on={e >= 5} de={E.c.toArray()} vers={FIXE.avant} rVers={[0, 0.6, 0]} haut={0.5}>
        <group {...partie('sclerotique')}>
          <mesh geometry={tour('avant', () => arc(R, OUVERTURE, COUPE))} material={sclere} castShadow receiveShadow />
          <mesh geometry={tour('avant-i', () => arc(R * 0.95, OUVERTURE, COUPE))} material={noir} />
        </group>
        {e < 3 && <mesh position={[0, R * 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.3, 40]} /><meshBasicMaterial color="#07090d" /></mesh>}
      </Piece>
      {/* Cristallin, puis iris, puis cornée : posés l'un devant l'autre. */}
      {e >= 3 && (
        <Piece on={e >= 4} de={dans(R * 0.5).toArray()} vers={FIXE.cristallin} haut={0.8}>
          <mesh scale={[0.29, 0.2, 0.29]} material={cristallinMat()} renderOrder={6} castShadow {...partie('cristallin')}><sphereGeometry args={[1, 48, 32]} /></mesh>
        </Piece>
      )}
      <Piece on={e >= 3} de={dans(R * 0.72).toArray()} vers={FIXE.iris} haut={0.6}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow {...partie('iris')}><circleGeometry args={[0.415, 64]} /><meshPhysicalMaterial map={irisTex()} alphaTest={0.5} transparent side={THREE.DoubleSide} roughness={0.45} clearcoat={0.5} /></mesh>
      </Piece>
      <Piece on={e >= 2} de={E.c.toArray()} vers={[FIXE.cornee[0], FIXE.cornee[1] - R * 0.78, FIXE.cornee[2]]} haut={0.7}>
        <mesh geometry={tour('cornee', () => arc(0.49, 0, 0.98, 28, R * 0.79 - 0.49 * Math.cos(0.98)))} renderOrder={5} castShadow {...partie('cornee')} material={mat('cornee', { color: '#cfe3f2', transparent: true, opacity: 0.3, roughness: 0.03, clearcoat: 1, envMapIntensity: 2.6, depthWrite: false })} />
        <mesh position={[0, R * 0.79, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.405, 0.012, 10, 60]} /><meshStandardMaterial color="#b9bfc9" roughness={0.3} /></mesh>
      </Piece>
      {/* Humeur aqueuse qui s'écoule. */}
      <mesh ref={flaque} position={[0.42, 0.036, 0.62]} scale={[0.001, 1, 0.001]} {...partie('aqueuse')} material={mat('eau', { color: '#dff0f8', transparent: true, opacity: 0.5, roughness: 0.02, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false })}><cylinderGeometry args={[0.34, 0.36, 0.014, 44]} /></mesh>
      {/* Humeur vitrée. */}
      {e === 5 && <mesh position={dans(R * 0.02).toArray()} quaternion={Q} material={gelee()} renderOrder={4} {...partie('vitree')} scale={[R * 0.93, 0.13, R * 0.93]}><sphereGeometry args={[1, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>}
      <VerreMontre r={0.52} position={[FIXE.vitree[0], 0.03, FIXE.vitree[2]]} />
      {e >= 6 && <mesh geometry={geleeGeo()} material={gelee()} position={FIXE.vitree} renderOrder={6} castShadow {...partie('vitree')} />}
      {/* Journal : à travers le cristallin, les lettres sont plus grandes. */}
      <Interactif {...I('loupe-journal', { rayon: 0.5, hauteurNom: 0.75, position: [FIXE.cristallin[0], 0.034, FIXE.cristallin[2]] })}>
        <mesh rotation={[-Math.PI / 2, 0, 0.06]} receiveShadow><planeGeometry args={[1.3, 0.92]} /><meshStandardMaterial map={journal(1)} roughness={0.95} /></mesh>
        {e >= 4 && <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0.06]}><circleGeometry args={[0.25, 44]} /><meshStandardMaterial map={journalLoupe()} roughness={0.7} /></mesh>}
      </Interactif>
      <Interactif {...I('trousse-dissection', { rayon: 0.5, hauteurNom: 0.55, position: [0, 0, 0] })}><Ciseaux g={g} /></Interactif>
      {[lab('cornee', e >= 2), lab('iris', e >= 3), lab('cristallin', e >= 4), lab('avant', e >= 5), lab('vitree', e >= 6)]}
      {e >= 1 && e < 5 && <Etiquette position={dans(-R * 1.45, 0.42, 0.1).toArray()}>nerf optique</Etiquette>}
      {e >= 7 && <Etiquette position={dans(R * 0.95, -0.1, 0).toArray()}>rétine</Etiquette>}
    </>
  );
}
/** Centre de la page, agrandi 1,9 fois. */
const journalLoupe = () =>
  une('dis-loupe', () => {
    const t = journal(1).clone();
    const k = 1 / 1.9;
    // Un disque de rayon 0,25 sur une page de 1,3 × 0,92.
    t.repeat.set((0.5 / 1.3) * k, (0.5 / 0.92) * k);
    t.offset.set(0.5 - t.repeat.x / 2, 0.5 - t.repeat.y / 2);
    t.needsUpdate = true;
    return t;
  });
