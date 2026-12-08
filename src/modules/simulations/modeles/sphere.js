// Repérage sur la sphère (maths 6e, G8) : latitude, longitude, parallèles et
// méridiens. La Terre est assimilée à une sphère de rayon 6 371 km.

export const RAYON_TERRE_KM = 6371;

/** Quelques lieux de repère, du Sénégal d'abord. Latitude N > 0, longitude E > 0. */
export const LIEUX = [
  { id: 'dakar', nom: 'Dakar', lat: 14.69, lon: -17.45 },
  { id: 'saint-louis', nom: 'Saint-Louis', lat: 16.03, lon: -16.49 },
  { id: 'ziguinchor', nom: 'Ziguinchor', lat: 12.57, lon: -16.27 },
  { id: 'tambacounda', nom: 'Tambacounda', lat: 13.77, lon: -13.67 },
  { id: 'le-caire', nom: 'Le Caire', lat: 30.04, lon: 31.24 },
  { id: 'paris', nom: 'Paris', lat: 48.86, lon: 2.35 },
  { id: 'rio', nom: 'Rio de Janeiro', lat: -22.91, lon: -43.17 },
  { id: 'tokyo', nom: 'Tokyo', lat: 35.68, lon: 139.69 },
];

const rad = (deg) => (deg * Math.PI) / 180;

/** Ramène une longitude dans ]−180 ; 180]. */
export function normaliserLongitude(lon) {
  let x = ((lon + 180) % 360 + 360) % 360 - 180;
  if (x === -180) x = 180;
  return x;
}

/**
 * Point de la sphère de rayon R : l'axe des pôles est y, le méridien de
 * Greenwich (longitude 0) passe par +z, l'Est est vers +x.
 */
export function versCartesien(lat, lon, R = 1) {
  const p = rad(lat);
  const l = rad(lon);
  return { x: R * Math.cos(p) * Math.sin(l), y: R * Math.sin(p), z: R * Math.cos(p) * Math.cos(l) };
}

/** « 14° 41′ N ; 17° 27′ O » : degrés et minutes, N/S et E/O. */
export function formaterCoordonnees(lat, lon) {
  const dm = (v) => {
    const a = Math.abs(v);
    let d = Math.floor(a);
    let m = Math.round((a - d) * 60);
    if (m === 60) { d += 1; m = 0; }
    return m ? `${d}° ${String(m).padStart(2, '0')}′` : `${d}°`;
  };
  const ns = lat === 0 ? '' : lat > 0 ? ' N' : ' S';
  const lo = normaliserLongitude(lon);
  const eo = lo === 0 || Math.abs(lo) === 180 ? '' : lo > 0 ? ' E' : ' O';
  return `${dm(lat)}${ns} ; ${dm(lo)}${eo}`;
}

/** Hémisphères (Nord/Sud, Est/Ouest) d'un point. */
export function hemispheres(lat, lon) {
  const lo = normaliserLongitude(lon);
  return {
    ns: lat > 0 ? 'Nord' : lat < 0 ? 'Sud' : 'Équateur',
    eo: lo > 0 && lo < 180 ? 'Est' : lo < 0 ? 'Ouest' : 'Méridien de référence ou antiméridien',
  };
}

/** Distance à vol d'oiseau (grand cercle, formule de haversine), en km. */
export function distanceKm(a, b, R = RAYON_TERRE_KM) {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Longueur d'un parallèle de latitude `lat` (km) : il rétrécit vers les pôles. */
export const longueurParallele = (lat, R = RAYON_TERRE_KM) => 2 * Math.PI * R * Math.cos(rad(lat));

/** Lieu repère le plus proche d'un point, s'il est à moins de `rayonKm`. */
export function lieuProche(lat, lon, rayonKm = 250) {
  let best = null;
  for (const l of LIEUX) {
    const d = distanceKm({ lat, lon }, l);
    if (d <= rayonKm && (!best || d < best.d)) best = { ...l, d };
  }
  return best;
}
