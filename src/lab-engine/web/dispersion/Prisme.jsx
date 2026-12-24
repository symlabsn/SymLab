'use client';
// Poste « Prisme » : lampe et fente, filtre, prisme sur plateau tournant, nappes de lumière et écran.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { SOMMETS, ZB, dansLePrisme, raies, rvb, traverser } from '@/lab-engine/models/dispersion/modele';
import { Glisser, planHorizontal } from '../commun/Glisser';
import { une } from '../commun/mesures';
import { Pied } from '../optique/Rail';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { Tablette } from '../lentilles/Banc';

const S = 0.95;
const [X0, Z0, Y] = [0.05, 1.75, 1.2];
const L = 4.9;
const D0 = 70;
const RAD = Math.PI / 180;
const H = 0.15;
const XS = -4.1;
const P = ([x, z]) => new THREE.Vector3(X0 + x * S, Y, Z0 + z * S);
/** Écran : centre, orientation et largeur (unités de scène). */
const CE = [X0 + 0.27 * S + L * Math.cos(D0 * RAD), Z0 - 0.08 * S - L * Math.sin(D0 * RAD)];
const LE = 3;
const HE = 1.9;
const PLAN = planHorizontal(Y);

/** Point de l'écran atteint par un rayon sorti en p avec la déviation D. */
function impact(p, D) {
  const d = [Math.cos(D * RAD), -Math.sin(D * RAD)];
  const n = [Math.cos(D0 * RAD), -Math.sin(D0 * RAD)];
  const t = ((CE[0] - p.x) * n[0] + (CE[1] - p.z) * n[1]) / (d[0] * n[0] + d[1] * n[1]);
  const q = new THREE.Vector3(p.x + d[0] * t, Y, p.z + d[1] * t);
  // Abscisse sur l'écran, comptée vers la droite pour qui le regarde de face.
  const u = (q.x - CE[0]) * -n[1] + (q.z - CE[1]) * n[0];
  return { q, u };
}
/** Une nappe verticale de lumière par longueur d'onde, en additif. */
function Nappes({ segments, force }) {
  const geo = useMemo(() => {
    const pos = [];
    const col = [];
    for (const { a, b, c, k = 1 } of segments) {
      const h = H / 2;
      const s = [[a, -h], [b, -h], [b, h], [a, -h], [b, h], [a, h]];
      for (const [p, y] of s) {
        pos.push(p.x, p.y + y, p.z);
        col.push(c[0] * k, c[1] * k, c[2] * k);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return g;
  }, [segments]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} renderOrder={7}>
      <meshBasicMaterial vertexColors transparent opacity={force} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}
function geoPrisme() {
  return une('prisme-verre', () => {
    const r = 1 / Math.sqrt(3);
    const f = new THREE.Shape([0, 120, 240].map((a) => new THREE.Vector2(r * Math.cos(a * RAD), r * Math.sin(a * RAD))));
    const g = new THREE.ExtrudeGeometry(f, { depth: 1.1, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
    // Le contour est dans le plan (x, z de la scène), l'arête est verticale.
    return g.rotateX(Math.PI / 2).translate(0, 0.55, 0);
  });
}
const TEINTES = { rouge: '#ff2a1a', vert: '#2bd04a', bleu: '#2a5cff' };
export function PostePrisme({ m, r, actions, sel }) {
  const liste = useMemo(() => {
    const l = raies(m);
    return l.length > 60 ? l.filter((_, k) => k % 3 === 0) : l;
  }, [m.source, m.filtre]); // eslint-disable-line react-hooks/exhaustive-deps
  const couleurSource = m.source === 'blanche' ? [1, 0.96, 0.86] : m.source === 'laser' ? rvb(650) : rvb(589);
  const zb = Z0 + ZB * S;
  const xf = -2.35;
  const trajets = useMemo(() => liste.map((l) => ({ l, t: traverser(m.i, l) })), [liste, m.i]);
  const { segments, points } = useMemo(() => {
    const ent = P(dansLePrisme(m.i, 660).entree);
    const segments = [];
    const points = [];
    const n = trajets.length || 1;
    const c0 = m.source === 'blanche' && m.filtre !== 'aucun' ? new THREE.Color(TEINTES[m.filtre]).toArray() : couleurSource;
    segments.push({ a: new THREE.Vector3(XS + 0.45, Y, zb), b: new THREE.Vector3(m.filtre === 'aucun' ? ent.x : xf, Y, zb), c: couleurSource, k: 1 });
    if (m.filtre !== 'aucun' && n && trajets.length) segments.push({ a: new THREE.Vector3(xf, Y, zb), b: ent, c: c0, k: 1 });
    for (const { l, t } of trajets) {
      const c = rvb(l);
      const k = Math.min(1, 3 / n);
      if (!t) {
        // Réflexion totale : la lumière reste dans le verre jusqu'à la face opposée.
        const x = dansLePrisme(m.i, l);
        segments.push({ a: P(x.entree), b: P(x.sortie), c, k });
        continue;
      }
      const [a, b] = [P(t.entree), P(t.sortie)];
      const { q, u } = impact(b, t.D);
      segments.push({ a, b, c, k }, { a: b, b: q, c, k });
      points.push({ l, u, c });
    }
    return { segments, points };
  }, [trajets, m.i, m.source, m.filtre]); // eslint-disable-line react-hooks/exhaustive-deps
  const image = useToile(
    (g, w, h) => {
      g.fillStyle = '#17191e';
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      const k = points.length > 12 ? 0.32 : 1;
      const px = w / LE;
      const larg = 0.045 * px;
      for (const { u, c } of points) {
        const x = w / 2 + u * px;
        const d = g.createLinearGradient(x - larg, 0, x + larg, 0);
        const t = c.map((v) => Math.round(255 * Math.min(1, v) ** 0.75));
        d.addColorStop(0, `rgba(${t},0)`);
        d.addColorStop(0.5, `rgba(${t},${k})`);
        d.addColorStop(1, `rgba(${t},0)`);
        g.fillStyle = d;
        g.fillRect(x - larg, h / 2 - (H / 2 / HE) * h, 2 * larg, (H / HE) * h);
      }
      g.globalCompositeOperation = 'source-over';
    },
    `${m.i}|${m.source}|${m.filtre}`,
    1024,
    Math.round((1024 * HE) / LE),
  );
  const zoom = useMemo(() => {
    const t = image.clone();
    t.repeat.set(0.44, 0.18);
    return t;
  }, [image]);
  const milieu = points.length ? (points[0].u + points.at(-1).u) / 2 : 0;
  zoom.offset.set(Math.min(0.56, Math.max(0, 0.5 + milieu / LE - 0.22)), 0.41);
  zoom.needsUpdate = true;
  const angle = SOMMETS(m.i)[2];
  return (
    <>
      <Interactif nom="Lampe et fente" position={[XS, 0, zb]} rayon={0.2} halo={false} hauteurNom={2} actif={sel === 'lampe-fente'} onSelect={() => actions.voir('lampe-fente')}>
        <mesh position={[0, 0.35, 0]} material={inox()} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.7, 14]} />
        </mesh>
        <mesh position={[0, 0.04, 0]} material={plastiqueNoir()} receiveShadow castShadow>
          <cylinderGeometry args={[0.42, 0.46, 0.08, 36]} />
        </mesh>
        <mesh position={[0, Y, 0]} material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.85, 0.78, 0.7]} />
        </mesh>
        <mesh position={[0.428, Y, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.5, 0.62]} />
          <meshStandardMaterial color="#c9ced6" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh position={[0.433, Y, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.04, H]} />
          <meshBasicMaterial color={couleurSource.map((v) => v * 2)} toneMapped={false} />
        </mesh>
      </Interactif>
      {m.filtre !== 'aucun' && (
        <group position={[xf, 0, zb]}>
          <Pied h={Y - 0.34} r={0.2} />
          <mesh position={[0, Y, 0]} rotation={[0, Math.PI / 2, 0]} renderOrder={6}>
            <planeGeometry args={[0.7, 0.7]} />
            <meshPhysicalMaterial color={TEINTES[m.filtre]} transparent opacity={0.62} side={THREE.DoubleSide} roughness={0.08} clearcoat={1} />
          </mesh>
          {[[0, 0.37, 0.78, 0.05], [0, -0.37, 0.78, 0.05], [0.37, 0, 0.05, 0.7], [-0.37, 0, 0.05, 0.7]].map(([z, y, l, h], k) => (
            <mesh key={k} position={[0, Y + y, z]} material={plastiqueNoir()} castShadow>
              <boxGeometry args={[0.05, h, l]} />
            </mesh>
          ))}
        </group>
      )}
      {/* plateau tournant et prisme */}
      <Glisser plan={PLAN} position={[X0, 0, Z0]} onGlisse={(p) => actions.regler({ i: 63 + (p.x - X0) * 26 })} onTouche={() => actions.voir('prisme-verre')} curseur="ew-resize">
        <Cadran i={m.i} />
        <mesh position={[0, 0.32, 0]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 0.55, 28]} />
        </mesh>
        <mesh position={[0, 0.61, 0]} material={inox()} castShadow receiveShadow>
          <cylinderGeometry args={[0.66, 0.66, 0.05, 56]} />
        </mesh>
        <group rotation={[0, -Math.atan2(angle[1], angle[0]), 0]} position={[0, Y, 0]} scale={[S, 1, S]}>
          <mesh geometry={geoPrisme()} renderOrder={8} castShadow>
            <meshPhysicalMaterial color="#e6f4fb" transparent opacity={0.24} roughness={0.02} clearcoat={1} envMapIntensity={3} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <lineSegments geometry={une('prisme-aretes', () => new THREE.EdgesGeometry(geoPrisme(), 30))}>
            <lineBasicMaterial color="#f2fbff" transparent opacity={0.65} />
          </lineSegments>
        </group>
      </Glisser>
      <Nappes segments={segments} force={0.7} />
      {/* écran */}
      <Interactif nom="Écran blanc" position={[CE[0], 0, CE[1]]} rotation={[0, (90 - D0) * -RAD, 0]} rayon={0.2} halo={false} hauteurNom={2.5} actif={sel === 'ecran-spectre'} onSelect={() => actions.voir('ecran-spectre')}>
        <mesh position={[0, Y, -0.03]} castShadow receiveShadow>
          <boxGeometry args={[LE + 0.12, HE + 0.12, 0.05]} />
          <meshStandardMaterial color="#d9d5ca" roughness={0.8} />
        </mesh>
        <mesh position={[0, Y, 0.002]}>
          <planeGeometry args={[LE, HE]} />
          <meshBasicMaterial map={image} toneMapped={false} />
        </mesh>
        {[-1, 1].map((x) => (
          <mesh key={x} position={[x, 0.1, -0.05]} material={inox()} castShadow>
            <boxGeometry args={[0.1, 0.2, 0.6]} />
          </mesh>
        ))}
        {r.deviation !== null && points.length > 0 && <Repere u={points.reduce((b, p) => (Math.abs(p.l - cible(m)) < Math.abs(b.l - cible(m)) ? p : b)).u} nom={m.visee} />}
      </Interactif>
      <Tablette l={2.7} h={1.75} titre={points.length ? 'Zoom sur l’écran' : 'Écran : aucune lumière'} position={[-2.75, 2.35, -2.5]} rotation={[-0.05, 0.42, 0]}>
        <mesh position={[0, -0.02, 0]}>
          <planeGeometry args={[2.7, 1.75]} />
          <meshBasicMaterial map={zoom} toneMapped={false} />
        </mesh>
      </Tablette>
    </>
  );
}
const cible = (m) => (m.source === 'laser' ? 650 : m.source === 'sodium' ? 589 : { rouge: 660, orange: 608, jaune: 580, vert: 530, bleu: 472, indigo: 443, violet: 415 }[m.visee]);
function Repere({ u, nom }) {
  return (
    <group position={[u, Y, 0.03]}>
      {[1, -1].map((s) => (
        <mesh key={s} position={[0, s * (H / 2 + 0.12), 0]} rotation={[0, 0, s > 0 ? Math.PI : 0]}>
          <coneGeometry args={[0.05, 0.14, 4]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      ))}
      <Etiquette position={[0, H / 2 + 0.42, 0]} variante="fg-mesure">{nom}</Etiquette>
    </group>
  );
}
/** Cadran gradué sous le prisme : l'index montre l'angle d'incidence. */
function Cadran({ i }) {
  const t = useToile(
    (g, l) => {
      g.translate(l / 2, l / 2);
      g.fillStyle = '#f5e7bf';
      g.beginPath();
      g.arc(0, 0, l / 2, 0, 7);
      g.fill();
      g.strokeStyle = g.fillStyle = '#16203a';
      for (let a = 0; a < 360; a += 5) {
        g.save();
        g.rotate((a * Math.PI) / 180);
        g.lineWidth = a % 10 ? 2 : 4;
        g.beginPath();
        g.moveTo(0, -l * 0.49);
        g.lineTo(0, -l * (a % 10 ? 0.465 : 0.445));
        g.stroke();
        if (a <= 90 && a % 15 === 0) {
          g.font = `800 ${l * 0.052}px system-ui`;
          g.textAlign = 'center';
          g.fillText(String(a), 0, -l * 0.385);
        }
        g.restore();
      }
    },
    'cadran-prisme',
    768,
    768,
  );
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow material={plastiqueNoir()}>
        <cylinderGeometry args={[1.02, 1.06, 0.06, 64]} />
      </mesh>
      {/* le zéro du cadran est du côté de la lampe : l'index suit la normale à la face d'entrée */}
      <mesh position={[0, 0.062, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <circleGeometry args={[1, 64]} />
        <meshStandardMaterial map={t} roughness={0.8} />
      </mesh>
      <mesh position={[-Math.cos(i * RAD) * 0.62, 0.075, Math.sin(i * RAD) * 0.62]} rotation={[0, i * RAD, 0]}>
        <boxGeometry args={[0.55, 0.012, 0.03]} />
        <meshBasicMaterial color="#d92d20" toneMapped={false} />
      </mesh>
    </group>
  );
}
