'use client';
// Instruments de terrain réalistes (bibliothèque SVT) : thermomètre à alcool sur sa planchette,
// hygromètre à aiguille, luxmètre numérique. Ils affichent la valeur que donne le modèle
// scientifique (jamais une valeur décorative) ; null = instrument posé mais sans lecture.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { bois, metalBrosse, repeter } from './textures';

function toile(l, h) {
  const c = document.createElement('canvas');
  c.width = l;
  c.height = h;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return { c, t, x: c.getContext('2d') };
}

const POLICE = '"Lato", "Segoe UI", Arial, sans-serif';

/** Piquet planté dans le sol qui porte un instrument. */
function Piquet({ hauteur = 0.9 }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 0.2, 1.5), roughness: 0.75 }), []);
  return (
    <mesh position={[0, hauteur / 2, 0]} material={mat} castShadow>
      <boxGeometry args={[0.04, hauteur, 0.04]} />
    </mesh>
  );
}

/** Thermomètre à alcool (−10 °C à 50 °C) sur planchette graduée. */
export function Thermometre({ valeur = null, ...props }) {
  const echelle = useMemo(() => {
    const e = toile(96, 512);
    const { x } = e;
    x.fillStyle = '#f6f1e4';
    x.fillRect(0, 0, 96, 512);
    x.strokeStyle = '#1d2433';
    x.fillStyle = '#1d2433';
    x.font = `700 20px ${POLICE}`;
    for (let T = -10; T <= 50; T += 1) {
      const y = 470 - ((T + 10) / 60) * 420;
      const long = T % 10 === 0 ? 26 : T % 5 === 0 ? 18 : 10;
      x.lineWidth = T % 10 === 0 ? 2.5 : 1.2;
      x.beginPath();
      x.moveTo(56, y);
      x.lineTo(56 + long * 0.6, y);
      x.stroke();
      if (T % 10 === 0) x.fillText(String(T), 6, y + 7);
    }
    x.font = `700 24px ${POLICE}`;
    x.fillText('°C', 30, 500);
    e.t.needsUpdate = true;
    return e;
  }, []);
  const mats = useMemo(
    () => ({
      planche: new THREE.MeshStandardMaterial({ map: echelle.t, roughness: 0.6 }),
      verre: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transparent: true, opacity: 0.25, clearcoat: 1 }),
      alcool: new THREE.MeshStandardMaterial({ color: '#d42a1f', roughness: 0.3, emissive: '#5a0a05', emissiveIntensity: 0.3 }),
    }),
    [echelle],
  );
  const H = 0.36;
  const bas = -H / 2 + (40 / 512) * H;
  const plein = valeur == null ? 0 : Math.max(0, Math.min(1, (valeur + 10) / 60));
  const haut = (420 / 512) * H * plein;
  return (
    <group {...props}>
      <Piquet hauteur={0.75} />
      <group position={[0, 0.95, 0.026]}>
        <mesh material={mats.planche} castShadow>
          <boxGeometry args={[0.075, H, 0.012]} />
        </mesh>
        <group position={[0.012, 0, 0.012]}>
          <mesh position={[0, 0, 0]} material={mats.verre}>
            <cylinderGeometry args={[0.0045, 0.0045, H * 0.9, 12]} />
          </mesh>
          <mesh position={[0, bas - 0.008, 0]} material={mats.alcool}>
            <sphereGeometry args={[0.008, 14, 10]} />
          </mesh>
          {haut > 0 && (
            <mesh position={[0, bas + haut / 2, 0]} material={mats.alcool}>
              <cylinderGeometry args={[0.0018, 0.0018, haut, 8]} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
}

/** Hygromètre à aiguille (0 à 100 % d'humidité relative). */
export function Hygrometre({ valeur = null, ...props }) {
  const cadran = useMemo(() => {
    const e = toile(256, 256);
    const { x } = e;
    const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, '#ebe6da');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#1d2433';
    x.fillStyle = '#1d2433';
    x.textAlign = 'center';
    for (let v = 0; v <= 100; v += 5) {
      const a = Math.PI * (0.75 + (v / 100) * 1.5);
      const r1 = v % 10 === 0 ? 92 : 100;
      x.lineWidth = v % 10 === 0 ? 3 : 1.5;
      x.beginPath();
      x.moveTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1);
      x.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
      x.stroke();
      if (v % 20 === 0) {
        x.font = `700 20px ${POLICE}`;
        x.fillText(String(v), 128 + Math.cos(a) * 74, 135 + Math.sin(a) * 74);
      }
    }
    x.font = `700 22px ${POLICE}`;
    x.fillText('% HR', 128, 190);
    x.fillStyle = '#3b6fb6';
    x.font = `600 14px ${POLICE}`;
    x.fillText('HYGROMÈTRE', 128, 215);
    e.t.needsUpdate = true;
    return e;
  }, []);
  const mats = useMemo(
    () => ({
      face: new THREE.MeshStandardMaterial({ map: cadran.t, roughness: 0.5 }),
      laiton: new THREE.MeshStandardMaterial({ color: '#c9a25a', metalness: 0.9, roughness: 0.28, ...metalBrosse() }),
      aiguille: new THREE.MeshStandardMaterial({ color: '#b3261e', roughness: 0.4 }),
      verre: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transparent: true, opacity: 0.18, clearcoat: 1 }),
    }),
    [cadran],
  );
  const angle = valeur == null ? -Math.PI * 0.75 : -(Math.PI * (0.75 + (valeur / 100) * 1.5));
  return (
    <group {...props}>
      <Piquet hauteur={0.8} />
      <group position={[0, 0.95, 0.03]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.laiton} castShadow>
          <cylinderGeometry args={[0.085, 0.085, 0.03, 40]} />
        </mesh>
        <mesh position={[0, 0, 0.0155]} material={mats.face}>
          <circleGeometry args={[0.076, 40]} />
        </mesh>
        <group position={[0, 0, 0.018]} rotation={[0, 0, angle - Math.PI / 2]}>
          <mesh position={[0, 0.03, 0]} material={mats.aiguille}>
            <boxGeometry args={[0.004, 0.085, 0.002]} />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.02]} material={mats.laiton}>
          <cylinderGeometry args={[0.006, 0.006, 0.006, 12]} />
        </mesh>
        <mesh position={[0, 0, 0.022]} material={mats.verre}>
          <circleGeometry args={[0.078, 40]} />
        </mesh>
      </group>
    </group>
  );
}

