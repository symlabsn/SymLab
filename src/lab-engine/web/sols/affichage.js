// Mise en mots de l'atelier « diversité des sols ».
import { SOLS } from '@/lab-engine/models/sols/modele';

export const NOM_POSTE = { profil: 'Les profils', bocal: 'Les bocaux', texture: 'La texture', eau: 'L’infiltration' };
export const NOM_ECHANTILLON = { dior: 'Dior', hollalde: 'Hollaldé', niayes: 'Niayes', melange: 'Mon mélange' };
export const fr = (x, n = 1) => Number(x.toFixed(n)).toLocaleString('fr-FR');
export const pl = (n, mot) => `${n.toLocaleString('fr-FR')} ${mot}${n > 1 ? 's' : ''}`;
export const duree = (min) => (min < 60 ? `${min} min` : min % 60 ? `${Math.floor(min / 60)} h ${min % 60}` : `${min / 60} h`);

/** Autres détails à toucher sur les blocs de terre. */
export const DETAILS = {
  dior: [
    { id: 'racines', nom: 'Racines du mil', texte: 'Elles descendent profondément pour trouver l’eau, que le sable laisse filer.' },
  ],
  hollalde: [
    { id: 'fente', nom: 'Fente', texte: 'L’argile gonfle quand elle est mouillée et se rétracte en séchant. Les fentes laissent entrer l’air et les premières pluies.' },
    { id: 'racines', nom: 'Racines du riz', texte: 'Elles restent près de la surface, dans la terre gorgée d’eau pendant la culture.' },
  ],
  niayes: [
    { id: 'ver', nom: 'Ver de terre', texte: 'Il avale la terre et les débris, creuse des galeries et mélange le sol.' },
    { id: 'racines', nom: 'Racines des salades', texte: 'Elles sont courtes : la couche noire leur donne l’eau et les sels minéraux.' },
    { id: 'nappe', nom: 'Nappe d’eau', texte: 'L’eau de pluie infiltrée s’arrête ici. Les maraîchers la puisent pour arroser.' },
  ],
};
export const LEGENDES_TEXTURE = [
  { id: 'sable', nom: 'Grains de sable', texte: 'Les plus gros grains : de 0,05 à 2 mm. Ils laissent de grands vides entre eux.' },
  { id: 'limon', nom: 'Limons', texte: 'De 2 à 50 µm : doux comme de la farine. Ils remplissent les vides entre les sables.' },
  { id: 'argile', nom: 'Argiles', texte: 'Moins de 2 µm. Mouillées, elles collent les autres grains entre eux.' },
  { id: 'humus', nom: 'Humus', texte: 'Matière sombre venue des débris de plantes et d’animaux. Il garde l’eau comme une éponge.' },
  { id: 'eau', nom: 'Eau', texte: 'Elle reste accrochée autour des grains et dans les petits vides.' },
];
/** Légendes que la scène montre dans l'état actuel. */
export function legendesVisibles(s) {
  if (s.poste === 'profil') return [...SOLS[s.sol].horizons, ...DETAILS[s.sol]];
  if (s.poste !== 'texture') return [];
  const c = s.echantillon === 'melange' ? s.melange : SOLS[s.echantillon].composition;
  return LEGENDES_TEXTURE.filter((l) => l.id === 'eau' || c[l.id] >= 1);
}
export const legende = (s, id) => legendesVisibles(s).find((l) => l.id === id);
