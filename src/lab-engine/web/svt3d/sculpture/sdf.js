// Sculpture d'animaux par champs de distance (SDF) : chaque masse anatomique (muscle, os sous la
// peau, sabot...) est une forme simple (ellipsoïde, cône arrondi) ; les formes sont fondues entre
// elles par des unions douces, comme de la terre à modeler, ce qui donne une peau continue. Le
// script scripts/sculpture/generer.mjs en tire un maillage (surface nets), le colore et le range
// dans public/modeles/animaux. Chaque forme porte l'os qui l'entraîne (poids de peau) et une
// étiquette de matière (robe, corne, crins...). Code pur, sans three.js : partagé par le script
// (Node) et par le site (squelette d'animation).

/** Union douce polynomiale (raccord arrondi de largeur k). */
export function smin(a, b, k) {
  if (k <= 0) return a < b ? a : b;
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return (a < b ? a : b) - h * h * k * 0.25;
}
export const smax = (a, b, k) => -smin(-a, -b, k);

const norme = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

/** Matrice de rotation (angles d'Euler XYZ, en radians), rangée par lignes. */
function rotation([ax, ay, az]) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay), Math.cos(az), Math.sin(az)];
  // R = Rx · Ry · Rz (comme THREE.Euler 'XYZ').
  return [
    cy * cz, -cy * sz, sy,
    cx * sz + sx * sy * cz, cx * cz - sx * sy * sz, -sx * cy,
    sx * sz - cx * sy * cz, sx * cz + cx * sy * sz, cx * cy,
  ];
}

/**
 * Aplatissement : la forme est écrasée du facteur f le long de l'axe `axe` passant par `o`.
 * Renvoie une fonction qui transforme le point et le facteur de distance.
 */
function aplatisseur(o, axe, f) {
  if (!axe || f === 1) return null;
  const n = norme(axe);
  const g = 1 / f - 1;
  return (x, y, z, out) => {
    const s = ((x - o[0]) * n[0] + (y - o[1]) * n[1] + (z - o[2]) * n[2]) * g;
    out[0] = x + s * n[0];
    out[1] = y + s * n[1];
    out[2] = z + s * n[2];
  };
}

/**
 * Ellipsoïde de centre c et de demi-axes r, tourné de `rot` (Euler XYZ). Distance approchée
 * d'Inigo Quilez (exacte sur la surface, bonne près d'elle).
 */
export function ellipsoide(c, r, { rot = null, ...meta } = {}) {
  const R = rot ? rotation(rot) : null;
  const [rx, ry, rz] = r;
  const m = Math.max(rx, ry, rz);
  return {
    ...meta,
    type: 'ellipsoide',
    boite: [c[0] - m, c[1] - m, c[2] - m, c[0] + m, c[1] + m, c[2] + m],
    d(x, y, z) {
      let px = x - c[0];
      let py = y - c[1];
      let pz = z - c[2];
      if (R) {
        // Repère local : Rᵀ · p.
        const lx = R[0] * px + R[3] * py + R[6] * pz;
        const ly = R[1] * px + R[4] * py + R[7] * pz;
        const lz = R[2] * px + R[5] * py + R[8] * pz;
        px = lx;
        py = ly;
        pz = lz;
      }
      const k0 = Math.hypot(px / rx, py / ry, pz / rz);
      const k1 = Math.hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz));
      return k1 > 1e-9 ? (k0 * (k0 - 1)) / k1 : -Math.min(rx, ry, rz);
    },
  };
}

/**
 * Cône arrondi de a (rayon r1) à b (rayon r2) : membre, cou, muscle allongé (distance exacte
 * d'Inigo Quilez). `aplat` : [axe, f] écrase la section le long de l'axe (cou plat, canon...).
 */
