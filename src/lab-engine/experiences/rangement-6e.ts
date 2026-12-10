/**
 * Mathématiques 6e, chapitre A4 « Rangement des nombres décimaux arithmétiques ».
 * Atelier : poser des nombres décimaux sur une droite graduée (avec une loupe au centième), puis les
 * ranger. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { bienPlacee, droiteDepart, type Droite } from '../models/droite/modele';
import type { MesureDroite, ResultatDroite } from '../models/droite/moteur';

type Etat = EtatSession<Droite, ResultatDroite, MesureDroite>;
const place = (s: Etat, ids: string[]) => ids.every((id) => s.montage.cartes.some((c) => c.id === id && bienPlacee(c)));
const lectures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureDroite => !!d);
const analyse = (s: Etat) => ({
  colonnes: ['n°', 'Lecture'],
  lignes: s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—']),
  axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
  series: [],
  interpretation: lectures(s)
    .filter((d) => d.ordre.length > 1)
    .map((d) => `Ordre lu sur la droite : ${d.texte.split('; de gauche à droite : ')[1] ?? ''}.`),
});
export const analyseDroite = analyse;
export const MATERIEL_DROITE = [
  { equipement: 'droite-graduee', quantite: 1, role: 'Règle graduée en unités, dixièmes et centièmes (loupe), avec un curseur.' },
  { equipement: 'cartes-nombres', quantite: 1, role: 'Cartes portant les nombres à placer.' },
];

export const rangement6e: DefinitionExperience<Droite, ResultatDroite, MesureDroite> = {
  id: 'rangement-decimaux-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'droite-graduee',
  modele: { id: 'droite-graduee', version: '1.0.0', documentation: 'docs/lab/modeles/droite-graduee.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A4',
  chapitreTitre: 'A4 · Rangement des nombres décimaux',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a4-rangement-des-nombres-decimaux-arithmetiques',
  titre: 'Ranger des décimaux sur une droite graduée',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: '1,5 ou 1,45 : lequel est le plus grand, alors que 45 est plus grand que 5 ?',
  objectifs: ['Placer un nombre décimal sur une droite graduée au dixième et au centième.', 'Comparer et ranger des nombres décimaux.', 'Intercaler un nombre entre deux décimaux.'],
  competences: ['Repérer un nombre sur une droite', 'Comparer des décimaux', 'Ranger dans l’ordre croissant'],
  prerequis: ['Nombres décimaux (A1)'],
  materiel: MATERIEL_DROITE,
  securite: [],
  hypothese: { question: 'Le plus grand des deux nombres 1,5 et 1,45 est…', propositions: ['1,45', '1,5', 'ils sont égaux'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la droite graduée et les cartes pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['droite-graduee', 'cartes-nombres'].every((x) => s.vus.includes(x)) },
    { id: 'dixiemes', titre: 'Place les dixièmes', consigne: 'Place les cartes E (2,1) et A (1,5) : choisis la carte, amène le curseur, puis « Poser au curseur ».', aide: 'Sans loupe, le curseur avance d’un dixième.', fait: (s) => place(s, ['E', 'A']) },
    { id: 'loupe', titre: 'Place les centièmes', consigne: 'Active la loupe et place B (1,05), C (1,45) et D (0,95).', aide: 'Avec la loupe, le curseur avance d’un centième.', fait: (s) => place(s, ['B', 'C', 'D']) },
    { id: 'ranger', titre: 'Range et note', consigne: 'Toutes les cartes sont posées : enregistre l’ordre lu de gauche à droite.', aide: 'Bouton « Enregistrer la mesure ».', fait: (s) => lectures(s).some((d) => d.bien === d.total && d.ordre.length === d.total) },
  ],
  questions: [
    { id: 'grand', question: 'Le plus grand nombre des cartes est…', type: 'choix', options: ['1,5', '2,1', '1,45', '1,05'], correct: 1, explication: 'C’est la carte la plus à droite.' },
    { id: 'compare', question: 'Compare 1,5 et 1,45.', type: 'choix', options: ['1,5 < 1,45', '1,5 > 1,45', '1,5 = 1,45'], correct: 1, explication: '1,5 = 1,50 et 50 centièmes > 45 centièmes.' },
    { id: 'ecart', question: 'Combien de centièmes séparent 1,45 et 1,5 ?', type: 'nombre', unite: 'centièmes', tolerance: 0, attendu: () => 5, explication: 'Avec la loupe, on compte 5 petites graduations.' },
  ],
  conclusionAttendue: 'Sur une droite graduée, les nombres sont rangés dans l’ordre croissant de gauche à droite. Pour comparer deux décimaux, on compare d’abord les parties entières, puis les dixièmes, puis les centièmes (on peut écrire 1,5 = 1,50). Ordre : 0,95 < 1,05 < 1,45 < 1,5 < 2,1.',
  defis: [
    {
      id: 'intercaler',
      titre: 'Entre 1,4 et 1,5',
      enonce: 'Place le curseur sur un nombre strictement compris entre 1,4 et 1,5, puis enregistre.',
      reussi: (s) => {
        const l = lectures(s).find((d) => d.curseur > 140 && d.curseur < 150);
        return l ? { ok: true, message: `Bravo : 1,4 < ${l.texte.split(' ')[2]} < 1,5. Il y a 9 centièmes entre les deux, et bien plus de nombres encore.` } : { ok: false, message: 'Le curseur doit être strictement entre 1,4 et 1,5 (utilise la loupe).' };
      },
    },
    {
      id: 'entier-proche',
      titre: 'L’entier le plus proche',
      enonce: 'Quel entier est le plus proche de 1,45 ? Place le curseur dessus et enregistre.',
      reussi: (s) => (lectures(s).some((d) => d.curseur === 100) ? { ok: true, message: 'Bravo : 1,45 est à 0,45 de 1 et à 0,55 de 2.' } : { ok: false, message: 'Pas encore : compare la distance de 1,45 à 1 et à 2.' }),
    },
  ],
  limites: ['Droite de 0 à 3, graduée au centième au plus.', 'Les nombres ont au plus deux chiffres après la virgule.'],
  pistesLibres: ['Range les cartes dans l’ordre décroissant.', 'Trouve trois nombres entre 0,95 et 1,05.'],
  exercicesComplementaires: [
    { titre: 'Ranger', enonce: 'Range dans l’ordre croissant : 3,4 ; 3,04 ; 3,40 ; 3,14.', reponse: '3,04 < 3,14 < 3,4 = 3,40.' },
    { titre: 'Encadrer', enonce: 'Encadre 7,38 par deux entiers consécutifs.', reponse: '7 < 7,38 < 8.' },
  ],
  analyse,
  montageInitial: () =>
    droiteDepart(0, 300, [
      ['A', 150],
      ['B', 105],
      ['C', 145],
      ['D', 95],
      ['E', 210],
    ]),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
