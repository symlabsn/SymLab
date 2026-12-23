/**
 * SVT 6e, leçons L9 (paludisme), L10 (ascaridiase) et L11 (choléra).
 * Un atelier par leçon sur le même moteur « quartier et santé » : comparer l'évolution des malades
 * d'un quartier fictif sans mesure, avec une mesure, puis avec toutes. Nombres illustratifs.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { complete, DUREE, MESURES, NOM_MALADES, quartierDepart, texteMesures, type Maladie, type Quartier } from '../models/quartier/modele';
import { potable, type Eau, type Gite, type Sol } from '../models/quartier/atelier';
import type { MesureQuartier, ResultatQuartier } from '../models/quartier/moteur';

type Etat = EtatSession<Quartier, ResultatQuartier, MesureQuartier>;
type Def = DefinitionExperience<Quartier, ResultatQuartier, MesureQuartier>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureQuartier => !!d);
/** Mesures installées quelque part ; `completes` : partout. */
const actives = (d: MesureQuartier) => Object.keys(d.poses).filter((k) => d.poses[k].length);
const completes = (d: MesureQuartier) => actives(d).filter((k) => complete(d, k));
const gite = (s: Etat) => s.montage.atelier as Gite;
const sol = (s: Etat) => s.montage.atelier as Sol;
const eau = (s: Etat) => s.montage.atelier as Eau;
/** Suivre puis couper la chaîne : les deux mêmes étapes pour les trois maladies. */
const etapesChaine = (barrieres: number): Def['protocole'] => [
  { id: 'chaine', titre: 'Suis la chaîne', consigne: 'Va à « Chaîne », suis les cinq étapes, puis remets le cycle dans l’ordre.', aide: '« Étape suivante » dans la barre d’outils ; les cartes sont dans « Réglages ».', fait: (s) => s.montage.chaine.vues.length === 5 && s.montage.chaine.ordre === 5 },
  { id: 'couper', titre: 'Coupe la chaîne', consigne: `Pose une barrière à la fois et avance : trouve où elle arrête la chaîne. Essaie au moins ${barrieres === 3 ? 'trois' : 'deux'} barrières.`, aide: 'Retire la barrière avant d’en essayer une autre.', fait: (s) => s.montage.chaine.arrets.length >= barrieres },
];
const nom = (mal: Maladie, id: string) => MESURES[mal].find((x) => x.id === id)?.nom.toLowerCase() ?? id;

