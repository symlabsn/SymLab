// Préparations microscopiques peintes à l'échelle (µm), en trois couches superposées :
//  - `a` : ce que la préparation absorbe (couleur, sur fond blanc, tracés en « multiply ») ;
//  - `h` : épaisseur optique (gris) : l'optique (optique.js) en tire les bords brillants ou
//    sombres selon la mise au point, comme dans un vrai microscope en fond clair ;
//  - `i` : identité de chaque structure (une couleur par structure), pour savoir ce que l'élève
//    touche dans l'oculaire.
// Les objets à compter viennent du modèle (même tirage). Le reste est tiré au hasard case par
// case à partir de la position sur la lame : on peut glisser la lame dans tous les sens.
import { CADRE, CADRE_RACINE, ELODEE, JOUE, LEVURE, MUSCLE, OIGNON, PARAMECIE, RACINE, SANG, STRUCTURES_LAME, champ, dansRacine, objets } from '@/lab-engine/models/cellules/modele';
import { alea } from '@/lab-engine/models/choix/modele';
import { perlin2 } from '../svt3d/bruit';

/** Part du carré peint occupée par le champ circulaire (le reste sert au flou et au glissement). */
export const MARGE = 0.86;
const TAU = Math.PI * 2;
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const graine = (...n) => alea(n.reduce((s, x, k) => (s * 7919 + (Math.round(x) + 20011) * (k * 2 + 13)) % 2147483647, 17));

/** Couleur d'identité de la structure n° k (0 : rien). */
export const couleurId = (k) => `rgb(${k * 40},${255 - k * 40},${k * 20})`;
const idDe = (prep, id) => STRUCTURES_LAME[prep].findIndex((x) => x.id === id) + 1;

/** Courbe fermée lisse passant près des points (Catmull-Rom). */
function boucle(pts) {
  const p = new Path2D();
  const n = pts.length;
  p.moveTo(...pts[0]);
  for (let k = 0; k < n; k++) {
    const [a, b, c, d] = [pts[(k + n - 1) % n], pts[k], pts[(k + 1) % n], pts[(k + 2) % n]];
    p.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
  }
  p.closePath();
  return p;
}
function ellipse(x, y, rx, ry, a = 0) {
  const p = new Path2D();
  p.ellipse(x, y, Math.max(0.3, rx), Math.max(0.3, ry), a, 0, TAU);
  return p;
}
/** Contour irrégulier autour d'une ellipse. */
function patate(r, x, y, rx, ry, a, defaut = 0.12, n = 9) {
  const pts = [];
  for (let k = 0; k < n; k++) {
    const t = (k / n) * TAU;
    const q = 1 + (r() - 0.5) * 2 * defaut;
    const [u, v] = [Math.cos(t) * rx * q, Math.sin(t) * ry * q];
    pts.push([x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]);
  }
  return boucle(pts);
}

let grains = null;
/** Motif granuleux du cytoplasme (carreau de 128 px), blanc à gris clair. */
function motifGrain(g) {
  if (!grains) {
    grains = document.createElement('canvas');
    grains.width = grains.height = 128;
    const c = grains.getContext('2d');
    const im = c.createImageData(128, 128);
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 128; x++) {
        const n = perlin2(x / 8, y / 8, 16, 16) * 0.6 + perlin2(x / 3.2, y / 3.2, 40, 40) * 0.5;
        const v = 232 + n * 46;
        im.data.set([v, v, v, 255], (y * 128 + x) * 4);
      }
    c.putImageData(im, 0, 0);
  }
  return g.createPattern(grains, 'repeat');
}

class Lame {
  constructor(a, h, i, m, N) {
    Object.assign(this, { a, h, i, m, N });
    this.R = champ(m.objectif) / 2;
    this.s = (N * MARGE) / 2 / this.R; // pixels par µm
    this.r = N / 2 / this.s; // demi-côté peint, µm
    this.col = m.colorant;
  }
  X(x) {
    return (x - this.m.cx) * this.s + this.N / 2;
  }
  Y(y) {
    return (y - this.m.cy) * this.s + this.N / 2;
  }
  id(nom) {
    return couleurId(idDe(this.m.prep, nom));
  }
  /** Remplit une forme : couleur absorbée, épaisseur ajoutée (0 à 1), identité. */
  plein(p, { c = null, h = 0, id = null, op = 'multiply' }) {
    if (c) {
      this.a.globalCompositeOperation = op;
      this.a.fillStyle = c;
      this.a.fill(p);
    }
    if (h) {
      this.h.fillStyle = h > 0 ? `rgba(255,255,255,${h})` : `rgba(0,0,0,${-h})`;
      this.h.fill(p);
    }
    if (id && this.i) {
      this.i.fillStyle = this.id(id);
      this.i.fill(p);
    }
  }
  trait(p, { c = null, h = 0, id = null, l = 1, lid = l, op = 'multiply' }) {
    if (c) {
      this.a.globalCompositeOperation = op;
      this.a.strokeStyle = c;
      this.a.lineWidth = Math.max(0.5, l);
      this.a.stroke(p);
    }
    if (h) {
      this.h.strokeStyle = h > 0 ? `rgba(255,255,255,${h})` : `rgba(0,0,0,${-h})`;
      this.h.lineWidth = Math.max(0.6, l);
      this.h.stroke(p);
    }
    if (id && this.i) {
      this.i.strokeStyle = this.id(id);
      this.i.lineWidth = Math.max(1.5, lid);
      this.i.stroke(p);
    }
  }
  /** Ventre bombé : dégradé d'épaisseur dans un disque. */
  bombe(x, y, r, force = 0.5) {
    const g = this.h.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${force})`);
    g.addColorStop(0.6, `rgba(255,255,255,${force * 0.7})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    this.h.fillStyle = g;
    this.h.beginPath();
    this.h.arc(x, y, r, 0, TAU);
    this.h.fill();
  }
  grain(p, force = 0.6, echelle = 0.12) {
    if (this.s < 0.35) return;
    const m = motifGrain(this.a);
    const k = Math.max(0.25, this.s * echelle);
    m.setTransform(new DOMMatrix([k, 0, 0, k, this.X(0), this.Y(0)]));
    this.a.save();
    this.a.globalAlpha = force;
    this.a.globalCompositeOperation = 'multiply';
    this.a.fillStyle = m;
    this.a.fill(p);
    this.a.restore();
  }
}

// ——— Épiderme d'oignon ————————————————————————————————————————————————————————————————————

/** Hauteur du bord entre les rangées j-1 et j, à l'abscisse x (ondulation légère). */
function bordOignon(z, j, x) {
  const r = graine(z, j, 3);
  const pas = OIGNON.largeur;
  return j * pas + (r() - 0.5) * pas * 0.42 + perlin2(x * 0.006 + j * 3.7, j * 1.3) * 9;
}
const coupureOignon = (z, i, j) => {
  const r = graine(z, i, j, 5);
  return [(i + (j % 2 ? 0.5 : 0)) * OIGNON.longueur + (r() - 0.5) * 95, (r() - 0.5) * 46];
};

