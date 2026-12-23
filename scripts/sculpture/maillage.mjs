// Maillage d'une scène SDF : grille à bande étroite, surface nets, projection sur la surface,
// normales par gradient, occlusion ambiante, poids de peau et matières tirés des formes.

const signe = (v) => v < 0;

/** Valeurs de la SDF sur une grille (pas h), calcul exact seulement près de la surface. */
export function grille(sdf, boite, h, marge = 3) {
  const x0 = boite[0] - marge * h;
  const y0 = boite[1] - marge * h;
  const z0 = boite[2] - marge * h;
  const nx = Math.ceil((boite[3] - boite[0]) / h) + 2 * marge + 1;
  const ny = Math.ceil((boite[4] - boite[1]) / h) + 2 * marge + 1;
  const nz = Math.ceil((boite[5] - boite[2]) / h) + 2 * marge + 1;
  const F = new Float32Array(nx * ny * nz);
  // Grille grossière (pas 4h) pour repérer les blocs proches de la surface.
  const G = 4;
  const cx = Math.ceil((nx - 1) / G) + 1;
  const cy = Math.ceil((ny - 1) / G) + 1;
  const cz = Math.ceil((nz - 1) / G) + 1;
  const C = new Float32Array(cx * cy * cz);
  for (let k = 0; k < cz; k++)
    for (let j = 0; j < cy; j++)
      for (let i = 0; i < cx; i++) C[i + cx * (j + cy * k)] = sdf.d(x0 + i * G * h, y0 + j * G * h, z0 + k * G * h);
  const seuil = G * h * 1.9;
  let exacts = 0;
  for (let K = 0; K < cz - 1; K++)
    for (let J = 0; J < cy - 1; J++)
      for (let I = 0; I < cx - 1; I++) {
        let m = Infinity;
        let s = 0;
        for (let c = 0; c < 8; c++) {
          const v = C[I + (c & 1) + cx * (J + ((c >> 1) & 1) + cy * (K + (c >> 2)))];
          if (Math.abs(v) < m) m = Math.abs(v);
          s += v;
        }
        const proche = m < seuil;
        const iMax = Math.min(nx - 1, (I + 1) * G);
        const jMax = Math.min(ny - 1, (J + 1) * G);
        const kMax = Math.min(nz - 1, (K + 1) * G);
        for (let k = K * G; k <= kMax; k++)
          for (let j = J * G; j <= jMax; j++)
            for (let i = I * G; i <= iMax; i++) {
              const idx = i + nx * (j + ny * k);
              if (proche) {
                F[idx] = sdf.d(x0 + i * h, y0 + j * h, z0 + k * h);
                exacts++;
              } else F[idx] = s / 8;
            }
      }
  return { F, nx, ny, nz, x0, y0, z0, h, exacts };
}

