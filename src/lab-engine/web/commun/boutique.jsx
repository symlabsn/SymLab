'use client';
// Boutique de quartier : comptoir en bois, étagères garnies, murs peints. Décor de plusieurs
// ateliers (balance, monnaie, masses). Tout est regroupé en peu d'objets pour rester léger.
import { useMemo } from 'react';
import * as THREE from 'three';
import { alea } from '../svt3d/bruit';
import { bois, enduit, repeter } from '../svt3d/textures';

const COULEURS = ['#c0392b', '#e0a526', '#2f7d5b', '#1f5fa8', '#d9d4c5', '#e06b2a', '#7a3f8c', '#f2e6c4', '#3f8fb5', '#8a4b2a'];
/** Boîtes de conserve, paquets et bouteilles, en trois lots d'instances. */
function Marchandises({ rangs, largeur, graine = 1 }) {
  const lots = useMemo(() => {
    const r = alea(graine);
    const l = { boite: [], paquet: [], bouteille: [] };
    for (const y of rangs) {
      let x = -largeur / 2 + 0.14;
      while (x < largeur / 2 - 0.14) {
        const genre = ['boite', 'paquet', 'bouteille'][Math.floor(r() * 3)];
        const n = 2 + Math.floor(r() * 4);
        const c = COULEURS[Math.floor(r() * COULEURS.length)];
        const [w, h] = genre === 'boite' ? [0.17, 0.2 + r() * 0.05] : genre === 'paquet' ? [0.2, 0.26 + r() * 0.12] : [0.12, 0.34];
        for (let i = 0; i < n && x < largeur / 2 - 0.12; i++, x += w + 0.015) l[genre].push({ x, y, z: (r() - 0.5) * 0.04, w: w - 0.01, h, c });
        x += 0.07 + r() * 0.12;
      }
    }
    return l;
  }, [rangs, largeur, graine]);
  const geos = useMemo(() => {
    const bout = new THREE.LatheGeometry([[0, 0], [0.5, 0], [0.5, 0.6], [0.2, 0.78], [0.18, 1], [0, 1]].map(([a, b]) => new THREE.Vector2(a, b)), 14);
    return { boite: new THREE.CylinderGeometry(0.5, 0.5, 1, 18).translate(0, 0.5, 0), paquet: new THREE.BoxGeometry(1, 1, 0.8).translate(0, 0.5, 0), bouteille: bout };
  }, []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.45, clearcoat: 0.35 }), []);
  return Object.entries(lots).map(([k, l]) => (
    <instancedMesh
      key={k + l.length}
      args={[geos[k], mat, Math.max(1, l.length)]}
      castShadow
      receiveShadow
      ref={(im) => {
        if (!im) return;
        const m = new THREE.Matrix4();
        const c = new THREE.Color();
        l.forEach((o, i) => {
          m.makeScale(o.w, o.h, o.w);
          m.setPosition(o.x, o.y, o.z);
          im.setMatrixAt(i, m);
          im.setColorAt(i, c.set(o.c));
        });
        im.count = l.length;
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.computeBoundingSphere();
      }}
    />
  ));
}

const RANGS = [0.42, 1.02, 1.62, 2.22];
export function Etagere({ largeur = 4.6, graine = 3, rangs = RANGS, ...props }) {
  const planche = useMemo(() => new THREE.MeshStandardMaterial({ ...repeter(bois('clair'), 3, 0.3), roughness: 0.75 }), []);
  return (
    <group {...props}>
      {[...rangs, rangs.at(-1) + 0.6].map((y) => (
        <mesh key={y} position={[0, y - 0.025, 0]} material={planche} castShadow receiveShadow>
          <boxGeometry args={[largeur, 0.05, 0.42]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(s * largeur) / 2, (rangs.at(-1) + 0.6) / 2, 0]} material={planche} castShadow>
          <boxGeometry args={[0.06, rangs.at(-1) + 0.65, 0.42]} />
        </mesh>
      ))}
      <Marchandises rangs={rangs} largeur={largeur - 0.1} graine={graine} />
    </group>
  );
}

