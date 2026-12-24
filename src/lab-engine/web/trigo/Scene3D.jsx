'use client';
// Quatre situations : l'échelle contre la maison à étage, la planche au bras de 1 m, le phare visé
// depuis la plage et la pirogue visée depuis la galerie du phare. Échelle réelle, en mètres.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { FENETRE, GARDIEN, OEIL, PHARE } from '@/lab-engine/models/trigo/modele';
import { Glisser, planHorizontal, planVertical } from '../commun/Glisser';
import { CIEL_MER, NIVEAU_MER, Phare, Rivage } from '../commun/cote';
import { matBois } from '../commun/marche';
import { Ronier, Ruban, Trait, une } from '../commun/mesures';
import { CIEL_CLAIR, Etiquette, Exterieur, Interactif, SceneSVT } from '../svt3d/Ambiance';
import { Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { MurEnceinte } from '../svt3d/objets';
import { enduit, repeter } from '../svt3d/textures';
import { Pirogue } from '../svt3d/vehicules';
import { useEcran } from '../svt3d/verrerie';
import { fondre } from '../svt3d/village';

const Lettre = ({ p, children, v = 'fg-mesure' }) => <Etiquette position={p} variante={v}>{children}</Etiquette>;
const r3 = (v, n = 2) => fr(v, n);
/** Arc d'angle tracé dans le plan vertical, de l'angle a à l'angle b (en degrés). */
function Arc({ centre: [x, y, z], rayon, a, b, couleur, r = 0.02 }) {
  const n = Math.max(3, Math.round(Math.abs(b - a) / 6));
  const p = (i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [x + rayon * Math.cos(t), y + rayon * Math.sin(t), z]; };
  return Array.from({ length: n }, (_, i) => <Trait key={i} a={p(i)} b={p(i + 1)} r={r} couleur={couleur} />);
}
// ——— L'échelle ———————————————————————————————————————————————————————————————————————————————
function MaisonEtage() {
  const geo = une('maison-etage', () => {
    const bx = (a, b, c) => new THREE.BoxGeometry(a, b, c);
    const l = [[bx(6, 6.4, 4.4), '#e8d3a8', [3, 3.2, 0]], [bx(6.2, 0.18, 4.6), '#c9b083', [3, 3.15, 0]], [bx(6.25, 0.5, 4.65), '#cf9a5c', [3, 6.62, 0]], [bx(6.04, 0.45, 4.44), '#a9835a', [3, 0.22, 0]]];
    // Façade de gauche : la fenêtre de l'étage, dont l'appui est à 4,70 m.
    l.push([bx(0.1, 1.25, 1.1), '#f6f0e0', [-0.02, FENETRE + 0.62, 0]], [bx(0.12, 1.05, 0.9), '#2b4a5b', [-0.03, FENETRE + 0.62, 0]], [bx(0.24, 0.08, 1.35), '#f6f0e0', [-0.1, FENETRE - 0.04, 0]]);
    for (const z of [-0.78, 0.78]) l.push([bx(0.06, 1.15, 0.5), '#2f7f6c', [-0.05, FENETRE + 0.62, z]]);
    // Façade tournée vers la caméra : porte, fenêtres à volets.
    l.push([bx(1.05, 2.2, 0.12), '#7a4a25', [1.4, 1.1, 2.2]], [bx(1.25, 0.12, 0.3), '#cf9a5c', [1.4, 2.3, 2.3]]);
    for (const [x, y] of [[3.6, 1.7], [1.5, 4.9], [3.7, 4.9]]) {
      l.push([bx(1.05, 1.2, 0.08), '#f6f0e0', [x, y, 2.2]], [bx(0.85, 1, 0.12), '#2b4a5b', [x, y, 2.2]], [bx(1.3, 0.08, 0.25), '#f6f0e0', [x, y - 0.65, 2.28]]);
      for (const d of [-0.72, 0.72]) l.push([bx(0.4, 1.1, 0.06), '#2f7f6c', [x + d, y, 2.24]]);
    }
    return fondre(l);
  });
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial normalMap={une('t-maison-etage', () => repeter(enduit('#ffffff'), 2, 2).normalMap)} vertexColors roughness={0.9} />
    </mesh>
  );
}
function Echelle({ L }) {
  const geo = useMemo(() => {
    const l = [-0.21, 0.21].map((z) => [new THREE.BoxGeometry(L, 0.075, 0.045), '#c98b3f', [L / 2, 0, z]]);
    const n = Math.round(L / 0.3) - 1;
    for (let i = 1; i <= n; i++) l.push([new THREE.CylinderGeometry(0.019, 0.019, 0.44, 10), '#a96f2c', [(i * L) / (n + 1), 0, 0], [Math.PI / 2, 0, 0]]);
    for (const z of [-0.21, 0.21]) l.push([new THREE.BoxGeometry(0.09, 0.1, 0.07), '#2b2f34', [0.03, 0, z]]);
    return fondre(l);
  }, [L]);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial vertexColors roughness={0.65} />
    </mesh>
  );
}
function SceneEchelle({ m, r, actions, sel }) {
  const [d, h] = [r.adjacent, r.oppose];
  const plan = useMemo(() => planHorizontal(0), []);
  const ok = m.angle >= 65 && m.angle <= 75;
  const z = 0.29;
  return (
    <group>
      <MaisonEtage />
      <Interactif nom="Échelle" position={[0, 0, 0]} hauteurNom={h + 0.6} halo={false} actif={sel === 'echelle-mur'} onSelect={() => actions.voir('echelle-mur')}>
        <Glisser plan={plan} onGlisse={(p) => actions.incliner((Math.acos(Math.min(1, Math.max(0, -p.x / m.longueur))) * 180) / Math.PI)} onTouche={() => actions.voir('echelle-mur')}>
          <group position={[-d - 0.05, 0.04, 0]} rotation={[0, 0, (m.angle * Math.PI) / 180]}>
            <Echelle L={m.longueur} />
            <mesh position={[m.longueur / 2, 0, 0]} visible={false}>
              <boxGeometry args={[m.longueur, 0.5, 0.8]} />
            </mesh>
          </group>
          <mesh position={[-d, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.34, 0.43, 36]} />
            <meshBasicMaterial color="#ffb21c" toneMapped={false} />
          </mesh>
        </Glisser>
      </Interactif>
      <Trait a={[-d, 0.04, z]} b={[0, 0.04, z]} r={0.022} couleur="#58b7ff" />
      <Trait a={[0, 0.04, z]} b={[0, h, z]} r={0.022} couleur="#ff7a4a" />
      <Trait a={[-d, 0.04, z]} b={[0, h, z]} r={0.022} couleur="#ffd23a" />
      <Arc centre={[-d, 0.04, z]} rayon={0.7} a={0} b={m.angle} couleur={ok ? '#33d07a' : '#ffffff'} />
      {m.metre && <Ruban a={[-d, z + 0.35]} b={[0, z + 0.35]} />}
      <Lettre p={[-d + 0.95 * Math.cos((m.angle * Math.PI) / 360), 0.95 * Math.sin((m.angle * Math.PI) / 360), z]} v="fg-aire">{`${m.angle}°`}</Lettre>
      <Lettre p={[-d / 2, -0.12, z + 0.9]}>{m.metre ? `BA = ${r3(d)} m` : 'BA = ?'}</Lettre>
      <Lettre p={[0.55, h * 0.55, z + 0.1]} v="fg-diagonale">{m.metre ? `AC = ${r3(h)} m` : 'AC = ?'}</Lettre>
      <Lettre p={[-d / 2 - 0.65, h / 2 + 0.25, z]}>{`BC = ${m.longueur} m`}</Lettre>
      <Lettre p={[-d - 0.25, 0.25, z]} v="fg-aire">B</Lettre>
      <Lettre p={[0.22, 0.25, z + 0.2]} v="fg-aire">A</Lettre>
      <Lettre p={[-0.3, h + 0.25, z]} v="fg-aire">C</Lettre>
      <Habitant qui="homme" allure={2} pose="montrer" position={[-d - 1.05, 0, 0.35]} rotation={[0, 0.1, 0]} />
      <Neem position={[-6.5, 0, -6]} graine={4} scale={1.2} />
    </group>
  );
}
// ——— La planche ———————————————————————————————————————————————————————————————————————————————
const [X0, Y0] = [-0.55, 0.72]; // centre du quart de cercle, en mètres
function Planche({ m, r, actions, sel }) {
  // Toile de 1,3 m de côté : 1024 points, origine à 0,13 m des bords.
  const tex = useEcran((c, l) => {
    const e = l / 1.3;
    const [ox, oy] = [0.13 * e, l - 0.13 * e];
    c.fillStyle = '#f7f3e6';
    c.fillRect(0, 0, l, l);
    c.lineCap = 'round';
    for (let i = 0; i <= 100; i++) {
      const v = (i / 100) * e;
      c.strokeStyle = i % 10 ? 'rgba(80,110,150,0.13)' : 'rgba(60,90,140,0.42)';
      c.lineWidth = i % 10 ? 1 : 2;
      c.beginPath(); c.moveTo(ox + v, oy); c.lineTo(ox + v, oy - e); c.moveTo(ox, oy - v); c.lineTo(ox + e, oy - v); c.stroke();
    }
    c.strokeStyle = '#12233f'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(ox, oy - 1.1 * e); c.lineTo(ox, oy); c.lineTo(ox + 1.1 * e, oy); c.stroke();
    c.beginPath(); c.arc(ox, oy, e, -Math.PI / 2, 0); c.stroke();
    c.fillStyle = '#12233f'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let a = 0; a <= 90; a += 5) {
      const t = (-a * Math.PI) / 180; const g = a % 10 ? 0.02 : 0.035;
      c.lineWidth = 4; c.beginPath(); c.moveTo(ox + Math.cos(t) * e, oy + Math.sin(t) * e); c.lineTo(ox + Math.cos(t) * e * (1 + g), oy + Math.sin(t) * e * (1 + g)); c.stroke();
      if (a % 10 === 0) { c.font = '700 30px sans-serif'; c.fillText(`${a}°`, ox + Math.cos(t) * e * 1.085, oy + Math.sin(t) * e * 1.075); }
    }
    c.font = '700 27px sans-serif';
    for (let i = 2; i <= 10; i += 2) { const t = i === 10 ? '1' : `0,${i}`; c.fillText(t, ox + (i / 10) * e, oy + 32); c.fillText(t, ox - 36, oy - (i / 10) * e); }
    c.fillText('0', ox - 24, oy + 26);
    c.font = '800 30px sans-serif'; c.fillStyle = '#1553c1'; c.fillText('cosinus', ox + 0.5 * e, oy + 72);
    c.save(); c.translate(ox - 78, oy - 0.5 * e); c.rotate(-Math.PI / 2); c.fillStyle = '#c24d18'; c.fillText('sinus', 0, 0); c.restore();
  }, 'planche', { largeur: 1024, hauteur: 1024 });
  const plan = useMemo(() => planVertical(0.06), []);
  const [x, y] = [X0 + r.cos, Y0 + r.sin];
  return (
    <group>
      <MurEnceinte longueur={24} hauteur={2} position={[0, 0, -3.4]} />
      <Interactif nom="Planche graduée" position={[0, 0, 0]} hauteurNom={2.4} halo={false} actif={sel === 'planche-trigo'} onSelect={() => actions.voir('planche-trigo')}>
        <mesh position={[X0 + 0.52, Y0 + 0.52, 0]} castShadow material={matBois('fonce')}>
          <boxGeometry args={[1.42, 1.42, 0.05]} />
        </mesh>
        <mesh position={[X0 + 0.52, Y0 + 0.52, 0.027]} receiveShadow>
          <planeGeometry args={[1.3, 1.3]} />
          <meshStandardMaterial map={tex} roughness={0.8} />
        </mesh>
        {[-0.55, 0.55].map((u) => (
          <mesh key={u} position={[u - 0.03, 0.6, -0.08]} material={matBois('clair')} castShadow>
            <boxGeometry args={[0.08, 1.25, 0.06]} />
          </mesh>
        ))}
        {[-0.55, 0.55].map((u) => (
          <mesh key={`p${u}`} position={[u - 0.03, 0.55, -0.4]} rotation={[0.55, 0, 0]} material={matBois('clair')} castShadow>
            <boxGeometry args={[0.07, 1.3, 0.05]} />
          </mesh>
        ))}
        <Glisser plan={plan} onGlisse={(p) => actions.tourner((Math.atan2(p.y - Y0, p.x - X0) * 180) / Math.PI)} onTouche={() => actions.voir('planche-trigo')}>
          <group position={[X0, Y0, 0.07]} rotation={[0, 0, (m.bras * Math.PI) / 180]}>
            <mesh position={[0.5, 0, 0]} castShadow>
              <boxGeometry args={[1, 0.028, 0.014]} />
              <meshStandardMaterial color="#d6a93a" metalness={0.75} roughness={0.3} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.05, 24]} />
              <meshStandardMaterial color="#3b4046" metalness={0.7} roughness={0.35} />
            </mesh>
            <mesh position={[1, 0, 0]}>
              <sphereGeometry args={[0.036, 20, 14]} />
              <meshStandardMaterial color="#c8281e" roughness={0.35} />
            </mesh>
            <mesh position={[0.6, 0, 0]} visible={false}>
              <boxGeometry args={[1, 0.24, 0.12]} />
            </mesh>
          </group>
        </Glisser>
        {/* Fil à plomb et règle coulissante */}
        <Trait a={[x, y, 0.085]} b={[x, Y0, 0.085]} r={0.006} couleur="#ff7a4a" />
        <mesh position={[x, Y0 - 0.025, 0.085]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.02, 0.055, 16]} />
          <meshStandardMaterial color="#8d949a" metalness={0.8} roughness={0.3} />
        </mesh>
        <Trait a={[x, y, 0.085]} b={[X0, y, 0.085]} r={0.004} couleur="#ff7a4a" tirets={0.035} />
        <Trait a={[X0, Y0, 0.05]} b={[x, Y0, 0.05]} r={0.01} couleur="#2f7de0" />
        <Trait a={[X0, Y0, 0.05]} b={[X0, y, 0.05]} r={0.01} couleur="#f07a1f" />
        <Arc centre={[X0, Y0, 0.08]} rayon={0.24} a={0} b={m.bras} couleur="#1f8a4d" r={0.007} />
      </Interactif>
      <Lettre p={[X0 + 0.34 * Math.cos((m.bras * Math.PI) / 360), Y0 + 0.34 * Math.sin((m.bras * Math.PI) / 360), 0.1]} v="fg-aire">{`${m.bras}°`}</Lettre>
      <Lettre p={[X0 + 0.5, Y0 - 0.26, 0.12]}>{`cos ${m.bras}° ${[0, 60, 90].includes(m.bras) ? '=' : '≈'} ${r3(r.cos, 3)}`}</Lettre>
      <Lettre p={[X0 - 0.12, Y0 + 1.28, 0.12]} v="fg-diagonale">{`sin ${m.bras}° ${[0, 30, 90].includes(m.bras) ? '=' : '≈'} ${r3(r.sin, 3)}`}</Lettre>
      <Habitant qui="enfant" allure={1} pose="montrer" position={[1.05, 0, 0.2]} rotation={[0, Math.PI - 0.5, 0]} />
      <Habitant qui="femme" allure={1} pose="debout" position={[-1.35, 0, -0.35]} rotation={[0, -0.9, 0]} />
      <Neem position={[3.2, 0, -5.6]} graine={7} scale={1.2} />
    </group>
  );
}
// ——— Le phare et la pirogue ————————————————————————————————————————————————————————————————————
/** Clinomètre sur trépied, œil à 1,50 m, visée vers +x inclinée de `angle`. */
export function Clinometre({ angle = 0, h = OEIL }) {
  const pied = une(`clino${h}`, () => {
    const cy = (a, b, l, n = 14) => new THREE.CylinderGeometry(a, b, l, n);
    return fondre([0.5, 2.6, 4.7].map((a) => {
      const [x, z] = [Math.cos(a) * 0.42, Math.sin(a) * 0.42];
      const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-x, h - 0.15, -z).normalize()));
      return [cy(0.02, 0.026, Math.hypot(0.42, h - 0.15)), '#b9802f', [x / 2, (h - 0.15) / 2, z / 2], [e.x, e.y, e.z]];
    }).concat([[cy(0.06, 0.06, 0.12), '#2b2f34', [0, h - 0.12, 0]]]));
  });
  const disque = une('clino-disque', () => fondre([[new THREE.CylinderGeometry(0.17, 0.17, 0.02, 40, 1, false, 0, Math.PI), '#f4f0e2', [0, 0, 0], [Math.PI / 2, 0, 0]], [new THREE.TorusGeometry(0.17, 0.012, 8, 32, Math.PI), '#1553c1', [0, 0, 0]]]));
  return (
    <group>
      <mesh geometry={pied} castShadow>
        <meshStandardMaterial vertexColors roughness={0.6} />
      </mesh>
      <group position={[0, h, 0]}>
        <mesh geometry={disque} castShadow>
          <meshStandardMaterial vertexColors roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[0, 0, (angle * Math.PI) / 180 + Math.PI / 2]} position={[0, 0, 0.05]} castShadow>
          <cylinderGeometry args={[0.028, 0.028, 0.5, 16]} />
          <meshStandardMaterial color="#2b2f34" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
