'use client';
// Œil humain agrandi, ouvert par un plan vertical : la lumière arrive par la gauche (−x).
// Rayon 1 ; les tuniques, le cristallin, le corps ciliaire, la papille et les vaisseaux sont en volume.
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useSuivi } from '../cadre/pieces';
import { alea } from '../svt3d/bruit';
import { une } from '../commun/mesures';
import { toile } from './Projection';

const DEMI = [Math.PI / 2, Math.PI];
/** Demi-surface de révolution autour de l'axe optique ; `pts` : [rayon, distance vers l'avant]. */
const demi = (cle, pts, n = 56) => une(`oeil-${cle}`, () => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), n, ...DEMI).rotateZ(Math.PI / 2));
const arc = (r, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => [r * Math.sin(a + ((b - a) * i) / n), r * Math.cos(a + ((b - a) * i) / n)]);
const OUV = 0.52;
/** Rayon intérieur : la rétine est à x = RETINE sur l'axe. */
export const RETINE = 0.9;
/** Plan du cristallin et de l'iris. */
export const CRISTALLIN = -0.62;
const mat = (cle, o) => une(`oeil-mat-${cle}`, () => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.55, ...o }));
const bande = (r0, r1) => [r0, r1, 72, 1, -Math.PI + OUV + 0.02, Math.PI * 2 - 2 * OUV - 0.04];

