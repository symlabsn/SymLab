// Tableau blanc à graphique : bande du tableau de valeurs et repère gradué, décrits une seule fois
// en formes simples, puis peints sur une toile (scène 3D) ou en SVG (vue 2D).
import { useMemo } from 'react';
import { useStore } from 'zustand';
import * as G from '@/lab-engine/models/graphique/modele';

export const LT = 1000;
export const HT = 1240;
/** Origine et dimensions du repère sur le tableau. */
export const R = { x: 140, y: 1112, l: 780, h: 850 };
export const COULEUR = { aire: '#1553c1', perimetre: '#16803a', fut: '#1553c1', entame: '#16803a', bassine: '#c26a00', libre: '#7a35b0' };
export const FAUX = '#d0221c';
const ENCRE = '#0a1838';
export const fr = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

export const versTableau = (g, p) => [R.x + (R.l * p.x) / G.xMax(g), R.y - (R.h * p.y) / G.yMax(g)];
export const depuisTableau = (g, x, y) => ({ x: ((x - R.x) / R.l) * G.xMax(g), y: ((R.y - y) / R.h) * G.yMax(g) });

export function noms(g) {
  const s = G.SERIES[G.serieCourante(g)];
  if (g.scene === 'libre') return { x: g.libre.nomX || 'x', y: g.libre.nomY || 'y' };
  return { x: `${s.nomX} (${s.uniteX})`, y: `${s.nom} (${s.unite})` };
}

/** Colonnes de la bande : mesures enregistrées, ou tableau libre. */
export function colonnes(g, mesures) {
  if (g.scene === 'libre') return g.libre.colonnes;
  const m = new Map();
  for (const d of mesures) {
    if (g.scene === 'carre' && (d.scene ?? 'carre') === 'carre') m.set(d.cote, d[g.grandeur]);
    if (g.scene === 'bassin' && d.scene === 'bassin' && d.recipient === g.recipient) m.set(d.minutes, d.hauteur);
  }
  return [...m]
    .map(([x, y]) => ({ x, y }))
    .slice(-G.COLONNES)
    .sort((a, b) => a.x - b.x);
}

