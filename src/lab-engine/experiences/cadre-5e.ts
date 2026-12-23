/**
 * SVT 5e, leçon 1 « Le cadre de vie ». Atelier : observer trois maquettes (quartier de ville,
 * village, forêt) avec une grille de huit critères, vivre un hivernage, aménager, dégrader, puis
 * améliorer un lieu. Les valeurs sont des exemples fixés pour l'exercice.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { CRITERES, NOMS_MOIS, NOM_ELEMENT, NOM_LIEU, POINTS_MAX, REGLES, cadreDepart, notesJustes, type Cadre, type Lieu } from '../models/cadre/modele';
import type { MesureCadre, ResultatCadre } from '../models/cadre/moteur';

type Etat = EtatSession<Cadre, ResultatCadre, MesureCadre>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCadre => !!d);
const pluies = (d: MesureCadre) => d.calendrier === 7 || d.calendrier === 8;

export const cadre5e: DefinitionExperience<Cadre, ResultatCadre, MesureCadre> = {
  id: 'cadre-de-vie-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'cadre-de-vie',
  modele: { id: 'cadre-de-vie', version: '1.0.0', documentation: 'docs/lab/modeles/cadre-de-vie.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L1',
  chapitreTitre: 'Leçon 1 · Le cadre de vie',
  chapitreUrl: '/bibliotheque/5e/svt/l1-le-cadre-de-vie',
  titre: 'Ville, village, forêt : observer et améliorer un cadre de vie',
  dureeMinutes: 55,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Qu’est-ce qui rend un lieu agréable et sain à habiter ? Comment nos aménagements et nos gestes le changent-ils au fil des mois ?',
  objectifs: ['Comparer un milieu urbain, un milieu rural et un milieu naturel.', 'Évaluer un cadre de vie avec une grille de critères mesurables.', 'Relier un aménagement ou une dégradation à ses effets.', 'Proposer des améliorations réalistes pour un quartier ou un village.'],
  competences: ['Observer avec une grille', 'Comparer des milieux', 'Relier une cause et une conséquence', 'Argumenter un choix d’aménagement'],
  prerequis: ['Composantes d’un milieu (6e).', 'Paysages urbain et rural.'],
  materiel: [
    { equipement: 'maquettes-cadre', quantite: 1, role: 'Trois maquettes : un quartier de ville, un village, une forêt.' },
    { equipement: 'grille-cadre', quantite: 1, role: 'Huit critères à noter : bon, moyen ou mauvais.' },
    { equipement: 'boite-amenagements', quantite: 1, role: 'Les aménagements et les dégradations à poser sur la maquette.' },
    { equipement: 'calendrier-cadre', quantite: 1, role: 'Il fait passer les mois, avec la pluie de chaque mois.' },
  ],
  securite: ['Sur le terrain : observe depuis la rue, accompagné, sans toucher aux ordures ni aux eaux usées.'],
  hypothese: { question: 'Quel lieu aura la meilleure note au départ ?', propositions: ['le quartier de ville', 'le village', 'la forêt'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les maquettes, la grille, la boîte d’aménagements et le calendrier.', aide: 'Dans la boîte à matériel ; lis la fiche de chaque objet dans les réglages.', fait: (s) => ['maquettes-cadre', 'grille-cadre', 'boite-amenagements', 'calendrier-cadre'].every((x) => s.vus.includes(x)) },
    { id: 'ville', titre: 'Observe le quartier', consigne: 'Dans la ville, touche les épingles et note au moins six critères avec la règle affichée.', aide: 'Compte les tas d’ordures sur la maquette ; lis le bruit, la distance de l’eau et le temps de trajet dans le panneau.', fait: (s) => notesJustes(s.montage, 'ville') >= 6 },
    { id: 'comparer', titre: 'Compare les trois milieux', consigne: 'Note aussi six critères dans le village et dans la forêt. Enregistre une mesure dans chacun des trois lieux.', aide: 'La grille complète, avec les trois colonnes, est dans l’onglet des mesures.', fait: (s) => (['village', 'foret'] as Lieu[]).every((l) => notesJustes(s.montage, l) >= 6) && (['ville', 'village', 'foret'] as Lieu[]).every((l) => toutes(s).some((d) => d.lieu === l)) },
    { id: 'hivernage', titre: 'Vis un hivernage', consigne: 'Dans la ville, sans rien aménager, va en août et enregistre l’état de la zone basse.', aide: 'Si le canal est déjà posé, touche « Recommencer ».', fait: (s) => toutes(s).some((d) => d.lieu === 'ville' && pluies(d) && !d.actifs.includes('canal') && d.valeurs.evacuation >= 40) },
    { id: 'canal', titre: 'Évacue l’eau', consigne: 'Recommence en mai, installe la collecte des ordures et le canal, puis retourne en août. Enregistre : la zone basse doit rester presque sèche.', aide: 'Un canal rempli d’ordures n’évacue plus : la collecte doit l’accompagner.', fait: (s) => toutes(s).some((d) => d.lieu === 'ville' && pluies(d) && d.actifs.includes('canal') && d.valeurs.evacuation < 10) },
    { id: 'degrader', titre: 'Dégrade la forêt', consigne: 'Dans la forêt, ajoute au moins une dégradation, laisse passer quatre mois et enregistre. Que deviennent les oiseaux ?', aide: 'Coupe de bois, dépôt d’ordures ou route : observe les arbres et compte les espèces.', fait: (s) => toutes(s).some((d) => d.lieu === 'foret' && d.mois >= 3 && d.valeurs.faune < 16 && ['coupe', 'depot', 'route'].some((x) => d.actifs.includes(x as never))) },
    { id: 'projet', titre: 'Ton projet', consigne: `Aménage la ville ou le village pour atteindre au moins 12 points sur ${POINTS_MAX}, puis enregistre.`, aide: 'Les jeunes arbres arrosés deviennent adultes en douze mois. Regarde quels critères restent « mauvais ».', fait: (s) => toutes(s).some((d) => d.lieu !== 'foret' && d.points >= 12 && d.actifs.length > 0) },
  ],
  questions: [
    { id: 'q1', question: 'Quel milieu a le plus d’espèces d’oiseaux au départ ?', type: 'choix', options: ['la ville', 'le village', 'la forêt'], correct: 2, explication: 'La forêt : 20 espèces, contre 10 au village et 5 en ville. Les arbres nourrissent et abritent les animaux.' },
    { id: 'q2', question: 'Pourquoi la zone basse du quartier est-elle inondée en août ?', type: 'choix', options: ['l’eau de pluie s’y rassemble et ne s’écoule pas', 'la mer monte', 'la borne-fontaine déborde'], correct: 0, explication: 'L’eau descend vers le point le plus bas ; sans canal, elle y reste. Des maisons construites là sont inondées.' },
    { id: 'q3', question: 'Un canal rempli d’ordures…', type: 'choix', options: ['évacue l’eau plus vite', 'n’évacue presque plus l’eau', 'nettoie l’eau'], correct: 1, explication: 'Les ordures bouchent le passage. Il faut le canal et la collecte des ordures.' },
    { id: 'q4', question: 'La collecte retire 2 tas par mois et les habitants en font 1. De combien le nombre de tas baisse-t-il en 3 mois ?', type: 'nombre', unite: 'tas', tolerance: 0, attendu: () => 3, explication: '2 − 1 = 1 tas de moins par mois, donc 3 en trois mois.' },
    { id: 'q5', question: 'La route goudronnée améliore-t-elle tous les critères ?', type: 'choix', options: ['oui, tous', 'non : elle raccourcit les trajets mais augmente le bruit', 'non, elle ne change rien'], correct: 1, explication: 'Un aménagement a souvent des effets contraires : on se soigne plus vite, mais il y a plus de bruit et moins d’animaux.' },
  ],
  conclusionAttendue: 'Le cadre de vie est l’ensemble des lieux où l’on vit et de ce qui les équipe. Il se juge avec des critères que l’on observe ou que l’on mesure : propreté, eau potable, évacuation des eaux, végétation, air, calme, école et santé, vie sauvage. La ville a des équipements mais souvent plus de bruit, d’ordures et d’inondations ; le village est plus calme, mais loin de l’eau et des soins ; le milieu naturel abrite beaucoup d’êtres vivants et se dégrade vite. Un aménagement bien choisi, entretenu par les habitants, améliore la vie de tous.',
  defis: [
    {
      id: 'trois',
      titre: 'Trois aménagements',
      enonce: 'Dans la ville, atteins 12 points avec trois aménagements au plus, sans aucune dégradation. Planter des arbres ne compte pas.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.lieu === 'ville' && x.points >= 12 && x.actifs.length <= 3 && !x.actifs.includes('depot') && !x.actifs.includes('coupe'));
        return d ? { ok: true, message: `Bravo : ${d.points} points avec ${d.actifs.length} aménagements. L’eau fait aussi vivre les arbres plantés.` } : { ok: false, message: 'Il faut une mesure en ville d’au moins 12 points, avec trois aménagements au plus. Pense aux arbres : il leur faut de l’eau et douze mois.' };
      },
    },
    {
      id: 'bouche',
      titre: 'Le canal bouché',
      enonce: 'Montre qu’un canal ne suffit pas : enregistre, en août ou en septembre, une ville avec un canal et plus de 40 % de la zone basse sous l’eau.',
      reussi: (s) => (toutes(s).some((d) => d.lieu === 'ville' && d.bouche && d.valeurs.evacuation > 40) ? { ok: true, message: 'Bravo : au moins six tas d’ordures bouchent le canal, et l’eau reste.' } : { ok: false, message: 'Il faut un canal, beaucoup d’ordures et la pluie d’août ou de septembre.' }),
    },
    {
      id: 'vert',
      titre: 'Un village vert',
      enonce: 'Atteins 30 arbres dans le village, puis enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.lieu === 'village' && x.valeurs.vegetation >= 30);
        return d ? { ok: true, message: `Bravo : ${d.valeurs.vegetation} arbres après ${d.mois} mois, et ${d.valeurs.faune} espèces d’oiseaux.` } : { ok: false, message: 'Il faut trois plantations, de l’eau pour les arroser et douze mois.' };
      },
    },
  ],
  limites: ['Lieux inventés : aucun quartier, village ou forêt réel n’est représenté.', 'Pluies, bruits, distances et nombres d’espèces : valeurs d’exemple, plausibles mais simplifiées.', 'Un arbre met en réalité plusieurs années à devenir adulte ; ici, douze mois.', 'Les huit critères comptent autant les uns que les autres ; dans la vie, les habitants décident de ce qui est le plus important.'],
  pistesLibres: ['Que devient le village après trois ans sans aucun aménagement ?', 'Une route dans la forêt : combien d’espèces d’oiseaux en moins ?', 'Peut-on atteindre 16 points au village ?'],
  exercicesComplementaires: [
    { titre: 'Lire la grille', enonce: 'Un quartier a 3 tas d’ordures et l’eau potable à 80 m. Quels niveaux donner ?', reponse: 'Propreté : moyen (entre 2 et 4 tas). Eau potable : bon (100 m au plus).' },
    { titre: 'Cause ou conséquence ?', enonce: 'Moustiques nombreux, eau stagnante, canal bouché : remets ces faits dans l’ordre.', reponse: 'Canal bouché, puis eau stagnante, puis moustiques nombreux.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Lieu', 'Mois', 'Aménagements', ...CRITERES.map((c) => REGLES[c].nom), 'Points'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), ...Array(12).fill('—')];
      return [String(m.n), NOM_LIEU[d.lieu].court, `${NOMS_MOIS[d.calendrier]}, année ${d.annee}`, d.actifs.map((x) => NOM_ELEMENT[x].nom.toLowerCase()).join(', ') || 'aucun', ...CRITERES.map((c) => `${d.valeurs[c]} ${REGLES[c].unite}`.trim()), `${d.points} / ${POINTS_MAX}`];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: (() => {
      const l = toutes(s);
      const d = l.at(-1);
      if (!d) return [];
      const bas = CRITERES.filter((c) => d.niveaux[c] === 'mauvais').map((c) => REGLES[c].nom.toLowerCase());
      const t = [`${NOM_LIEU[d.lieu].nom}, ${NOMS_MOIS[d.calendrier]} : ${d.points} points sur ${POINTS_MAX}. ${bas.length ? `À améliorer d’abord : ${bas.join(', ')}.` : 'Aucun critère n’est mauvais.'}`];
      const p = l.slice(0, -1).reverse().find((x) => x.lieu === d.lieu);
      if (p) t.push(`Depuis ta mesure précédente dans ce lieu : ${d.points - p.points >= 0 ? '+' : '−'}${Math.abs(d.points - p.points)} point(s).`);
      return t;
    })(),
  }),
  montageInitial: () => cadreDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