function oignon(L) {
  const { m, s, r: q, col } = L;
  const z = m.champ;
  const e = 4.2 * s; // paroi double
  const j0 = Math.floor((m.cy - q) / OIGNON.largeur) - 1;
  const j1 = Math.ceil((m.cy + q) / OIGNON.largeur) + 1;
  const i0 = Math.floor((m.cx - q) / OIGNON.longueur) - 1;
  const i1 = Math.ceil((m.cx + q) / OIGNON.longueur) + 1;
  const parois = new Path2D();
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      const [xa, pa] = coupureOignon(z, i, j);
      const [xb, pb] = coupureOignon(z, i + 1, j);
      const r = graine(z, i, j, 11);
      const haut = [];
      const bas = [];
      for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const xh = xa - pa / 2 + (xb - pb / 2 - xa + pa / 2) * u;
        const xl = xa + pa / 2 + (xb + pb / 2 - xa - pa / 2) * u;
        haut.push([L.X(xh), L.Y(bordOignon(z, j, xh))]);
        bas.push([L.X(xl), L.Y(bordOignon(z, j + 1, xl))]);
      }
      const p = new Path2D();
      haut.forEach((c, k) => (k ? p.lineTo(...c) : p.moveTo(...c)));
      bas.reverse().forEach((c) => p.lineTo(...c));
      p.closePath();
      parois.addPath(p);
      // Vacuole (presque toute la cellule), puis couche de cytoplasme le long de la paroi.
      const t = 0.5 + r() * 0.5;
      L.plein(p, { c: col ? rgb([222 - t * 12, 233 - t * 9, 248], 0.75) : rgb([247, 244, 228], 0.55), h: 0.1, id: 'vacuole' });
      L.trait(p, { c: col ? rgb([176, 200, 236], 0.55) : rgb([236, 229, 200], 0.5), l: e + 9 * s, lid: e + 11 * s, h: 0.05, id: s > 0.9 ? 'cytoplasme' : null });
      if (s > 0.9) L.grain(p, col ? 0.5 : 0.35, 0.1);
      // Noyau plaqué contre une paroi, retenu par des filets de cytoplasme.
      const xn = xa + 40 + (xb - xa - 80) * r();
      const enHaut = r() < 0.5;
      const yn = enHaut ? bordOignon(z, j, xn) + 13.5 : bordOignon(z, j + 1, xn) - 13.5;
      const [X, Y] = [L.X(xn), L.Y(yn)];
      if (s > 0.9) {
        for (let k = 0; k < 4; k++) {
          const f = new Path2D();
          const dx = (r() - 0.5) * 170;
          f.moveTo(X, Y);
          f.quadraticCurveTo(X + dx * 0.4 * s, Y + (enHaut ? 1 : -1) * (6 + r() * 12) * s, X + dx * s, L.Y(enHaut ? bordOignon(z, j + 1, xn + dx) : bordOignon(z, j, xn + dx)));
          L.trait(f, { c: col ? rgb([150, 180, 226], 0.4) : rgb([214, 205, 170], 0.35), l: 1.2 * s, h: 0.08 });
        }
        for (let k = 0; k < 46; k++) {
          const xg = xa + 14 + (xb - xa - 28) * r();
          const yg = r() < 0.5 ? bordOignon(z, j, xg) + 4 + r() * 6 : bordOignon(z, j + 1, xg) - 4 - r() * 6;
          L.plein(ellipse(L.X(xg), L.Y(yg), (0.4 + r() * 0.6) * s, (0.4 + r() * 0.5) * s), { c: col ? rgb([84, 118, 186], 0.5) : rgb([176, 163, 118], 0.5), h: 0.25 });
        }
      }
      const a = (r() - 0.5) * 0.3;
      const rx = (8.4 + r() * 1.8) * s;
      const ry = (5.6 + r() * 1.3) * s;
      const noyau = patate(r, X, Y, rx, ry, a, 0.05);
      if (s > 0.12) {
        const pale = col ? [74, 104, 178] : [226, 218, 190];
        L.plein(noyau, { c: rgb(pale, col ? 0.92 : 0.6), id: 'noyau' });
        L.bombe(X, Y, rx * 1.05, 0.42);
        if (s > 0.9) {
          L.grain(noyau, 0.9, 0.07);
          L.trait(noyau, { c: col ? rgb([40, 62, 140], 0.6) : rgb([186, 174, 132], 0.6), l: 0.8 * s });
          for (let k = 0; k < 1 + Math.floor(r() * 2.4); k++) L.plein(ellipse(X + (r() - 0.5) * rx, Y + (r() - 0.5) * ry * 0.8, (1.2 + r() * 0.7) * s, (1.1 + r() * 0.6) * s), { c: col ? rgb([36, 48, 122], 0.85) : rgb([196, 184, 142], 0.7), h: 0.3 });
        }
      }
    }
  // Parois : deux feuillets et une ligne claire entre les deux.
  L.a.lineJoin = 'round';
  L.trait(parois, { c: col ? rgb([128, 158, 214], 0.75) : rgb([214, 204, 164], 0.75), l: e * 0.5, lid: e * 1.5, h: 0.55, id: 'paroi' });
  if (e > 2.5) L.trait(parois, { c: rgb(col ? [226, 236, 252] : [253, 251, 236], 0.85), l: e * 0.17, op: 'source-over' });
}

// ——— Feuille d'élodée ——————————————————————————————————————————————————————————————————————

const sprites = new Map();
/** Chloroplaste vu de dessus : disque vert, plus sombre au bord, grains plus foncés. */
function chloroplaste(d) {
  const t = Math.max(3, Math.min(96, Math.round(d)));
  if (sprites.has(t)) return sprites.get(t);
  const faire = (f) => {
    const c = document.createElement('canvas');
    c.width = c.height = t + 2;
    f(c.getContext('2d'), (t + 2) / 2);
    return c;
  };
  const r = alea(77);
  const o = {
    a: faire((g, k) => {
      const d1 = g.createRadialGradient(k - k * 0.15, k - k * 0.15, 0, k, k, k - 0.6);
      d1.addColorStop(0, 'rgb(132,184,62)');
      d1.addColorStop(0.62, 'rgb(98,156,42)');
      d1.addColorStop(0.92, 'rgb(62,118,28)');
      d1.addColorStop(1, 'rgba(62,118,28,0)');
      g.fillStyle = d1;
      g.fillRect(0, 0, 2 * k, 2 * k);
      if (t > 14)
        for (let q = 0; q < 14; q++) {
          const a = r() * TAU;
          const u = Math.sqrt(r()) * k * 0.72;
          g.fillStyle = 'rgba(44,96,22,0.38)';
          g.beginPath();
          g.arc(k + Math.cos(a) * u, k + Math.sin(a) * u, k * 0.12, 0, TAU);
          g.fill();
        }
    }),
    h: faire((g, k) => {
      const d1 = g.createRadialGradient(k, k, 0, k, k, k - 0.4);
      d1.addColorStop(0, 'rgba(255,255,255,0.62)');
      d1.addColorStop(0.7, 'rgba(255,255,255,0.5)');
      d1.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = d1;
      g.fillRect(0, 0, 2 * k, 2 * k);
    }),
  };
  sprites.set(t, o);
  return o;
}

function bordElodee(z, j, x) {
  const r = graine(z, j, 23);
  return j * ELODEE.largeur + (r() - 0.5) * 9 + perlin2(x * 0.018 + j * 5.1, j * 2.3) * 3.2;
}
const coupureElodee = (z, i, j) => (i + (j % 2 ? 0.5 : 0)) * ELODEE.longueur + (graine(z, i, j, 29)() - 0.5) * 34;

