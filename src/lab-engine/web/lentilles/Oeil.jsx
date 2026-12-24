'use client';
// Poste « Œil » : maquette ouverte, verre d'essai, rayons, et tablette « ce que voit la personne ».
import { PATIENTS } from '@/lab-engine/models/lentilles/modele';
import { signe } from '@/lab-engine/models/lentilles/moteur';
import { CRISTALLIN, OeilCoupe, RETINE } from '../optique/OeilCoupe';
import { ImageRecue } from '../optique/Projection';
import { Rayon, Pied } from '../optique/Rail';
import { inox, useToile } from '../paillasse/verres';
import { Etiquette, Interactif } from '../svt3d/Ambiance';
import { VerreLentille } from '../optique/Projection';
import { Tablette } from './Banc';
import { spectacle } from './Decors';

const R = 1.3;
const C = [2.05, 1.72, 0.2];
const XV = -0.55;
const XS = -4.35;
/** Diamètre apparent de la tache d'un point : pupille de 4 mm, image large de 0,3 radian et de 1024 unités. */
export const flouVu = (ecart) => ((0.004 * Math.abs(ecart)) / 0.3) * 1024;
const exagere = (e) => Math.max(-0.62, Math.min(0.62, e * 0.17));

function RayonsOeil({ m, r }) {
  const { ecart } = r.vision;
  const [cx, cy, z] = [C[0], C[1], C[2] + 0.02];
  const xc = cx + CRISTALLIN * R;
  const xr = cx + RETINE * R;
  const xf = xr + exagere(ecart) * R;
  return [0.27, 0, -0.27].map((h, i) => {
    const hs = m.vue === 'pres' ? 0 : h;
    const hv = m.vue === 'pres' ? h * 0.78 : h;
    // Le verre change légèrement la direction : elle rejoint le cristallin plus près ou plus loin de l'axe.
    const hc = h * (1 - 0.06 * m.verre) * (m.vue === 'pres' ? 1.04 : 1);
    const fin = hc * (1 - (xr - xc) / (xf - xc));
    return (
      <group key={i}>
        <Rayon de={[XS, cy + hs, z]} vers={[XV, cy + hv, z]} r={0.012} taille={0.5} />
        <Rayon de={[XV, cy + hv, z]} vers={[xc, cy + hc, z]} r={0.012} taille={0.5} />
        <Rayon de={[xc, cy + hc, z]} vers={[xr, cy + fin, z]} r={0.012} taille={0.4} />
        {ecart > 0 && <Rayon de={[xr, cy + fin, z]} vers={[xf, cy, z]} r={0.006} fleches={false} opacite={0.45} />}
      </group>
    );
  });
}
const VERRES = [-4, -3, -2, -1, 1, 2, 3, 4];
/** Mallette de l'opticien : on touche un verre pour le placer devant l'œil. */
function CoffretVerres({ m, actions }) {
  const noms = useToile(
    (g, l, h) => {
      g.fillStyle = '#f4ead0';
      g.fillRect(0, 0, l, h);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${h * 0.62}px system-ui`;
      VERRES.forEach((v, i) => {
        g.fillStyle = v < 0 ? '#b23a24' : '#1f7a45';
        g.fillText(signe(v), (l * (i + 0.5)) / 8, h * 0.55);
      });
    },
    'verres',
    1024,
    80,
  );
  return (
    <group position={[-0.35, 0, 2.35]}>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.5, 0.16, 0.86]} />
        <meshStandardMaterial color="#3a2415" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.162, -0.06]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.36, 0.62]} />
        <meshStandardMaterial color="#5c1f2b" roughness={1} />
      </mesh>
      <mesh position={[0, 0.164, 0.33]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.36, 0.17]} />
        <meshStandardMaterial map={noms} roughness={0.8} />
      </mesh>
      {VERRES.map((v, i) =>
        v === m.verre ? null : (
          <group
            key={v}
            position={[(i - 3.5) * 0.545, 0.2, -0.06]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              actions.verre(v);
            }}
          >
            <VerreLentille rayon={0.2} centre={v > 0 ? 0.015 + 0.012 * v : 0.012} bord={v > 0 ? 0.01 : 0.012 - 0.012 * v} />
            <mesh castShadow>
              <torusGeometry args={[0.215, 0.022, 10, 36]} />
              <meshStandardMaterial color={v > 0 ? '#1f7a45' : '#b23a24'} roughness={0.35} metalness={0.5} />
            </mesh>
          </group>
        ),
      )}
    </group>
  );
}
export function PosteOeil({ m, r, actions, sel }) {
  const v = r.vision;
  const p = PATIENTS[m.patient];
  const xf = C[0] + (RETINE + exagere(v.ecart)) * R;
  const centre = m.verre >= 0 ? 0.035 + 0.035 * m.verre : 0.03;
  const bord = m.verre >= 0 ? 0.022 : 0.03 - 0.032 * m.verre;
  return (
    <>
      <Interactif nom="Maquette de l’œil" position={C} rayon={R} halo={false} hauteurNom={1.75} actif={sel === 'maquette-oeil'} onSelect={() => actions.voir('maquette-oeil')}>
        <OeilCoupe scale={R} effort={v.effort / 10} />
      </Interactif>
      <Pied x={C[0]} z={C[2] - 0.3} h={C[1] - R + 0.12} r={0.55} />
      <Interactif nom="Verres d’essai" position={[XV, 0, C[2]]} rayon={0.2} halo={false} hauteurNom={2.8} actif={sel === 'verres-essai'} onSelect={() => actions.voir('verres-essai')}>
        <mesh position={[0, 0.05, 0]} material={inox()} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.38, 0.1, 36]} />
        </mesh>
        <mesh position={[0, 0.6, 0]} material={inox()} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.1, 14]} />
        </mesh>
        <group position={[0, C[1], 0]} rotation={[0, Math.PI / 2, 0]}>
          {m.verre !== 0 && <VerreLentille key={m.verre} rayon={0.52} centre={centre} bord={bord} />}
          <mesh castShadow>
            <torusGeometry args={[0.55, 0.04, 14, 56]} />
            <meshStandardMaterial color={m.verre > 0 ? '#1f7a45' : m.verre < 0 ? '#b23a24' : '#8a93a0'} roughness={0.35} metalness={0.5} />
          </mesh>
        </group>
      </Interactif>
      <Etiquette position={[XV, C[1] + 0.84, C[2]]} variante="fg-mesure">{m.verre === 0 ? 'sans verre' : `${signe(m.verre)} δ`}</Etiquette>
      {m.vue === 'pres' ? (
        <group position={[XS - 0.05, C[1], C[2]]} rotation={[0, Math.PI / 2 + 0.25, 0]}>
          <mesh position={[0, 0, -0.03]} castShadow>
            <boxGeometry args={[1.12, 0.74, 0.05]} />
            <meshStandardMaterial color="#8a2f22" roughness={0.6} />
          </mesh>
          <mesh>
            <planeGeometry args={[1.06, 0.68]} />
            <meshStandardMaterial map={spectacle('pres')} roughness={0.8} />
          </mesh>
          <group position={[0, -C[1], -0.1]}>
            <Pied h={C[1] - 0.3} r={0.3} />
          </group>
        </group>
      ) : (
        <Etiquette position={[XS + 0.35, C[1] - 0.62, C[2]]} variante="fg-diagonale">du tableau, à 5 m</Etiquette>
      )}
      <RayonsOeil m={m} r={r} />
      <CoffretVerres m={m} actions={actions} />
      <mesh position={[xf, C[1], C[2] + 0.02]}>
        <sphereGeometry args={[0.04, 16, 12]} />
        <meshBasicMaterial color={v.nette ? '#38e07b' : '#ff4d36'} toneMapped={false} />
      </mesh>
      <Etiquette position={[xf + (v.ecart < 0 ? -0.3 : 0.25), C[1] + (v.ecart ? 0.42 : 0.62), C[2] + 0.1]} variante={v.nette ? 'fg-aire' : 'fg-mesure'}>{v.nette ? 'image sur la rétine' : v.ecart < 0 ? 'avant la rétine' : 'derrière la rétine'}</Etiquette>
      <Tablette l={3.7} h={2.31} titre={m.patient === 'temoin' ? 'Ce que voit un œil sans défaut' : `Ce que voit ${p.nom}, ${p.age} ans`} position={[-2.2, 3.05, -2.3]} rotation={[-0.04, 0.16, 0]}>
        <group position={[0, -0.02, 0]}>
          <ImageRecue l={3.7} h={2.31} map={spectacle(m.vue)} dims={[1024, 640]} objet={[1024, 640]} flou={flouVu(v.ecart) / 2} force={0.95} />
        </group>
      </Tablette>
    </>
  );
}
