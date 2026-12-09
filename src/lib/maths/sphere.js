// Repérage sur la sphère (6e) : globe en projection orthographique, planisphère en
// projection équirectangulaire, parallèles et méridiens, écriture des coordonnées
// géographiques (« 15° N ; 17° O »). Fonctions pures, sans rendu : testées dans
// tests/unit/maths-sphere.test.js. Latitude positive au nord, longitude positive à l'est,
// en degrés. Aucune donnée cartographique : seulement le quadrillage.
import { arrondi, ecrireFr } from './nombres';

const RAD = Math.PI / 180;
const borner = (x, min, max) => Math.min(Math.max(x, min), max);

/** Ramène une longitude dans ]−180 ; 180] (190 → −170 ; −180 → 180). */
export function normaliserLongitude(lon) {
  if (!Number.isFinite(lon)) return NaN;
  const x = ((((lon + 180) % 360) + 360) % 360) - 180;
  return x <= -180 ? 180 : x + 0;
}

/** Garde une latitude entre −90 et 90. */
export const normaliserLatitude = (lat) => borner(lat, -90, 90);

/** Latitude écrite : « 15° N », « 15° S » ou « 0° » (équateur). */
export function ecrireLatitude(lat, decimales = 1) {
  const v = arrondi(normaliserLatitude(lat), decimales);
  if (v === 0) return '0°';
  return `${ecrireFr(Math.abs(v))}° ${v > 0 ? 'N' : 'S'}`;
}

/** Longitude écrite : « 17° E », « 17° O », « 0° » (Greenwich) ou « 180° ». */
export function ecrireLongitude(lon, decimales = 1) {
  const v = arrondi(normaliserLongitude(lon), decimales);
  if (v === 0) return '0°';
  if (Math.abs(v) === 180) return '180°';
  return `${ecrireFr(Math.abs(v))}° ${v > 0 ? 'E' : 'O'}`;
}

/** Coordonnées géographiques : « 15° N ; 17° O ». Aux pôles, la longitude n'a pas de sens : « 90° N ». */
export function ecrireLatLon(lat, lon, decimales = 1) {
  const la = ecrireLatitude(lat, decimales);
  if (Math.abs(arrondi(normaliserLatitude(lat), decimales)) === 90) return la;
  return `${la} ; ${ecrireLongitude(lon, decimales)}`;
}

/** Où se trouve le point : « dans l'hémisphère Nord, à l'ouest du méridien de Greenwich ». */
export function decrireLatLon(lat, lon, decimales = 1) {
  const la = arrondi(normaliserLatitude(lat), decimales);
  const lo = arrondi(normaliserLongitude(lon), decimales);
  if (Math.abs(la) === 90) return la > 0 ? 'au pôle Nord' : 'au pôle Sud';
  let nordSud = 'sur l’équateur';
  if (la > 0) nordSud = 'dans l’hémisphère Nord';
  if (la < 0) nordSud = 'dans l’hémisphère Sud';
  let estOuest = 'sur le méridien de Greenwich';
  if (Math.abs(lo) === 180) estOuest = 'sur le méridien 180°, à l’opposé du méridien de Greenwich';
  else if (lo > 0) estOuest = 'à l’est du méridien de Greenwich';
  else if (lo < 0) estOuest = 'à l’ouest du méridien de Greenwich';
  return `${nordSud}, ${estOuest}`;
}

/** Accroche une position au pas donné (en degrés). */
export function accrocherLatLon(lat, lon, pas = 1) {
  return {
    lat: normaliserLatitude(arrondi(Math.round(lat / pas) * pas, 6)),
    lon: normaliserLongitude(arrondi(Math.round(lon / pas) * pas, 6)),
  };
}

/**
 * Projection orthographique sur un disque de rayon 1 (y vers le haut). `rotation` donne le
 * point du globe placé face à l'observateur : { lat0, lon0 }. visible : le point est sur
 * la face avant du globe (z ≥ 0, z étant la profondeur vers l'observateur).
 */
export function projeterOrthographique(lat, lon, { lat0 = 0, lon0 = 0 } = {}) {
  const p = lat * RAD;
  const l = (lon - lon0) * RAD;
  const p0 = lat0 * RAD;
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  return { x, y, z, visible: z >= -1e-9 };
}