/** `avant` : étapes d'observation propres à la maladie, placées avant les essais dans le quartier. */
function commun(mal: Maladie, materiel: Def['materiel'], avant: Def['protocole'] = []): Pick<Def, 'version' | 'statut' | 'revues' | 'moteur' | 'modele' | 'discipline' | 'disciplineLabel' | 'classe' | 'modes' | 'protocole' | 'analyse' | 'montageInitial' | 'boite' | 'materiel'> {
  const D = DUREE[mal];
  const ids = MESURES[mal].map((x) => x.id);
  return {
    version: '2.0.0',
    statut: 'a-verifier-scientifiquement',
    revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
    moteur: 'quartier-sante',
    modele: { id: 'quartier-sante', version: '2.0.0', documentation: 'docs/lab/modeles/quartier-sante.md' },
    discipline: 'svt',
    disciplineLabel: 'SVT',
    classe: '6e',
    modes: ['guide', 'libre', 'defi'],
    materiel,
    protocole: [
      { id: 'materiel', titre: 'Découvre le quartier', consigne: 'Touche chaque élément de la boîte à matériel et lis sa fiche.', aide: 'Dans la boîte à matériel.', fait: (s) => materiel.every((m) => s.vus.includes(m.equipement)) },
      ...avant,
      { id: 'sans', titre: 'Sans prévention', consigne: `Reviens au quartier. Sans aucune mesure, fais passer le temps jusqu’au jour ${D} et enregistre.`, aide: 'Regarde la courbe des malades dans la vue 2D.', fait: (s) => toutes(s).some((d) => d.jour >= D && actives(d).length === 0) },
      { id: 'une', titre: 'Une mesure à la fois', consigne: `Recommence avec une seule mesure ; essaie-en au moins deux différentes, en enregistrant au jour ${D}.`, aide: 'Une seule case cochée par essai, installée partout, pour savoir ce qui agit.', fait: (s) => new Set(toutes(s).filter((d) => d.jour >= D && actives(d).length === 1 && completes(d).length === 1).map((d) => actives(d)[0])).size >= 2 },
      { id: 'toutes', titre: 'Toutes les mesures', consigne: `Coche toutes les mesures, va au jour ${D} et enregistre.`, aide: 'Compare le nombre de cas avec ton premier essai.', fait: (s) => toutes(s).some((d) => d.jour >= D && ids.every((i) => complete(d, i))) },
    ],
    analyse: (s) => {
      const ms = toutes(s);
      const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
      for (const d of ms) {
        const k = `${d.graine}|${texteMesures(d)}`;
        if (!series.has(k)) series.set(k, { nom: texteMesures(d), points: [] });
        const sr = series.get(k)!;
        if (!sr.points.some((p) => p.x === d.jour)) sr.points.push({ x: d.jour, y: d.cas });
      }
      const fin = ms.filter((d) => d.jour >= D);
      const pire = [...fin].sort((a, b) => b.cas - a.cas)[0];
      const meilleur = [...fin].sort((a, b) => a.cas - b.cas)[0];
      return {
        colonnes: ['n°', 'Jour', 'Mesures', NOM_MALADES[mal], 'Cas depuis le début'],
        lignes: s.mesures.map((m) => {
          const d = m.donnees;
          if (!d) return [String(m.n), '—', '—', '—', '—'];
          return [String(m.n), String(d.jour), texteMesures(d), String(d.malades), String(d.cas)];
        }),
        axes: { x: { nom: 'jour', unite: 'j' }, y: { nom: 'cas depuis le début', unite: 'habitants' } },
        series: [...series.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.x - b.x) })),
        interpretation: pire && meilleur && pire !== meilleur ? [`Le plus de cas : ${texteMesures(pire)} (${pire.cas}). Le moins : ${texteMesures(meilleur)} (${meilleur.cas}).`] : [],
      };
    },
    montageInitial: () => quartierDepart(mal),
    boite: () => ({ ajoutables: [], restrictions: [] }),
  };
}

const finales = (s: Etat, mal: Maladie) => toutes(s).filter((d) => d.maladie === mal && d.jour >= DUREE[mal]);
const LIMITE = 'Quartier fictif de 60 habitants : les règles suivent le cours, mais tous les nombres (probabilités, durées, effets des mesures) sont illustratifs ; ce ne sont pas des données de santé.';

