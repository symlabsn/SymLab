'use client';

// Globe de repérage : parallèles et méridiens tous les 15°, équateur et méridien
// de Greenwich mis en valeur, point P réglé par sa latitude et sa longitude,
// arcs qui montrent les deux angles. Contours de l'Afrique et de l'Amérique du
// Sud très simplifiés (repères visuels seulement).

import { useMemo } from 'react';
import { Html, Line } from '@react-three/drei';
import { sphere as S } from '@/modules/simulations';
import Stage3D from '../Stage3D';

const R = 2;
const V = (lat, lon, r = R) => {
  const p = S.versCartesien(lat, lon, r);
  return [p.x, p.y, p.z];
};
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

const AFRIQUE = [[35.8, -5.9], [35.2, -2], [37, 10], [33, 11], [32.5, 15], [31, 20], [32.5, 23], [31.5, 25], [31.3, 32], [29.9, 32.6], [22, 36.8], [15.6, 39.4], [12.6, 43.3], [11.8, 51.2], [2, 45.3], [-4, 39.7], [-10.5, 40.4], [-15, 40.7], [-20, 35], [-25.9, 32.6], [-29.9, 31], [-34, 25.6], [-34.8, 20], [-33.9, 18.4], [-29, 16.5], [-22.9, 14.5], [-17, 11.8], [-12, 13.7], [-8.8, 13.2], [-6, 12.3], [-1, 9], [4, 9.5], [4.3, 7], [6.4, 3.4], [5.6, -0.2], [4.4, -7.5], [6.3, -10.8], [8.5, -13.2], [11, -15], [12.5, -16.7], [14.7, -17.5], [16, -16.5], [21, -17], [27, -13.2], [31.5, -9.8], [33.6, -7.6], [35.8, -5.9]];
const MADAGASCAR = [[-12, 49.3], [-17, 50], [-25.5, 47], [-23.4, 43.7], [-16, 44.4], [-12, 49.3]];
const AMERIQUE_SUD = [[12, -72], [11, -64], [8.5, -60], [5, -52], [0, -50], [-5, -35.5], [-8, -35], [-13, -38.5], [-23, -43], [-25.5, -48], [-34.9, -56.2], [-38.7, -62.3], [-42, -64], [-47, -67.5], [-52.5, -68.5], [-55, -67], [-53, -71], [-45, -74], [-37, -73.5], [-30, -71.5], [-18.5, -70.3], [-14, -76.3], [-5, -81], [-1, -80.5], [2, -78.8], [7, -77.8], [9, -79.5], [12, -72]];

function contour(points) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [a, b] = [points[i], points[i + 1]];
    for (let k = 0; k < 6; k += 1) out.push(V(a[0] + ((b[0] - a[0]) * k) / 6, a[1] + ((b[1] - a[1]) * k) / 6, R * 1.004));
  }
  out.push(V(...points[points.length - 1], R * 1.004));
  return out;
}

const parallel = (lat, r = R * 1.002) => range(-180, 180, 96).map((lon) => V(lat, lon, r));
const meridian = (lon, r = R * 1.002) => range(-90, 90, 64).map((lat) => V(lat, lon, r));

function Tag({ position, children, tone }) {
  return (
    <Html position={position} center zIndexRange={[4, 0]} style={{ pointerEvents: 'none' }}>
      <span className="s3d-tag" data-tone={tone}>{children}</span>
    </Html>
  );
}

export default function SphereScene({ lat, lon, follow, labels }) {
  const grid = useMemo(() => ({
    parallels: range(-75, 75, 10).filter((l) => l !== 0).map((l) => parallel(l)),
    meridians: range(-165, 180, 23).filter((l) => l !== 0).map((l) => meridian(l)),
    equator: parallel(0, R * 1.004),
    greenwich: meridian(0, R * 1.004),
    coasts: [contour(AFRIQUE), contour(MADAGASCAR), contour(AMERIQUE_SUD)],
  }), []);

  const P = V(lat, lon, R * 1.01);
  const latArc = useMemo(() => range(0, lat, 32).map((a) => V(a, lon, R * 1.015)), [lat, lon]);
  const lonArc = useMemo(() => range(0, lon, 48).map((a) => V(0, a, R * 1.015)), [lon]);
  const curParallel = useMemo(() => parallel(lat, R * 1.008), [lat]);
  const curMeridian = useMemo(() => meridian(lon, R * 1.008), [lon]);
  const rot = follow ? [(lat * Math.PI) / 180 * 0.6, (-lon * Math.PI) / 180, 0] : [0.25, 0.3, 0];

  return (
    <Stage3D camera={[0, 0.6, 6.4]} minDistance={3.2} maxDistance={12} label="Globe terrestre avec parallèles et méridiens">
      <group rotation={rot}>
        <mesh>
          <sphereGeometry args={[R, 64, 48]} />
          <meshStandardMaterial color="#CBE7F2" emissive="#9CCADB" emissiveIntensity={0.35} roughness={0.9} />
        </mesh>
        {grid.parallels.map((pts, i) => <Line key={`p${i}`} points={pts} color="#7FA9B9" lineWidth={1} />)}
        {grid.meridians.map((pts, i) => <Line key={`m${i}`} points={pts} color="#7FA9B9" lineWidth={1} />)}
        {grid.coasts.map((pts, i) => <Line key={`c${i}`} points={pts} color="#2E6B3F" lineWidth={2} />)}
        <Line points={grid.equator} color="#0E7C86" lineWidth={3} />
        <Line points={grid.greenwich} color="#A63B26" lineWidth={3} />
        <Line points={[[0, -R * 1.25, 0], [0, R * 1.25, 0]]} color="#526D75" lineWidth={1.5} dashed dashSize={0.08} gapSize={0.06} />

        {/* parallèle et méridien du point */}
        <Line points={curParallel} color="#F2A900" lineWidth={2.5} />
        <Line points={curMeridian} color="#A63460" lineWidth={2.5} />
        {/* angles : rayons du centre et arcs */}
        <Line points={[[0, 0, 0], V(lat, lon)]} color="#0F2A33" lineWidth={1.5} />
        <Line points={[[0, 0, 0], V(0, lon)]} color="#0F2A33" lineWidth={1.5} dashed dashSize={0.06} gapSize={0.05} />
        {lat !== 0 && <Line points={latArc} color="#A63460" lineWidth={5} />}
        {lon !== 0 && <Line points={lonArc} color="#0E7C86" lineWidth={5} />}

        {S.LIEUX.map((l) => (
          <mesh key={l.id} position={V(l.lat, l.lon, R * 1.006)}>
            <sphereGeometry args={[0.03, 12, 8]} />
            <meshBasicMaterial color="#0F2A33" />
          </mesh>
        ))}
        <mesh position={P}>
          <sphereGeometry args={[0.075, 20, 16]} />
          <meshStandardMaterial color="#F2A900" emissive="#F2A900" emissiveIntensity={0.4} />
        </mesh>

        {labels && (
          <>
            <Tag position={V(lat, lon, R * 1.22)} tone="warn">P</Tag>
            <Tag position={[0, R * 1.32, 0]}>Pôle Nord</Tag>
            <Tag position={[0, -R * 1.32, 0]}>Pôle Sud</Tag>
            <Tag position={V(0, lon > -40 && lon < 40 ? 90 : 0, R * 1.12)}>Équateur</Tag>
            <Tag position={V(lat > 30 ? -30 : 45, 0, R * 1.12)}>Greenwich</Tag>
            <Tag position={V(14.69, -17.45, R * 1.1)}>Dakar</Tag>
          </>
        )}
      </group>
    </Stage3D>
  );
}
