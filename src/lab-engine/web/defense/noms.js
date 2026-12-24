// Matériel de l'atelier « Les gardiens du corps » : noms affichés, sélection, couleurs, place des cellules dans chaque case.
import { PATIENTS } from '@/lab-engine/models/defense/modele';

export const NOMS = {
  'torse-defenses': 'Corps transparent',
  'modeles-leucocytes': 'Modèles de globules blancs',
  'microscope-comptage': 'Microscope',
  'lame-comptage': 'Lame gravée de dix cases',
  'souris-greffe': 'Souris de laboratoire',
  'moelle-greffe': 'Cellules de moelle rouge',
  'microbe-affaibli': 'Microbes affaiblis',
  'ganglion-geant': 'Ganglion coupé en deux',
  'pied-coulisse': 'Pied à coulisse',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const COULEUR = { B: '#3f8fe8', T: '#ef8a34', phagocyte: '#b57be8', microbe: '#f2b01e', lymphe: '#8ec46c', primaire: '#b3261e', secondaire: '#2f7d32' };
export const TYPE = { B: 'lymphocyte', T: 'lymphocyte', phagocyte: 'polynucleaire' };

const alea = (n) => { let t = n | 0; return () => { t = (t + 0x6d2b79f5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
const memo = new Map();
/** Cellules de la case `i` d'un patient : { x, y } entre 0 et 1, type, taille, angle. Aucune ne se recouvre. */
export function cellulesCase(patient, i) {
  const cle = `${patient}${i}`; if (memo.has(cle)) return memo.get(cle);
  const [l, p] = PATIENTS[patient].cases[i]; const r = alea(97 * (i + 1) + patient.charCodeAt(0) * 31 + patient.length);
  const types = [...Array(l).fill('lymphocyte'), ...Array.from({ length: p }, (_, k) => (k % 6 === 4 ? 'monocyte' : 'polynucleaire'))]; const out = [];
  for (const type of types) out.push({ x: 0.1 + 0.8 * r(), y: 0.1 + 0.8 * r(), type, t: { lymphocyte: 0.92, monocyte: 1.12, polynucleaire: 1 }[type] * (0.95 + 0.1 * r()), a: r() * 6.283, g: Math.floor(r() * 1e6) });
  // Les cellules trop proches se repoussent, sans sortir de la case.
  const tenir = (v) => Math.min(0.9, Math.max(0.1, v));
  for (let e = 0; e < 400; e++) for (let a = 0; a < out.length; a++) for (let b = a + 1; b < out.length; b++) { const [p1, p2] = [out[a], out[b]]; const dx = p2.x - p1.x || 1e-3; const dy = p2.y - p1.y; const d = Math.hypot(dx, dy); if (d < 0.19) { const k = (0.19 - d) / (2.5 * d); p1.x = tenir(p1.x - dx * k); p1.y = tenir(p1.y - dy * k); p2.x = tenir(p2.x + dx * k); p2.y = tenir(p2.y + dy * k); } }
  memo.set(cle, out); return out;
}
const TAU = Math.PI * 2;
/** Lobes du noyau d'un polynucléaire, dans un cercle de rayon 1. */
export const LOBES = [[-0.42, -0.16, 0.3], [0, -0.42, 0.29], [0.42, -0.06, 0.3], [0.1, 0.38, 0.29]];
/** Globule blanc coloré, vu au microscope : cytoplasme pâle, noyau violet. */
export function peindreGlobule(g, { type, a, g: graine }, x, y, R) {
  const r = alea(graine); g.save(); g.translate(x, y); g.rotate(a);
  const lisere = (k, n, d) => { g.beginPath(); for (let i = 0; i <= n; i++) { const q = k * (1 + d * Math.sin(i * 2.4 + graine)); const w = (i / n) * TAU; if (i) g.lineTo(Math.cos(w) * q, Math.sin(w) * q); else g.moveTo(q, 0); } g.closePath(); };
  const fond = g.createRadialGradient(-R * 0.2, -R * 0.2, R * 0.1, 0, 0, R); const [c1, c2] = type === 'lymphocyte' ? ['#dfe9fb', '#a9c3ec'] : type === 'monocyte' ? ['#e6e4f2', '#bdb9da'] : ['#fbeef0', '#ecc6d2']; fond.addColorStop(0, c1); fond.addColorStop(1, c2);
  g.shadowColor = 'rgba(40,20,70,.28)'; g.shadowBlur = R * 0.25; lisere(R, 40, 0.02); g.fillStyle = fond; g.fill(); g.shadowBlur = 0; g.lineWidth = R * 0.045; g.strokeStyle = 'rgba(90,70,130,.55)'; g.stroke();
  if (type === 'polynucleaire') for (let i = 0; i < 46; i++) { const [w, q] = [r() * TAU, Math.sqrt(r()) * R * 0.9]; g.fillStyle = i % 3 ? 'rgba(200,110,150,.5)' : 'rgba(140,90,170,.45)'; g.beginPath(); g.arc(Math.cos(w) * q, Math.sin(w) * q, R * 0.026, 0, TAU); g.fill(); }
  const n = g.createRadialGradient(-R * 0.15, -R * 0.2, 0, 0, 0, R * 0.95); n.addColorStop(0, '#8a55c4'); n.addColorStop(1, '#4b2488'); g.fillStyle = g.strokeStyle = n; g.lineCap = 'round';
  if (type === 'lymphocyte') { g.beginPath(); g.ellipse(R * 0.05, 0, R * 0.8, R * 0.76, 0, 0, TAU); g.fill(); }
  else if (type === 'monocyte') { g.lineWidth = R * 0.62; g.beginPath(); g.arc(0, R * 0.12, R * 0.4, Math.PI * 0.95, Math.PI * 2.05); g.stroke(); }
  else { g.lineWidth = R * 0.12; g.beginPath(); LOBES.forEach(([u, v], i) => (i ? g.lineTo(u * R, v * R) : g.moveTo(u * R, v * R))); g.stroke(); for (const [u, v, q] of LOBES) { g.beginPath(); g.ellipse(u * R, v * R, q * R * 1.05, q * R * 0.92, u * 2, 0, TAU); g.fill(); } }
  for (let i = 0; i < 12; i++) { const [w, q] = [r() * TAU, Math.sqrt(r()) * R * 0.5]; g.fillStyle = 'rgba(255,255,255,.1)'; if (type !== 'polynucleaire') { g.beginPath(); g.arc(Math.cos(w) * q, Math.sin(w) * q, R * 0.09, 0, TAU); g.fill(); } }
  g.restore();
}
export const COURT_PATIENT = Object.fromEntries(Object.entries(PATIENTS).map(([k, p]) => [k, p.nom]));

// ——— Ganglion : contour en haricot, repère de la coupe (rayon ≈ 1), hile à droite
export const bord = (a) => { const b = Math.atan2(Math.sin(a), Math.cos(a)); return 1.02 * (1 - 0.36 * Math.exp(-((b / 0.4) ** 2))) * (1 + 0.03 * Math.sin(3 * a + 1)); };
export const surCoupe = (a, k) => { const R = bord(a) * k; return [Math.cos(a) * R * 0.94, Math.sin(a) * R * 1.12]; };
/** Centres des zones des lymphocytes B (follicules). */
export const FOLLICULES = Array.from({ length: 9 }, (_, i) => { const a = 0.86 + (i / 8) * (Math.PI * 2 - 1.72); return [...surCoupe(a, 0.755), 0.15 + 0.016 * Math.sin(i * 2.3), a]; });
export const ARRIVEES = [1.35, 2.15, 2.95, 3.75, 4.6];
export function partieEn(x, y) {
  const a = Math.atan2(y / 1.12, x / 0.94); const k = Math.hypot(x / 0.94, y / 1.12) / bord(a);
  if (k > 0.965) return 'capsule'; if (k > 0.9) return 'macrophages';
  if (FOLLICULES.some(([u, v, r]) => Math.hypot(x - u, y - v) < r * 1.08)) return 'follicules';
  return Math.abs(a) < 0.75 && k > 0.15 ? 'macrophages' : 'zoneT';
}
