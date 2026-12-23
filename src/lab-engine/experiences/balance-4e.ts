/**
 * Mathématiques 4e, chapitre A3 « Équations à une inconnue ». Atelier : la balance d'une boutique,
 * des sacs de masse inconnue x et des poids de 1 kg. Essayer un nombre, garder l'équilibre,
 * partager, vérifier, puis traduire un problème en équation. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { ecrire } from '../models/rationnels/fraction';
import { EQUATIONS, balanceDepart, ouvrirProbleme, type Balance } from '../models/balance/modele';
import { moteurBalance, type MesureBalance } from '../models/balance/moteur';

type S = { montage: Balance; mesures: { n: number; donnees: MesureBalance }[]; vus: string[] };

export const balance4e = atelier4e({
  id: 'balance-equations-4e',
  moteur: moteurBalance,
  dossier: 'balance',
  chapitre: 'maths-4e:A3',
  titre: 'La balance de la boutique et les équations',
  problematique: 'Trois sacs de riz et 2 kg équilibrent un sac et 8 kg. Sans ouvrir les sacs, comment trouver la masse de chacun ?',
  objectifs: ['Reconnaître une solution en remplaçant x par un nombre.', 'Résoudre une équation du type ax + b = cx + d.', 'Expliquer chaque étape par une opération faite sur les deux membres.', 'Reconnaître une équation sans solution, ou vraie pour tous les nombres.', 'Traduire un problème par une équation et contrôler la réponse.'],
  competences: ['Tester une égalité', 'Résoudre une équation', 'Mettre un problème en équation', 'Vérifier un résultat'],
  prerequis: ['Calcul algébrique (A2).', 'Nombres rationnels (A1).'],
  materiel: [
    ['balance-roberval', 'Elle compare les deux membres : horizontale, ils sont égaux.'],
    ['sacs-inconnus', 'Tous les sacs ont la même masse x, que l’on cherche.'],
    ['poids-laiton', 'Des poids de 1 kg que l’on enlève un à un.'],
    ['ardoise-equation', 'Elle garde chaque étape en équilibre.'],
  ],
  hypothese: ['On enlève un sac du plateau de gauche seulement. La balance…', ['reste horizontale', 'penche à droite', 'penche à gauche']],
  protocole: [
    ['materiel', 'Découvre le comptoir', 'Touche la balance, les sacs, les poids et l’ardoise.', 'Dans la boîte à matériel, ou directement dans la scène.', vuTout('balance-roberval', 'sacs-inconnus', 'poids-laiton', 'ardoise-equation')],
    ['essayer', 'Essaie des nombres', 'Pour 3x + 2 = x + 8, essaie au moins deux valeurs de x dans les réglages.', 'Un nombre est solution si les deux membres donnent la même valeur.', (s) => s.montage.essais.length >= 2 || s.montage.resolues.length > 0],
    ['equilibre', 'Garde l’équilibre', 'Enlève un sac de chaque côté, puis 2 kg de chaque côté, pour isoler les sacs.', 'Si la balance penche, fais la même chose sur l’autre plateau.', (s) => s.montage.journal.includes('2x = 6') || s.montage.resolues.includes('3x + 2 = x + 8')],
    ['partager', 'Partage et vérifie', 'Partage en deux parts égales, écris ta solution et vérifie-la, puis enregistre.', 'Deux sacs pèsent 6 kg : un sac pèse la moitié.', (s) => donnees(s).some((d) => d.depart === '3x + 2 = x + 8' && !!d.reponse?.juste)],
    ['fraction', 'Une solution en fraction', 'Choisis 4x + 1 = x + 6 et résous-la.', 'Il reste 3x = 5 : chaque sac pèse 5/3 kg, un peu plus d’un kilogramme et demi.', (s) => s.montage.resolues.includes('4x + 1 = x + 6')],
    ['sans', 'Toujours une solution ?', 'Choisis 2x + 3 = 2x + 5, enlève les sacs des deux côtés, puis dis combien l’équation a de solutions.', 'Sans les sacs, compare les poids qui restent.', (s) => s.montage.resolues.includes('2x + 3 = 2x + 5')],
    ['probleme', 'Mets un problème en équation', 'Ouvre la situation « Les sacs de riz » : écris l’équation, résous-la, puis enregistre.', 'x est la masse d’un sac. Traduis d’abord « pèsent autant que » par le signe =.', (s) => donnees(s).some((d) => d.probleme === 'quantite' && !!d.reponse?.juste)],
  ],
  questions: [
    qNombre('q1', 'Résous 5x + 1 = 2x + 7. Que vaut x ?', 2, '', '3x = 6, donc x = 2. Vérification : 11 = 11.'),
    qChoix('q2', '4 est-il solution de 3x − 5 = x + 3 ?', ['oui', 'non'], 0, 'Pour x = 4 : 3 × 4 − 5 = 7 et 4 + 3 = 7.'),
    qChoix('q3', 'Quelle opération permet de passer de 2x + 5 = 11 à 2x = 6 ?', ['diviser par 2', 'retirer 5 aux deux membres', 'retirer 5 au membre de gauche'], 1, 'On retire 5 des deux côtés : l’équilibre est gardé.'),
    qChoix('q4', 'Combien de solutions a l’équation 3x + 4 = 3x + 4 ?', ['aucune', 'une seule', 'tous les nombres'], 2, 'Les deux membres sont identiques : l’égalité est vraie pour tout nombre x.'),
    qNombre('q5', 'Quatre stylos au même prix et un cahier à 500 F coûtent 1 300 F. Quel est le prix d’un stylo ?', 200, 'F', '4x + 500 = 1 300, donc 4x = 800 et x = 200.'),
    qChoix('q6', 'Pourquoi vérifie-t-on dans l’équation de départ ?', ['pour repérer une erreur faite pendant les étapes', 'parce que x change à chaque étape', 'ce n’est jamais utile'], 0, 'x garde la même valeur du début à la fin. Une erreur de calcul se voit quand les deux membres de départ ne sont pas égaux.'),
  ],
  conclusion: 'Une équation est une égalité où un nombre est inconnu. Résoudre, c’est trouver toutes les valeurs qui la rendent vraie. On garde les mêmes solutions en ajoutant ou en retirant le même nombre aux deux membres, ou en les divisant par un même nombre différent de 0, comme sur une balance en équilibre. Pour ax + b = cx + d, on regroupe les x d’un côté et les nombres de l’autre, puis on divise. Une équation peut n’avoir aucune solution, ou être vraie pour tous les nombres. Dans un problème, on choisit l’inconnue, on écrit l’équation, on la résout, on vérifie et on répond par une phrase.',
  defis: [
    defi<S>('age', 'L’âge d’Awa', 'Dans 12 ans, Awa aura le triple de son âge d’aujourd’hui. Écris l’équation, résous-la, puis enregistre.', (s) => donnees(s).some((d) => d.probleme === 'age' && !!d.reponse?.juste), 'Bravo : x + 12 = 3x, donc x = 6 ans.', 'Si x est l’âge aujourd’hui, quel sera l’âge dans 12 ans ? Et le triple de x ?'),
    defi<S>('budget', 'Les cahiers de Modou', 'Cinq cahiers et un stylo à 400 F coûtent 1 900 F. En comptant en centaines de francs, écris l’équation, résous-la, puis enregistre.', (s) => donnees(s).some((d) => d.probleme === 'budget' && !!d.reponse?.juste), 'Bravo : 5x + 4 = 19, donc x = 3 : un cahier coûte 300 F.', 'Le total est la somme de cinq cahiers et du stylo. 1 900 F font 19 centaines.'),
    defi<S>('inverse', 'Les sacs sont à droite', 'Résous x + 9 = 4x + 3 sans jamais écrire de nombre négatif, puis enregistre.', (s) => donnees(s).some((d) => d.depart === 'x + 9 = 4x + 3' && !!d.reponse?.juste), 'Bravo : 6 = 3x, donc x = 2.', 'Enlève les x du côté où il y en a le moins.'),
  ],
  limites: ['Sur la balance, les nombres de sacs et de poids sont des entiers positifs et la solution est positive.', 'Les équations avec des nombres négatifs se résolvent avec les mêmes règles, sans l’image de la balance.', 'Les masses sont en kilogrammes ; la balance est supposée parfaitement juste.'],
  pistes: ['Invente une équation dont la solution est 7/2.', 'Trouve deux équations différentes qui ont la même solution.', 'Que se passe-t-il si on enlève deux fois plus à gauche qu’à droite ?'],
  exercices: [
    ['Avec un nombre négatif', 'Résous 2x + 9 = 1.', '2x = −8, donc x = −4.'],
    ['Avec une fraction', 'Résous x/3 + 2 = 5.', 'x/3 = 3, donc x = 9.'],
    ['Problème', 'La somme de trois entiers consécutifs est 72. Quels sont-ils ?', 'x + (x + 1) + (x + 2) = 72 donne 3x = 69 : 23, 24 et 25.'],
  ],
  analyse: (s) =>
    tableau(
      ['n°', 'Équation', 'Sur la balance', 'Écart', 'Réponse'],
      s.mesures.map((m) => [m.n, m.donnees.depart, m.donnees.equation, `${String(m.donnees.ecart).replace('.', ',')} kg`, m.donnees.reponse ? `x = ${ecrire(m.donnees.reponse.x)}${m.donnees.reponse.juste ? ' ✓' : ' ✗'}` : m.donnees.verdict ? (m.donnees.verdictJuste ? 'verdict juste' : 'verdict faux') : '—']),
      donnees(s).length ? [`Équations résolues : ${s.montage.resolues.length}.`, 'L’équilibre se garde seulement si on fait la même opération des deux côtés.'] : [],
    ),
  montage: (_mode, d) => (d === 'age' || d === 'budget' ? ouvrirProbleme(balanceDepart(), d) : d === 'inverse' ? balanceDepart(EQUATIONS[4]) : balanceDepart()),
});