function irisTexture() {
  return toile('iris-coupe', 512, 128, (g, l, h) => {
    const r = alea(9);
    const d = g.createLinearGradient(0, 0, 0, h);
    d.addColorStop(0, '#2a1509');
    d.addColorStop(0.5, '#7a4820');
    d.addColorStop(1, '#2a1509');
    g.fillStyle = d;
    g.fillRect(0, 0, l, h);
    for (let i = 0; i < 380; i++) {
      g.strokeStyle = r() > 0.5 ? `rgba(206,140,72,${0.1 + r() * 0.3})` : `rgba(24,10,4,${0.15 + r() * 0.3})`;
      g.lineWidth = 0.8 + r() * 1.6;
      const x = r() * l;
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + (r() - 0.5) * 14, h * 0.3, x + (r() - 0.5) * 14, h * 0.7, x + (r() - 0.5) * 10, h);
      g.stroke();
    }
  });
}
const fondTexture = () =>
  toile('fond-oeil', 512, 512, (g, l) => {
    const r = alea(31);
    g.fillStyle = '#c2512d';
    g.fillRect(0, 0, l, l);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(240,140,84,${r() * 0.14})` : `rgba(110,24,14,${r() * 0.14})`;
      g.beginPath();
      g.arc(r() * l, r() * l, 2 + r() * 12, 0, 7);
      g.fill();
    }
  });
/** Vaisseaux de la rétine : ils rayonnent depuis la papille et contournent la tache jaune. */
function vaisseaux() {
  return une('oeil-vaisseaux', () => {
    const r = alea(12);
    const sur = (a, b, R = RETINE - 0.006) => new THREE.Vector3(R * Math.cos(a) * Math.cos(b), R * Math.sin(a), -R * Math.cos(a) * Math.sin(b));
    const l = [];
    const pousser = (a, b, da, db, n, e, prof) => {
      const p = [];
      for (let i = 0; i <= n; i++) {
        p.push(sur(a, Math.max(0.03, b)));
        a += da;
        b += db;
        da += (r() - 0.5) * 0.03;
        db += (r() - 0.5) * 0.03;
        if (prof < 2 && i > 1 && r() < 0.4) pousser(a, b, da * 0.7 + (r() - 0.5) * 0.12, db * 0.7 + (r() - 0.5) * 0.12, Math.ceil(n * 0.6), e * 0.6, prof + 1);
      }
      l.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), n * 4, e, 5), prof % 2 || r() > 0.5]);
    };
    for (const [da, db] of [[0.13, 0.04], [0.09, 0.12], [-0.1, 0.05], [-0.07, 0.12], [0.02, 0.15]]) pousser(-0.3, 0.05, da, db, 8, 0.0085, 0);
    return l;
  });
}
/**
 * `effort` : accommodation de 0 à 1 ; `pupille` : rayon de la pupille ; `onPart` (facultatif) : appelé
 * avec le nom de la partie touchée.
 */
export function OeilCoupe({ effort = 0, pupille = 0.15, muscles = true, onPart, ...props }) {
  const cristallin = useRef();
  useSuivi(effort, (v) => cristallin.current?.scale.set(0.125 + 0.06 * v, 0.33 - 0.03 * v, 0.33 - 0.03 * v), 4);
  const part = (id) => (onPart ? { onClick: (e) => (e.stopPropagation(), onPart(id)) } : {});
  const iris = useMemo(irisTexture, []);
  const fond = useMemo(fondTexture, []);
  const fibres = useMemo(() => Array.from({ length: 13 }, (_, i) => (i / 12) * Math.PI), []);
  const verre = une('oeil-verre', () => new THREE.MeshPhysicalMaterial({ color: '#d8f0fa', transparent: true, opacity: 0.32, roughness: 0.03, clearcoat: 1, envMapIntensity: 2.2, side: THREE.DoubleSide, depthWrite: false }));
  const lentille = une('oeil-cristallin', () => new THREE.MeshPhysicalMaterial({ color: '#fbe9bd', transparent: true, opacity: 0.55, roughness: 0.06, clearcoat: 1, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false }));
  return (
    <group {...props}>
      {/* sclérotique et rétine en volume, moitié du fond */}
      <mesh geometry={demi('sclere', arc(1, OUV, Math.PI))} material={mat('sclere', { color: '#f3ece2', roughness: 0.35 })} castShadow receiveShadow {...part('sclerotique')} />
      <mesh geometry={demi('retine', arc(RETINE, OUV + 0.12, Math.PI))} receiveShadow {...part('retine')}>
        <meshStandardMaterial map={fond} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {vaisseaux().map(([g, rouge], i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color={rouge ? '#8f1712' : '#5a1020'} roughness={0.4} />
        </mesh>
      ))}
      {/* tranches des trois tuniques */}
      {[[0.955, 1, '#efe5d8', 'sclerotique'], [0.925, 0.955, '#4b1a14', 'choroide'], [RETINE, 0.925, '#e88f5f', 'retine']].map(([a, b, c, id]) => (
        <mesh key={id} position={[0, 0, 0.001]} {...part(id)}>
          <ringGeometry args={bande(a, b)} />
          <meshStandardMaterial color={c} roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* humeur vitrée */}
      <mesh position={[0.1, 0, -0.002]} renderOrder={2} {...part('vitre')}>
        <circleGeometry args={[RETINE - 0.08, 64]} />
        <meshBasicMaterial color="#bfe0ef" transparent opacity={0.07} depthWrite={false} />
      </mesh>
      {/* tache jaune et papille */}
      <mesh position={[RETINE - 0.012, 0, -0.05]} rotation={[0, -Math.PI / 2, 0]} {...part('tache')}>
        <circleGeometry args={[0.055, 24]} />
        <meshStandardMaterial color="#e9b93b" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <group rotation={[0, 0, -0.32]} {...part('nerf')}>
        <mesh position={[0.955, 0, -0.004]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.12, 28, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#f6e3b4" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[1.24, -0.03, -0.004]} rotation={[0, 0, Math.PI / 2 - 0.1]} castShadow>
          <cylinderGeometry args={[0.115, 0.13, 0.52, 28, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#e9d3a0" roughness={0.65} side={THREE.DoubleSide} />
        </mesh>
        {[-0.07, -0.035, 0, 0.035, 0.07].map((y) => (
          <mesh key={y} position={[1.2, y - 0.02, 0.002]} rotation={[0, 0, Math.PI / 2 - 0.1]}>
            <cylinderGeometry args={[0.006, 0.007, 0.58, 6]} />
            <meshStandardMaterial color="#c99a52" />
          </mesh>
        ))}
      </group>
      {/* cornée : dôme transparent et sa tranche */}
      <group position={[-0.44, 0, 0]} {...part('cornee')}>
        <mesh geometry={demi('cornee', arc(0.64, 0, 0.9))} material={verre} renderOrder={5} />
        <mesh position={[0, 0, 0.003]}>
          <ringGeometry args={[0.6, 0.64, 40, 1, Math.PI - 0.9, 1.8]} />
          <meshStandardMaterial color="#a9d4e6" roughness={0.3} transparent opacity={0.85} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* iris et sa tranche */}
      <group {...part('iris')}>
        <mesh geometry={demi(`iris-${pupille.toFixed(3)}`, [[pupille, 0.76], [0.3, 0.775], [0.5, 0.79]])}>
          <meshStandardMaterial map={iris} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
        {[1, -1].map((s) => (
          <mesh key={s} position={[-0.775, (s * (pupille + 0.5)) / 2, 0]} rotation={[0, 0, s * 0.08]}>
            <boxGeometry args={[0.035, 0.5 - pupille, 0.012]} />
            <meshStandardMaterial color="#5f3517" roughness={0.6} />
          </mesh>
        ))}
      </group>
      {/* corps ciliaire et ligaments du cristallin */}
      <mesh geometry={demi('ciliaire', [[0.49, 0.74], [0.42, 0.69], [0.43, 0.6], [0.53, 0.56], [0.68, 0.58]])} material={mat('ciliaire', { color: '#8c4634' })} {...part('ciliaire')} />
      {[1, -1].map((s) => (
        <mesh key={s} position={[-0.65, s * 0.5, 0]} scale={[1.2, 1, 0.12]}>
          <sphereGeometry args={[0.085, 18, 12]} />
          <meshStandardMaterial color="#a35540" roughness={0.6} />
        </mesh>
      ))}
      {fibres.map((a) => (
        <mesh key={a} position={[CRISTALLIN, 0.38 * Math.cos(a), -0.38 * Math.sin(a)]} rotation={[-a, 0, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.13, 5]} />
          <meshStandardMaterial color="#efe3cf" />
        </mesh>
      ))}
      <group position={[CRISTALLIN, 0, 0]} {...part('cristallin')}>
        <mesh ref={cristallin} material={lentille} renderOrder={6}>
          <sphereGeometry args={[1, 40, 28]} />
        </mesh>
      </group>
      {/* muscles qui orientent l'œil */}
      {muscles &&
        [1, -1].map((s) => (
          <mesh key={s} geometry={une('oeil-muscle', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.2, 1.005], [0.15, 1.03], [0.55, 0.92], [0.95, 0.68], [1.4, 0.42]].map(([x, y]) => new THREE.Vector3(x, y, 0))), 30, 0.055, 14))} position={[0, 0, -0.14]} scale={[1, s, 3.2]} castShadow {...part('muscle')}>
            <meshStandardMaterial color="#a13a2c" roughness={0.55} side={THREE.DoubleSide} />
          </mesh>
        ))}
    </group>
  );
}