export const paludisme6e: Def = {
  ...commun('paludisme', [
    { equipement: 'quartier', quantite: 1, role: 'Quartier fictif de 60 habitants.' },
    { equipement: 'moustiquaire', quantite: 12, role: 'Moustiquaires imprégnées d’insecticide.' },
    { equipement: 'gite-larvaire', quantite: 10, role: 'Eaux stagnantes où vivent œufs, larves et nymphes.' },
    { equipement: 'anophele-geant', quantite: 1, role: 'Reconnaître l’anophèle femelle et ses organes.' },
    { equipement: 'loupe-sang', quantite: 1, role: 'Voir les plasmodiums dans le sang, le moustique et le foie.' },
  ], [
    { id: 'vecteur', titre: 'Reconnais le vecteur', consigne: 'Va à « Eau stagnante » et touche au moins cinq parties de l’anophèle femelle.', aide: 'Touche la trompe, les palpes, les ailes… ou choisis-les dans « Réglages ».', fait: (s) => gite(s).parties.length >= 5 },
    { id: 'gite', titre: 'De l’œuf au moustique', consigne: 'Laisse le seau ouvert jusqu’à l’envol des adultes, puis recommence en le couvrant ou en le vidant avant le jour 10.', aide: 'Dans « Eau stagnante » : + 1 jour, Couvrir, Vider.', fait: (s) => gite(s).acquis.includes('libre') && gite(s).acquis.includes('agi') },
    ...etapesChaine(3),
  ]),
  id: 'paludisme-quartier-6e',
  chapitre: 'svt-6e:L9',
  chapitreTitre: 'L9 · Le paludisme',
  chapitreUrl: '/bibliotheque/6e/svt/l9-le-paludisme',
  titre: 'Protéger un quartier du paludisme',
  dureeMinutes: 50,
  problematique: 'Quelles mesures réduisent le nombre de malades du paludisme dans un quartier ?',
  objectifs: ['Reconnaître l’anophèle femelle et les stades de son développement dans l’eau.', 'Relier la transmission (plasmodium, anophèle) aux moyens de prévention.', 'Comparer des essais qui ne diffèrent que par une mesure.', 'Lire une courbe d’évolution du nombre de cas.'],
  competences: ['Formuler une hypothèse', 'Comparer', 'Lire un graphique', 'Argumenter'],
  prerequis: ['Cycle du moustique (cours L9)'],
  securite: ['Toute fièvre doit faire consulter rapidement un agent de santé : on ne se soigne pas seul.'],
  hypothese: { question: 'La mesure la plus efficace sera…', propositions: ['dormir sous une moustiquaire imprégnée', 'supprimer les eaux stagnantes', 'se soigner vite', 'aucune : il faut les combiner'] },
  questions: [
    { id: 'vecteur', question: 'Quel est le vecteur du paludisme ?', type: 'choix', options: ['la mouche', 'l’anophèle femelle', 'le plasmodium'], correct: 1, explication: 'Le moustique transporte le plasmodium, l’agent pathogène.' },
    { id: 'delai', question: 'On vide le seau une fois par semaine. Pourquoi est-ce suffisant ?', type: 'choix', options: ['les adultes ne sortent de l’eau qu’après une dizaine de jours', 'les moustiques ne pondent qu’une fois par semaine', 'les larves ne vivent que deux jours'], correct: 0, explication: 'Vidé chaque semaine, le seau ne laisse jamais le temps aux larves de devenir des adultes.' },
    { id: 'soigner', question: 'Pourquoi soigner un malade protège-t-il aussi ses voisins ?', type: 'choix', options: ['le moustique ne trouve plus de plasmodium dans son sang', 'le médicament tue les moustiques du quartier'], correct: 0, explication: 'Sans plasmodium dans le sang, la piqûre d’un moustique ne transmet plus rien.' },
    { id: 'eaux', question: 'Pourquoi supprimer les eaux stagnantes ?', type: 'choix', options: ['les larves de moustique y vivent', 'le plasmodium y vit', 'elles donnent de la fièvre'], correct: 0, explication: 'Sans eau stagnante, le cycle du moustique est coupé.' },
  ],
  conclusionAttendue: 'Le plasmodium passe d’une personne malade à une personne saine par la piqûre de l’anophèle femelle. Les moustiquaires imprégnées, la suppression des eaux stagnantes et des soins rapides réduisent chacune le nombre de malades ; ensemble, elles protègent le mieux le quartier.',
  defis: [
    {
      id: 'dix',
      titre: 'Moins de 10 cas',
      enonce: 'Trouve des mesures qui laissent moins de 10 cas au jour 56, et enregistre.',
      reussi: (s) => {
        const d = finales(s, 'paludisme').find((x) => x.cas < 10);
        return d ? { ok: true, message: `Bravo : ${d.cas} cas avec ${texteMesures(d)}.` } : { ok: false, message: 'Combine les mesures et va jusqu’au jour 56.' };
      },
    },
    {
      id: 'budget',
      titre: 'Six moustiquaires seulement',
      enonce: 'Le quartier n’a des moustiquaires que pour six maisons. Garde moins de 15 cas au jour 56, et enregistre.',
      reussi: (s) => {
        const d = finales(s, 'paludisme').find((x) => x.poses.moustiquaires.length > 0 && x.poses.moustiquaires.length <= 6 && x.cas < 15);
        return d ? { ok: true, message: `Bravo : ${d.cas} cas avec ${texteMesures(d)}. Des gestes gratuits complètent les moustiquaires.` } : { ok: false, message: 'Pose six moustiquaires au plus, maison par maison, puis cherche quelles mesures les complètent.' };
      },
    },
  ],
  limites: [LIMITE, 'Les moustiques, les œufs et les larves sont dessinés très agrandis ; les parasites sont colorés en violet pour bien les voir.', 'Dans la nature, les durées changent avec la chaleur et l’espèce de moustique.'],
  pistesLibres: ['Installe des moustiquaires dans la moitié des maisons seulement : qui est protégé ?', 'Moustiquaires seules : la maladie disparaît-elle ?', 'Recommence le même essai : le nombre de cas change-t-il beaucoup ?'],
  exercicesComplementaires: [{ titre: 'Cycle', enonce: 'Range dans l’ordre : nymphe, œuf, adulte, larve.', reponse: 'Œuf, larve, nymphe, adulte.' }, { titre: 'Le bon moment', enonce: 'Une bassine se remplit de pluie un lundi et des moustiques y pondent le jour même. On la vide le lundi suivant. Des adultes ont-ils pu s’envoler ?', reponse: 'Non : après sept jours, il n’y a encore que des larves. Les adultes ne sortent que vers le dixième jour.' }, { titre: 'Vecteur ou parasite ?', enonce: 'Classe : plasmodium, anophèle, personne malade (agent pathogène, vecteur, hôte).', reponse: 'Plasmodium : agent pathogène. Anophèle femelle : vecteur. Personne malade : hôte.' }],
};

