// Chargement des animaux sculptés (public/modeles/animaux/<nom>.bin, voir
// scripts/sculpture/generer.mjs) : décompression meshoptimizer, géométrie three.js avec couleurs
// (robe et occlusion ambiante) et poids de peau, rattachée au squelette d'animation par le nom des os.
import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const cache = new Map();

export function chargerSculpture(nom) {
  if (!cache.has(nom)) {
    const p = fetch(`/modeles/animaux/${nom}.bin`)
      .then((r) => {
        if (!r.ok) throw new Error(`modèle ${nom} : ${r.status}`);
        return r.arrayBuffer();
      })
      .then(decoder);
    p.catch(() => cache.delete(nom));
    cache.set(nom, p);
  }
  return cache.get(nom);
}

/** Animal sculpté prêt, ou null pendant le chargement (ou sans nom) ; `erreur` : introuvable. */
export function useSculpture(nom) {
  const [etat, setEtat] = useState({ donnees: null, erreur: false });
  useEffect(() => {
    if (!nom) return undefined;
    let vivant = true;
    chargerSculpture(nom).then(
      (donnees) => vivant && setEtat({ donnees, erreur: false, nom }),
      () => vivant && setEtat({ donnees: null, erreur: true }),
    );
    return () => {
      vivant = false;
    };
  }, [nom]);
  return etat;
}

async function decoder(buf) {
  await MeshoptDecoder.ready;
  const dv = new DataView(buf);
  const magie = String.fromCharCode(...new Uint8Array(buf, 0, 4));
  if (magie !== 'SYMA') throw new Error('format de modèle inconnu');
  const lj = dv.getUint32(8, true);
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 12, lj)));
  let o = 12 + lj + ((4 - (lj % 4)) % 4);
  const flux = () => {
    const l = dv.getUint32(o, true);
    const f = new Uint8Array(buf, o + 4, l);
    o += 4 + l + ((4 - (l % 4)) % 4);
    return f;
  };
  const { n, ni, min, max } = h;
  const lire = (taille) => {
    const t = new Uint8Array(n * taille);
    MeshoptDecoder.decodeVertexBuffer(t, n, taille, flux());
    return t;
  };
  const qp = new Uint16Array(lire(8).buffer);
  const qn = new Int8Array(lire(4).buffer);
  const qc = lire(4);
  const si = lire(4);
  const qw = lire(4);
  const idx = new Uint32Array(ni);
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(idx.buffer), ni, 4, flux());

  const pos = new Float32Array(n * 3);
  const nor = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const ao = new Float32Array(n);
  const sw = new Float32Array(n * 4);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    for (let q = 0; q < 3; q++) {
      pos[i * 3 + q] = min[q] + (qp[i * 4 + q] / 65535) * (max[q] - min[q]);
      nor[i * 3 + q] = qn[i * 4 + q] / 127;
    }
    ao[i] = qc[i * 4 + 3] / 255;
    c.setRGB(qc[i * 4] / 255, qc[i * 4 + 1] / 255, qc[i * 4 + 2] / 255, THREE.SRGBColorSpace);
    const f = 0.3 + 0.7 * ao[i];
    col[i * 3] = c.r * f;
    col[i * 3 + 1] = c.g * f;
    col[i * 3 + 2] = c.b * f;
    for (let q = 0; q < 4; q++) sw[i * 4 + q] = qw[i * 4 + q] / 255;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  geo.setIndex(new THREE.BufferAttribute(n < 65536 ? Uint16Array.from(idx) : idx, 1));
  geo.computeBoundingSphere();
  return { geo, si, os: h.os, ao, base: qc, pieces: h.pieces ?? null };
}

/**
 * Géométrie rattachée à un squelette : `indexOs(nom)` donne l'indice de l'os dans le squelette.
 * La géométrie décodée reste partagée (plusieurs animaux identiques).
 */
export function lierOs({ geo, si, os }, indexOs) {
  const g = new THREE.BufferGeometry();
  for (const k of Object.keys(geo.attributes)) g.setAttribute(k, geo.attributes[k]);
  g.setIndex(geo.index);
  const table = os.map((nom) => {
    const i = indexOs(nom);
    if (i < 0) throw new Error(`os absent du squelette : ${nom}`);
    return i;
  });
  const s = new Uint16Array(si.length);
  for (let i = 0; i < si.length; i++) s[i] = table[si[i]];
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(s, 4));
  g.boundingSphere = geo.boundingSphere;
  return g;
}

/**
 * Recolore une géométrie sculptée : `f(x, y, z, base, i)` reçoit la couleur cuite du fichier
 * (sRGB 0..1, blanc = poil à teinter) et renvoie une THREE.Color (espace de travail linéaire) ;
 * l'occlusion ambiante du fichier est réappliquée.
 */
export function recolorer(g, { base, ao }, f) {
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const b = [0, 0, 0];
  for (let i = 0; i < p.count; i++) {
    b[0] = base[i * 4] / 255;
    b[1] = base[i * 4 + 1] / 255;
    b[2] = base[i * 4 + 2] / 255;
    const c = f(p.getX(i), p.getY(i), p.getZ(i), b, i);
    const k = 0.3 + 0.7 * ao[i];
    col[i * 3] = c.r * k;
    col[i * 3 + 1] = c.g * k;
    col[i * 3 + 2] = c.b * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/**
 * Sépare les triangles en deux groupes selon une fonction de poids par sommet (ex. part des os
 * des membres) : groupe 0 si la moyenne est < 0,5, groupe 1 sinon. Réordonne l'index.
 */
export function grouper(g, poids) {
  const idx = g.index.array;
  const a = [];
  const b = [];
  for (let t = 0; t < idx.length; t += 3) {
    const m = (poids(idx[t]) + poids(idx[t + 1]) + poids(idx[t + 2])) / 3;
    (m < 0.5 ? a : b).push(idx[t], idx[t + 1], idx[t + 2]);
  }
  const Ctor = idx.constructor;
  const nouvel = new Ctor(idx.length);
  nouvel.set(a, 0);
  nouvel.set(b, a.length);
  g.setIndex(new THREE.BufferAttribute(nouvel, 1));
  g.clearGroups();
  g.addGroup(0, a.length, 0);
  g.addGroup(a.length, b.length, 1);
  return { corps: a.length, membres: b.length };
}
