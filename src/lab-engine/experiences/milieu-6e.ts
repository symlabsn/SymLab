/**
 * SVT 6e, leçon L1 « Les composantes de l'environnement ».
 * Atelier : inventaire d'un coin d'école (cour, ombre du baobab, mare) ; classer les éléments
 * (vivant, non vivant naturel, fabriqué par l'Homme) et comparer les conditions du milieu
 * (température, humidité, éclairement) d'une station à l'autre. Lectures simulées (ordres de
 * grandeur). Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { CONDITIONS, NOM_STATION, milieuDepart, texteLux, type Milieu, type Station } from '../models/milieu/modele';
import type { MesureMilieu, ResultatMilieu } from '../models/milieu/moteur';

type Etat = EtatSession<Milieu, ResultatMilieu, MesureMilieu>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureMilieu => !!d);
const complete = (d: MesureMilieu) => d.temperature !== null && d.humidite !== null && d.eclairement !== null;
const station = (s: Etat, st: Station, f: (d: MesureMilieu) => boolean) => toutes(s).some((d) => d.station === st && f(d));

export const milieu6e: DefinitionExperience<Milieu, ResultatMilieu, MesureMilieu> = {
  id: 'inventaire-milieu-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'inventaire-milieu',
  modele: { id: 'inventaire-milieu', version: '1.0.0', documentation: 'docs/lab/modeles/inventaire-milieu.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L1',
  chapitreTitre: 'L1 · Les composantes de l’environnement',
  chapitreUrl: '/bibliotheque/6e/svt/l1-les-composantes-de-l-environnement',
  titre: 'Inventaire d’un coin d’école',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Qu’y a-t-il dans l’environnement de l’école, et les conditions sont-elles les mêmes partout ?',
  objectifs: ['Identifier les composantes vivantes et non vivantes d’un milieu.', 'Classer selon un critère.', 'Mesurer et comparer des conditions du milieu (température, humidité, lumière).'],
  competences: ['Observer', 'Classer selon un critère', 'Mesurer avec un instrument', 'Comparer des résultats'],
  prerequis: ['Décrire ce que l’on voit autour de soi'],
  materiel: [
    { equipement: 'quadrat', quantite: 1, role: 'Cadre qui délimite la station étudiée.' },
    { equipement: 'thermometre-air', quantite: 1, role: 'Mesure la température de l’air.' },
    { equipement: 'hygrometre', quantite: 1, role: 'Mesure l’humidité de l’air.' },
    { equipement: 'luxmetre', quantite: 1, role: 'Mesure l’éclairement (la quantité de lumière).' },
  ],
  securite: ['Dehors, on ne touche pas un animal dangereux (scorpion, serpent) ni une plante inconnue.', 'On ramasse les déchets avec des gants, puis on se lave les mains.', 'On ne détruit pas le milieu : on observe et on remet en place.'],
  hypothese: { question: 'Il fait plus frais et plus humide…', propositions: ['au soleil, dans la cour', 'à l’ombre du baobab ou près de la mare', 'partout pareil'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le cadre et les trois instruments pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['quadrat', 'thermometre-air', 'hygrometre', 'luxmetre'].every((x) => s.vus.includes(x)) },
    { id: 'inventaire', titre: 'Inventaire de la cour', consigne: 'Dans la cour ensoleillée, classe chaque élément trouvé (Réglages), pose les trois instruments et enregistre.', aide: 'Un être vivant naît, se nourrit, respire, grandit, se reproduit et meurt.', fait: (s) => station(s, 'soleil', (d) => d.inventaireComplet && complete(d)) },
    { id: 'ombre', titre: 'À l’ombre du baobab', consigne: 'Va à l’ombre du baobab, classe tout et enregistre avec les trois instruments.', aide: 'Les instruments te suivent d’une station à l’autre.', fait: (s) => station(s, 'ombre', (d) => d.inventaireComplet && complete(d)) },
    { id: 'mare', titre: 'Au bord de la mare', consigne: 'Même travail au bord de la mare.', aide: 'Les têtards sont des jeunes grenouilles.', fait: (s) => station(s, 'mare', (d) => d.inventaireComplet && complete(d)) },
  ],
  questions: [
    { id: 'chaud', question: 'Où fait-il le plus chaud ?', type: 'choix', options: ['cour ensoleillée', 'ombre du baobab', 'bord de la mare'], correct: 0, explication: `Au soleil : ${CONDITIONS.soleil.temperature} °C dans la simulation, contre ${CONDITIONS.ombre.temperature} °C à l’ombre.` },
    { id: 'humide', question: 'Où l’air est-il le plus humide ?', type: 'choix', options: ['cour ensoleillée', 'ombre du baobab', 'bord de la mare'], correct: 2, explication: 'Près de l’eau, l’air est plus humide.' },
    { id: 'vivants', question: 'Combien d’êtres vivants as-tu trouvés au bord de la mare ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 3, explication: 'Les têtards, le nénuphar et la grenouille.' },
    { id: 'eau', question: 'L’eau de la mare est…', type: 'choix', options: ['un être vivant', 'un élément non vivant naturel', 'un objet fabriqué'], correct: 1, explication: 'Elle est indispensable à la vie, mais elle ne naît pas, ne se nourrit pas et ne se reproduit pas.' },
  ],
  conclusionAttendue: 'L’environnement de l’école comprend des composantes vivantes (animaux, végétaux, champignons) et des composantes non vivantes, naturelles (eau, sable, pierre, air, lumière) ou fabriquées par l’Homme (mur, banc, déchets). Les conditions du milieu changent d’un endroit à l’autre : il fait plus chaud et plus clair au soleil, plus frais à l’ombre, plus humide près de l’eau.',
  defis: [
    {
      id: 'escargots',
      titre: 'Où élever des escargots ?',
      enonce: 'Les escargots aiment la fraîcheur et l’humidité. Enregistre la température et l’humidité de la station la plus fraîche et la plus humide.',
      reussi: (s) => (station(s, 'mare', (d) => d.temperature !== null && d.humidite !== null) ? { ok: true, message: `Bravo : au bord de la mare (${CONDITIONS.mare.temperature} °C, ${CONDITIONS.mare.humidite} %).` } : { ok: false, message: 'Pose le thermomètre et l’hygromètre, compare les stations, enregistre la meilleure.' }),
    },
    {
      id: 'nettoyage',
      titre: 'Opération propreté',
      enonce: 'Ramasse tous les déchets de la cour et du bord de la mare (classe-les d’abord), puis enregistre une mesure dans chacune de ces deux stations.',
      reussi: (s) => (station(s, 'soleil', (d) => d.dechets === 1) && station(s, 'mare', (d) => d.dechets === 0) ? { ok: true, message: 'Bravo : la cour et la mare sont propres (le mur, lui, reste !).' } : { ok: false, message: 'Il reste des déchets, ou une mesure manque. Le mur est fabriqué par l’Homme mais ce n’est pas un déchet.' }),
    },
  ],
  limites: ['Milieu fictif à trois stations ; les lectures des instruments sont des ordres de grandeur simulés (après-midi de saison sèche), pas des mesures réelles.', 'Les éléments sont fixés à l’avance ; dans la réalité, on en trouve bien d’autres.'],
  pistesLibres: ['Classe les êtres vivants trouvés selon un autre critère : animal ou végétal ?', 'Compare l’éclairement à l’ombre et au soleil : combien de fois plus de lumière ?'],
  exercicesComplementaires: [
    { titre: 'Classer', enonce: 'Classe : un manguier, une canette, le vent, une chèvre, une roche.', reponse: 'Vivants : manguier, chèvre. Non vivants naturels : vent, roche. Fabriqué : canette.' },
    { titre: 'Mesurer', enonce: 'Quel instrument mesure l’humidité de l’air ?', reponse: 'L’hygromètre.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Station', 'T (°C)', 'Humidité (%)', 'Éclairement', 'Vivants', 'Non vivants', 'Déchets'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—', '—'];
      return [String(m.n), NOM_STATION[d.station], d.temperature === null ? '—' : String(d.temperature), d.humidite === null ? '—' : String(d.humidite), d.eclairement === null ? '—' : texteLux(d.eclairement), String(d.vivants), String(d.nonVivants), String(d.dechets)];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => d.texte + '.'),
  }),
  montageInitial: () => milieuDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
