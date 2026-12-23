/**
 * Mathématiques 4e, chapitre A4 « Inéquations et systèmes de deux inéquations ». Atelier : charger
 * une pirogue sans dépasser sa ligne de charge, en gagnant assez ; chaque condition est un ruban
 * sur une planche graduée. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { chargementDepart, type Chargement } from '../models/inequations/modele';
import { moteurInequations, type MesureInequations } from '../models/inequations/moteur';

type S = { montage: Chargement; mesures: { n: number; donnees: MesureInequations }[]; vus: string[] };

export const inequations4e = atelier4e({
  id: 'pirogue-inequations-4e',
  moteur: moteurInequations,
  dossier: 'inequations',
  chapitre: 'maths-4e:A4',
  titre: 'La pirogue bien chargée : inéquations et intervalles',
  problematique: 'Trop de sacs, la pirogue est en danger. Trop peu de sacs, le voyage ne rapporte pas assez. Combien de sacs peut-on charger ?',
  objectifs: ['Tester si un nombre est solution d’une inéquation.', 'Résoudre une inéquation et changer le sens quand on divise par un nombre négatif.', 'Représenter les solutions sur une droite graduée, avec le bon crochet.', 'Trouver les solutions communes à deux inéquations.'],
  competences: ['Traduire une contrainte', 'Résoudre une inéquation', 'Représenter un intervalle', 'Interpréter une intersection'],
  prerequis: ['Équations à une inconnue (A3).', 'Comparer des nombres rationnels (A1).'],
  materiel: [
    ['pirogue-chargee', 'Elle s’enfonce quand on ajoute des sacs ; la ligne rouge ne doit pas passer sous l’eau.'],
    ['planche-graduee', 'La droite graduée où l’on place les solutions.'],
    ['rubans-solutions', 'Un ruban par condition, avec son taquet en forme de crochet.'],
    ['bouee-test', 'Elle marque le nombre essayé : verte s’il convient, orange sinon.'],
  ],
  securite: ['Sur l’eau, on porte un gilet de sauvetage et on ne dépasse jamais la charge prévue, même pour un court trajet.'],
  hypothese: ['On sait que 2 < 5. On multiplie les deux nombres par −1. On obtient…', ['−2 < −5', '−2 > −5', '−2 = −5']],
  protocole: [
    ['materiel', 'Découvre le ponton', 'Touche la pirogue, la planche graduée, un ruban et la bouée.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('pirogue-chargee', 'planche-graduee', 'rubans-solutions', 'bouee-test')],
    ['charger', 'Charge des sacs', 'Ajoute des sacs jusqu’à dépasser la ligne de charge, puis enlèves-en. Lis chaque fois si « 50x + 250 ≤ 650 » est vrai.', 'Un nombre est solution si l’inégalité est vraie quand on remplace x.', (s) => [true, false].every((v) => s.montage.essais.some((e) => e.sit === 'pirogue' && e.ok[0] === v)) || s.montage.resolues.includes('pirogue:0')],
    ['capacite', 'La condition de charge', 'Résous 50x + 250 ≤ 650 : place la borne du ruban rouge, son côté et son crochet, puis vérifie.', 'Retire 250 aux deux membres, puis divise par 50.', (s) => s.montage.resolues.includes('pirogue:0')],
    ['commun', 'Les deux conditions à la fois', 'Résous 500x − 2 000 ≥ 500 avec le ruban bleu, vérifie, lis la partie commune et enregistre.', 'Le ruban vert montre les nombres qui vérifient les deux conditions.', (s) => donnees(s).some((d) => d.sit === 'pirogue' && d.juste)],
    ['retourner', 'Multiplie par −1', 'Utilise « Multiplier par −1 » et regarde l’ordre de 2 et de 5.', 'La réglette fait un demi-tour autour de 0.', (s) => s.montage.tours > 0],
    ['negatif', 'Quand le sens change', 'Choisis −3x ≤ 12, résous-la et vérifie.', 'On divise par −3 : l’inégalité change de sens. Contrôle avec x = 0.', (s) => s.montage.resolues.includes('negatif')],
    ['systeme', 'Un système', 'Choisis le système 2x + 3 ≥ −5 et −x + 4 > 1. Place les deux rubans, vérifie, puis enregistre.', 'Pour la seconde, −x > −3 : on multiplie par −1 et le sens change.', (s) => donnees(s).some((d) => d.sit === 'systeme' && d.juste)],
  ],
  questions: [
    qChoix('q1', '3 est-il solution de 2x + 1 < 7 ?', ['oui', 'non'], 1, 'Pour x = 3, 2 × 3 + 1 = 7, et 7 < 7 est faux.'),
    qChoix('q2', 'On divise les deux membres de −5x > 20 par −5. On obtient…', ['x > −4', 'x < −4', 'x < 4'], 1, 'Diviser par un nombre négatif change le sens : x < −4.'),
    qNombre('q3', 'Quel est le plus grand nombre de sacs qui vérifie 50x + 250 ≤ 650 ?', 8, 'sacs', '50x ≤ 400, donc x ≤ 8.'),
    qChoix('q4', 'Quel intervalle correspond à −4 ≤ x < 3 ?', [']−4 ; 3]', '[−4 ; 3]', '[−4 ; 3['], 2, '−4 est compris, son crochet est tourné vers les solutions ; 3 est exclu.'),
    qNombre('q5', 'Combien de nombres entiers vérifient à la fois x ≥ −4 et x < 3 ?', 7, 'entiers', '−4, −3, −2, −1, 0, 1 et 2 : il y en a 7.'),
    qChoix('q6', 'Pour la pirogue, x est un nombre de sacs. Quelles valeurs retient-on ?', ['tous les nombres de [5 ; 8]', 'les entiers 5, 6, 7 et 8', 'seulement 8'], 1, 'On ne charge pas une moitié de sac : parmi les solutions du système, seuls les entiers ont un sens.'),
  ],
  conclusion: 'Une inéquation est une inégalité qui contient une inconnue ; elle a en général une infinité de solutions. On la résout comme une équation, avec une règle en plus : multiplier ou diviser les deux membres par un nombre négatif change le sens de l’inégalité. Les solutions se représentent sur une droite graduée : le crochet est tourné vers les solutions quand la borne est comprise. Résoudre un système de deux inéquations, c’est garder les nombres qui vérifient les deux à la fois. Dans un problème, on choisit ensuite les valeurs qui ont un sens.',
  defis: [
    defi<S>('budget', 'Les mangues d’Awa', 'Résous les deux conditions, vérifie-les, réponds sur la partie commune, puis enregistre.', (s) => donnees(s).some((d) => d.sit === 'budget' && d.juste && d.verdictJuste), 'Bravo : 8 < x ≤ 12. Awa peut acheter plus de 8 kg et au plus 12 kg de mangues.', '350x + 800 ≤ 5 000 donne 350x ≤ 4 200. Et « strictement plus de 8 » exclut 8.'),
    defi<S>('vide', 'Un système sans solution ?', 'Résous x − 3 > 2 et 2x ≤ 4, vérifie les deux rubans, réponds, puis enregistre.', (s) => donnees(s).some((d) => d.sit === 'vide' && d.juste && d.verdictJuste), 'Bravo : x > 5 et x ≤ 2 ne peuvent pas être vrais ensemble.', 'Place les deux rubans : se recouvrent-ils ?'),
    defi<S>('fraction', 'Une borne en fraction', 'Résous 1 − 4x < 2x − 8 et enregistre.', (s) => donnees(s).some((d) => d.sit === 'fraction' && d.juste), 'Bravo : −6x < −9, donc x > 3/2.', 'Regroupe les x à gauche : −6x < −9. Par quel nombre divises-tu ?'),
  ],
  limites: ['L’enfoncement de la pirogue est calculé avec une coque simplifiée et montré trois fois plus grand.', 'Les masses, la charge maximale et les prix sont des valeurs d’exemple.', 'Le taquet se déplace par demi-unités ; les autres bornes s’écrivent en fraction dans les réglages.'],
  pistes: ['Et si chaque sac pesait 75 kg ? Écris et résous la nouvelle inéquation.', 'Invente un système dont la seule solution est 4.', 'Pourquoi une vraie pirogue doit-elle garder plus de marge quand il y a des vagues ?'],
  exercices: [
    ['Sens de l’inégalité', 'Résous 7 − 2x ≥ 1.', '−2x ≥ −6 ; on divise par −2 et le sens change : x ≤ 3.'],
    ['Système', 'Résous x + 5 > 2 et 3x ≤ 12.', 'x > −3 et x ≤ 4 : les solutions sont ]−3 ; 4].'],
    ['Problème', 'Un ascenseur porte au plus 400 kg. Une personne pèse environ 70 kg et la caisse 50 kg. Combien de personnes au plus avec la caisse ?', '70x + 50 ≤ 400 donne x ≤ 5 : au plus 5 personnes.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Situation', 'x essayé', 'Rubans posés', 'Partie commune'],
      s.mesures.map((m) => [m.n, m.donnees.nom, `${String(m.donnees.x).replace('.', ',').replace('-', '−')} (${m.donnees.ok.map((o) => (o ? 'vrai' : 'faux')).join(', ')})`, m.donnees.poses.join(' et '), m.donnees.commun ?? '—']),
      donnees(s).some((d) => d.juste) ? ['Un nombre de la partie commune rend vraies toutes les conditions.'] : [],
    ),
  montage: (_m, d) => chargementDepart(d === 'budget' || d === 'vide' || d === 'fraction' ? d : 'pirogue'),
});
