/**
 * Mathématiques 6e, chapitre A3 « Soustraction de deux nombres décimaux arithmétiques ».
 * Atelier : retirer des blocs d'un nombre posé, en cassant un bloc quand il en manque.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience } from '../core/session';
import { blocsDepart, type Blocs } from '../models/blocs/modele';
import type { MesureBlocs, ResultatBlocs } from '../models/blocs/moteur';
import { LIMITES_BLOCS, MATERIEL_BLOCS, aNote, analyseBlocs, etapeMaterielBlocs } from './blocs-commun';

export const soustraction6e: DefinitionExperience<Blocs, ResultatBlocs, MesureBlocs> = {
  id: 'soustraction-decimaux-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'blocs-decimaux',
  modele: { id: 'blocs-decimaux', version: '1.0.0', documentation: 'docs/lab/modeles/blocs-decimaux.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A3',
  chapitreTitre: 'A3 · Soustraction de deux nombres décimaux',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a3-soustraction-de-deux-nombres-decimaux-arithmetiques',
  titre: 'Soustraire des décimaux avec des blocs : casser pour retirer',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment retirer 1,45 de 3,2 alors qu’il n’y a aucun centième sur le tapis ?',
  objectifs: ['Soustraire deux nombres décimaux en retirant des blocs rang par rang.', 'Casser un bloc en dix quand un rang ne suffit pas.', 'Vérifier une différence par une addition.'],
  competences: ['Calculer une différence de décimaux', 'Comprendre l’échange', 'Contrôler un résultat'],
  prerequis: ['Nombres décimaux (A1) et addition (A2)'],
  materiel: MATERIEL_BLOCS,
  securite: [],
  hypothese: { question: '3,2 − 1,45 est égal à…', propositions: ['2,25', '1,75', '1,85'] },
  protocole: [
    etapeMaterielBlocs,
    { id: 'casser', titre: 'Prépare les échanges', consigne: 'Il n’y a pas de centièmes : casse une barre (un dixième) en 10 petits cubes ; casse aussi une plaque si besoin.', aide: 'Colonne des dixièmes, « Casser en 10 ».', fait: (s) => s.montage.echanges > 0 },
    { id: 'retirer', titre: 'Retire 1,45', consigne: 'Retire 5 centièmes, 4 dixièmes et 1 unité. Enregistre le résultat.', aide: 'Il te faut 4 dixièmes : s’il en manque, casse une plaque.', fait: (s) => aNote(s, 175) },
    { id: 'verifier', titre: 'Vérifie par une addition', consigne: 'Ajoute 1,45 au résultat, groupe par dix et enregistre : tu dois retrouver 3,2.', aide: 'Une différence se vérifie par une addition.', fait: (s) => aNote(s, 320, true) && s.mesures.length >= 2 },
  ],
  questions: [
    { id: 'diff', question: 'Combien font 3,2 − 1,45 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 1.75, explication: '3,2 = 3,20. 20 − 5 : on casse un dixième ; 11 − 4 dixièmes : on casse une unité. Résultat 1,75.' },
    { id: 'zero', question: 'Pour poser 3,2 − 1,45, on écrit d’abord 3,2 sous la forme…', type: 'choix', options: ['3,20', '3,02', '32,0'], correct: 0, explication: 'Ajouter un zéro à la fin de la partie décimale ne change pas le nombre et aligne les rangs.' },
  ],
  conclusionAttendue: 'Pour soustraire, on retire rang par rang. Quand un rang n’a pas assez de blocs, on casse un bloc du rang de gauche en dix : c’est l’échange de la soustraction posée. On aligne les virgules en complétant par des zéros (3,2 = 3,20), et on vérifie : 1,75 + 1,45 = 3,2.',
  defis: [
    {
      id: 'un-centieme',
      titre: 'Il ne reste qu’un centième',
      enonce: 'Retire de 3,2 ce qu’il faut pour qu’il ne reste que 0,01, puis enregistre.',
      reussi: (s) => (aNote(s, 1) ? { ok: true, message: 'Bravo : 3,2 − 3,19 = 0,01.' } : { ok: false, message: 'Il doit rester exactement un petit cube, enregistré.' }),
    },
    {
      id: 'moins-2-05',
      titre: 'Retirer 2,05',
      enonce: 'Calcule 3,2 − 2,05 avec les blocs, puis enregistre.',
      reussi: (s) => (aNote(s, 115, true) ? { ok: true, message: 'Bravo : 3,2 − 2,05 = 1,15.' } : { ok: false, message: 'Le résultat attendu n’est pas encore enregistré (forme usuelle).' }),
    },
  ],
  limites: LIMITES_BLOCS,
  pistesLibres: ['Calcule 1 − 0,01 : combien d’échanges faut-il ?', 'Retire 0,5 de 2,05.'],
  exercicesComplementaires: [
    { titre: 'Soustraction posée', enonce: 'Calcule 10 − 3,47.', reponse: '6,53.' },
    { titre: 'Monnaie fictive', enonce: 'On paie 5 unités pour un achat de 3,65 unités. Combien rend-on ?', reponse: '1,35 unité.' },
  ],
  analyse: analyseBlocs,
  montageInitial: () => blocsDepart(320),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
