/**
 * Plaques lithosphériques : limites typées, volcans actifs, blocs continentaux et leur position passée.
 * Tracés à grands traits (longitude, latitude), pour le collège.
 */
export type TypeLimite = 'ecartement' | 'rapprochement' | 'coulissage';
type P = [number, number];
export const LIMITES_TYPEES: { type: TypeLimite; pts: P[] }[] = [
  // Dorsale médio-atlantique, de l'Arctique à l'océan Austral.
  { type: 'ecartement', pts: [[128, 76], [100, 86], [10, 84], [-5, 78], [-17, 71], [-18, 66], [-24, 63], [-33, 57], [-35, 53], [-29, 50], [-28, 43], [-30, 38], [-40, 30], [-45, 24], [-46, 15], [-38, 8], [-32, 1], [-16, -1], [-13, -8], [-13, -18], [-14, -28], [-16, -38], [-12, -45], [0, -53]] },
  { type: 'ecartement', pts: [[0, -53], [20, -53], [38, -45], [55, -35], [70, -25]] },
  { type: 'ecartement', pts: [[43, 12], [52, 14], [60, 10], [66, 0], [68, -10], [70, -25], [78, -38], [100, -48], [140, -52], [163, -58], [180, -63]] },
  { type: 'ecartement', pts: [[-180, -63], [-160, -62], [-140, -56], [-120, -55], [-112, -40], [-112, -25], [-107, -10], [-104, 5], [-105, 19]] },
  { type: 'ecartement', pts: [[-105, 19], [-108, 23], [-116, 32]] },
  { type: 'ecartement', pts: [[-111, -36], [-95, -38], [-85, -44], [-76, -46]] },
  { type: 'ecartement', pts: [[-103, 2], [-95, 1], [-84, 3]] },
  { type: 'ecartement', pts: [[43, 12], [38, 20], [35, 27]] },
  { type: 'ecartement', pts: [[43, 12], [39, 8], [36, 2], [30, -2], [30, -8], [35, -15], [36, -22], [40, -34], [38, -45]] },
  { type: 'ecartement', pts: [[-12, -48], [-25, -58], [-30, -60]] },
  // Zones de rapprochement.
  { type: 'rapprochement', pts: [[-180, 51], [-170, 52], [-160, 54], [-150, 58], [-140, 59]] },
  { type: 'rapprochement', pts: [[-127, 50], [-125, 40]] },
  { type: 'rapprochement', pts: [[-105, 19], [-95, 14], [-86, 10], [-83, 5], [-81, -5], [-78, -14], [-72, -20], [-73, -35], [-76, -46], [-75, -54]] },
  { type: 'rapprochement', pts: [[180, 51], [172, 53], [163, 54], [157, 50], [150, 44], [144, 40], [142, 34], [142, 28], [147, 18], [143, 12], [135, 6], [129, 1]] },
  { type: 'rapprochement', pts: [[142, 34], [134, 32], [130, 29], [125, 24], [121, 21], [127, 12], [127, 4], [129, 1]] },
  { type: 'rapprochement', pts: [[93, 14], [95, 5], [100, -3], [106, -8], [115, -11], [125, -10], [131, -7], [135, -3], [145, -4], [153, -5], [160, -10], [167, -15], [172, -22], [180, -24]] },
  { type: 'rapprochement', pts: [[129, 1], [135, -3]] },
  { type: 'rapprochement', pts: [[-180, -24], [-176, -20], [-173, -16], [-175, -25], [-180, -35]] },
  { type: 'rapprochement', pts: [[180, -35], [176, -40]] },
  { type: 'rapprochement', pts: [[-10, 36], [0, 36], [10, 37], [16, 38], [22, 35], [30, 35], [36, 37], [44, 37], [48, 32], [56, 27], [66, 25], [70, 31], [74, 34], [85, 28], [95, 27], [95, 18], [93, 14]] },
  { type: 'rapprochement', pts: [[-62, 19], [-60, 14], [-62, 10]] },
  { type: 'rapprochement', pts: [[-26, -55], [-25, -58]] },
  // Zones de coulissage.
  { type: 'coulissage', pts: [[-116, 32], [-121, 36], [-125, 40]] },
  { type: 'coulissage', pts: [[-140, 59], [-134, 56], [-127, 50]] },
  { type: 'coulissage', pts: [[-30, 38], [-10, 36]] },
  { type: 'coulissage', pts: [[60, 10], [61, 20], [66, 25]] },
  { type: 'coulissage', pts: [[35, 27], [36, 33], [37, 37]] },
  { type: 'coulissage', pts: [[-90, 14], [-86, 16], [-75, 19], [-62, 19]] },
  { type: 'coulissage', pts: [[-62, 10], [-72, 11], [-78, 8], [-83, 5]] },
  { type: 'coulissage', pts: [[176, -40], [168, -45], [163, -58]] },
  { type: 'coulissage', pts: [[-75, -54], [-55, -54], [-26, -55]] },
  { type: 'coulissage', pts: [[128, 76], [130, 70], [145, 62], [158, 58], [163, 54]] },
];
export type Plaque = 'afrique' | 'eurasie' | 'amerique-nord' | 'amerique-sud' | 'pacifique' | 'australie' | 'antarctique' | 'nazca' | 'arabie' | 'philippines' | 'caraibe' | 'cocos';
/** Nom, point intérieur (départ du remplissage), place du nom sur le globe. */
export const PLAQUES: Record<Plaque, { nom: string; graine: P; nomEn: P }> = {
  afrique: { nom: 'plaque africaine', graine: [10, 10], nomEn: [2, -8] },
  eurasie: { nom: 'plaque eurasiatique', graine: [80, 55], nomEn: [70, 52] },
  'amerique-nord': { nom: 'plaque nord-américaine', graine: [-90, 45], nomEn: [-92, 47] },
  'amerique-sud': { nom: 'plaque sud-américaine', graine: [-55, -15], nomEn: [-52, -14] },
  pacifique: { nom: 'plaque pacifique', graine: [-160, 10], nomEn: [-158, 4] },
  australie: { nom: 'plaque indo-australienne', graine: [130, -28], nomEn: [118, -28] },
  antarctique: { nom: 'plaque antarctique', graine: [40, -78], nomEn: [60, -70] },
  nazca: { nom: 'plaque de Nazca', graine: [-90, -18], nomEn: [-92, -18] },
  arabie: { nom: 'plaque arabique', graine: [47, 24], nomEn: [47, 23] },
  philippines: { nom: 'plaque des Philippines', graine: [133, 18], nomEn: [134, 18] },
  caraibe: { nom: 'plaque des Caraïbes', graine: [-72, 15], nomEn: [-72, 15] },
  cocos: { nom: 'plaque de Cocos', graine: [-96, 8], nomEn: [-96, 8] },
};
export const ORDRE_PLAQUES = Object.keys(PLAQUES) as Plaque[];

