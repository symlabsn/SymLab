'use client';
// Quatre colonnes de terre sèche : on verse la même eau, on suit le front d'humidité et l'eau recueillie.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { EAU_VERSEE, composition } from '@/lab-engine/models/sols/modele';
import { ECHANTILLONS } from '@/lab-engine/models/sols/moteur';
import { useLiberer } from '../fougere/pieces';
import { Interactif, Laboratoire, TEMPS, useAmbiance } from '../svt3d/Ambiance';
import { bosseler, revolution } from '../svt3d/geometrie';
import { coton, repeter, sol } from '../svt3d/textures';
import { useVerre } from '../svt3d/verrerie';
import { NOM_ECHANTILLON } from './affichage';
import { Chevalet, FondSalle, couleurTerre, useToile } from './pieces';

const R = 0.62; // tube
const RB = 0.66; // bécher
const X = [-2.7, -0.9, 0.9, 2.7];
const S0 = 0.42; // socle du bécher
const Y0 = 2.8; // bas de la terre
const HT = 2.7; // hauteur de terre
const HB = 1.7; // hauteur utile du bécher (250 mL)
const HE = 1.25; // hauteur de 250 mL au-dessus de la terre
export const cadrageEau = (aspect) => {
  const etroit = aspect < 0.95;
  const d = 18.8 * (etroit ? 0.98 / aspect : 1);
  const cible = [etroit ? d * 0.035 : -0.25, 3.3 - (aspect < 0.9 ? d * 0.09 : 0.45), 0];
  return { position: [cible[0] + d * 0.06, cible[1] + d * 0.12, d * 0.98], cible };
};
export const LIMITES_EAU = { min: 3, max: 32, polaire: 1.55 };

