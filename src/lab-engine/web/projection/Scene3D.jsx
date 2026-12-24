'use client';
// Projection orthogonale : échelle suspendue à un rail, au soleil de midi ; rampe de chargement et
// corde tendue ; mur quadrillé et guirlande.
import { useMemo, useRef } from 'react';
import { useStore } from 'zustand';
import * as THREE from 'three';
import { PENTE_MATIN, PERCHE, RAMPE, lanterne, sousLampe, surMur, surRampe } from '@/lab-engine/models/projection/modele';
import { Terrain } from '../commun/Terrain';
import { Poutre, useAnime } from '../figures/Objets3D';
import { Etiquette, Exterieur, Interactif, SceneSVT, TEMPS } from '../svt3d/Ambiance';
import { Herbes, Neem } from '../svt3d/flore';
import { Habitant } from '../svt3d/habitants';
import { BatimentClasse } from '../svt3d/objets';
import { enduit, metalBrosse, repeter } from '../svt3d/textures';
import { figure } from './figure';

const cache = {};
const mat = (k, f) => (cache[k] ??= f());
const std = (k, o) => mat(k, () => new THREE.MeshStandardMaterial(typeof o === 'function' ? o() : o));
const acier = () => std('acier', () => ({ ...repeter(metalBrosse(), 1, 1), color: '#3f6f9f', metalness: 0.5, roughness: 0.45 }));
const alu = () => std('alu', () => ({ ...repeter(metalBrosse(), 1, 2), color: '#cfd6db', metalness: 0.8, roughness: 0.32 }));
const RAIL = 7.1;
const [MIDI, MATIN] = [[0, 1, 0.012], [-PENTE_MATIN, 1, 0.012]];