/** Formes : ['rect', x, y, l, h, couleur], ['trait', x1, y1, x2, y2, couleur, épaisseur, pointillé], ['texte', x, y, taille, texte, couleur, ancre], ['point', x, y, r, couleur]. */
export function formesRepere(g, mesures, choisi) {
  const F = [];
  const trait = (x1, y1, x2, y2, c = ENCRE, e = 3, d = false) => F.push(['trait', x1, y1, x2, y2, c, e, d]);
  const texte = (x, y, s, v, c = ENCRE, a = 'middle') => F.push(['texte', x, y, s, v, c, a]);
  const s = G.serieCourante(g);
  const n = noms(g);
  const coul = COULEUR[s];
  // Bande : une colonne du tableau = un point.
  const [bx, by, bl, bh, l0] = [26, 24, 948, 62, 276];
  const lc = (bl - l0) / G.COLONNES;
  F.push(['rect', bx, by, l0, bh * 2, '#e8effa']);
  const cols = colonnes(g, mesures);
  [n.x, n.y].forEach((v, i) => texte(bx + 10, by + bh * (i + 0.5), Math.min(33, 455 / Math.max(1, v.length)), v, i ? coul : ENCRE, 'start'));
  cols.forEach((c, i) => {
    const X = bx + l0 + lc * (i + 0.5);
    if (c.x !== null && c.x === choisi) F.push(['rect', X - lc / 2, by, lc, bh * 2, 'rgba(245,176,0,0.3)']);
    if (c.x !== null) texte(X, by + bh / 2, 40, fr(c.x));
    if (c.y !== null) texte(X, by + bh * 1.5, 40, fr(c.y), coul);
  });
  if (!cols.length) texte(bx + l0 + (bl - l0) / 2, by + bh / 2, 28, 'chaque mesure enregistrée s’écrit ici', '#6a7892');
  for (const k of [0, 1, 2]) trait(bx, by + k * bh, bx + bl, by + k * bh);
  for (const X of [bx, bx + l0, ...(cols.length ? Array.from({ length: G.COLONNES }, (_, i) => bx + l0 + lc * (i + 1)) : [bx + bl])]) trait(X, by, X, by + bh * 2);
  // Quadrillage : cinq petits carreaux par grand carreau.
  const [ux, uy] = [R.l / G.CARREAUX_X, R.h / G.CARREAUX_Y];
  for (let i = 0; i <= G.CARREAUX_X * 5; i++) trait(R.x + (i * ux) / 5, R.y, R.x + (i * ux) / 5, R.y - R.h, i % 5 ? '#cfdae8' : '#86a0c2', i % 5 ? 1.6 : 3);
  for (let j = 0; j <= G.CARREAUX_Y * 5; j++) trait(R.x, R.y - (j * uy) / 5, R.x + R.l, R.y - (j * uy) / 5, j % 5 ? '#cfdae8' : '#86a0c2', j % 5 ? 1.6 : 3);
  for (let i = 1; i <= G.CARREAUX_X; i++) texte(R.x + i * ux, R.y + 32, 38, fr(i * g.pasX));
  for (let j = 1; j <= G.CARREAUX_Y; j++) texte(R.x - 14, R.y - j * uy, 38, fr(j * g.pasY), ENCRE, 'end');
  texte(R.x - 14, R.y + 32, 38, '0', ENCRE, 'end');
  trait(R.x, R.y, R.x + R.l + 36, R.y, ENCRE, 5);
  trait(R.x + R.l + 36, R.y, R.x + R.l + 18, R.y - 11, ENCRE, 5);
  trait(R.x + R.l + 36, R.y, R.x + R.l + 18, R.y + 11, ENCRE, 5);
  trait(R.x, R.y, R.x, R.y - R.h - 36, ENCRE, 5);
  trait(R.x, R.y - R.h - 36, R.x - 11, R.y - R.h - 18, ENCRE, 5);
  trait(R.x, R.y - R.h - 36, R.x + 11, R.y - R.h - 18, ENCRE, 5);
  texte(R.x + R.l + 34, R.y + 86, 40, n.x, ENCRE, 'end');
  texte(R.x + 26, R.y - R.h - 44, 40, n.y, coul, 'start');
  // Les autres courbes de la même situation restent en arrière-plan.
  const dedans = (p) => p.y <= G.yMax(g) && p.x <= G.xMax(g);
  for (const q of G.seriesDe(g.scene)) {
    const pts = g.points[q].filter(dedans);
    if (g.relie) for (let i = 1; i < pts.length; i++) trait(...versTableau(g, pts[i - 1]), ...versTableau(g, pts[i]), q === s ? COULEUR[q] : `${COULEUR[q]}66`, q === s ? 5 : 3);
    if (q !== s) pts.forEach((p) => F.push(['point', ...versTableau(g, p), 9, G.juste(q, p) ? `${COULEUR[q]}77` : `${FAUX}77`]));
  }
  for (const p of g.points[s].filter(dedans)) {
    const [X, Y] = versTableau(g, p);
    if (p.x === choisi) {
      trait(X, Y, X, R.y, '#f5b000', 4, true);
      trait(X, Y, R.x, Y, '#f5b000', 4, true);
    }
    const droite = X < R.x + R.l * 0.62;
    if (p.note) texte(X + (droite ? 26 : -26), Y - 28, 36, p.note, ENCRE, droite ? 'start' : 'end');
  }
  return F;
}

/** Peint les formes sur un tableau blanc. */
export function peindreRepere(x, l, h, formes) {
  const k = l / LT;
  x.setTransform(k, 0, 0, k, 0, 0);
  x.fillStyle = '#fbfcfd';
  x.fillRect(0, 0, LT, HT);
  x.lineCap = 'round';
  x.textBaseline = 'middle';
  for (const [f, ...a] of formes) {
    if (f === 'rect') {
      x.fillStyle = a[4];
      x.fillRect(a[0], a[1], a[2], a[3]);
    } else if (f === 'trait') {
      x.strokeStyle = a[4];
      x.lineWidth = a[5];
      x.setLineDash(a[6] ? [14, 13] : []);
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(a[2], a[3]);
      x.stroke();
    } else if (f === 'texte') {
      x.fillStyle = a[4];
      x.font = `700 ${a[2]}px system-ui, sans-serif`;
      x.textAlign = a[5] === 'middle' ? 'center' : a[5];
      x.fillText(a[3], a[0], a[1]);
    } else {
      x.fillStyle = a[3];
      x.beginPath();
      x.arc(a[0], a[1], a[2], 0, 7);
      x.fill();
    }
  }
}

/** Ce que les deux vues affichent : montage, point choisi, formes du tableau. */
export function useRepere(store) {
  const g = useStore(store, (s) => s.montage);
  const mesures = useStore(store, (s) => s.mesures);
  const choisi = useStore(store, (s) => s.extra.point ?? null);
  const formes = useMemo(() => formesRepere(g, mesures.map((m) => m.donnees).filter(Boolean), choisi), [g, mesures, choisi]);
  return { g, choisi, formes };
}