function elodee(L, t) {
  const { m, s, r: q } = L;
  const z = m.champ;
  const W = ELODEE;
  const j0 = Math.floor((m.cy - q) / W.largeur) - 1;
  const j1 = Math.ceil((m.cy + q) / W.largeur) + 1;
  const i0 = Math.floor((m.cx - q) / W.longueur) - 1;
  const i1 = Math.ceil((m.cx + q) / W.longueur) + 1;
  const d = W.chloroplaste * s;
  const e = 2.6 * s;
  const tout = new Path2D();
  tout.rect(0, 0, L.N, L.N);
  L.plein(tout, { c: 'rgb(238,246,206)' });
  const parois = new Path2D();
  const gros = s > 0.9;
  const spr = chloroplaste(d);
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      const xa = coupureElodee(z, i, j);
      const xb = coupureElodee(z, i + 1, j);
      const r = graine(z, i, j, 31);
      const pts = [];
      const nb = gros ? 6 : 2;
      for (let k = 0; k <= nb; k++) pts.push([xa + ((xb - xa) * k) / nb, 0]);
      const p = new Path2D();
      const c0 = pts.map(([x]) => [L.X(x), L.Y(bordElodee(z, j, x))]);
      const c1 = pts.map(([x]) => [L.X(x), L.Y(bordElodee(z, j + 1, x))]).reverse();
      const coin = 5 * s;
      const tous = [...c0, ...c1];
      if (gros) {
        // Coins arrondis.
        const n = tous.length;
        for (let k = 0; k < n; k++) {
          const b = tous[k];
          if (k === 0 || k === nb || k === nb + 1 || k === n - 1) {
            const av = tous[(k + n - 1) % n];
            const ap = tous[(k + 1) % n];
            const f = (u) => {
              const l = Math.hypot(u[0] - b[0], u[1] - b[1]) || 1;
              const w = Math.min(0.45, coin / l);
              return [b[0] + (u[0] - b[0]) * w, b[1] + (u[1] - b[1]) * w];
            };
            const [u0, u1] = [f(av), f(ap)];
            if (k) p.lineTo(...u0);
            else p.moveTo(...u0);
            p.quadraticCurveTo(...b, ...u1);
          } else p.lineTo(...b);
        }
      } else tous.forEach((b, k) => (k ? p.lineTo(...b) : p.moveTo(...b)));
      p.closePath();
      parois.addPath(p);
      const teinte = r();
      L.plein(p, { c: gros ? rgb([222 + teinte * 14, 240, 226 - teinte * 12], 0.7) : rgb([176 + teinte * 24, 206 + teinte * 12, 112 + teinte * 16], 0.85), h: 0.1, id: gros ? 'vacuole' : null });
      // Chloroplastes : courant de cytoplasme le long des parois (cyclose), quelques-uns au milieu.
      const larg = xb - xa;
      const y0 = (x) => bordElodee(z, j, x) + 5.4;
      const y1 = (x) => bordElodee(z, j + 1, x) - 5.4;
      const ht = y1((xa + xb) / 2) - y0((xa + xb) / 2);
      const lon = larg - 11;
      const per = 2 * (lon + ht);
      const n = Math.round(per / 8.5);
      const sens = r() < 0.5 ? 1 : -1;
      const v = 2.2 + r() * 3.4; // µm/s
      const place = (u, x0) => {
        let w = ((u % per) + per) % per;
        if (w < lon) return [x0 + w, y0(x0 + w)];
        w -= lon;
        if (w < ht) return [x0 + lon, y0(x0 + lon) + w];
        w -= ht;
        if (w < lon) return [x0 + lon - w, y1(x0 + lon - w)];
        w -= lon;
        return [x0, y1(x0) - w];
      };
      const pose = (x, y, ech) => {
        const w = d * ech;
        const [X, Y] = [L.X(x) - w / 2, L.Y(y) - w / 2];
        if (X < -w || Y < -w || X > L.N || Y > L.N) return;
        L.a.globalCompositeOperation = 'multiply';
        L.a.drawImage(spr.a, X, Y, w, w);
        L.h.drawImage(spr.h, X, Y, w, w);
        if (gros && L.i) L.plein(ellipse(X + w / 2, Y + w / 2, w * 0.46, w * 0.46), { id: 'chloroplaste' });
      };
      if (d > 1) {
        for (let k = 0; k < n; k++) {
          const [x, y] = place((k / n) * per + (r() - 0.5) * 5 + sens * v * t, xa + 5.5);
          pose(x + (r() - 0.5) * 2.4, y + (r() - 0.5) * 3, 0.86 + r() * 0.26);
        }
        for (let k = 0; k < 5; k++) pose(xa + 14 + r() * (larg - 28), y0(xa) + 5 + r() * Math.max(1, ht - 10), 0.8 + r() * 0.25);
      }
    }
  L.trait(parois, { c: rgb([164, 186, 82], 0.85), l: e, lid: e * 1.8, h: 0.5, id: 'paroi' });
  if (e > 2.5) L.trait(parois, { c: rgb([240, 246, 190], 0.9), l: e * 0.32, op: 'source-over' });
}

// ——— Cellules de la joue ——————————————————————————————————————————————————————————————————

function joue(L) {
  const { m, s, col } = L;
  for (const o of objets('joue', m.champ, L.r + JOUE, m.cx, m.cy)) {
    const [x, y] = [o.x + m.cx, o.y + m.cy];
    const r = graine(m.champ, x * 3, y * 3, 41);
    const [X, Y] = [L.X(x), L.Y(y)];
    const n = 7 + Math.floor(r() * 4);
    const a0 = (o.angle * Math.PI) / 90;
    const pts = [];
    for (let k = 0; k < n; k++) {
      const a = a0 + ((k + (r() - 0.5) * 0.5) / n) * TAU;
      const q = (JOUE / 2) * (0.82 + r() * 0.36) * s;
      pts.push([X + Math.cos(a) * q, Y + Math.sin(a) * q * 0.88]);
    }
    const p = boucle(pts);
    L.plein(p, { c: col ? rgb([186, 208, 240], 0.72) : rgb([240, 234, 214], 0.75), h: 0.24, id: 'cytoplasme' });
    if (s > 0.9) L.grain(p, 0.95, 0.09);
    L.trait(p, { c: col ? rgb([122, 154, 212], 0.7) : rgb([204, 194, 158], 0.7), l: 1.1 * s, lid: 3.4 * s, h: 0.3, id: s > 0.9 ? 'membrane' : null });
    // Plis de la cellule aplatie, granules.
    if (s > 0.35) {
      for (let k = 0; k < 2 + Math.floor(r() * 2); k++) {
        const a = r() * TAU;
        const f = new Path2D();
        f.moveTo(X + Math.cos(a) * 25 * s, Y + Math.sin(a) * 21 * s);
        f.quadraticCurveTo(X + (r() - 0.5) * 26 * s, Y + (r() - 0.5) * 26 * s, X + Math.cos(a + 1.1 + r()) * 23 * s, Y + Math.sin(a + 1.1 + r()) * 20 * s);
        L.trait(f, { c: col ? rgb([140, 170, 222], 0.45) : rgb([216, 206, 172], 0.5), l: 0.9 * s, h: 0.28 });
      }
      for (let k = 0; k < 50; k++) {
        const a = r() * TAU;
        const u = Math.sqrt(r()) * 24;
        L.plein(ellipse(X + Math.cos(a) * u * s, Y + Math.sin(a) * u * 0.86 * s, (0.3 + r() * 0.5) * s, (0.3 + r() * 0.5) * s), { c: col ? rgb([110, 142, 204], 0.4) : rgb([196, 184, 146], 0.45), h: 0.15 });
      }
    }
    const [nx, ny] = [X + (r() - 0.5) * 9 * s, Y + (r() - 0.5) * 8 * s];
    const noyau = patate(r, nx, ny, 5.2 * s, 4.3 * s, r() * 3, 0.06);
    L.plein(noyau, { c: col ? rgb([58, 82, 162], 0.92) : rgb([222, 212, 180], 0.7), id: 'noyau' });
    L.bombe(nx, ny, 5.4 * s, 0.4);
    if (s > 0.9) {
      L.grain(noyau, 1, 0.05);
      L.trait(noyau, { c: col ? rgb([34, 52, 124], 0.6) : rgb([188, 176, 134], 0.6), l: 0.7 * s });
      // Bactéries de la bouche posées sur la cellule.
      for (let k = 0; k < 9; k++) {
        const a = r() * TAU;
        const u = Math.sqrt(r()) * 27;
        const q = r() < 0.6 ? 0.55 : 1.2;
        L.plein(ellipse(X + Math.cos(a) * u * s, Y + Math.sin(a) * u * 0.86 * s, q * s, 0.5 * s, r() * 3), { c: col ? rgb([48, 72, 156], 0.75) : rgb([164, 152, 112], 0.6), h: 0.3 });
      }
    }
  }
}

// ——— Levures ——————————————————————————————————————————————————————————————————————————————

