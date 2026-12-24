'use client';
// Pièce cachée au fond d'une bassine : l'eau la fait réapparaître. La position apparente de chaque point
// immergé est calculée pour l'œil (ou la caméra) dans le nuanceur de sommets.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { BASSINE } from '@/lab-engine/models/reflexion/modele';
import { Interactif, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { bois, repeter } from '../svt3d/textures';
import { revolution } from '../svt3d/geometrie';
import { useVerre } from '../svt3d/verrerie';
import { useToile } from '../paillasse/verres';
import { Oeil3D } from '../optique/Oeil3D';
import { Pied, Rayon } from '../optique/Rail';

export const K = 0.088;
export const X0 = -1.55;
const Y0 = 0.05;
export const place = (x, y, z = 0) => [X0 + x * K, Y0 + y * K, z * K];
export const OEIL = place(...BASSINE.oeil);
const [RI, HB] = [BASSINE.r * K, BASSINE.h * K];

const DEPLACE = `
vec4 posMonde = modelMatrix * vec4(transformed, 1.0);
if (refracte > 0.5 && posMonde.y < surfaceEau && cameraPosition.y > surfaceEau) {
  vec2 d = posMonde.xz - cameraPosition.xz;
  float D = max(1e-4, length(d));
  float H = cameraPosition.y - surfaceEau;
  float p = surfaceEau - posMonde.y;
  float a = 0.0; float b = D;
  for (int k = 0; k < 18; k++) {
    float x = 0.5*(a+b);
    if (x/length(vec2(x,H)) < 1.33*(D-x)/length(vec2(D-x,p))) a = x; else b = x;
  }
  vec3 S = vec3(cameraPosition.x + d.x/D*a, surfaceEau, cameraPosition.z + d.y/D*a);
  posMonde.xyz = S + normalize(S - cameraPosition) * distance(S, posMonde.xyz) / 1.33;
}
vec4 mvPosition = viewMatrix * posMonde;
gl_Position = projectionMatrix * mvPosition;`;
/** Rend un matériau sensible à la réfraction par la surface de l'eau. */
function refractant(mat, u) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.surfaceEau = u.surfaceEau;
    s.uniforms.refracte = u.refracte;
    s.vertexShader = `uniform float surfaceEau;\nuniform float refracte;\n${s.vertexShader}`.replace('#include <project_vertex>', DEPLACE);
  };
  mat.customProgramCacheKey = () => 'eau-refraction';
  return mat;
}
function Broc({ verse }) {
  const ref = useRef();
  const k = useRef(0);
  const geo = useMemo(() => revolution([[0, 0], [0.36, 0], [0.4, 0.05], [0.42, 0.5], [0.33, 0.85], [0.35, 1.02], [0.33, 1.02], [0.31, 0.85], [0.4, 0.5], [0.38, 0.07], [0, 0.05]], 48), []);
  const verre = useVerre({ opacite: 0.14, bord: 0.6 });
  const { anime } = useAmbiance();
  useFrame((_, dt) => {
    const c = verse.current ? 1 : 0;
    if (!ref.current || k.current === c) return;
    k.current = anime ? THREE.MathUtils.damp(k.current, c, 7, Math.min(dt, 0.05) * rythme()) : c;
    if (Math.abs(k.current - c) < 0.004) k.current = c;
    const v = k.current;
    ref.current.position.set(-3.55 + v * 0.75, v * 1.15, -0.9 + v * 0.75);
    ref.current.rotation.z = -v * 1.05;
  });
  return (
    <group ref={ref} position={[-3.55, 0, -0.9]}>
      <mesh geometry={geo} material={verre} renderOrder={6} />
      <mesh position={[0, 0.3, 0]} renderOrder={3}>
        <cylinderGeometry args={[0.39, 0.37, 0.48, 36]} />
        <meshPhysicalMaterial color="#9ad4ee" transparent opacity={0.4} roughness={0.05} depthWrite={false} />
      </mesh>
      <mesh position={[-0.38, 0.56, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.22, 0.035, 12, 28, Math.PI]} />
        <meshStandardMaterial color="#1f5fae" roughness={0.5} />
      </mesh>
    </group>
  );
}
export function Bassine3D({ m, r, actions, sel, coupe }) {
  const u = useMemo(() => ({ surfaceEau: { value: -10 }, refracte: { value: 0 } }), []);
  const niveau = useRef(m.eau);
  const verse = useRef(false);
  const [surface, volume, jet] = [useRef(), useRef(), useRef()];
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const piece = useToile(
    (g, l) => {
      const c = l / 2;
      const d = g.createRadialGradient(c * 0.7, c * 0.7, 0, c, c, c);
      d.addColorStop(0, '#ffe9a6');
      d.addColorStop(1, '#c08a22');
      g.fillStyle = d;
      g.fillRect(0, 0, l, l);
      g.strokeStyle = '#8a5f12';
      g.lineWidth = l * 0.035;
      g.beginPath();
      g.arc(c, c, c * 0.86, 0, 7);
      g.stroke();
      g.fillStyle = '#7a5210';
      g.font = `900 ${l * 0.42}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('100', c, c * 1.06);
    },
    'piece-100',
    256,
    256,
  );
  const mats = useMemo(() => {
    const cs = { side: THREE.DoubleSide };
    return {
      email: refractant(new THREE.MeshPhysicalMaterial({ color: '#f3f5f4', roughness: 0.25, clearcoat: 0.8, ...cs }), u),
      piece: refractant(new THREE.MeshStandardMaterial({ metalness: 0.55, roughness: 0.35, emissive: '#ffffff', emissiveIntensity: 0.12 }), u),
      tranche: refractant(new THREE.MeshStandardMaterial({ color: '#c99a35', metalness: 0.7, roughness: 0.35 }), u),
      baton: refractant(new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.3, 3) }), u),
      dehors: new THREE.MeshPhysicalMaterial({ color: '#2f6fb5', roughness: 0.3, clearcoat: 0.8, ...cs }),
    };
  }, [u]);
  useEffect(() => () => Object.values(mats).forEach((x) => x.dispose()), [mats]);
  useEffect(() => {
    mats.piece.map = piece;
    mats.piece.emissiveMap = piece;
    mats.piece.needsUpdate = true;
    u.refracte.value = coupe ? 0 : 1;
    invalidate();
  });
  // demi-bassine vue en coupe, ou bassine entière
  const arc = coupe ? [Math.PI / 2, Math.PI] : [0, Math.PI * 2];
  const { dedans, dehors } = useMemo(() => {
    const tour = (pts) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 72, ...arc);
    const fond = Array.from({ length: 15 }, (_, i) => [0.001 + (i / 14) * (RI - 0.12), 0]);
    const coin = Array.from({ length: 6 }, (_, i) => [RI - 0.12 + Math.sin((i / 5) * Math.PI / 2) * 0.12, 0.12 - Math.cos((i / 5) * Math.PI / 2) * 0.12]);
    const mur = Array.from({ length: 14 }, (_, i) => [RI, 0.12 + (i / 13) * (HB - 0.12)]);
    return {
      dedans: tour([...fond, ...coin, ...mur]),
      dehors: tour([[0.001, -Y0 + 0.004], [RI * 0.8, -Y0 + 0.004], [RI * 0.96, -0.01], [RI + 0.045, 0.14], [RI + 0.045, HB - 0.02], [RI + 0.1, HB + 0.005], [RI + 0.06, HB + 0.03], [RI, HB]]),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coupe]);
  useFrame((_, dt) => {
    const e = m.eau - niveau.current;
    verse.current = e > 0.02;
    const pas = Math.min(dt, 0.05) * rythme() * 6;
    niveau.current = !anime || Math.abs(e) < 0.02 ? m.eau : niveau.current + Math.sign(e) * Math.min(Math.abs(e), pas);
    const h = niveau.current * K;
    u.surfaceEau.value = niveau.current > 0.05 ? Y0 + h : -10;
    surface.current.visible = volume.current.visible = niveau.current > 0.05;
    surface.current.position.y = Y0 + h;
    volume.current.scale.y = Math.max(0.001, h);
    volume.current.position.y = Y0 + h / 2;
    if (jet.current) jet.current.visible = verse.current;
    if (Math.abs(e) > 1e-3) invalidate();
  });
  const S = place(...r.vue.sortie, 0.3);
  const I = place(...r.vue.image, 0.3);
  const P = place(BASSINE.piece, 0.15, 0.3);
  const bord = (() => {
    const [a, b] = [r.vue.sortie, BASSINE.oeil];
    const t = (BASSINE.r - a[0]) / (b[0] - a[0]);
    return place(BASSINE.r, a[1] + t * (b[1] - a[1]), 0.3);
  })();
  const demi = coupe ? [Math.PI / 2, Math.PI] : [0, Math.PI * 2];
  return (
    <>
      <Interactif nom={`Bassine, ${m.eau} cm d’eau`} position={[X0, Y0, 0]} rayon={RI} halo={false} hauteurNom={HB + 0.6} actif={sel === 'bassine-piece'} onSelect={() => actions.voir('bassine-piece')}>
        <mesh geometry={dedans} material={mats.email} receiveShadow />
        <mesh geometry={dehors} material={mats.dehors} castShadow receiveShadow />
      </Interactif>
      <group position={place(BASSINE.piece, 0.1)}>
        <mesh material={mats.tranche}>
          <cylinderGeometry args={[1.3 * K, 1.3 * K, 0.2 * K, 40, 1, true]} />
        </mesh>
        <mesh material={mats.piece} position={[0, 0.1 * K, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <circleGeometry args={[1.3 * K, 40]} />
        </mesh>
      </group>
      <group position={place(-6.5, 9, -5.5)} rotation={[0, 0, 0.62]}>
        <mesh material={mats.baton} castShadow>
          <cylinderGeometry args={[0.35 * K, 0.35 * K, 22 * K, 14, 90]} />
        </mesh>
      </group>
      <mesh ref={surface} position={[X0, Y0, 0]} renderOrder={4}>
        <cylinderGeometry args={[RI - 0.004, RI - 0.004, 0.002, 64, 1, false, coupe ? Math.PI / 2 : 0, demi[1]]} />
        <meshPhysicalMaterial color="#a9dcf2" transparent opacity={coupe ? 0.4 : 0.2} roughness={0.04} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={volume} position={[X0, Y0, 0]} renderOrder={3} visible={coupe}>
        <cylinderGeometry args={[RI - 0.004, RI - 0.004, 1, 64, 1, false, coupe ? Math.PI / 2 : 0, demi[1]]} />
        <meshPhysicalMaterial color="#6fbfe6" transparent opacity={coupe ? 0.3 : 0} roughness={0.1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={jet} position={[X0 - 0.72, 0.85, -0.12]} visible={false}>
        <cylinderGeometry args={[0.035, 0.05, 1.45, 14]} />
        <meshPhysicalMaterial color="#bfe6f6" transparent opacity={0.65} roughness={0.05} />
      </mesh>
      <Interactif nom="Broc d’eau" position={[0, 0, 0]} rayon={0.01} halo={false} hauteurNom={1.4} actif={sel === 'broc-eau'} onSelect={() => actions.eau(m.eau >= BASSINE.eauMax ? 0 : m.eau + 1)}>
        <Broc verse={verse} />
      </Interactif>
      {coupe && (
        <>
          <Interactif nom="Œil de l’observateur" position={OEIL} rayon={0.5} halo={false} hauteurNom={0.6} actif={sel === 'oeil-observateur'} onSelect={() => actions.parLOeil()}>
            <group rotation={[0.66, -Math.PI / 2, 0, 'YXZ']} scale={0.55}>
              <Oeil3D pupille={3.4} support={false} />
            </group>
            <group position={[0, -OEIL[1], 0]}>
              <Pied h={OEIL[1] - 0.3} />
            </group>
          </Interactif>
          {m.eau > 0 && <Rayon de={P} vers={S} couleur="#ffb01f" r={0.013} taille={0.55} pas={0.45} />}
          <Rayon de={m.eau > 0 ? S : P} vers={r.vue.visible ? OEIL : bord} couleur={r.vue.visible ? '#ffb01f' : '#ff4d4d'} r={0.013} taille={0.55} pas={0.6} />
          {m.eau > 0 && (
            <>
              {[0, 1, 2, 3, 4].map((i) => {
                const f = (t) => S.map((x, k) => x + (I[k] - x) * t);
                return <Rayon key={i} de={f(i / 5)} vers={f((i + 0.55) / 5)} couleur="#ffffff" r={0.009} fleches={false} />;
              })}
              <group position={I} scale={[1, 1, 1]}>
                <mesh rotation={[0, 0, 0]}>
                  <cylinderGeometry args={[1.3 * K, 1.3 * K, 0.16 * K, 36]} />
                  <meshBasicMaterial color="#ffe9a6" transparent opacity={0.55} depthWrite={false} />
                </mesh>
              </group>
            </>
          )}
        </>
      )}
    </>
  );
}
