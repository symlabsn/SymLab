// Matériel de l'atelier « Lire l'âge des roches » : noms affichés, sélection, couleurs, et forme du bloc à chaque instant.
import { COUPES } from '@/lab-engine/models/chronologie/modele';
import { fbm2 } from '../svt3d/bruit';

export const NOMS = {
  'bloc-coupe': 'Bloc de terrain',
  'rail-evenements': 'Rail des événements',
  'falaises-fossiles': 'Falaises',
  'table-fossiles': 'Fossile trouvé',
  'cuve-atomes': 'Cuve d’atomes',
  'compteur-atomes': 'Compteur',
  'echantillons-dater': 'Échantillons à dater',
  'corde-temps': 'Corde du temps',
  'piquets-temps': 'Piquets',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const ROCHE_COULEUR = { argile: '#8f9a93', calcaire: '#e3d6b4', gres: '#cf9a5b', ardoise: '#53627a', granite: '#d9a58e', basalte: '#4c4f55' };
export const TYPE_COULEUR = { depot: '#a8742a', faille: '#d5401e', erosion: '#1f9aa8', pli: '#7a4fc0', intrusion: '#c4567a', filon: '#3d4450' };
export const TYPE_NOM = { depot: 'couche', faille: 'faille', erosion: 'érosion', pli: 'plis', intrusion: 'granite', filon: 'filon' };
export const FOSSILE_COULEUR = { trilobite: '#b05a2c', mesosaure: '#6b8f3a', ammonite: '#2f6fd0', nummulite: '#9a4fb8', coquille: '#d99a1f', coelacanthe: '#4a7f94' };
export const ERE_COULEUR = { precambrien: '#e08a8f', paleozoique: '#8fb98a', mesozoique: '#5fb3cf', cenozoique: '#f2cf4a' };

// ——— Forme du bloc : 1 unité = 100 m environ
export const BLOC = { x0: -2.4, x1: 2.4, z: 0.95, mer: 2.12 };
const PENTE = 0.42; // la faille penche : elle avance de 0,42 pour 1 en hauteur
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doux = (x) => { const t = borne(x); return t * t * (3 - 2 * t); };
/** Couches [id, base, sommet], surface d'érosion, faille, plis, dôme de granite, filon de chaque coupe. */
export const FORMES = {
  falaise: { couches: [['A', -0.6, 0.55], ['B', 0.55, 1.0], ['C', 1.0, 1.6]], E: 1.2, dessus: 0.5, faille: { x: 0.95, rejet: 0.36 } },
  granite: { couches: [['A', -0.6, 0.5], ['B', 0.5, 0.9], ['C', 0.9, 1.6]], E: 1.2, dessus: 0.48, faille: { x: 1.72, rejet: 0.3 }, dome: { x: -0.7, l: 1.02, h: 1.42, cuit: 0.13 } },
  plis: { couches: [['A', -1.2, 0.55], ['B', 0.55, 0.95], ['C', 0.95, 1.78]], E: 1.22, dessus: 0.5, pli: { a: 0.42, l: 2.15, serre: 0.13 }, filon: { x: -0.5, pente: 0.14, l: 0.13 } },
};
/** Avancement de 0 à 1 de l'événement `id` quand le film en est à t. */
export function avance(coupe, id, t) { const i = COUPES[coupe].evenements.findIndex((e) => e.id === id); return i < 0 ? 0 : doux(t - i); }
export const xFaille = (F, y) => F.faille.x - PENTE * y;
/** Altitude de la surface d'érosion en x ; très haut tant que l'érosion n'a pas commencé. */
export const erosion = (coupe, x, t) => { const F = FORMES[coupe]; const k = avance(coupe, 'S', t); return k <= 0 ? 9 : F.E + 0.035 * fbm2(x * 2.1 + 5, 3, { octaves: 3 }) + (1 - k) * (2.35 - F.E); };
export const glisse = (coupe, t) => { const F = FORMES[coupe]; return F.faille ? F.faille.rejet * avance(coupe, 'F', t) : 0; };
export const plisse = (coupe, x, t) => { const { pli } = FORMES[coupe]; if (!pli) return 0; const k = avance(coupe, 'P', t); return k * pli.a * (Math.cos(((x + 0.62) / pli.l) * 6.2832) + 0.16 * Math.sin(((x + 0.62) / pli.l) * 12.566)); };
/**
 * Remplit p = [x haut, y haut, x bas, y bas, s, v haut, v bas] pour la couche `id`, du côté `c` de la faille
 * ('' : sans faille, 'g' : gauche, 'd' : droite, qui glisse vers le bas). Les couches sont rognées par l'érosion et le socle.
 */
export function profilCouche(coupe, id, c, u, p, t) {
  const F = FORMES[coupe]; const { x0, x1 } = BLOC;
  const dernier = id === 'D';
  const k = avance(coupe, id, t);
  const [, b0, h0] = dernier ? [0, F.E, F.E + F.dessus] : F.couches.find((q) => q[0] === id);
  const g = glisse(coupe, t); const [dx, dy] = c === 'd' ? [PENTE * g, -g] : [0, 0];
  const haut = b0 + (h0 - b0) * k;
  const auBord = (y) => (c ? xFaille(F, y) : 0);
  const pos = (y) => (c === 'g' ? x0 + (auBord(y) - x0) * u : c === 'd' ? auBord(y) + (x1 - dx - auBord(y)) * u : x0 + (x1 - x0) * u);
  let [xh, xb] = [pos(haut), pos(b0)];
  let [yh, yb] = [haut, b0];
  if (dernier) { const e = (x) => erosion(coupe, x, 99) ; yb = e(xb); yh = yb + F.dessus * k * (1 - 0.1 * fbm2(xh * 1.3, 8, { octaves: 2 })); }
  else { const q = plisse(coupe, xh, t); yh += q; yb += q; }
  xh += dx; xb += dx; yh += dy; yb += dy;
  let [vh, vb] = [k, 0];
  // Rognage en haut par l'érosion (sauf la dernière couche), en bas par le socle.
  const coupeEn = (y, versHaut) => { const w = (y - yb) / (yh - yb || 1e-6); const x = xb + (xh - xb) * w; const v = vb + (vh - vb) * w; if (versHaut) { xh = x; yh = y; vh = v; } else { xb = x; yb = y; vb = v; } };
  if (!dernier) { const e = coupe === 'granite' ? erosion(coupe, xh - dx, t) - g * (c === 'd' ? 1 : 0) : erosion(coupe, xh, t); if (yh > e) { if (yb >= e) { yh = yb = e - 0.05; } else coupeEn(e, true); } }
  if (yb < 0) { if (yh <= 0) { yh = yb = 0; } else coupeEn(0, false); }
  p[0] = xh; p[1] = yh; p[2] = xb; p[3] = yb; p[4] = (xh + xb) / 2 - dx; p[5] = vh; p[6] = vb;
}
/** Dôme de granite ; `marge` : épaisseur ajoutée (roches cuites). */
export function profilDome(coupe, u, p, t, marge = 0) {
  const { dome: D } = FORMES[coupe]; const k = avance(coupe, 'G', t);
  const l = (D.l + marge) * (0.55 + 0.45 * k); const x = D.x - l + 2 * l * u;
  const q = Math.sqrt(Math.max(0, 1 - ((x - D.x) / l) ** 2));
  const h = k <= 0 ? 0 : Math.max(0, (D.h + marge) * k * q ** 0.8 + 0.03 * fbm2(x * 4, 2, { octaves: 3 }) * q);
  p[0] = p[2] = x; p[1] = Math.min(h, erosion(coupe, x, t)); p[3] = 0; p[4] = x; p[5] = 1; p[6] = 0;
}
/** Filon : ruban vertical un peu penché ; `t` règle la hauteur atteinte. */
export const xFilon = (F, y) => F.filon.x + F.filon.pente * y;
export function hautFilon(coupe, t) { return avance(coupe, 'V', t) * (hautBloc(coupe, xFilon(FORMES[coupe], 1.7), 99) + 0.02); }
/** Côtés de la faille où dessiner la couche : une couche posée après la faille n'est pas coupée. */
export const cotes = (coupe, id) => (FORMES[coupe].faille && !(coupe === 'falaise' && id === 'D') ? ['g', 'd'] : ['']);
const q = [0, 0, 0, 0, 0, 1, 0];
/** Altitude du dessus de la dernière couche en x. */
export function hautBloc(coupe, x, t) {
  const F = FORMES[coupe]; const { x0, x1 } = BLOC;
  if (coupe !== 'granite') profilCouche(coupe, 'D', '', borne((x - x0) / (x1 - x0)), q, t);
  else { const b = xFaille(F, F.E + F.dessus); const g = PENTE * glisse(coupe, t); if (x <= b) profilCouche(coupe, 'D', 'g', borne((x - x0) / (b - x0)), q, t); else profilCouche(coupe, 'D', 'd', borne((x - b - g) / (x1 - b - g)), q, t); }
  return q[1];
}
/** Présence de la mer (0 à 1) : elle recouvre le bloc pendant les dépôts. */
export function maree(coupe, t) {
  const ev = COUPES[coupe].evenements; const i = Math.min(ev.length - 1, Math.floor(t)); const w = t - i;
  const la = (j) => j >= 0 && j < ev.length && ev[j].type === 'depot';
  if (t >= ev.length) return 0;
  if (!la(i)) return 0;
  return Math.min(la(i - 1) || i === 0 ? 1 : doux(w / 0.18), la(i + 1) ? 1 : doux((1 - w) / 0.18));
}
/** Centre de l'étiquette de chaque événement, dans le bloc d'aujourd'hui. */
export const REPERES = {
  falaise: { A: [-1.6, 0.27], B: [-1.6, 0.76], C: [-1.6, 1.1], D: [-1.6, 1.45], F: [0.86, 0.17], S: [2.05, 1.2] },
  granite: { A: [-2.1, 0.25], B: [-2.1, 0.7], C: [-2.1, 1.05], D: [-1.55, 1.45], G: [-0.7, 0.55], S: [0.62, 1.2], F: [1.62, 0.2] },
  plis: { A: [-1.72, 0.18], B: [0.45, 0.45], C: [0.45, 0.95], P: [1.55, 0.72], S: [2.05, 1.22], D: [1.25, 1.5], V: [-0.32, 1.45] },
};
