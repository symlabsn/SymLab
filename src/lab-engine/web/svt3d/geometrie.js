// Formes organiques fabriquées par calcul : corps effilés (animaux, tiges, racines), feuilles,
// brins d'herbe, rochers, reliefs. Les formes sont lisses (normales calculées) et portent des
// coordonnées de texture, pour recevoir les textures réalistes de textures.js.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { alea, fbm3, lisse } from './bruit';

const V = (p) => (p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2]));

/** Interpole un tableau de valeurs (nombres ou [a, b]) réparties de t = 0 à t = 1. */
export function interp(tab, t) {
  const n = tab.length - 1;
  const x = Math.min(n, Math.max(0, t * n));
  const i = Math.min(n - 1, Math.floor(x));
  const f = lisse(0, 1, x - i);
  const a = tab[i];
  const b = tab[i + 1];
  if (typeof a === 'number') return a + (b - a) * f;
  return a.map((v, k) => v + (b[k] - v) * f);
}

/** Recolle les normales de la couture (première et dernière colonne d'un tube). */
function souder(geo, lignes, colonnes) {
  const n = geo.attributes.normal;
  for (let i = 0; i <= lignes; i++) {
    const a = i * (colonnes + 1);
    const b = a + colonnes;
    const x = (n.getX(a) + n.getX(b)) / 2;
    const y = (n.getY(a) + n.getY(b)) / 2;
    const z = (n.getZ(a) + n.getZ(b)) / 2;
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l);
    n.setXYZ(b, x / l, y / l, z / l);
  }
  n.needsUpdate = true;
}

/**
 * Corps organique : tube lissé le long d'une colonne vertébrale (`points`), de section
 * elliptique. `rayons` : tableau de [rx, ry] (rx sur les côtés, ry dos-ventre) réparti le long du
 * corps, ou fonction t -> [rx, ry]. `forme(angle, t)` déforme la section (ventre plat...).
 * `haut` : direction du dos, qui ne doit pas être parallèle à la colonne.
 */
export function corps({ points, rayons, segments = 40, radial = 18, haut = [0, 1, 0], forme = null, couleur = null }) {
  const courbe = points.isCurve ? points : new THREE.CatmullRomCurve3(points.map(V), false, 'centripetal', 0.5);
  const R = typeof rayons === 'function' ? rayons : (t) => interp(rayons, t);
  const H = V(haut).normalize();
  const pos = new Float32Array((segments + 1) * (radial + 1) * 3);
  const uv = new Float32Array((segments + 1) * (radial + 1) * 2);
  const col = couleur ? new Float32Array((segments + 1) * (radial + 1) * 3) : null;
  let w = 0;
  const P = new THREE.Vector3();
  const T = new THREE.Vector3();
  const B = new THREE.Vector3();
  const N = new THREE.Vector3();
  let k = 0;
  let q = 0;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    courbe.getPointAt(t, P);
    courbe.getTangentAt(t, T);
    B.crossVectors(T, H);
    if (B.lengthSq() < 1e-8) B.set(1, 0, 0);
    B.normalize();
    N.crossVectors(B, T).normalize();
    const [rx, ry] = R(t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const f = forme ? forme(a, t) : 1;
      const cx = Math.cos(a) * rx * f;
      const cy = Math.sin(a) * ry * f;
      pos[k++] = P.x + B.x * cx + N.x * cy;
      pos[k++] = P.y + B.y * cx + N.y * cy;
      pos[k++] = P.z + B.z * cx + N.z * cy;
      uv[q++] = j / radial;
      uv[q++] = t;
      if (col) {
        const c = couleur(t, a);
        col[w++] = c[0];
        col[w++] = c[1];
        col[w++] = c[2];
      }
    }
  }
  const idx = [];
  for (let i = 0; i < segments; i++)
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (col) geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  souder(geo, segments, radial);
  return geo;
}

/**
 * Profil de rayons à positions libres : [[t, rx, ry], ...] avec t croissant de 0 à 1.
 * Renvoie une fonction t -> [rx, ry] lissée.
 */