export const ascaridiase6e: Def = {
  ...commun('ascaridiase', [
    { equipement: 'quartier', quantite: 1, role: 'Quartier fictif de 60 habitants.' },
    { equipement: 'latrine', quantite: 12, role: 'Latrines : les selles ne souillent plus le sol.' },
    { equipement: 'savon', quantite: 1, role: 'Lavage des mains au savon.' },
    { equipement: 'ascaris', quantite: 2, role: 'Une femelle et un mâle adultes, en vraie grandeur.' },
    { equipement: 'oeuf-ascaris', quantite: 1, role: 'Suivre la maturation de l’œuf dans la terre.' },
    { equipement: 'corps-transparent', quantite: 1, role: 'Suivre le trajet de la larve dans le corps.' },
  ], [
    { id: 'corps', titre: 'Le trajet dans le corps', consigne: 'Va à « Dans le sol » et touche les six organes que traverse la larve.', aide: 'Touche la maquette transparente, ou choisis les organes dans « Réglages ».', fait: (s) => sol(s).parties.length >= 6 },
    { id: 'oeuf', titre: 'L’œuf dans le sol', consigne: 'Laisse mûrir un œuf dans un sol humide et à l’ombre, puis un « Nouvel œuf » dans un sol sec ou en plein soleil, au moins trois semaines.', aide: 'Règle le sol avant de faire passer les semaines.', fait: (s) => sol(s).acquis.includes('mur') && sol(s).acquis.includes('bloque') },
    ...etapesChaine(3),
  ]),
  id: 'ascaridiase-quartier-6e',
  chapitre: 'svt-6e:L10',
  chapitreTitre: 'L10 · L’ascaridiase',
  chapitreUrl: '/bibliotheque/6e/svt/l10-l-ascaridiase',
  titre: 'Couper le cycle de l’ascaris',
  dureeMinutes: 50,
  problematique: 'Comment empêcher les œufs d’ascaris de passer du sol à la bouche ?',
  objectifs: ['Reconnaître l’ascaris adulte et suivre le trajet de sa larve dans le corps.', 'Trouver les conditions dans lesquelles l’œuf mûrit dans le sol.', 'Relier le cycle de l’ascaris (œufs qui mûrissent dans le sol) aux moyens de prévention.', 'Comparer des essais qui ne diffèrent que par une mesure.', 'Comprendre que soigner sans hygiène ne suffit pas.'],
  competences: ['Comparer', 'Lire un graphique', 'Argumenter'],
  prerequis: ['Cycle de l’ascaris (cours L10)'],
  securite: ['Le déparasitage se fait sur conseil d’un agent de santé.'],
  hypothese: { question: 'Le déparasitage de tout le quartier, sans autre mesure, suffira-t-il ?', propositions: ['oui, plus personne n’aura de vers', 'non, on se réinfestera avec les œufs du sol'] },
  questions: [
    { id: 'direct', question: 'L’ascaridiase se transmet-elle directement d’une personne à une autre ?', type: 'choix', options: ['oui', 'non, l’œuf doit d’abord mûrir dans le sol'], correct: 1, explication: 'Il faut quelques semaines dans le sol pour que l’œuf devienne infestant.' },
    { id: 'sol', question: 'Dans quel sol l’œuf d’ascaris mûrit-il le plus vite ?', type: 'choix', options: ['sec et en plein soleil', 'humide, chaud et à l’ombre', 'humide et frais'], correct: 1, explication: 'Il faut de l’eau, de la chaleur et de l’ombre. Dans un sol frais, l’œuf mûrit aussi, mais plus lentement.' },
    { id: 'poumons', question: 'Pourquoi une personne infestée peut-elle tousser ?', type: 'choix', options: ['la larve passe par les poumons', 'le ver adulte vit dans les poumons', 'l’œuf reste dans la gorge'], correct: 0, explication: 'La larve va de l’intestin au sang, puis aux poumons ; elle remonte dans la gorge et est avalée. L’adulte vit dans l’intestin grêle.' },
    { id: 'retard', question: 'Pourquoi les nouveaux cas n’apparaissent-ils qu’après trois semaines environ ?', type: 'choix', options: ['les œufs doivent mûrir dans le sol', 'le ver met trois semaines à pondre'], correct: 0, explication: 'Dans le modèle, les œufs deviennent infestants 21 jours après avoir été déposés.' },
  ],
  conclusionAttendue: 'Les œufs d’ascaris sortent avec les selles et mûrissent dans le sol avant d’être avalés. Les latrines empêchent de souiller le sol ; le lavage des mains et des légumes empêche d’avaler les œufs. Le déparasitage soigne, mais sans hygiène on se réinfeste.',
  defis: [
    {
      id: 'reinfestation',
      titre: 'Soigner ne suffit pas',
      enonce: 'Montre, au jour 84, que le déparasitage seul laisse plus de cas que les latrines seules.',
      reussi: (s) => {
        const f = finales(s, 'ascaridiase');
        const dep = f.find((d) => actives(d).join() === 'deparasitage');
        const lat = f.find((d) => actives(d).join() === 'latrines');
        return dep && lat && dep.cas > lat.cas ? { ok: true, message: `Bravo : ${dep.cas} cas avec le déparasitage seul contre ${lat.cas} avec les latrines seules.` } : { ok: false, message: 'Fais un essai « déparasitage » seul et un essai « latrines » seules, jusqu’au jour 84.' };
      },
    },
    {
      id: 'quinze',
      titre: 'Moins de 15 cas',
      enonce: 'Trouve des mesures qui laissent moins de 15 cas au jour 84, et enregistre.',
      reussi: (s) => {
        const d = finales(s, 'ascaridiase').find((x) => x.cas < 15);
        return d ? { ok: true, message: `Bravo : ${d.cas} cas avec ${texteMesures(d)}.` } : { ok: false, message: 'Combine les mesures et va jusqu’au jour 84.' };
      },
    },
  ],
  limites: [LIMITE, 'Le nombre de vers par personne n’est pas modélisé : on compte seulement les porteurs.', 'Les œufs sont dessinés des milliers de fois plus grands ; les organes et les durées sont simplifiés (trois semaines pour un œuf dans un sol chaud, deux à trois mois pour un ver adulte).'],
  pistesLibres: ['Latrines et lavage des mains ensemble : combien de cas ?', 'Pourquoi la courbe monte-t-elle en escalier ?'],
  exercicesComplementaires: [{ titre: 'Prévention', enonce: 'Cite deux gestes qui empêchent d’avaler des œufs d’ascaris.', reponse: 'Se laver les mains au savon ; laver fruits et légumes à l’eau potable.' }, { titre: 'Le trajet de la larve', enonce: 'Range dans l’ordre : poumons, intestin (œuf avalé), gorge, sang, intestin (ver adulte).', reponse: 'Intestin (œuf avalé), sang, poumons, gorge, intestin (ver adulte).' }, { titre: 'Mesurer un ver', enonce: 'Une femelle mesure 25 cm et un mâle 17 cm. Quelle est la différence de longueur ?', reponse: '25 − 17 = 8 : la femelle mesure 8 cm de plus.' }],
};

