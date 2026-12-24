'use client';
// Table de tri (bibliothèque SVT) : huit objets sur une étagère, trois bacs où les ranger.
import { bois, repeter } from './textures';
import { Interactif } from './Ambiance';
import { Ecriteau } from '../paillasse/appareils';

const cap = (t) => t[0].toUpperCase() + t.slice(1);
const planche = (x, y) => <meshStandardMaterial {...repeter(bois('clair'), x, y)} roughness={0.8} />;
export const Pastille = ({ ok, ...p }) => <mesh {...p}><sphereGeometry args={[0.07, 16, 12]} /><meshStandardMaterial color={ok ? '#2fbf6b' : '#e2572b'} emissive={ok ? '#2fbf6b' : '#e2572b'} emissiveIntensity={0.5} /></mesh>;

/**
 * `objets` : [{ id, nom, court?, bac }] (huit au plus) ; `bacs` : [{ id, titre, sous, couleur }] (trois) ;
 * `choix` : objet pris ; `ranges` : { objet: bac } ; `modeles` : composant de chaque objet (taille voisine de 0,9).
 */
export function TableTri({ objets, bacs, choix, ranges, modeles, nomBacs, actif, onBacs, onObjet, onRanger, ...props }) {
  const de = (b) => objets.filter((x) => ranges[x.id] === b);
  return (
    <group position={[-0.35, 0, 0]} {...props}>
      <mesh position={[0, 1.55, -1.95]} castShadow receiveShadow><boxGeometry args={[6.2, 3.3, 0.08]} />{planche(3, 1.6)}</mesh>
      {[0.32, 1.72].map((y) => <mesh key={y} position={[0, y, -1.5]} castShadow receiveShadow><boxGeometry args={[6.2, 0.07, 0.95]} />{planche(3, 0.5)}</mesh>)}
      <Interactif nom={nomBacs} onSelect={onBacs} actif={actif} halo={false} hauteurNom={1}>
        {bacs.map((b, i) => (
          <group key={b.id} position={[(i - 1) * 2.55, 0, 1.1]} onClick={(e) => { e.stopPropagation(); onRanger(b.id); }}>
            <mesh position={[0, 0.05, 0]} castShadow receiveShadow><boxGeometry args={[2.35, 0.1, 1.35]} /><meshPhysicalMaterial color={b.couleur} roughness={0.45} clearcoat={0.4} /></mesh>
            {[[0, 0.68, 2.35, 0.06], [0, -0.68, 2.35, 0.06], [1.17, 0, 0.06, 1.35], [-1.17, 0, 0.06, 1.35]].map(([x, z, a, c], k) => <mesh key={k} position={[x, 0.17, z]} castShadow><boxGeometry args={[a, 0.24, c]} /><meshPhysicalMaterial color={b.couleur} roughness={0.45} clearcoat={0.4} /></mesh>)}
            <Ecriteau texte={b.titre} sous={b.sous} l={2.1} h={0.42} position={[0, 0.02, 0.74]} />
          </group>
        ))}
      </Interactif>
      {objets.map((x, i) => {
        const b = ranges[x.id];
        const l = b ? de(b) : [];
        const n = Math.max(1, l.length);
        const p = b ? [(bacs.findIndex((q) => q.id === b) - 1) * 2.55 + (l.indexOf(x) - (n - 1) / 2) * Math.min(0.78, 2 / n), 0.1, 1.0] : [-2.3 + (i % 4) * 1.53, i < 4 ? 1.76 : 0.36, -1.45];
        const M = modeles[x.id];
        return (
          <Interactif key={x.id} nom={cap(x.nom)} onSelect={() => onObjet(x.id)} actif={choix === x.id} halo={false} hauteurNom={1} position={p}>
            <group scale={b ? Math.min(0.95, 2.35 / n) : 1.25}><M /><mesh position={[0, 0.42, 0]}><boxGeometry args={[0.95, 0.9, 0.7]} /><meshBasicMaterial color="#ffd166" transparent opacity={choix === x.id ? 0.2 : 0.001} depthWrite={false} /></mesh></group>
            {b && <Pastille ok={b === x.bac} position={[0, 0.95, 0.1]} />}
            {!b && <Ecriteau texte={x.court ?? x.nom} l={1.2} h={0.2} position={[0, -0.17, 0.48]} />}
          </Interactif>
        );
      })}
    </group>
  );
}