/** Surface nets : un sommet par cellule traversée, un quadrilatère par arête traversée. */
export function surfaceNets({ F, nx, ny, nz, x0, y0, z0, h }) {
  const cellule = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
  const pos = [];
  const at = (i, j, k) => F[i + nx * (j + ny * k)];
  const ci = (i, j, k) => i + (nx - 1) * (j + (ny - 1) * k);
  const coins = [
    [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
  ];
  const aretes = [];
  for (let a = 0; a < 8; a++)
    for (let b = a + 1; b < 8; b++) {
      const d = coins[a].reduce((s, v, q) => s + Math.abs(v - coins[b][q]), 0);
      if (d === 1) aretes.push([a, b]);
    }
  const v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let masque = 0;
        for (let c = 0; c < 8; c++) {
          v[c] = at(i + coins[c][0], j + coins[c][1], k + coins[c][2]);
          if (signe(v[c])) masque |= 1 << c;
        }
        if (masque === 0 || masque === 255) continue;
        let sx = 0;
        let sy = 0;
        let sz = 0;
        let n = 0;
        for (const [a, b] of aretes) {
          if (signe(v[a]) === signe(v[b])) continue;
          const t = v[a] / (v[a] - v[b]);
          sx += coins[a][0] + t * (coins[b][0] - coins[a][0]);
          sy += coins[a][1] + t * (coins[b][1] - coins[a][1]);
          sz += coins[a][2] + t * (coins[b][2] - coins[a][2]);
          n++;
        }
        cellule[ci(i, j, k)] = pos.length / 3;
        pos.push(x0 + (i + sx / n) * h, y0 + (j + sy / n) * h, z0 + (k + sz / n) * h);
      }
  const idx = [];
  const quad = (ca, cb, cc, cd, inverse) => {
    let [a, b, c, d] = [cellule[ca], cellule[cb], cellule[cc], cellule[cd]];
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (inverse) [b, d] = [d, b];
    // Coupe selon la plus courte diagonale.
    const L = (p, q) => (pos[p * 3] - pos[q * 3]) ** 2 + (pos[p * 3 + 1] - pos[q * 3 + 1]) ** 2 + (pos[p * 3 + 2] - pos[q * 3 + 2]) ** 2;
    if (L(a, c) <= L(b, d)) idx.push(a, b, c, a, c, d);
    else idx.push(a, b, d, b, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const s0 = signe(at(i, j, k));
        // Arête x : cellules autour dans le plan (y, z).
        if (i < nx - 1 && s0 !== signe(at(i + 1, j, k)))
          quad(ci(i, j - 1, k - 1), ci(i, j, k - 1), ci(i, j, k), ci(i, j - 1, k), !s0);
        if (j < ny - 1 && s0 !== signe(at(i, j + 1, k)))
          quad(ci(i - 1, j, k - 1), ci(i - 1, j, k), ci(i, j, k), ci(i, j, k - 1), !s0);
        if (k < nz - 1 && s0 !== signe(at(i, j, k + 1)))
          quad(ci(i - 1, j - 1, k), ci(i, j - 1, k), ci(i, j, k), ci(i - 1, j, k), !s0);
      }
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx) };
}

export function gradient(sdf, x, y, z, e) {
  const gx = sdf.d(x + e, y, z) - sdf.d(x - e, y, z);
  const gy = sdf.d(x, y + e, z) - sdf.d(x, y - e, z);
  const gz = sdf.d(x, y, z + e) - sdf.d(x, y, z - e);
  const l = Math.hypot(gx, gy, gz) || 1;
  return [gx / l, gy / l, gz / l];
}

/** Ramène chaque sommet sur la surface (pas de Newton) et calcule les normales. */
export function projeter(sdf, positions, h) {
  const n = positions.length / 3;
  const normales = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let x = positions[i * 3];
    let y = positions[i * 3 + 1];
    let z = positions[i * 3 + 2];
    for (let it = 0; it < 3; it++) {
      const d = sdf.d(x, y, z);
      if (Math.abs(d) < 1e-5) break;
      const g = gradient(sdf, x, y, z, h * 0.25);
      const s = Math.max(-h, Math.min(h, d));
      x -= g[0] * s;
      y -= g[1] * s;
      z -= g[2] * s;
    }
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    normales.set(gradient(sdf, x, y, z, h * 0.35), i * 3);
  }
  return normales;
}

