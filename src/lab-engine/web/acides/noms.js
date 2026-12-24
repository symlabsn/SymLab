// Noms affichés sur le matériel de l'atelier et ordre des solutions sur la table.
export const NOMS = {
  'solutions-maison': 'Solutions à tester',
  'bbt-gouttes': 'Bleu de bromothymol (BBT)',
  'papier-ph-3e': 'Papier pH et son échelle',
  'phmetre-3e': 'pH-mètre',
  'burette-dosage': 'Burette graduée',
  'becher-dosage': 'Bécher sur agitateur',
  'loupe-ions': 'Loupe d’ions',
  'pierre-calcaire': 'Morceau de calcaire',
  'tube-chaux': 'Tube d’eau de chaux',
};
export const prises = (actions, sel) => (id, props) => ({ nom: NOMS[id], halo: false, actif: sel === id, onSelect: () => actions.voir(id), ...props });
/** Ordre mélangé : la place d'une solution ne dit rien de son pH. */
export const ORDRE = ['savon', 'citron', 'pure', 'cendre', 'vinaigre', 'salee', 'bissap', 'chaux', 'pluie'];
export const COULEUR_NATURE = { acide: '#f4c81a', neutre: '#2f9e44', basique: '#1b55c8' };
/** Pastilles de la loupe : 7 par millimole, une au moins s'il en reste. */
export function pastilles(d) {
  const k = (n) => (n > 0.004 ? Math.max(1, Math.round(n * 7)) : 0);
  return { H: k(d.H), OH: k(d.OH), Na: k(d.Na), Cl: k(d.Cl) };
}
