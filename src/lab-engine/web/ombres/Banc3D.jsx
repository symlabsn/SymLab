'use client';
// Postes 2 et 3 : trois cartons percés puis banc des ombres. Tous les rayons sont droits et calculés.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { CARTONS_CM, D2_MAX, ECRAN_CM, faisceau, tailleSource } from '@/lab-engine/models/ombres/modele';
import { Interactif } from '../svt3d/Ambiance';
import { enduit, repeter } from '../svt3d/textures';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Moniteur } from '../paillasse/appareils';
import { Faisceau } from '../optique/Penombre';
import { RECOUVRE } from '../optique/Astres3D';
import { Pied, RailGradue, Rayon } from '../optique/Rail';

/** Boîte à lumière : ouverture à l'origine, tournée vers +x. `s` : diamètre de l'ouverture. */
export function BoiteLumiere({ s, y }) {
  return (
    <group>
      <group position={[-0.36, 0, 0]}>
        <mesh material={plastiqueNoir()} castShadow>
          <boxGeometry args={[0.66, 0.78, 0.78]} />
        </mesh>
        {[-0.2, -0.1, 0, 0.1, 0.2].map((x) => (
          <mesh key={x} position={[x, 0.41, 0]} material={inox()}>
            <boxGeometry args={[0.03, 0.05, 0.5]} />
          </mesh>
        ))}
        <mesh position={[0.34, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={inox()}>
          <cylinderGeometry args={[Math.max(0.09, s / 2 + 0.05), Math.max(0.12, s / 2 + 0.08), 0.05, 40]} />
        </mesh>
      </group>
      <mesh position={[0.012, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[Math.max(0.035, s / 2), 40]} />
        <meshBasicMaterial color={[2.6, 2.4, 1.8]} toneMapped={false} />
      </mesh>
      <group position={[-0.36, -y, 0]}>
        <Pied h={y - 0.36} />
      </group>
    </group>
  );
}

// ——— Cartons percés ————————————————————————————————————————————————————————————————————————————
export const K1 = 0.132;
export const X1 = -2.65;
export const Y1 = 1.62;
const RT = 0.06;
const COULEURS = ['#d9822b', '#3f8f5b', '#7a55b5'];
const xCarton = (i) => X1 + CARTONS_CM[i] * K1;
function carton(l, h) {
  const s = new THREE.Shape();
  s.moveTo(-l / 2, -h / 2);
  s.lineTo(l / 2, -h / 2);
  s.lineTo(l / 2, h / 2);
  s.lineTo(-l / 2, h / 2);
  s.closePath();
  const t = new THREE.Path();
  t.absarc(0, 0, RT, 0, Math.PI * 2, true);
  s.holes.push(t);
  return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false, curveSegments: 28 }).translate(0, 0, -0.015).rotateY(Math.PI / 2);
}
function CartonPerce({ i, y, geo, choisi, actions, sel }) {
  const tex = useMemo(() => repeter(enduit(COULEURS[i]), 0.7, 0.7), [i]);
  const num = useToile(
    (g, l, h) => {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(l / 2, h / 2, l * 0.46, 0, 7);
      g.fill();
      g.fillStyle = '#16203a';
      g.font = `900 ${h * 0.66}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(i + 1), l / 2, h * 0.55);
    },
    `n${i}`,
    128,
    128,
  );
  return (
    <group position={[xCarton(i), 0, 0]}>
      {[-0.68, 0.68].map((z) => (
        <mesh key={z} position={[0, 1.35, z]} material={inox()} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 2.7, 12]} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, 0]} material={plastiqueNoir()} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.1, 1.6]} />
      </mesh>
      <group position={[0, Y1 + y * K1, 0]}>
        <Interactif nom={`Carton ${i + 1}, trou à ${y} cm`} rayon={0.7} halo={false} hauteurNom={0.95} actif={choisi || sel === 'cartons-perces'} onSelect={() => actions.toucherCarton(i)}>
          <mesh geometry={geo} castShadow receiveShadow>
            <meshStandardMaterial {...tex} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.019, 0.52, 0.42]} rotation={[0, (s * Math.PI) / 2, 0]}>
              <planeGeometry args={[0.26, 0.26]} />
              <meshStandardMaterial map={num} transparent roughness={0.7} />
            </mesh>
          ))}
          {[-0.68, 0.68].map((z) => (
            <mesh key={z} position={[0, 0, z]} material={plastiqueNoir()}>
              <boxGeometry args={[0.1, 0.14, 0.12]} />
            </mesh>
          ))}
        </Interactif>
      </group>
    </group>
  );
}
const Tache = ({ p, r = 0.075, cote = -1 }) => (
  <group position={[p[0] + cote * 0.022, p[1], p[2] ?? 0]} rotation={[0, (cote * Math.PI) / 2, 0]}>
    <mesh renderOrder={6}>
      <circleGeometry args={[r, 32]} />
      <meshBasicMaterial color={[2.4, 2.2, 1.6]} toneMapped={false} />
    </mesh>
    <mesh renderOrder={5}>
      <circleGeometry args={[r * 2.6, 32]} />
      <meshBasicMaterial color="#ffe9a8" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  </group>
);
export function Trous3D({ m, r, actions, sel }) {
  const geo = useMemo(() => carton(1.26, 1.5), []);
  useEffect(() => () => geo.dispose(), [geo]);
  const { hauteurs, atteint } = faisceau(m.trous);
  const xE = X1 + ECRAN_CM * K1;
  const pt = (i) => [i < 3 ? xCarton(i) : xE, Y1 + hauteurs[i] * K1, 0];
  const fin = pt(atteint - 1);
  const papier = useMemo(() => repeter(enduit('#f7f6f0'), 1, 1), []);
  const L = [X1 + 0.02, Y1, 0];
  const fil = [L, ...m.trous.map((t, i) => [xCarton(i), Y1 + t * K1, 0]), [xE, Y1 + (atteint === 4 ? hauteurs[3] : m.trous[2]) * K1, 0]];
  return (
    <>
      <RailGradue x0={X1} k={K1} max={ECRAN_CM} z={1.05} />
      <Interactif nom="Lampe" position={[X1, Y1, 0]} rayon={0.6} halo={false} hauteurNom={0.7} actif={sel === 'lampe-banc'} onSelect={() => actions.voir('lampe-banc')}>
        <BoiteLumiere s={0} y={Y1} />
      </Interactif>
      <Faisceau de={L} vers={[xCarton(0), Y1, 0]} r0={0.03} r1={0.62} force={0.12} />
      {m.trous.map((t, i) => (
        <CartonPerce key={i} i={i} y={t} geo={geo} choisi={m.carton === i} actions={actions} sel={sel} />
      ))}
      {!m.fil && <Rayon de={L} vers={fin} couleur="#ffe27a" r={0.028} taille={0.85} pas={0.66} />}
      <Tache p={fin} />
      <Interactif nom="Écran" position={[xE, 0, 0]} rayon={0.9} halo={false} hauteurNom={2.9} actif={sel === 'ecran-ombre'} onSelect={() => actions.voir('ecran-ombre')}>
        <Pied h={0.8} />
        <mesh position={[0.02, 1.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.04, 1.95, 1.7]} />
          <meshStandardMaterial {...papier} />
        </mesh>
      </Interactif>
      {m.fil ? (
        fil.slice(1).map((b, i) => <Rayon key={i} de={fil[i]} vers={b} couleur="#ff4d4d" r={0.016} fleches={false} opacite={1} />)
      ) : null}
      <Interactif nom="Fil à tendre" position={[-1.75, 0, 2.05]} rayon={0.45} halo={false} hauteurNom={0.55} actif={sel === 'fil-tendu'} onSelect={() => actions.fil()}>
        <mesh position={[0, 0.17, 0]} rotation={[Math.PI / 2, 0, 0.4]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.36, 28]} />
          <meshStandardMaterial color="#d23a2e" roughness={0.85} bumpScale={1} />
        </mesh>
        {[-0.2, 0.2].map((z) => (
          <mesh key={z} position={[z * Math.sin(-0.4) * -1, 0.17, z * Math.cos(0.4)]} rotation={[Math.PI / 2, 0, 0.4]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.04, 28]} />
            <meshStandardMaterial color="#c79a5e" roughness={0.6} />
          </mesh>
        ))}
      </Interactif>
    </>
  );
}

// ——— Ombre et pénombre —————————————————————————————————————————————————————————————————————————
export const K2 = 0.055;
export const X2 = -2.45;
export const Y2 = 1.78;
const COTE = 60;
function graduer(g, l, h) {
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, l, h);
  g.strokeStyle = '#8fa3bf';
  g.fillStyle = '#1b3a75';
  g.font = `800 ${h * 0.03}px system-ui`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const u = l / COTE;
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, h / 2);
  g.lineTo(l, h / 2);
  g.moveTo(l / 2, 0);
  g.lineTo(l / 2, h);
  for (let c = -30; c <= 30; c++) {
    const t = c % 5 ? 0.5 : 1.1;
    g.moveTo(l / 2 + c * u, h / 2 - t * u);
    g.lineTo(l / 2 + c * u, h / 2 + t * u);
    g.moveTo(l / 2 - t * u, h / 2 + c * u);
    g.lineTo(l / 2 + t * u, h / 2 + c * u);
  }
  g.stroke();
  for (let c = -25; c <= 25; c += 5) if (c) g.fillText(String(Math.abs(c)), l / 2 + c * u, h / 2 + 2.6 * u);
}
const VS = 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
const FS = `${RECOUVRE}
uniform sampler2D carte; uniform float s; uniform float d; uniform float D1; uniform float D2; varying vec2 vU;
void main(){
  vec2 p = (vU-0.5)*${COTE}.0;
  float r = length(p);
  float a = max(s*0.5, 0.12);
  float cache = recouvre(a, d*0.5*D2/(D2-D1), r*D1/(D2-D1));
  float e = pow(1.0 + r*r/(D2*D2), -1.5);
  vec3 c = texture2D(carte, vU).rgb * (vec3(1.0,0.95,0.82)*(1.0-cache)*e*0.95 + vec3(0.045,0.05,0.07));
  gl_FragColor = vec4(c,1.0);
  #include <colorspace_fragment>
}`;
function EcranOmbre({ s, d, D1, D2 }) {
  const carte = useToile(graduer, 'ecran-ombre', 1024, 1024);
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { carte: { value: null }, s: { value: 0 }, d: { value: 8 }, D1: { value: 40 }, D2: { value: 80 } } }), []);
  useEffect(() => () => mat.dispose(), [mat]);
  useEffect(() => {
    const u = mat.uniforms;
    u.carte.value = carte;
    u.s.value = s;
    u.d.value = d;
    u.D1.value = D1;
    u.D2.value = D2;
  });
  return (
    <mesh material={mat} rotation={[0, -Math.PI / 2, 0]} position={[-0.022, 0, 0]}>
      <planeGeometry args={[COTE * K2, COTE * K2]} />
    </mesh>
  );
}
/** Écran filmé de face, dessiné à partir des mêmes valeurs. */
function dessinerFace(g, l, h, { ombre, penombre, source }) {
  const c = h * 0.92;
  const u = c / COTE;
  const [x, y] = [h * 0.5, h * 0.5];
  g.fillStyle = '#0d1b2e';
  g.fillRect(0, 0, l, h);
  g.save();
  g.translate(x - c / 2, y - c / 2);
  graduer(g, c, c);
  g.globalCompositeOperation = 'multiply';
  const [ro, rp] = [(ombre / 2) * u, (penombre / 2) * u];
  const d = g.createRadialGradient(c / 2, c / 2, Math.max(0, ro), c / 2, c / 2, Math.max(ro + 1.5, rp));
  d.addColorStop(0, ombre > 0 ? '#2c313c' : '#6d7484');
  d.addColorStop(1, '#fff4d8');
  g.fillStyle = d;
  g.fillRect(0, 0, c, c);
  g.restore();
  g.fillStyle = '#dbe8fb';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  const X = h + l * 0.02;
  const t = (txt, Y, f, coul) => {
    g.fillStyle = coul;
    g.font = `800 ${h * f}px system-ui`;
    g.fillText(txt, X, h * Y, l - X - 10);
  };
  t('ombre', 0.16, 0.075, '#ffb84a');
  t(ombre > 0 ? `${fr(ombre, 1)} cm` : 'aucune', 0.28, 0.105, '#ffffff');
  t('pénombre', 0.5, 0.075, '#8fc1ff');
  t(source === 'etendue' ? `${fr(penombre, 1)} cm` : 'aucune', 0.62, 0.105, '#ffffff');
  t('diamètres extérieurs', 0.82, 0.05, '#9fb6d6');
}
export function Ombre3D({ m, r, actions, sel }) {
  const s = tailleSource(m.source);
  const [xd, xe] = [X2 + m.D1 * K2, X2 + m.D2 * K2];
  const Y = (cm) => Y2 + cm * K2;
  const L = X2 + 0.02;
  // hauteur sur l'écran du rayon parti de a (source) et frôlant le disque en b
  const droit = (a, b) => a + ((b - a) * m.D2) / m.D1;
  const R = m.d / 2;
  const rayons = s
    ? [[s / 2, R, '#ffab2e'], [-s / 2, -R, '#ffab2e'], [-s / 2, R, '#5fb0ff'], [s / 2, -R, '#5fb0ff']]
    : [[0, R, '#ffab2e'], [0, -R, '#ffab2e']];
  return (
    <>
      <RailGradue x0={X2} k={K2} max={D2_MAX} z={0.6} />
      <Interactif nom={s ? 'Source étendue, 6 cm' : 'Petite source'} position={[X2, Y2, 0]} rayon={0.6} halo={false} hauteurNom={0.7} actif={sel === 'lampe-banc'} onSelect={() => actions.source()}>
        <BoiteLumiere s={s * K2} y={Y2} />
      </Interactif>
      <Interactif nom={`Disque de ${m.d} cm, à ${m.D1} cm`} position={[xd, 0, 0]} rayon={0.5} halo={false} hauteurNom={2.5} actif={sel === 'disque-opaque'} onSelect={() => actions.disque()}>
        <Pied h={Y2 - R * K2} r={0.2} />
        <mesh position={[0, Y2, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[R * K2, R * K2, 0.03, 56]} />
          <meshStandardMaterial color="#1f5fae" metalness={0.35} roughness={0.42} />
        </mesh>
      </Interactif>
      <Interactif nom={`Écran à ${m.D2} cm`} position={[xe, 0, 0]} rayon={1.2} halo={false} hauteurNom={3.6} actif={sel === 'ecran-ombre'} onSelect={() => actions.voir('ecran-ombre')}>
        <group position={[0, Y2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.04, COTE * K2 + 0.08, COTE * K2 + 0.08]} />
            <meshStandardMaterial color="#6f7a88" metalness={0.4} roughness={0.5} />
          </mesh>
          <EcranOmbre s={s} d={m.d} D1={m.D1} D2={m.D2} />
        </group>
      </Interactif>
      {m.rayons && rayons.map(([a, b, c], i) => <Rayon key={i} de={[L, Y(a), 0]} vers={[xe - 0.03, Y(droit(a, b)), 0]} couleur={c} r={0.011} taille={0.55} pas={0.75} />)}
      <Moniteur position={[-1.35, 0, -2.5]} rotation={[0, 0.28, 0]} l={3} h={1.9} pied={0.45} cle={JSON.stringify([r.ombre, r.penombre, m.source])} dessiner={(g, l, h) => dessinerFace(g, l, h, { ombre: r.ombre, penombre: r.penombre, source: m.source })} />
    </>
  );
}