function GraduationsBecher() {
  const t = useToile(
    192,
    512,
    (x, l, H) => {
      x.clearRect(0, 0, l, H);
      x.fillStyle = 'rgba(255,255,255,.82)';
      x.fillRect(0, 0, l, H);
      x.fillStyle = '#10224a';
      x.textAlign = 'right';
      x.textBaseline = 'middle';
      for (let v = 0; v <= 250; v += 10) {
        const y = H - 3 - (v / 250) * (H - 6);
        x.fillRect(0, y - 2, v % 50 ? 30 : 60, 4);
        if (v % 50 === 0 && v) {
          x.font = '800 50px system-ui, sans-serif';
          x.fillText(String(v), l - 8, Math.max(26, y));
        }
      }
    },
    'becher-250',
  );
  return (
    <mesh position={[0, 0.05 + HB / 2, 0]} renderOrder={8}>
      <cylinderGeometry args={[RB + 0.012, RB + 0.012, HB, 20, 1, true, -0.28, 0.56]} />
      <meshBasicMaterial map={t} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Colonne({ x, id, c, k, verse, actif, onSelect }) {
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const verre = useVerre({ opacite: 0.08, bord: 0.6 });
  const g = useMemo(
    () => ({
      tube: revolution([[R + 0.02, 0], [R + 0.02, HT + HE + 0.45], [R + 0.05, HT + HE + 0.47]], 44),
      becher: revolution([[0, 0], [RB - 0.05, 0], [RB, 0.05], [RB, HB + 0.35], [RB + 0.05, HB + 0.4]], 44),
      terre: new THREE.CylinderGeometry(R, R, 1, 44, 1, true).translate(0, 0.5, 0),
      dessus: bosseler(new THREE.CircleGeometry(R, 44, 0, 6.283).rotateX(-1.571), 0.015, 5, x),
      eau: new THREE.CylinderGeometry(R - 0.005, R - 0.005, 1, 40).translate(0, 0.5, 0),
      eauB: new THREE.CylinderGeometry(RB - 0.03, RB - 0.03, 1, 40).translate(0, 0.5, 0),
      goutte: new THREE.SphereGeometry(0.055, 14, 10).scale(1, 1.35, 1),
    }),
    [x],
  );
  useLiberer(g);
  const cle = `${c.sable}-${c.limon}-${c.argile}-${c.humus}`;
  const m = useMemo(() => {
    const q = couleurTerre(c);
    const t = repeter(sol(c.argile > 30 ? 'boue' : 'savane'), 2.2, 1.6);
    // La texture donne le grain, la couleur vient de la composition.
    const clair = new THREE.Color(c.argile > 30 ? '#6a523a' : '#bf9c6c');
    const corr = (w) => new THREE.Color((q.r / clair.r) * w, (q.g / clair.g) * w, (q.b / clair.b) * w);
    return {
      sec: new THREE.MeshStandardMaterial({ ...t, roughnessMap: null, color: corr(1.05), roughness: 0.97 }),
      mouille: new THREE.MeshPhysicalMaterial({ ...t, roughnessMap: null, color: corr(0.46), roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 }),
      eau: new THREE.MeshPhysicalMaterial({ color: '#7cc0ec', transparent: true, opacity: 0.55, roughness: 0.04, depthWrite: false }),
      goutte: new THREE.MeshPhysicalMaterial({ color: '#8fcdf2', transparent: true, opacity: 0.85, roughness: 0.03, clearcoat: 1 }),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  useLiberer(m);
  const ouate = useMemo(() => repeter(coton(), 1), []);
  const refs = useRef({});
  const v = useRef(null);
  useFrame((_, dt) => {
    const cible = [k.front, verse ? k.surface / EAU_VERSEE : 0, k.becher / EAU_VERSEE];
    if (!v.current || !anime) v.current = cible;
    let bouge = false;
    v.current = v.current.map((a, i) => {
      const q = a + (cible[i] - a) * (1 - Math.exp(-Math.min(dt, 0.05) * 2.6));
      if (Math.abs(q - cible[i]) < 1e-3) return cible[i];
      bouge = true;
      return q;
    });
    const [front, haut, bas] = v.current;
    const h = refs.current;
    h.mouille.visible = front > 0.004;
    h.mouille.position.y = Y0 + HT * (1 - front);
    h.mouille.scale.y = Math.max(0.001, HT * front);
    h.sec.visible = front < 0.996;
    h.sec.scale.y = Math.max(0.001, HT * (1 - front));
    h.dessus.material = front > 0.004 ? m.mouille : m.sec;
    h.eau.visible = haut > 0.003;
    h.eau.scale.y = Math.max(0.001, HE * haut);
    h.eauB.visible = bas > 0.003;
    h.eauB.scale.y = Math.max(0.001, HB * bas);
    // Goutte à goutte tant que l'eau sort de la terre.
    const coule = verse && k.front >= 1 && !k.finie;
    h.gouttes.visible = coule || (bouge && cible[2] > bas);
    if (h.gouttes.visible) {
      const t = anime ? TEMPS.value * 1.6 : 0.4;
      h.gouttes.children.forEach((o, i) => {
        const q = (t + i / 3) % 1;
        o.position.y = Y0 - 0.32 - q * q * (Y0 - 0.4 - S0 - HB * bas);
      });
      bouge = true;
    }
    if (bouge && anime) invalidate();
  });
  const r = (n) => (e) => void (refs.current[n] = e);
  return (
    <Interactif nom={NOM_ECHANTILLON[id]} position={[x, 0, 0]} rayon={R + 0.2} actif={actif} hauteurNom={Y0 + HT + HE + 0.85} onSelect={onSelect}>
      <mesh ref={r('sec')} geometry={g.terre} material={m.sec} position={[0, Y0, 0]} receiveShadow castShadow />
      <mesh ref={r('mouille')} geometry={g.terre} material={m.mouille} receiveShadow castShadow />
      <mesh ref={r('dessus')} geometry={g.dessus} position={[0, Y0 + HT, 0]} receiveShadow />
      <mesh ref={r('eau')} geometry={g.eau} material={m.eau} position={[0, Y0 + HT + 0.01, 0]} renderOrder={3} />
      <mesh position={[0, Y0 - 0.1, 0]}>
        <cylinderGeometry args={[R, R * 0.96, 0.2, 36]} />
        <meshStandardMaterial {...ouate} color="#f6f4ee" roughness={1} />
      </mesh>
      <mesh geometry={g.tube} material={verre} position={[0, Y0 - 0.24, 0]} renderOrder={6} />
      <group ref={r('gouttes')} visible={false}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} geometry={g.goutte} material={m.goutte} />
        ))}
      </group>
      <mesh position={[0, S0 / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, S0, 1.4]} />
        <meshStandardMaterial color="#eef1f5" roughness={0.45} />
      </mesh>
      <group position={[0, S0, 0]}>
        <mesh ref={r('eauB')} geometry={g.eauB} material={m.eau} position={[0, 0.05, 0]} renderOrder={3} />
        <mesh geometry={g.becher} material={verre} renderOrder={6} />
        <GraduationsBecher />
      </group>
      <Chevalet texte={NOM_ECHANTILLON[id]} actif={actif} largeur={1.5} hauteur={0.4} position={[0, 0, RB + 0.35]} />
    </Interactif>
  );
}
/** Portique qui tient les quatre tubes. */
function Portique() {
  const alu = { color: '#c3cad3', metalness: 0.85, roughness: 0.32 };
  return (
    <group>
      {[-3.75, 3.75].map((x) => (
        <group key={x}>
          <mesh position={[x, 3.3, -0.75]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 6.6, 16]} />
            <meshStandardMaterial {...alu} />
          </mesh>
          <mesh position={[x, 0.07, -0.55]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 0.14, 1.5]} />
            <meshStandardMaterial color="#2c333c" roughness={0.5} />
          </mesh>
        </group>
      ))}
      {[Y0 + 0.35, Y0 + HT + 0.55].map((y) => (
        <group key={y}>
          <mesh position={[0, y, -0.75]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 7.6, 14]} />
            <meshStandardMaterial {...alu} />
          </mesh>
          {X.map((x) => (
            <mesh key={x} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <torusGeometry args={[R + 0.06, 0.035, 10, 44]} />
              <meshStandardMaterial {...alu} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
export default function Eau3D({ s, res, actions }) {
  const { invalidate } = useThree();
  useEffect(() => invalidate(), [s, invalidate]);
  return (
    <>
      <Laboratoire table={[36, 14]} plateau="bois" etendueOmbres={8} fond={false} />
      <FondSalle echelle={1.5} y={5} />
      <Portique />
      {ECHANTILLONS.map((id, i) => (
        <Colonne key={id} x={X[i]} id={id} c={composition(s, id)} k={res.colonnes[id]} verse={s.verse} actif={s.echantillon === id} onSelect={() => actions.echantillon(id)} />
      ))}
    </>
  );
}