export function profil(points) {
  return (t) => {
    let i = 0;
    while (i < points.length - 2 && t > points[i + 1][0]) i++;
    const [t0, a0, b0] = points[i];
    const [t1, a1, b1] = points[i + 1];
    const f = lisse(0, 1, (t - t0) / Math.max(1e-6, t1 - t0));
    return [a0 + (a1 - a0) * f, b0 + (b1 - b0) * f];
  };
}

/** Couleur par sommet d'un corps : dégradé le long du corps, ventre plus clair. */
export function degrade(arrets, { ventre = null, ventreForce = 0.6 } = {}) {
  const cs = arrets.map(([t, c]) => [t, new THREE.Color(c)]);
  const v = ventre ? new THREE.Color(ventre) : null;
  const tmp = new THREE.Color();
  return (t, a) => {
    let i = 0;
    while (i < cs.length - 2 && t > cs[i + 1][0]) i++;
    const [t0, c0] = cs[i];
    const [t1, c1] = cs[i + 1];
    tmp.copy(c0).lerp(c1, lisse(0, 1, (t - t0) / Math.max(1e-6, t1 - t0)));
    if (v) tmp.lerp(v, lisse(-0.1, -0.75, Math.sin(a)) * ventreForce);
    return [tmp.r, tmp.g, tmp.b];
  };
}

/** Recalcule sur place les sommets d'un corps (animation : nage, reptation) sans recréer la géométrie. */
export function remodeler(geo, opts) {
  const neuf = corps(opts);
  geo.attributes.position.array.set(neuf.attributes.position.array);
  geo.attributes.position.needsUpdate = true;
  geo.attributes.normal.array.set(neuf.attributes.normal.array);
  geo.attributes.normal.needsUpdate = true;
  geo.computeBoundingSphere();
  neuf.dispose();
}

/** Déplace les sommets le long des normales selon un bruit 3D (bosses naturelles). */
export function bosseler(geo, amplitude = 0.05, frequence = 2, graine = 0) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const d = fbm3(x * frequence + graine * 3.7, y * frequence, z * frequence + graine, 4) * amplitude;
    p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d);
  }
  p.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Rocher ou caillou : sphère cabossée, aplatie dessous. */
export function rocher(rayon = 1, graine = 1, { aplati = 0.65, detail = 3, rugosite = 0.35 } = {}) {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const p = geo.attributes.position;
  const r = alea(graine);
  const ex = [0.8 + r() * 0.5, 0.8 + r() * 0.4, 0.8 + r() * 0.5];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i);
    let y = p.getY(i);
    let z = p.getZ(i);
    const d = 1 + fbm3(x * 1.7 + graine, y * 1.7, z * 1.7, 5) * rugosite * 2;
    x *= d * ex[0];
    y *= d * ex[1] * aplati;
    z *= d * ex[2];
    if (y < -0.15) y = -0.15 + (y + 0.15) * 0.25;
    p.setXYZ(i, x * rayon, y * rayon, z * rayon);
  }
  // Sommets soudés (surface lisse, sans facettes) ; coordonnées de texture par projection.
  geo.deleteAttribute('normal');
  geo.deleteAttribute('uv');
  const lisseGeo = mergeVertices(geo);
  geo.dispose();
  const q = lisseGeo.attributes.position;
  const uv = new Float32Array(q.count * 2);
  for (let i = 0; i < q.count; i++) uv.set([(q.getX(i) + q.getZ(i) * 0.6) / rayon, (q.getY(i) + q.getZ(i) * 0.4) / rayon], i * 2);
  lisseGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  lisseGeo.computeVertexNormals();
  return lisseGeo;
}

/** Profil de largeur (0 à 1) d'une feuille selon sa forme, v de la base (0) à la pointe (1). */
const PROFILS = {
  ovale: (v) => Math.pow(Math.sin(Math.PI * Math.min(1, v * 0.95 + 0.02)), 0.75) * (1 - 0.15 * v),
  lanceolee: (v) => Math.pow(Math.sin(Math.PI * Math.pow(v, 0.65)), 1.1),
  lame: (v) => Math.min(1, v * 10) * Math.pow(1 - v, 0.55),
  coeur: (v) => Math.pow(Math.sin(Math.PI * Math.min(1, v * 0.9 + 0.08)), 0.6) * (1 + 0.35 * (1 - v) * (1 - v)),
};

