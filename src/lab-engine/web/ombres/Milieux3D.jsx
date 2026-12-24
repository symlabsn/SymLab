'use client';
// Poste 1 : une plaque dans un cadre, une lettre et une torche derrière, huit échantillons dans un râtelier.
import { useMemo } from 'react';
import * as THREE from 'three';
import { fr } from '@/lab-engine/core/atelier';
import { MILIEUX, PLAQUES, plaqueDe } from '@/lab-engine/models/ombres/modele';
import { Interactif } from '../svt3d/Ambiance';
import { bois, enduit, fabriquer, repeter } from '../svt3d/textures';
import { perlin2 } from '../svt3d/bruit';
import { useVerre } from '../svt3d/verrerie';
import { inox, plastiqueNoir, useToile } from '../paillasse/verres';
import { Torche } from '../lumiere/Objets';
import { Afficheur } from '../lumiere/Recepteurs';
import { Pied } from '../optique/Rail';

const [LP, HP] = [2.7, 1.9];
const Y0 = 1.62;
/** Lettre et torche vues à travers la plaque : positions en fraction de la plaque. */
function dessinDerriere(g, l, h, { flou, lettre, halo, fond }) {
  g.fillStyle = fond;
  g.fillRect(0, 0, l, h);
  g.save();
  g.filter = `blur(${flou}px)`;
  g.globalAlpha = lettre;
  g.fillStyle = '#fbfaf3';
  g.fillRect(l * 0.1, h * 0.14, l * 0.36, h * 0.72);
  g.fillStyle = '#c8281e';
  g.font = `900 ${h * 0.62}px system-ui`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('R', l * 0.28, h * 0.53);
  g.restore();
  const d = g.createRadialGradient(l * 0.74, h * 0.5, 0, l * 0.74, h * 0.5, h * 0.62);
  d.addColorStop(0, `rgba(255,252,235,${halo})`);
  d.addColorStop(0.35, `rgba(255,236,180,${halo * 0.55})`);
  d.addColorStop(1, 'rgba(255,226,150,0)');
  g.fillStyle = d;
  g.fillRect(0, 0, l, h);
}
const FLOUS = {
  calque: { flou: 11, lettre: 0.75, halo: 1, fond: '#a3a69f' },
  depoli: { flou: 34, lettre: 0.6, halo: 1, fond: '#93a9ad' },
  papier: { flou: 30, lettre: 0.1, halo: 0.75, fond: '#c9c6ba' },
};
function Floue({ id }) {
  const t = useToile((g, l, h) => dessinDerriere(g, l, h, FLOUS[id]), id, 640, 450);
  return <meshBasicMaterial map={t} color="#f4f2ec" side={THREE.DoubleSide} />;
}
const aluminium = () => fabriquer('alu-froisse', (u, v, o) => {
  const n = Math.abs(perlin2(u * 9, v * 9)) + Math.abs(perlin2(u * 21 + 5, v * 21)) * 0.5;
  const c = 0.72 + n * 0.25;
  o.c = [c, c * 1.01, c * 1.03];
  o.h = n;
  o.r = 0.3;
}, { taille: 256, relief: 3 });
/** Une plaque de l × h, épaisse, dans le plan xy. `enPlace` : montre ce qu'on voit derrière. */
export function Plaque({ id, l, h, enPlace = false }) {
  const verre = useVerre({ opacite: 0.08, bord: 0.4 });
  const tex = useMemo(() => (id === 'bois' ? repeter(bois('clair'), 1, 0.7) : id === 'carton' ? repeter(enduit('#b98d5c'), 1, 1) : id === 'alu' ? aluminium() : null), [id]);
  if (id === 'vitre')
    return (
      <mesh material={verre} renderOrder={3}>
        <boxGeometry args={[l, h, 0.05]} />
      </mesh>
    );
  if (id === 'eau') {
    const e = l * 0.16;
    return (
      <group>
        <mesh material={verre} renderOrder={4}>
          <boxGeometry args={[l, h, e]} />
        </mesh>
        <mesh position={[0, -h * 0.05, 0]} renderOrder={3}>
          <boxGeometry args={[l * 0.96, h * 0.86, e * 0.86]} />
          <meshPhysicalMaterial color="#8fd0ea" transparent opacity={0.3} roughness={0.04} clearcoat={1} depthWrite={false} />
        </mesh>
        <mesh position={[0, h * 0.38, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}>
          <planeGeometry args={[l * 0.96, e * 0.86]} />
          <meshPhysicalMaterial color="#c8ecf8" transparent opacity={0.55} roughness={0.05} clearcoat={1} />
        </mesh>
      </group>
    );
  }
  if (tex)
    return (
      <mesh castShadow receiveShadow>
        <boxGeometry args={[l, h, id === 'bois' ? l * 0.04 : id === 'carton' ? l * 0.02 : 0.008]} />
        <meshStandardMaterial {...tex} metalness={id === 'alu' ? 0.85 : 0} />
      </mesh>
    );
  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[l, h, id === 'depoli' ? 0.05 : 0.008]} />
      {enPlace ? <Floue id={id} /> : <meshStandardMaterial color={FLOUS[id].fond} roughness={id === 'depoli' ? 0.5 : 0.85} transparent opacity={id === 'papier' ? 1 : 0.86} />}
    </mesh>
  );
}
const X = (i) => -2.62 + i * 0.7;
export function Milieux3D({ m, r, actions, sel }) {
  const p = plaqueDe(m.plaque);
  const lettre = useToile(
    (g, l, h) => {
      g.fillStyle = '#fbfaf3';
      g.fillRect(0, 0, l, h);
      g.fillStyle = '#c8281e';
      g.font = `900 ${h * 0.86}px system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('R', l / 2, h * 0.54);
    },
    'lettre',
    360,
    500,
  );
  const chene = useMemo(() => repeter(bois('fonce'), 2.4, 0.2), []);
  return (
    <>
      {/* derrière : la lettre et la torche allumée */}
      <group position={[-0.62, 0, -1]}>
        <Pied h={1} />
        <mesh position={[0, Y0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.02, 1.42, 0.03]} />
          <meshStandardMaterial color="#e9e6dc" />
        </mesh>
        <mesh position={[0, Y0, 0.018]}>
          <planeGeometry args={[1, 1.4]} />
          <meshStandardMaterial map={lettre} roughness={0.8} />
        </mesh>
      </group>
      <group position={[0.7, Y0, -0.9]}>
        <group rotation={[0, -Math.PI / 2, 0]}>
          <Torche allume />
        </group>
        <mesh position={[0, -0.86, -0.7]} material={inox()} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 1.5, 14]} />
        </mesh>
        <mesh position={[0, -Y0 + 0.05, -0.7]} material={plastiqueNoir()} castShadow>
          <cylinderGeometry args={[0.34, 0.38, 0.1, 32]} />
        </mesh>
      </group>
      {/* cadre porte-plaque */}
      <Interactif nom={p ? p.nom : 'Porte-plaque vide'} position={[0, 0, 0.3]} rayon={1.5} halo={false} hauteurNom={2.85} actif={sel === 'support-plaque'} onSelect={() => actions.retirer()}>
        {[[0, HP / 2 + 0.05, LP + 0.24, 0.1], [0, -HP / 2 - 0.05, LP + 0.24, 0.1], [-LP / 2 - 0.07, 0, 0.1, HP + 0.2], [LP / 2 + 0.07, 0, 0.1, HP + 0.2]].map(([x, y, a, b], i) => (
          <mesh key={i} position={[x, Y0 + y, 0]} material={plastiqueNoir()} castShadow>
            <boxGeometry args={[a, b, 0.16]} />
          </mesh>
        ))}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * (LP / 2 + 0.07), 0.3, 0]} material={plastiqueNoir()} castShadow>
            <boxGeometry args={[0.1, 0.62, 0.5]} />
          </mesh>
        ))}
        {p && (
          <group key={p.id} position={[0, Y0, 0]}>
            <Plaque id={p.id} l={LP} h={HP} enPlace />
          </group>
        )}
      </Interactif>
      {/* râtelier des échantillons */}
      <Interactif nom="Huit échantillons" halo={false} actif={sel === 'echantillons-plaques'} position={[0, 0, 2.15]} hauteurNom={0.95} rayon={0.1}>
        {[0.16, -0.16].map((z) => (
          <mesh key={z} position={[-0.17, 0.09, z]} castShadow receiveShadow>
            <boxGeometry args={[5.7, 0.18, 0.12]} />
            <meshStandardMaterial {...chene} />
          </mesh>
        ))}
        {PLAQUES.map((q, i) => (
          <Interactif key={q.id} nom={q.nom} position={[X(i), 0.4, 0]} rayon={0.36} halo={false} hauteurNom={0.55} onSelect={() => actions.plaque(q.id)}>
            <mesh visible={false}>
              <boxGeometry args={[0.66, 0.8, 0.4]} />
            </mesh>
            {m.plaque !== q.id && (
              <group rotation={[-0.12, 0, 0]}>
                <Plaque id={q.id} l={0.58} h={0.62} />
              </group>
            )}
            {m.classement[q.id] && (
              <mesh position={[0, -0.31, 0.225]}>
                <planeGeometry args={[0.56, 0.1]} />
                <meshStandardMaterial color={{ transparent: '#3f9fd8', translucide: '#e0a21c', opaque: '#4a4f58' }[m.classement[q.id]]} roughness={0.6} />
              </mesh>
            )}
          </Interactif>
        ))}
      </Interactif>
      <Interactif nom="Luxmètre" position={[2.35, 0, 0.6]} rayon={0.6} halo={false} hauteurNom={0.8} actif={sel === 'support-plaque'} onSelect={() => actions.voir('support-plaque')}>
        <Afficheur texte={`${fr(r.E, 0)} lx`} sous="lumière derrière la plaque" l={1.25} />
      </Interactif>
    </>
  );
}
export const NOM_MILIEU = Object.fromEntries(MILIEUX);
