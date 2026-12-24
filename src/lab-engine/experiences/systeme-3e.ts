/**
 * Mathématiques 3e, chapitre A3 « Équations et systèmes d'équations à deux inconnues ». Atelier :
 * deux commandes au marché, deux prix à retrouver. Contenu SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { systemeDepart, type Montage } from '../models/systeme/modele';
import { moteurSysteme, type MesureSysteme } from '../models/systeme/moteur';

type S = { montage: Montage; mesures: { n: number; donnees: MesureSysteme }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));

export const systeme3e = atelier3e({
  id: 'commandes-marche-3e',
  moteur: moteurSysteme,
  dossier: 'systeme',
  chapitre: 'maths-3e:A3',
  titre: 'Les deux commandes du marché',
  problematique: 'Awa paie 1 900 F pour 3 bouteilles de bissap et 2 mangues. Moussa paie 900 F pour 1 bouteille et 2 mangues. Quel est le prix de chaque produit ?',
  objectifs: ['Traduire une situation par un système de deux équations.', 'Éliminer une inconnue par combinaison, puis remplacer.', 'Lire la solution comme le point commun à deux droites.', 'Reconnaître un système sans solution ou avec une infinité de solutions.'],
  competences: ['Modéliser', 'Combiner deux équations', 'Représenter graphiquement', 'Vérifier une solution'],
  prerequis: ['Équations du premier degré à une inconnue (4e).', 'Repérage d’un point dans le plan (5e, 4e).', 'Applications linéaires et droites (4e).'],
  materiel: [
    ['commandes', 'Deux plateaux garnis : une équation pour chacun.'],
    ['ardoises-prix', 'Elles portent l’équation et le total payé.'],
    ['monnaie', 'Les pièces montrent le total à payer.'],
    ['tableau-droites', 'Il représente chaque commande par une droite.'],
  ],
  hypothese: ['Une seule commande, « 3 bouteilles et 2 mangues : 1 900 F », suffit-elle pour connaître les deux prix ?', ['oui, toujours', 'non, plusieurs couples de prix conviennent', 'non, aucun prix ne convient']],
  protocole: [
    ['materiel', 'Découvre l’étal', 'Touche les commandes, une ardoise, les pièces et le tableau.', 'Dans la boîte à matériel ou dans la scène.', vuTout('commandes', 'ardoises-prix', 'monnaie', 'tableau-droites')],
    ['couple', 'Une équation, beaucoup de couples', 'Sur le tableau, place le point sur l’une des deux droites, puis vérifie-le.', 'Tous les points d’une droite donnent le bon total pour cette commande.', (s) => a(s, 'couple:simple')],
    ['graphe', 'Les deux à la fois', 'Place le point à l’endroit qui convient aux deux commandes.', 'Il doit être sur les deux droites.', (s) => a(s, 'graphe:simple')],
    ['retrancher', 'Retrancher', 'Retire la commande (2) de la commande (1), puis partage ce qui reste.', 'Les deux mangues disparaissent : il ne reste que du bissap.', (s) => a(s, 'seule:simple')],
    ['prix', 'Les deux prix', 'Remplace le prix trouvé dans l’autre commande et termine.', '« Payer à part » remplace les objets dont tu connais le prix.', (s) => a(s, 'prix:simple')],
    ['double', 'Multiplier d’abord', 'Résous « Aucune quantité égale » : multiplie une commande pour avoir autant de mangues dans les deux.', '2 mangues d’un côté, 4 de l’autre : par combien multiplier ?', (s) => a(s, 'prix:double')],
    ['suspect', 'Un ticket suspect', 'Montre que les deux tickets de « Un ticket suspect » se contredisent.', 'Multiplie, puis retranche : il ne reste aucun objet, mais il reste un prix.', (s) => a(s, 'conclu:erreur')],
    ['noter', 'Enregistre', 'Enregistre un système résolu.', 'Bouton « Enregistrer la mesure ».', (s) => s.mesures.some((m) => !!m.donnees?.solution)],
  ],
  questions: [
    qChoix('q1', 'Le couple (2 ; 3) est solution de 4x − y = 5. Vrai ou faux ?', ['vrai', 'faux'], 0, '4 × 2 − 3 = 5 : l’égalité est vraie.'),
    qNombre('q2', 'x + y = 10 et x − y = 4. Combien vaut x ?', 7, '', 'En ajoutant : 2x = 14, donc x = 7 et y = 3.'),
    qChoix('q3', 'Pour éliminer y entre 2x + 3y = 7 et 5x + y = 11, on peut multiplier la seconde par…', ['2', '3', '5'], 1, 'On obtient 3y dans les deux équations.'),
    qChoix('q4', 'Deux droites parallèles et distinctes représentent un système qui a…', ['une solution', 'une infinité de solutions', 'aucune solution'], 2, 'Elles n’ont aucun point commun.'),
    qNombre('q5', '2 stylos et 1 cahier coûtent 700 F. Un cahier coûte 300 F. Quel est le prix d’un stylo, en francs ?', 200, 'F', '2 stylos coûtent 700 − 300 = 400 F, donc un stylo coûte 200 F.'),
  ],
  conclusion: 'Une équation à deux inconnues a une infinité de couples solutions, tous situés sur une droite. Résoudre un système, c’est chercher les couples qui vérifient les deux équations à la fois : le point commun aux deux droites. Par combinaison, on multiplie une équation ou les deux, puis on retranche pour éliminer une inconnue. On remplace ensuite la valeur trouvée. Si les droites sont parallèles, il n’y a pas de solution ; si elles sont confondues, il y en a une infinité.',
  defis: [
    defi<S>('croise', 'Deux multiplications', 'Résous 3x + 4y = 2 500 et 2x + 3y = 1 800, puis enregistre.', (s) => s.mesures.some((m) => m.donnees.systeme === 'croise' && m.donnees.solution), 'Bravo : une bouteille coûte 300 F et une mangue 400 F.', 'Multiplie (1) par 2 et (2) par 3 : 6 bouteilles dans chaque commande.'),
    defi<S>('prix', 'Le bon ordre', 'Résous « Un seul paquet de la seconde sorte », puis enregistre.', (s) => s.mesures.some((m) => m.donnees.systeme === 'prix' && m.donnees.solution), 'Bravo : 400 F et 250 F.', 'Il n’y a qu’une mangue dans (2) : multiplie (2) par 3.'),
    defi<S>('jumeau', 'Deux tickets jumeaux', 'Que peux-tu dire de 2x + y = 800 et 4x + 2y = 1 600 ? Prouve-le et enregistre.', (s) => s.mesures.some((m) => m.donnees.systeme === 'jumeau' && m.donnees.solution), 'Bravo : les deux tickets disent la même chose, il y a une infinité de couples.', 'Multiplie (1) par 2 et retranche.'),
  ],
  limites: ['Les prix sont inventés et vont de 0 à 1 000 F, par pas de 50 F.', 'On suppose que le prix d’un objet ne change pas avec la quantité : au marché, on peut marchander.', 'On ne peut retirer que des objets présents : la combinaison sur le papier permet aussi des nombres négatifs.'],
  pistes: ['Un troisième client achète 2 bouteilles et 5 mangues : combien paiera-t-il ?', 'Invente deux commandes dont la solution est (250 ; 150).', 'Que devient le point commun quand on multiplie une équation par 2 ?'],
  exercices: [
    ['Billets', '10 billets de 1 000 F et de 2 000 F font 14 000 F. Combien y en a-t-il de chaque ?', 'x + y = 10 et 1 000x + 2 000y = 14 000 : 6 billets de 1 000 F et 4 billets de 2 000 F.'],
    ['Substitution', 'Résous y = 2x − 1 et 3x + y = 9.', '3x + 2x − 1 = 9, donc x = 2 et y = 3.'],
    ['Rectangle', 'Le périmètre d’un champ est 100 m et la longueur dépasse la largeur de 10 m. Quelles sont ses dimensions ?', 'L + l = 50 et L − l = 10 : L = 30 m et l = 20 m.'],
  ],
  analyse: (s) => tableau(['n°', 'Système', 'Opérations', 'Commandes à la fin', 'Conclusion'], s.mesures.map((m) => [m.n, m.donnees.depart, m.donnees.etapes, m.donnees.etat, m.donnees.solution || '—']), s.mesures.length > 1 ? ['Chaque opération garde les mêmes solutions : le point commun ne bouge pas.'] : []),
  montage: (_m, d) => systemeDepart(d && ['croise', 'prix', 'jumeau'].includes(d) ? d : 'simple'),
});