/**
 * Feuille : la base à l'origine, la feuille s'étend vers +z, face supérieure vers +y.
 * `courbure` : retombée de la pointe ; `pli` : pliage en gouttière le long de la nervure.
 */
export function feuille({ longueur = 1, largeur = 0.4, forme = 'ovale', courbure = 0.25, pli = 0.15, torsion = 0, segL = 10, segW = 6, ondulation = 0 } = {}) {
  const w = PROFILS[forme] ?? PROFILS.ovale;
  const pos = [];
  const uv = [];
  for (let i = 0; i <= segL; i++) {
    const v = i / segL;
    const demi = (w(v) * largeur) / 2;
    for (let j = 0; j <= segW; j++) {
      const u = (j / segW) * 2 - 1;
      const x0 = u * demi;
      const a = torsion * v;
      const x = x0 * Math.cos(a);
      const yTors = x0 * Math.sin(a);
      const y = -courbure * v * v * longueur + pli * Math.abs(u) * demi + yTors + ondulation * Math.sin(v * 18 + u * 2) * demi * Math.abs(u);
      pos.push(x, y, v * longueur);
      uv.push((u + 1) / 2, v);
    }
  }
  const idx = [];
  for (let i = 0; i < segL; i++)
    for (let j = 0; j < segW; j++) {
      const a = i * (segW + 1) + j;
      const b = a + segW + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Feuille ronde (géranium, nénuphar) : disque festonné, avec ou sans échancrure. */
export function feuilleRonde({ rayon = 0.5, festons = 0, profondeur = 0.08, echancrure = 0, bombe = 0.08, segR = 6, segA = 40, ondulation = 0 } = {}) {
  const pos = [0, bombe * rayon, 0];
  const uv = [0.5, 0.5];
  const debut = echancrure / 2;
  const fin = Math.PI * 2 - echancrure / 2;
  for (let i = 1; i <= segR; i++) {
    const f = i / segR;
    for (let j = 0; j <= segA; j++) {
      const a = debut + (j / segA) * (fin - debut);
      const r = rayon * f * (1 - (festons ? profondeur * (0.5 - 0.5 * Math.cos(a * festons)) : 0));
      const y = bombe * rayon * (1 - f * f) - 0.03 * rayon * Math.sin(a * 3) * f + ondulation * rayon * f * f * Math.sin(a * (festons || 6) + 0.6);
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
      uv.push(0.5 + (Math.cos(a) * f) / 2, 0.5 + (Math.sin(a) * f) / 2);
    }
  }
  const idx = [];
  for (let j = 0; j < segA; j++) idx.push(0, 2 + j, 1 + j);
  for (let i = 1; i < segR; i++)
    for (let j = 0; j < segA; j++) {
      const a = 1 + (i - 1) * (segA + 1) + j;
      const b = a + segA + 1;
      idx.push(a, b + 1, b, a, a + 1, b + 1);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Touffes de brins d'herbe fusionnées en une seule géométrie, avec couleurs par sommet (base
 * sombre, pointe claire) et attribut `aSouple` (0 à la base, 1 à la pointe) pour le vent.
 * `zone(r)` renvoie la position [x, z] d'un brin à partir du tirage r.
 */
export function herbes({ nombre = 400, zone, hauteur = [0.15, 0.4], largeur = 0.018, teintes = ['#7f9a3a', '#a3a548', '#c7b467', '#8c8f3c'], graine = 1, sol = () => 0, segments = 4 } = {}) {
  const r = alea(graine);
  const pos = [];
  const col = [];
  const sou = [];
  const idx = [];
  const base = new THREE.Color();
  const pointe = new THREE.Color();
  let v0 = 0;
  for (let n = 0; n < nombre; n++) {
    const [x, z] = zone(r);
    const h = hauteur[0] + r() * (hauteur[1] - hauteur[0]);
    const a = r() * Math.PI * 2;
    const ploie = 0.2 + r() * 0.5;
    const l = largeur * (0.7 + r() * 0.6);
    base.set(teintes[Math.floor(r() * teintes.length)]).multiplyScalar(0.45);
    pointe.set(teintes[Math.floor(r() * teintes.length)]).multiplyScalar(1.05);
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const y0 = sol(x, z);
    for (let s = 0; s <= segments; s++) {
      const t = s / segments;
      const demi = (l / 2) * (1 - t * 0.92);
      const avance = ploie * h * t * t;
      const px = x + dx * avance;
      const pz = z + dz * avance;
      const py = y0 + h * t * (1 - 0.25 * t * ploie);
      pos.push(px - dz * demi, py, pz + dx * demi, px + dz * demi, py, pz - dx * demi);
      const c = base.clone().lerp(pointe, Math.pow(t, 0.7));
      col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      sou.push(t, t);
    }
    for (let s = 0; s < segments; s++) {
      const a0 = v0 + s * 2;
      idx.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2);
    }
    v0 += (segments + 1) * 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('aSouple', new THREE.Float32BufferAttribute(sou, 1));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Terrain : plan de l × p découpé en seg × seg, relevé par `relief(x, z)`. */
export function terrain({ l = 10, p = 10, seg = 96, relief = () => 0, repetition = 1 }) {
  const geo = new THREE.PlaneGeometry(l, p, seg, Math.round((seg * p) / l));
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, relief(pos.getX(i), pos.getZ(i)));
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) / l + 0.5) * repetition * (l / Math.max(l, p)), (0.5 - pos.getZ(i) / p) * repetition * (p / Math.max(l, p)));
  geo.computeVertexNormals();
  return geo;
}