/** Luxmètre numérique : boîtier jaune et gris, cellule blanche, écran à cristaux liquides. */
export function Luxmetre({ valeur = null, ...props }) {
  const ecran = useMemo(() => toile(256, 112), []);
  useEffect(() => {
    const { x, t } = ecran;
    x.fillStyle = '#b8c4a6';
    x.fillRect(0, 0, 256, 112);
    x.fillStyle = 'rgba(30, 40, 30, 0.08)';
    x.fillRect(0, 70, 256, 42);
    x.fillStyle = '#1b2219';
    x.textAlign = 'right';
    x.font = `700 58px "DejaVu Sans Mono", Menlo, Consolas, monospace`;
    x.fillText(valeur == null ? '----' : valeur >= 10000 ? (valeur / 1000).toFixed(0) : String(valeur), 200, 72);
    x.font = `700 22px ${POLICE}`;
    x.textAlign = 'left';
    x.fillText(valeur != null && valeur >= 10000 ? 'klx' : 'lx', 206, 72);
    x.font = `600 16px ${POLICE}`;
    x.fillText('LUX', 12, 100);
    t.needsUpdate = true;
  }, [ecran, valeur]);
  const mats = useMemo(
    () => ({
      boitier: new THREE.MeshStandardMaterial({ color: '#3b4048', roughness: 0.55 }),
      coque: new THREE.MeshStandardMaterial({ color: '#f2b81c', roughness: 0.5 }),
      ecran: new THREE.MeshStandardMaterial({ map: ecran.t, roughness: 0.25, emissive: '#3a4a30', emissiveIntensity: 0.15 }),
      cellule: new THREE.MeshPhysicalMaterial({ color: '#fbfbf6', roughness: 0.2, clearcoat: 1 }),
    }),
    [ecran],
  );
  return (
    <group {...props}>
      <Piquet hauteur={0.62} />
      <group position={[0, 0.66, 0.0]} rotation={[-1.1, 0, 0]}>
        <mesh material={mats.coque} castShadow>
          <boxGeometry args={[0.085, 0.16, 0.034]} />
        </mesh>
        <mesh position={[0, 0, 0.004]} material={mats.boitier}>
          <boxGeometry args={[0.075, 0.15, 0.034]} />
        </mesh>
        <mesh position={[0, 0.032, 0.0215]} material={mats.ecran}>
          <planeGeometry args={[0.064, 0.028]} />
        </mesh>
        {[-0.018, 0, 0.018].map((x) => (
          <mesh key={x} position={[x, -0.02, 0.0215]} material={mats.coque}>
            <cylinderGeometry args={[0.006, 0.006, 0.004, 12]} />
          </mesh>
        ))}
        <mesh position={[0, 0.098, 0.006]} rotation={[0, 0, 0]} material={mats.cellule}>
          <sphereGeometry args={[0.022, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
      </group>
    </group>
  );
}