export const cholera6e: Def = {
  ...commun('cholera', [
    { equipement: 'quartier', quantite: 1, role: 'Quartier fictif de 60 habitants.' },
    { equipement: 'puits', quantite: 1, role: 'Puits du quartier : l’eau peut être souillée.' },
    { equipement: 'savon', quantite: 1, role: 'Lavage des mains au savon.' },
    { equipement: 'latrine', quantite: 12, role: 'Latrines.' },
    { equipement: 'vibrion-geant', quantite: 1, role: 'Reconnaître la bactérie du choléra.' },
    { equipement: 'filtre-eau', quantite: 1, role: 'Rendre claire une eau trouble.' },
    { equipement: 'eau-javel', quantite: 1, role: 'Désinfecter une eau claire (30 minutes).' },
    { equipement: 'microscope-eau', quantite: 1, role: 'Compter les vibrions vivants.' },
  ], [
    { id: 'claire', titre: 'Claire ou potable ?', consigne: 'Va à « Eau à traiter ». Compare l’eau du puits et l’eau du robinet, sans les traiter : donne ton avis, puis regarde au microscope.', aide: '« Potable » et « Pas potable » sont dans « Réglages ».', fait: (s) => ['puits', 'robinet'].every((x) => eau(s).essais.some((d) => d.source === x && !d.traitements.length)) },
    { id: 'traiter', titre: 'Rends l’eau du marigot potable', consigne: 'Choisis les traitements et leur ordre : l’eau doit être claire et sans vibrion vivant.', aide: 'Regarde l’eau au microscope après chaque traitement. Pour recommencer, reprends de l’eau du marigot.', fait: (s) => eau(s).essais.some((d) => d.source === 'marigot' && potable(d)) },
    ...etapesChaine(3),
  ]),
  id: 'cholera-quartier-6e',
  chapitre: 'svt-6e:L11',
  chapitreTitre: 'L11 · Le choléra',
  chapitreUrl: '/bibliotheque/6e/svt/l11-le-cholera',
  titre: 'Arrêter une épidémie de choléra',
  dureeMinutes: 50,
  problematique: 'Comment arrêter la propagation du choléra dans un quartier ?',
  objectifs: ['Distinguer une eau claire d’une eau potable.', 'Choisir comment filtrer et désinfecter une eau.', 'Relier la transmission par l’eau souillée aux moyens de prévention.', 'Comparer des essais qui ne diffèrent que par une mesure.', 'Préparer un message de prévention.'],
  competences: ['Comparer', 'Lire un graphique', 'Communiquer'],
  prerequis: ['Transmission du choléra (cours L11)'],
  securite: ['Le choléra est une urgence : centre de santé tout de suite, solution de réhydratation orale en attendant.', 'L’eau de Javel se dose selon les consignes des agents de santé.'],
  hypothese: { question: 'La mesure la plus efficace sera…', propositions: ['boire de l’eau traitée', 'se laver les mains', 'utiliser des latrines'] },
  questions: [
    { id: 'eau', question: 'Par où le vibrion entre-t-il dans le corps ?', type: 'choix', options: ['par la peau', 'par la bouche', 'par une piqûre'], correct: 1, explication: 'Eau, aliments ou mains souillés portés à la bouche.' },
    { id: 'claire', question: 'Une eau claire est-elle toujours potable ?', type: 'choix', options: ['oui, on verrait les microbes', 'non, elle peut contenir des vibrions invisibles à l’œil nu'], correct: 1, explication: 'L’eau du puits souillé était claire, pourtant le microscope y a montré des vibrions.' },
    { id: 'ordre', question: 'Pourquoi filtrer l’eau trouble avant de la javelliser ?', type: 'choix', options: ['la javel agit mal dans une eau trouble', 'le filtre tue les vibrions', 'la javel rend l’eau trouble'], correct: 0, explication: 'La terre protège les microbes et consomme la javel. On filtre d’abord, on désinfecte ensuite.' },
    { id: 'vite', question: 'Pourquoi le choléra se propage-t-il si vite dans le quartier sans mesure ?', type: 'choix', options: ['tout le monde boit l’eau du même puits souillé', 'le moustique le transporte'], correct: 0, explication: 'Un seul puits souillé contamine beaucoup de personnes en quelques jours.' },
  ],
  conclusionAttendue: 'Le vibrion cholérique sort avec les selles des malades et souille l’eau et les aliments. Boire une eau potable ou traitée, se laver les mains au savon et utiliser des latrines arrêtent sa propagation.',
  defis: [
    {
      id: 'une',
      titre: 'Une seule mesure',
      enonce: 'Avec une seule mesure, garde moins de 5 cas au jour 28, et enregistre.',
      reussi: (s) => {
        const d = finales(s, 'cholera').find((x) => actives(x).length === 1 && x.cas < 5);
        return d ? { ok: true, message: `Bravo : ${nom('cholera', actives(d)[0])} : ${d.cas} cas.` } : { ok: false, message: 'Essaie chaque mesure seule jusqu’au jour 28.' };
      },
    },
    {
      id: 'filtre-seul',
      titre: 'Le piège de l’eau claire',
      enonce: 'Dans « Eau à traiter », obtiens une eau de marigot claire qui contient encore des vibrions.',
      reussi: (s) => (eau(s).essais.some((d) => d.source === 'marigot' && d.trouble <= 0.2 && d.vibrions > 0) ? { ok: true, message: 'Bravo : l’eau filtrée est claire, mais elle peut encore donner le choléra. Il faut la désinfecter.' } : { ok: false, message: 'Rends l’eau claire sans la désinfecter, puis regarde-la au microscope.' }),
    },
  ],
  limites: [LIMITE, 'Le nombre de vibrions dans l’eau et l’effet de chaque traitement sont simplifiés. Une eau sans vibrion peut contenir d’autres microbes ou des produits dangereux. Une eau du robinet peut aussi être contaminée.', 'Les vibrions sont dessinés très agrandis et colorés en bleu.', 'La gravité (déshydratation) et les soins ne sont pas modélisés.'],
  pistesLibres: ['Lavage des mains seul : l’épidémie s’arrête-t-elle ?', 'Prépare une affiche de trois gestes pour ton quartier.'],
  exercicesComplementaires: [{ titre: 'Urgence', enonce: 'Que faire en attendant d’arriver au centre de santé ?', reponse: 'Faire boire une solution de réhydratation orale (SRO).' }, { titre: 'Dans le bon ordre', enonce: 'Une famille n’a que l’eau d’un marigot. Range : attendre 30 minutes, filtrer, ajouter la javel à la dose indiquée, boire.', reponse: 'Filtrer, ajouter la javel à la dose indiquée, attendre 30 minutes, boire.' }],
};
