// Matériel de l'atelier « Le bon sang pour le bon malade » : noms affichés, sélection, couleurs, dessin des gouttes.
import { MALADES, POCHES } from '@/lab-engine/models/groupes/modele';
import { alea } from '../svt3d/bruit';

export const NOMS = {
  'plaque-porcelaine': 'Plaque à vingt-cinq godets',
  'sangs-savants': 'Sang des cinq savants',
  'microscope-laiton': 'Microscope en laiton',
  'hematie-geante': 'Globule rouge géant',
  'anticorps-abo': 'Antigènes et anticorps',
  'serums-tests': 'Sérums tests',
  'carte-test': 'Carte de test',
  'poches-sang': 'Poches de globules rouges',
  'mannequin-perfuse': 'Mannequin d’entraînement',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
/** Couleur de chaque groupe, sur les étiquettes. */
export const COULEUR = { A: '#1f62d6', B: '#d2620f', AB: '#7a4bb0', O: '#3d7a45' };
export const FLACON = { A: ['#2f76e0', '#1b4fae'], B: ['#f3c62f', '#c79307'], D: ['#eef4f7', '#5b6b80'], T: ['#eef4f7', '#aeb9c6'] };
export const GROUPES_CYCLE = ['A', 'B', 'AB', 'O'];
export const suivant = (g) => GROUPES_CYCLE[(GROUPES_CYCLE.indexOf(g) + 1) % 4];
export const pocheSuivante = (p) => POCHES[(POCHES.indexOf(p) + 1) % POCHES.length];
export const nomDe = (r) => MALADES[r].nom;
/**
 * Goutte de sang vue de dessus : rouge uniforme (`k` = 0), ou amas rouges dans un liquide clair (`k` = 1).
 * Couleur du sérum ajouté : `teinte`.
 */
export function peindreGoutte(g, X, Y, R, k, graine, teinte = null) {
  const r = alea(graine); g.save(); g.beginPath();
  for (let i = 0; i <= 48; i++) { const a = (i / 48) * 6.2832; const q = R * (1 + 0.035 * Math.sin(a * 3 + graine) + 0.02 * Math.sin(a * 5 + graine * 2)); if (i) g.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); else g.moveTo(X + q, Y); }
  g.closePath(); const m = (a, b, t) => a + (b - a) * t; const f = g.createRadialGradient(X - R * 0.2, Y - R * 0.25, R * 0.1, X, Y, R);
  f.addColorStop(0, `rgb(${m(206, 246, k)},${m(40, 214, k)},${m(38, 196, k)})`); f.addColorStop(0.86, `rgb(${m(172, 236, k)},${m(22, 184, k)},${m(24, 164, k)})`); f.addColorStop(1, `rgb(${m(120, 200, k)},${m(12, 120, k)},${m(16, 104, k)})`); g.fillStyle = f; g.fill(); g.clip();
  if (teinte && k < 1) { g.globalAlpha = 0.16; g.fillStyle = teinte; g.fillRect(X - R, Y - R, 2 * R, 2 * R); g.globalAlpha = 1; }
  if (k > 0.02) { g.globalAlpha = Math.min(1, k * 1.6); for (let i = 0; i < 30; i++) { const d = Math.sqrt(r()) * R * 0.86; const a = r() * 6.283; const s = R * (0.05 + 0.11 * r()) * (0.4 + 0.6 * k); const [x, y] = [X + Math.cos(a) * d, Y + Math.sin(a) * d]; g.fillStyle = i % 3 ? '#a8161b' : '#8a0f14'; for (let j = 0; j < 7; j++) { g.beginPath(); g.arc(x + (r() - 0.5) * s * 1.9, y + (r() - 0.5) * s * 1.9, s * (0.35 + 0.4 * r()), 0, 7); g.fill(); } } g.globalAlpha = 1; }
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(X - R * 0.35, Y - R * 0.45, R * 0.28, R * 0.12, -0.5, 0, 7); g.fill(); g.restore();
}