/** Point du globe vu en (x, y) sur le disque de rayon 1 ; null en dehors du disque. */
export function inverserOrthographique(x, y, { lat0 = 0, lon0 = 0 } = {}) {
  const rho = Math.hypot(x, y);
  if (rho > 1 + 1e-9) return null;
  if (rho < 1e-12) return { lat: lat0, lon: normaliserLongitude(lon0) };
  const c = Math.asin(Math.min(rho, 1));
  const p0 = lat0 * RAD;
  const lat = Math.asin(borner(Math.cos(c) * Math.sin(p0) + (y * Math.sin(c) * Math.cos(p0)) / rho, -1, 1)) / RAD;
  const lon = lon0 + Math.atan2(x * Math.sin(c), rho * Math.cos(c) * Math.cos(p0) - y * Math.sin(c) * Math.sin(p0)) / RAD;
  return { lat, lon: normaliserLongitude(lon) };
}

/** Fait tourner la vue du globe : la latitude du centre reste entre −80° et 80°. */
export function tournerVue({ lat0 = 0, lon0 = 0 } = {}, dLat = 0, dLon = 0) {
  return { lat0: borner(lat0 + dLat, -80, 80), lon0: normaliserLongitude(lon0 + dLon) };
}

/** Vue de départ : le premier point face à l'observateur (latitude du centre limitée à ±30°). */
export function vueInitiale(points = []) {
  const p = points[0];
  if (!p) return { lat0: 20, lon0: 0 };
  return { lat0: borner(Math.round(p.lat), -30, 30), lon0: normaliserLongitude(Math.round(p.lon)) };
}

/** Points [lat, lon] de `debut` à `fin`, en ligne droite en latitude et longitude (parallèle ou méridien). */
export function ligneLatLon([lat1, lon1], [lat2, lon2], pas = 3) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(lat2 - lat1), Math.abs(lon2 - lon1)) / pas));
  return Array.from({ length: n + 1 }, (_, i) => [lat1 + ((lat2 - lat1) * i) / n, lon1 + ((lon2 - lon1) * i) / n]);
}

/**
 * Quadrillage du globe : parallèles et méridiens tous les `pas` degrés (15° par défaut),
 * chacun échantillonné tous les `echantillon` degrés. L'équateur (lat 0) et le méridien de
 * Greenwich (lon 0) sont marqués.
 */
export function graticule(pas = 15, echantillon = 5) {
  const paralleles = [];
  for (let lat = -90 + pas; lat < 90; lat += pas) {
    paralleles.push({ lat, equateur: lat === 0, points: ligneLatLon([lat, -180], [lat, 180], echantillon) });
  }
  const meridiens = [];
  for (let lon = -180 + pas; lon <= 180; lon += pas) {
    meridiens.push({ lon, greenwich: lon === 0, points: ligneLatLon([-90, lon], [90, lon], echantillon) });
  }
  return { paralleles, meridiens };
}

/**
 * Parties visibles d'une ligne du globe, projetées sur le disque de rayon 1 : liste de
 * tracés [[x, y], …]. Une ligne qui passe derrière le globe est coupée sur le bord du disque.
 */
export function troncons(points, rotation) {
  const res = [];
  let courant = null;
  let prec = null;
  for (const [lat, lon] of points) {
    const p = projeterOrthographique(lat, lon, rotation);
    if (prec && p.visible !== prec.p.visible) {
      // Passage sur le bord : on interpole la position où z s'annule.
      const t = prec.p.z / (prec.p.z - p.z);
      const q = projeterOrthographique(prec.lat + t * (lat - prec.lat), prec.lon + t * (lon - prec.lon), rotation);
      const r = Math.hypot(q.x, q.y) || 1;
      const bord = [q.x / r, q.y / r];
      if (courant) {
        courant.push(bord);
        res.push(courant);
        courant = null;
      } else {
        courant = [bord];
      }
    }
    if (p.visible) {
      if (!courant) courant = [];
      courant.push([p.x, p.y]);
    }
    prec = { lat, lon, p };
  }
  if (courant && courant.length > 1) res.push(courant);
  return res;
}

/** Planisphère (projection équirectangulaire), y vers le bas : longitude −180 à gauche, latitude 90 en haut. */
export function projeterEquirectangulaire(lat, lon, { largeur = 360, hauteur = 180 } = {}) {
  return { x: ((normaliserLongitude(lon) + 180) / 360) * largeur, y: ((90 - normaliserLatitude(lat)) / 180) * hauteur };
}

/** Position (lat, lon) d'un point du planisphère. */
export function inverserEquirectangulaire(x, y, { largeur = 360, hauteur = 180 } = {}) {
  return {
    lat: normaliserLatitude(90 - (y / hauteur) * 180),
    lon: normaliserLongitude(borner(x / largeur, 0, 1) * 360 - 180),
  };
}