let grille: Int8Array | null = null;
/** Carte des plaques, un carré par degré : remplissage depuis chaque plaque, arrêté par les limites. */
export function grillePlaques(): Int8Array {
  if (grille) return grille;
  const [W, H] = [360, 180];
  const g = new Int8Array(W * H).fill(-1);
  const at = (lon: number, lat: number) => Math.max(0, Math.min(H - 1, Math.floor(90 - lat))) * W + ((Math.floor(lon + 180) % W) + W) % W;
  const mur = new Uint8Array(W * H);
  for (const { pts } of LIMITES_TYPEES)
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]];
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 3);
      for (let k = 0; k <= n; k++) { const [x, y] = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]; mur[at(x, y)] = 1; mur[at(x + 0.6, y)] = 1; }
    }
  let front = ORDRE_PLAQUES.map((p, i) => { const k = at(...PLAQUES[p].graine); g[k] = i; return k; });
  const voisins = (k: number) => { const [x, y] = [k % W, Math.floor(k / W)]; return [y * W + ((x + 1) % W), y * W + ((x + W - 1) % W), ...(y > 0 ? [k - W] : []), ...(y < H - 1 ? [k + W] : [])]; };
  // D'abord sans franchir les limites, puis les cases des limites prennent la plaque voisine.
  for (const passe of [0, 1]) {
    if (passe) front = Array.from(g.keys()).filter((k) => g[k] >= 0);
    while (front.length) {
      const suite: number[] = [];
      for (const k of front) for (const v of voisins(k)) if (g[v] < 0 && (passe || !mur[v])) { g[v] = g[k]; suite.push(v); }
      front = suite;
    }
  }
  grille = g;
  return g;
}
export const plaqueA = (lon: number, lat: number): Plaque => ORDRE_PLAQUES[grillePlaques()[Math.max(0, Math.min(179, Math.floor(90 - lat))) * 360 + (((Math.floor(lon + 180) % 360) + 360) % 360)]];