/** Rail sur deux poteaux ; ses palans tiennent la perche par des chaînes verticales. */
function Rail({ xs }) {
  return (
    <group>
      {[-6.3, 6.3].map((x) => (
        <group key={x}>
          <Poutre a={[x, 0, -0.9]} b={[x, RAIL, 0]} l={0.2} h={0.2} mat={acier()} />
          <Poutre a={[x, 0, 0.9]} b={[x, RAIL, 0]} l={0.2} h={0.2} mat={acier()} />
        </group>
      ))}
      {/* Son ombre n'est pas dessinée, pour ne garder que celle de l’échelle. */}
      <mesh position={[0, RAIL, 0]} material={acier()}>
        <boxGeometry args={[12.9, 0.26, 0.2]} />
      </mesh>
      {xs.map(([x, y], i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, RAIL - 0.24, 0]} material={std('palan', { color: '#e0a526', roughness: 0.5 })}>
            <boxGeometry args={[0.36, 0.3, 0.3]} />
          </mesh>
          <mesh position={[0, (RAIL - 0.3 + y) / 2, 0]} material={std('chaine', { color: '#4a525a', metalness: 0.7, roughness: 0.4 })}>
            <cylinderGeometry args={[0.02, 0.02, Math.max(0.01, RAIL - 0.3 - y), 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
function Lanterne({ p }) {
  return (
    <group position={[p.x, p.y, 0]}>
      <mesh position={[0, -0.22, 0]} material={std('cage', { color: '#2b3036', metalness: 0.5, roughness: 0.4 })} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.09, 20]} />
      </mesh>
      <mesh position={[0, -0.42, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.32, 24]} />
        <meshPhysicalMaterial color="#ffd98a" emissive="#ffb43a" emissiveIntensity={0.9} roughness={0.2} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
const barreau = () => mat('g-barreau', () => new THREE.CylinderGeometry(0.035, 0.035, 1, 12).rotateX(Math.PI / 2));
/** Échelle d'aluminium suspendue à plat, de A à B ; large de 1 m pour que son ombre se lise bien. */
function Echelle({ a, b, label }) {
  const l = Math.hypot(b.x - a.x, b.y - a.y);
  const n = Math.round(l / 0.4);
  return (
    <group position={[(a.x + b.x) / 2, (a.y + b.y) / 2, 0]} rotation={[0, 0, Math.atan2(b.y - a.y, b.x - a.x)]}>
      {[-0.5, 0.5].map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh material={alu()} castShadow receiveShadow>
            <boxGeometry args={[l, 0.13, 0.07]} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[(s * (l - 0.14)) / 2, 0, 0]} material={std('patin', { color: '#22262a', roughness: 0.8 })} castShadow>
              <boxGeometry args={[0.16, 0.16, 0.1]} />
            </mesh>
          ))}
        </group>
      ))}
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} position={[-l / 2 + ((i + 0.5) * l) / n, 0, 0]} geometry={barreau()} material={alu()} castShadow />
      ))}
      {/* Élingue de chaque bout, reprise par la chaîne. */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(s * l) / 2, 0, 0]} geometry={barreau()} material={std('elingue', { color: '#d2422f', roughness: 0.6 })} />
      ))}
      <Etiquette position={[0, 0.5, 0]} variante="fg-diagonale">
        {label}
      </Etiquette>
    </group>
  );
}
/** Rayons du soleil : traits dorés parallèles qui descendent. */
function Rayons({ heure }) {
  const ref = useRef();
  const n = 26;
  const o = useMemo(() => new THREE.Object3D(), []);
  const pente = heure === 'matin' ? PENTE_MATIN : 0;
  useAnime(() => {
    if (!ref.current) return;
    for (let i = 0; i < n; i++) {
      const k = (i * 0.618 + TEMPS.value * 0.12) % 1;
      const y = 6.6 * (1 - k);
      o.position.set(((i * 3.7) % 13) - 6.5 - pente * (y - 3), y, -0.5 - (i % 3) * 0.35);
      o.rotation.set(0, 0, Math.atan(pente));
      o.scale.set(1, 0.9 * Math.sin(Math.PI * k), 1);
      o.updateMatrix();
      ref.current.setMatrixAt(i, o.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[mat('g-rayon', () => new THREE.CylinderGeometry(0.014, 0.014, 1, 6)), mat('m-rayon', () => new THREE.MeshBasicMaterial({ color: '#ffd45c', transparent: true, opacity: 0.6, depthWrite: false })), n]} frustumCulled={false} />;
}

/** Rampe de chargement en béton : son bord avant est la droite (d). */
function Rampe() {
  const geo = useMemo(() => {
    const [p, q] = [surRampe(0), surRampe(RAMPE.l)];
    const s = new THREE.Shape([[p.x, 0], [q.x, 0], [q.x, q.y - 0.03], [p.x, p.y - 0.03]].map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ExtrudeGeometry(s, { depth: 2.6, bevelEnabled: false }).translate(0, 0, -2.62);
  }, []);
  return (
    <group>
      <mesh geometry={geo} material={std('beton', () => ({ ...repeter(enduit('#c4bdb0'), 0.5, 0.5), roughness: 0.95 }))} castShadow receiveShadow />
      {[-2.5].flatMap((z) => [1, 4, 7, 10].map((t) => {
        const p = surRampe(t);
        return <Poutre key={`${z}${t}`} a={[p.x, p.y, z]} b={[p.x, p.y + 0.9, z]} l={0.07} h={0.07} mat={acier()} />;
      }))}
      <Poutre a={[surRampe(0.4).x, surRampe(0.4).y + 0.9, -2.5]} b={[surRampe(10.8).x, surRampe(10.8).y + 0.9, -2.5]} l={0.07} h={0.07} mat={acier()} />
    </group>
  );
}
function FilAPlomb({ m }) {
  const s = sousLampe(m);
  return (
    <mesh position={[s.x, s.y + 0.16, 0.02]} rotation={[Math.PI, 0, 0]} castShadow>
      <coneGeometry args={[0.09, 0.3, 20]} />
      <meshStandardMaterial color="#b98a2e" metalness={0.8} roughness={0.3} />
    </mesh>
  );
}

const BASE = 0.95;
/** Mur blanc quadrillé au mètre : axes, graduations et origine O. */
function Mur() {
  const map = useMemo(() => {
    const u = 110;
    const c = document.createElement('canvas');
    [c.width, c.height] = [12.4 * u, 7.2 * u];
    const x = c.getContext('2d');
    x.fillStyle = '#f5efe0';
    x.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 1600; i++) {
      x.fillStyle = `rgba(120,100,70,${((i * 37) % 10) * 0.006})`;
      x.fillRect((i * 193) % c.width, (i * 311) % c.height, 3, 2);
    }
    const [ox, oy] = [6.2 * u, (7.2 - 0.7) * u];
    const trait = (a, b, d, e, w, s) => {
      x.strokeStyle = s;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(a, b);
      x.lineTo(d, e);
      x.stroke();
    };
    for (let i = -6; i <= 6; i += 0.5) trait(ox + i * u, 0, ox + i * u, c.height, i % 1 ? 1 : 2.4, i % 1 ? 'rgba(31,99,196,.22)' : 'rgba(31,99,196,.45)');
    for (let j = 0; j <= 6.5; j += 0.5) trait(0, oy - j * u, c.width, oy - j * u, j % 1 ? 1 : 2.4, j % 1 ? 'rgba(31,99,196,.22)' : 'rgba(31,99,196,.45)');
    trait(0, oy, c.width, oy, 7, '#0a2257');
    trait(ox, 0, ox, c.height, 7, '#0a2257');
    x.fillStyle = '#0a2257';
    x.font = '700 42px sans-serif';
    x.textAlign = 'center';
    for (let i = -5; i <= 5; i++) if (i) x.fillText(String(i).replace('-', '−'), ox + i * u, oy + 50);
    for (let j = 1; j <= 6; j++) x.fillText(String(j), ox - 32, oy - j * u + 15);
    x.fillText('O', ox - 32, oy + 50);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  return (
    <group>
      <mesh position={[0, 3.6, -0.16]} castShadow receiveShadow material={std('mur', () => ({ ...repeter(enduit('#e9cf9d'), 3, 2), roughness: 0.92 }))}>
        <boxGeometry args={[12.8, 7.6, 0.3]} />
      </mesh>
      <mesh position={[0, BASE + 2.9, 0]} receiveShadow>
        <planeGeometry args={[12.4, 7.2]} />
        <meshStandardMaterial map={map} roughness={0.9} />
      </mesh>
    </group>
  );
}
/** Fanions de papier pendus à la guirlande. */
function Guirlande({ a, b }) {
  const n = 11;
  const geo = mat('fanion', () => new THREE.ShapeGeometry(new THREE.Shape([[-0.16, 0], [0.16, 0], [0, -0.36]].map(([x, y]) => new THREE.Vector2(x, y)))));
  return Array.from({ length: n }, (_, i) => {
    const k = (i + 0.5) / n;
    const c = ['#1f9d4d', '#f4c430', '#d2422f', '#1f63c4'][i % 4];
    return (
      <mesh key={i} position={[a.x + (b.x - a.x) * k, BASE + a.y + (b.y - a.y) * k, 0.06]} geometry={geo} castShadow material={std(`fanion${c}`, { color: c, roughness: 0.8, side: THREE.DoubleSide })} />
    );
  });
}

const deFace = (aspect) => {
  const d = Math.max(16.2, 16.8 / Math.min(aspect, 1.25));
  const x = aspect < 1 ? 0 : 0.5;
  return { position: [x + 0.6, 3.2 + d * 0.38, d * 0.96], cible: [x, 2.75, 0] };
};
const zoneHerbe = (h) => [-13 + h() * 26, -9 + h() * 5];
export default function Scene3D({ store, actions, api }) {
  const m = useStore(store, (s) => s.montage);
  const r = useStore(store, (s) => s.resultat);
  const sel = useStore(store, (s) => s.selection);
  const fig = useMemo(() => figure(m, r), [m, r]);
  const mur = surMur(m);
  const perche = !!PERCHE[m.poste];
  const touche = (id) => actions.voir(id);
  return (
    <SceneSVT api={api} cadrage={deFace} label={`${mur ? 'Mur quadrillé' : perche ? 'Échelle suspendue au soleil' : 'Rampe de chargement'}, ${r.nom}`} controles={{ min: 4, max: 34, polaire: 1.54 }}>
      <Exterieur key={perche ? m.heure : 'jour'} soleil={perche ? (m.heure === 'matin' ? MATIN : MIDI) : undefined} etendueOmbres={9} brume={[40, 130]} />
      <BatimentClasse largeur={13} profondeur={4} hauteur={3.2} position={[-3, 0, -13]} />
      <Neem position={[8.6, 0, -8.5]} hauteur={5.2} graine={4} />
      <Herbes zone={zoneHerbe} nombre={900} hauteur={[0.1, 0.38]} teintes="seche" graine={12} />
      {perche && (
        <>
          <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={std('dalle', () => ({ ...repeter(enduit('#d9d2c4'), 5, 2), roughness: 0.95 }))}>
            <planeGeometry args={[13.6, 5]} />
          </mesh>
          <Interactif nom="Échelle" hauteurNom={6.6} rayon={1} halo={false} actif={sel === 'echelle-suspendue'} onSelect={() => touche('echelle-suspendue')}>
            <Rail xs={fig.perche.slice(0, 2).map((p) => [p.x, p.y])} />
            <Echelle a={fig.perche[0]} b={fig.perche[1]} label={fig.perche[2]} />
          </Interactif>
          {m.poste === 'milieu' && <Lanterne p={lanterne(m)} />}
          <Rayons heure={m.heure} />
          <Habitant qui="homme" allure={1} pose="montrer" position={[-6.1, 0, 2.1]} rotation={[0, 0.6, 0]} />
        </>
      )}
      {m.poste === 'point' && (
        <>
          <Interactif nom="Rampe" hauteurNom={5.4} rayon={1} halo={false} actif={sel === 'rampe-chargement'} onSelect={() => touche('rampe-chargement')}>
            <Rampe />
          </Interactif>
          <Rail xs={[[m.m.x, m.m.y]]} />
          <Lanterne p={m.m} />
          <Interactif nom="Fil à plomb" hauteurNom={1} rayon={0.5} halo={false} actif={sel === 'fil-plomb'} onSelect={() => touche('fil-plomb')}>
            <FilAPlomb m={m} />
          </Interactif>
          <Habitant qui="homme" allure={4} position={[-3.2, 0, 1.7]} rotation={[0, 0.9, 0]} />
        </>
      )}
      {mur && (
        <Interactif nom="Mur quadrillé" hauteurNom={7.6} rayon={1} halo={false} actif={sel === 'mur-quadrille'} onSelect={() => touche('mur-quadrille')}>
          <Mur />
          <Guirlande a={fig.segments[0].a} b={fig.segments[0].b} />
        </Interactif>
      )}
      <Terrain fig={fig} mur={[mur ? 0.02 : 0, mur ? BASE : perche ? 0.03 : 0]} ep={1.2} onDeplacer={actions.deplacer} onTouche={(id) => touche(perche ? 'echelle-suspendue' : mur ? 'mur-quadrille' : id === 'H' ? 'rampe-chargement' : 'fil-plomb')} />
    </SceneSVT>
  );
}
