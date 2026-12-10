/**
 * SVT 6e, leçon L2 « Classification et répartition des êtres vivants ».
 * Atelier : boîte à choix ; où vont les cloportes quand on change l'humidité ou la lumière d'un
 * compartiment ? On ne fait varier qu'un facteur à la fois, avec un témoin. Contenu original
 * SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { lireNombre } from '../core/unites';
import { NOMBRE, boiteDepart, texteCompartiment, type Boite, type Compartiment } from '../models/choix/modele';
import type { MesureChoix, ResultatChoix } from '../models/choix/moteur';

type Etat = EtatSession<Boite, ResultatChoix, MesureChoix>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureChoix => !!d && d.t >= 10);
const egal = (a: Compartiment, b: Compartiment) => a.humide === b.humide && a.sombre === b.sombre;
const seul = (d: MesureChoix, f: 'humide' | 'sombre') => d.A[f] !== d.B[f] && d.A[f === 'humide' ? 'sombre' : 'humide'] === d.B[f === 'humide' ? 'sombre' : 'humide'];

export const choix6e: DefinitionExperience<Boite, ResultatChoix, MesureChoix> = {
  id: 'boite-choix-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'boite-choix',
  modele: { id: 'boite-choix', version: '1.0.0', documentation: 'docs/lab/modeles/boite-choix.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L2',
  chapitreTitre: 'L2 · Classification et répartition des êtres vivants',
  chapitreUrl: '/bibliotheque/6e/svt/l2-classification-et-repartition-des-etres-vivants',
  titre: 'Où vont les cloportes ?',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Pourquoi trouve-t-on les cloportes sous les pierres et les feuilles mortes, et pas en plein soleil ?',
  objectifs: ['Montrer que la répartition d’un être vivant dépend des conditions du milieu.', 'Ne faire varier qu’un facteur à la fois.', 'Comprendre le rôle d’un témoin.'],
  competences: ['Formuler une hypothèse', 'Concevoir une expérience à un seul facteur', 'Compter et comparer', 'Conclure'],
  prerequis: ['Les composantes de l’environnement (L1)'],
  materiel: [
    { equipement: 'boite-choix', quantite: 1, role: 'Boîte à deux compartiments reliés par une ouverture.' },
    { equipement: 'cloportes', quantite: NOMBRE, role: 'Petits crustacés terrestres, posés au milieu de la boîte.' },
    { equipement: 'papier-humide', quantite: 1, role: 'Rend un compartiment humide.' },
    { equipement: 'cache-carton', quantite: 1, role: 'Rend un compartiment sombre.' },
  ],
  securite: ['Manipuler les cloportes avec douceur (pinceau, cuillère) ; les relâcher là où on les a trouvés à la fin.'],
  hypothese: { question: 'Les cloportes préfèrent…', propositions: ['un endroit sec et éclairé', 'un endroit humide et sombre', 'ils se répartissent au hasard'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la boîte, les cloportes, le papier humide et le cache.', aide: 'Dans la boîte à matériel.', fait: (s) => ['boite-choix', 'cloportes', 'papier-humide', 'cache-carton'].every((x) => s.vus.includes(x)) },
    { id: 'temoin', titre: 'Le témoin', consigne: 'Laisse A et B identiques (secs, éclairés). Attends au moins 10 min, compte et enregistre.', aide: '« Attendre 5 min » deux fois.', fait: (s) => toutes(s).some((d) => egal(d.A, d.B)) },
    { id: 'humidite', titre: 'Seulement l’humidité', consigne: 'Mets du papier humide dans A seulement (la lumière reste la même des deux côtés). Attends 10 min, enregistre.', aide: 'Un seul facteur change entre A et B.', fait: (s) => toutes(s).some((d) => seul(d, 'humide')) },
    { id: 'lumiere', titre: 'Seulement la lumière', consigne: 'Cette fois A et B sont secs ; mets le cache sur A seulement. Attends 10 min, enregistre.', aide: 'Remets A au sec d’abord.', fait: (s) => toutes(s).some((d) => seul(d, 'sombre')) },
  ],
  questions: [
    { id: 'humide', question: 'Les cloportes préfèrent-ils le côté sec ou humide ?', type: 'choix', options: ['sec', 'humide', 'ni l’un ni l’autre'], correct: 1, explication: 'Avec la même lumière des deux côtés, la plupart vont du côté humide.' },
    { id: 'lumiere', question: 'Et pour la lumière ?', type: 'choix', options: ['éclairé', 'sombre', 'ni l’un ni l’autre'], correct: 1, explication: 'Avec la même humidité, la plupart vont du côté sombre.' },
    { id: 'temoin', question: 'À quoi sert l’essai avec deux compartiments identiques ?', type: 'choix', options: ['à rien', 'à montrer que, sans différence, les cloportes se répartissent à peu près moitié-moitié', 'à fatiguer les cloportes'], correct: 1, explication: 'C’est le témoin : il montre que la boîte elle-même n’attire pas les cloportes d’un côté.' },
  ],
  conclusionAttendue: 'Les cloportes se rassemblent du côté humide et du côté sombre : leur répartition dépend de l’humidité et de la lumière du milieu. C’est pourquoi on les trouve sous les pierres, les pots et les feuilles mortes. Pour le montrer, on ne fait varier qu’un facteur à la fois et on compare avec un témoin.',
  defis: [
    {
      id: 'presque-tous',
      titre: 'Presque tous du même côté',
      enonce: `Règle la boîte pour qu’après au moins 10 minutes, au moins ${NOMBRE - 2} cloportes sur ${NOMBRE} soient du même côté, puis enregistre.`,
      reussi: (s) => {
        const d = toutes(s).find((x) => Math.max(x.nA, x.nB) >= NOMBRE - 2);
        return d ? { ok: true, message: `Bravo : ${Math.max(d.nA, d.nB)} cloportes du côté ${texteCompartiment(d.nA > d.nB ? d.A : d.B)}.` } : { ok: false, message: 'Combine les deux conditions qu’ils préfèrent d’un côté, et les deux contraires de l’autre.' };
      },
    },
    {
      id: 'prevoir',
      titre: 'Prévoir puis vérifier',
      enonce: 'A est humide et éclairé, B est sec et éclairé. Combien de cloportes prévois-tu en A après 10 min ? Saisis ta prévision, puis fais l’expérience et enregistre.',
      reponse: { label: 'Prévision en A', unite: 'cloportes' },
      reussi: (s) => {
        const v = lireNombre(s.reponseDefi);
        if (v === null) return { ok: false, message: 'Saisis ta prévision.' };
        const d = toutes(s).find((x) => x.A.humide && !x.A.sombre && !x.B.humide && !x.B.sombre);
        if (!d) return { ok: false, message: 'Fais l’expérience (A humide et éclairé, B sec et éclairé, 10 min) et enregistre.' };
        return Math.abs(v - d.nA) <= 3 ? { ok: true, message: `Bien prévu : ${d.nA} en A, tu avais dit ${v}.` } : { ok: false, message: `Il y en a ${d.nA} en A. Les cloportes préfèrent nettement l’humidité.` };
      },
    },
  ],
  limites: ['Les déplacements sont tirés au hasard selon des préférences fixées par le modèle (humidité un peu plus attractive que l’obscurité) : les poids sont des hypothèses, à vérifier par l’observation réelle.', 'La température et la nourriture ne sont pas prises en compte.'],
  pistesLibres: ['Refais plusieurs fois le même essai : les nombres sont-ils toujours les mêmes ? Pourquoi faire la moyenne ?', 'Que se passe-t-il si A est humide mais éclairé, et B sec mais sombre ?'],
  exercicesComplementaires: [
    { titre: 'Un seul facteur', enonce: 'Un élève met A humide et sombre, B sec et éclairé. Peut-il dire si c’est la lumière qui attire les cloportes ?', reponse: 'Non : deux facteurs changent en même temps.' },
    { titre: 'Classer', enonce: 'Le cloporte a des pattes articulées et une carapace, pas de colonne vertébrale. Vertébré ou invertébré ?', reponse: 'Invertébré (c’est un crustacé).' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'A', 'B', 'Temps (min)', 'En A', 'En B'],
    lignes: s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
      return [String(m.n), texteCompartiment(d.A), texteCompartiment(d.B), String(d.t), d.t ? String(d.nA) : '—', d.t ? String(d.nB) : '—'];
    }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => (egal(d.A, d.B) ? `Témoin : ${d.nA} / ${d.nB}, à peu près moitié-moitié.` : `${d.nA > d.nB ? 'A' : 'B'} (${texteCompartiment(d.nA > d.nB ? d.A : d.B)}) attire ${Math.max(d.nA, d.nB)} cloportes sur ${NOMBRE}.`)),
  }),
  montageInitial: () => boiteDepart(1),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
