/**
 * Mathématiques 6e, chapitre A9 « Nombres décimaux relatifs ».
 * Atelier : placer des nombres positifs et négatifs sur une droite graduée, comparer, opposés.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { bienPlacee, droiteDepart, type Droite } from '../models/droite/modele';
import type { MesureDroite, ResultatDroite } from '../models/droite/moteur';
import { MATERIEL_DROITE, analyseDroite } from './rangement-6e';

type Etat = EtatSession<Droite, ResultatDroite, MesureDroite>;
const place = (s: Etat, ids: string[]) => ids.every((id) => s.montage.cartes.some((c) => c.id === id && bienPlacee(c)));
const lectures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureDroite => !!d);

export const relatifs6e: DefinitionExperience<Droite, ResultatDroite, MesureDroite> = {
  id: 'relatifs-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'droite-graduee',
  modele: { id: 'droite-graduee', version: '1.0.0', documentation: 'docs/lab/modeles/droite-graduee.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A9',
  chapitreTitre: 'A9 · Nombres décimaux relatifs',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a9-nombres-decimaux-relatifs',
  titre: 'Nombres relatifs sur la droite graduée',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Où placer −2,5 sur une droite graduée, et −4 est-il plus petit ou plus grand que −0,5 ?',
  objectifs: ['Placer des nombres relatifs sur une droite graduée.', 'Comparer deux nombres relatifs.', 'Reconnaître deux nombres opposés et la distance à zéro.'],
  competences: ['Repérer un relatif', 'Comparer des relatifs', 'Utiliser l’opposé'],
  prerequis: ['Rangement des décimaux (A4)'],
  materiel: MATERIEL_DROITE,
  securite: [],
  hypothese: { question: 'Le plus petit de −4 et −0,5 est…', propositions: ['−0,5', '−4', 'aucun, ils sont égaux'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la droite graduée et les cartes pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['droite-graduee', 'cartes-nombres'].every((x) => s.vus.includes(x)) },
    { id: 'positifs', titre: 'Place les positifs', consigne: 'Place B (1,5) et D (3), à droite de zéro.', aide: 'Choisis la carte, amène le curseur, « Poser au curseur ».', fait: (s) => place(s, ['B', 'D']) },
    { id: 'negatifs', titre: 'Place les négatifs', consigne: 'Place A (−2,5), C (−0,5) et E (−4), à gauche de zéro.', aide: '−2,5 est à 2,5 unités de zéro, du côté gauche.', fait: (s) => place(s, ['A', 'C', 'E']) },
    { id: 'ranger', titre: 'Range et note', consigne: 'Enregistre l’ordre lu de gauche à droite.', aide: 'Bouton « Enregistrer la mesure ».', fait: (s) => lectures(s).some((d) => d.bien === d.total && d.ordre.length === d.total) },
  ],
  questions: [
    { id: 'petit', question: 'Le plus petit nombre des cartes est…', type: 'choix', options: ['−0,5', '−4', '−2,5', '1,5'], correct: 1, explication: 'C’est la carte la plus à gauche.' },
    { id: 'distance', question: 'Quelle est la distance à zéro de −2,5 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2.5, explication: 'On compte 2,5 unités entre −2,5 et 0.' },
    { id: 'compare', question: 'Compare −4 et −0,5.', type: 'choix', options: ['−4 < −0,5', '−4 > −0,5'], correct: 0, explication: '−4 est plus à gauche : il est plus petit, même si 4 > 0,5.' },
  ],
  conclusionAttendue: 'Les nombres négatifs se placent à gauche de zéro, les positifs à droite. Sur la droite, un nombre est plus petit qu’un autre s’il est plus à gauche : −4 < −2,5 < −0,5 < 1,5 < 3. Deux nombres opposés (comme −2,5 et 2,5) sont à la même distance de zéro, de part et d’autre.',
  defis: [
    {
      id: 'oppose',
      titre: 'L’opposé de −2,5',
      enonce: 'Place le curseur sur l’opposé de −2,5, puis enregistre.',
      reussi: (s) => (lectures(s).some((d) => d.curseur === 250) ? { ok: true, message: 'Bravo : l’opposé de −2,5 est 2,5, à la même distance de zéro.' } : { ok: false, message: 'Pas encore : l’opposé est de l’autre côté de zéro, à la même distance.' }),
    },
    {
      id: 'entre',
      titre: 'Entre −1 et −0,5',
      enonce: 'Place le curseur sur un nombre strictement compris entre −1 et −0,5, puis enregistre.',
      reussi: (s) => (lectures(s).some((d) => d.curseur > -100 && d.curseur < -50) ? { ok: true, message: 'Bravo : par exemple −0,7 est entre −1 et −0,5.' } : { ok: false, message: 'Le curseur doit être strictement entre −1 et −0,5.' }),
    },
  ],
  limites: ['Droite de −5 à 5, graduée au centième au plus.', 'Les opérations sur les relatifs ne sont pas traitées ici (programme de 5e).'],
  pistesLibres: ['Place l’opposé de chaque carte.', 'Quel nombre est à égale distance de −4 et de 3 ?'],
  exercicesComplementaires: [
    { titre: 'Températures (fictives)', enonce: 'Il fait −3 °C le matin et 4 °C l’après-midi. Quelle température est la plus basse ?', reponse: '−3 °C.' },
    { titre: 'Ranger', enonce: 'Range dans l’ordre croissant : 2 ; −1,5 ; 0 ; −3.', reponse: '−3 < −1,5 < 0 < 2.' },
  ],
  analyse: analyseDroite,
  montageInitial: () =>
    droiteDepart(-500, 500, [
      ['A', -250],
      ['B', 150],
      ['C', -50],
      ['D', 300],
      ['E', -400],
    ]),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
