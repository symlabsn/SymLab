/**
 * Mathématiques 3e, chapitre G4 « Géométrie dans l'espace ». Atelier : dans une fabrique de
 * bougies, comparer des moules, déplier un emballage, couper un cône ou une pyramide.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { bougieDepart, type Bougie, type Mode, type SolideId } from '../models/bougies/modele';
import { moteurBougies, type MesureBougie } from '../models/bougies/moteur';

type S = { montage: Bougie; mesures: { n: number; donnees: MesureBougie }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureBougie) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const bougies3e = atelier3e({
  id: 'bougies-3e',
  moteur: moteurBougies,
  dossier: 'bougies',
  chapitre: 'maths-3e:G4',
  titre: 'La fabrique de bougies',
  problematique: 'Un artisan coule des bougies en forme de cône et de pyramide. Quelle quantité de cire, quelle surface d’emballage faut-il, et que reste-t-il quand il coupe la pointe ?',
  objectifs: ['Reconnaître les éléments d’un cône de révolution et d’une pyramide régulière.', 'Calculer une génératrice, une aire latérale, un volume.', 'Construire et reconnaître un patron.', 'Utiliser le rapport de réduction pour une section parallèle à la base et un tronc.'],
  competences: ['Se repérer dans l’espace', 'Calculer des aires et des volumes', 'Raisonner sur une réduction'],
  prerequis: ['Aire du disque, du carré et du triangle.', 'Volume du cylindre et du prisme droit (5e).', 'Théorèmes de Pythagore et de Thalès.'],
  materiel: [
    ['moule-pointu', 'Il se remplit de cire fondue ; un bouchon ferme sa pointe.'],
    ['moule-droit', 'Même base et même hauteur que le moule pointu.'],
    ['feuille-emballage', 'Elle entoure exactement la bougie : c’est son patron.'],
    ['fil-chaud', 'Il coupe la cire parallèlement à la base.'],
  ],
  securite: ['La cire fondue brûle : dans un vrai atelier, un adulte la chauffe au bain-marie, loin d’une flamme.'],
  hypothese: ['Combien de moules pointus faut-il verser pour remplir le moule droit de même base et de même hauteur ?', ['2', '3', '4']],
  protocole: [
    ['materiel', 'Découvre l’atelier', 'Touche les deux moules, la feuille d’emballage et le fil chaud.', 'Dans la boîte à matériel ou dans la scène.', vuTout('moule-pointu', 'moule-droit', 'feuille-emballage', 'fil-chaud')],
    ['tiers', 'Verse la cire', 'Vide le moule pointu dans le moule droit autant de fois qu’il le faut.', 'Bouton « Verser ».', (s) => a(s, 'tiers')],
    ['laterale', 'Calcule sans mesurer', 'Dans « Mesurer », calcule la génératrice du cône (ou la hauteur d’une face).', 'Utilise le triangle rectangle dessiné dans la bougie.', (s) => a(s, 'laterale')],
    ['volume', 'La quantité de cire', 'Calcule le volume de la bougie et enregistre une mesure.', 'Volume = aire de la base × hauteur ÷ 3.', (s) => a(s, 'volume') && s.mesures.length > 0],
    ['patron', 'L’emballage', 'Déplie la feuille et calcule l’aire latérale.', 'Cône : π × rayon × génératrice. Pyramide : somme des aires des triangles.', (s) => a(s, 'deplie', 'aire')],
    ['petit', 'Coupe la pointe', 'Place le fil, coupe et calcule le volume de la petite bougie.', 'Les longueurs sont multipliées par k, le volume par k³.', (s) => a(s, 'coupe', 'petit')],
    ['tronc', 'Ce qui reste', 'Calcule le volume du tronc.', 'Grand volume moins petit volume.', (s) => a(s, 'tronc')],
  ],
  questions: [
    qNombre('q1', 'Une pyramide a une base de 30 cm² et une hauteur de 12 cm. Quel est son volume, en cm³ ?', 120, 'cm³', '30 × 12 ÷ 3 = 120.'),
    qNombre('q2', 'Un cône a un rayon de 5 cm et une hauteur de 12 cm. Combien mesure sa génératrice, en cm ?', 13, 'cm', '5² + 12² = 169 et 13² = 169.'),
    qChoix('q3', 'La section d’une pyramide à base carrée par un plan parallèle à la base est…', ['un triangle', 'un carré', 'un rectangle quelconque'], 1, 'C’est une réduction de la base.'),
    qNombre('q4', 'On coupe un cône à mi-hauteur. Par combien le volume du petit cône est-il divisé ?', 8, '', '(1/2)³ = 1/8.'),
    qChoix('q5', 'Le patron de la surface latérale d’un cône est…', ['un triangle', 'un secteur de disque', 'un rectangle'], 1, 'Toutes les génératrices ont la même longueur : elles deviennent les rayons du secteur.'),
  ],
  conclusion: 'Un cône ou une pyramide occupe le tiers du cylindre ou du prisme droit de même base et de même hauteur : son volume est aire de la base × hauteur ÷ 3. La hauteur, le rayon et la génératrice forment un triangle rectangle, ce qui permet de calculer la génératrice sans la mesurer. Le patron d’un cône est un secteur de disque et un disque. Un plan parallèle à la base découpe un petit solide semblable : si les longueurs sont multipliées par k, les aires le sont par k² et les volumes par k³. Le volume du tronc s’obtient par différence.',
  defis: [
    defi<S>('partage', 'Deux parts égales', 'Coupe la bougie pour que la pointe et le tronc aient presque le même volume (à 2 % près), puis enregistre.', (s) => note(s, (d) => d.petit !== null && Math.abs(d.petit / d.volume - 0.5) < 0.02), 'Bravo : k³ vaut environ 0,5 pour k ≈ 0,79. Il faut couper bien plus bas que le milieu !', 'À mi-hauteur, la pointe ne contient qu’un huitième de la cire : descends le fil.'),
    defi<S>('demi-disque', 'Un demi-disque', 'Trouve un cône dont l’emballage latéral est presque un demi-disque (180° à 2° près), puis enregistre.', (s) => note(s, (d) => d.solide === 'cône' && Math.abs(d.angle - 180) <= 2), 'Bravo : la génératrice est alors le double du rayon.', 'L’angle vaut 360° × rayon ÷ génératrice.'),
    defi<S>('commande', 'La commande', 'Fabrique une bougie pyramidale à base carrée de 400 cm³ exactement, puis enregistre.', (s) => note(s, (d) => d.solide.includes('carrée') && Math.abs(d.volume - 400) < 0.01), 'Bravo : 10 × 10 × 12 ÷ 3 = 400.', 'côté × côté × hauteur doit être égal à 1 200.'),
  ],
  limites: ['L’épaisseur des moules et la mèche sont négligées.', 'La cire diminue un peu de volume en refroidissant ; le modèle n’en tient pas compte.', 'Les patrons sont dessinés sans languettes de collage.'],
  pistes: ['Comment trouver le volume d’un tas de mil conique sans le peser ?', 'Pourquoi un verre conique rempli à moitié de sa hauteur est-il presque vide ?', 'Quelle est la forme de la section d’un cône par un plan incliné ?'],
  exercices: [
    ['Un cône', 'Rayon 3 cm, hauteur 4 cm. Calcule la génératrice, puis l’aire latérale (π ≈ 3,14).', '3² + 4² = 25 : la génératrice mesure 5 cm. Aire : 3,14 × 3 × 5 = 47,1 cm².'],
    ['Une pyramide', 'Base carrée de 9 cm de côté, hauteur 10 cm. Calcule le volume.', '81 × 10 ÷ 3 = 270 cm³.'],
    ['Un tronc', 'On coupe la pyramide précédente à 1/3 de la hauteur en partant du sommet. Calcule le volume du tronc.', '270 ÷ 27 = 10 ; 270 − 10 = 260 cm³.'],
  ],
  analyse: (s) => tableau(['n°', 'Solide', 'Base', 'Hauteur', 'Volume', 'Aire latérale', 'Coupe'], s.mesures.map((m) => [m.n, m.donnees.solide, `${m.donnees.base} cm`, `${fr(m.donnees.h)} cm`, `${fr(m.donnees.volume, 1)} cm³`, `${fr(m.donnees.aireLaterale, 1)} cm²`, m.donnees.k === null ? 'non coupé' : `k = ${fr(m.donnees.k)} : ${fr(m.donnees.petit!, 1)} cm³ + ${fr(m.donnees.tronc!, 1)} cm³`]), s.mesures.length > 1 ? ['Le volume est proportionnel à la hauteur, et au carré des dimensions de la base.'] : []),
  montage: (mode, d) => bougieDepart(d === 'partage' ? 'couper' : d === 'demi-disque' ? 'patron' : d === 'commande' ? 'mesurer' : ((['verser', 'mesurer', 'patron', 'couper'].includes(mode as string) ? mode : 'verser') as Mode), (d === 'commande' ? 'carree' : 'cone') as SolideId),
});