/** Volcans actifs connus (longitude, latitude). `chaud` : loin des limites, au-dessus d'un point chaud. */
export const VOLCANS: { nom: string; lon: number; lat: number; chaud?: boolean }[] = [
  ['Fuji (Japon)', 138.7, 35.4], ['Sakurajima (Japon)', 130.7, 31.6], ['Pinatubo (Philippines)', 120.4, 15.1], ['Mayon (Philippines)', 123.7, 13.3], ['Krakatoa (Indonésie)', 105.4, -6.1], ['Merapi (Indonésie)', 110.4, -7.5], ['Tambora (Indonésie)', 118, -8.2], ['Rabaul (Nouvelle-Bretagne)', 152.2, -4.3], ['Yasur (Vanuatu)', 169.4, -19.5], ['Ruapehu (Nouvelle-Zélande)', 175.6, -39.3], ['Klioutchevskoï (Kamtchatka)', 160.6, 56], ['Shishaldin (Alaska)', -164, 54.8], ['Katmai (Alaska)', -155, 58.3], ['Mont Saint Helens (États-Unis)', -122.2, 46.2], ['Popocatépetl (Mexique)', -98.6, 19], ['Fuego (Guatemala)', -90.9, 14.5], ['Arenal (Costa Rica)', -84.7, 10.5], ['Nevado del Ruiz (Colombie)', -75.3, 4.9], ['Cotopaxi (Équateur)', -78.4, -0.7], ['Misti (Pérou)', -71.4, -16.3], ['Villarrica (Chili)', -71.9, -39.4], ['Montagne Pelée (Martinique)', -61.2, 14.8], ['Hekla (Islande)', -19.7, 64], ['Etna (Italie)', 15, 37.7], ['Santorin (Grèce)', 25.4, 36.4], ['Erta Ale (Éthiopie)', 40.7, 13.6], ['Ol Doinyo Lengaï (Tanzanie)', 35.9, -2.8], ['Nyiragongo (RD Congo)', 29.2, -1.5],
].map(([nom, lon, lat]) => ({ nom: nom as string, lon: lon as number, lat: lat as number })).concat(
  [['Kilauea (Hawaï)', -155.3, 19.4], ['Piton de la Fournaise (La Réunion)', 55.7, -21.2], ['Pico do Fogo (Cap-Vert)', -24.4, 14.9], ['Teide (Canaries)', -16.6, 28.3], ['Mont Cameroun', 9.2, 4.2]].map(([nom, lon, lat]) => ({ nom: nom as string, lon: lon as number, lat: lat as number, chaud: true })),
);

const hasard = (graine: number) => { let a = graine; return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; }; };
/** Séismes représentatifs, tirés au hasard le long des limites (densité et largeur selon le type), plus quelques isolés. */
export const SEISMES: { lon: number; lat: number; prof: number }[] = (() => {
  const h = hasard(7);
  const l: { lon: number; lat: number; prof: number }[] = [];
  for (const { type, pts } of LIMITES_TYPEES)
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]];
      const long = Math.hypot((b[0] - a[0]) * Math.cos((a[1] * Math.PI) / 180), b[1] - a[1]);
      const n = Math.round(long * { ecartement: 0.55, rapprochement: 1.7, coulissage: 0.9 }[type]);
      const large = { ecartement: 0.6, rapprochement: 3, coulissage: 1 }[type];
      for (let k = 0; k < n; k++) { const u = h(); l.push({ lon: a[0] + (b[0] - a[0]) * u + (h() + h() - 1) * large, lat: a[1] + (b[1] - a[1]) * u + (h() + h() - 1) * large, prof: type === 'rapprochement' ? Math.round(10 + 600 * h() ** 3) : Math.round(5 + 20 * h()) }); }
    }
  for (let k = 0; k < 26; k++) l.push({ lon: h() * 360 - 180, lat: h() * 120 - 60, prof: 10 });
  return l;
})();

