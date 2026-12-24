// Carreaux de ciment décorés, dessinés sur une toile : grand carré bleu, bande verte, petit ocre.
import * as THREE from 'three';

const cache = {};
function toile(l, h, dessin) {
  const c = document.createElement('canvas');
  c.width = l;
  c.height = h;
  const x = c.getContext('2d');
  dessin(x, l, h);
  // Grain du ciment.
  const im = x.getImageData(0, 0, l, h);
  for (let i = 0; i < im.data.length; i += 4) {
    const g = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    for (let k = 0; k < 3; k++) im.data[i + k] = Math.max(0, Math.min(255, im.data[i + k] + g * 9));
  }
  x.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const petale = (x, cx, cy, r, a, l, coul) => {
  x.save();
  x.translate(cx, cy);
  x.rotate(a);
  x.beginPath();
  x.moveTo(0, 0);
  x.quadraticCurveTo(l, -r * 0.55, 0, -r);
  x.quadraticCurveTo(-l, -r * 0.55, 0, 0);
  x.fillStyle = coul;
  x.fill();
  x.restore();
};
const DESSINS = {
  x2: [512, 512, (x, l) => {
    x.fillStyle = '#efe6d0';
    x.fillRect(0, 0, l, l);
    x.strokeStyle = '#1f4f8f';
    x.lineWidth = 22;
    x.strokeRect(20, 20, l - 40, l - 40);
    x.lineWidth = 5;
    x.strokeRect(46, 46, l - 92, l - 92);
    const c = l / 2;
    for (let i = 0; i < 16; i++) petale(x, c, c, 190, (i * Math.PI) / 8, 26, i % 2 ? '#2f74b8' : '#1f4f8f');
    for (let i = 0; i < 8; i++) petale(x, c, c, 110, (i * Math.PI) / 4 + 0.2, 22, '#e2a33a');
    for (const [a, b] of [[70, 70], [l - 70, 70], [70, l - 70], [l - 70, l - 70]]) for (let i = 0; i < 6; i++) petale(x, a, b, 46, (i * Math.PI) / 3, 14, '#b4442f');
    x.beginPath();
    x.arc(c, c, 24, 0, 7);
    x.fillStyle = '#b4442f';
    x.fill();
  }],
  x: [128, 640, (x, l, h) => {
    x.fillStyle = '#e9ecd6';
    x.fillRect(0, 0, l, h);
    x.strokeStyle = '#2b6b46';
    x.lineWidth = 12;
    x.strokeRect(8, 8, l - 16, h - 16);
    x.lineWidth = 7;
    // Une seule tresse sur toute la longueur : aucune division visible.
    for (const s of [1, -1]) {
      x.beginPath();
      for (let y = 26; y <= h - 26; y += 4) x.lineTo(l / 2 + s * 24 * Math.sin(((y - 26) / (h - 52)) * Math.PI * 3), y);
      x.strokeStyle = s > 0 ? '#2b6b46' : '#7fae5a';
      x.stroke();
    }
  }],
  1: [128, 128, (x, l) => {
    x.fillStyle = '#f0d9a8';
    x.fillRect(0, 0, l, l);
    x.strokeStyle = '#a8521f';
    x.lineWidth = 10;
    x.strokeRect(8, 8, l - 16, l - 16);
    for (let i = 0; i < 8; i++) petale(x, l / 2, l / 2, 42, (i * Math.PI) / 4, 11, i % 2 ? '#d9822b' : '#a8521f');
  }],
};
export const matCarreau = (genre) => (cache[genre] ??= new THREE.MeshPhysicalMaterial({ map: toile(...DESSINS[genre]), roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 }));
export const matTranche = () => (cache.tranche ??= new THREE.MeshStandardMaterial({ color: '#b9ad97', roughness: 0.95 }));
export const matRetire = () =>
  (cache.retire ??= (() => {
    const t = toile(64, 64, (x) => {
      x.fillStyle = '#d8362a';
      x.fillRect(0, 0, 64, 64);
      x.strokeStyle = '#ffd9d2';
      x.lineWidth = 9;
      for (let i = -64; i < 128; i += 32) {
        x.beginPath();
        x.moveTo(i, 64);
        x.lineTo(i + 64, 0);
        x.stroke();
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: t, transparent: true, opacity: 0.86, roughness: 0.6 });
  })());

const geos = new Map();
/** Dalle de l × h (cases), dessus à y = 0 ; le motif suit la plus grande longueur. */
export function geoDalle(l, h, U, ep = 0.09, repete = false) {
  const k = `${l}|${h}|${U}|${ep}|${repete}`;
  if (geos.has(k)) return geos.get(k);
  const j = 0.018;
  const g = new THREE.BoxGeometry(l * U - j, ep, h * U - j);
  g.translate(0, -ep / 2, 0);
  const uv = g.attributes.uv;
  if (l > h && !repete) for (let i = 8; i < 12; i++) uv.setXY(i, uv.getY(i), uv.getX(i));
  if (repete) for (let i = 8; i < 12; i++) uv.setXY(i, uv.getX(i) * l, uv.getY(i) * h);
  geos.set(k, g);
  return g;
}