function levures(L) {
  const { m, s, col } = L;
  for (const o of objets('levure', m.champ, L.r + LEVURE, m.cx, m.cy)) {
    const [x, y] = [o.x + m.cx, o.y + m.cy];
    const r = graine(m.champ, x * 9, y * 9, 43);
    const [X, Y] = [L.X(x), L.Y(y)];
    const a = (o.angle * Math.PI) / 90;
    const morte = r() < 0.12;
    const cellule = (cx, cy, rx, ry, id) => {
      const p = ellipse(cx, cy, rx, ry, a);
      const bleu = col && morte;
      L.plein(p, { c: bleu ? rgb([70, 98, 180], 0.88) : rgb([236, 230, 200], 0.85), id });
      if (rx < 2) return;
      L.bombe(cx, cy, Math.max(rx, ry) * 1.02, 0.62);
      L.trait(p, { c: bleu ? rgb([44, 62, 140], 0.8) : rgb([160, 146, 98], 0.75), l: 0.42 * s });
      // Vacuole claire et petits grains.
      L.plein(ellipse(cx - Math.cos(a) * rx * 0.25, cy - Math.sin(a) * rx * 0.25, rx * 0.42, ry * 0.42), { c: bleu ? 'rgba(120,146,214,0.7)' : 'rgba(253,251,240,0.9)', h: -0.3, op: 'source-over' });
      if (s > 3) for (let k = 0; k < 5; k++) L.plein(ellipse(cx + (r() - 0.2) * rx, cy + (r() - 0.5) * ry, 0.22 * s, 0.22 * s), { c: rgb([150, 134, 84], 0.7), h: 0.2 });
    };
    const q = (LEVURE / 2) * s;
    if (o.division) cellule(X + Math.cos(a) * LEVURE * 0.86 * s, Y + Math.sin(a) * LEVURE * 0.86 * s, q * 0.62, q * 0.55, 'bourgeon');
    cellule(X, Y, q * 1.12, q * (0.9 + r() * 0.12), 'cellule');
  }
}

// ——— Paramécies ———————————————————————————————————————————————————————————————————————————

function formeParamecie(ll, l) {
  // Semelle : avant arrondi (à droite), arrière plus pointu, creux du sillon buccal.
  const pts = [[-0.5, 0.02], [-0.4, -0.3], [-0.15, -0.47], [0.15, -0.45], [0.38, -0.32], [0.5, -0.06], [0.42, 0.22], [0.2, 0.24], [0.02, 0.32], [-0.18, 0.48], [-0.4, 0.34]];
  return pts.map(([u, v]) => [u * ll, v * l]);
}

function paramecies(L, t) {
  const { m, s, col } = L;
  for (const o of objets('paramecie', m.champ, L.r + PARAMECIE.longueur, m.cx, m.cy)) {
    const ph = o.angle * 0.37;
    const [x, y] = [o.x + m.cx + Math.sin(t * 0.35 + ph) * 9, o.y + m.cy + Math.cos(t * 0.28 + ph) * 7];
    const ang = (o.angle * Math.PI) / 180 + Math.sin(t * 0.3 + ph) * 0.12;
    const morceaux = o.division ? [[-PARAMECIE.longueur * 0.25, PARAMECIE.longueur * 0.54], [PARAMECIE.longueur * 0.25, PARAMECIE.longueur * 0.54]] : [[0, PARAMECIE.longueur]];
    for (const c of [L.a, L.h, L.i]) {
      if (!c) continue;
      c.save();
      c.translate(L.X(x), L.Y(y));
      c.rotate(ang);
    }
    for (const [dx, ll] of morceaux) {
      const l = PARAMECIE.largeur;
      const pts = formeParamecie(ll, l).map(([u, v]) => [(u + dx) * s, v * s]);
      const p = boucle(pts);
      const r = graine(m.champ, o.angle * 50, dx, 47);
      // Cils : une frange qui bat par vagues.
      if (s > 0.3) {
        const cils = new Path2D();
        const n = Math.round(ll * (s > 1 ? 1.3 : 0.6));
        for (let k = 0; k < n; k++) {
          const u = (k / n) * pts.length;
          const i = Math.floor(u);
          const f = u - i;
          const A = pts[i];
          const B = pts[(i + 1) % pts.length];
          const [bx, by] = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
          const nn = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
          const [ux, uy] = [(B[1] - A[1]) / nn, -(B[0] - A[0]) / nn];
          const b = Math.sin(t * 11 - (k / n) * 60) * 0.7;
          const lc = 7.5 * s;
          cils.moveTo(bx - ux * 2 * s, by - uy * 2 * s);
          cils.quadraticCurveTo(bx + ux * lc * 0.6, by + uy * lc * 0.6, bx + (ux * Math.cos(b) - uy * Math.sin(b)) * lc, by + (uy * Math.cos(b) + ux * Math.sin(b)) * lc);
        }
        L.trait(cils, { c: col ? rgb([120, 150, 206], 0.65) : rgb([190, 184, 146], 0.75), l: 0.35 * s, h: 0.14 });
        L.trait(p, { l: 13 * s, id: s > 0.9 ? 'cils' : null });
      }
      L.plein(p, { c: col ? rgb([196, 212, 238], 0.85) : rgb([232, 230, 204], 0.9), h: 0.3, id: 'corps' });
      if (L.i) {
        L.i.fillStyle = 'rgb(255,255,255)';
        L.i.fill(p);
      }
      if (s > 0.3) L.grain(p, 1, 0.1);
      L.h.save();
      L.h.clip(p);
      L.bombe(dx * s, 0, ll * 0.5 * s, 0.25);
      L.h.restore();
      L.trait(p, { c: col ? rgb([92, 122, 190], 0.75) : rgb([158, 150, 104], 0.8), l: 1.5 * s, h: 0.4 });
      // Sillon buccal.
      const sil = new Path2D();
      sil.moveTo((dx + ll * 0.42) * s, l * 0.2 * s);
      sil.quadraticCurveTo((dx + ll * 0.16) * s, l * 0.02 * s, (dx - ll * 0.04) * s, l * 0.14 * s);
      sil.quadraticCurveTo((dx + ll * 0.06) * s, l * 0.24 * s, (dx + ll * 0.2) * s, l * 0.24 * s);
      L.plein(sil, { c: col ? rgb([168, 190, 230], 0.6) : rgb([206, 200, 160], 0.6), h: -0.2 });
      // Vacuoles digestives, noyau, granules.
      for (let k = 0; k < 9; k++) {
        const a = r() * TAU + t * 0.06;
        const [vx, vy, vr] = [(dx + Math.cos(a) * ll * (0.12 + r() * 0.2)) * s, Math.sin(a) * l * (0.12 + r() * 0.14) * s, (1.8 + r() * 2.2) * s];
        L.plein(ellipse(vx, vy, vr, vr), { c: rgb([188, 164, 104], 0.75), h: 0.3, id: s > 0.9 ? 'vacuole-digestive' : null });
      }
      if (s > 0.9) for (let k = 0; k < 90; k++) L.plein(ellipse((dx + (r() - 0.5) * ll * 0.82) * s, (r() - 0.5) * l * 0.6 * s, 0.5 * s, 0.5 * s), { c: col ? rgb([110, 136, 196], 0.45) : rgb([176, 166, 116], 0.5), h: 0.18 });
      const noyau = patate(graine(o.angle * 10, dx, 3), dx * s, -l * 0.04 * s, ll * 0.13 * s, l * 0.17 * s, 0.25, 0.06);
      L.plein(noyau, { c: col ? rgb([52, 78, 158], 0.9) : rgb([214, 206, 166], 0.75), h: 0.25, id: 'noyau' });
      if (s > 0.9) L.grain(noyau, 1, 0.06);
      // Vacuoles pulsatiles et leurs canaux : elles se remplissent puis se vident.
      for (const [q, dph] of [[-0.31, 0], [0.27, 2.2]]) {
        const c = 0.5 + 0.5 * Math.sin(t * 1.3 + dph + ph);
        const [vx, vy, vr] = [(dx + q * ll) * s, -l * 0.17 * s, (1.6 + 3.4 * c) * s];
        const canaux = new Path2D();
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * TAU;
          canaux.moveTo(vx + Math.cos(a) * vr, vy + Math.sin(a) * vr);
          canaux.lineTo(vx + Math.cos(a) * (vr + (7 - 4 * c) * s), vy + Math.sin(a) * (vr + (7 - 4 * c) * s));
        }
        if (s > 0.9) L.trait(canaux, { c: 'rgba(252,252,244,0.55)', l: 1.1 * s, h: -0.15, op: 'source-over' });
        L.plein(ellipse(vx, vy, vr, vr), { c: 'rgba(253,253,248,0.88)', h: -0.35, op: 'source-over', id: s > 0.9 ? 'vacuole-pulsatile' : null });
      }
    }
    for (const c of [L.a, L.h, L.i]) c?.restore();
  }
  // Fibres de coton et débris de l'infusion.
  const r = graine(m.champ, 5, 5, 53);
  for (let k = 0; k < 5; k++) {
    const f = new Path2D();
    const [x0, y0] = [(r() - 0.5) * 5000, (r() - 0.5) * 5000];
    f.moveTo(L.X(x0), L.Y(y0));
    f.bezierCurveTo(L.X(x0 + (r() - 0.5) * 2400), L.Y(y0 + (r() - 0.5) * 2400), L.X(x0 + (r() - 0.5) * 2400), L.Y(y0 + (r() - 0.5) * 2400), L.X(x0 + (r() - 0.5) * 4000), L.Y(y0 + (r() - 0.5) * 4000));
    L.trait(f, { c: rgb([222, 214, 184], 0.7), l: 11 * s, h: 0.35 });
  }
}

