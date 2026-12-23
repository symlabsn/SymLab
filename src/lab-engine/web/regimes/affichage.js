// Textes et couleurs communs aux vues de l'atelier « régimes alimentaires » (SVT 5e, L3).
export const nombre = (v) => String(v).replace('.', ',');
export const metres = (v) => (v === null ? 'non mesuré' : v < 0.1 ? `${nombre(Math.round(v * 1000) / 10)} cm` : v < 1 ? `${Math.round(v * 100)} cm` : `${nombre(v)} m`);
export const mm = (v) => (v >= 10 ? `${nombre(Math.round(v) / 10)} cm` : `${nombre(v)} mm`);
export const VERDICT = {
  adapte: { titre: 'Outil adapté', ton: 'bon' },
  peu: { titre: 'Peu efficace', ton: 'moyen' },
  impossible: { titre: 'Impossible', ton: 'mauvais' },
  avale: { titre: 'Avalé entier', ton: 'bon' },
  enCours: { titre: 'Essai en cours', ton: 'neutre' },
};
export const COULEUR_ALIMENT = { herbe: '#7fa53a', viande: '#a02b20', graines: '#d9b765', insecte: '#7c6a34', sang: '#8a0d0d' };
