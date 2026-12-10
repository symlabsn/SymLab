/**
 * SVT 6e, leçons L9 (paludisme), L10 (ascaridiase) et L11 (choléra).
 * Un atelier par leçon sur le même moteur « quartier et santé » : comparer l'évolution des malades
 * d'un quartier fictif sans mesure, avec une mesure, puis avec toutes. Nombres illustratifs.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { DUREE, MESURES, NOM_MALADES, quartierDepart, texteMesures, type Maladie, type Quartier } from '../models/quartier/modele';
import type { MesureQuartier, ResultatQuartier } from '../models/quartier/moteur';

type Etat = EtatSession<Quartier, ResultatQuartier, MesureQuartier>;
type Def = DefinitionExperience<Quartier, ResultatQuartier, MesureQuartier>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureQuartier => !!d);
const actives = (d: MesureQuartier) => Object.keys(d.mesures).filter((k) => d.mesures[k]);
const nom = (mal: Maladie, id: string) => MESURES[mal].find((x) => x.id === id)?.nom.toLowerCase() ?? id;

function commun(mal: Maladie, materiel: Def['materiel']): Pick<Def, 'version' | 'statut' | 'revues' | 'moteur' | 'modele' | 'discipline' | 'disciplineLabel' | 'classe' | 'modes' | 'protocole' | 'analyse' | 'montageInitial' | 'boite' | 'materiel'> {
  const D = DUREE[mal];
  const ids = MESURES[mal].map((x) => x.id);
  return {
    version: '1.0.0',
    statut: 'a-verifier-scientifiquement',
    revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
    moteur: 'quartier-sante',
    modele: { id: 'quartier-sante', version: '1.0.0', documentation: 'docs/lab/modeles/quartier-sante.md' },
    discipline: 'svt',
    disciplineLabel: 'SVT',
    classe: '6e',
    modes: ['guide', 'libre', 'defi'],
    materiel,
    protocole: [
      { id: 'materiel', titre: 'Découvre le quartier', consigne: 'Touche chaque élément de la boîte à matériel et lis sa fiche.', aide: 'Dans la boîte à matériel.', fait: (s) => materiel.every((m) => s.vus.includes(m.equipement)) },
      { id: 'sans', titre: 'Sans prévention', consigne: `Sans aucune mesure, fais passer le temps jusqu’au jour ${D} et enregistre.`, aide: 'Regarde la courbe des malades dans la vue 2D.', fait: (s) => toutes(s).some((d) => d.jour >= D && actives(d).length === 0) },
      { id: 'une', titre: 'Une mesure à la fois', consigne: `Recommence avec une seule mesure ; essaie-en au moins deux différentes, en enregistrant au jour ${D}.`, aide: 'Une seule case cochée par essai, pour savoir ce qui agit.', fait: (s) => new Set(toutes(s).filter((d) => d.jour >= D && actives(d).length === 1).map((d) => actives(d)[0])).size >= 2 },
      { id: 'toutes', titre: 'Toutes les mesures', consigne: `Coche toutes les mesures, va au jour ${D} et enregistre.`, aide: 'Compare le nombre de cas avec ton premier essai.', fait: (s) => toutes(s).some((d) => d.jour >= D && ids.every((i) => d.mesures[i])) },
    ],
    analyse: (s) => {
      const ms = toutes(s);
      const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
      for (const d of ms) {
        const k = `${d.graine}|${actives(d).join('+')}`;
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
    { equipement: 'microscope', quantite: 1, role: 'Observer le plasmodium dans une goutte de sang (schéma).' },
  ]),
  id: 'paludisme-quartier-6e',
  chapitre: 'svt-6e:L9',
  chapitreTitre: 'L9 · Le paludisme',
  chapitreUrl: '/bibliotheque/6e/svt/l9-le-paludisme',
  titre: 'Protéger un quartier du paludisme',
  dureeMinutes: 35,
  problematique: 'Quelles mesures réduisent le nombre de malades du paludisme dans un quartier ?',
  objectifs: ['Relier la transmission (plasmodium, anophèle) aux moyens de prévention.', 'Comparer des essais qui ne diffèrent que par une mesure.', 'Lire une courbe d’évolution du nombre de cas.'],
  competences: ['Formuler une hypothèse', 'Comparer', 'Lire un graphique', 'Argumenter'],
  prerequis: ['Cycle du moustique (cours L9)'],
  securite: ['Toute fièvre doit faire consulter rapidement un agent de santé : on ne se soigne pas seul.'],
  hypothese: { question: 'La mesure la plus efficace sera…', propositions: ['dormir sous une moustiquaire imprégnée', 'supprimer les eaux stagnantes', 'se soigner vite', 'aucune : il faut les combiner'] },
  questions: [
    { id: 'vecteur', question: 'Quel est le vecteur du paludisme ?', type: 'choix', options: ['la mouche', 'l’anophèle femelle', 'le plasmodium'], correct: 1, explication: 'Le moustique transporte le plasmodium, l’agent pathogène.' },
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
  ],
  limites: [LIMITE],
  pistesLibres: ['Moustiquaires seules : la maladie disparaît-elle ?', 'Recommence le même essai : le nombre de cas change-t-il beaucoup ?'],
  exercicesComplementaires: [{ titre: 'Cycle', enonce: 'Range dans l’ordre : nymphe, œuf, adulte, larve.', reponse: 'Œuf, larve, nymphe, adulte.' }],
};

export const ascaridiase6e: Def = {
  ...commun('ascaridiase', [
    { equipement: 'quartier', quantite: 1, role: 'Quartier fictif de 60 habitants.' },
    { equipement: 'latrine', quantite: 12, role: 'Latrines : les selles ne souillent plus le sol.' },
    { equipement: 'savon', quantite: 1, role: 'Lavage des mains au savon.' },
    { equipement: 'microscope', quantite: 1, role: 'Observer les œufs d’ascaris (schéma).' },
  ]),
  id: 'ascaridiase-quartier-6e',
  chapitre: 'svt-6e:L10',
  chapitreTitre: 'L10 · L’ascaridiase',
  chapitreUrl: '/bibliotheque/6e/svt/l10-l-ascaridiase',
  titre: 'Couper le cycle de l’ascaris',
  dureeMinutes: 35,
  problematique: 'Comment empêcher les œufs d’ascaris de passer du sol à la bouche ?',
  objectifs: ['Relier le cycle de l’ascaris (œufs qui mûrissent dans le sol) aux moyens de prévention.', 'Comparer des essais qui ne diffèrent que par une mesure.', 'Comprendre que soigner sans hygiène ne suffit pas.'],
  competences: ['Comparer', 'Lire un graphique', 'Argumenter'],
  prerequis: ['Cycle de l’ascaris (cours L10)'],
  securite: ['Le déparasitage se fait sur conseil d’un agent de santé.'],
  hypothese: { question: 'Le déparasitage de tout le quartier, sans autre mesure, suffira-t-il ?', propositions: ['oui, plus personne n’aura de vers', 'non, on se réinfestera avec les œufs du sol'] },
  questions: [
    { id: 'direct', question: 'L’ascaridiase se transmet-elle directement d’une personne à une autre ?', type: 'choix', options: ['oui', 'non, l’œuf doit d’abord mûrir dans le sol'], correct: 1, explication: 'Il faut quelques semaines dans le sol pour que l’œuf devienne infestant.' },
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
  ],
  limites: [LIMITE, 'Le nombre de vers par personne n’est pas modélisé : on compte seulement les porteurs.'],
  pistesLibres: ['Latrines et lavage des mains ensemble : combien de cas ?', 'Pourquoi la courbe monte-t-elle en escalier ?'],
  exercicesComplementaires: [{ titre: 'Prévention', enonce: 'Cite deux gestes qui empêchent d’avaler des œufs d’ascaris.', reponse: 'Se laver les mains au savon ; laver fruits et légumes à l’eau potable.' }],
};

export const cholera6e: Def = {
  ...commun('cholera', [
    { equipement: 'quartier', quantite: 1, role: 'Quartier fictif de 60 habitants.' },
    { equipement: 'puits', quantite: 1, role: 'Puits du quartier : l’eau peut être souillée.' },
    { equipement: 'savon', quantite: 1, role: 'Lavage des mains au savon.' },
    { equipement: 'latrine', quantite: 12, role: 'Latrines.' },
  ]),
  id: 'cholera-quartier-6e',
  chapitre: 'svt-6e:L11',
  chapitreTitre: 'L11 · Le choléra',
  chapitreUrl: '/bibliotheque/6e/svt/l11-le-cholera',
  titre: 'Arrêter une épidémie de choléra',
  dureeMinutes: 30,
  problematique: 'Comment arrêter la propagation du choléra dans un quartier ?',
  objectifs: ['Relier la transmission par l’eau souillée aux moyens de prévention.', 'Comparer des essais qui ne diffèrent que par une mesure.', 'Préparer un message de prévention.'],
  competences: ['Comparer', 'Lire un graphique', 'Communiquer'],
  prerequis: ['Transmission du choléra (cours L11)'],
  securite: ['Le choléra est une urgence : centre de santé tout de suite, solution de réhydratation orale en attendant.', 'L’eau de Javel se dose selon les consignes des agents de santé.'],
  hypothese: { question: 'La mesure la plus efficace sera…', propositions: ['boire de l’eau traitée', 'se laver les mains', 'utiliser des latrines'] },
  questions: [
    { id: 'eau', question: 'Par où le vibrion entre-t-il dans le corps ?', type: 'choix', options: ['par la peau', 'par la bouche', 'par une piqûre'], correct: 1, explication: 'Eau, aliments ou mains souillés portés à la bouche.' },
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
  ],
  limites: [LIMITE, 'La gravité (déshydratation) et les soins ne sont pas modélisés.'],
  pistesLibres: ['Lavage des mains seul : l’épidémie s’arrête-t-elle ?', 'Prépare une affiche de trois gestes pour ton quartier.'],
  exercicesComplementaires: [{ titre: 'Urgence', enonce: 'Que faire en attendant d’arriver au centre de santé ?', reponse: 'Faire boire une solution de réhydratation orale (SRO).' }],
};
