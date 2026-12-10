/**
 * Mathématiques 6e, chapitre A10 « Repérage sur la droite et le plan ».
 * Atelier : placer des points dans un repère du plan par leurs coordonnées, lire les coordonnées
 * d'un point donné. (La droite graduée est travaillée dans l'atelier des nombres relatifs, A9.)
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { MYSTERE, repereDepart, texteCoord, type Repere } from '../models/repere/modele';
import type { MesureRepere, ResultatRepere } from '../models/repere/moteur';

type Etat = EtatSession<Repere, ResultatRepere, MesureRepere>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureRepere => !!d && d.x !== null);
const a = (s: Etat, nom: string, x: number, y: number) => toutes(s).some((d) => d.nom === nom && d.x === x && d.y === y);

export const repere6e: DefinitionExperience<Repere, ResultatRepere, MesureRepere> = {
  id: 'repere-plan-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'repere-plan',
  modele: { id: 'repere-plan', version: '1.0.0', documentation: 'docs/lab/modeles/repere-plan.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A10',
  chapitreTitre: 'A10 · Repérage sur la droite et le plan',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a10-reperage-sur-la-droite-et-le-plan',
  titre: 'Placer des points dans un repère',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment dire exactement où se trouve un point du plan avec seulement deux nombres ?',
  objectifs: ['Connaître le vocabulaire du repère : origine, axes, abscisse, ordonnée.', 'Placer un point de coordonnées données.', 'Lire les coordonnées d’un point.'],
  competences: ['Placer un point', 'Lire des coordonnées', 'Utiliser les nombres relatifs'],
  prerequis: ['Nombres relatifs (A9)', 'Droites perpendiculaires (G3)'],
  materiel: [
    { equipement: 'repere-plan', quantite: 1, role: 'Deux axes gradués perpendiculaires, de −6 à 6, et un quadrillage.' },
    { equipement: 'epingles', quantite: 1, role: 'Des épingles nommées A, B, C… pour marquer les points.' },
  ],
  securite: [],
  hypothese: { question: 'Dans A(3 ; 2), le premier nombre se lit…', propositions: ['sur l’axe horizontal', 'sur l’axe vertical', 'n’importe où'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le repère et les épingles pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['repere-plan', 'epingles'].every((x) => s.vus.includes(x)) },
    { id: 'positifs', titre: 'Place A(3 ; 2) et B(−4 ; 1)', consigne: 'Choisis « Point A », place-le en touchant le quadrillage (ou par ses coordonnées dans les réglages), enregistre. Même chose pour B.', aide: 'Abscisse d’abord : avance de 3 vers la droite ; puis ordonnée : monte de 2.', fait: (s) => a(s, 'A', 3, 2) && a(s, 'B', -4, 1) },
    { id: 'negatifs', titre: 'Place C(−2 ; −3)', consigne: 'Choisis « Point C », place-le et enregistre.', aide: 'Deux nombres négatifs : à gauche, puis en bas.', fait: (s) => a(s, 'C', -2, -3) },
    { id: 'axe', titre: 'Place D(0 ; 4)', consigne: 'Choisis « Point D », place-le et enregistre. Où se trouve-t-il ?', aide: 'Abscisse 0 : on ne bouge pas à droite ni à gauche.', fait: (s) => a(s, 'D', 0, 4) },
  ],
  questions: [
    { id: 'ex', question: 'Quelle est l’abscisse du point mystère E ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => MYSTERE.x, explication: `On descend de E jusqu’à l’axe horizontal : ${texteCoord('E', MYSTERE)}.` },
    { id: 'ey', question: 'Quelle est l’ordonnée du point mystère E ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => MYSTERE.y, explication: 'On va de E jusqu’à l’axe vertical : −2, car E est en dessous de l’axe des abscisses.' },
    { id: 'axe', question: 'Un point d’abscisse 0 est toujours…', type: 'choix', options: ['sur l’axe des abscisses', 'sur l’axe des ordonnées', 'à l’origine'], correct: 1, explication: 'Abscisse 0 : le point est sur l’axe vertical, celui des ordonnées (comme D).' },
  ],
  conclusionAttendue: 'Dans un repère du plan, un point est repéré par un couple de nombres relatifs, ses coordonnées : d’abord l’abscisse, lue sur l’axe horizontal, puis l’ordonnée, lue sur l’axe vertical. On écrit A(3 ; 2). L’origine O a pour coordonnées (0 ; 0) ; un point d’abscisse 0 est sur l’axe des ordonnées, un point d’ordonnée 0 sur l’axe des abscisses.',
  defis: [
    {
      id: 'rectangle',
      titre: 'Le quatrième sommet',
      enonce: 'A(3 ; 2), B(−4 ; 2) et C(−4 ; −3) sont trois sommets d’un rectangle ABCD. Place D et enregistre-le.',
      reussi: (s) => (a(s, 'D', 3, -3) ? { ok: true, message: 'Bravo : D(3 ; −3), même abscisse que A, même ordonnée que C.' } : { ok: false, message: 'Place les points pour t’aider, puis enregistre D au bon endroit.' }),
    },
    {
      id: 'symetrique',
      titre: 'Symétrique par rapport à l’axe des ordonnées',
      enonce: 'Place F, le symétrique du point mystère E par rapport à l’axe des ordonnées, et enregistre-le.',
      reussi: (s) => (a(s, 'F', -MYSTERE.x, MYSTERE.y) ? { ok: true, message: `Bravo : F(${-MYSTERE.x} ; ${MYSTERE.y}) ; l’abscisse change de signe, l’ordonnée reste la même.`.replace(/-/g, '−') } : { ok: false, message: 'Le symétrique est de l’autre côté de l’axe vertical, à la même distance.' }),
    },
  ],
  limites: ['Repère orthonormé gradué de −6 à 6 ; les points se placent au demi-carreau près.', 'Le repérage sur une droite graduée se travaille dans l’atelier « Nombres relatifs » (A9).'],
  pistesLibres: ['Place quatre points qui forment un carré.', 'Où sont tous les points d’ordonnée 2 ?'],
  exercicesComplementaires: [
    { titre: 'Lire', enonce: 'Dans un repère, M est à 4 carreaux à gauche de l’origine et 1 carreau au-dessus. Ses coordonnées ?', reponse: 'M(−4 ; 1).' },
    { titre: 'Distance sur une droite graduée', enonce: 'A(−2) et B(3) sur une droite graduée : AB = ?', reponse: '3 − (−2) = 5 unités.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Point', 'Abscisse', 'Ordonnée', 'Position'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d || d.x === null) return [String(m.n), d?.nom ?? '—', '—', '—', 'non placé'];
      return [String(m.n), d.nom, String(d.x).replace('.', ',').replace('-', '−'), String(d.y).replace('.', ',').replace('-', '−'), d.texte.split(', ').slice(1).join(', ')];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => d.texte + '.'),
  }),
  montageInitial: () => repereDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
