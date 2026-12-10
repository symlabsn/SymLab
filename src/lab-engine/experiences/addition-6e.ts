/**
 * Mathématiques 6e, chapitre A2 « Addition de deux nombres décimaux arithmétiques ».
 * Atelier : ajouter des blocs à un nombre posé, puis grouper par dix (les retenues).
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience } from '../core/session';
import { blocsDepart, type Blocs } from '../models/blocs/modele';
import type { MesureBlocs, ResultatBlocs } from '../models/blocs/moteur';
import { LIMITES_BLOCS, MATERIEL_BLOCS, aNote, analyseBlocs, etapeMaterielBlocs } from './blocs-commun';

export const addition6e: DefinitionExperience<Blocs, ResultatBlocs, MesureBlocs> = {
  id: 'addition-decimaux-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'blocs-decimaux',
  modele: { id: 'blocs-decimaux', version: '1.0.0', documentation: 'docs/lab/modeles/blocs-decimaux.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A2',
  chapitreTitre: 'A2 · Addition de deux nombres décimaux',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a2-addition-de-deux-nombres-decimaux-arithmetiques',
  titre: 'Additionner des décimaux avec des blocs : les retenues',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'D’où viennent les retenues quand on additionne 1,75 et 0,48 ?',
  objectifs: ['Additionner deux nombres décimaux en ajoutant des blocs rang par rang.', 'Comprendre une retenue : dix blocs d’un rang groupés en un bloc du rang voisin.', 'Poser l’addition en alignant les virgules.'],
  competences: ['Calculer une somme de décimaux', 'Justifier la retenue', 'Aligner les rangs'],
  prerequis: ['Nombres décimaux (A1)'],
  materiel: MATERIEL_BLOCS,
  securite: [],
  hypothese: { question: '1,75 + 0,48 est égal à…', propositions: ['1,123', '2,23', '1,23'] },
  protocole: [
    etapeMaterielBlocs,
    { id: 'poser', titre: 'Ajoute 0,48', consigne: 'Le tapis porte déjà 1,75. Ajoute 4 dixièmes et 8 centièmes, puis enregistre avant de grouper.', aide: 'Tu obtiens 11 dixièmes et 13 centièmes : trop pour écrire le nombre.', fait: (s) => aNote(s, 223, false) },
    { id: 'grouper', titre: 'Groupe par dix', consigne: 'Groupe 10 centièmes en 1 dixième, puis 10 dixièmes en 1 unité. Enregistre le résultat.', aide: 'Chaque groupement est une retenue.', fait: (s) => aNote(s, 223, true) },
    { id: 'encore', titre: 'Ajoute encore 0,9', consigne: 'Ajoute 9 dixièmes au résultat, groupe si besoin et enregistre.', aide: '2 dixièmes + 9 dixièmes = 11 dixièmes.', fait: (s) => aNote(s, 313, true) },
  ],
  questions: [
    { id: 'somme', question: 'Combien font 1,75 + 0,48 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2.23, explication: '5 + 8 = 13 centièmes (retenue 1), 7 + 4 + 1 = 12 dixièmes (retenue 1), 1 + 0 + 1 = 2 unités : 2,23.' },
    { id: 'retenue', question: 'Pourquoi peut-on remplacer 10 centièmes par 1 dixième ?', type: 'choix', options: ['parce que 10 centièmes = 1 dixième', 'pour avoir moins de blocs à compter seulement', 'parce que les centièmes sont plus petits'], correct: 0, explication: 'Une barre vaut exactement dix petits cubes.' },
    { id: 'somme2', question: 'Combien font 1,75 + 0,48 + 0,9 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 3.13, explication: '2,23 + 0,9 = 3,13.' },
  ],
  conclusionAttendue: 'Pour additionner deux décimaux, on ajoute les unités aux unités, les dixièmes aux dixièmes, les centièmes aux centièmes. Quand un rang contient 10 blocs ou plus, on en groupe 10 en un bloc du rang de gauche : c’est la retenue. Dans l’addition posée, on aligne les virgules.',
  defis: [
    {
      id: 'total-2',
      titre: 'Compléter à 2',
      enonce: 'Ajoute au nombre de départ ce qu’il faut pour obtenir exactement 2, écrit sous forme usuelle, puis enregistre.',
      reussi: (s) => (aNote(s, 200, true) ? { ok: true, message: 'Bravo : 1,75 + 0,25 = 2.' } : { ok: false, message: 'Il faut atteindre 2 et enregistrer après avoir groupé.' }),
    },
    {
      id: 'total-10',
      titre: 'Jusqu’à la dizaine',
      enonce: 'Ajoute ce qu’il faut pour obtenir exactement 10 (une dizaine), puis enregistre.',
      reussi: (s) => (aNote(s, 1000, true) ? { ok: true, message: 'Bravo : 1,75 + 8,25 = 10. Toutes les retenues se propagent jusqu’à la dizaine.' } : { ok: false, message: 'Il faut atteindre 10 et enregistrer après avoir groupé.' }),
    },
  ],
  limites: LIMITES_BLOCS,
  pistesLibres: ['Additionne 0,99 et 0,01 : combien de groupements ?', 'Ajoute 1,75 à lui-même.'],
  exercicesComplementaires: [
    { titre: 'Addition posée', enonce: 'Calcule 12,6 + 4,57.', reponse: '17,17.' },
    { titre: 'Monnaie fictive', enonce: 'Un cahier coûte 1,25 unité et un stylo 0,8 unité. Quel est le prix total ?', reponse: '2,05 unités.' },
  ],
  analyse: analyseBlocs,
  montageInitial: () => blocsDepart(175),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
