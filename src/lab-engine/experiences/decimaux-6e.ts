/**
 * Mathématiques 6e, chapitre A1 « Nombres décimaux arithmétiques » (référentiel `maths-6e`).
 * Atelier : construire un nombre décimal avec des blocs, casser et grouper sans changer sa valeur.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience } from '../core/session';
import { blocsDepart, type Blocs } from '../models/blocs/modele';
import type { MesureBlocs, ResultatBlocs } from '../models/blocs/moteur';
import { LIMITES_BLOCS, MATERIEL_BLOCS, aNote, analyseBlocs, etapeMaterielBlocs, mesuresBlocs } from './blocs-commun';

export const decimaux6e: DefinitionExperience<Blocs, ResultatBlocs, MesureBlocs> = {
  id: 'decimaux-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'blocs-decimaux',
  modele: { id: 'blocs-decimaux', version: '1.0.0', documentation: 'docs/lab/modeles/blocs-decimaux.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A1',
  chapitreTitre: 'A1 · Nombres décimaux arithmétiques',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a1-nombres-decimaux-arithmetiques',
  titre: 'Construire des nombres décimaux avec des blocs',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Que signifie chaque chiffre d’un nombre décimal comme 2,35 ?',
  objectifs: ['Associer chaque chiffre d’un nombre décimal à son rang (dizaines, unités, dixièmes, centièmes).', 'Comprendre que 1 unité = 10 dixièmes = 100 centièmes.', 'Constater que 0,5 = 0,50 et le rôle du zéro dans 12,07.'],
  competences: ['Lire et écrire un nombre décimal', 'Décomposer un nombre', 'Changer d’unité de numération'],
  prerequis: ['Nombres entiers et numération décimale (école élémentaire)'],
  materiel: MATERIEL_BLOCS,
  securite: [],
  hypothese: { question: '0,5 et 0,50 sont-ils le même nombre ?', propositions: ['oui', 'non, 0,50 est plus grand', 'non, 0,50 est plus petit'] },
  protocole: [
    etapeMaterielBlocs,
    { id: 'construire', titre: 'Construis 2,35', consigne: 'Pose 2 unités, 3 dixièmes et 5 centièmes, puis enregistre la mesure.', aide: 'Choisis une colonne, puis « + 1 bloc ».', fait: (s) => aNote(s, 235, true) },
    { id: 'casser', titre: 'Casse un dixième', consigne: 'Casse une barre en dix petits cubes et enregistre : la valeur a-t-elle changé ?', aide: 'Colonne des dixièmes, « Casser en 10 ».', fait: (s) => aNote(s, 235, false) },
    { id: 'demi', titre: 'Compare 0,5 et 0,50', consigne: 'Vide le tapis, construis 0,5 (5 dixièmes) et enregistre ; casse les 5 barres et enregistre encore.', aide: '5 barres cassées donnent 50 petits cubes.', fait: (s) => aNote(s, 50, true) && mesuresBlocs(s).some((d) => d.centiemes === 50 && d.n.centiemes === 50) },
    { id: 'zero', titre: 'Construis 12,07', consigne: 'Construis 12,07 : 1 dizaine, 2 unités, aucun dixième, 7 centièmes. Enregistre.', aide: 'La colonne des dixièmes reste vide : c’est le zéro de 12,07.', fait: (s) => aNote(s, 1207, true) },
  ],
  questions: [
    { id: 'centiemes', question: 'Combien de centièmes y a-t-il en tout dans 2,35 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 235, explication: '2 unités = 200 centièmes, 3 dixièmes = 30 centièmes, plus 5 centièmes.' },
    { id: 'egal', question: '0,5 et 0,50 :', type: 'choix', options: ['sont égaux', '0,50 est plus grand', '0,5 est plus grand'], correct: 0, explication: '5 barres cassées donnent 50 petits cubes : même quantité.' },
    { id: 'chiffre', question: 'Quel est le chiffre des dixièmes de 12,07 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 0, explication: 'La colonne des dixièmes est vide : le chiffre est 0.' },
  ],
  conclusionAttendue: 'Dans un nombre décimal, chaque chiffre a une valeur qui dépend de son rang : 1 unité = 10 dixièmes = 100 centièmes. Casser ou grouper des blocs ne change pas la valeur. Un zéro à la fin de la partie décimale ne change pas le nombre (0,5 = 0,50) ; un zéro au milieu est indispensable (12,07 ≠ 12,7).',
  defis: [
    {
      id: 'seize-blocs',
      titre: '0,25 avec 16 blocs',
      enonce: 'Construis 0,25 avec exactement 16 blocs, puis enregistre.',
      reussi: (s) => (mesuresBlocs(s).some((d) => d.centiemes === 25 && d.blocs === 16) ? { ok: true, message: 'Bravo : 1 dixième et 15 centièmes valent bien 25 centièmes.' } : { ok: false, message: 'Il faut 0,25 avec exactement 16 blocs, enregistré.' }),
    },
    {
      id: 'treize-barres',
      titre: '1,3 sans plaque',
      enonce: 'Construis 1,3 sans aucune plaque ni dizaine, puis enregistre.',
      reussi: (s) => (mesuresBlocs(s).some((d) => d.centiemes === 130 && d.n.unites === 0 && d.n.dizaines === 0) ? { ok: true, message: 'Bravo : 13 dixièmes (ou 130 centièmes) font 1,3.' } : { ok: false, message: 'Il faut 1,3 sans plaque, enregistré.' }),
    },
  ],
  limites: LIMITES_BLOCS,
  pistesLibres: ['Construis 0,1 de trois façons différentes.', 'Combien de petits cubes faut-il pour une dizaine ?'],
  exercicesComplementaires: [
    { titre: 'Décomposition', enonce: 'Décompose 40,62.', reponse: '4 dizaines, 0 unité, 6 dixièmes, 2 centièmes : 40 + 0,6 + 0,02.' },
    { titre: 'Écriture', enonce: 'Écris le nombre : 3 unités et 14 centièmes.', reponse: '3,14.' },
  ],
  analyse: analyseBlocs,
  montageInitial: () => blocsDepart(0),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
