/**
 * Mathématiques 3e, chapitre A2 « Équations et inéquations à une inconnue ». Atelier : une moto
 * sur une route graduée cherche les positions qui rendent une phrase vraie. Contenu SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { signesDepart, type Signes } from '../models/signes/modele';
import { fr } from '../core/atelier';
import { moteurSignes, type MesureSignes } from '../models/signes/moteur';

type S = { montage: Signes; mesures: { n: number; donnees: MesureSignes }[]; vus: string[] };
const a = (s: S, ...c: string[]) => c.every((k) => s.montage.resolues.includes(k));
const note = (s: S, id: string) => s.mesures.some((m) => m.donnees?.enonce === id && m.donnees.solution);

export const signes3e = atelier3e({
  id: 'route-solutions-3e',
  moteur: moteurSignes,
  dossier: 'signes',
  chapitre: 'maths-3e:A2',
  titre: 'La route, l’antenne et la balance',
  problematique: 'Une radio émet jusqu’à 4 km de son antenne, plantée au kilomètre 3. Où, sur la route, peut-on l’écouter ?',
  objectifs: ['Résoudre |ax + b| = c en lisant une distance.', 'Résoudre un produit nul et x² = a.', 'Étudier le signe d’un produit intervalle par intervalle.', 'Écrire l’ensemble des solutions avec des intervalles.'],
  competences: ['Traduire une situation', 'Tester une valeur', 'Raisonner par intervalles', 'Écrire un ensemble de solutions'],
  prerequis: ['Équations et inéquations du premier degré (4e).', 'Valeur absolue et distance (4e).', 'Produit de nombres relatifs (5e).'],
  materiel: [
    ['moto-x', 'Sa position sur la route est la valeur de x.'],
    ['bornes-km', 'Les bornes kilométriques graduent la route.'],
    ['balance-membres', 'Elle compare les deux membres pour la valeur de x.'],
    ['tableau-signes', 'Il affiche le calcul, les signes et les solutions.'],
  ],
  hypothese: ['L’antenne est au kilomètre 3 et sa portée est de 4 km. Combien de points de la route sont exactement à 4 km de l’antenne ?', ['un seul', 'deux', 'une infinité']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche la moto, une borne, la balance et le tableau.', 'Dans la boîte à matériel ou dans la scène.', vuTout('moto-x', 'bornes-km', 'balance-membres', 'tableau-signes')],
    ['distance', '|x − 3| = 4', 'Conduis la moto aux deux points situés à 4 km de l’antenne et plante un drapeau à chacun.', '|x − 3| est la distance entre la moto et la borne 3.', (s) => a(s, 'eq:abs1')],
    ['zone', '|x − 3| ≤ 4', 'Plante les deux drapeaux, essaie un nombre dans chaque intervalle, puis dis si les bornes conviennent.', 'Un seul essai suffit par intervalle : la réponse ne change qu’aux drapeaux.', (s) => a(s, 'ineq:zone')],
    ['produit', '(x − 2)(x + 3) = 0', 'Trouve les deux positions où le produit est nul.', 'Un produit est nul quand l’un de ses facteurs est nul.', (s) => a(s, 'eq:prod')],
    ['signes', '(x − 2)(x + 3) < 0', 'Étudie le signe du produit dans chaque intervalle et conclus.', 'Moins par plus donne moins : les deux facteurs doivent être de signes contraires.', (s) => a(s, 'ineq:signe')],
    ['vide', '|x + 2| = −1', 'Cherche une solution, puis conclus.', 'Une distance peut-elle être négative ?', (s) => a(s, 'eq:vide')],
    ['noter', 'Enregistre', 'Enregistre un ensemble de solutions complet.', 'Bouton « Enregistrer la mesure » quand le tableau affiche S.', (s) => s.mesures.some((m) => !!m.donnees?.solution)],
  ],
  questions: [
    qNombre('q1', 'Quelle est la plus grande solution de |x − 5| = 2 ?', 7, '', 'x est à 2 de 5 : x = 3 ou x = 7.'),
    qChoix('q2', 'L’équation |x + 1| = −3…', ['a deux solutions', 'a une solution', 'n’a pas de solution'], 2, 'Une valeur absolue est toujours positive ou nulle.'),
    qChoix('q3', '(x − 6)(2x + 1) = 0 a pour solutions…', ['6 et −1/2', '−6 et 1/2', '6 et 1'], 0, 'x − 6 = 0 donne 6 ; 2x + 1 = 0 donne −1/2.'),
    qNombre('q4', 'Quelle est la solution négative de x² = 81 ?', -9, '', '9² = 81 et (−9)² = 81 : les solutions sont 9 et −9.'),
    qChoix('q5', '|x| < 5 a pour ensemble de solutions…', [']−5 ; 5[', '[−5 ; 5]', ']5 ; +∞['], 0, 'La distance à 0 est strictement inférieure à 5 : les bornes ne conviennent pas.'),
    qChoix('q6', 'Entre −3 et 2, le produit (x − 2)(x + 3) est…', ['positif', 'négatif', 'nul'], 1, 'x − 2 est négatif et x + 3 est positif.'),
  ],
  conclusion: '|x − a| est la distance entre x et a. L’équation |x − 3| = 4 a deux solutions, −1 et 7 ; l’inéquation |x − 3| ≤ 4 a pour solutions tous les nombres de [−1 ; 7], la zone où l’on capte la radio. Un produit est nul quand l’un de ses facteurs est nul. Pour une inéquation produit, on range les nombres qui annulent les facteurs, on cherche le signe dans chaque intervalle, puis on garde les intervalles qui conviennent, sans oublier de décider pour les bornes.',
  defis: [
    defi<S>('loin', 'Loin de l’antenne', 'Résous |x + 2| > 5 et enregistre l’ensemble des solutions.', (s) => note(s, 'loin'), 'Bravo : S = ]−∞ ; −7[ ∪ ]3 ; +∞[.', '|x + 2| est la distance entre x et −2.'),
    defi<S>('signe2', 'Un facteur qui descend', 'Résous (2x − 5)(4 − x) ≥ 0 et enregistre.', (s) => note(s, 'signe2'), 'Bravo : S = [2,5 ; 4]. Le facteur 4 − x est positif quand x est petit.', 'Annule chaque facteur : l’une des bornes est 2,5.'),
    defi<S>('carre2', 'Un carré assez grand', 'Résous x² ≥ 9 et enregistre.', (s) => note(s, 'carre2'), 'Bravo : S = ]−∞ ; −3] ∪ [3 ; +∞[.', 'x² − 9 = (x − 3)(x + 3).'),
  ],
  limites: ['La route va de −9 à 9 et la moto s’arrête tous les 500 m : les solutions choisies sont des demi-entiers.', 'La portée d’une vraie radio dépend du relief et de l’émetteur.', 'La balance ne sert que si les deux membres sont positifs.'],
  pistes: ['Pour quelles valeurs de c l’équation |x − 3| = c a-t-elle une seule solution ?', 'Compare |2x + 3| = 5 et |x + 1,5| = 2,5 : pourquoi ont-elles les mêmes solutions ?', 'Le signe d’un produit change-t-il toujours quand on passe un drapeau ?'],
  exercices: [
    ['Température', 'Un vaccin se garde à 5 °C, à 3 °C près. Écris cette contrainte avec une valeur absolue, puis un intervalle.', '|t − 5| ≤ 3, donc t ∈ [2 ; 8].'],
    ['Factoriser d’abord', 'Résous x² − 25 = 0.', '(x − 5)(x + 5) = 0 : x = 5 ou x = −5.'],
    ['Deux valeurs absolues', 'Résous |x − 1| = |x − 7|.', 'x est à la même distance de 1 et de 7 : x = 4.'],
  ],
  analyse: (s) => tableau(['n°', 'Phrase', 'x essayé', 'Membre de gauche', 'Vrai ?', 'Solutions'], s.mesures.map((m) => [m.n, m.donnees.texteEnonce, fr(m.donnees.x), fr(m.donnees.gauche), m.donnees.vrai ? 'oui' : 'non', m.donnees.solution || '—']), s.mesures.length > 1 ? ['Un nombre est solution quand il rend la phrase vraie.'] : []),
  montage: (_m, d) => signesDepart(d && ['loin', 'signe2', 'carre2'].includes(d) ? d : 'abs1'),
});
