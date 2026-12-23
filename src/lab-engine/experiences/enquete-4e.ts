/**
 * Mathématiques 4e, chapitre A6 « Statistique ». Atelier : une enquête auprès de 24 élèves qui se
 * rangent en diagramme en bâtons puis en diagramme circulaire dans la cour. Données fictives.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { depouille, enqueteDepart, type Enquete } from '../models/enquete/modele';
import { juste, moteurEnquete, type MesureEnquete } from '../models/enquete/moteur';

type S = { montage: Enquete; mesures: { n: number; donnees: MesureEnquete }[]; vus: string[] };
const a = (s: S, k: string) => s.montage.resolues.includes(k);

export const enquete4e = atelier4e({
  id: 'enquete-statistique-4e',
  moteur: moteurEnquete,
  dossier: 'enquete',
  chapitre: 'maths-4e:A6',
  titre: 'L’enquête dans la cour : effectifs, diagrammes et moyenne',
  problematique: 'Comment résumer les réponses de 24 élèves pour qu’on les comprenne d’un coup d’œil ?',
  objectifs: ['Distinguer un caractère qualitatif et un caractère quantitatif.', 'Dépouiller des réponses et calculer effectifs, fréquences et effectifs cumulés.', 'Construire un diagramme en bâtons et un diagramme circulaire.', 'Déterminer le mode et calculer la moyenne.'],
  competences: ['Recueillir des données', 'Organiser un tableau', 'Représenter une série', 'Interpréter un résultat'],
  prerequis: ['Proportionnalité et pourcentages (5e).', 'Mesure des angles (6e).'],
  materiel: [
    ['eleves-enquete', 'La population : 24 élèves, chacun avec sa réponse sur une ardoise.'],
    ['tableau-depouillement', 'On y trace un bâton par réponse, par groupes de cinq.'],
    ['craie-sol', 'Des colonnes graduées tracées au sol pour le diagramme en bâtons.'],
    ['corde-secteurs', 'Des cordes qui partagent le cercle en secteurs.'],
  ],
  securite: ['Pour une vraie enquête : demande l’accord des élèves, pose des questions qui ne gênent personne et garde les réponses anonymes.'],
  hypothese: ['La moitié des élèves viennent à pied. Dans le diagramme circulaire, leur secteur mesure…', ['50°', '180°', '360°']],
  protocole: [
    ['materiel', 'Découvre la cour', 'Touche un élève, le tableau, les colonnes à la craie et les cordes.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('eleves-enquete', 'tableau-depouillement', 'craie-sol', 'corde-secteurs')],
    ['depouiller', 'Dépouille les réponses', 'Interroge quelques élèves, puis tout le monde. Contrôle que la somme des effectifs est 24.', 'Le tableau se remplit : un bâton par réponse.', (s) => depouille(s.montage) || a(s, 'transport:mode')],
    ['batons', 'Range les élèves en colonnes', 'Forme le diagramme en bâtons, puis donne le mode dans les réglages.', 'Le mode est la réponse de la plus grande colonne.', (s) => a(s, 'transport:mode')],
    ['frequence', 'Calcule une fréquence', 'Choisis une réponse et calcule sa fréquence en pourcentage.', 'Effectif ÷ 24 × 100.', (s) => a(s, 'transport:frequence')],
    ['cercle', 'Forme le cercle', 'Forme le diagramme circulaire, calcule l’angle d’un secteur et enregistre.', '360 × effectif ÷ 24.', (s) => donnees(s).some((d) => d.serie === 'transport' && d.forme === 'cercle' && juste(d.reponses.angle))],
    ['cumul', 'Un caractère quantitatif', 'Choisis « Frères et sœurs », dépouille, puis compte les élèves qui ont 2 frères et sœurs ou moins.', 'C’est l’effectif cumulé de la valeur 2. Choisis « 2 » comme réponse étudiée.', (s) => a(s, 'fratrie:cumul')],
    ['moyenne', 'La moyenne', 'Calcule le nombre moyen de frères et sœurs, vérifie et enregistre.', '(0 × 2 + 1 × 4 + 2 × 8 + 3 × 6 + 4 × 4) ÷ 24', (s) => donnees(s).some((d) => d.serie === 'fratrie' && juste(d.reponses.moyenne))],
  ],
  questions: [
    qChoix('q1', 'Le moyen de transport est un caractère…', ['quantitatif', 'qualitatif'], 1, 'Il ne se mesure pas par un nombre : il est qualitatif. On ne peut pas en calculer la moyenne.'),
    qNombre('q2', '6 élèves sur 24 viennent en car rapide. Quelle est cette fréquence ?', 25, '%', '6 ÷ 24 × 100 = 25 %.'),
    qNombre('q3', '4 élèves sur 24 viennent à moto. Quel est l’angle du secteur ?', 60, '°', '360 × 4 ÷ 24 = 60°.'),
    qNombre('q4', 'Notes : 8 (3 élèves), 10 (5 élèves) et 14 (2 élèves). Quelle est la moyenne ?', 10.2, '', '(24 + 50 + 28) ÷ 10 = 102 ÷ 10 = 10,2.', 0.01),
    qChoix('q5', 'La moyenne du nombre de frères et sœurs est 2,25. Cela veut dire que…', ['un élève a 2,25 frères et sœurs', 'si on partageait également, chacun en aurait 2,25', 'la plupart en ont 2,25'], 1, 'La moyenne est la valeur du partage égal ; elle peut ne correspondre à aucun élève.'),
    qChoix('q6', 'La somme de toutes les fréquences d’une série est…', ['24', '100 %', '360 %'], 1, 'Toute la population est comptée une seule fois : 100 %.'),
  ],
  conclusion: 'Dans une enquête, on étudie un caractère chez les individus d’une population. Dépouiller, c’est compter combien d’individus donnent chaque réponse : ce sont les effectifs. La fréquence compare l’effectif au total, souvent en pourcentage. Un diagramme en bâtons montre les effectifs par des hauteurs ; un diagramme circulaire les montre par des angles, avec 360° pour tout le monde. Le mode est la réponse la plus fréquente. Pour un caractère quantitatif, on calcule aussi les effectifs cumulés et la moyenne : somme des valeurs divisée par l’effectif total.',
  defis: [
    defi<S>('sachets', 'La cour propre', 'Dépouille l’enquête « Sachets ramassés », donne le mode et la moyenne, puis enregistre.', (s) => donnees(s).some((d) => d.serie === 'sachets' && juste(d.reponses.mode) && juste(d.reponses.moyenne)), 'Bravo : le mode est 3 et la moyenne 72 ÷ 24, c’est 3 sachets par élève.', 'Commence par interroger tout le monde, puis multiplie chaque nombre de sachets par son effectif.'),
    defi<S>('notes', 'Les notes du devoir', 'Dans « Notes du devoir », trouve la moyenne, puis combien d’élèves ont 10 ou moins et le pourcentage d’élèves qui ont 12. Enregistre.', (s) => donnees(s).some((d) => d.serie === 'notes' && juste(d.reponses.moyenne) && juste(d.reponses.cumul) && d.reponses.cumul?.cible === 1 && juste(d.reponses.frequence) && d.reponses.frequence?.cible === 2), 'Bravo : moyenne 12, 8 élèves ont 10 ou moins et 33,3 % ont 12.', 'Pour « 10 ou moins », additionne les effectifs de 8 et de 10.'),
    defi<S>('perso', 'Invente une série', 'Dans « Ma série », écris les effectifs d’au moins 10 élèves pour que le mode soit 1 et la moyenne 2. Enregistre.', (s) => donnees(s).some((d) => d.serie === 'perso' && d.total >= 10 && d.modes.length === 1 && d.modes[0] === 1 && Math.abs((d.moyenne ?? 0) - 2) < 1e-9), 'Bravo : le mode et la moyenne ne disent pas la même chose d’une série.', 'Mets beaucoup de 1, puis compense avec des 3 et des 4.'),
  ],
  limites: ['La classe et ses réponses sont inventées ; une vraie enquête donne d’autres résultats.', 'Avec 24 élèves seulement, on ne peut pas conclure pour toute une ville.'],
  pistes: ['Prépare une vraie question pour ta classe et prévois les réponses possibles.', 'Que devient la moyenne si un élève qui a 4 frères et sœurs quitte la classe ?', 'Cherche dans un journal un diagramme et vérifie que les angles sont justes.'],
  exercices: [
    ['Angle d’un secteur', 'Dans une classe de 40 élèves, 18 viennent à pied. Quel est l’angle de leur secteur ?', '360 × 18 ÷ 40 = 162°.'],
    ['Effectif total', '15 élèves représentent 30 % d’un club. Combien le club a-t-il de membres ?', '15 ÷ 0,30 = 50 membres.'],
    ['Moyenne', 'Awa a 9, 12 et 15. Quelle note lui faut-il au quatrième devoir pour avoir 13 de moyenne ?', '13 × 4 = 52 ; 52 − 36 = 16.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Enquête', 'Effectifs', 'Total', 'Réponses justes'],
      s.mesures.map((m) => [m.n, m.donnees.nom, m.donnees.effectifs.join(' ; '), m.donnees.total, Object.entries(m.donnees.reponses).filter(([, r]) => r?.juste).map(([k]) => ({ mode: 'mode', moyenne: 'moyenne', frequence: 'fréquence', angle: 'angle', cumul: 'effectif cumulé' })[k]).join(', ') || '—']),
      donnees(s).some((d) => d.complet) ? ['La somme des effectifs est égale à l’effectif total de la population.'] : [],
    ),
  montage: (_m, d) => enqueteDepart(d ?? 'transport'),
});
