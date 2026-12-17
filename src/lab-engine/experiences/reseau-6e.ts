/**
 * SVT 6e, leçon L3 « Les relations dans l'environnement ».
 * Atelier : construire le réseau alimentaire d'une savane simplifiée (flèches « est mangé par »,
 * restes vers les décomposeurs, sels minéraux vers les végétaux), puis faire disparaître, diminuer
 * ou augmenter une population et suivre la cascade d'effets saison après saison.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { ETRES, NOM_ACTION, RELATIONS_TOTALES, nom, reseauDepart, texteChaine, type Reseau } from '../models/reseau/modele';
import type { MesureReseau, ResultatReseau } from '../models/reseau/moteur';

type Etat = EtatSession<Reseau, ResultatReseau, MesureReseau>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureReseau => !!d);
const notables = (d: MesureReseau) =>
  ETRES.filter((e) => e.id !== d.action?.cible && Math.abs(d.variations?.[e.id] ?? 0) >= 10)
    .map((e) => `${e.nom.toLowerCase()} ${d.variations[e.id] > 0 ? '+' : ''}${d.variations[e.id]} %`)
    .join(', ');

export const reseau6e: DefinitionExperience<Reseau, ResultatReseau, MesureReseau> = {
  id: 'reseau-alimentaire-6e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'reseau-alimentaire',
  modele: { id: 'reseau-alimentaire', version: '2.0.0', documentation: 'docs/lab/modeles/reseau-alimentaire.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L3',
  chapitreTitre: 'L3 · Les relations dans l’environnement',
  chapitreUrl: '/bibliotheque/6e/svt/l3-les-relations-dans-l-environnement',
  titre: 'Le réseau alimentaire de la savane',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Qui mange qui dans la savane, que deviennent les restes, et que se passe-t-il quand une population disparaît ou augmente ?',
  objectifs: ['Construire une chaîne puis un réseau alimentaire.', 'Distinguer producteurs, consommateurs et décomposeurs.', 'Prévoir puis observer la cascade d’effets quand une population disparaît, diminue ou augmente.'],
  competences: ['Lire et écrire une chaîne alimentaire', 'Raisonner sur un réseau', 'Argumenter'],
  prerequis: ['Composantes de l’environnement (L1)', 'Production d’aliments par les végétaux (L4)'],
  materiel: [
    { equipement: 'cartes-savane', quantite: 9, role: 'Les êtres vivants de la savane (et les décomposeurs du sol), colorés selon leur rôle.' },
    { equipement: 'fleches', quantite: 1, role: 'Flèches de la matière : du mangé vers le mangeur, des restes vers les décomposeurs, des décomposeurs vers les végétaux.' },
    { equipement: 'compteur-populations', quantite: 1, role: 'Effectifs de chaque population, saison après saison.' },
  ],
  securite: [],
  hypothese: { question: 'Si les criquets disparaissent, quel animal risque de ne plus rien avoir à manger ?', propositions: ['la poule', 'le margouillat', 'l’épervier'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les êtres vivants, les flèches et le compteur de populations pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['cartes-savane', 'fleches', 'compteur-populations'].every((x) => s.vus.includes(x)) },
    { id: 'chaine', titre: 'Une chaîne de 4 maillons', consigne: 'Touche un être vivant, puis celui qui le mange : la flèche apparaît et la matière y circule. Construis une chaîne d’au moins 4 maillons qui commence par un végétal, et enregistre.', aide: 'Par exemple : herbe, puis criquet, puis…', fait: (s) => toutes(s).some((d) => d.chaine.length >= 4) },
    { id: 'reseau', titre: 'Le réseau', consigne: `Ajoute d’autres flèches : au moins 8 relations alimentaires sur ${RELATIONS_TOTALES}, puis enregistre.`, aide: 'La poule mange du mil et des criquets ; l’épervier a trois proies.', fait: (s) => toutes(s).some((d) => d.fleches >= 8) },
    { id: 'decomposeurs', titre: 'Les décomposeurs', consigne: 'Relie les restes d’au moins 3 êtres vivants aux décomposeurs (touche l’être vivant, puis les décomposeurs), puis les décomposeurs à un végétal. Enregistre.', aide: 'Les champignons du bois mort et les termites transforment feuilles mortes, cadavres et excréments en sels minéraux.', fait: (s) => toutes(s).some((d) => (d.recyclage ?? 0) >= 4 && d.mineraux) },
    { id: 'perturbation', titre: 'Un maillon disparaît', consigne: 'Dans les réglages, applique l’insecticide sur les criquets. Regarde qui manque de nourriture, fais passer au moins 6 saisons et enregistre : qui disparaît ensuite ? qui augmente ?', aide: 'Un animal qui ne mangeait que des criquets n’a plus rien ; ce que mangeaient les criquets n’est plus mangé.', fait: (s) => toutes(s).some((d) => d.perturbation === 'insecticide' && (d.saison ?? 0) >= 6) },
    { id: 'augmentation', titre: 'Une population augmente', consigne: 'Choisis une population et fais-la augmenter, fais passer au moins 6 saisons et enregistre. Décris la cascade d’effets dans le réseau.', aide: 'Par exemple : plus de serpents… que deviennent les souris ? les criquets ?', fait: (s) => toutes(s).some((d) => d.action?.type === 'augmentation' && (d.saison ?? 0) >= 6) },
  ],
  questions: [
    { id: 'premier', question: 'Par quoi commence toujours une chaîne alimentaire ?', type: 'choix', options: ['un carnivore', 'un végétal chlorophyllien (producteur)', 'un herbivore'], correct: 1, explication: 'Le végétal fabrique sa propre matière : c’est le producteur.' },
    { id: 'fleche', question: 'Dans « mil → souris », la flèche signifie…', type: 'choix', options: ['le mil mange la souris', 'le mil est mangé par la souris'], correct: 1, explication: 'La flèche va du mangé vers le mangeur.' },
    { id: 'insecticide', question: 'Après l’insecticide, quel animal n’a plus rien à manger ?', type: 'choix', options: ['la poule', 'le margouillat', 'le serpent'], correct: 1, explication: 'Le margouillat ne mange que des criquets. La poule mange aussi du mil, le serpent mange aussi des souris.' },
    { id: 'feu', question: 'Après le feu qui brûle l’herbe, combien d’animaux sont privés de nourriture ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 0, explication: 'Les criquets mangent aussi du mil : dans un réseau, il existe souvent une autre nourriture.' },
    { id: 'herbe-insecticide', question: 'Après l’insecticide, au fil des saisons, la population d’herbe…', type: 'choix', options: ['diminue', 'augmente', 'ne change pas'], correct: 1, explication: 'Les criquets ne la mangent plus : l’herbe pousse davantage. Une perturbation se propage dans tout le réseau.' },
    { id: 'decomposeurs', question: 'Que font les décomposeurs ?', type: 'choix', options: ['ils mangent les animaux vivants', 'ils transforment les restes des êtres vivants en sels minéraux', 'ils fabriquent leur matière avec la lumière'], correct: 1, explication: 'Champignons, bactéries et termites décomposent les restes ; les sels minéraux retournent au sol et nourrissent les végétaux.' },
  ],
  conclusionAttendue: 'Dans la savane, les êtres vivants sont liés par des relations alimentaires : chaque chaîne commence par un végétal (producteur) et se poursuit par des consommateurs. Les chaînes se croisent en un réseau. Les décomposeurs transforment les restes de tous les êtres vivants en sels minéraux utilisés par les végétaux : la matière est recyclée. Quand une population disparaît, diminue ou augmente, l’effet se propage de proche en proche : ceux qui la mangeaient manquent de nourriture, ce qu’elle mangeait augmente ; les animaux qui ont plusieurs nourritures résistent mieux.',
  defis: [
    {
      id: 'chaine-5',
      titre: 'La plus longue chaîne',
      enonce: 'Construis une chaîne de 5 maillons et enregistre-la.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.chaine.length >= 5);
        return d ? { ok: true, message: `Bravo : ${texteChaine(d.chaine)}.` } : { ok: false, message: 'Il faut partir d’un végétal et aller jusqu’à l’épervier.' };
      },
    },
    {
      id: 'recolte',
      titre: 'La récolte du mil',
      enonce: 'Tout le mil est récolté. Applique cette perturbation et enregistre : qui n’a plus rien à manger ?',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.perturbation === 'recolte');
        return d ? { ok: true, message: `C’est bien ça : ${d.prives.map(nom).join(', ')} ne mangeait que du mil.` } : { ok: false, message: 'Applique « Récolte de tout le mil » dans les réglages et enregistre.' };
      },
    },
    {
      id: 'serpents',
      titre: 'Plus de serpents',
      enonce: 'Prévois d’abord : si les serpents augmentent, quelles populations vont baisser ? Puis augmente les serpents, fais passer les 12 saisons et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.action?.cible === 'serpent' && x.action.type === 'augmentation' && x.saison >= 12);
        return d ? { ok: true, message: `Cascade observée : ${notables(d)}. Les proies des serpents baissent, et ce que mangeaient ces proies augmente.` } : { ok: false, message: 'Dans les réglages, choisis « Serpent », puis « Augmenter », lance les 12 saisons et enregistre.' };
      },
    },
    {
      id: 'sans-decomposeurs',
      titre: 'Sans décomposeurs',
      enonce: 'Imagine une savane sans décomposeurs : fais-les disparaître, fais passer les 12 saisons et enregistre. Que deviennent les végétaux, puis les animaux ?',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.action?.cible === 'decomposeurs' && x.action.type === 'disparition' && x.saison >= 12);
        return d ? { ok: true, message: `Sans sels minéraux rendus au sol, l’herbe (${d.variations.herbe} %) et le mil (${d.variations.mil} %) poussent moins, puis tous les animaux baissent.` } : { ok: false, message: 'Applique « Sans décomposeurs », lance les 12 saisons et enregistre.' };
      },
    },
  ],
  limites: [
    'Savane très simplifiée : 8 êtres vivants et les décomposeurs, régimes réduits à l’essentiel ; les petits animaux sont agrandis dans la scène pour être vus.',
    'Effectifs fictifs, d’ordre de grandeur plausible pour 1 km² ; le modèle de populations est très simplifié (ni saison des pluies, ni migrations, ni maladies, ni intervention humaine autre que l’action choisie).',
    'Les nombres d’animaux visibles dans la scène suivent les effectifs du modèle, mais ne sont pas les vrais effectifs.',
  ],
  pistesLibres: ['Ajoute la poule et ses deux nourritures : est-elle plus « à l’abri » que le margouillat ?', 'Quelles perturbations touchent l’épervier ?', 'Diminue les criquets au lieu de les faire disparaître : la cascade est-elle la même ?'],
  exercicesComplementaires: [
    { titre: 'Écrire une chaîne', enonce: 'Écris une chaîne avec : serpent, mil, souris.', reponse: 'Mil → souris → serpent.' },
    { titre: 'Relations', enonce: 'La tique se nourrit du sang du bœuf sans le tuer. Quelle relation ?', reponse: 'Le parasitisme.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Relations (alim. + recyclage)', 'Plus longue chaîne', 'Action', 'Saison', 'Privés de nourriture', 'Variations notables'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—'];
      const action = d.action ? `${nom(d.action.cible)} : ${NOM_ACTION[d.action.type].split(' (')[0]}` : 'aucune';
      return [String(m.n), `${d.fleches} + ${d.recyclage ?? 0}`, d.chaine.length ? texteChaine(d.chaine) : '—', action, String(d.saison ?? 0), d.action ? d.prives.map(nom).join(', ') || 'aucun' : '—', d.action && d.saison ? notables(d) || 'faibles' : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => d.texte + '.'),
  }),
  montageInitial: () => reseauDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
