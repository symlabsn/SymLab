'use client';
// Boîte de semis : une spore posée sur le sol, grossie. Jour après jour, un filament vert, un prothalle
// en cœur, puis une jeune fougère. L'échelle change avec la taille de l'être vivant : la règle le montre.
import { useThree } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GERMINATION, SOL, age, hauteurFougere, largeurProthalle, stade } from '../../models/fougere/modele';
import { Suiveur } from '../anatomie/pieces';
import { FondFlou } from '../respiration/decors';
import { peindre } from '../respiration/flux3d';
import { membrane } from '../reproduction/gametes3d';
import { Doux } from '../reproduction/outils3d';
import { Etiquette, Exterieur, Interactif } from '../svt3d/Ambiance';
import { alea, fbm2, fbm3, lisse } from '../svt3d/bruit';
import { mergeSimple } from '../svt3d/faune';
import { rocher, terrain } from '../svt3d/geometrie';
import { sol } from '../svt3d/textures';
import { Filament, JeuneFougere, Prothalle, Spore, useLiberer, useVers } from './pieces';

/** Échelles : unités de la scène par millimètre, et longueur (mm) montrée par la règle. */
const ECHELLES = [
  { jusque: 0.06, k: 16, regle: 0.1, texte: '0,1 mm', grains: 1.7 },
  { jusque: 0.55, k: 6, regle: 0.5, texte: '0,5 mm', grains: 1 },
  { jusque: 2.2, k: 1.35, regle: 1, texte: '1 mm', grains: 0.42 },
  { jusque: 7.5, k: 0.46, regle: 5, texte: '5 mm', grains: 0.2 },
  { jusque: 15, k: 0.23, regle: 10, texte: '1 cm', grains: 0.13 },
  { jusque: 999, k: 0.078, regle: 30, texte: '3 cm', grains: 0.08 },
];
/** Rang de l'échelle qui convient à l'être vivant du montage. */
export const echelleSemis = (f) => {
  const h = hauteurFougere(f);
  const t = h > 7.4 ? h : largeurProthalle(age(f.jour, f.sol));
  return ECHELLES.findIndex((e) => t <= e.jusque);
};
export const cadrageProthalle = (rang, dessous) => (aspect) => {
  const etroit = aspect < 0.95;
  const haut = rang >= 4;
  const d = (haut ? 8.6 : dessous ? 6.8 : rang === 3 || rang === 2 ? 5.4 : 6.6) * (etroit ? 1.18 / aspect : Math.max(1, 1.1 / aspect));
  const cible = [etroit ? 0.65 : -0.15, (haut ? 1.45 : dessous ? 1.5 : 0.45) - d * (etroit ? 0.12 : 0.05), 0.2];
  const a = haut ? 0.3 : dessous ? 0.12 : 0.62;
  return { position: [cible[0] + d * 0.05, cible[1] + d * Math.sin(a), cible[2] + d * Math.cos(a)], cible };
};
export const LIMITES_PROTHALLE = { min: 1.2, max: 20, polaire: 1.5 };

