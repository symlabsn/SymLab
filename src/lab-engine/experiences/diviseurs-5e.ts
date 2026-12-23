/**
 * Mathématiques 5e, chapitre A2 « Multiples et diviseurs ».
 * Cinq ateliers : des oranges à ranger en rectangle (division euclidienne, diviseurs), la grille
 * des 100 nombres (multiples, crible d'Ératosthène), l'arbre de facteurs au tableau, un banc à
 * carreler sans coupe (PGCD) et deux lignes de cars à synchroniser (PPCM).
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { diviseursDepart, estPremier, pgcd, ppcm, type Diviseurs } from '../models/diviseurs/modele';
import type { MesureDiviseurs, ResultatDiviseurs } from '../models/diviseurs/moteur';

type Etat = EtatSession<Diviseurs, ResultatDiviseurs, MesureDiviseurs>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureDiviseurs => !!d);
const jetons = (s: Etat, n: number) => toutes(s).filter((d) => d.scene === 'jetons' && d.n === n);
const rectanglesDe = (s: Etat, n: number) => new Set(jetons(s, n).filter((d) => d.rectangle).map((d) => d.colonnes));
const crible = (s: Etat) => toutes(s).filter((d) => d.scene === 'grille' && d.crible);
const arbres = (s: Etat, n: number) => toutes(s).filter((d) => d.scene === 'facteurs' && d.nombre === n && d.complet);
const departsCommuns = (s: Etat, a: number, b: number) => toutes(s).filter((d) => d.scene === 'cars' && Math.min(d.a, d.b) === Math.min(a, b) && Math.max(d.a, d.b) === Math.max(a, b) && d.ensemble && d.minute > 0);
const sols = (s: Etat, L: number, l: number) => toutes(s).filter((d) => d.scene === 'carrelage' && ((d.L === L && d.l === l) || (d.L === l && d.l === L)));

export const diviseurs5e: DefinitionExperience<Diviseurs, ResultatDiviseurs, MesureDiviseurs> = {
  id: 'diviseurs-5e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'jetons-diviseurs',
  modele: { id: 'jetons-diviseurs', version: '2.0.0', documentation: 'docs/lab/modeles/jetons-diviseurs.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A2',
  chapitreTitre: 'A2 · Multiples et diviseurs',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a2-multiples-et-diviseurs',
  titre: 'Multiples et diviseurs, du marché à la gare routière',
  dureeMinutes: 55,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De combien de façons peut-on ranger 24 oranges en rectangle ? Quel est le plus grand carreau carré qui recouvre un banc de 84 cm sur 36 cm sans coupe ? Dans combien de temps deux cars partiront-ils de nouveau ensemble ?',
  objectifs: ['Faire le lien entre un rangement en lignes et la division euclidienne.', 'Trouver tous les diviseurs d’un nombre.', 'Utiliser les critères de divisibilité et reconnaître un nombre premier.', 'Décomposer un nombre en produit de facteurs premiers.', 'Utiliser le PGCD et le PPCM de deux nombres dans une situation réelle.'],
  competences: ['Effectuer une division euclidienne', 'Lister les diviseurs d’un entier', 'Reconnaître un nombre premier', 'Décomposer en facteurs premiers', 'Résoudre un problème de PGCD ou de PPCM'],
  prerequis: ['Tables de multiplication et division posée (6e).'],
  materiel: [
    { equipement: 'jetons', quantite: 60, role: 'Les oranges à ranger en lignes de même longueur.' },
    { equipement: 'grille-nombres', quantite: 1, role: 'Les nombres de 1 à 100, pour marquer ou barrer des multiples.' },
    { equipement: 'arbre-facteurs', quantite: 1, role: 'Le tableau où l’on coupe un nombre en produits.' },
    { equipement: 'sol-carrelage', quantite: 1, role: 'Le banc à recouvrir de carreaux carrés.' },
    { equipement: 'cars-rapides', quantite: 2, role: 'Les cars des lignes A et B, qui partent à intervalles réguliers.' },
  ],
  securite: [],
  hypothese: { question: 'Combien de rangements en rectangle (lignes complètes) existe-t-il pour 24 oranges, en comptant le nombre d’oranges par ligne ?', propositions: ['4', '6', '8'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les oranges, la grille, l’arbre, le banc et les cars.', aide: 'Dans la boîte à matériel.', fait: (s) => ['jetons', 'grille-nombres', 'arbre-facteurs', 'sol-carrelage', 'cars-rapides'].every((x) => s.vus.includes(x)) },
    { id: 'rectangles-24', titre: 'Tous les rectangles de 24 oranges', consigne: 'Avec 24 oranges, change le nombre d’oranges par ligne. Enregistre chaque rangement sans reste.', aide: 'Il y en a autant que de diviseurs de 24. Pense à 1 et à 24.', fait: (s) => rectanglesDe(s, 24).size >= 8 },
    { id: 'reste', titre: 'Une division avec reste', consigne: 'Range 59 oranges par 7 et enregistre. Écris l’égalité de la division euclidienne.', aide: 'Les oranges de la bassine sont le reste ; il est plus petit que 7.', fait: (s) => jetons(s, 59).some((d) => d.colonnes === 7) },
    { id: 'crible', titre: 'Le crible d’Ératosthène', consigne: 'Sur la grille, choisis « Crible », barre les multiples de 2, 3, 5 et 7, puis enregistre.', aide: 'Les nombres qui restent debout n’ont que deux diviseurs : ce sont les nombres premiers.', fait: (s) => crible(s).some((d) => [2, 3, 5, 7].every((k) => d.tables.includes(k))) },
    { id: 'facteurs', titre: 'Deux arbres de facteurs', consigne: 'Coupe 84 jusqu’aux facteurs premiers et enregistre. Fais de même avec 36.', aide: 'Commence par 2 tant que c’est possible, puis 3, 5, 7.', fait: (s) => arbres(s, 84).length > 0 && arbres(s, 36).length > 0 },
    { id: 'carrelage', titre: 'Le plus grand carreau', consigne: 'Banc de 84 cm × 36 cm : cherche des carreaux qui tombent juste et enregistre le plus grand.', aide: 'Le côté doit diviser 84 et 36. Regarde les facteurs communs de tes deux arbres.', fait: (s) => sols(s, 84, 36).some((d) => d.exact && d.c === 12) },
    { id: 'cars', titre: 'Le prochain départ ensemble', consigne: 'Ligne A toutes les 12 min, ligne B toutes les 18 min. Avance l’heure jusqu’au premier départ des deux cars ensemble et enregistre.', aide: 'Il faut un multiple de 12 qui soit aussi un multiple de 18.', fait: (s) => departsCommuns(s, 12, 18).some((d) => d.minute === ppcm(12, 18)) },
  ],
  questions: [
    { id: 'q1', question: 'Combien 24 a-t-il de diviseurs ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 8, explication: '1, 2, 3, 4, 6, 8, 12 et 24 : un rectangle pour chacun.' },
    { id: 'q2', question: '59 = 7 × 8 + … Quel est le reste ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 3, explication: '7 × 8 = 56 et 59 − 56 = 3, qui est plus petit que 7.' },
    { id: 'q3', question: 'Combien y a-t-il de nombres premiers jusqu’à 100 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 25, explication: 'Le crible par 2, 3, 5 et 7 laisse 25 nombres, de 2 à 97. Le nombre 1 n’est pas premier.' },
    { id: 'q4', question: 'Quel est le PGCD de 84 et 36 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => pgcd(84, 36), explication: '84 = 2² × 3 × 7 et 36 = 2² × 3². Facteurs communs : 2² × 3 = 12, le carreau de 12 cm.' },
    { id: 'q5', question: 'Combien faut-il de carreaux de 12 cm pour le banc de 84 cm × 36 cm ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 21, explication: '84 : 12 = 7 et 36 : 12 = 3 ; 7 × 3 = 21 carreaux.' },
    { id: 'q6', question: 'Au bout de combien de minutes les cars de 12 min et de 18 min repartent-ils ensemble ?', type: 'nombre', unite: 'min', tolerance: 0, attendu: () => ppcm(12, 18), explication: 'Multiples de 12 : 12, 24, 36. Multiples de 18 : 18, 36. Le premier commun est 36, le PPCM.' },
  ],
  conclusionAttendue: 'Ranger n oranges par lignes de c revient à faire la division euclidienne de n par c : n = c × q + r, avec un reste r plus petit que c. Le rangement forme un rectangle quand le reste est 0 : c est alors un diviseur de n et n un multiple de c. Un nombre premier n’a que deux diviseurs, 1 et lui-même. Tout nombre plus grand que 1 se décompose en produit de facteurs premiers. Des carreaux carrés recouvrent un plateau sans coupe quand leur côté divise la longueur et la largeur ; le plus grand a pour côté leur PGCD. Deux cars repartent ensemble aux multiples communs de leurs intervalles ; le premier est le PPCM.',
  defis: [
    {
      id: 'premier-50',
      titre: 'Un nombre premier entre 50 et 60',
      enonce: 'Trouve un nombre premier entre 50 et 60. Montre-le avec des oranges : enregistre des essais par 2, 3, 5 et 7 sans rectangle.',
      reussi: (s) => {
        const ok = [53, 59].find((n) => estPremier(n) && [2, 3, 5, 7].every((c) => jetons(s, n).some((d) => d.colonnes === c && !d.rectangle)));
        return ok ? { ok: true, message: `Bravo : ${ok} est premier, aucun rangement en rectangle sauf en une ligne.` } : { ok: false, message: 'Il faut un nombre premier entre 50 et 60, avec des essais enregistrés par 2, 3, 5 et 7 oranges par ligne.' };
      },
    },
    {
      id: 'carrelage-90-60',
      titre: 'Le carreleur économe',
      enonce: 'Plateau de table de 90 cm × 60 cm : enregistre le plus grand carreau carré qui tombe juste.',
      reussi: (s) => {
        const d = sols(s, 90, 60).filter((x) => x.exact).sort((a, b) => b.c - a.c)[0];
        if (d?.c === 30) return { ok: true, message: 'Bravo : 30 cm, le PGCD de 90 et 60, soit 3 × 2 = 6 carreaux.' };
        return { ok: false, message: d ? `Les carreaux de ${d.c} cm tombent juste, mais il en existe de plus grands.` : 'Enregistre un carrelage du plateau de 90 cm × 60 cm qui tombe juste.' };
      },
    },
    {
      id: 'gare',
      titre: 'La gare routière',
      enonce: 'La ligne A part toutes les 20 min, la ligne B toutes les 30 min. Enregistre le premier départ ensemble après 6 h.',
      reussi: (s) => {
        const l = departsCommuns(s, 20, 30);
        if (l.some((d) => d.minute === 60)) return { ok: true, message: 'Bravo : 60 min, le PPCM de 20 et 30, soit 7 h 00.' };
        return { ok: false, message: l.length ? 'Les cars partent bien ensemble à cette heure, mais il y a un départ commun plus tôt.' : 'Règle 20 min et 30 min, puis cherche une heure où les deux cars partent ensemble.' };
      },
    },
  ],
  limites: ['De 1 à 60 oranges ; plateaux de côtés entiers de 6 à 120 cm ; grille jusqu’à 100 ; arbres jusqu’à 400.', 'Les joints entre carreaux sont négligés.', 'Les cars sont supposés toujours à l’heure ; ce n’est pas un vrai horaire.'],
  pistesLibres: ['Quels nombres d’oranges, de 1 à 30, ne se rangent qu’en une ligne ?', 'Marque les multiples de 4 et de 6 sur la grille : quel est le premier multiple commun ?', 'Trouve le nombre jusqu’à 60 qui a le plus de rangements en rectangle.', 'Commence l’arbre de 180 de deux façons différentes : obtiens-tu les mêmes facteurs ?'],
  exercicesComplementaires: [
    { titre: 'Division euclidienne', enonce: 'Écris la division euclidienne de 100 par 7.', reponse: '100 = 7 × 14 + 2.' },
    { titre: 'PGCD', enonce: 'Un fleuriste a 48 roses et 30 tulipes. Combien de bouquets identiques, au maximum, peut-il faire en utilisant toutes les fleurs ?', reponse: 'PGCD(48 ; 30) = 6 bouquets, chacun de 8 roses et 5 tulipes.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Atelier', 'Résultat', 'Remarque'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—'];
      const nom = { jetons: 'oranges', grille: 'grille', facteurs: 'arbre', carrelage: 'carrelage', cars: 'cars' }[d.scene];
      const note = { jetons: d.rectangle ? 'sans reste' : `reste ${d.reste}`, grille: d.crible ? 'crible' : 'multiples communs', facteurs: d.complet ? 'facteurs premiers' : 'à continuer', carrelage: d.exact ? 'tombe juste' : 'à couper', cars: d.ensemble ? 'ensemble' : 'pas ensemble' }[d.scene];
      return [String(m.n), nom, d.texte, note];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: [
      ...[...new Set(toutes(s).filter((d) => d.scene === 'jetons').map((d) => d.n))].map((n) => {
        const r = [...rectanglesDe(s, n)].sort((a, b) => a - b);
        return r.length ? `${n} oranges : rangements sans reste trouvés par ${r.join(', ')}.` : `${n} oranges : aucun rangement sans reste enregistré.`;
      }),
      ...toutes(s)
        .filter((d) => d.scene === 'carrelage' && d.exact)
        .map((d) => `Plateau ${d.L} × ${d.l} : les carreaux de ${d.c} cm tombent juste, ${d.c} divise ${d.L} et ${d.l}.`),
      ...toutes(s)
        .filter((d) => d.scene === 'facteurs' && d.complet)
        .map((d) => `${d.texte}.`),
      ...toutes(s)
        .filter((d) => d.scene === 'cars' && d.ensemble && d.minute > 0)
        .map((d) => `Départ ensemble à la minute ${d.minute}, multiple de ${d.a} et de ${d.b}.`),
    ],
  }),
  montageInitial: () => diviseursDepart('jetons', 24, 5),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
