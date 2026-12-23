/** Tissus imprimés (wax) dessinés sur canvas : un motif original, une teinte par pièce. */
import * as THREE from 'three';

const TEINTES = { bleu: ['#173a86', '#f3b229', '#f7f3e6'], rouge: ['#b3261e', '#f6c945', '#fff7e8'], vert: ['#14663a', '#f2a93b', '#f5f1de'], orange: ['#d9641a', '#123a6b', '#fff3da'] };
const cache = {};
export function wax(teinte = 'bleu') {
  return (cache[teinte] ??= (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    const [fond, motif, clair] = TEINTES[teinte];
    x.fillStyle = fond;
    x.fillRect(0, 0, 256, 256);
    const rosace = (cx, cy, r) => {
      for (let i = 0; i < 12; i++) {
        x.save();
        x.translate(cx, cy);
        x.rotate((i * Math.PI) / 6);
        x.fillStyle = i % 2 ? motif : clair;
        x.beginPath();
        x.ellipse(0, -r * 0.68, r * 0.13, r * 0.3, 0, 0, 7);
        x.fill();
        x.restore();
      }
      [[0.34, motif], [0.24, fond], [0.13, clair]].forEach(([k, t]) => {
        x.fillStyle = t;
        x.beginPath();
        x.arc(cx, cy, r * k, 0, 7);
        x.fill();
      });
      x.strokeStyle = clair;
      x.lineWidth = 2;
      x.beginPath();
      x.arc(cx, cy, r * 1.04, 0, 7);
      x.stroke();
    };
    [[128, 128], [0, 0], [256, 0], [0, 256], [256, 256]].forEach(([a, b]) => rosace(a, b, 74));
    x.fillStyle = motif;
    for (let i = 0; i < 16; i++) for (const [a, b] of [[128, i * 16 + 8], [i * 16 + 8, 128]]) if (Math.hypot(a - 128, b - 128) > 84) x.fillRect(a - 2, b - 2, 4, 4);
    // Trame du tissu.
    x.globalAlpha = 0.07;
    x.fillStyle = '#000';
    for (let i = 0; i < 256; i += 3) x.fillRect(i, 0, 1, 256);
    for (let i = 0; i < 256; i += 3) x.fillRect(0, i, 256, 1);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  })());
}
const mats = {};
export const matTissu = (teinte) => (mats[teinte] ??= new THREE.MeshStandardMaterial({ map: wax(teinte), roughness: 0.92, side: THREE.DoubleSide }));
export const COULEUR_TISSU = Object.fromEntries(Object.entries(TEINTES).map(([k, v]) => [k, v[0]]));