function Cote({ m, r, actions, sel }) {
  const phare = m.mode === 'phare';
  const e = phare ? Math.max(1, m.distance / 22) : Math.max(1, m.pirogue / 26);
  const t = 0.055 * e;
  const xE = -m.distance;
  const plan = useMemo(() => planHorizontal(0), []);
  const sommet = PHARE;
  const oeil = GARDIEN + NIVEAU_MER;
  const larg = m.resolues.includes(`large:${m.pirogue}`);
  return (
    <group>
      <Rivage bord={5} />
      <Interactif nom="Phare" position={[0, 0, 0]} hauteurNom={PHARE + 1.4} halo={false} actif={sel === 'phare-cote'} onSelect={() => actions.voir('phare-cote')}>
        <Phare h={PHARE} />
      </Interactif>
      <Ronier h={8} position={[-14, 0, -13]} graine={5} />
      <Ronier h={9.5} position={[-22, 0, -17]} graine={8} />
      <Ronier h={7} position={[-33, 0, -14]} graine={3} />
      <Pirogue position={[phare ? 26 : m.pirogue, NIVEAU_MER + 0.1, phare ? -9 : 0]} rotation={[0, phare ? 0.5 : 0.12, 0]}>
        <Habitant qui="homme" allure={3} pose="assis" position={[-2.4, 0.2, 0]} />
        <Habitant qui="homme" allure={1} pose="debout" position={[1.2, 0.2, 0]} detail="loin" />
      </Pirogue>
      {phare ? (
        <>
          <Interactif nom="Clinomètre" position={[xE, 0, 0]} hauteurNom={2.6} halo={false} actif={sel === 'clinometre'} onSelect={() => actions.voir('clinometre')}>
            <Glisser plan={plan} onGlisse={(p) => actions.placer(-p.x)} onTouche={() => actions.voir('clinometre')}>
              <Clinometre angle={r.angle} />
              <mesh position={[0, 1, 0]} visible={false}>
                <cylinderGeometry args={[1, 1, 2.6, 10]} />
              </mesh>
              <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.62, 0.82, 36]} />
                <meshBasicMaterial color="#ffb21c" toneMapped={false} />
              </mesh>
            </Glisser>
          </Interactif>
          <Habitant qui="enfant" allure={2} pose="montrer" position={[xE - 0.85, 0, 0.15]} rotation={[0, 0.1, 0]} />
          <Trait a={[xE, OEIL, 0]} b={[0, sommet, 0]} r={t} couleur="#ffd23a" />
          <Trait a={[xE, OEIL, 0]} b={[-2, OEIL, 0]} r={t * 0.8} couleur="#58b7ff" tirets={0.8} />
          <Trait a={[0, OEIL, 2.4]} b={[0, sommet, 2.4]} r={t} couleur="#ff7a4a" />
          <Arc centre={[xE, OEIL, 0]} rayon={3.6 * e} a={0} b={r.angle} couleur="#33d07a" r={t} />
          <Ruban a={[xE, 2.6]} b={[0, 2.6]} large={0.35 * e} />
          <Lettre p={[xE + 5.2 * e * Math.cos((r.angle * Math.PI) / 360), OEIL + 5.2 * e * Math.sin((r.angle * Math.PI) / 360), 0]} v="fg-aire">{`${fr(r.angle)}°`}</Lettre>
          <Lettre p={[xE / 2, 0.2, 3.6 * e]}>{`distance : ${fr(m.distance)} m`}</Lettre>
          <Lettre p={[3.4, PHARE * 0.52, 2.4]} v="fg-diagonale">{m.resolues.includes('hauteur') ? 'hauteur : 20 m' : 'hauteur : ?'}</Lettre>
          <Lettre p={[xE - 1.6 * e, 2.6, 0]} v="fg-diagonale">œil : 1,5 m</Lettre>
        </>
      ) : (
        <>
          <Habitant qui="homme" allure={0} pose="montrer" position={[1.42, 15.9, 0.35]} rotation={[0, 0, 0]} taille={0.95} />
          <Trait a={[1.7, oeil, 0]} b={[m.pirogue, NIVEAU_MER, 0]} r={t} couleur="#ffd23a" />
          <Trait a={[1.7, oeil, 0]} b={[Math.max(14, m.pirogue * 0.45), oeil, 0]} r={t * 0.8} couleur="#58b7ff" tirets={1} />
          <Trait a={[0, NIVEAU_MER + 0.1, 2.9]} b={[m.pirogue, NIVEAU_MER + 0.1, 2.9]} r={t} couleur="#58b7ff" />
          <Trait a={[0, NIVEAU_MER, 2.4]} b={[0, oeil, 2.4]} r={t} couleur="#ff7a4a" />
          <Arc centre={[0.6, oeil, 0]} rayon={6 * e} a={-r.angle} b={0} couleur="#33d07a" r={t} />
          <Lettre p={[0.6 + 8.6 * e * Math.cos((r.angle * Math.PI) / 360), oeil - 8.6 * e * Math.sin((r.angle * Math.PI) / 360), 0]} v="fg-aire">{`${fr(r.angle)}°`}</Lettre>
          <Lettre p={[-4.2 * e, 9, 2.4]} v="fg-diagonale">18 m</Lettre>
          <Lettre p={[m.pirogue * 0.55, NIVEAU_MER + 0.3, 5 * e]}>{larg ? `distance : ${m.pirogue} m` : 'distance : ?'}</Lettre>
        </>
      )}
    </group>
  );
}

