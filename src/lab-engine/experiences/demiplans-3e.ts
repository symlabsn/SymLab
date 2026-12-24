/**
 * Mathématiques 3e, chapitre A4 « Inéquations et systèmes d'inéquations à deux inconnues ».
 * Atelier : un jardin maraîcher, deux cultures, des contraintes d'eau et de place. Contenu SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { jardinDepart, type Jardin } from '../models/demiplans/modele';
import { moteurDemiplans, type MesureDemiplans } from '../models/demiplans/moteur';

type S = { montage: Jardin; mesures: { n: number; donnees: MesureDemiplans }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, f: (d: MesureDemiplans) => boolean) => s.mesures.some((m) => m.donnees && f(m.donnees));

export const demiplans3e = atelier3e({
  id: 'jardin-contraintes-3e',
  moteur: moteurDemiplans,
  dossier: 'demiplans',
  chapitre: 'maths-3e:A4',
  titre: 'Le jardin maraîcher et ses contraintes',
  problematique: 'Une planche de tomates demande 3 m³ d’eau par semaine, une planche d’oignons 2 m³. Le bassin en fournit 24 m³ et le jardin compte 10 planches. Quelles plantations sont possibles ?',
  objectifs: ['Traduire une contrainte par une inéquation à deux inconnues.', 'Tester un couple et reconnaître le demi-plan des solutions.', 'Dire si la frontière fait partie des solutions.', 'Lire les solutions d’un système d’inéquations.'],
  competences: ['Modéliser des contraintes', 'Représenter un demi-plan', 'Raisonner par essais', 'Choisir une solution'],
  prerequis: ['Représentation d’une équation à deux inconnues par une droite (chapitre précédent).', 'Inéquations et inégalités (4e).', 'Repérage dans le plan.'],
  materiel: [
    ['planches', 'Les planches de tomates (x) et d’oignons (y).'],
    ['bassin-eau', 'Son niveau baisse quand les cultures boivent.'],
    ['tableau-zones', 'Chaque point est une plantation ; on y colorie les demi-plans.'],
    ['ardoise-regles', 'Elle traduit chaque contrainte par une inéquation.'],
  ],
  hypothese: ['On plante 5 planches de tomates et 5 planches d’oignons. Est-ce possible avec 24 m³ d’eau ?', ['oui, il reste de l’eau', 'oui, tout juste', 'non, il manque de l’eau']],
  protocole: [
    ['materiel', 'Découvre le jardin', 'Touche les planches, le bassin, le tableau et l’ardoise.', 'Dans la boîte à matériel ou dans la scène.', vuTout('planches', 'bassin-eau', 'tableau-zones', 'ardoise-regles')],
    ['essais', 'Des couples qui conviennent', 'Avec « L’eau du bassin », essaie une plantation possible et une plantation impossible.', 'Déplace le point du tableau, puis « Essayer cette plantation ».', (s) => a(s, 'essais:eau')],
    ['zone', 'Le demi-plan de l’eau', 'Colorie le côté où 3x + 2y ≤ 24, puis dis si la frontière convient.', 'Place le point d’un côté de la droite : la contrainte y est-elle vérifiée ?', (s) => a(s, 'zone:eau')],
    ['systeme', 'L’eau et la place', 'Choisis « L’eau et la place » et colorie les deux demi-plans.', 'Les solutions du système sont dans la partie commune.', (s) => a(s, 'zone:jardin')],
    ['strict', 'Une frontière exclue', 'Traite « Des frontières exclues ».', 'Avec < ou >, les points de la droite ne conviennent pas : elle est tracée en pointillés.', (s) => a(s, 'zone:strict')],
    ['noter', 'Enregistre', 'Enregistre une plantation qui vérifie toutes les contraintes.', 'Bouton « Enregistrer la mesure ».', (s) => note(s, (d) => d.permis)],
  ],
  questions: [
    qChoix('q1', 'Le couple (2 ; 5) vérifie-t-il 2x − y < 0 ?', ['oui', 'non'], 0, '2 × 2 − 5 = −1, et −1 est négatif.'),
    qNombre('q2', 'Combien d’eau, en m³ par semaine, demandent 4 planches de tomates et 6 planches d’oignons ?', 24, 'm³', '3 × 4 + 2 × 6 = 24 : le bassin suffit tout juste.'),
    qChoix('q3', 'Pour x + y > 4, la droite x + y = 4…', ['fait partie des solutions', 'ne fait pas partie des solutions', 'est la seule solution'], 1, 'L’inégalité est stricte : un point de la droite donne 4, qui n’est pas supérieur à 4.'),
    qChoix('q4', 'Pour savoir quel demi-plan colorier, on peut…', ['toujours colorier au-dessus', 'essayer un point qui n’est pas sur la droite', 'essayer un point de la droite'], 1, 'Un seul point hors de la droite suffit : tous les points du même côté donnent la même réponse.'),
    qChoix('q5', 'Les solutions d’un système de deux inéquations sont…', ['les points des deux demi-plans réunis', 'les points communs aux deux demi-plans', 'les points des deux droites'], 1, 'Les deux inéquations doivent être vraies en même temps.'),
  ],
  conclusion: 'La droite d’équation ax + by = c partage le plan en deux demi-plans. Dans l’un, tous les couples vérifient l’inéquation ; dans l’autre, aucun. Un seul essai, hors de la droite, suffit pour savoir lequel colorier. La frontière fait partie des solutions avec ≤ ou ≥, mais pas avec < ou >. Pour un système, on garde la partie commune. Dans le jardin, seules les plantations de cette zone respectent à la fois l’eau et la place.',
  defis: [
    defi<S>('recette', 'La meilleure recette', 'Une planche de tomates rapporte 20 000 F, une planche d’oignons 15 000 F. Trouve et enregistre la plantation permise qui rapporte le plus.', (s) => note(s, (d) => d.regle === 'recette' && d.permis && d.recette === 170), 'Bravo : 4 planches de tomates et 6 d’oignons rapportent 170 000 F.', 'Essaie les plantations proches des coins de la zone permise.'),
    defi<S>('commande', 'La commande du marché', 'Résous le système « 24 m³ d’eau » et « au moins autant d’oignons que de tomates », puis enregistre une solution qui utilise toute l’eau.', (s) => a(s, 'zone:commande') && note(s, (d) => d.regle === 'commande' && d.permis && d.eau === 24), 'Bravo : par exemple 4 planches de tomates et 6 d’oignons.', 'Colorie les deux demi-plans, puis cherche sur la droite 3x + 2y = 24.'),
    defi<S>('strict', 'Tout près de la frontière', 'Avec « moins de 9 planches et plus de 2 de tomates », enregistre la plantation permise qui a le plus d’oignons.', (s) => note(s, (d) => d.regle === 'strict' && d.permis && d.x === 3 && d.y === 5), 'Bravo : 3 planches de tomates et 5 d’oignons.', 'x doit être supérieur à 2 et x + y inférieur à 9.'),
  ],
  limites: ['Les besoins en eau, les prix et la taille du bassin sont des valeurs simples, choisies pour l’activité.', 'On ne plante que des planches entières : sur le tableau, seuls les points à coordonnées entières ont un sens.', 'Une vraie culture dépend aussi du sol, de la saison et du travail disponible.'],
  pistes: ['Que devient la zone permise si le bassin ne fournit plus que 18 m³ ?', 'Pour quels prix vaudrait-il mieux ne planter que des tomates ?', 'Écris une troisième contrainte et dessine sa frontière.'],
  exercices: [
    ['Tester', 'Parmi (0 ; 0), (3 ; 1) et (1 ; 4), quels couples vérifient x + 2y ≤ 6 ?', '(0 ; 0) donne 0 et (3 ; 1) donne 5 : ils conviennent. (1 ; 4) donne 9 : il ne convient pas.'],
    ['Traduire', 'Un taxi transporte x adultes et y enfants, au plus 4 personnes, dont au moins un adulte. Écris le système.', 'x + y ≤ 4 et x ≥ 1, avec y ≥ 0.'],
    ['Frontière', 'Trace la frontière de 2x − y > 2. En fait-elle partie ?', 'La droite passe par (1 ; 0) et (0 ; −2). Elle n’en fait pas partie : on la trace en pointillés.'],
  ],
  analyse: (s) => tableau(['n°', 'Contraintes', 'x (tomates)', 'y (oignons)', 'Eau (m³)', 'Permis ?', 'Recette (milliers de F)'], s.mesures.map((m) => [m.n, m.donnees.systeme, m.donnees.x, m.donnees.y, m.donnees.eau, m.donnees.permis ? 'oui' : 'non', m.donnees.recette]), s.mesures.length > 1 ? ['Une plantation est permise quand toutes les inéquations sont vraies en même temps.'] : []),
  montage: (_m, d) => jardinDepart(d && ['recette', 'commande', 'strict'].includes(d) ? d : 'eau'),
});
