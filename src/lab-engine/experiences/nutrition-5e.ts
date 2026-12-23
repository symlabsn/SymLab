/**
 * SVT 5e, leçon 4 « Les besoins de l'organisme et les conséquences d'une mauvaise alimentation ».
 * Atelier : tester des aliments, composer les repas d'un personnage fictif, suivre les effets d'un
 * manque ou d'un excès. Aucun diagnostic individuel. Contenu original SymLab, à relire par un
 * professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { INFO_EFFET, INFO_PERSONNE, JAUGES, NOM_REPAS, NOM_STADE, completJuste, depart, famillesDe, type Effet, type Echantillon, type Nutrition } from '../models/nutrition/modele';
import type { MesureNutrition, ResultatNutrition } from '../models/nutrition/moteur';

type Etat = EtatSession<Nutrition, ResultatNutrition, MesureNutrition>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureNutrition => !!d);
const menus = (s: Etat) => mesures(s).filter((d) => d.poste === 'table');
const testes = (s: Etat, ...l: Echantillon[]) => l.every((e) => completJuste(s.montage, e));
const vus = (s: Etat, ...l: Effet[]) => l.every((e) => s.montage.suivis.includes(e) && s.montage.corriges.includes(e));
const portions = (d: MesureNutrition, a: string) => Object.values(d.journee).reduce((t, p) => t + ((p as Record<string, number>)[a] ?? 0), 0);
const kj = (v: number) => v.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');

export const nutrition5e: DefinitionExperience<Nutrition, ResultatNutrition, MesureNutrition> = {
  id: 'besoins-organisme-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'nutrition',
  modele: { id: 'nutrition', version: '1.0.0', documentation: 'docs/lab/modeles/nutrition.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L4',
  chapitreTitre: 'Leçon 4 · Les besoins de l’organisme',
  chapitreUrl: '/bibliotheque/5e/svt/l4-les-besoins-de-l-organisme-et-les-consequences-d-une-mauvaise-alimentation',
  titre: 'Bien manger : tester, composer, comprendre',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Que contiennent nos aliments, combien en faut-il pour une journée, et que se passe-t-il dans le corps quand un nutriment manque ou dépasse ?',
  objectifs: ['Mettre en évidence l’amidon, les sucres réducteurs, les protides, les lipides et les chlorures.', 'Calculer et comparer l’énergie de repas.', 'Composer une ration équilibrée adaptée à l’âge et à l’activité.', 'Relier un manque ou un excès à ses conséquences et proposer un changement d’alimentation.'],
  competences: ['Suivre un protocole avec témoin', 'Lire un tableau nutritionnel', 'Comparer un apport à un besoin', 'Argumenter un choix alimentaire'],
  prerequis: ['Les groupes d’aliments.', 'Les régimes alimentaires (leçon 3).'],
  materiel: [
    { equipement: 'coffret-reactifs', quantite: 1, role: 'Eau iodée, liqueur de Fehling, biuret, nitrate d’argent, papier.' },
    { equipement: 'repas-du-jour', quantite: 1, role: 'Dix-huit aliments et un plat pour quatre repas.' },
    { equipement: 'personnages-fictifs', quantite: 3, role: 'Modou, Ibra et Mame Coumba, avec trois niveaux d’activité.' },
    { equipement: 'tableau-nutrition', quantite: 1, role: 'La composition des aliments ; il est dans les réglages.' },
    { equipement: 'loupe-organes', quantite: 1, role: 'Un corps transparent et une loupe sur huit organes ou tissus.' },
  ],
  securite: ['En classe : lunettes et gants ; la liqueur de Fehling et le biuret sont corrosifs, le nitrate d’argent tache la peau.', 'On chauffe au bain-marie, jamais le tube tourné vers quelqu’un.', 'On ne goûte jamais un aliment qui a servi à un test.', 'Les personnages sont inventés : ne juge pas le corps ou l’assiette d’un camarade.'],
  hypothese: { question: 'Deux personnes d’âges et d’activités différents ont-elles besoin de la même quantité d’aliments ?', propositions: ['oui, un bon menu convient à tout le monde', 'non, l’énergie nécessaire dépend de l’âge, du corps et de l’activité', 'non, les personnes âgées ont besoin de plus d’énergie'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cinq objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['coffret-reactifs', 'repas-du-jour', 'personnages-fictifs', 'tableau-nutrition', 'loupe-organes'].every((x) => s.vus.includes(x)) },
    { id: 'temoin', titre: 'Le témoin et le lait', consigne: 'Au poste « Tests », fais les cinq tests sur l’eau distillée, puis sur le lait. Après chaque test, note + ou −.', aide: 'L’eau distillée ne contient aucun de ces constituants : elle montre l’aspect d’un test négatif.', fait: (s) => testes(s, 'eau', 'lait') },
    { id: 'aliments', titre: 'Trois aliments du pays', consigne: 'Prévois ce que contiennent le riz, le niébé et l’arachide, puis teste-les tous les trois.', aide: 'Quinze tests en tout. Le niébé réagit à deux réactifs, l’arachide aussi, mais pas aux mêmes.', fait: (s) => testes(s, 'riz', 'niebe', 'arachide') },
    { id: 'matin', titre: 'Un petit déjeuner complet', consigne: 'Au poste « Repas », sers à Modou un petit déjeuner d’au moins 1 800 kJ avec les trois familles d’aliments, puis enregistre.', aide: 'Un énergétique, un bâtisseur, un protecteur. Touche un aliment pour l’ajouter, touche le plat pour le retirer.', fait: (s) => menus(s).some((d) => d.personne === 'awa' && d.repas === 'matin' && d.repasApports.energie >= 1800 && famillesDe([d.journee.matin]).length === 3) },
    { id: 'journee', titre: 'La journée de Modou', consigne: 'Compose les quatre repas de Modou, qui va au collège à pied. Les huit jauges doivent convenir. Enregistre.', aide: 'Regarde la jauge la plus basse, puis cherche dans le tableau nutritionnel un aliment riche en ce nutriment. Le nébéday et le lait apportent du calcium.', fait: (s) => menus(s).some((d) => d.personne === 'awa' && d.activite === 'moyenne' && d.equilibree) },
    { id: 'ibra', titre: 'Le même menu pour Ibra', consigne: 'Donne ce menu à Ibra, maçon, pour une journée de gros efforts, et enregistre. Puis adapte les portions pour que son énergie et son eau conviennent, et enregistre.', aide: 'Son besoin dépasse 14 000 kJ. Ajoute surtout des énergétiques et de l’eau.', fait: (s) => { const l = menus(s).filter((d) => d.personne === 'ibra' && d.activite === 'forte'); return l.some((d) => d.bilan.energie.niveau === 'manque' && d.jour.energie > 5000) && l.some((d) => d.bilan.energie.niveau === 'juste' && d.bilan.eau.niveau === 'juste'); } },
    { id: 'effets', titre: 'Quand il en manque, ou trop', consigne: 'Au poste « Corps à la loupe », suis jusqu’au bout le manque de fer, le manque d’iode et l’excès de sucre. Chaque fois, choisis ensuite le bon changement d’alimentation.', aide: '« Le temps passe » avance d’un stade ; il y en a trois.', fait: (s) => vus(s, 'fer', 'iode', 'sucre') },
  ],
  questions: [
    { id: 'q1', question: 'On ajoute de l’eau iodée sur du riz écrasé : il devient bleu-noir. Que contient le riz ?', type: 'choix', options: ['du glucose', 'de l’amidon', 'des lipides'], correct: 1, explication: 'La couleur bleu-noir avec l’eau iodée met en évidence l’amidon.' },
    { id: 'q2', question: 'Une part de pain contient 44 g de glucides, 1 g de lipides et 7 g de protides. Quelle énergie apporte-t-elle ? (17, 38 et 17 kJ par gramme)', type: 'nombre', unite: 'kJ', tolerance: 0, attendu: () => 905, explication: '44 × 17 + 1 × 38 + 7 × 17 = 905 kJ.' },
    { id: 'q3', question: 'À quoi sert l’eau distillée dans les tests ?', type: 'choix', options: ['à nettoyer les tubes', 'de témoin : elle montre un test négatif', 'à rendre la réaction plus rapide'], correct: 1, explication: 'Elle ne contient aucun des constituants cherchés : on compare les autres tubes avec elle.' },
    { id: 'q4', question: 'Pourquoi le menu de Modou ne suffit-il pas à Ibra ?', type: 'choix', options: ['il manque de vitamines', 'un adulte qui fait de gros efforts dépense plus d’énergie et perd plus d’eau', 'un adulte ne digère pas le riz'], correct: 1, explication: 'Le corps d’un adulte dépense davantage au repos, et l’effort augmente encore la dépense et la sueur.' },
    { id: 'q5', question: 'Une boisson sucrée fournit de l’énergie. Pourquoi la limiter ?', type: 'choix', options: ['elle n’apporte presque que du sucre, qui favorise caries, obésité et diabète', 'elle contient trop de fer', 'elle empêche de dormir'], correct: 0, explication: 'Elle n’apporte ni protides, ni calcium, ni vitamines en quantité utile, et son sucre abîme les dents.' },
  ],
  conclusionAttendue: 'Les aliments contiennent de l’eau, des sels minéraux, des glucides, des lipides, des protides et des vitamines, que l’on reconnaît par des tests comparés à un témoin. Le riz contient de l’amidon ; le niébé de l’amidon et des protides ; l’arachide des lipides et des protides. Une ration équilibrée couvre les besoins en énergie, en matériaux et en protecteurs : elle associe chaque jour des aliments énergétiques, bâtisseurs et protecteurs, et de l’eau. Les besoins changent avec l’âge et l’activité. Un manque durable de fer mène à l’anémie, un manque d’iode au goitre ; trop de sucre favorise les caries, l’obésité et le diabète. En changeant l’alimentation, on prévient ces maladies ; quand elles sont là, il faut consulter.',
  defis: [
    {
      id: 'budget',
      titre: 'Sans viande ni poisson',
      enonce: 'Compose pour Modou, journée normale, une ration équilibrée sans viande ni poisson. Enregistre.',
      reussi: (s) => (menus(s).some((d) => d.personne === 'awa' && d.activite === 'moyenne' && d.equilibree && !portions(d, 'viande') && !portions(d, 'poisson')) ? { ok: true, message: 'Bravo : niébé, arachide, œufs et lait apportent assez de protides et de fer, souvent pour moins cher.' } : { ok: false, message: 'Remplace la viande et le poisson par du niébé, de l’arachide, des œufs ou du lait caillé, puis surveille les huit jauges.' }),
    },
    {
      id: 'mame',
      titre: 'Le menu de Mame Coumba',
      enonce: 'Mame Coumba reste assise aujourd’hui. Trouve une ration équilibrée pour elle : moins d’énergie, mais autant de calcium.',
      reussi: (s) => (menus(s).some((d) => d.personne === 'mame' && d.activite === 'calme' && d.equilibree) ? { ok: true, message: 'Bravo : moins de riz, de pain et d’huile, mais toujours du lait, du poisson, des feuilles et des fruits.' } : { ok: false, message: 'Son besoin est de 7 500 kJ. Garde les bâtisseurs et les protecteurs, réduis les énergétiques.' }),
    },
    {
      id: 'piege',
      titre: 'Le piège de l’énergie',
      enonce: 'Trouve une journée de Modou où l’énergie convient, mais où au moins trois autres jauges manquent. Enregistre.',
      reussi: (s) => (menus(s).some((d) => d.personne === 'awa' && d.bilan.energie.niveau === 'juste' && JAUGES.filter((j) => d.bilan[j].niveau === 'manque').length >= 3) ? { ok: true, message: 'Bravo : être rassasié ne veut pas dire être bien nourri. Il faut aussi varier.' } : { ok: false, message: 'Sers seulement des aliments énergétiques, comme le pain, le sucre ou les boissons sucrées.' }),
    },
  ],
  limites: [
    'Compositions, portions et besoins sont des repères arrondis ; ils changent selon l’aliment, la recette et la personne.',
    'Les personnages sont fictifs. L’atelier ne dit rien de la santé d’une vraie personne.',
    'Les huit jauges ne montrent pas tout : iode, zinc, fibres, graisses et sel comptent aussi.',
    'Une seule journée ne suffit pas pour juger une alimentation : c’est l’ensemble des semaines qui compte.',
    'Les effets sont accélérés et simplifiés ; ces maladies ont aussi d’autres causes et se soignent avec un médecin.',
    'Le fer du niébé et des feuilles est moins bien absorbé que celui de la viande : le modèle ne le montre pas.',
  ],
  pistesLibres: ['Combien de portions de nébéday remplacent un bol de lait pour le calcium ?', 'Que devient la jauge de sucre avec trois boissons sucrées ?', 'Que faut-il changer au menu de Modou le jour d’un match ?'],
  exercicesComplementaires: [
    { titre: 'Lire des tests', enonce: 'Un aliment donne un résultat positif avec le biuret et laisse une tache translucide sur le papier. L’eau iodée reste brun-jaune. Que contient-il, et lequel des neuf échantillons est-ce ?', reponse: 'Des protides et des lipides, pas d’amidon : c’est l’arachide. Le lait donne aussi ces deux résultats, mais il réagit en plus avec la liqueur de Fehling.' },
    { titre: 'Comparer deux goûters', enonce: 'Goûter A : une boisson sucrée. Goûter B : arachides, orange et eau. Lequel conseilles-tu à un élève, et pourquoi ?', reponse: 'Le goûter B : il apporte de l’énergie, des protides et de la vitamine C. Le goûter A n’apporte presque que du sucre.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Poste', 'Personnage', 'Repas servi', 'Énergie du repas (kJ)', 'Énergie du jour (kJ)', 'Besoin (kJ)', 'Jauges qui conviennent', 'Observation'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), ...Array(8).fill('—')];
      if (d.poste !== 'table') return [String(m.n), d.poste === 'tests' ? 'tests' : 'corps', '—', '—', '—', '—', '—', '—', d.poste === 'tests' ? `${d.testes.length} échantillon(s) testé(s)` : `${INFO_EFFET[d.effet].nom} : ${NOM_STADE[d.stade].toLowerCase()}`];
      return [String(m.n), 'repas', `${INFO_PERSONNE[d.personne].nom}, ${INFO_PERSONNE[d.personne].activites[d.activite]}`, NOM_REPAS[d.repas], kj(d.repasApports.energie), kj(d.jour.energie), kj(d.bilan.energie.besoin), `${JAUGES.filter((j) => d.bilan[j].niveau === 'juste').length} sur 8`, d.equilibree ? 'ration équilibrée' : 'à revoir'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: (() => {
      const l = menus(s);
      const t: string[] = [];
      const a = l.filter((d) => d.personne === 'awa' && d.equilibree).at(-1);
      const i = l.find((d) => d.personne === 'ibra' && d.bilan.energie.niveau === 'manque');
      if (a) t.push(`La ration équilibrée de Modou apporte ${kj(a.jour.energie)} kJ pour un besoin de ${kj(a.bilan.energie.besoin)} kJ.`);
      if (i) t.push(`Le même genre de menu ne couvre que ${i.bilan.energie.part} % de l’énergie dépensée par Ibra.`);
      return t;
    })(),
  }),
  montageInitial: () => depart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
