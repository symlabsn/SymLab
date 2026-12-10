// Textures dessinées dans un canvas (aucune image ni police téléchargée) : face avant du
// générateur, face du multimètre, étiquette de la pile. Redessinées quand la valeur change.
import * as THREE from 'three';
import { nomCalibre } from './geometrie';

export function creerTexture(largeur, hauteur) {
  const canvas = document.createElement('canvas');
  canvas.width = largeur;
  canvas.height = hauteur;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return { canvas, texture };
}

const POLICE = '"Lato", "Segoe UI", Arial, sans-serif';
const CHIFFRES = '"DejaVu Sans Mono", "Menlo", "Consolas", monospace';

function rond(ctx, x, y, l, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + l, y, x + l, y + h, r);
  ctx.arcTo(x + l, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + l, y, r);
  ctx.closePath();
}

/** Face avant du générateur (512 × 266 px pour 1,56 × 0,81 dm). */
export function dessinerGenerateur({ canvas, texture }, { E, mode, verrouille }) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#dfe6ee';
  ctx.fillRect(0, 0, 512, 266);
  ctx.fillStyle = '#1346a8';
  ctx.fillRect(0, 0, 512, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 19px ${POLICE}`;
  ctx.fillText('Alimentation ⎓ 0–12 V · 1 A', 16, 24);
  rond(ctx, 22, 52, 236, 104, 10);
  ctx.fillStyle = '#0d2a22';
  ctx.fill();
  ctx.fillStyle = '#7df0c8';
  ctx.font = `700 64px ${CHIFFRES}`;
  ctx.textAlign = 'right';
  ctx.fillText((E ?? 0).toFixed(1).padStart(4, '0'), 214, 130);
  ctx.font = `700 28px ${POLICE}`;
  ctx.fillText('V', 248, 130);
  ctx.textAlign = 'left';
  ctx.font = `700 17px ${POLICE}`;
  ctx.fillStyle = mode === 'CC' ? '#ff5a4f' : '#5fd18b';
  ctx.beginPath();
  ctx.arc(36, 186, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0d1b33';
  ctx.fillText(mode === 'CC' ? 'CC : courant limité à 1 A' : 'CV : tension réglée', 54, 192);
  if (verrouille) {
    ctx.fillStyle = '#8a5706';
    ctx.fillText('Bouton bloqué (défi)', 54, 222);
  }
  ctx.fillStyle = '#0d1b33';
  ctx.font = `700 15px ${POLICE}`;
  ctx.fillText('TENSION', 356, 30 + 22);
  ctx.font = `800 34px ${POLICE}`;
  ctx.fillStyle = '#d6332b';
  ctx.fillText('+', 316, 178);
  ctx.fillStyle = '#1d2430';
  ctx.fillText('−', 442, 178);
  texture.needsUpdate = true;
}

const ANGLES = { OFF: -Math.PI / 2, V: -Math.PI / 6, A: Math.PI / 6, OHM: Math.PI };

export const angleSelecteur = (mode) => ANGLES[mode ?? 'OFF'];


/** Face du multimètre (256 × 415 px pour 0,74 × 1,2 dm). */
export function dessinerMultimetre({ canvas, texture }, { etiquette, mode, calibre, lecture, fusibleFondu }) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#2b3038';
  ctx.fillRect(0, 0, 256, 415);
  ctx.fillStyle = '#f5b000';
  ctx.font = `800 16px ${POLICE}`;
  ctx.fillText(`MULTIMÈTRE ${etiquette}`, 16, 24);
  rond(ctx, 16, 34, 224, 92, 8);
  ctx.fillStyle = mode === 'OFF' ? '#77867c' : '#b9d5b3';
  ctx.fill();
  if (mode !== 'OFF') {
    ctx.fillStyle = '#16221a';
    ctx.font = `700 13px ${POLICE}`;
    ctx.fillText(`${mode === 'OHM' ? 'Ω' : `${mode}⎓`}  ${nomCalibre(mode, calibre)}`, 26, 52);
    const texte = lecture?.texte ?? '';
    ctx.font = `700 50px ${CHIFFRES}`;
    ctx.textAlign = lecture?.depassement ? 'left' : 'right';
    ctx.fillText(texte, lecture?.depassement ? 34 : 196, 110);
    ctx.textAlign = 'left';
    ctx.font = `700 20px ${POLICE}`;
    ctx.fillText(lecture?.unite ?? '', 200, 110);
  }
  // Sélecteur
  const cx = 128;
  const cy = 232;
  ctx.strokeStyle = '#8f99a6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 76, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 19px ${POLICE}`;
  ctx.textAlign = 'center';
  const etiquettes = { OFF: 'OFF', V: 'V⎓', A: 'A⎓', OHM: 'Ω' };
  for (const [m, a] of Object.entries(ANGLES)) {
    ctx.fillStyle = m === mode ? '#f5b000' : '#ffffff';
    ctx.fillText(etiquettes[m], cx + Math.cos(a) * 98, cy + Math.sin(a) * 98 + 7);
  }
  // Douilles
  const douilles = [
    ['A', 52, '#d6332b'],
    ['COM', 128, '#ffffff'],
    ['VΩ', 204, '#d6332b'],
  ];
  ctx.font = `800 17px ${POLICE}`;
  for (const [nom, x, c] of douilles) {
    ctx.fillStyle = c;
    ctx.fillText(nom, x, 322);
    ctx.strokeStyle = c;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, 357, 19, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.textAlign = 'left';
  if (fusibleFondu) {
    ctx.fillStyle = '#ff5a4f';
    ctx.font = `800 14px ${POLICE}`;
    ctx.fillText('FUSIBLE FONDU', 16, 404);
  } else {
    ctx.fillStyle = '#8f99a6';
    ctx.font = `600 12px ${POLICE}`;
    ctx.fillText('A : fusible 200 mA (calibres mA)', 16, 404);
  }
  texture.needsUpdate = true;
}

/** Étiquette de la pile plate (256 × 272 px). */
export function dessinerPile({ canvas, texture }) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f2b51d';
  ctx.fillRect(0, 0, 256, 272);
  ctx.fillStyle = '#1b1b1b';
  ctx.fillRect(0, 170, 256, 102);
  ctx.fillStyle = '#1b1b1b';
  ctx.font = `800 64px ${POLICE}`;
  ctx.fillText('4,5 V', 40, 110);
  ctx.fillStyle = '#f2b51d';
  ctx.font = `700 22px ${POLICE}`;
  ctx.fillText('PILE PLATE', 60, 230);
  texture.needsUpdate = true;
}