/** Fusionne des géométries (mêmes attributs) en une seule, pour dessiner en un seul appel. */
export function fusionner(geos) {
  const g = mergeGeometries(geos, false);
  geos.forEach((x) => x.dispose());
  return g;
}

/** Copie d'une géométrie placée (position, rotation, échelle) : pour fusionner des répétitions. */
export function placer(geo, { position = [0, 0, 0], rotation = [0, 0, 0], echelle = 1 } = {}) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...position), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)), typeof echelle === 'number' ? new THREE.Vector3(echelle, echelle, echelle) : new THREE.Vector3(...echelle));
  const g = geo.clone();
  g.applyMatrix4(m);
  return g;
}

/** Profil de révolution (pot, bécher, tronc) : points [rayon, hauteur] tournés autour de y. */
export function revolution(profil, segments = 40) {
  return new THREE.LatheGeometry(
    profil.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
}

/** Sphère sans pôle : cube gonflé à `n` divisions par arête, sommets partagés (aucun pincement des reliefs). */
export function spherePleine(n = 64) {
  const pas = Array.from({ length: n + 1 }, (_, i) => Math.tan(((i / n) * 2 - 1) * (Math.PI / 4)));
  const pos = [];
  const index = [];
  const vus = new Map();
  const sommet = (i, j, k) => {
    const cle = (i * (n + 1) + j) * (n + 1) + k;
    let q = vus.get(cle);
    if (q === undefined) {
      const [x, y, z] = [pas[i], pas[j], pas[k]];
      const l = Math.hypot(x, y, z);
      q = pos.length / 3;
      pos.push(x / l, y / l, z / l);
      vus.set(cle, q);
    }
    return q;
  };
  for (const [a, b, c] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]])
    for (const bout of [0, n])
      for (let u = 0; u < n; u++)
        for (let v = 0; v < n; v++) {
          const s = (i, j) => { const t = [0, 0, 0]; t[a] = i; t[b] = j; t[c] = bout; return sommet(...t); };
          const [p, q, r, w] = [s(u, v), s(u + 1, v), s(u + 1, v + 1), s(u, v + 1)];
          if (bout) index.push(p, q, r, p, r, w);
          else index.push(p, r, q, p, w, r);
        }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  return g;
}
