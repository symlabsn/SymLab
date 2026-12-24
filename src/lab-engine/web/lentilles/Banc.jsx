'use client';
// Banc d'optique : lampe, objet lumineux, lentille sur son support, écran dépoli filmé et rayons.
import { DIAMETRE, ECRAN, LENTILLES, RAIL, focale } from '@/lab-engine/models/lentilles/modele';
import { fr } from '@/lab-engine/core/atelier';
import { Glisser, planVertical } from '../commun/Glisser';
import { une } from '../commun/mesures';
import { Rayon, RailGradue } from '../optique/Rail';
import { Faisceau } from '../optique/Penombre';
import { Battement, ImageRecue, VerreLentille, VueLentille, diapo } from '../optique/Projection';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import * as THREE from 'three';

export const K = 0.085;
export const X0 = (-RAIL * K) / 2;
export const Y = 1.32;
export const X = (cm) => X0 + cm * K;
const PLAN = planVertical(0);
const versCm = (x) => (x - X0) / K;
export const DIAPO = 8;
/** Côté de la zone filmée (cm). */
const CHAMP = 16;

/** Support qui glisse sur le rail : pince, tige et repère de lecture. */
function Cavalier({ h, couleur = '#c2410c' }) {
  return (
    <group>
      <mesh position={[0, 0.19, 0.02]} material={plastiqueNoir()} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.18, 0.46]} />
      </mesh>
      <mesh position={[0, 0.17, 0.29]} rotation={[Math.PI / 2, 0, 0]} material={inox()}>
        <cylinderGeometry args={[0.055, 0.055, 0.1, 18]} />
      </mesh>
      <mesh position={[0, 0.115, 0.5]} rotation={[-0.9, 0, 0]}>
        <planeGeometry args={[0.018, 0.26]} />
        <meshBasicMaterial color={couleur} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.28 + (h - 0.28) / 2, 0]} material={inox()} castShadow>
        <cylinderGeometry args={[0.028, 0.028, h - 0.28, 14]} />
      </mesh>
    </group>
  );
}
const EPAISSEURS = { l1: [0.085, 0.014], l2: [0.15, 0.014], l3: [0.02, 0.1], x: [0.125, 0.014] };
const R = (DIAMETRE / 2) * K;
export function Monture({ id, r = R }) {
  const [c, b] = EPAISSEURS[id];
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      <VerreLentille rayon={r} centre={(c * r) / R} bord={(b * r) / R} />
      <mesh material={une('monture', () => new THREE.MeshStandardMaterial({ color: '#2b3140', roughness: 0.4, metalness: 0.6 }))} castShadow>
        <torusGeometry args={[r + 0.022, 0.034, 14, 56]} />
      </mesh>
    </group>
  );
}
function Boite({ large, children }) {
  return (
    <group>
      <mesh position={[-0.41, 0, 0]} material={plastiqueNoir()} castShadow receiveShadow>
        <boxGeometry args={[0.8, large, large]} />
      </mesh>
      {[-0.3, -0.15, 0, 0.15, 0.3].map((z) => (
        <mesh key={z} position={[-0.41, large / 2 + 0.02, z]} material={inox()}>
          <boxGeometry args={[0.5, 0.05, 0.03]} />
        </mesh>
      ))}
      {children}
    </group>
  );
}
export function Tablette({ l, h, titre, children, ...props }) {
  const bandeau = useToile(
    (g, L, H) => {
      g.fillStyle = '#0f1a2e';
      g.fillRect(0, 0, L, H);
      g.fillStyle = '#eaf2ff';
      g.font = `700 ${H * 0.46}px system-ui`;
      g.textBaseline = 'middle';
      g.textAlign = 'center';
      g.fillText(titre, L / 2, H * 0.53);
    },
    titre,
    1024,
    Math.round((1024 * 0.26) / l),
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.06, -0.045]} castShadow>
        <boxGeometry args={[l + 0.16, h + 0.42, 0.07]} />
        <meshStandardMaterial color="#14181f" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, h / 2 + 0.13, 0]}>
        <planeGeometry args={[l, 0.26]} />
        <meshBasicMaterial map={bandeau} toneMapped={false} />
      </mesh>
      {children}
      <mesh position={[0, -h / 2 - 0.1, -0.42]} rotation={[-0.3, 0, 0]} material={plastiqueNoir()} castShadow>
        <boxGeometry args={[0.5, h * 0.8, 0.04]} />
      </mesh>
    </group>
  );
}
/** Rayons issus du sommet de l'objet : leur suite passe par l'image. */
function RayonsImage({ m, r }) {
  const { OA, e, OAi } = r.image;
  const f = focale(m);
  const b = DIAPO * 0.375;
  const h = [b, 0];
  const trois = (-b * f) / (OA - f);
  if (OAi !== null && Math.abs(trois) < 3.9) h.push(trois);
  const C = ['#ff8a3d', '#ffd23a', '#58c7ff'];
  const [xo, xl] = [X(m.xo), X(m.xl)];
  // Au-delà de la lentille : hauteur à la distance d.
  const y = (hl, d) => (OAi === null ? hl - (b * d) / f : hl + ((-b * OAi) / OA - hl) * (d / OAi));
  return (
    <>
      {h.map((hl, i) => {
        let fin = e;
        const haut = Math.abs(y(hl, e));
        if (haut > 12.5) fin = (e * 12.5) / haut;
        return (
          <group key={i}>
            <Rayon de={[xo, Y + b * K, 0]} vers={[xl, Y + hl * K, 0]} couleur={C[i]} r={0.011} taille={0.5} />
            <Rayon de={[xl, Y + hl * K, 0]} vers={[xl + fin * K, Y + y(hl, fin) * K, 0]} couleur={C[i]} r={0.011} taille={0.5} />
            {OAi !== null && OAi < 0 && xl + OAi * K > X0 - 1.5 && <Rayon de={[xl + OAi * K, Y + ((-b * OAi) / OA) * K, 0]} vers={[xl, Y + hl * K, 0]} couleur={C[i]} r={0.005} fleches={false} opacite={0.4} />}
          </group>
        );
      })}
    </>
  );
}
function Foyer({ x, nom, sous }) {
  return (
    <group position={[x, Y, 0]}>
      <mesh>
        <sphereGeometry args={[0.045, 16, 12]} />
        <meshBasicMaterial color="#ff5a3c" toneMapped={false} />
      </mesh>
      <Etiquette position={[0, sous ? -0.42 : 0.42, 0]} variante="fg-mesure">{nom}</Etiquette>
    </group>
  );
}
export function Banc({ m, r, actions, sel, extra }) {
  const i = r.image;
  const f = focale(m);
  const [xo, xl, xe] = [X(m.xo), X(m.xl), X(m.xe)];
  const image = m.poste === 'image';
  const vue = image ? extra.vue ?? 'banc' : 'banc';
  const rayons = extra.rayons !== false && vue !== 'loupe';
  const bouger = (quoi) => ({ plan: PLAN, onGlisse: (p) => actions.placer(quoi, versCm(p.x)) });
  const map = diapo(m.objet);
  const vive = m.objet === 'bougie';
  // Rayon de la tache donnée par un point, taille de la figure sur l'écran (cm).
  const recu = image ? { objet: [(DIAPO * i.e) / i.OA, (DIAPO * i.e) / i.OA], flou: i.flou / 2 } : null;
  const force = image ? Math.min(1.5, Math.max(0.45, 34 / i.e)) * (i.nette ? 1.15 : 1) : 1;
  const ecran = (l, face, champ = ECRAN) =>
    image ? (
      <ImageRecue l={l} h={l} map={map} dims={[champ, champ]} {...recu} sens={-1} force={force} fond="#1a1d22" grille={face ? 0.16 : 0.42} vive={vive} face={face ?? THREE.FrontSide} />
    ) : (
      <Tache l={l} d={r.tache} face={face} champ={champ} />
    );
  const cone = (a, b, ra, rb, k = 0.3) => (Math.abs(b - a) > 0.05 ? <Faisceau key={`${a.toFixed(2)}${b.toFixed(2)}${rb.toFixed(2)}`} de={[a, Y, 0]} vers={[b, Y, 0]} r0={Math.max(0.006, ra)} r1={Math.max(0.006, rb)} force={k} /> : null);
  const e = i.e;
  const rl = R;
  return (
    <>
      <Battement on={vive && image} />
      <Interactif nom="Banc d’optique" position={[0, 0, 0]} rayon={0.1} halo={false} hauteurNom={0.7} actif={sel === 'banc-optique'} onSelect={() => actions.voir('banc-optique')}>
        <RailGradue x0={X0} k={K} max={RAIL} z={0} />
      </Interactif>
      {image ? (
        <group position={[xo, 0, 0]}>
          <Glisser {...bouger('xo')} onTouche={() => actions.voir('objet-lumineux')}>
            <Cavalier h={Y - 0.4} />
            <group position={[0, Y, 0]}>
              <Boite large={0.98}>
                <mesh position={[0.002, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <planeGeometry args={[0.9, 0.9]} />
                  <meshStandardMaterial color="#08090b" roughness={0.8} />
                </mesh>
                <ImageRecue l={DIAPO * K} h={DIAPO * K} map={map} dims={[DIAPO, DIAPO]} objet={[DIAPO, DIAPO]} force={1.6} vive={vive} position={[0.012, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
              </Boite>
            </group>
          </Glisser>
          {vue === 'banc' && <Etiquette position={[-0.4, Y + 0.85, 0]} variante="fg-diagonale">objet</Etiquette>}
        </group>
      ) : (
        <group position={[X0 + 0.55, 0, 0]}>
          <Interactif nom="Lampe à faisceau parallèle" position={[0, 0, 0]} rayon={0.1} halo={false} hauteurNom={2.3} actif={sel === 'lampe-faisceau'} onSelect={() => actions.voir('lampe-faisceau')}>
            <Cavalier h={Y - 0.4} />
            <group position={[0, Y, 0]}>
              <Boite large={0.98}>
                <mesh position={[0.03, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={inox()}>
                  <cylinderGeometry args={[0.4, 0.4, 0.07, 48, 1, true]} />
                </mesh>
                <mesh position={[0.012, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <circleGeometry args={[0.36, 48]} />
                  <meshBasicMaterial color={[1.9, 1.75, 1.35]} toneMapped={false} />
                </mesh>
              </Boite>
            </group>
          </Interactif>
        </group>
      )}
      <group position={[xl, 0, 0]}>
        <Glisser {...bouger('xl')} onTouche={() => actions.suivante()}>
          <Cavalier h={Y - R - 0.04} couleur="#1553c1" />
          <group position={[0, Y, 0]}>
            <Monture id={m.lentille} />
            {image && <VueLentille rayon={R - 0.01} f={f * K} oa={i.OA * K} cote={DIAPO * K} map={map} vive={vive} rotation={[0, Math.PI / 2, 0]} />}
          </group>
        </Glisser>
        {vue === 'banc' && <Etiquette position={[0, Y + 0.72, 0]} variante="fg-mesure">{m.lentille === 'x' ? 'lentille ?' : LENTILLES[m.lentille].nom}</Etiquette>}
      </group>
      <group position={[xe, 0, 0]}>
        <Glisser {...bouger('xe')} onTouche={() => actions.voir('ecran-depoli')}>
          <Cavalier h={Y - ECRAN * K * 0.5} couleur="#15803d" />
          <group position={[0, Y, 0]} rotation={[0, Math.PI / 2, 0]}>
            {ecran(ECRAN * K, THREE.DoubleSide)}
            {[[0, 1, 1, 0], [0, -1, 1, 0], [1, 0, 0, 1], [-1, 0, 0, 1]].map(([a, b, l, h], k) => (
              <mesh key={k} position={[(a * (ECRAN * K + 0.05)) / 2, (b * (ECRAN * K + 0.05)) / 2, 0]} material={inox()} castShadow>
                <boxGeometry args={[l ? ECRAN * K + 0.1 : 0.05, h ? ECRAN * K + 0.1 : 0.05, 0.05]} />
              </mesh>
            ))}
          </group>
        </Glisser>
      </group>
      {!image && (
        <>
          {cone(X0 + 0.6, xl, rl, rl, 0.36)}
          {f > 0 && e > f ? [cone(xl, X(m.xl + f), rl, 0.006, 0.5), cone(X(m.xl + f), xe, 0.006, Math.min(1.02, rl * Math.abs(1 - e / f)), 0.3)] : cone(xl, xe, rl, Math.min(1.6, rl * Math.abs(1 - e / f)), 0.36)}
        </>
      )}
      {rayons && !image &&
        [-3.4, -1.7, 0, 1.7, 3.4].map((h) => {
          const fin = Math.min(e, (12.5 / Math.max(0.01, Math.abs(h * (1 - e / f)))) * e);
          return (
            <group key={h}>
              <Rayon de={[X0 + 0.62, Y + h * K, 0]} vers={[xl, Y + h * K, 0]} r={0.009} taille={0.42} />
              <Rayon de={[xl, Y + h * K, 0]} vers={[xl + fin * K, Y + h * (1 - fin / f) * K, 0]} r={0.009} taille={0.42} />
              {f < 0 && <Rayon de={[xl + f * K, Y, 0]} vers={[xl, Y + h * K, 0]} r={0.004} fleches={false} opacite={0.35} />}
            </group>
          );
        })}
      {rayons && image && <RayonsImage m={m} r={r} />}
      {rayons && vue === 'banc' && m.lentille !== 'x' && (image || r.tache < 0.15 || f < 0) && (
        <>
          <Foyer x={X(m.xl + f)} nom="F′" />
          {image && <Foyer x={X(m.xl - f)} nom="F" sous />}
        </>
      )}
      <Tablette l={2.9} h={2.9} titre={image ? 'Écran filmé (carreaux de 1 cm)' : `Tache : ${fr(r.tache, 1)} cm`} position={[-3.15, 2.35, -2.7]} rotation={[-0.06, 0.55, 0]}>
        <group position={[0, -0.02, 0]}>{ecran(2.9, undefined, CHAMP)}</group>
      </Tablette>
      <Coffret m={m} actions={actions} sel={sel} />
    </>
  );
}
/** Coffret des quatre lentilles : on touche celle que l'on veut monter. */
function Coffret({ m, actions, sel }) {
  const velours = une('velours', () => new THREE.MeshStandardMaterial({ color: '#23365e', roughness: 1 }));
  const noms = useToile(
    (g, l, h) => {
      g.fillStyle = '#f4ead0';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#16203a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.7}px system-ui`;
      ['L₁', 'L₂', 'L₃', '?'].forEach((t, i) => g.fillText(t, (l * (i + 0.5)) / 4, h * 0.55));
    },
    'coffret',
    1024,
    90,
  );
  return (
    <Interactif nom="Jeu de lentilles" position={[0.35, 0, 2.25]} rayon={0.2} halo={false} hauteurNom={0.7} actif={sel === 'jeu-lentilles'} onSelect={() => actions.voir('jeu-lentilles')}>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 0.18, 1.1]} />
        <meshStandardMaterial color="#5a3216" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.181, -0.06]} rotation={[-Math.PI / 2, 0, 0]} material={velours} receiveShadow>
        <planeGeometry args={[3.36, 0.8]} />
      </mesh>
      <mesh position={[0, 0.183, 0.44]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.36, 0.2]} />
        <meshStandardMaterial map={noms} roughness={0.8} />
      </mesh>
      {Object.keys(LENTILLES).map((id, i) => (
        <group key={id} position={[(i - 1.5) * 0.84, 0.22, -0.06]}>
          {id !== m.lentille ? (
            <group
              rotation={[0, 0, Math.PI / 2]}
              onClick={(ev) => {
                ev.stopPropagation();
                actions.lentille(id);
              }}
            >
              <Monture id={id} />
            </group>
          ) : (
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.033, 0]}>
              <ringGeometry args={[R - 0.02, R + 0.02, 40]} />
              <meshStandardMaterial color="#0e1a33" roughness={1} />
            </mesh>
          )}
        </group>
      ))}
    </Interactif>
  );
}
/** Tache ronde donnée par le faisceau parallèle, de diamètre d (cm). */
function Tache({ l, d, champ, face = THREE.FrontSide }) {
  const t = une('tache-blanche', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#000';
    g.fillRect(0, 0, 128, 128);
    const q = g.createRadialGradient(64, 64, 40, 64, 64, 62);
    q.addColorStop(0, '#fff2cc');
    q.addColorStop(0.82, '#ffe7ad');
    q.addColorStop(1, '#000');
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128);
    const x = new THREE.CanvasTexture(c);
    x.colorSpace = THREE.SRGBColorSpace;
    return x;
  });
  const D = Math.max(0.45, d) * 1.05;
  return <ImageRecue l={l} h={l} map={t} dims={[champ, champ]} objet={[D, D]} force={Math.min(3, Math.max(0.35, 6 / Math.max(1, d)))} fond="#1a1d22" grille={face === THREE.DoubleSide ? 0.16 : 0.42} face={face} />;
}
