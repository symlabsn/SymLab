// Poils longs en mèches (crinière, queue, toupet, laine) : chaque mèche est une courbe posée sur
// la peau (elle glisse le long du champ de distance de l'animal au lieu de le traverser), rendue
// par deux rubans croisés texturés de brins fins et transparents à la pointe.
import * as THREE from 'three';
import { alea } from './bruit';

const cacheTex = new Map();

/** Texture de brins (couleur claire modulée par la teinte du matériau, alpha aux pointes). */
export function texMeches(graine = 3) {
  if (cacheTex.has(graine)) return cacheTex.get(graine);
  const L = 64;
  const H = 256;
  const c = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  if (!c) return null;
  c.width = L;
  c.height = H;
  const g = c.getContext('2d');
  g.clearRect(0, 0, L, H);
  const r = alea(graine);
  for (let k = 0; k < 90; k++) {
    const x0 = r() * L;
    const fin = H * (0.55 + r() * 0.45);
    const l = 150 + r() * 105;
    g.strokeStyle = `rgba(${l},${l},${l},${0.55 + r() * 0.45})`;
    g.lineWidth = 0.8 + r() * 1.6;
    g.beginPath();
    g.moveTo(x0, 0);
    g.bezierCurveTo(x0 + (r() - 0.5) * 8, fin * 0.4, x0 + (r() - 0.5) * 14, fin * 0.7, x0 + (r() - 0.5) * 18, fin);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cacheTex.set(graine, t);
  return t;
}

/**
 * Fait tomber une mèche depuis `racine` : direction de départ `dir`, puis la pesanteur l'emporte
 * (`souplesse` : vitesse du basculement) ; chaque point est repoussé hors de la peau (`sdf.d`) à
 * au moins `marge`. Renvoie les points (THREE.Vector3).
 */
export function draper(sdf, racine, dir, { longueur = 0.2, segments = 8, souplesse = 0.35, pesanteur = [0, -1, 0], marge = 0.006, ondulation = 0, graine = 1 } = {}) {
  const r = alea(graine);
  const pts = [new THREE.Vector3(...racine)];
  const d = new THREE.Vector3(...dir).normalize();
  const gv = new THREE.Vector3(...pesanteur).normalize();
  const pas = longueur / segments;
  const e = 0.004;
  for (let i = 1; i <= segments; i++) {
    d.lerp(gv, souplesse).normalize();
    if (ondulation) d.add(new THREE.Vector3((r() - 0.5) * ondulation, 0, (r() - 0.5) * ondulation)).normalize();
    const p = pts[i - 1].clone().addScaledVector(d, pas);
    for (let it = 0; it < 3; it++) {
      const v = sdf.d(p.x, p.y, p.z);
      if (v >= marge) break;
      const gx = sdf.d(p.x + e, p.y, p.z) - sdf.d(p.x - e, p.y, p.z);
      const gy = sdf.d(p.x, p.y + e, p.z) - sdf.d(p.x, p.y - e, p.z);
      const gz = sdf.d(p.x, p.y, p.z + e) - sdf.d(p.x, p.y, p.z - e);
      const n = new THREE.Vector3(gx, gy, gz).normalize();
      p.addScaledVector(n, marge - v);
    }
    // La direction suit la peau.
    d.subVectors(p, pts[i - 1]).normalize();
    pts.push(p);
  }
  return pts;
}

/**
 * Rubans croisés le long de mèches : `meches` = [{ points, largeur, largeurFin? }]. `cote` :
 * direction latérale privilégiée du premier ruban. Renvoie une géométrie (position, normale, uv).
 */
export function geoMeches(meches, { cote = [0, 0, 1] } = {}) {
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  const C = new THREE.Vector3(...cote);
  const T = new THREE.Vector3();
  const B = new THREE.Vector3();
  const N = new THREE.Vector3();
  meches.forEach(({ points, largeur, largeurFin = largeur * 0.35, u0 = 0, u1 = 1 }) => {
    const n = points.length;
    for (const plan of [0, 1]) {
      const base = pos.length / 3;
      for (let i = 0; i < n; i++) {
        T.subVectors(points[Math.min(n - 1, i + 1)], points[Math.max(0, i - 1)]).normalize();
        B.crossVectors(T, C).normalize();
        if (B.lengthSq() < 1e-6) B.set(1, 0, 0);
        const L = plan ? B.clone() : new THREE.Vector3().crossVectors(B, T).normalize();
        N.crossVectors(L, T).normalize();
        const w = (largeur + (largeurFin - largeur) * (i / (n - 1))) / 2;
        for (const s of [-1, 1]) {
          const p = points[i];
          pos.push(p.x + L.x * w * s, p.y + L.y * w * s, p.z + L.z * w * s);
          nor.push(N.x, N.y, N.z);
          uv.push(s < 0 ? u0 : u1, 1 - i / (n - 1));
        }
      }
      for (let i = 0; i < n - 1; i++) {
        const a = base + i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