// ——— Pointe de racine ———————————————————————————————————————————————————————————————————

/** Coin de cellule (grille de 18 µm), déplacé au hasard mais partagé par les voisines. */
function coin(i, j, g) {
  const r = graine(g, i, j, 59);
  return [i * RACINE + (r() - 0.5) * 5.6 - RACINE / 2, j * RACINE + (r() - 0.5) * 5.6 - RACINE / 2];
}

function racine(L) {
  const { m, s } = L;
  const forme = new Path2D();
  forme.moveTo(L.X(-560), L.Y(-9000));
  for (let k = 0; k <= 60; k++) {
    const a = Math.PI - (k / 60) * Math.PI;
    forme.lineTo(L.X(Math.cos(a) * 560), L.Y(500 + Math.sin(a) * 900));
  }
  forme.lineTo(L.X(560), L.Y(-9000));
  forme.closePath();
  L.plein(forme, { c: rgb([246, 220, 232], 0.95), h: 0.15 });
  const petit = s < 0.32;
  const encre = rgb([104, 22, 92], 0.9);
  const parois = new Path2D();
  for (const o of objets('racine', m.champ, L.r + RACINE, m.cx, m.cy)) {
    const [x, y] = [o.x + m.cx, o.y + m.cy];
    if (!dansRacine(x, y)) continue;
    const [i, j] = [Math.round(x / RACINE), Math.round(y / RACINE)];
    const [X, Y] = [L.X(x), L.Y(y)];
    if (petit) {
      // Faible grossissement : files de noyaux serrés, coiffe plus claire.
      const v = perlin2(i * 0.7, j * 0.7) * 0.2;
      L.a.globalCompositeOperation = 'multiply';
      L.a.fillStyle = rgb([176, 74, 138], (y > 1150 ? 0.35 : 0.72) + v);
      const w = (8 + v * 9) * s;
      const g = Math.sin(i * 12.9 + j * 78.2) * 4375.85;
      const h = Math.sin(i * 39.3 + j * 11.1) * 2375.31;
      L.a.fillRect(X - w / 2 + (g - Math.floor(g) - 0.5) * 7 * s, Y - w / 2 + (h - Math.floor(h) - 0.5) * 7 * s, w, w);
      continue;
    }
    const pts = [coin(i, j, m.champ), coin(i + 1, j, m.champ), coin(i + 1, j + 1, m.champ), coin(i, j + 1, m.champ)].map(([a, b]) => [L.X(a), L.Y(b)]);
    const p = new Path2D();
    pts.forEach((c, k) => (k ? p.lineTo(...c) : p.moveTo(...c)));
    p.closePath();
    parois.addPath(p);
    const r = graine(m.champ, i, j, 61);
    L.plein(p, { c: rgb([240, 200 + r() * 14, 220], 0.75), h: 0.08 });
    if (s > 0.8) L.grain(p, 1, 0.05);
    const dessine = (q, opt) => L.trait(q, { c: encre, l: 1.25 * s, lid: 3 * s, h: 0.35, id: 'chromosomes', ...opt });
    L.a.lineCap = 'round';
    L.h.lineCap = 'round';
    if (!o.division) {
      const [nx, ny] = [X + (r() - 0.5) * 2.4 * s, Y + (r() - 0.5) * 2.4 * s];
      const nq = 0.88 + r() * 0.2;
      const noyau = patate(r, nx, ny, 5.3 * nq * s, 4.8 * nq * s, r() * 3, 0.07);
      L.plein(noyau, { c: rgb([186, 92, 156], 0.88), id: 'noyau' });
      L.bombe(nx, ny, 5.4 * s, 0.35);
      if (s > 0.8) {
        L.grain(noyau, 1, 0.04);
        L.trait(noyau, { c: rgb([140, 48, 116], 0.6), l: 0.6 * s });
      }
      for (let k = 0; k < 1 + Math.floor(r() * 2); k++) L.plein(ellipse(nx + (r() - 0.5) * 5 * s, ny + (r() - 0.5) * 5 * s, 1.35 * s, 1.35 * s), { c: rgb([120, 26, 98], 0.8), h: 0.2 });
    } else if (o.stade === 1) {
      // Chromosomes en filaments enroulés.
      L.plein(ellipse(X, Y, 5.8 * s, 5.5 * s), { c: rgb([222, 162, 200], 0.7), id: 'chromosomes' });
      for (let k = 0; k < 11; k++) {
        const f = new Path2D();
        const pt = () => {
          const a = r() * TAU;
          const u = Math.sqrt(r()) * 5;
          return [X + Math.cos(a) * u * s, Y + Math.sin(a) * u * s];
        };
        f.moveTo(...pt());
        f.bezierCurveTo(...pt(), ...pt(), ...pt());
        dessine(f, { l: 0.85 * s });
      }
    } else if (o.stade === 2) {
      // Chromosomes rangés au milieu, bras qui dépassent ; fuseau à peine visible.
      const fus = new Path2D();
      for (let k = -4; k <= 4; k++) {
        fus.moveTo(X, Y - 7.6 * s);
        fus.quadraticCurveTo(X + k * 1.5 * s, Y, X, Y + 7.6 * s);
      }
      L.trait(fus, { c: rgb([222, 176, 206], 0.55), l: 0.3 * s });
      const f = new Path2D();
      for (let k = 0; k < 9; k++) {
        const cx = X + (k - 4) * 1.35 * s;
        const v = r() < 0.5 ? 1 : -1;
        f.moveTo(cx, Y + (r() - 0.5) * 1.2 * s);
        f.quadraticCurveTo(cx + (r() - 0.5) * 2 * s, Y + v * 1.6 * s, cx + (r() - 0.5) * 3.4 * s, Y + v * (2.4 + r() * 1.6) * s);
      }
      f.moveTo(X - 5.6 * s, Y);
      f.lineTo(X + 5.6 * s, Y);
      dessine(f, { l: 1.5 * s });
    } else if (o.stade === 3) {
      // Deux lots qui partent vers les deux bouts, bras en V.
      const f = new Path2D();
      for (const v of [-1, 1])
        for (let k = 0; k < 7; k++) {
          const cx = X + (k - 3) * 1.3 * s;
          f.moveTo(cx - (0.5 + r() * 0.5) * s, Y + v * (1.9 + r()) * s);
          f.quadraticCurveTo(X + (k - 3) * 1 * s, Y + v * 5.6 * s, cx + (0.5 + r() * 0.5) * s, Y + v * (2 + r()) * s);
        }
      dessine(f, { l: 1.05 * s });
    } else {
      // Deux noyaux qui se reforment, nouvelle paroi au milieu.
      for (const v of [-1, 1]) L.plein(patate(r, X, Y + v * 5 * s, 4.5 * s, 2.4 * s, 0, 0.08), { c: rgb([138, 34, 112], 0.92), h: 0.4, id: 'chromosomes' });
      const f = new Path2D();
      f.moveTo(X - 7.6 * s, Y + (r() - 0.5) * s);
      f.lineTo(X + 7.6 * s, Y + (r() - 0.5) * s);
      L.trait(f, { c: rgb([196, 112, 162], 0.8), l: 0.8 * s, h: 0.3, id: 'paroi', lid: 2 * s });
    }
  }
  L.a.lineCap = 'butt';
  L.h.lineCap = 'butt';
  if (!petit) {
    L.trait(parois, { c: rgb([198, 124, 166], 0.8), l: 1.5 * s, lid: 2.6 * s, h: 0.4, id: s > 0.9 ? 'paroi' : null });
    if (s > 1.4) L.trait(parois, { c: 'rgba(252,236,244,0.8)', l: 0.45 * s, op: 'source-over' });
  }
  L.trait(forme, { c: rgb([188, 108, 154], 0.8), l: 5 * s, h: 0.4 });
}

