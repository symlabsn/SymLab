// Matériel de l'atelier « Le voyage d'une roche » : noms affichés, sélection, couleurs des familles et des cartes.
export const NOMS = {
  'temoin-roche': 'La matière suivie',
  'paysage-cycle': 'Tranche de croûte',
  'horloge-millions': 'Horloge des millions d’années',
  'crayons-cire': 'Crayons de cire',
  'rape-cire': 'Râpe',
  'presse-vis': 'Presse à vis',
  'bain-marie-cire': 'Bain-marie',
  'table-cycle': 'Boîtes du cycle',
  'cartes-cycle': 'Cartes de transformation',
};
export const prises = (actions, sel) => (id, o = {}) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...o });
export const FAMILLE_COULEUR = { magma: '#f0622a', magmatique: '#d99a86', sediment: '#e6c877', sedimentaire: '#c98f4e', metamorphique: '#7f8aa0' };
export const MATIERE_COULEUR = { magma: '#f0622a', granite: '#d9a58e', basalte: '#4c4f55', sable: '#e6c877', boue: '#9b8a6c', gres: '#d8a56c', argile: '#a7a497', quartzite: '#ece2cf', micaschiste: '#a9aeb4', gneiss: '#8c6f5c', amphibolite: '#4b5a53' };
export const CARTE_COULEUR = { refroidissement: '#2f7fd6', erosion: '#1f9aa8', cimentation: '#a8742a', metamorphisme: '#7a4fc0', fusion: '#e0471f' };
export const PALETTE_CIRE = ['#d8322b', '#f2b81f', '#2b6fd0', '#2f9e4c', '#f07a24'];
/** Place des cinq boîtes sur la table (x, z) et forme des flèches : milieu décalé du segment. */
export const PLACES = { magma: [-1.8, 0.35], magmatique: [-1.2, -1.42], sediment: [1.02, -1.42], sedimentaire: [1.78, 0.35], metamorphique: [0, 1.32] };
export const COURBES = { a: 0.24, b: 0.16, c: 0.16, d: 0.24, e: 0.24, f: 0.02, g: -0.02, h: 0.42 };
/** Point d'une flèche pour t de 0 à 1 : arc entre deux boîtes, en s'arrêtant avant leur bord. */
export function pointFleche(de, vers, id, t, marge = 0.52) {
  const [[x0, z0], [x1, z1]] = [PLACES[de], PLACES[vers]];
  const [dx, dz] = [x1 - x0, z1 - z0];
  const l = Math.hypot(dx, dz);
  const u = marge / l + t * (1 - (2 * marge) / l);
  const b = COURBES[id] * 4 * t * (1 - t) + (id === 'c' || id === 'h' ? 0.1 : 0);
  return [x0 + dx * u + (dz / l) * b, z0 + dz * u - (dx / l) * b];
}
export const LIGNES = { refroidissement: ['refroidissement'], erosion: ['érosion,', 'transport, dépôt'], cimentation: ['tassement,', 'cimentation'], metamorphisme: ['pression', 'et chaleur'], fusion: ['fusion'] };
/** Pictogramme d'une carte, dessiné dans un carré de côté c centré en (x, y). */
export function dessinerCarte(g, id, x, y, c) {
  g.save(); g.translate(x, y); g.scale(c / 100, c / 100);
  g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#fff';
  const l = (...p) => { g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke(); };
  if (id === 'refroidissement') for (let i = 0; i < 3; i++) { g.save(); g.rotate((i * Math.PI) / 3); l([-38, 0], [38, 0]); l([-34, -11], [-23, 0], [-34, 11]); l([34, -11], [23, 0], [34, 11]); g.restore(); }
  if (id === 'erosion') { for (const [a, b] of [[-26, -30], [0, -38], [26, -30]]) { g.beginPath(); g.moveTo(a, b - 10); g.quadraticCurveTo(a + 13, b + 12, a, b + 16); g.quadraticCurveTo(a - 13, b + 12, a, b - 10); g.fill(); } l([-38, 34], [-19, 24], [0, 34], [19, 24], [38, 34]); l([-38, 12], [-19, 2], [0, 12], [19, 2], [38, 12]); }
  if (id === 'cimentation') { l([-36, 34], [36, 34]); l([-36, 14], [36, 14]); l([0, -40], [0, -8]); l([-14, -20], [0, -6], [14, -20]); }
  if (id === 'metamorphisme') { l([-42, 0], [-14, 0]); l([-26, -13], [-13, 0], [-26, 13]); l([42, 0], [14, 0]); l([26, -13], [13, 0], [26, 13]); l([-26, 36], [26, 36]); l([-26, -36], [26, -36]); }
  if (id === 'fusion') { g.beginPath(); g.moveTo(0, -42); g.bezierCurveTo(34, -10, 34, 6, 28, 22); g.bezierCurveTo(20, 42, -20, 42, -28, 22); g.bezierCurveTo(-34, 4, -14, -4, 0, -42); g.fill(); g.fillStyle = '#e0471f'; g.beginPath(); g.ellipse(0, 22, 11, 14, 0, 0, 7); g.fill(); }
  g.restore();
}
