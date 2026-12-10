/**
 * SVT 6e, leçon L3 « Les relations dans l'environnement ».
 * Atelier : construire le réseau alimentaire d'une savane simplifiée (flèches « est mangé par »),
 * puis perturber le milieu (insecticide, feu, récolte) et chercher les animaux privés de nourriture.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { RELATIONS_TOTALES, nom, reseauDepart, texteChaine, type Reseau } from '../models/reseau/modele';
import type { MesureReseau, ResultatReseau } from '../models/reseau/moteur';

type Etat = EtatSession<Reseau, ResultatReseau, MesureReseau>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureReseau => !!d);

export const reseau6e: DefinitionExperience<Reseau, ResultatReseau, MesureReseau> = {
  id: 'reseau-alimentaire-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'reseau-alimentaire',
  modele: { id: 'reseau-alimentaire', version: '1.0.0', documentation: 'docs/lab/modeles/reseau-alimentaire.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L3',
  chapitreTitre: 'L3 · Les relations dans l’environnement',
  chapitreUrl: '/bibliotheque/6e/svt/l3-les-relations-dans-l-environnement',
  titre: 'Le réseau alimentaire de la savane',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Qui mange qui dans la savane, et que se passe-t-il si un maillon disparaît ?',
  objectifs: ['Construire une chaîne puis un réseau alimentaire.', 'Distinguer producteurs et consommateurs.', 'Prévoir les conséquences de la disparition d’un maillon.'],
  competences: ['Lire et écrire une chaîne alimentaire', 'Raisonner sur un réseau', 'Argumenter'],
  prerequis: ['Composantes de l’environnement (L1)', 'Production d’aliments par les végétaux (L4)'],
  materiel: [
    { equipement: 'cartes-savane', quantite: 8, role: 'Les êtres vivants de la savane, colorés selon leur rôle.' },
    { equipement: 'fleches', quantite: 1, role: 'Flèches « est mangé par », du mangé vers le mangeur.' },
  ],
  securite: [],
  hypothese: { question: 'Si les criquets disparaissent, quel animal risque de ne plus rien avoir à manger ?', propositions: ['la poule', 'le margouillat', 'l’épervier'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les cartes et les flèches pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['cartes-savane', 'fleches'].every((x) => s.vus.includes(x)) },
    { id: 'chaine', titre: 'Une chaîne de 4 maillons', consigne: 'Touche un être vivant, puis celui qui le mange : la flèche apparaît. Construis une chaîne d’au moins 4 maillons qui commence par un végétal, et enregistre.', aide: 'Par exemple : herbe, puis criquet, puis…', fait: (s) => toutes(s).some((d) => d.chaine.length >= 4) },
    { id: 'reseau', titre: 'Le réseau', consigne: `Ajoute d’autres flèches : au moins 8 relations sur ${RELATIONS_TOTALES}, puis enregistre.`, aide: 'La poule mange du mil et des criquets ; l’épervier a trois proies.', fait: (s) => toutes(s).some((d) => d.fleches >= 8) },
    { id: 'perturbation', titre: 'Un maillon disparaît', consigne: 'Dans les réglages, applique l’insecticide sur les criquets, regarde qui manque de nourriture et enregistre.', aide: 'Un animal qui ne mangeait que des criquets n’a plus rien.', fait: (s) => toutes(s).some((d) => d.perturbation === 'insecticide') },
  ],
  questions: [
    { id: 'premier', question: 'Par quoi commence toujours une chaîne alimentaire ?', type: 'choix', options: ['un carnivore', 'un végétal chlorophyllien (producteur)', 'un herbivore'], correct: 1, explication: 'Le végétal fabrique sa propre matière : c’est le producteur.' },
    { id: 'fleche', question: 'Dans « mil → souris », la flèche signifie…', type: 'choix', options: ['le mil mange la souris', 'le mil est mangé par la souris'], correct: 1, explication: 'La flèche va du mangé vers le mangeur.' },
    { id: 'insecticide', question: 'Après l’insecticide, quel animal n’a plus rien à manger ?', type: 'choix', options: ['la poule', 'le margouillat', 'le serpent'], correct: 1, explication: 'Le margouillat ne mange que des criquets. La poule mange aussi du mil, le serpent mange aussi des souris.' },
    { id: 'feu', question: 'Après le feu qui brûle l’herbe, combien d’animaux sont privés de nourriture ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 0, explication: 'Les criquets mangent aussi du mil : dans un réseau, il existe souvent une autre nourriture.' },
  ],
  conclusionAttendue: 'Dans la savane, les êtres vivants sont liés par des relations alimentaires : chaque chaîne commence par un végétal (producteur) et se poursuit par des consommateurs. Les chaînes se croisent en un réseau. Quand un maillon disparaît, les animaux qui ne mangeaient que lui manquent de nourriture ; ceux qui ont plusieurs sources résistent mieux.',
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
  ],
  limites: ['Savane très simplifiée : 8 êtres vivants, régimes réduits à l’essentiel.', 'Les décomposeurs ne sont pas représentés.', 'La perturbation dit qui n’a plus de nourriture, pas combien d’individus meurent.'],
  pistesLibres: ['Ajoute la poule et ses deux nourritures : est-elle plus « à l’abri » que le margouillat ?', 'Quelles perturbations touchent l’épervier ?'],
  exercicesComplementaires: [
    { titre: 'Écrire une chaîne', enonce: 'Écris une chaîne avec : serpent, mil, souris.', reponse: 'Mil → souris → serpent.' },
    { titre: 'Relations', enonce: 'La tique se nourrit du sang du bœuf sans le tuer. Quelle relation ?', reponse: 'Le parasitisme.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Relations', 'Plus longue chaîne', 'Perturbation', 'Privés de nourriture'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—'];
      return [String(m.n), String(d.fleches), d.chaine.length ? texteChaine(d.chaine) : '—', d.perturbation ?? 'aucune', d.perturbation ? d.prives.map(nom).join(', ') || 'aucun' : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => d.texte + '.'),
  }),
  montageInitial: () => reseauDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