// ——— Bactéries du yaourt ———————————————————————————————————————————————————————————————————

function bacteries(L) {
  const { m, s } = L;
  const pas = 19;
  const r0 = L.r + 20;
  // Protéines et graisses du lait : traînées pâles.
  for (let i = Math.floor((m.cx - r0) / 90); i <= Math.ceil((m.cx + r0) / 90); i++)
    for (let j = Math.floor((m.cy - r0) / 90); j <= Math.ceil((m.cy + r0) / 90); j++) {
      const r = graine(m.champ, i, j, 67);
      if (r() < 0.45) continue;
      const p = patate(r, L.X((i + r()) * 90), L.Y((j + r()) * 90), (16 + r() * 22) * s, (12 + r() * 14) * s, r() * 3, 0.2, 14);
      L.plein(p, { c: rgb([206, 220, 242], 0.42), h: 0.08 });
      L.grain(p, 1, 0.09);
    }
  const petit = s < 0.9;
  for (let i = Math.floor((m.cx - r0) / pas); i <= Math.ceil((m.cx + r0) / pas); i++)
    for (let j = Math.floor((m.cy - r0) / pas); j <= Math.ceil((m.cy + r0) / pas); j++) {
      const r = graine(m.champ, i, j, 71);
      if (r() < 0.22) continue;
      let [x, y] = [(i + 0.2 + r() * 0.6) * pas, (j + 0.2 + r() * 0.6) * pas];
      let a = r() * TAU;
      if (petit) {
        L.a.globalCompositeOperation = 'multiply';
        L.a.strokeStyle = rgb([92, 120, 188], s < 0.25 ? 0.35 : 0.7);
        L.a.lineWidth = Math.max(0.5, 0.9 * s);
        L.a.beginPath();
        L.a.moveTo(L.X(x), L.Y(y));
        L.a.lineTo(L.X(x + Math.cos(a) * 9), L.Y(y + Math.sin(a) * 9));
        L.a.stroke();
        continue;
      }
      if (r() < 0.58) {
        // Chaîne de streptocoques (billes de 0,9 µm, souvent par deux).
        const n = 4 + Math.floor(r() * 12);
        const courbe = (r() - 0.5) * 0.5;
        for (let k = 0; k < n; k++) {
          const q = (0.45 + r() * 0.06) * s;
          const p = ellipse(L.X(x), L.Y(y), q * 1.05, q, a);
          L.plein(p, { c: rgb([54, 74, 158], 0.9), id: 'streptocoque' });
          L.bombe(L.X(x), L.Y(y), q * 1.1, 0.5);
          if (L.i) L.trait(p, { l: 0.5 * s, id: 'streptocoque' });
          const d = k % 2 ? 1.02 : 0.88;
          x += Math.cos(a) * d;
          y += Math.sin(a) * d;
          a += courbe + (r() - 0.5) * 0.5;
        }
      } else {
        // Lactobacilles : bâtonnets de 3 à 8 µm, seuls ou bout à bout.
        const n = r() < 0.6 ? 1 : 2 + Math.floor(r() * 2);
        for (let k = 0; k < n; k++) {
          const l = 3 + r() * 5;
          const f = new Path2D();
          const [x1, y1] = [x + Math.cos(a) * l, y + Math.sin(a) * l];
          const b = (r() - 0.5) * 0.7;
          f.moveTo(L.X(x), L.Y(y));
          f.quadraticCurveTo(L.X((x + x1) / 2 - Math.sin(a) * b), L.Y((y + y1) / 2 + Math.cos(a) * b), L.X(x1), L.Y(y1));
          for (const c of [L.a, L.h, L.i]) if (c) c.lineCap = 'round';
          L.trait(f, { c: rgb([78, 98, 178], 0.88), l: 0.8 * s, lid: 1.4 * s, h: 0.5, id: 'lactobacille' });
          if (s > 3) L.trait(f, { c: rgb([150, 168, 220], 0.7), l: 0.25 * s, op: 'source-over' });
          for (const c of [L.a, L.h, L.i]) if (c) c.lineCap = 'butt';
          x = x1 + Math.cos(a) * 0.6;
          y = y1 + Math.sin(a) * 0.6;
          a += (r() - 0.5) * 0.35;
        }
      }
    }
}

// ——— Frottis de sang —————————————————————————————————————————————————————————————————————————

/** Globule rouge : disque rose, creusé au centre (plus pâle). Quelques variantes. */
function globuleRouge(d, k) {
  const t = Math.max(3, Math.min(120, Math.round(d)));
  const cle = `gr${t}-${k}`;
  if (sprites.has(cle)) return sprites.get(cle);
  const r = alea(501 + k * 13);
  const pal = 0.3 + r() * 0.16;
  const dec = [(r() - 0.5) * 0.12, (r() - 0.5) * 0.12];
  const faire = (f) => {
    const c = document.createElement('canvas');
    c.width = c.height = t + 4;
    f(c.getContext('2d'), (t + 4) / 2, t / 2);
    return c;
  };
  const contour = (c, q) => {
    const rr = alea(900 + k);
    const pts = [];
    for (let n = 0; n < 9; n++) {
      const a = (n / 9) * TAU;
      const u = q * (1 + (rr() - 0.5) * 0.07);
      pts.push([c + Math.cos(a) * u, c + Math.sin(a) * u]);
    }
    return boucle(pts);
  };
  const o = {
    a: faire((g, c, q) => {
      const d1 = g.createRadialGradient(c + dec[0] * q, c + dec[1] * q, 0, c, c, q);
      d1.addColorStop(0, 'rgb(250,224,216)');
      d1.addColorStop(pal, 'rgb(243,204,196)');
      d1.addColorStop(Math.min(0.9, pal + 0.32), 'rgb(222,150,142)');
      d1.addColorStop(0.93, 'rgb(214,136,130)');
      d1.addColorStop(1, 'rgb(226,164,156)');
      g.fillStyle = d1;
      g.fill(contour(c, q));
    }),
    h: faire((g, c, q) => {
      const d1 = g.createRadialGradient(c, c, 0, c, c, q);
      d1.addColorStop(0, 'rgba(255,255,255,0.1)');
      d1.addColorStop(pal, 'rgba(255,255,255,0.16)');
      d1.addColorStop(0.75, 'rgba(255,255,255,0.45)');
      d1.addColorStop(0.96, 'rgba(255,255,255,0.3)');
      d1.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = d1;
      g.fill(contour(c, q));
    }),
  };
  sprites.set(cle, o);
  return o;
}

/** Globules blancs : grille de 260 µm (rares), et un premier tout près du départ de la zone. */
export function globulesBlancs(z, cx, cy, q) {
  const pas = 260;
  const res = [];
  for (let i = Math.floor((cx - q) / pas) - 1; i <= Math.ceil((cx + q) / pas) + 1; i++)
    for (let j = Math.floor((cy - q) / pas) - 1; j <= Math.ceil((cy + q) / pas) + 1; j++) {
      const r = graine(z, i, j, 73);
      const premier = i === 0 && j === 0;
      if (!premier && r() < 0.3) continue;
      const x = premier ? 46 + r() * 30 : (i + r() * 0.8) * pas;
      const y = premier ? -30 + r() * 60 : (j + r() * 0.8) * pas;
      const u = r();
      res.push({ x, y, type: premier || u < 0.62 ? 'neutrophile' : u < 0.92 ? 'lymphocyte' : 'monocyte', k: i * 97 + j });
    }
  return res;
}

