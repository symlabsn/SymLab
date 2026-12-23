// Ardoise de mesures : le tableau de valeurs (avec les quotients) et le graphique, décrits une seule
// fois en formes simples, puis peints sur une toile (scène 3D) ou en SVG (vue 2D).
import { verdict } from '@/lab-engine/models/trajet/modele';

export const LA = 1000;
export const HA = 500;
export const COUL_SERIE = ['#ffd257', '#7fd0ff'];
const CRAIE = '#eef3ea';
const GRIS = 'rgba(238,243,234,0.28)';
const fr = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
const quotient = (p) => {
  if (!p.x) return p.y ? '—' : '';
  const q = p.y / p.x;
  const r = Math.abs(q) >= 100 ? Math.round(q) : Math.round(q * 10) / 10;
  return `${Math.abs(r - q) < 1e-9 ? '' : '≈ '}${fr(r)}`;
};
const pasRond = (max, n) => {
  const b = 10 ** Math.floor(Math.log10(max / n));
  return [1, 2, 5, 10].map((k) => k * b).find((p) => max / p <= n + 0.01);
};

/** Formes : ['rect', x, y, l, h, couleur, rempli], ['trait', x1, y1, x2, y2, couleur, épaisseur, pointillé], ['texte', x, y, taille, texte, couleur, ancre], ['point', x, y, r, couleur, creux]. */
export function formesArdoise(t) {
  const F = [];
  const trait = (x1, y1, x2, y2, c = CRAIE, e = 2.5, d = false) => F.push(['trait', x1, y1, x2, y2, c, e, d]);
  const texte = (x, y, s, v, c = CRAIE, a = 'middle') => F.push(['texte', x, y, s, v, c, a]);
  // Tableau : cinq colonnes notées au plus, puis la colonne « maintenant ».
  const N = 5;
  const deux = t.series.length === 2;
  const lignes = [{ nom: `${t.x.nom} (${t.x.unite})`, f: (i, p) => p && fr(p.x), s: 0, c: CRAIE }];
  t.series.forEach((s, i) => lignes.push({ nom: `${deux ? `${s.nom.slice(-1)} : ` : ''}${t.y.nom} (${t.y.unite})`, f: (_, p) => p && fr(p.y), s: i, c: COUL_SERIE[i] }));
  t.series.forEach((s, i) => lignes.push({ nom: `${deux ? `${s.nom.slice(-1)} : ` : ''}${t.y.unite} par ${t.x.unite}`, f: (_, p) => p && quotient(p), s: i, c: COUL_SERIE[i], q: true }));
  const [x0, y0, l0, lc] = [22, 74, 158, 58];
  const hl = deux ? 58 : 82;
  const L = l0 + lc * (N + 1);
  texte(x0 + 4, 48, 27, t.series.map((s) => s.nom).join(' et '), CRAIE, 'start');
  texte(x0 + L - lc / 2, 62, 16, 'maintenant', '#ffb35c');
  F.push(['rect', x0 + L - lc, y0, lc, hl * lignes.length, 'rgba(255,179,92,0.2)', true]);
  lignes.forEach((l, i) => {
    const y = y0 + i * hl;
    trait(x0, y, x0 + L, y);
    texte(x0 + 6, y + hl / 2, l.nom.length > 15 ? 17 : 20, l.nom, l.c, 'start');
    const pts = t.series[l.s].points.slice(-N);
    pts.forEach((p, k) => texte(x0 + l0 + (k + 0.5) * lc, y + hl / 2, l.q ? 19 : 21, l.f(k, p), l.c));
    texte(x0 + L - lc / 2, y + hl / 2, l.q ? 19 : 22, l.f(0, t.series[l.s].courant) ?? '', l.c);
  });
  const bas = y0 + lignes.length * hl;
  trait(x0, bas, x0 + L, bas);
  for (const x of [x0, x0 + l0, ...Array.from({ length: N + 1 }, (_, k) => x0 + l0 + (k + 1) * lc)]) trait(x, y0, x, bas, CRAIE, x === x0 + l0 ? 3.5 : 2);
  t.series.forEach((s, i) => {
    const v = verdict(s.points);
    const m = v === 'proportionnel' ? 'quotients égaux : proportionnel' : v === 'à compléter' ? 'note au moins deux mesures' : 'quotients différents : pas proportionnel';
    texte(x0 + 4, bas + (deux ? 30 + i * 30 : 48), deux ? 21 : 25, `${deux ? `${s.nom} : ` : ''}${m}`, v === 'proportionnel' ? '#8df0a5' : v === 'à compléter' ? CRAIE : '#ff9d8a', 'start');
  });
  // Graphique : axes gradués, points notés, droite de l'origine au point du moment.
  const g = { x: 625, y: 415, l: 335, h: 330 };
  const X = (x) => g.x + (g.l * x) / t.x.max;
  const Y = (y) => g.y - (g.h * y) / t.y.max;
  const [px, py] = [pasRond(t.x.max, 6), pasRond(t.y.max, 5)];
  for (let x = px; x <= t.x.max + 1e-9; x += px) {
    trait(X(x), g.y, X(x), g.y - g.h, GRIS, 1.5);
    texte(X(x), g.y + 20, 18, fr(x));
  }
  for (let y = py; y <= t.y.max + 1e-9; y += py) {
    trait(g.x, Y(y), g.x + g.l, Y(y), GRIS, 1.5);
    texte(g.x - 9, Y(y), 17, fr(y), CRAIE, 'end');
  }
  trait(g.x, g.y, g.x + g.l + 14, g.y, CRAIE, 3.5);
  trait(g.x, g.y, g.x, g.y - g.h - 14, CRAIE, 3.5);
  texte(g.x - 9, g.y + 18, 17, '0', CRAIE, 'end');
  texte(g.x + g.l + 8, g.y + 50, 20, `${t.x.nom} (${t.x.unite})`, CRAIE, 'end');
  texte(g.x - 40, g.y - g.h - 34, 20, `${t.y.nom} (${t.y.unite})`, CRAIE, 'start');
  t.series.forEach((s, i) => {
    const c = COUL_SERIE[i];
    const q = s.courant;
    if (q && q.x > 0) {
      const k = Math.min(t.x.max / q.x, q.y > 0 ? t.y.max / q.y : Infinity);
      trait(X(0), Y(0), X(q.x * k), Y(q.y * k), c, 2.5, true);
    }
    for (let k = 1; k < s.points.length; k++) trait(X(s.points[k - 1].x), Y(s.points[k - 1].y), X(s.points[k].x), Y(s.points[k].y), c, 4);
    s.points.forEach((p) => F.push(['point', X(p.x), Y(p.y), 7.5, c, false]));
    if (q) F.push(['point', X(q.x), Y(q.y), 11, c, true]);
  });
  return F;
}