const SOLEILS = { echelle: [-0.5, 0.75, 0.6], planche: [-0.4, 0.8, 0.7], cote: [-0.35, 0.7, 0.75] };
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const { mode, longueur, distance, pirogue } = m;
  const cote = mode === 'phare' || mode === 'pirogue';
  const cadrage = useMemo(() => {
    if (mode === 'echelle') return (a) => { const d = Math.max(1, 1 / a) * (0.62 + longueur * 0.075); return { position: [-3.4 * d, 3.1 * d + 0.8, 10 * d], cible: [-0.2, 0.42 * longueur + 0.35, 0] }; };
    if (mode === 'planche') return (a) => { const d = Math.max(1, 1.02 / a); return { position: [0.1, 1.75, 3.5 * d], cible: [0, 1.12, 0] }; };
    const [g, l] = mode === 'phare' ? [-distance / 2 + 0.6, Math.max(26, distance + 9)] : [pirogue / 2 - 1.2, Math.max(28, pirogue + 14)];
    return (a) => { const d = Math.max(1, 0.98 / a) * l; return { position: [g + 0.06 * d, 9 + d * 0.16, d * 1.5], cible: [g, 6.6 - (l - 26) * 0.08, 0] }; };
  }, [mode, longueur, distance, pirogue]);
  return (
    <SceneSVT api={api} cadrage={cadrage} label={{ echelle: 'Échelle posée contre une maison à étage', planche: 'Planche graduée avec un bras de 1 mètre', phare: 'Phare visé depuis la plage', pirogue: 'Pirogue visée depuis le phare' }[mode]} controles={{ min: 1.5, max: 130, polaire: 1.5 }} fov={40}>
      <Exterieur key={cote ? 'cote' : mode} soleil={SOLEILS[cote ? 'cote' : mode]} etendueOmbres={cote ? 30 : mode === 'echelle' ? 8 : 4} cible={mode === 'phare' ? [-14, 0, 0] : [0, 0, 0]} brume={cote ? [110, 420] : [45, 170]} horizon={!cote} solVisible={!cote} ciel={cote ? CIEL_MER : CIEL_CLAIR} />
      {mode === 'echelle' && <SceneEchelle m={m} r={r} actions={actions} sel={sel} />}
      {mode === 'planche' && <Planche m={m} r={r} actions={actions} sel={sel} />}
      {cote && <Cote m={m} r={r} actions={actions} sel={sel} />}
    </SceneSVT>
  );
}