function sang(L) {
  const { m, s } = L;
  const d = SANG.rouge * s;
  const blancs = globulesBlancs(m.champ, m.cx, m.cy, L.r + 20);
  const pas = 8.9;
  const q = L.r + 6;
  if (d < 2.2) {
    // Au ×4, les globules ne se distinguent plus : un voile rose finement grenu.
    const tout = new Path2D();
    tout.rect(0, 0, L.N, L.N);
    L.plein(tout, { c: 'rgb(246,214,208)' });
    const r = graine(m.champ, 1, 79);
    L.a.globalCompositeOperation = 'multiply';
    for (let k = 0; k < 26000; k++) {
      L.a.fillStyle = r() < 0.75 ? 'rgba(222,150,142,0.5)' : 'rgba(255,240,236,0.6)';
      L.a.fillRect(r() * L.N, r() * L.N, 1.6, 1.6);
    }
  } else {
    const libre = (x, y) => !blancs.some((b) => Math.hypot(b.x - x, b.y - y) < 9.6);
    for (let i = Math.floor((m.cx - q) / pas); i <= Math.ceil((m.cx + q) / pas); i++)
      for (let j = Math.floor((m.cy - q) / pas); j <= Math.ceil((m.cy + q) / pas); j++) {
        // Hachage rapide : des dizaines de milliers de globules au ×10.
        let n = (Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(m.champ + 11, 2246822519)) | 0;
        n = Math.imul(n ^ (n >>> 15), 2246822519);
        n = Math.imul(n ^ (n >>> 13), 3266489917);
        n = (n ^ (n >>> 16)) >>> 0;
        const [u, v, w] = [(n & 1023) / 1023, ((n >>> 10) & 1023) / 1023, ((n >>> 20) & 1023) / 1023];
        const x = (i + 0.5 + (u - 0.5) * 0.62 + (j % 2 ? 0.5 : 0)) * pas;
        const y = (j + 0.5 + (v - 0.5) * 0.62) * pas;
        if (w < 0.1 + 0.16 * (perlin2(x * 0.012, y * 0.012 + m.champ) + 0.5) || !libre(x, y)) {
          if (w > 0.035 && d > 6 && libre(x, y)) {
            const r = graine(i, j, m.champ, 83);
            const p = patate(r, L.X(x), L.Y(y), (SANG.plaquette / 2) * s, (SANG.plaquette / 2) * 0.85 * s, r() * 3, 0.18);
            L.plein(p, { c: rgb([190, 158, 208], 0.8), h: 0.25, id: s > 0.9 ? 'plaquette' : null });
            L.plein(ellipse(L.X(x), L.Y(y), 0.6 * s, 0.55 * s), { c: rgb([138, 90, 168], 0.75) });
            if (L.i) L.trait(p, { l: 1 * s, id: 'plaquette' });
          }
          continue;
        }
        const k = n % 7;
        const spr = globuleRouge(d, k);
        const t = d * (0.95 + u * 0.12) + 4;
        const [X, Y] = [L.X(x) - t / 2, L.Y(y) - t / 2];
        L.a.globalCompositeOperation = 'multiply';
        L.a.drawImage(spr.a, X, Y, t, t);
        if (d > 6) L.h.drawImage(spr.h, X, Y, t, t);
        if (s > 0.9 && L.i) L.plein(ellipse(L.X(x), L.Y(y), d * 0.48, d * 0.48), { id: 'globule-rouge' });
      }
  }
  for (const b of blancs) {
    const r = graine(b.k, 89);
    const [X, Y] = [L.X(b.x), L.Y(b.y)];
    const lym = b.type === 'lymphocyte';
    const ray = ((lym ? 9.6 : b.type === 'monocyte' ? 16 : SANG.blanc) / 2) * s;
    const p = patate(r, X, Y, ray, ray * 0.96, r() * 3, 0.05);
    L.plein(p, { c: lym ? rgb([176, 200, 236], 0.9) : b.type === 'monocyte' ? rgb([206, 212, 230], 0.95) : rgb([244, 222, 226], 0.95), h: 0.3, id: 'globule-blanc' });
    if (ray < 2) {
      L.plein(ellipse(X, Y, Math.max(0.8, ray * 0.7), Math.max(0.8, ray * 0.7)), { c: rgb([110, 62, 150], 0.9) });
      continue;
    }
    if (!lym && s > 0.9)
      for (let k = 0; k < 90; k++) {
        const a = r() * TAU;
        const u = Math.sqrt(r()) * ray * 0.92;
        L.plein(ellipse(X + Math.cos(a) * u, Y + Math.sin(a) * u, 0.17 * s, 0.17 * s), { c: rgb([204, 150, 184], 0.6) });
      }
    const encre = rgb([112, 62, 156], 0.92);
    const noyau = new Path2D();
    if (lym) noyau.addPath(patate(r, X + ray * 0.06, Y, ray * 0.8, ray * 0.78, 0, 0.04));
    else if (b.type === 'monocyte') noyau.addPath(patate(r, X, Y - ray * 0.05, ray * 0.68, ray * 0.45, r() * 3, 0.2));
    else {
      // Noyau à plusieurs lobes reliés par de fins ponts.
      const n = 3 + Math.floor(r() * 2);
      const a0 = r() * TAU;
      let av = null;
      const ponts = new Path2D();
      for (let k = 0; k < n; k++) {
        const a = a0 + (k / n) * 4.4;
        const c = [X + Math.cos(a) * ray * 0.44, Y + Math.sin(a) * ray * 0.44];
        noyau.addPath(patate(r, c[0], c[1], ray * (0.3 + r() * 0.07), ray * 0.25, a + 1.4, 0.12));
        if (av) {
          ponts.moveTo(...av);
          ponts.lineTo(...c);
        }
        av = c;
      }
      L.trait(ponts, { c: encre, l: ray * 0.13 });
    }
    L.plein(noyau, { c: encre, h: 0.3 });
    if (s > 0.9) L.grain(noyau, 1, 0.05);
    L.trait(p, { c: rgb([196, 160, 200], 0.6), l: 0.35 * s, h: 0.2 });
  }
}

// ——— Tissu musculaire strié ————————————————————————————————————————————————————————————————

const stries = new Map();
function motifStries(g, periode) {
  const t = Math.max(3, Math.round(periode * 4));
  if (!stries.has(t)) {
    const c = document.createElement('canvas');
    c.width = t;
    c.height = 8;
    const k = c.getContext('2d');
    for (let x = 0; x < t; x++) {
      const u = x / t;
      const v = 0.5 + 0.5 * Math.cos(u * TAU);
      const fin = Math.exp(-(((u - 0.5) / 0.05) ** 2)) * 0.25; // fine ligne au milieu de la bande claire
      const q = Math.min(1, v * v * 0.9 + fin);
      k.fillStyle = `rgb(${252 - q * 42},${240 - q * 88},${244 - q * 66})`;
      k.fillRect(x, 0, 1, 8);
    }
    stries.set(t, c);
  }
  return [g.createPattern(stries.get(t), 'repeat'), t];
}
function bordMuscle(z, j, x) {
  const r = graine(z, j, 97);
  return j * MUSCLE.fibre + (r() - 0.5) * 16 + perlin2(x * 0.0028 + 7, j * 0.12) * 34 + perlin2(x * 0.02, j * 3.1) * 2.4;
}

