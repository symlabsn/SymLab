// Carton ondulé brun, papier imprimé de l'emballage et arachides grillées.
import * as THREE from 'three';
import { fbm2, perlin2 } from '../svt3d/bruit';
import { fabriquer } from '../svt3d/textures';

/** Carton kraft : fibres, cannelures légères, petites taches. */
export function kraft() {
  return fabriquer(
    'kraft',
    (u, v, o) => {
      const f = fbm2(u * 12, v * 12, { periode: 12, octaves: 4 });
      const fibres = perlin2(u * 160, v * 24, 160, 24);
      const cannelure = Math.sin(u * Math.PI * 2 * 40);
      const l = 0.94 + f * 0.06 + fibres * 0.05;
      o.c = [0.82 * l, 0.66 * l, 0.46 * l];
      o.h = 0.5 + cannelure * 0.12 + fibres * 0.15;
      o.r = 0.9;
    },
    { relief: 1.1 },
  );
}

const cache = new Map();
/** Carrés de 1 cm : coordonnées de texture en centimètres. */
export function carreaux() {
  if (cache.has('carreaux')) return cache.get('carreaux');
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(6,60,54,0.75)';
  x.lineWidth = 7;
  x.strokeRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  cache.set('carreaux', t);
  return t;
}

/** Tapis de coupe quadrillé au centimètre, aux dimensions de la feuille de carton. */
export function tapis(l, h) {
  if (cache.has('tapis')) return cache.get('tapis');
  const u = 46;
  const c = document.createElement('canvas');
  c.width = l * u;
  c.height = h * u;
  const x = c.getContext('2d');
  x.fillStyle = '#1f6b57';
  x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i <= l; i++) {
    x.strokeStyle = i % 5 ? 'rgba(220,245,235,0.28)' : 'rgba(235,250,244,0.75)';
    x.lineWidth = i % 5 ? 2 : 3.5;
    x.beginPath();
    x.moveTo(i * u, 0);
    x.lineTo(i * u, c.height);
    if (i <= h) {
      x.moveTo(0, i * u);
      x.lineTo(c.width, i * u);
    }
    x.stroke();
  }
  x.fillStyle = 'rgba(240,252,247,0.9)';
  x.font = `600 ${u * 0.55}px system-ui, sans-serif`;
  for (let i = 5; i < l; i += 5) x.fillText(String(i), i * u + 5, c.height - 8);
  for (let i = 5; i < h; i += 5) x.fillText(String(i), 6, c.height - i * u - 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set('tapis', t);
  return t;
}

/** Étiquette imprimée sur la face avant de la boîte (dimensions en cm). */
export function imprimer(a, h, lignes) {
  const u = 64;
  const c = document.createElement('canvas');
  c.width = Math.round(a * u);
  c.height = Math.round(h * u);
  const x = c.getContext('2d');
  const [L, H] = [c.width, c.height];
  x.fillStyle = '#fff4dc';
  x.fillRect(0, 0, L, H);
  x.fillStyle = '#b3261e';
  x.fillRect(0, 0, L, H * 0.36);
  x.fillStyle = '#f2b632';
  x.fillRect(0, H * 0.36, L, H * 0.035);
  x.fillStyle = '#17823b';
  x.fillRect(0, H * 0.9, L, H * 0.1);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const ecrire = (t, y, taille, couleur, graisse = 800) => {
    let s = taille;
    x.font = `${graisse} ${s}px system-ui, sans-serif`;
    const w = x.measureText(t).width;
    if (w > L * 0.88) s *= (L * 0.88) / w;
    x.font = `${graisse} ${s}px system-ui, sans-serif`;
    x.fillStyle = couleur;
    x.fillText(t, L / 2, y);
  };
  ecrire('ARACHIDES', H * 0.15, H * 0.16, '#fff8e6');
  ecrire('grillées', H * 0.28, H * 0.09, '#ffe2a0', 600);
  // Une gousse d'arachide.
  x.save();
  x.translate(L / 2, H * 0.53);
  const g = Math.min(L * 0.2, H * 0.12);
  x.fillStyle = '#c98f4a';
  x.strokeStyle = '#7d5225';
  x.lineWidth = g * 0.08;
  x.beginPath();
  x.ellipse(-g * 0.62, 0, g * 0.72, g * 0.52, 0, 0.62, Math.PI * 2 - 0.62);
  x.ellipse(g * 0.62, 0, g * 0.78, g * 0.56, 0, Math.PI + 0.62, Math.PI * 3 - 0.62);
  x.closePath();
  x.fill();
  x.stroke();
  x.restore();
  ecrire(lignes[0], H * 0.71, H * 0.1, '#5a2d0c');
  ecrire(lignes[1], H * 0.82, H * 0.075, '#5a2d0c', 600);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Graine d'arachide : ovoïde un peu pincé, 1,4 cm de long (géométrie en cm). */
export function graine() {
  if (cache.has('graine')) return cache.get('graine');
  const g = new THREE.SphereGeometry(0.45, 12, 9);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 0.45;
    const k = 1 - 0.13 * Math.exp(-((y * 2.6) ** 2)) - 0.08 * y;
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * 1.5, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  cache.set('graine', g);
  return g;
}
