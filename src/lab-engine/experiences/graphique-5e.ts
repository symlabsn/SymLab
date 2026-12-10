/**
 * Mathématiques 5e, chapitre A6 « Représentation graphique d'un tableau de correspondance ».
 * Atelier : mesurer une plaque carrée de côté variable, remplir le tableau côté → aire et côté →
 * périmètre, choisir l'unité des ordonnées, placer soi-même les points et comparer les deux
 * graphiques (points alignés avec l'origine ou non). Le modèle vérifie les points, il ne les place pas.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { graphiqueDepart, juste, type Grandeur, type Graphique } from '../models/graphique/modele';
import type { MesureGraphique, ResultatGraphique } from '../models/graphique/moteur';

type Etat = EtatSession<Graphique, ResultatGraphique, MesureGraphique>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureGraphique => !!d);
const COTES = [1, 2, 3, 4, 5];
const traces = (g: Graphique, gr: Grandeur, xs = COTES) => xs.every((x) => g.points[gr].some((p) => p.x === x && juste(gr, p)));
const fr = (x: number) => String(x).replace('.', ',');

export const graphique5e: DefinitionExperience<Graphique, ResultatGraphique, MesureGraphique> = {
  id: 'graphique-carre-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'tableau-graphique',
  modele: { id: 'tableau-graphique', version: '1.0.0', documentation: 'docs/lab/modeles/tableau-graphique.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A6',
  chapitreTitre: 'A6 · Représentation graphique d’un tableau de correspondance',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a6-representation-graphique-d-un-tableau-de-correspondance',
  titre: 'Du tableau au graphique : le carré qui grandit',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Quand le côté d’un carré augmente, son aire et son périmètre augmentent-ils de la même façon ? Comment le voir sur un graphique ?',
  objectifs: ['Remplir un tableau de correspondance à partir de mesures.', 'Choisir des unités adaptées sur les axes d’un repère orthogonal.', 'Placer les points d’un tableau dans un repère.', 'Reconnaître sur un graphique une situation de proportionnalité.'],
  competences: ['Construire un tableau de correspondance', 'Choisir les unités d’un repère', 'Placer des points', 'Interpréter un graphique'],
  prerequis: ['Repère du plan (6e).', 'Périmètre et aire du carré (6e).', 'Proportionnalité (A4).'],
  materiel: [
    { equipement: 'plaque-carree', quantite: 1, role: 'La plaque dont on règle le côté et que l’on mesure.' },
    { equipement: 'repere-gradue', quantite: 1, role: 'Le repère où l’on place les points du tableau.' },
  ],
  securite: [],
  hypothese: { question: 'Si le côté double, l’aire…', propositions: ['double aussi', 'est multipliée par 4', 'ne change pas'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la plaque et le repère pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['plaque-carree', 'repere-gradue'].every((x) => s.vus.includes(x)) },
    { id: 'tableau', titre: 'Remplis le tableau', consigne: 'Règle le côté à 1, 2, 3, 4 puis 5 cm et enregistre une mesure à chaque fois.', aide: 'Les boutons « Côté + 0,5 » changent le côté.', fait: (s) => COTES.every((c) => toutes(s).some((d) => d.cote === c)) },
    { id: 'aire', titre: 'Le graphique de l’aire', consigne: 'Choisis la valeur d’un carreau vertical pour que 25 cm² tienne, puis place les cinq points côté → aire.', aide: 'L’axe vertical a 10 carreaux.', fait: (s) => traces(s.montage, 'aire') },
    { id: 'perimetre', titre: 'Le graphique du périmètre', consigne: 'Passe au graphique du périmètre et place les cinq points côté → périmètre.', aide: 'Les points de l’aire restent affichés, plus pâles.', fait: (s) => traces(s.montage, 'perimetre') },
    { id: 'comparer', titre: 'Compare', consigne: 'Enregistre une mesure avec les deux graphiques tracés et lis l’analyse.', aide: 'Les points sont-ils alignés avec l’origine ?', fait: (s) => toutes(s).some((d) => d.alignes.aire === false && d.alignes.perimetre === true) },
  ],
  questions: [
    { id: 'q1', question: 'Quelle est l’aire d’un carré de côté 3 cm, en cm² ?', type: 'nombre', unite: 'cm²', tolerance: 0, attendu: () => 9, explication: '3 × 3 = 9.' },
    { id: 'q2', question: 'Quelle valeur, au minimum parmi 1, 2, 5 et 10, doit avoir un carreau vertical pour placer (5 ; 25) avec 10 carreaux ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 5, explication: '10 carreaux × 2 = 20 < 25 ; 10 × 5 = 50 ≥ 25.' },
    { id: 'q3', question: 'Quel graphique montre une situation de proportionnalité ?', type: 'choix', options: ['celui de l’aire', 'celui du périmètre', 'aucun'], correct: 1, explication: 'Les points du périmètre sont alignés avec l’origine (périmètre = 4 × côté) ; ceux de l’aire forment une courbe.' },
    { id: 'q4', question: 'Sur le graphique du périmètre, quelle ordonnée correspond à l’abscisse 4 ?', type: 'nombre', unite: 'cm', tolerance: 0, attendu: () => 16, explication: '4 × 4 = 16 cm.' },
  ],
  conclusionAttendue: 'Chaque colonne d’un tableau de correspondance donne un point : la première valeur en abscisse, la seconde en ordonnée. On choisit des unités adaptées sur chaque axe (repère orthogonal) pour que tous les points tiennent. Le périmètre du carré est proportionnel à son côté : ses points sont alignés avec l’origine. L’aire ne l’est pas : quand le côté double, l’aire est multipliée par 4, et les points forment une courbe.',
  defis: [
    {
      id: 'demi',
      titre: 'Un point entre deux',
      enonce: 'Sur le graphique de l’aire, place le point d’abscisse 3,5, puis enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.points.aire.some((p) => p.x === 3.5 && p.juste)) ? { ok: true, message: 'Bravo : (3,5 ; 12,25), car 3,5 × 3,5 = 12,25.' } : { ok: false, message: 'Il faut le point juste d’abscisse 3,5 sur le graphique de l’aire, enregistré.' }),
    },
    {
      id: 'six',
      titre: 'Le plus grand carré',
      enonce: 'Place le point de l’aire pour un côté de 6 cm, en choisissant une unité qui convient, puis enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.points.aire.some((p) => p.x === 6 && p.juste));
        return d ? { ok: true, message: `Bravo : (6 ; 36), avec un carreau de ${fr(d.pasY)} cm².` } : { ok: false, message: 'Il faut le point juste (6 ; …) sur le graphique de l’aire, enregistré.' };
      },
    },
  ],
  limites: ['Côtés de 0,5 à 6 cm par pas de 0,5 ; abscisses de 0 à 6.', 'Les points se placent par leurs coordonnées ; ils ne sont pas reliés automatiquement.', 'Entre deux points placés, le graphique ne donne pas de valeur exacte.'],
  pistesLibres: ['Place les points de l’aire pour 0,5, 1,5 et 2,5 cm.', 'Avec quel carreau vertical le graphique du périmètre est-il le plus lisible ?'],
  exercicesComplementaires: [
    { titre: 'Choisir une unité', enonce: 'Les ordonnées d’un tableau vont de 0 à 450. Avec 10 carreaux, quelle valeur donner à un carreau ?', reponse: '50 (10 × 50 = 500 ≥ 450).' },
    { titre: 'Lire un graphique', enonce: 'Un graphique de périmètre passe par (2 ; 8). Est-ce un carré ?', reponse: 'Oui c’est compatible : 4 × 2 = 8.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Côté (cm)', 'Périmètre (cm)', 'Aire (cm²)', 'Points justes aire', 'Points justes périmètre'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
      return [String(m.n), fr(d.cote), fr(d.perimetre), fr(d.aire), String(d.points.aire.filter((p) => p.juste).length), String(d.points.perimetre.filter((p) => p.juste).length)];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: (() => {
      const d = toutes(s).at(-1);
      if (!d) return [];
      const t = (gr: Grandeur, nom: string) => (d.alignes[gr] === null ? `${nom} : place au moins trois points justes.` : d.alignes[gr] ? `${nom} : les points justes sont alignés avec l’origine, c’est une situation de proportionnalité.` : `${nom} : les points justes ne sont pas alignés avec l’origine, ce n’est pas une situation de proportionnalité.`);
      return [t('perimetre', 'Périmètre'), t('aire', 'Aire')];
    })(),
  }),
  montageInitial: () => graphiqueDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