function muscle(L) {
  const { m, s, r: q } = L;
  const z = m.champ;
  const P = MUSCLE.fibre;
  const tout = new Path2D();
  tout.rect(0, 0, L.N, L.N);
  L.plein(tout, { c: 'rgb(252,242,245)', id: s > 0.9 ? 'conjonctif' : null });
  // Fibrilles du tissu conjonctif.
  const pasX = Math.max(6, 12 / s);
  for (let j = Math.floor((m.cy - q) / P) - 2; j <= Math.ceil((m.cy + q) / P) + 2; j++) {
    const r = graine(z, j, 101);
    const j2 = 2.2 + r() * 2.6; // espace entre deux fibres
    const p = new Path2D();
    const mil = new Path2D();
    const xs = [];
    for (let x = m.cx - q - pasX; x <= m.cx + q + pasX; x += pasX) xs.push(x);
    xs.forEach((x, k) => {
      const Y = L.Y(bordMuscle(z, j, x) + j2 / 2);
      if (k) p.lineTo(L.X(x), Y);
      else p.moveTo(L.X(x), Y);
      const M = L.Y(bordMuscle(z, j, x));
      if (k) mil.lineTo(L.X(x), M);
      else mil.moveTo(L.X(x), M);
    });
    [...xs].reverse().forEach((x) => p.lineTo(L.X(x), L.Y(bordMuscle(z, j + 1, x) - j2 / 2)));
    p.closePath();
    L.trait(mil, { c: rgb([214, 168, 192], 0.7), l: 0.8 * s, h: 0.15 });
    const t = r();
    L.plein(p, { c: rgb([240 - t * 12, 176 + t * 16, 194 + t * 8], 0.95), h: 0.3, id: 'fibre' });
    // Stries transversales : à partir du ×40.
    const per = MUSCLE.strie * s;
    if (per > 2.2) {
      const [motif, tuile] = motifStries(L.a, per);
      const k = per / tuile;
      const a = (r() - 0.5) * 0.12;
      motif.setTransform(new DOMMatrix([k, a * k, a, 1, L.X(0) + r() * per, L.Y(0)]));
      L.a.save();
      L.a.globalCompositeOperation = 'multiply';
      L.a.globalAlpha = Math.min(1, (per - 2.2) / 2.5 + 0.35);
      L.a.fillStyle = motif;
      L.a.fill(p);
      L.a.restore();
    }
    // Fibrilles en long.
    if (s > 0.35)
      for (let k = 1; k < 9; k++) {
        const f = new Path2D();
        xs.forEach((x, n) => {
          const [y0, y1] = [bordMuscle(z, j, x), bordMuscle(z, j + 1, x)];
          const Y = L.Y(y0 + ((y1 - y0) * (k + 0.3 * Math.sin(k * 7 + j))) / 9);
          if (n) f.lineTo(L.X(x), Y);
          else f.moveTo(L.X(x), Y);
        });
        L.trait(f, { c: rgb([222, 140, 168], 0.32), l: 0.9 * s, h: 0.07 });
      }
    L.trait(p, { c: rgb([206, 118, 152], 0.6), l: 0.9 * s, h: 0.2 });
    // Noyaux allongés, sur le bord de la fibre.
    const pn = 85;
    for (let i = Math.floor((m.cx - q) / pn) - 1; i <= Math.ceil((m.cx + q) / pn) + 1; i++) {
      const rn = graine(z, i, j, 103);
      if (rn() < 0.25) continue;
      const x = (i + rn()) * pn;
      const haut = rn() < 0.5;
      const y = haut ? bordMuscle(z, j, x) + j2 / 2 + 1.5 : bordMuscle(z, j + 1, x) - j2 / 2 - 1.5;
      const pente = Math.atan2(bordMuscle(z, j, x + 8) - bordMuscle(z, j, x - 8), 16);
      const n = patate(rn, L.X(x), L.Y(y), (5 + rn() * 2) * s, (1.4 + rn() * 0.5) * s, pente, 0.06);
      L.plein(n, { c: rgb([124, 72, 156], 0.88), h: 0.3, id: 'noyau' });
      if (L.i) L.trait(n, { l: 1.4 * s, id: 'noyau' });
      if (s > 0.9) L.grain(n, 1, 0.04);
    }
  }
}

// ——— Ce qui se glisse dans toute préparation ————————————————————————————————————————————————

/** Bulles d'air prises sous la lamelle : rares, bord noir épais, centre très clair. */
function bulles(L) {
  const { m, s } = L;
  const pas = 1500;
  const q = L.r + 200;
  for (let i = Math.floor((m.cx - q) / pas) - 1; i <= Math.ceil((m.cx + q) / pas) + 1; i++)
    for (let j = Math.floor((m.cy - q) / pas) - 1; j <= Math.ceil((m.cy + q) / pas) + 1; j++) {
      const r = graine(m.champ, i, j, m.prep.length, 107);
      const [x, y, ray] = [(i + r()) * pas, (j + r()) * pas, 50 + r() * 110];
      if (r() < 0.45 || (Math.abs(i * pas) < 1500 && Math.hypot(x, y) < 520)) continue;
      const [X, Y, Q] = [L.X(x), L.Y(y), ray * s];
      const g = L.a.createRadialGradient(X, Y, Q * 0.55, X, Y, Q);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.5, 'rgba(238,236,228,1)');
      g.addColorStop(0.74, 'rgba(120,114,100,1)');
      g.addColorStop(0.9, 'rgba(34,30,26,1)');
      g.addColorStop(0.97, 'rgba(120,114,100,1)');
      g.addColorStop(1, 'rgba(255,255,255,1)');
      L.plein(ellipse(X, Y, Q, Q), { c: g });
      if (L.i) {
        L.i.fillStyle = 'rgb(255,255,255)';
        L.i.fill(ellipse(X, Y, Q, Q));
      }
    }
}

const PEINTRES = { oignon, elodee, joue, levure: levures, paramecie: paramecies, racine, bacteries, sang, muscle };
/** Préparations où quelque chose bouge (à partir de l'objectif indiqué). */
const VIVANTES = { paramecie: 4, elodee: 40 };
export const vivante = (m) => !!VIVANTES[m.prep] && m.objectif >= VIVANTES[m.prep];

/**
 * Peint la préparation `m` (prep, objectif, colorant, champ, cx, cy) dans trois contextes 2D
 * carrés de N pixels ; `i` peut être null. `t` : temps en secondes (mouvement).
 */
export function peindre(a, h, i, m, N, t = 0) {
  a.globalCompositeOperation = 'source-over';
  a.fillStyle = '#fff';
  a.fillRect(0, 0, N, N);
  h.globalCompositeOperation = 'source-over';
  h.fillStyle = '#000';
  h.fillRect(0, 0, N, N);
  if (i) {
    i.fillStyle = 'rgb(255,255,255)';
    i.fillRect(0, 0, N, N);
  }
  if (!m.prep) return;
  const L = new Lame(a, h, i, m, N);
  PEINTRES[m.prep](L, t);
  if (['oignon', 'elodee', 'joue', 'levure', 'paramecie'].includes(m.prep)) bulles(L);
  a.globalCompositeOperation = 'source-over';
}

/** Cadre de comptage : côté en part du diamètre du champ, ou null. */
export function cadreComptage(m) {
  if (m.objectif !== 40) return null;
  return m.prep === 'levure' ? CADRE / champ(40) : m.prep === 'racine' ? CADRE_RACINE / champ(40) : null;
}

/**
 * Structures touchées autour d'un point (x, y de 0 à 1 dans le champ) : la première est celle
 * sous le doigt, les suivantes sont à moins de `rayon` (part du champ).
 */
export function structuresEn(i, m, N, x, y, rayon = 0.012) {
  const px = N / 2 + (x - 0.5) * N * MARGE;
  const py = N / 2 + (y - 0.5) * N * MARGE;
  const q = Math.max(2, Math.round(rayon * N * MARGE));
  const im = i.getImageData(Math.round(px) - q, Math.round(py) - q, 2 * q + 1, 2 * q + 1).data;
  const noms = STRUCTURES_LAME[m.prep];
  const dist = new Map();
  for (let v = 0; v <= 2 * q; v++)
    for (let u = 0; u <= 2 * q; u++) {
      const k = (v * (2 * q + 1) + u) * 4;
      for (let n = 1; n <= noms.length; n++)
        if (Math.abs(im[k] - n * 40) < 6 && Math.abs(im[k + 1] - (255 - n * 40)) < 6 && Math.abs(im[k + 2] - n * 20) < 6) {
          const d = Math.hypot(u - q, v - q);
          if (d <= q && d < (dist.get(n) ?? 1e9)) dist.set(n, d);
        }
    }
  return [...dist.entries()].sort((p1, p2) => p1[1] - p2[1]).map(([n]) => noms[n - 1].id);
}