export function cone(a, b, r1, r2, { aplat = null, ...meta } = {}) {
  const ba = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const l2 = ba[0] * ba[0] + ba[1] * ba[1] + ba[2] * ba[2];
  const rr = r1 - r2;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  const ap = aplat ? aplatisseur(a, aplat[0], aplat[1]) : null;
  const fd = aplat ? Math.min(1, aplat[1]) : 1;
  const q = [0, 0, 0];
  const m = Math.max(r1, r2);
  return {
    ...meta,
    type: 'cone',
    boite: [Math.min(a[0], b[0]) - m, Math.min(a[1], b[1]) - m, Math.min(a[2], b[2]) - m, Math.max(a[0], b[0]) + m, Math.max(a[1], b[1]) + m, Math.max(a[2], b[2]) + m],
    d(x, y, z) {
      if (ap) {
        ap(x, y, z, q);
        x = q[0];
        y = q[1];
        z = q[2];
      }
      const pax = x - a[0];
      const pay = y - a[1];
      const paz = z - a[2];
      const yy = pax * ba[0] + pay * ba[1] + paz * ba[2];
      const zz = yy - l2;
      const qx = pax * l2 - ba[0] * yy;
      const qy = pay * l2 - ba[1] * yy;
      const qz = paz * l2 - ba[2] * yy;
      const x2 = qx * qx + qy * qy + qz * qz;
      const y2 = yy * yy * l2;
      const z2 = zz * zz * l2;
      const k = Math.sign(rr) * rr * rr * x2;
      let d;
      if (Math.sign(zz) * a2 * z2 > k) d = Math.sqrt(x2 + z2) * il2 - r2;
      else if (Math.sign(yy) * a2 * y2 < k) d = Math.sqrt(x2 + y2) * il2 - r1;
      else d = (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1;
      return d * fd;
    },
  };
}

/** Demi-espace sous le plan (point o, normale n sortante) : pour couper (sole du sabot...). */
export function plan(o, n, meta = {}) {
  const u = norme(n);
  return {
    ...meta,
    type: 'plan',
    boite: null,
    d: (x, y, z) => (x - o[0]) * u[0] + (y - o[1]) * u[1] + (z - o[2]) * u[2],
  };
}

/** Tube lisse : suite de cônes arrondis passant par des points, de rayons donnés. */
export function tube(points, rayons, meta = {}) {
  const r = typeof rayons === 'number' ? points.map(() => rayons) : rayons;
  return points.slice(1).map((p, i) => cone(points[i], p, r[i], r[i + 1], meta));
}

/**
 * Scène : liste d'éléments { forme, op: '+' (union), '-' (creuser), '&' (couper), k (fondu),
 * os, matiere }. Les éléments sont appliqués dans l'ordre. Le calcul saute les formes dont la
 * boîte est trop loin pour changer le résultat (exact pour les unions et les creusements).
 */
export function scene(elements) {
  const liste = elements.flat(Infinity).filter(Boolean).map((e) => ({ op: '+', k: 0.04, ...e }));
  const n = liste.length;
  const B = liste.map((e) => e.boite);
  const distBoite = (b, x, y, z) => {
    const dx = Math.max(b[0] - x, 0, x - b[3]);
    const dy = Math.max(b[1] - y, 0, y - b[4]);
    const dz = Math.max(b[2] - z, 0, z - b[5]);
    return Math.hypot(dx, dy, dz);
  };
  return {
    elements: liste,
    boite() {
      const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
      for (const e of liste)
        if (e.op === '+' && e.boite)
          for (let i = 0; i < 3; i++) {
            b[i] = Math.min(b[i], e.boite[i]);
            b[i + 3] = Math.max(b[i + 3], e.boite[i + 3]);
          }
      // Une intersection ne peut que réduire la boîte.
      for (const e of liste)
        if (e.op === '&' && e.boite)
          for (let i = 0; i < 3; i++) {
            b[i] = Math.max(b[i], e.boite[i] - e.k);
            b[i + 3] = Math.min(b[i + 3], e.boite[i + 3] + e.k);
          }
      return b;
    },
    d(x, y, z) {
      let d = 1e9;
      for (let i = 0; i < n; i++) {
        const e = liste[i];
        const b = B[i];
        // Hors de sa boîte, une forme est au moins à la distance de la boîte : on peut la sauter
        // quand elle ne peut plus changer le résultat.
        const db = b ? distBoite(b, x, y, z) : 0;
        if (e.op === '+') {
          if (db > 0 && db - e.k > d) continue;
          d = smin(d, e.d(x, y, z), e.k);
        } else if (e.op === '-') {
          if (db > 0 && db >= e.k - d) continue;
          d = smax(d, -e.d(x, y, z), e.k);
        } else d = smax(d, e.d(x, y, z), e.k);
      }
      return d;
    },
  };
}

/**
 * Sous-scène employée comme une seule forme, gonflée de `decalage` : couche de plumes qui épouse
 * le corps (corps gonflé, coupé par la région que couvre la couche), carapace...
 */
export function groupe(elements, { decalage = 0, ...meta } = {}) {
  const s = scene(elements);
  const b = s.boite();
  return {
    ...meta,
    type: 'groupe',
    boite: [b[0] - decalage, b[1] - decalage, b[2] - decalage, b[3] + decalage, b[4] + decalage, b[5] + decalage],
    d: (x, y, z) => s.d(x, y, z) - decalage,
  };
}

/** Symétrique gauche/droite (z → -z) d'une liste de constructeurs. */
export function paire(f) {
  return [f(1, 'G'), f(-1, 'D')];
}
