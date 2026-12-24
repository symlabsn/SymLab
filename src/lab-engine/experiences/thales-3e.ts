/**
 * Mathématiques 3e, chapitre G1 « Théorème de Thalès ». Atelier : hauteur d'un arbre par les ombres,
 * largeur d'un fleuve (configuration croisée) et réciproque avec un étal pliant.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { thalesDepart, type Thales } from '../models/thales/modele';
import { moteurThales, type MesureThales } from '../models/thales/moteur';

type S = { montage: Thales; mesures: { n: number; donnees: MesureThales }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureThales) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const thales3e = atelier3e({
  id: 'thales-terrain-3e',
  moteur: moteurThales,
  dossier: 'thales',
  chapitre: 'maths-3e:G1',
  titre: 'La hauteur du rônier',
  problematique: 'Comment connaître la hauteur d’un rônier sans y grimper, ou la largeur d’un fleuve sans le traverser ?',
  objectifs: ['Reconnaître une configuration de Thalès, triangles emboîtés ou croisés.', 'Écrire l’égalité des rapports et calculer une longueur.', 'Démontrer que deux droites sont parallèles avec la réciproque.', 'Relier le rapport des longueurs et celui des aires.'],
  competences: ['Mesurer', 'Modéliser', 'Calculer une quatrième proportionnelle', 'Démontrer'],
  prerequis: ['Droites parallèles et sécantes.', 'Proportionnalité, produits en croix.', 'Droite des milieux (4e).'],
  materiel: [
    ['jalon-thales', 'Bâton vertical de 1,50 m : il remplace un petit arbre de hauteur connue.'],
    ['metre-ruban', 'Il donne les distances au sol.'],
    ['piquets-visee', 'Ils servent à aligner des points de part et d’autre du fleuve.'],
    ['etal-pliant', 'Ses pieds croisés forment deux triangles : on y teste la réciproque.'],
  ],
  securite: ['Ne regarde jamais le soleil en face pour faire une visée : observe seulement les ombres.', 'Reste loin du bord de l’eau.'],
  hypothese: ['Un bâton de 1,50 m a une ombre de 1,80 m. Au même moment, l’ombre du rônier mesure 10,80 m. Sa hauteur est à ton avis…', ['10,50 m', '9 m', '13 m']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche le jalon, le mètre ruban, les piquets et l’étal.', 'Dans la boîte à matériel : chaque objet sert dans l’une des trois situations.', vuTout('jalon-thales', 'metre-ruban', 'piquets-visee', 'etal-pliant')],
    ['aligner', 'Superpose les ombres', 'Déplace le jalon jusqu’à ce que son ombre finisse au même point O que celle du rônier.', 'Le rayon de soleil doit toucher les deux sommets, N et B.', (s) => a(s, 'aligne:ronier')],
    ['hauteur', 'Calcule la hauteur', 'Tends le mètre, relève OM et OA, puis calcule AB. Enregistre.', 'OM/OA = MN/AB, donc AB = MN × OA ÷ OM.', (s) => a(s, 'hauteur:ronier') && note(s, (d) => d.mode === 'ombre' && d.ok)],
    ['antenne', 'Recommence avec l’antenne', 'Choisis l’antenne et une autre heure, puis calcule sa hauteur.', 'Les longueurs des ombres changent, pas la méthode.', (s) => a(s, 'hauteur:antenne')],
    ['fleuve', 'Vise l’autre rive', 'Au bord du fleuve, règle DE pour que E, O et l’arbre A soient alignés.', 'La ligne de visée doit arriver sur l’arbre A.', (s) => s.montage.resolues.some((k) => k.startsWith('aligne:fleuve'))],
    ['largeur', 'Calcule la largeur AB', 'Avec OB, OD et DE, calcule la largeur du fleuve.', 'OD/OB = DE/AB.', (s) => s.montage.resolues.some((k) => k.startsWith('largeur:'))],
    ['reciproque', 'Règle l’étal', 'Compare OA/OB et OC/OE, calcule OC pour que le plateau soit horizontal, puis choisis ce cran.', '60/72 = OC/60.', (s) => a(s, 'penche', 'cran', 'parallele')],
  ],
  questions: [
    qNombre('q1', 'OM = 2, OA = 8 et MN = 1,5. Combien vaut AB ?', 6, 'm', 'AB = 1,5 × 8 ÷ 2 = 6.'),
    qChoix('q2', 'Pour appliquer le théorème de Thalès, il faut savoir que…', ['les droites (MN) et (AB) sont parallèles', 'le triangle est rectangle', 'les longueurs sont entières'], 0, 'Le parallélisme est l’hypothèse du théorème.'),
    qChoix('q3', 'OA/OB = 0,8 et OC/OE = 0,75. Les droites (AC) et (BE) sont…', ['parallèles', 'non parallèles', 'on ne peut pas savoir'], 1, 'Si elles étaient parallèles, les deux rapports seraient égaux.'),
    qChoix('q4', 'Pourquoi le jalon et le tronc sont-ils parallèles ?', ['ils sont tous les deux verticaux', 'ils ont la même hauteur', 'ils sont dans l’ombre'], 0, 'Deux droites perpendiculaires au même sol horizontal sont parallèles.'),
    qNombre('q5', 'Si toutes les longueurs sont multipliées par 3, par combien l’aire est-elle multipliée ?', 9, '', '3² = 9.'),
  ],
  conclusion: 'Quand deux droites sécantes en O sont coupées par deux droites parallèles, les longueurs des deux triangles sont proportionnelles : OM/OA = ON/OB = MN/AB. On calcule ainsi une hauteur ou une largeur inaccessible à partir de longueurs mesurables. Réciproquement, si les points sont placés dans le même ordre et si deux rapports sont égaux, les droites sont parallèles : c’est ce qui rend l’étal horizontal. Quand les longueurs sont multipliées par k, les aires sont multipliées par k².',
  defis: [
    defi<S>('minaret', 'Le minaret', 'Mesure la hauteur du minaret avec les ombres et enregistre.', (s) => a(s, 'hauteur:minaret') && note(s, (d) => d.situation.startsWith('le minaret') && d.ok), 'Bravo : 15 m.', 'Superpose les deux ombres, puis tends le mètre.'),
    defi<S>('autre', 'D’autres piquets, le même fleuve', 'Trouve la largeur du fleuve avec OB = 16 m. Le résultat doit rester le même.', (s) => a(s, 'largeur:16'), 'Bravo : 24 m, quels que soient les piquets.', 'Règle OB à 16, choisis OD, puis aligne E, O et A.'),
    defi<S>('aires', 'Le rapport des aires', 'Avec le rônier, les ombres superposées, par combien faut-il multiplier l’aire du triangle OMN pour obtenir celle de OAB ?', (s) => a(s, 'aires:ronier'), 'Bravo : 6² = 36.', 'Cherche d’abord le rapport des longueurs, AB ÷ MN.'),
  ],
  limites: ['Le sol est supposé horizontal et le jalon parfaitement vertical.', 'Les rayons du soleil sont supposés parallèles, ce qui est vrai à notre échelle.', 'Les hauteurs, la largeur et les longueurs d’ombre sont inventées ; à une heure donnée, l’ombre réelle dépend du lieu et de la date.'],
  pistes: ['Mesure la hauteur d’un arbre ou d’un poteau de ton école avec cette méthode.', 'Que se passe-t-il si le jalon penche ?', 'Comment partager une ficelle en 5 parties égales avec Thalès, sans mesurer ?'],
  exercices: [
    ['Triangles emboîtés', 'B est sur [AD], C sur [AE], (BC) // (DE). AB = 4, AD = 12, AC = 5. Calcule AE.', 'AE = 5 × 12 ÷ 4 = 15.'],
    ['Réciproque', 'AB = 6, AD = 15, AC = 7, AE = 14. (BC) et (DE) sont-elles parallèles ?', '6/15 = 0,4 et 7/14 = 0,5 : non.'],
    ['Croisés', '(AC) et (BD) se coupent en O, (AB) // (CD). OA = 4, OC = 10, OB = 5. Calcule OD.', 'OD = 5 × 10 ÷ 4 = 12,5.'],
  ],
  analyse: (s) => tableau(['n°', 'Situation', 'Configuration', 'Rapports', 'Résultat'], s.mesures.map((m) => [m.n, m.donnees.situation, m.donnees.ok ? 'réalisée' : 'non réalisée', m.donnees.rapports, m.donnees.resultat]), s.mesures.length > 1 ? ['Quand la configuration est réalisée, les rapports sont égaux.'] : []),
  montage: (_m, d) => (d === 'minaret' ? thalesDepart('ombre', { objet: 'minaret' }) : d === 'autre' ? thalesDepart('fleuve') : thalesDepart()),
});