/* ---------- Continents du passé ---------- */
export type Bloc = 'afrique' | 'eurasie' | 'amerique-nord' | 'amerique-sud' | 'inde' | 'australie' | 'antarctique';
export const BLOCS: Bloc[] = ['afrique', 'eurasie', 'amerique-nord', 'amerique-sud', 'inde', 'australie', 'antarctique'];
/** Contours qui découpent les terres d'aujourd'hui en blocs ; ce qui reste appartient à l'Eurasie. */
export const REGIONS: { bloc: Bloc; pts: P[] }[] = [
  { bloc: 'amerique-nord', pts: [[-169, 90], [-169, 40], [-120, 5], [-83, 5], [-77.9, 7.2], [-77.3, 8.7], [-75, 13], [-55, 20], [-45, 55], [-30, 62], [-25.5, 68], [-10, 72], [-8, 90]] },
  { bloc: 'amerique-sud', pts: [[-77.3, 8.7], [-77.9, 7.2], [-83, 5], [-95, 0], [-85, -57], [-33, -57], [-33, 10], [-60, 12], [-75, 13]] },
  { bloc: 'afrique', pts: [[-26, 36], [-6, 35.9], [0, 37.5], [11, 38], [12, 35.5], [22, 34], [33, 32.6], [35.7, 33], [37, 37], [43, 37], [48, 31], [51, 27.5], [56, 26.6], [62, 24], [62, -40], [-26, -40]] },
  { bloc: 'inde', pts: [[66, 25], [70, 31], [74, 34.5], [80, 30], [88, 27.4], [96, 28], [92, 21], [88, 4], [70, 4]] },
  { bloc: 'australie', pts: [[112, -10.6], [126, -10.4], [130.4, -8], [130.4, 1], [156, 1], [180, -14], [180, -56], [112, -56]] },
  { bloc: 'antarctique', pts: [[-180, -60], [180, -60], [180, -90], [-180, -90]] },
];
/** Rotations finies (pôle : latitude, longitude ; angle en degrés) et part restante de la rotation selon l'âge (Ma). */
export interface Rotation { lat: number; lon: number; angle: number; parts: [number, number][]; vers: Bloc | null }
export const ROTATIONS: Record<Bloc, Rotation> = {
  afrique: { lat: 0, lon: -100, angle: 16, parts: [[0, 0], [200, 1]], vers: null },
  'amerique-sud': { lat: 44, lon: -30.6, angle: 57, parts: [[0, 0], [84, 0.62], [130, 1]], vers: 'afrique' },
  'amerique-nord': { lat: 67.6, lon: -14, angle: 74.8, parts: [[0, 0], [55, 0.26], [84, 0.42], [120, 0.74], [180, 1]], vers: 'afrique' },
  eurasie: { lat: 88.5, lon: 27.7, angle: -38, parts: [[0, 0], [60, 0.62], [110, 1]], vers: 'amerique-nord' },
  antarctique: { lat: 0, lon: -36, angle: 53, parts: [[0, 0], [84, 0.4], [120, 0.72], [165, 1]], vers: 'afrique' },
  australie: { lat: -2, lon: 39, angle: -31.5, parts: [[0, 0], [45, 0.85], [95, 1]], vers: 'antarctique' },
  inde: { lat: -26.35, lon: -177.4, angle: 46.9, parts: [[0, 0], [50, 0.28], [88, 1]], vers: 'afrique' },
};
export const DUREE_DERIVE = 200;
type V = [number, number, number];
type M9 = [number, number, number, number, number, number, number, number, number];
const RAD = Math.PI / 180;
/** Repère : x vers (0°, 0°), y vers le pôle Nord, z vers 90° Ouest (comme la sphère de la scène). */
export const versPoint = (lon: number, lat: number): V => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.sin(lat * RAD), -Math.cos(lat * RAD) * Math.sin(lon * RAD)];
export const depuisPoint = ([x, y, z]: V): P => [Math.atan2(-z, x) / RAD, Math.asin(Math.max(-1, Math.min(1, y))) / RAD];
const mul = (a: M9, b: M9): M9 => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j])) as M9;
export const appliquer = (m: M9, [x, y, z]: V): V => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
function autour(lat: number, lon: number, angle: number): M9 {
  const [x, y, z] = versPoint(lon, lat);
  const [c, s] = [Math.cos(angle * RAD), Math.sin(angle * RAD)];
  const d = 1 - c;
  return [c + x * x * d, x * y * d - z * s, x * z * d + y * s, y * x * d + z * s, c + y * y * d, y * z * d - x * s, z * x * d - y * s, z * y * d + x * s, c + z * z * d];
}
const part = (l: [number, number][], age: number) => { for (let i = 1; i < l.length; i++) if (age <= l[i][0]) return l[i - 1][1] + ((l[i][1] - l[i - 1][1]) * (age - l[i - 1][0])) / (l[i][0] - l[i - 1][0]); return l[l.length - 1][1]; };
/** Matrice (lignes) qui place un bloc d'aujourd'hui à sa position d'il y a `age` millions d'années. */
export function placement(bloc: Bloc, age: number): M9 {
  const r = ROTATIONS[bloc];
  const m = autour(r.lat, r.lon, r.angle * part(r.parts, age));
  return r.vers ? mul(placement(r.vers, age), m) : m;
}
export const jadis = (bloc: Bloc, lon: number, lat: number, age: number): P => depuisPoint(appliquer(placement(bloc, age), versPoint(lon, lat)));
/** Distance à la surface de la Terre (km). */
export function distanceTerre(a: P, b: P): number { const [p, q] = [versPoint(...a), versPoint(...b)]; return 6371 * Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))); }
