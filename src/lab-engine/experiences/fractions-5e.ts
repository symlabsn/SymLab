/**
 * Mathématiques 5e, chapitre A3 « Fractions ».
 * Trois tables : deux tartines que l'on coupe (fractions égales), regroupe (simplification),
 * compare et met bout à bout (somme) ; les mêmes fractions en gâteaux ronds à superposer ; une
 * recette à adapter (fraction d'une quantité). On n'additionne que des parts de même taille. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { fractionsDepart, irreductible, texteFrac, type Frac, type Fractions } from '../models/fractions/modele';
import type { MesureFractions, ResultatFractions } from '../models/fractions/moteur';

type Etat = EtatSession<Fractions, ResultatFractions, MesureFractions>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureFractions => !!d);
const vaut = (f: Frac, n: number, d: number) => f.n * d === n * f.d;

export const fractions5e: DefinitionExperience<Fractions, ResultatFractions, MesureFractions> = {
  id: 'fractions-5e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'bandes-fractions',
  modele: { id: 'bandes-fractions', version: '2.0.0', documentation: 'docs/lab/modeles/bandes-fractions.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A3',
  chapitreTitre: 'A3 · Fractions',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a3-fractions',
  titre: 'Fractions à table : tartines, gâteaux et beignets',
  dureeMinutes: 50,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment savoir si 2/3 est plus grand que 3/4, et pourquoi ne peut-on pas additionner les numérateurs et les dénominateurs ? Comment adapter une recette de 12 personnes pour 8 ?',
  objectifs: ['Obtenir des fractions égales et simplifier une fraction jusqu’à une fraction irréductible.', 'Comparer deux fractions en les mettant au même dénominateur.', 'Additionner et soustraire des fractions.', 'Encadrer une fraction par deux entiers.', 'Calculer une fraction d’une quantité.'],
  competences: ['Simplifier une fraction', 'Comparer des fractions', 'Additionner des fractions', 'Encadrer une fraction', 'Prendre une fraction d’une quantité'],
  prerequis: ['Multiples, diviseurs et PGCD (A2).', 'Fraction d’une unité (6e).'],
  materiel: [
    { equipement: 'bandes-fractions', quantite: 2, role: 'Les tartines A et B, qui montrent chacune une fraction de l’unité.' },
    { equipement: 'cutter-fractions', quantite: 1, role: 'Pour couper les parts ou les regrouper.' },
    { equipement: 'gateaux-ronds', quantite: 2, role: 'Les mêmes fractions sur des disques, à superposer.' },
    { equipement: 'recette-beignets', quantite: 1, role: 'Une recette pour 12 personnes, à adapter.' },
  ],
  securite: [],
  hypothese: { question: '2/3 + 3/4 est égal à…', propositions: ['5/7', '17/12', '6/12'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les tartines, le couteau, les gâteaux et la recette.', aide: 'Dans la boîte à matériel.', fait: (s) => ['bandes-fractions', 'cutter-fractions', 'gateaux-ronds', 'recette-beignets'].every((x) => s.vus.includes(x)) },
    { id: 'simplifier', titre: 'Simplifie 12/18', consigne: 'La tartine A montre 12/18. Regroupe ses parts jusqu’à ce que ce ne soit plus possible, puis enregistre.', aide: 'Regrouper par k n’est possible que si k divise 12 et 18.', fait: (s) => toutes(s).some((d) => d.a.n === 2 && d.a.d === 3) },
    { id: 'superposer', titre: 'Superpose les gâteaux', consigne: 'Passe aux gâteaux ronds, superpose B sur A et enregistre. Lequel dépasse ?', aide: 'A montre 2/3 et B montre 3/4 : regarde ce qui n’est pas recouvert.', fait: (s) => toutes(s).some((d) => d.scene === 'gateau' && d.superposer && vaut(d.a, 2, 3) && vaut(d.b, 3, 4)) },
    { id: 'comparer', titre: 'Compare 2/3 et 3/4', consigne: 'Coupe les parts de A et de B pour qu’elles aient la même taille, puis enregistre.', aide: 'Il faut un dénominateur multiple de 3 et de 4.', fait: (s) => toutes(s).some((d) => d.a.d === d.b.d && vaut(d.a, 2, 3) && vaut(d.b, 3, 4)) },
    { id: 'additionner', titre: 'Additionne 2/3 + 3/4', consigne: 'Reviens aux tartines, mets-les bout à bout et enregistre le résultat.', aide: 'Les parts doivent avoir la même taille.', fait: (s) => toutes(s).some((d) => d.resultat?.op === '+' && vaut(d.resultat, 17, 12)) },
    { id: 'recette', titre: 'Des beignets pour 8', consigne: 'La recette est prévue pour 12 personnes. Règle-la pour 8 personnes et enregistre les quantités.', aide: 'On prend 8/12 = 2/3 de chaque quantité : on divise par 3, puis on multiplie par 2.', fait: (s) => toutes(s).some((d) => d.scene === 'recette' && d.personnes === 8) },
  ],
  questions: [
    { id: 'q1', question: '12/18 simplifiée au maximum s’écrit 2/… ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 3, explication: '12/18 = 6/9 = 2/3, et 2 et 3 n’ont pas d’autre diviseur commun que 1.' },
    { id: 'q2', question: 'Compare 2/3 et 3/4.', type: 'choix', options: ['2/3 < 3/4', '2/3 = 3/4', '2/3 > 3/4'], correct: 0, explication: '2/3 = 8/12 et 3/4 = 9/12 ; 8 < 9.' },
    { id: 'q3', question: '2/3 + 3/4 = …/12 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 17, explication: '8/12 + 9/12 = 17/12.' },
    { id: 'q4', question: '17/12 est compris entre 1 et… ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2, explication: '12/12 = 1 < 17/12 < 24/12 = 2.' },
    { id: 'q5', question: 'Combien valent les 2/3 de 600 g de farine ?', type: 'nombre', unite: 'g', tolerance: 0, attendu: () => 400, explication: '600 : 3 = 200, puis 200 × 2 = 400 g.' },
  ],
  conclusionAttendue: 'On obtient une fraction égale en multipliant (ou en divisant) le numérateur et le dénominateur par un même nombre non nul : la quantité ne change pas. Une fraction est irréductible quand on ne peut plus regrouper les parts. Pour comparer, additionner ou soustraire deux fractions, on les écrit d’abord avec le même dénominateur ; on additionne alors les numérateurs : 2/3 + 3/4 = 8/12 + 9/12 = 17/12, et non 5/7. Prendre les n/d d’une quantité, c’est la diviser par d puis multiplier par n.',
  defis: [
    {
      id: 'difference',
      titre: 'Une différence',
      enonce: 'Mets 5/6 sur A et 1/4 sur B. Retire B de A, puis enregistre le résultat sous forme irréductible.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.resultat?.op === '−' && vaut(x.resultat, 7, 12));
        return d ? { ok: true, message: `Bravo : 5/6 − 1/4 = ${texteFrac(d.resultat!)}${irreductible(d.resultat!) ? ', irréductible' : ''}.` } : { ok: false, message: 'Il faut A = 5/6, B = 1/4 et le résultat de « Retirer B de A » enregistré.' };
      },
    },
    {
      id: 'vingtiemes',
      titre: 'En vingtièmes',
      enonce: 'Mets 3/5 sur A. Sur B, choisis 20 parts par unité et tartine le nombre de parts qui donne la même longueur que A, puis enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.a.n === 3 && d.a.d === 5 && d.b.d === 20 && d.comparaison === '=') ? { ok: true, message: 'Bravo : 3/5 = 12/20, les deux tartines ont la même longueur garnie.' } : { ok: false, message: 'Il faut A = 3/5 et B avec 20 parts par unité, de même longueur que A.' }),
    },
    {
      id: 'farine-750',
      titre: 'Tout le paquet de farine',
      enonce: 'Il y a 750 g de farine et l’on veut tout utiliser. Pour combien de personnes fait-on des beignets ? Enregistre la recette.',
      reussi: (s) => {
        const d = toutes(s).filter((x) => x.scene === 'recette').at(-1);
        if (d?.quantites[0] === 750) return { ok: true, message: 'Bravo : 15 personnes, soit 15/12 = 5/4 de la recette, et 5/4 de 600 g valent 750 g.' };
        return { ok: false, message: d ? `Pour ${d.personnes} personnes, il faut ${d.quantites[0]} g de farine : ce n’est pas 750 g.` : 'Enregistre la recette avec le bon nombre de personnes.' };
      },
    },
  ],
  limites: ['Fractions positives ; au plus 60 parts par unité et deux unités par tartine.', 'Les parts sont supposées exactement égales ; les bouts arrondis du pain sont négligés.', 'La recette est simplifiée (sans levure ni sel) pour que les calculs tombent juste ; ce n’est pas un vrai conseil de cuisine.', 'La multiplication de deux fractions se travaille dans le cours et les exercices.'],
  pistesLibres: ['Trouve trois fractions égales à 1/2 et superpose leurs gâteaux.', 'Range 3/4, 5/8 et 2/3 dans l’ordre croissant.', 'Que vaut 7/6 − 1/3 ?', 'Adapte la recette pour 18 personnes : quelle fraction de la recette est-ce ?'],
  exercicesComplementaires: [
    { titre: 'Simplifier', enonce: 'Rends irréductible 45/60.', reponse: '45/60 = 3/4 (on divise par 15, le PGCD).' },
    { titre: 'Additionner', enonce: 'Calcule 1/6 + 3/4.', reponse: '2/12 + 9/12 = 11/12.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'A', 'B', 'Comparaison', 'Résultat'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—'];
      if (d.scene === 'recette') return [String(m.n), `${d.personnes} personnes`, `${d.personnes}/12`, 'recette', `farine ${d.quantites[0]} g, sucre ${d.quantites[1]} g, beurre ${d.quantites[2]} g, lait ${d.quantites[3]} mL`];
      return [String(m.n), texteFrac(d.a), texteFrac(d.b), `A ${d.comparaison} B`, d.resultat ? `A ${d.resultat.op} B = ${texteFrac(d.resultat)}` : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s)
      .filter((d) => d.resultat && d.scene !== 'recette')
      .map((d) => `${texteFrac(d.a)} ${d.resultat!.op} ${texteFrac(d.b)} = ${texteFrac(d.resultat!)} : même dénominateur, on ${d.resultat!.op === '+' ? 'additionne' : 'soustrait'} les numérateurs.`),
  }),
  montageInitial: () => fractionsDepart({ n: 12, d: 18 }, { n: 3, d: 4 }),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