const RELIEF = (x, z) => 0.12 * fbm2(x * 0.7 + 8, z * 0.7) + 0.05 * fbm2(x * 3, z * 3) - 0.12 * lisse(1.2, 0, Math.hypot(x, z));
/** Sol du semis : terre et grains de sable, plus gros quand on regarde de plus près. */
function Semis({ grains, humidite }) {
  const g = useMemo(() => {
    const t = terrain({ l: 26, p: 22, seg: 120, repetition: 1.4 / grains ** 0.5 });
    const p = t.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, RELIEF(p.getX(i), p.getZ(i)));
    t.computeVertexNormals();
    const r = alea(17);
    const gs = [];
    const teintes = ['#5a4230', '#cdb78c', '#6f5038', '#ddcfae', '#8d6a49', '#3f2d1f'].map((c) => new THREE.Color(c));
    const n = Math.round(Math.min(900, 260 / grains ** 0.9));
    for (let i = 0; i < n; i++) {
      const a = r() * 6.28;
      const d = 0.75 + 0.3 * grains + 7.5 * r() ** 1.3;
      const s = grains * (0.1 + 0.36 * r() ** 2.4);
      const [x, z] = [Math.cos(a) * d, Math.sin(a) * d * 0.85];
      const c = teintes[Math.floor(r() * 6)];
      if (x > -3 && x < 2.1 && z > 0.8 && z < 1.9 && s > 0.06) continue;
      const o = rocher(s, i + 1, { aplati: 0.75, detail: grains > 0.6 ? 4 : 1, rugosite: 0.3 });
      o.rotateY(r() * 6).translate(x, RELIEF(x, z) + s * 0.15, z);
      gs.push(peindre(o, (u, v, w) => c.clone().multiplyScalar(0.72 + 0.7 * fbm3(u * 6, v * 6, w * 6))));
    }
    const gouttes = [];
    for (let i = 0; i < 46; i++) {
      const [x, z] = [(r() - 0.5) * 9, (r() - 0.5) * 6];
      if (Math.hypot(x, z) < 1.2) continue;
      const s = (0.05 + 0.13 * r()) * Math.min(1, 0.35 + grains * 0.65);
      gouttes.push(new THREE.SphereGeometry(s, 18, 12).scale(1, 0.62, 1).translate(x, RELIEF(x, z) + s * 0.3, z));
    }
    return { t, grains: mergeSimple(gs), gouttes: mergeSimple(gouttes) };
  }, [grains]);
  const m = useMemo(
    () => ({
      terre: new THREE.MeshPhysicalMaterial({ ...sol('terreau'), roughness: 1 }),
      grains: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.8, flatShading: false }),
      eau: membrane('#d8ecff', { force: 0.5, fond: 0.05 }),
    }),
    [],
  );
  useLiberer(g);
  useLiberer(m);
  const [sec, mouille] = useMemo(() => [new THREE.Color('#ffe2b8'), new THREE.Color('#a59484')], []);
  useVers(humidite, 3, (h) => {
    const k = lisse(15, 85, h);
    m.terre.color.copy(sec).multiplyScalar(1.35 - 0.35 * k).lerp(mouille, k);
    m.terre.clearcoat = 0.3 * k;
    m.terre.clearcoatRoughness = 0.6 - 0.2 * k;
    m.grains.color.setScalar(1.15 - 0.4 * k);
    m.grains.roughness = 0.95 - 0.45 * k;
    m.eau.visible = h >= 60;
  });
  return (
    <>
      <mesh geometry={g.t} material={m.terre} receiveShadow />
      <mesh geometry={g.grains} material={m.grains} castShadow receiveShadow />
      <mesh geometry={g.gouttes} material={m.eau} renderOrder={2} />
    </>
  );
}
/** Petite règle de verre posée sur le sol, avec sa longueur. */
function Regle({ long, texte, position }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[long, 0.05, 0.16]} />
        <meshPhysicalMaterial color="#f4f8ff" roughness={0.2} clearcoat={1} />
      </mesh>
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[-long / 2 + (long * i) / 10, 0.028, i % 5 ? 0.045 : 0.02]}>
          <boxGeometry args={[i % 10 ? 0.012 : 0.02, 0.005, i % 5 ? 0.06 : 0.11]} />
          <meshBasicMaterial color="#0a2257" />
        </mesh>
      ))}
      <Etiquette position={[0, 0.02, 0.22]} variante="cu-tag">
        {texte}
      </Etiquette>
    </group>
  );
}
/** Prothalle posé, ou soulevé et retourné pour montrer sa face inférieure. */
function Bascule({ dessous, y, children }) {
  const ref = useRef();
  useVers(dessous ? 1 : 0, 3, (v) => {
    if (!ref.current) return;
    ref.current.position.y = y + 1.55 * v;
    ref.current.rotation.x = -2.0 * v + 0.05;
  });
  return <group ref={ref}>{children}</group>;
}
const LIEUX = {
  spore: { spore: [0, 0.35, 0] },
  filament: { filament: [0.2, 0.3, 0.2], spore: [-1.45, 0.15, 0.15] },
  dessus: { lame: [0.6, 0.12, 0.25], echancrure: [0, 0.1, 0.44] },
  dessous: { archegone: [0.05, -0.12, 0.1], antheridie: [-0.33, -0.05, -0.42], rhizoide: [0.08, -0.32, -0.62], lame: [0.72, 0.06, 0.1] },
};
export default function Prothalle3D({ f, actions, choisi, calque }) {
  const { size } = useThree();
  const rang = echelleSemis(f);
  const e = ECHELLES[rang];
  const a = age(f.jour, f.sol);
  const st = stade(f).id;
  const L = largeurProthalle(a);
  const h = hauteurFougere(f);
  const cellules = Math.max(1, Math.min(7, 1 + Math.floor((a - GERMINATION) / 2.6)));
  const lame = !['spore', 'filament'].includes(st);
  const demi = (L / 2) * e.k;
  const dessous = f.dessous && lame && !h;
  const mur = ['mur', 'oeuf', 'jeune', 'fougere'].includes(st);
  const seche = f.fecondeLe === null ? 0 : lisse(45, 100, a - f.fecondeLe);
  const repere = useRef(null);
  const vue = !lame ? st : dessous ? 'dessous' : 'dessus';
  const lieux = LIEUX[vue];
  const ids = useMemo(() => {
    if (h) return ['fronde1', 'prothalle'];
    const l = Object.keys(lieux).filter((x) => mur || !['archegone', 'antheridie'].includes(x));
    return size.width < 600 ? l.slice(0, 3) : l;
  }, [h, lieux, mur, size.width]);
  const ancre = useCallback(
    (id, _oeil, sortie) => {
      if (!repere.current) return false;
      if (id === 'fronde1') sortie.set(0, h * e.k * 0.7, 0);
      else {
        const p = id === 'prothalle' ? [0.7, 0.1, -0.2] : lieux[id];
        if (!p) return false;
        repere.current.localToWorld(sortie.set(...p));
      }
      return true;
    },
    [h, e.k, lieux],
  );
  return (
    <group key={rang}>
      <Exterieur soleil={[-0.4, 0.85, 0.55]} etendueOmbres={6} cible={[0, 0.5, 0]} intensite={3} solVisible={false} horizon={false} />
      <FondFlou nom="sousbois" y={-3} />
      <Semis grains={e.grains} humidite={f.sol} />
      <Regle long={e.regle * e.k} texte={e.texte} position={[size.width < 600 ? 0.1 : -1.15 + (e.regle * e.k < 1.8 ? 0.3 : 0), 0.12, rang >= 4 ? 1.5 : 1.2]} />
      {st === 'spore' && (
        <group ref={repere}>
          <Spore scale={0.025 * e.k} position={[0, 0.3, 0]} />
        </group>
      )}
      {st === 'filament' && (
        <Doux refGroupe={repere} position={[-0.15 * (cellules / 3), 0.22, 0]} taille={Math.min(1, 0.75)}>
          <Filament key={cellules} n={cellules} position={[-0.39 * cellules, 0, 0]} />
        </Doux>
      )}
      {lame && (
        <Interactif nom={dessous ? 'Remettre à l’endroit' : 'Retourner le prothalle'} halo={false} hauteurNom={0.3} desactive={h > 0} onSelect={actions.dessous}>
          <Bascule dessous={dessous} y={0.02 + 0.1 * demi}>
            <Doux refGroupe={repere} taille={demi} vitesse={4}>
              <Prothalle forme={lisse(0.5, 2.4, L)} seche={seche} organes={mur} />
            </Doux>
          </Bascule>
        </Interactif>
      )}
      {h > 0 && (
        <Doux position={[0, 0.06, demi * 0.3]} taille={h * e.k} vitesse={4}>
          <JeuneFougere n={Math.max(1, Math.min(6, 1 + Math.floor(h / 8)))} />
        </Doux>
      )}
      {f.sol < SOL.mort && (
        <Etiquette position={[0, 1.0, 0]} variante="cu-tag cu-tag--choisi">
          Sol trop sec : rien ne pousse
        </Etiquette>
      )}
      <Suiveur calque={calque} ancre={ancre} ids={ids} gauche={156} selection={choisi} carte=".pg-panneau" seule={false} />
    </group>
  );
}