/** Fond de boutique : mur bicolore et deux étagères ; `y` : hauteur du sol par rapport au comptoir. */
export function FondBoutique({ y = -1, z = -2.4, mur = '#e9dcb8', bas = '#2f7d74', graine = 3 }) {
  const m = useMemo(() => [new THREE.MeshStandardMaterial({ ...repeter(enduit(mur), 5, 2), roughness: 0.95 }), new THREE.MeshStandardMaterial({ ...repeter(enduit(bas), 5, 0.8), roughness: 0.8 })], [mur, bas]);
  return (
    <group position={[0, y, z]}>
      <mesh position={[0, 2.4, -0.36]} material={m[0]} receiveShadow>
        <planeGeometry args={[22, 6]} />
      </mesh>
      <mesh position={[0, 0.5, -0.35]} material={m[1]} receiveShadow>
        <planeGeometry args={[22, 1.5]} />
      </mesh>
      <Etagere position={[-2.5, 0, 0]} graine={graine} />
      <Etagere position={[2.5, 0, 0]} graine={graine + 4} />
      <Etagere position={[-7.3, 0, 0]} graine={graine + 8} />
      <Etagere position={[7.3, 0, 0]} graine={graine + 11} />
    </group>
  );
}

// ——— Sac de toile fermé par une ficelle ————————————————————————————————————————————————————
const cacheSac = {};
function geoSac() {
  if (cacheSac.geo) return cacheSac.geo;
  // Profil : fond arrondi, ventre, épaules, col serré par la ficelle, puis toile qui s'ouvre.
  const profil = [[0, 0], [0.1, 0], [0.142, 0.012], [0.166, 0.05], [0.176, 0.12], [0.172, 0.2], [0.152, 0.275], [0.112, 0.33], [0.062, 0.362], [0.036, 0.38], [0.034, 0.392], [0.052, 0.418], [0.078, 0.445], [0.088, 0.462], [0.08, 0.46], [0.045, 0.43], [0, 0.415]].map(([a, b]) => new THREE.Vector2(a, b));
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(profil).getPoints(64), 56);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const t = Math.atan2(z, x);
    const col = Math.exp(-(((y - 0.39) / 0.07) ** 2));
    const ventre = Math.sin(Math.min(1, y / 0.36) * Math.PI);
    // Plis serrés près du col, grains de riz qui bosselent le ventre.
    const k = 1 + col * 0.16 * Math.sin(t * 13) + ventre * (0.022 * Math.sin(3 * t + y * 17) + 0.014 * Math.sin(7 * t - y * 31));
    p.setXYZ(i, x * k * 1.06, y, z * k * 0.86);
  }
  g.computeVertexNormals();
  return (cacheSac.geo = g);
}
/** Toile de jute : armure croisée, taches légères, étiquette imprimée. */
function toile(texte, couleur, encre) {
  const id = `${texte}|${couleur}|${encre}`;
  if (cacheSac[id]) return cacheSac[id];
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = couleur;
  x.fillRect(0, 0, 1024, 512);
  const r = alea(9);
  for (let i = 0; i < 1024; i += 4)
    for (let j = 0; j < 512; j += 4) {
      const v = ((i + j) / 4) % 2 ? 0.1 : 0;
      x.fillStyle = `rgba(74,48,14,${v + r() * 0.1})`;
      x.fillRect(i, j, 3.4, 3.4);
    }
  for (let i = 0; i < 30; i++) {
    x.fillStyle = `rgba(${r() > 0.5 ? '255,240,205' : '90,60,20'},.06)`;
    x.beginPath();
    x.ellipse(r() * 1024, r() * 512, 40 + r() * 90, 20 + r() * 50, r() * 3, 0, 7);
    x.fill();
  }
  if (texte) {
    x.fillStyle = encre;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = `italic 700 ${texte.length > 2 ? 74 : 190}px Georgia, serif`;
    x.scale(1.7, 1);
    for (const k of [0, 1]) x.fillText(texte, (256 + k * 512) / 1.7, 350);
    x.setTransform(1, 0, 0, 1, 0, 0);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = THREE.RepeatWrapping;
  return (cacheSac[id] = t);
}
export function SacToile({ texte = 'x', couleur = '#cfae78', encre = '#123f9c', ...props }) {
  const map = useMemo(() => (typeof document === 'undefined' ? null : toile(texte, couleur, encre)), [texte, couleur, encre]);
  return (
    <group {...props}>
      <mesh geometry={geoSac()} castShadow receiveShadow>
        <meshStandardMaterial map={map} bumpMap={map} bumpScale={0.6} roughness={0.95} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.386, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.06, 0.86, 1]} castShadow>
        <torusGeometry args={[0.04, 0.009, 10, 28]} />
        <meshStandardMaterial color="#7a4a1c" roughness={0.9} />
      </mesh>
    </group>
  );
}
