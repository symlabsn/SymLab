/**
 * Mathématiques 5e, chapitre A2 « Multiples et diviseurs ».
 * Atelier : ranger des jetons en lignes de même longueur (division euclidienne, diviseurs, nombres
 * premiers), puis carreler un sol avec des carreaux carrés qui tombent juste (diviseurs communs,
 * PGCD). Tout est calculé par le modèle à partir des réglages de l'élève.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { diviseursDepart, estPremier, pgcd, type Diviseurs } from '../models/diviseurs/modele';
import type { MesureDiviseurs, ResultatDiviseurs } from '../models/diviseurs/moteur';

type Etat = EtatSession<Diviseurs, ResultatDiviseurs, MesureDiviseurs>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureDiviseurs => !!d);
const jetons = (s: Etat, n: number) => toutes(s).filter((d) => d.scene === 'jetons' && d.n === n);
const rectanglesDe = (s: Etat, n: number) => new Set(jetons(s, n).filter((d) => d.rectangle).map((d) => d.colonnes));
const sols = (s: Etat, L: number, l: number) => toutes(s).filter((d) => d.scene === 'carrelage' && ((d.L === L && d.l === l) || (d.L === l && d.l === L)));

export const diviseurs5e: DefinitionExperience<Diviseurs, ResultatDiviseurs, MesureDiviseurs> = {
  id: 'diviseurs-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'jetons-diviseurs',
  modele: { id: 'jetons-diviseurs', version: '1.0.0', documentation: 'docs/lab/modeles/jetons-diviseurs.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A2',
  chapitreTitre: 'A2 · Multiples et diviseurs',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a2-multiples-et-diviseurs',
  titre: 'Jetons en rectangle et carreaux qui tombent juste',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De combien de façons peut-on ranger 24 jetons en rectangle ? Quel est le plus grand carreau carré qui recouvre un sol de 84 cm sur 36 cm sans coupe ?',
  objectifs: ['Faire le lien entre un rangement en lignes et la division euclidienne.', 'Trouver tous les diviseurs d’un nombre.', 'Reconnaître un nombre premier.', 'Chercher les diviseurs communs de deux nombres et leur PGCD.'],
  competences: ['Effectuer une division euclidienne', 'Lister les diviseurs d’un entier', 'Reconnaître un nombre premier', 'Résoudre un problème de PGCD'],
  prerequis: ['Tables de multiplication et division posée (6e).'],
  materiel: [
    { equipement: 'jetons', quantite: 60, role: 'Les jetons à ranger en lignes de même longueur.' },
    { equipement: 'sol-carrelage', quantite: 1, role: 'Le sol rectangulaire à recouvrir.' },
    { equipement: 'carreaux-carres', quantite: 1, role: 'Les carreaux carrés, dont on règle le côté.' },
  ],
  securite: [],
  hypothese: { question: 'Combien de rangements en rectangle (lignes complètes) existe-t-il pour 24 jetons, en comptant le nombre de jetons par ligne ?', propositions: ['4', '6', '8'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les jetons, le sol et les carreaux pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['jetons', 'sol-carrelage', 'carreaux-carres'].every((x) => s.vus.includes(x)) },
    { id: 'rectangles-24', titre: 'Tous les rectangles de 24 jetons', consigne: 'Avec 24 jetons, change le nombre de jetons par ligne. Enregistre chaque rangement sans reste.', aide: 'Il y en a autant que de diviseurs de 24. Pense à 1 et à 24.', fait: (s) => rectanglesDe(s, 24).size >= 8 },
    { id: 'reste', titre: 'Une division avec reste', consigne: 'Range 59 jetons par 7 et enregistre. Écris l’égalité de la division euclidienne.', aide: 'Les jetons orange sont le reste ; il est plus petit que 7.', fait: (s) => jetons(s, 59).some((d) => d.colonnes === 7) },
    { id: 'premier', titre: 'Un nombre qui résiste', consigne: 'Avec 23 jetons, essaie au moins 2, 3, 4 et 5 jetons par ligne, en enregistrant chaque essai.', aide: 'Cherche s’il existe un rectangle autre qu’une seule ligne ou une seule colonne.', fait: (s) => [2, 3, 4, 5].every((c) => jetons(s, 23).some((d) => d.colonnes === c)) },
    { id: 'carrelage', titre: 'Le plus grand carreau', consigne: 'Passe au carrelage, sol de 84 cm × 36 cm. Cherche des carreaux qui tombent juste et enregistre le plus grand.', aide: 'Le côté doit diviser 84 et 36.', fait: (s) => sols(s, 84, 36).some((d) => d.exact && d.c === 12) },
  ],
  questions: [
    { id: 'q1', question: 'Combien 24 a-t-il de diviseurs ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 8, explication: '1, 2, 3, 4, 6, 8, 12 et 24 : un rectangle pour chacun.' },
    { id: 'q2', question: '59 = 7 × 8 + … Quel est le reste ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 3, explication: '7 × 8 = 56 et 59 − 56 = 3, qui est plus petit que 7.' },
    { id: 'q3', question: '23 est…', type: 'choix', options: ['un nombre premier', 'un multiple de 3', 'divisible par 4'], correct: 0, explication: 'Ses seuls diviseurs sont 1 et 23 : on ne peut le ranger qu’en une ligne ou une colonne.' },
    { id: 'q4', question: 'Quel est le PGCD de 84 et 36 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => pgcd(84, 36), explication: 'Diviseurs communs : 1, 2, 3, 4, 6, 12. Le plus grand est 12 : le carreau de 12 cm.' },
    { id: 'q5', question: 'Combien faut-il de carreaux de 12 cm pour le sol de 84 cm × 36 cm ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 21, explication: '84 : 12 = 7 et 36 : 12 = 3 ; 7 × 3 = 21 carreaux.' },
  ],
  conclusionAttendue: 'Ranger n jetons par lignes de c revient à faire la division euclidienne de n par c : n = c × q + r, avec un reste r plus petit que c. Le rangement forme un rectangle quand le reste est 0 : c est alors un diviseur de n et n un multiple de c. Un nombre premier n’a que deux diviseurs, 1 et lui-même. Des carreaux carrés recouvrent un sol sans coupe quand leur côté divise la longueur et la largeur ; le plus grand a pour côté le PGCD des deux dimensions.',
  defis: [
    {
      id: 'premier-50',
      titre: 'Un nombre premier entre 50 et 60',
      enonce: 'Trouve un nombre premier entre 50 et 60. Montre-le avec ses jetons : enregistre des essais par 2, 3, 5 et 7 sans rectangle.',
      reussi: (s) => {
        const ok = [53, 59].find((n) => estPremier(n) && [2, 3, 5, 7].every((c) => jetons(s, n).some((d) => d.colonnes === c && !d.rectangle)));
        return ok ? { ok: true, message: `Bravo : ${ok} est premier, aucun rangement en rectangle sauf en une ligne.` } : { ok: false, message: 'Il faut un nombre premier entre 50 et 60, avec des essais enregistrés par 2, 3, 5 et 7 jetons par ligne.' };
      },
    },
    {
      id: 'carrelage-90-60',
      titre: 'Le carreleur économe',
      enonce: 'Sol de 90 cm × 60 cm : enregistre le plus grand carreau carré qui tombe juste.',
      reussi: (s) => {
        const d = sols(s, 90, 60).filter((x) => x.exact).sort((a, b) => b.c - a.c)[0];
        if (d?.c === 30) return { ok: true, message: 'Bravo : 30 cm, le PGCD de 90 et 60, soit 3 × 2 = 6 carreaux.' };
        return { ok: false, message: d ? `Les carreaux de ${d.c} cm tombent juste, mais il en existe de plus grands.` : 'Enregistre un carrelage du sol de 90 cm × 60 cm qui tombe juste.' };
      },
    },
  ],
  limites: ['De 1 à 60 jetons ; côtés de sol entiers de 6 à 120 cm ; carreaux de côté entier.', 'Les joints entre carreaux sont négligés.', 'Les critères de divisibilité et le PPCM se travaillent dans le cours : l’atelier ne les montre pas directement.'],
  pistesLibres: ['Quels nombres de jetons, de 1 à 30, ne se rangent qu’en une ligne ?', 'Cherche un nombre de jetons qui se range en carré.', 'Trouve le nombre jusqu’à 60 qui a le plus de rangements en rectangle.'],
  exercicesComplementaires: [
    { titre: 'Division euclidienne', enonce: 'Écris la division euclidienne de 100 par 7.', reponse: '100 = 7 × 14 + 2.' },
    { titre: 'PGCD', enonce: 'Un fleuriste a 48 roses et 30 tulipes. Combien de bouquets identiques, au maximum, peut-il faire en utilisant toutes les fleurs ?', reponse: 'PGCD(48 ; 30) = 6 bouquets, chacun de 8 roses et 5 tulipes.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Paillasse', 'Réglage', 'Résultat', 'Sans reste ?'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—'];
      return d.scene === 'jetons'
        ? [String(m.n), 'jetons', `${d.n} jetons par ${d.colonnes}`, `${d.n} = ${d.colonnes} × ${d.lignes} + ${d.reste}`, d.rectangle ? 'oui' : 'non']
        : [String(m.n), 'carrelage', `${d.L} × ${d.l} cm, carreau ${d.c} cm`, `${d.entiers} carreaux, chute ${d.resteL} et ${d.restel} cm`, d.exact ? 'oui' : 'non'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: [
      ...[...new Set(toutes(s).filter((d) => d.scene === 'jetons').map((d) => d.n))].map((n) => {
        const r = [...rectanglesDe(s, n)].sort((a, b) => a - b);
        return r.length ? `${n} jetons : rangements sans reste trouvés par ${r.join(', ')}.` : `${n} jetons : aucun rangement sans reste enregistré.`;
      }),
      ...toutes(s)
        .filter((d) => d.scene === 'carrelage' && d.exact)
        .map((d) => `Sol ${d.L} × ${d.l} : les carreaux de ${d.c} cm tombent juste, ${d.c} divise ${d.L} et ${d.l}.`),
    ],
  }),
  montageInitial: () => diviseursDepart('jetons', 24, 5),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
