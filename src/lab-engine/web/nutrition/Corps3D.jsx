'use client';
// Corps transparent d'un personnage fictif et grande loupe : à gauche où cela se passe, à droite
// ce qui change quand un nutriment manque ou dépasse.
import { useMemo } from 'react';
import * as THREE from 'three';
import { INFO_EFFET, NOM_STADE, STADES } from '@/lab-engine/models/nutrition/modele';
import { Etiquette, Laboratoire } from '../svt3d/Ambiance';
import { CorpsTransparent, PresentoirCorps } from '../svt3d/corps';
import { Bulle } from '../svt3d/loupe';
import { EFFET_3D, FOND, useDouce } from './Effets3D';

export const cadrageCorps = (aspect) => {
  const d = aspect < 1 ? 3.1 / Math.max(0.42, aspect) : 3.15;
  return { position: [aspect < 1 ? 0.5 : 0.36, 0.95 + d * 0.08, d], cible: [aspect < 1 ? 0.5 : 0.33, aspect < 1 ? 0.72 : 0.76, 0] };
};
/** Point du corps (avant, haut, côté) d'où part la loupe, et organe éclairé s'il est dessiné. */
const OU = { fer: [[0.03, 0.922, -0.012], 'coeur'], calcium: [[0.03, 0.42, 0.075]], iode: [[0.05, 1.045, 0]], vitA: [[0.085, 1.168, 0.032]], vitC: [[0.09, 1.112, 0.01]], protides: [[0.0, 0.88, 0.155]], sucre: [[0.09, 1.112, -0.01]], graisses: [[0.03, 0.94, 0], 'coeur'] };
const E = 1.22;
const LOUPE = [0.7, 1.04, 0.2];
const R = 0.46;

export default function Corps({ n }) {
  const i = INFO_EFFET[n.effet];
  const k = useDouce(n.stade / STADES);
  const Effet = EFFET_3D[n.effet];
  const [p, organe] = OU[n.effet];
  const point = useMemo(() => new THREE.Vector3(-p[2] * E - 0.3, p[1] * E + 0.04, p[0] * E), [p]);
  const lien = useMemo(() => {
    const d = new THREE.Vector3(...LOUPE).sub(point);
    const bord = new THREE.Vector3(...LOUPE).addScaledVector(d.clone().setZ(0).normalize(), -R * 1.06);
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([point.clone().setZ(point.z + 0.02), point.clone().lerp(bord, 0.5).setZ(0.3), bord]), 40, 0.0055, 8);
  }, [point]);
  return (
    <>
      <Laboratoire table={[7, 4]} moderne plateau="verre" etendueOmbres={2} />
      <group position={[-0.3, 0, 0]}>
        <PresentoirCorps l={0.86} h={1.68} />
        <CorpsTransparent position={[0, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} scale={E} organe={organe ?? null} />
      </group>
      <mesh position={point} renderOrder={12}>
        <sphereGeometry args={[0.022, 20, 14]} />
        <meshBasicMaterial color="#ffcf3a" toneMapped={false} depthTest={false} transparent />
      </mesh>
      <mesh geometry={lien} renderOrder={11}>
        <meshBasicMaterial color="#ffcf3a" toneMapped={false} depthTest={false} transparent opacity={0.9} />
      </mesh>
      <Bulle position={LOUPE} rayon={R} fond={FOND[n.effet]}>
        <Effet key={n.effet} k={k} />
      </Bulle>
      <Etiquette position={[LOUPE[0], LOUPE[1] + R + 0.12, LOUPE[2]]} variante={`cu-tag nu-stade nu-stade--${n.stade}`}>
        {n.effet === 'vitA' ? 'La vue au crépuscule' : `À la loupe : ${i.organe.split(',')[0]}`} · {NOM_STADE[n.stade].toLowerCase()}
      </Etiquette>
    </>
  );
}
