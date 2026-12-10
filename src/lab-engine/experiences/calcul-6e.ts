/**
 * Mathématiques 6e, chapitre A7 « Organisation d'un calcul ».
 * Atelier : calculer une expression en ligne en choisissant, à chaque étape, l'opération à
 * effectuer ; le modèle refuse les choix qui ne respectent pas les priorités et construit le schéma
 * (arbre) de calcul. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { calculDepart, texteNb, type Calcul } from '../models/calcul/modele';
import type { MesureCalcul, ResultatCalcul } from '../models/calcul/moteur';

type Etat = EtatSession<Calcul, ResultatCalcul, MesureCalcul>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCalcul => !!d);
const fini = (s: Etat, expr: string, f: (d: MesureCalcul) => boolean = () => true) => toutes(s).some((d) => d.termine && d.expression === expr && f(d));
const NOMS = { '+': 'une somme', '−': 'une différence', '×': 'un produit', ':': 'un quotient', '^': 'une puissance' } as const;
const sansParentheses = (e: string) => e.replace(/[()\s]/g, '');

export const calcul6e: DefinitionExperience<Calcul, ResultatCalcul, MesureCalcul> = {
  id: 'organisation-calcul-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'arbre-calcul',
  modele: { id: 'arbre-calcul', version: '1.0.0', documentation: 'docs/lab/modeles/arbre-calcul.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A7',
  chapitreTitre: 'A7 · Organisation d’un calcul',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a7-organisation-d-un-calcul',
  titre: 'Construire l’arbre d’un calcul',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Pourquoi 3 + 4 × 5 ne vaut-il pas 35, et comment les parenthèses changent-elles un calcul ?',
  objectifs: ['Effectuer une suite d’opérations en respectant les priorités.', 'Utiliser les parenthèses.', 'Lire un schéma de calcul et nommer une expression par sa dernière opération.'],
  competences: ['Respecter les priorités opératoires', 'Construire un schéma de calcul', 'Nommer une expression'],
  prerequis: ['Les quatre opérations sur les décimaux (A2, A3, A5, A6)'],
  materiel: [
    { equipement: 'tableau-calcul', quantite: 1, role: 'L’expression en ligne : touche le signe de l’opération à faire.' },
    { equipement: 'arbre-calcul', quantite: 1, role: 'Le schéma de calcul, qui se construit étape par étape.' },
  ],
  securite: [],
  hypothese: { question: '3 + 4 × 5 est égal à…', propositions: ['35', '23', '27'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le tableau et l’arbre de calcul pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['tableau-calcul', 'arbre-calcul'].every((x) => s.vus.includes(x)) },
    { id: 'priorite', titre: 'Calcule 3 + 4 × 5', consigne: 'Touche le signe de l’opération à faire en premier, puis la suivante. Enregistre quand le calcul est fini.', aide: 'Si l’opération n’est pas la bonne, un message explique pourquoi.', fait: (s) => fini(s, '3 + 4 × 5') },
    { id: 'parentheses', titre: 'Calcule (3 + 4) × 5', consigne: 'Choisis cette expression dans les réglages, calcule-la et enregistre. Compare les deux arbres.', aide: 'Les mêmes nombres, les mêmes signes, mais des parenthèses.', fait: (s) => fini(s, '(3 + 4) × 5') },
    { id: 'imbriquees', titre: 'Parenthèses dans des parenthèses', consigne: 'Calcule 2 × (10 − (3 + 4)) et enregistre.', aide: 'Commence par les parenthèses les plus intérieures.', fait: (s) => fini(s, '2 × (10 − (3 + 4))') },
  ],
  questions: [
    { id: 'q1', question: 'Combien vaut 3 + 4 × 5 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 23, explication: 'La multiplication d’abord : 4 × 5 = 20, puis 3 + 20 = 23.' },
    { id: 'q2', question: 'Combien vaut (3 + 4) × 5 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 35, explication: 'Les parenthèses d’abord : 3 + 4 = 7, puis 7 × 5 = 35.' },
    { id: 'q3', question: '(3 + 4) × 5 est…', type: 'choix', options: ['une somme', 'un produit'], correct: 1, explication: 'La dernière opération, tout en bas du schéma, est une multiplication : c’est un produit.' },
    { id: 'q4', question: 'Combien vaut 18 − 6 : 3 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 16, explication: 'La division d’abord : 6 : 3 = 2, puis 18 − 2 = 16.' },
  ],
  conclusionAttendue: 'Dans une suite d’opérations, on effectue d’abord les calculs entre parenthèses (en commençant par les plus intérieures), puis les multiplications et les divisions de gauche à droite, enfin les additions et les soustractions de gauche à droite. Le schéma de calcul montre cet ordre ; sa dernière opération donne le nom de l’expression.',
  defis: [
    {
      id: 'sans-faute',
      titre: 'Sans faute',
      enonce: 'Calcule 7,5 + 2,5 × 4 − 6 : 2 sans aucun choix refusé, puis enregistre.',
      reussi: (s) => (fini(s, '7,5 + 2,5 × 4 − 6 : 2', (d) => d.erreurs === 0) ? { ok: true, message: `Bravo : ${texteNb(14.5)}, sans faute.` } : { ok: false, message: 'Il faut un calcul terminé et enregistré, avec 0 choix refusé. « Recommencer » remet le compteur à zéro.' }),
    },
    {
      id: 'parentheses-33',
      titre: 'Placer des parenthèses',
      enonce: 'Écris 3 + 4 × 5 − 2 avec des parenthèses pour obtenir 33, calcule et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.termine && x.valeur === 33 && sansParentheses(x.expression) === '3+4×5−2');
        return d ? { ok: true, message: `Bravo : ${d.expression} = 33.` } : { ok: false, message: 'Écris l’expression dans les réglages : mêmes nombres, mêmes signes, seulement des parenthèses en plus.' };
      },
    },
  ],
  limites: ['Nombres positifs, au plus 60 caractères.', 'Les résultats sont arrondis au dix-millième (divisions qui ne tombent pas juste).', 'Le schéma suit l’ordre conventionnel ; les autres ordres corrects (par exemple deux parenthèses indépendantes) sont refusés.'],
  pistesLibres: ['Écris une expression qui est un quotient.', 'Avec 2, 3, 4 et les signes + et ×, quels résultats peux-tu obtenir en plaçant des parenthèses ?'],
  exercicesComplementaires: [
    { titre: 'Priorités', enonce: 'Calcule 12 − 2 × 5 + 1.', reponse: '12 − 10 + 1 = 3.' },
    { titre: 'Traduire', enonce: 'Écris en ligne : « le produit de 4 par la somme de 2 et 3 », puis calcule.', reponse: '4 × (2 + 3) = 20.' },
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
      .map((d) => `${d.expression} = ${texteNb(d.valeur ?? 0)} : c’est ${NOMS[d.derniere!]} (dernière opération ${d.derniere}).`),
  }),
  montageInitial: () => calculDepart('3 + 4 × 5'),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