/** Peint les formes sur une toile de fond ardoise. */
export function peindreArdoise(x, l, h, formes) {
  const k = l / LA;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#17352b';
  x.fillRect(0, 0, l, h);
  // Traces d'éponge.
  for (let i = 0; i < 26; i++) {
    x.strokeStyle = `rgba(210,225,215,${0.012 + (i % 4) * 0.008})`;
    x.lineWidth = 30 + (i % 5) * 16;
    x.beginPath();
    x.moveTo(-20, (i * 97) % h);
    x.quadraticCurveTo(l * 0.5, ((i * 97) % h) + 70 - (i % 3) * 60, l + 20, (i * 61) % h);
    x.stroke();
  }
  x.setTransform(k, 0, 0, k, 0, 0);
  x.lineCap = 'round';
  x.textBaseline = 'middle';
  for (const [g, ...a] of formes) {
    if (g === 'rect') {
      x.fillStyle = a[4];
      x.fillRect(a[0], a[1], a[2], a[3]);
    } else if (g === 'trait') {
      x.strokeStyle = a[4];
      x.lineWidth = a[5];
      x.setLineDash(a[6] ? [9, 10] : []);
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(a[2], a[3]);
      x.stroke();
    } else if (g === 'texte') {
      x.fillStyle = a[4];
      x.font = `700 ${a[2]}px system-ui, sans-serif`;
      x.textAlign = a[5] === 'middle' ? 'center' : a[5];
      x.fillText(a[3], a[0], a[1]);
    } else {
      x.setLineDash([]);
      x.beginPath();
      x.arc(a[0], a[1], a[2], 0, 7);
      x.fillStyle = a[3];
      x.strokeStyle = a[3];
      x.lineWidth = 4;
      if (a[4]) x.stroke();
      else x.fill();
    }
  }
}
