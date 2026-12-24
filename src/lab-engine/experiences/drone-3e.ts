/**
 * Mathématiques 3e, chapitre G5 « Vecteurs ». Atelier : piloter un drone sur un terrain
 * quadrillé, additionner ses déplacements, corriger le vent, multiplier un vecteur.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { droneDepart, type Drone, type Mode } from '../models/drone/modele';
import { moteurDrone, type MesureDrone } from '../models/drone/moteur';

type S = { montage: Drone; mesures: { n: number; donnees: MesureDrone }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureDrone) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const drone3e = atelier3e({
  id: 'drone-vecteurs-3e',
  moteur: moteurDrone,
  dossier: 'drone',
  chapitre: 'maths-3e:G5',
  titre: 'Le drone du club de robotique',
  problematique: 'Le drone enchaîne plusieurs déplacements et le vent le pousse. Quel déplacement unique donne le même résultat, et comment atteindre une balise du premier coup ?',
  objectifs: ['Additionner deux vecteurs avec la relation de Chasles.', 'Reconnaître le parallélogramme de la somme.', 'Utiliser le vecteur nul, l’opposé et la différence.', 'Multiplier un vecteur par un nombre et reconnaître des vecteurs colinéaires.'],
  competences: ['Modéliser un déplacement', 'Raisonner sur une figure', 'Calculer avec des nombres relatifs'],
  prerequis: ['Vecteur, translation, vecteurs égaux (4e).', 'Parallélogramme.', 'Nombres relatifs.'],
  materiel: [
    ['drone-club', 'Il exécute exactement le déplacement préparé.'],
    ['tablette-vol', 'Elle prépare un déplacement : cases à droite ou à gauche, vers le haut ou vers le bas.'],
    ['balises-sol', 'Elles marquent les points à atteindre.'],
    ['manche-air', 'Elle montre la direction et le sens du vent.'],
  ],
  securite: ['Un vrai drone vole loin des personnes, avec un adulte, et jamais près d’un aéroport.'],
  hypothese: ['Le drone fait le déplacement u, puis v. S’il fait d’abord v, puis u, il arrive…', ['au même point', 'à un autre point', 'au même point seulement si u et v ont la même longueur']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche le drone, la tablette, les balises et la manche à air.', 'Dans la boîte à matériel ou dans la scène.', vuTout('drone-club', 'tablette-vol', 'balises-sol', 'manche-air')],
    ['chasles', 'Un seul déplacement', 'Fais deux déplacements ou plus, puis donne le déplacement direct qui a le même résultat.', 'Ajoute les cases vers la droite, puis les cases vers le haut.', (s) => a(s, 'chasles')],
    ['ordre', 'Change l’ordre', 'Recommence avec deux déplacements, puis échange-les. Quelle figure vois-tu ?', 'Les deux déplacements ne doivent pas avoir la même direction.', (s) => a(s, 'parallelogramme')],
    ['nul', 'Reviens au départ', 'Fais au moins trois déplacements dont la somme est le vecteur nul.', 'Le dernier déplacement est l’opposé de la somme des autres.', (s) => a(s, 'nul')],
    ['vent', 'Contre le vent', 'Trouve la commande qui mène à la balise malgré le vent, puis enregistre une mesure.', 'commande = déplacement voulu − vent.', (s) => a(s, 'vent:0') && note(s, (d) => d.mode === 'vent' && d.touche)],
    ['multiples', 'Multiplie un vecteur', 'Essaie un nombre k plus grand que 1, puis un nombre négatif.', 'Observe la direction, le sens et la longueur.', (s) => a(s, 'multiples')],
    ['k', 'Trouve le nombre', 'Calcule k pour que k × AB mène à la balise C.', 'Compare les cases de AC à celles de AB.', (s) => s.montage.resolues.some((k) => k.startsWith('k:'))],
  ],
  questions: [
    qChoix('q1', 'La somme des vecteurs AB et BC est le vecteur…', ['CA', 'AC', 'BA'], 1, 'C’est la relation de Chasles : on part de A, on arrive en C.'),
    qChoix('q2', 'Dans un parallélogramme ABDC, la somme des vecteurs AB et AC est…', ['AD', 'BC', 'DA'], 0, 'C’est la diagonale qui part de A.'),
    qNombre('q3', 'AC = −3 × AB (en vecteurs) et AB = 2 cm. Combien mesure AC, en cm ?', 6, 'cm', 'La longueur est multipliée par 3 ; le signe change le sens.'),
    qChoix('q4', 'Les vecteurs AB et AC sont colinéaires. Que peut-on dire des points A, B et C ?', ['Ils sont alignés', 'Ils forment un triangle rectangle', 'Rien'], 0, 'Même direction et un point commun : les droites (AB) et (AC) sont confondues.'),
    qChoix('q5', 'Le drone fait 3 cases à droite puis 4 vers le haut. À vol d’oiseau, il est à…', ['7 cases', '5 cases', '1 case'], 1, 'Pythagore : 3² + 4² = 25. La longueur de la somme n’est pas la somme des longueurs.'),
  ],
  conclusion: 'Enchaîner deux déplacements, c’est additionner deux vecteurs : aller de A à B puis de B à C revient à aller directement de A à C. L’ordre ne change pas l’arrivée, et les deux chemins dessinent un parallélogramme. Quand le drone revient à son point de départ, la somme est le vecteur nul. Pour corriger le vent, on soustrait son vecteur, c’est-à-dire qu’on ajoute son opposé. Multiplier un vecteur par un nombre garde sa direction : les vecteurs obtenus sont colinéaires, ce qui permet de prouver un alignement ou un parallélisme.',
  defis: [
    defi<S>('tournee', 'La tournée des balises', 'Pars de A, passe par P, puis Q, puis R et reviens en A, en quatre déplacements.', (s) => a(s, 'tournee'), 'Bravo : la somme des quatre déplacements est le vecteur nul.', 'Compte les cases d’une balise à la suivante ; le nombre est négatif vers la gauche ou vers le bas.'),
    defi<S>('tempete', 'Vent fort de face', 'Choisis le vent fort de face et atteins la balise.', (s) => a(s, 'vent:2'), 'Bravo !', 'Soustraire (−1 ; −3), c’est ajouter (1 ; 3).'),
    defi<S>('milieu', 'Au milieu', 'Avec un multiple de AB, pose le drone exactement au milieu de [AB], puis enregistre.', (s) => note(s, (d) => d.k === 0.5), 'Bravo : AM est la moitié de AB (en vecteurs).', 'Au milieu, le déplacement est la moitié de AB : k = 1/2.'),
  ],
  limites: ['Le vent est supposé constant et le drone n’a pas de correction automatique.', 'Le drone se déplace d’un nombre entier de cases dans les modes « trajet » et « vent ».', 'La hauteur de vol ne change pas : on étudie seulement le déplacement au-dessus du sol.'],
  pistes: ['Comment un avion choisit-il son cap quand il y a du vent ?', 'Une pirogue traverse un fleuve : pourquoi arrive-t-elle plus bas que prévu ?', 'Peut-on toujours atteindre un point avec seulement des multiples de deux vecteurs ?'],
  exercices: [
    ['Chasles', 'Simplifie : MN + NP + PM (en vecteurs).', 'MN + NP est MP, et MP + PM est le vecteur nul.'],
    ['Milieu', 'I est le milieu de [AB]. Écris AI et BI en fonction de AB (en vecteurs).', 'AI est la moitié de AB ; BI est son opposé, −1/2 AB.'],
    ['Alignement', 'On sait que AC = 2/5 AB (en vecteurs). Que peut-on dire de A, B, C ?', 'AB et AC sont colinéaires : A, B, C sont alignés, C est sur [AB].'],
  ],
  analyse: (s) => tableau(['n°', 'Situation', 'Déplacements', 'Résultat', 'Distance directe'], s.mesures.map((m) => [m.n, m.donnees.situation, m.donnees.deplacements, m.donnees.resultat, `${fr(m.donnees.distance)} m`]), s.mesures.length > 1 ? ['Le résultat s’obtient en ajoutant séparément les cases horizontales et les cases verticales.'] : []),
  montage: (mode, d) => (d === 'tempete' ? { ...droneDepart('vent'), scenario: 2 } : droneDepart(d === 'milieu' ? 'multiple' : d === 'tournee' ? 'trajet' : ((['trajet', 'vent', 'multiple'].includes(mode as string) ? mode : 'trajet') as Mode))),
});