/** Occlusion ambiante tirée du champ de distance (creux, plis, dessous du ventre). */
export function occlusion(sdf, positions, normales, { pas = 0.03, n = 5, force = 1.6, sol = null, etalon = false } = {}) {
  const N = positions.length / 3;
  const ao = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const [x, y, z] = [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
    const [a, b, c] = [normales[i * 3], normales[i * 3 + 1], normales[i * 3 + 2]];
    // `etalon` : les champs approchés (ellipsoïdes, unions douces, couches gonflées) croissent moins
    // vite que la vraie distance ; on mesure leur pente juste au-dessus du point pour ne pas
    // prendre ce défaut pour un creux.
    let pente = 1;
    if (etalon) {
      const e = pas * 0.3;
      pente = Math.max(0.5, Math.min(1, sdf.d(x + a * e, y + b * e, z + c * e) / e));
    }
    let occ = 0;
    let w = 1;
    for (let s = 1; s <= n; s++) {
      const hh = pas * s;
      let d = sdf.d(x + a * hh, y + b * hh, z + c * hh);
      if (sol != null) d = Math.min(d, (y + b * hh - sol) * pente);
      occ += (hh * pente - d) * w;
      w *= 0.7;
    }
    ao[i] = Math.max(0, Math.min(1, 1 - (force * occ) / (pas * 2.2)));
  }
  return ao;
}

/**
 * Poids des os et des matières : chaque forme pèse d'autant plus que le sommet est près d'elle
 * (fondu de largeur `douceur`). `separer` : deux listes d'os qui ne se mélangent jamais (une main
 * proche d'un vêtement ne doit pas l'entraîner). Renvoie 4 os par sommet et un poids par matière.
 */
export function influences(elements, positions, osNoms, matieres, { douceur = 0.025, douceurMatiere = null, separer = null } = {}) {
  const N = positions.length / 3;
  const si = new Uint8Array(N * 4);
  const sw = new Uint8Array(N * 4);
  const mats = matieres.map(() => new Float32Array(N));
  const formes = elements.filter((e) => e.op === '+');
  const iOs = formes.map((e) => osNoms.indexOf(e.os));
  const iMat = formes.map((e) => matieres.indexOf(e.matiere ?? matieres[0]));
  formes.forEach((e, k) => {
    if (iOs[k] < 0) throw new Error(`os inconnu : ${e.os}`);
    if (iMat[k] < 0) throw new Error(`matière inconnue : ${e.matiere}`);
  });
  const camp = formes.map((e) => (separer ? separer.findIndex((l) => l.includes(e.os)) : -1));
  const d = new Float32Array(formes.length);
  const wOs = new Float32Array(osNoms.length);
  const wMat = new Float32Array(matieres.length);
  for (let i = 0; i < N; i++) {
    const [x, y, z] = [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
    let dmin = Infinity;
    let ici = -1;
    for (let k = 0; k < formes.length; k++) {
      d[k] = formes[k].d(x, y, z);
      if (d[k] < dmin) {
        dmin = d[k];
        ici = camp[k];
      }
    }
    wOs.fill(0);
    wMat.fill(0);
    for (let k = 0; k < formes.length; k++) {
      const s = formes[k].douceur ?? douceur;
      const w = Math.exp(-(d[k] - dmin) / s);
      if (w < 1e-4 || (ici >= 0 && camp[k] >= 0 && camp[k] !== ici)) continue;
      wOs[iOs[k]] += w * (formes[k].poids ?? 1);
      // Limite entre matières : aussi douce que celle des os, sauf réglage (bord net d'un vêtement).
      const wm = douceurMatiere ? Math.exp(-(d[k] - dmin) / (formes[k].douceur ?? douceurMatiere)) : w;
      wMat[iMat[k]] += wm * (formes[k].poidsMatiere ?? 1);
    }
    // Quatre os les plus lourds.
    const ordre = [...wOs.keys()].sort((a, b) => wOs[b] - wOs[a]).slice(0, 4);
    const tot = ordre.reduce((t, o) => t + wOs[o], 0) || 1;
    let reste = 255;
    ordre.forEach((o, q) => {
      const v = q === 3 ? reste : Math.min(reste, Math.round((wOs[o] / tot) * 255));
      si[i * 4 + q] = o;
      sw[i * 4 + q] = v;
      reste -= v;
    });
    sw[i * 4] += reste;
    const tm = wMat.reduce((t, v) => t + v, 0) || 1;
    for (let m = 0; m < matieres.length; m++) mats[m][i] = wMat[m] / tm;
  }
  return { si, sw, mats };
}
