/**
 * Mathématiques 5e, chapitre A1 « Puissances dans D ».
 * Atelier : calculer des expressions qui contiennent des puissances en choisissant, à chaque étape,
 * l'opération à effectuer (moteur « arbre de calcul » v1.1, qui connaît les puissances). Le modèle
 * refuse les choix qui ne respectent pas les priorités : parenthèses, puis puissances, puis × et :,
 * puis + et −. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { calculDepart, normaliser, texteNb, type Calcul } from '../models/calcul/modele';
import type { MesureCalcul, ResultatCalcul } from '../models/calcul/moteur';

type Etat = EtatSession<Calcul, ResultatCalcul, MesureCalcul>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCalcul => !!d);
const fini = (s: Etat, expr: string, f: (d: MesureCalcul) => boolean = () => true) => toutes(s).some((d) => d.termine && d.expression === normaliser(expr) && f(d));
const NOMS = { '+': 'une somme', '−': 'une différence', '×': 'un produit', ':': 'un quotient', '^': 'une puissance' } as const;

export const LISTE_PUISSANCES = ['2⁵', '3 × 2²', '(3 × 2)²', '5² + 2²', '(5 + 2)²', '0,5³', '4,7 × 10³', '2³ × 2²', '60 : (2 + 3)² + 1'];

export const puissances5e: DefinitionExperience<Calcul, ResultatCalcul, MesureCalcul> = {
  id: 'puissances-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'arbre-calcul',
  modele: { id: 'arbre-calcul', version: '1.1.0', documentation: 'docs/lab/modeles/arbre-calcul.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A1',
  chapitreTitre: 'A1 · Puissances dans D',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a1-puissances-dans-d',
  titre: 'Les puissances dans l’arbre de calcul',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: '(5 + 2)² est-il égal à 5² + 2² ? Où se place une puissance dans l’ordre des calculs ?',
  objectifs: ['Calculer une puissance d’un nombre décimal.', 'Respecter les priorités quand une expression contient des puissances.', 'Distinguer le carré d’une somme et la somme des carrés.', 'Multiplier par une puissance de 10.'],
  competences: ['Calculer une puissance', 'Respecter les priorités opératoires', 'Comparer deux expressions'],
  prerequis: ['Multiplier des nombres décimaux (6e).', 'Priorités opératoires et parenthèses (6e, A7).'],
  materiel: [
    { equipement: 'tableau-calcul', quantite: 1, role: 'L’expression en ligne : touche le signe de l’opération à faire (« puiss. » pour une puissance).' },
    { equipement: 'arbre-calcul', quantite: 1, role: 'Le schéma de calcul, qui se construit étape par étape.' },
  ],
  securite: [],
  hypothese: { question: '(5 + 2)² et 5² + 2², c’est…', propositions: ['le même nombre', 'deux nombres différents', 'je ne sais pas'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le tableau et l’arbre de calcul pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['tableau-calcul', 'arbre-calcul'].every((x) => s.vus.includes(x)) },
    { id: 'puissance', titre: 'Calcule 2⁵', consigne: 'Choisis 2⁵ dans les réglages, touche « puiss. » et enregistre.', aide: '2⁵ = 2 × 2 × 2 × 2 × 2.', fait: (s) => fini(s, '2⁵') },
    { id: 'avant-produit', titre: 'La puissance avant le produit', consigne: 'Calcule 3 × 2² puis (3 × 2)², en enregistrant chaque fois. Compare les arbres.', aide: 'Sans parenthèses, la puissance ne porte que sur le nombre juste devant elle.', fait: (s) => fini(s, '3 × 2²') && fini(s, '(3 × 2)²') },
    { id: 'carre-somme', titre: 'Carré d’une somme', consigne: 'Calcule 5² + 2² puis (5 + 2)², en enregistrant chaque fois.', aide: 'Regarde la dernière opération de chaque arbre.', fait: (s) => fini(s, '5² + 2²') && fini(s, '(5 + 2)²') },
    { id: 'dix', titre: 'Puissance de 10', consigne: 'Calcule 4,7 × 10³ et enregistre. Où est passée la virgule ?', aide: '10³ = 1 000.', fait: (s) => fini(s, '4,7 × 10³') },
  ],
  questions: [
    { id: 'q1', question: 'Combien vaut 3 × 2² ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 12, explication: 'La puissance d’abord : 2² = 4, puis 3 × 4 = 12.' },
    { id: 'q2', question: 'Combien vaut (5 + 2)² ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 49, explication: 'Les parenthèses d’abord : 5 + 2 = 7, puis 7² = 49. Alors que 5² + 2² = 25 + 4 = 29.' },
    { id: 'q3', question: '5² + 2² est…', type: 'choix', options: ['une puissance', 'une somme'], correct: 1, explication: 'La dernière opération est une addition : c’est une somme (de deux carrés).' },
    { id: 'q4', question: 'Combien vaut 0,5³ ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 0.125, explication: '0,5 × 0,5 × 0,5 = 0,125.' },
  ],
  conclusionAttendue: 'Dans une expression, on calcule d’abord les parenthèses, puis les puissances, puis les multiplications et divisions, enfin les additions et soustractions. Une puissance ne porte que sur le nombre (ou la parenthèse) juste devant elle : 3 × 2² = 12 mais (3 × 2)² = 36. Le carré d’une somme n’est pas la somme des carrés : (5 + 2)² = 49 alors que 5² + 2² = 29. Multiplier par 10ⁿ décale la virgule de n rangs vers la droite.',
  defis: [
    {
      id: 'sans-faute',
      titre: 'Sans faute',
      enonce: 'Calcule 60 : (2 + 3)² + 1 sans aucun choix refusé, puis enregistre.',
      reussi: (s) => (fini(s, '60 : (2 + 3)² + 1', (d) => d.erreurs === 0) ? { ok: true, message: `Bravo : ${texteNb(3.4)}, sans faute.` } : { ok: false, message: 'Il faut un calcul terminé et enregistré, avec 0 choix refusé. « Recommencer » remet le compteur à zéro.' }),
    },
    {
      id: 'meme-base',
      titre: 'Même base',
      enonce: 'Calcule 2³ × 2² et enregistre, puis écris une seule puissance de 2 qui donne le même résultat, calcule-la et enregistre.',
      reussi: (s) => (fini(s, '2³ × 2²') && fini(s, '2⁵') ? { ok: true, message: 'Bravo : 2³ × 2² = 2⁵ = 32. Les exposants s’ajoutent.' } : { ok: false, message: 'Il faut 2³ × 2² et une seule puissance de 2 de même valeur, toutes deux calculées et enregistrées.' }),
    },
  ],
  limites: ['Nombres positifs, au plus 60 caractères.', 'Exposant entier naturel de 0 à 12, écrit directement (pas d’expression en exposant).', 'Les résultats sont arrondis au dix-millième.', 'Le schéma suit l’ordre conventionnel ; les autres ordres corrects sont refusés.'],
  pistesLibres: ['Compare 10² × 10³ et 10⁵.', 'Compare (2³)² et 2⁶.', 'Trouve un nombre a pour lequel a² est plus petit que a.'],
  exercicesComplementaires: [
    { titre: 'Priorités', enonce: 'Calcule 2 + 3 × 4².', reponse: '4² = 16 ; 3 × 16 = 48 ; 2 + 48 = 50.' },
    { titre: 'Puissance de 10', enonce: 'Calcule 0,036 × 10⁴.', reponse: '360 (la virgule se décale de 4 rangs vers la droite).' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Expression', 'Résultat', 'Étapes', 'Choix refusés', 'Nature'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
      return [String(m.n), d.expression, d.termine ? texteNb(d.valeur ?? 0) : 'en cours', d.etapes.join(' ; ') || '—', String(d.erreurs), d.derniere ? NOMS[d.derniere] : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s)
      .filter((d) => d.termine && d.derniere)
      .map((d) => `${d.expression} = ${texteNb(d.valeur ?? 0)} : c’est ${NOMS[d.derniere!]}.`),
  }),
  montageInitial: () => calculDepart('2⁵', LISTE_PUISSANCES),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
