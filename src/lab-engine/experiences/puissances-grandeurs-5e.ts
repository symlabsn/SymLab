/**
 * Mathématiques 5e, chapitre A1 « Puissances dans D » (référentiel `maths-5e`). Atelier principal :
 * un arbre qui se ramifie, une dalle et une cuve de côté décimal, une feuille pliée en deux.
 * L'atelier `puissances-5e` complète celui-ci avec les priorités de calcul.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import * as P from '../models/puissances/modele';
import type { MesurePuissances, ResultatPuissances } from '../models/puissances/moteur';

type Etat = EtatSession<P.Puissances, ResultatPuissances, MesurePuissances>;
const mesures = (s: Etat, st?: P.Station) => s.mesures.map((m) => m.donnees).filter((d): d is MesurePuissances => !!d && (!st || d.station === st));

export const puissancesGrandeurs5e: DefinitionExperience<P.Puissances, ResultatPuissances, MesurePuissances> = {
  id: 'puissances-grandeurs-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'puissances-grandeurs',
  modele: { id: 'puissances-grandeurs', version: P.VERSION_MODELE_PUISSANCES, documentation: 'docs/lab/modeles/puissances-grandeurs.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A1',
  chapitreTitre: 'A1 · Puissances dans D',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a1-puissances-dans-d',
  titre: 'Les puissances, de la branche à la Lune',
  dureeMinutes: 45,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'On plie en deux une feuille de papier, encore et encore. Combien de plis faudrait-il pour dépasser un élève, un minaret, une montagne ?',
  objectifs: ['Écrire un produit de facteurs égaux sous forme de puissance, et l’inverse.', 'Distinguer aⁿ et a × n.', 'Calculer le carré et le cube d’un nombre décimal.', 'Comparer des ordres de grandeur.'],
  competences: ['Calculer une puissance', 'Comparer des nombres', 'Estimer un ordre de grandeur'],
  prerequis: ['Multiplier des nombres décimaux', 'Aire du carré, volume du cube'],
  materiel: [
    { equipement: 'arbre-puissances', quantite: 1, role: 'Chaque branche se divise en a branches, n fois de suite.' },
    { equipement: 'dalle-cuve', quantite: 1, role: 'Le carré et le cube d’une longueur décimale.' },
    { equipement: 'papier-plie', quantite: 1, role: 'L’épaisseur double à chaque pli.' },
  ],
  securite: [],
  hypothese: { question: 'Une feuille de 0,1 mm est pliée 20 fois en deux. L’épaisseur obtenue est proche de…', propositions: ['2 mm', '2 m', '100 m'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche l’arbre, la dalle et la feuille.', aide: 'Chacun ouvre sa propre scène.', fait: (s) => ['arbre-puissances', 'dalle-cuve', 'papier-plie'].every((x) => s.vus.includes(x)) },
    { id: 'arbre', titre: 'Fais pousser 2⁵', consigne: 'Reviens à l’arbre. Avec 2 branches à chaque division, monte à 5 divisions et enregistre.', aide: 'Compte les bouts : 2 × 2 × 2 × 2 × 2.', fait: (s) => mesures(s, 'arbre').some((d) => d.a === 2 && d.n === 5) },
    { id: 'base-3', titre: 'Change la base', consigne: 'Fais pousser 3⁴ et enregistre. Compare avec 3 × 4.', aide: 'La base est le nombre qui se répète ; l’exposant est le nombre de facteurs.', fait: (s) => mesures(s, 'arbre').some((d) => d.a === 3 && d.n === 4) },
    { id: 'dalles', titre: 'Deux dalles carrées', consigne: 'Enregistre l’aire d’une dalle de côté plus grand que 1 m, puis celle d’une dalle de côté plus petit que 1 m.', aide: 'Un petit carreau mesure 10 cm de côté.', fait: (s) => mesures(s, 'aires').some((d) => d.n === 2 && d.a > 1) && mesures(s, 'aires').some((d) => d.n === 2 && d.a < 1) },
    { id: 'cuve', titre: 'La cuve', consigne: 'Passe au cube et enregistre le volume d’une cuve.', aide: 'Volume du cube = côté × côté × côté.', fait: (s) => mesures(s, 'aires').some((d) => d.n === 3) },
    { id: 'pliage', titre: 'Plus haut que l’élève', consigne: 'Plie la feuille jusqu’à dépasser l’élève de 1,50 m, puis enregistre.', aide: 'À chaque pli, l’épaisseur est multipliée par 2.', fait: (s) => mesures(s, 'pliage').some((d) => d.valeur >= 1.5) },
  ],
  questions: [
    { id: 'valeur', question: 'Combien vaut 3⁴ ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 81, explication: '3 × 3 × 3 × 3 = 81, et non 3 × 4 = 12.' },
    { id: 'demi', question: 'Une dalle carrée a un côté de 0,5 m. Quelle est son aire ?', type: 'nombre', unite: 'm²', tolerance: 0, attendu: () => 0.25, explication: '0,5 × 0,5 = 0,25. Le carré d’un nombre plus petit que 1 est plus petit que ce nombre.' },
    { id: 'cube', question: 'Quel est le volume d’une cuve cubique de 1,2 m de côté ?', type: 'nombre', unite: 'm³', tolerance: 0, attendu: () => 1.728, explication: '1,2 × 1,2 = 1,44 puis 1,44 × 1,2 = 1,728.' },
    { id: 'plis', question: 'Après 11 plis, l’épaisseur est de 20,48 cm. Combien mesure-t-elle après 12 plis ?', type: 'nombre', unite: 'cm', tolerance: 0, attendu: () => 40.96, explication: 'Un pli de plus multiplie l’épaisseur par 2 : 20,48 × 2 = 40,96.' },
    { id: 'produit', question: 'Un arbre 2³ porte à chaque bout un arbre 2². Le nombre total de bouts est…', type: 'choix', options: ['2⁵', '2⁶', '4⁵'], correct: 0, explication: '2³ × 2² = (2 × 2 × 2) × (2 × 2) = 2⁵ : on ajoute les exposants.' },
  ],
  conclusionAttendue: 'La puissance aⁿ est le produit de n facteurs égaux à a : 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. Il ne faut pas la confondre avec a × n. a² se lit « a au carré » et donne l’aire d’un carré ; a³ se lit « a au cube » et donne le volume d’un cube. Les puissances d’un nombre plus grand que 1 augmentent très vite ; celles d’un nombre positif plus petit que 1 diminuent.',
  defis: [
    { id: 'minaret', titre: 'Plus haut que le minaret', enonce: 'Trouve le plus petit nombre de plis qui dépasse le grand minaret de Touba (87 m) et enregistre.', reussi: (s) => { const d = mesures(s, 'pliage').filter((x) => x.valeur >= 87).sort((x, y) => x.n - y.n)[0]; return d?.n === 20 ? { ok: true, message: 'Bravo : 20 plis donnent environ 105 m. Avec 19 plis, on n’a que 52 m.' } : { ok: false, message: d ? `Avec ${d.n} plis, on dépasse. Peut-on y arriver avec un pli de moins ?` : 'Continue à plier : 87 m, c’est plus grand que la hauteur enregistrée.' }; } },
    { id: 'jumeaux', titre: 'Arbres jumeaux', enonce: 'Trouve deux arbres de bases différentes qui ont le même nombre de bouts, plus grand que 1. Enregistre les deux.', reussi: (s) => { const l = mesures(s, 'arbre').filter((d) => d.valeur > 1); const p = l.flatMap((x) => l.filter((y) => y.a > x.a && y.valeur === x.valeur).map((y) => [x, y]))[0]; return p ? { ok: true, message: `Bravo : ${p[0].ecriture} = ${p[1].ecriture} = ${p[0].valeur}, car 4 = 2².` } : { ok: false, message: 'Pense à une base qui est elle-même une puissance de 2.' }; } },
    { id: 'retrecir', titre: 'Le cube plus petit que le carré', enonce: 'Trouve un côté a pour lequel le nombre a³ est plus petit que le nombre a². Enregistre la dalle et la cuve.', reussi: (s) => { const l = mesures(s, 'aires'); const d = l.find((x) => x.n === 2 && l.some((y) => y.n === 3 && y.a === x.a && y.valeur < x.valeur)); return d ? { ok: true, message: `Bravo : pour a = ${P.grand(d.a)}, on a ${P.grand(P.puissance(d.a, 3))} < ${P.grand(d.valeur)}. C’est vrai pour tout nombre positif plus petit que 1.` } : { ok: false, message: 'Enregistre le carré et le cube d’un même côté. Essaie des côtés plus petits que 1 m.' }; } },
  ],
  limites: ['L’arbre est limité à 1 024 bouts de branches.', 'On ne peut pas vraiment plier une feuille plus de 7 ou 8 fois à la main : au-delà, on imagine qu’on empile les morceaux.', 'Les hauteurs repères sont arrondies ; l’avion, la station et la Lune sont donnés par leur altitude ou leur distance.', 'La pile de papier est dessinée plus large que la réalité quand on s’éloigne.'],
  pistesLibres: ['Combien de plis pour atteindre la Lune ?', 'Que vaut a⁰ sur l’arbre ? Et a¹ ?', 'Compare 2¹⁰ et 10³.'],
  exercicesComplementaires: [
    { titre: 'Les messages', enonce: 'Awa envoie une information à 3 amis. Chacun l’envoie à 3 nouvelles personnes, et ainsi de suite. Combien de personnes la reçoivent à la 5e étape ?', reponse: '3⁵ = 243 personnes.' },
    { titre: 'Le champ carré', enonce: 'Un champ carré a un côté de 0,3 km. Quelle est son aire en km² ?', reponse: '0,3² = 0,09, soit 0,09 km².' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Scène', 'Puissance', 'Résultat'],
    lignes: s.mesures.map((m) => { const d = m.donnees; return d ? [String(m.n), { arbre: 'arbre', aires: d.n === 2 ? 'dalle carrée' : 'cuve cubique', pliage: 'pliage' }[d.station], d.ecriture, d.resultat] : [String(m.n), '—', '—', '—']; }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: mesures(s).map((d) => `${d.texte}.`),
  }),
  montageInitial: (mode, defi) => P.puissancesDepart(mode === 'defi' ? (defi === 'minaret' ? 'pliage' : defi === 'retrecir' ? 'aires' : 'arbre') : 'arbre'),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
