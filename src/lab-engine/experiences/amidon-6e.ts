/**
 * SVT 6e, leçon L4 « La production d'aliments par les végétaux chlorophylliens » (référentiel
 * `svt-6e`, fascicule ADEM SVT 6e). Expérience du cache : une feuille éclairée fabrique de
 * l'amidon dans ses seules parties vertes. Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { paillasseDepart, type Paillasse, type Zone } from '../models/amidon/modele';
import type { ObservationAmidon, ResultatAmidon } from '../models/amidon/moteur';
import { texteCouleur } from '../models/amidon/moteur';

export type EtatAmidon = EtatSession<Paillasse, ResultatAmidon, ObservationAmidon | null>;

const obs = (s: EtatAmidon) => s.mesures.map((m) => m.donnees).filter((d): d is ObservationAmidon => !!d && d.lisible);
/** Observation « expérience du cache » réussie : obscurité préalable, cache, au moins 4 h de lumière. */
const obsCache = (s: EtatAmidon) => obs(s).find((d) => d.obscuritePrealable && d.cache && d.heuresLumiere >= 4) ?? null;
const feuilleEnTest = (s: EtatAmidon) => s.montage.feuilles.find((f) => f.id === s.montage.enTest) ?? null;
const zone = (z: Zone) => (s: EtatAmidon) => {
  const o = obsCache(s);
  return o ? o.zones[z] : null;
};

export const amidon6e: DefinitionExperience<Paillasse, ResultatAmidon, ObservationAmidon | null> = {
  id: 'amidon-feuille-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'amidon-feuille',
  modele: { id: 'amidon-feuille', version: '1.0.0', documentation: 'docs/lab/modeles/amidon-feuille.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L4',
  chapitreTitre: 'L4 · La production d’aliments par les végétaux chlorophylliens',
  chapitreUrl: '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens',
  titre: 'Une feuille éclairée fabrique-t-elle de l’amidon ?',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Dans quelles conditions une feuille verte fabrique-t-elle de l’amidon ?',
  objectifs: [
    'Mettre en évidence l’amidon dans une feuille avec l’eau iodée.',
    'Montrer que la lumière est nécessaire à la fabrication de l’amidon.',
    'Montrer que seules les parties vertes (chlorophylle) en fabriquent.',
    'Expliquer le rôle de chaque étape du protocole (obscurité, décoloration).',
  ],
  competences: ['Suivre un protocole expérimental', 'Observer et noter un résultat', 'Comparer avec un témoin', 'Conclure'],
  prerequis: ['Un être vivant se nourrit', 'L’eau iodée colore l’amidon en bleu-noir'],
  materiel: [
    { equipement: 'plante-panachee', quantite: 1, role: 'Fournit des feuilles avec une partie verte et une partie blanche.' },
    { equipement: 'lampe-eclairage', quantite: 1, role: 'Éclaire la plante pendant la durée choisie.' },
    { equipement: 'cache-aluminium', quantite: 1, role: 'Prive de lumière une partie de la feuille (témoin).' },
    { equipement: 'bain-alcool', quantite: 1, role: 'Décolore la feuille pour lire le test.' },
    { equipement: 'eau-iodee', quantite: 1, role: 'Révèle l’amidon (bleu-noir).' },
  ],
  securite: ['En classe, l’alcool est chauffé au bain-marie par l’enseignant, loin de toute flamme.', 'L’eau iodée tache : blouse et gants.'],
  hypothese: {
    question: 'Une feuille fabrique-t-elle de l’amidon partout, même à l’ombre et dans ses parties blanches ?',
    propositions: ['Oui, partout dans la feuille.', 'Seulement dans les parties vertes éclairées.', 'Seulement dans les parties blanches.'],
  },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la plante, la lampe, le cache, le bain d’alcool et l’eau iodée pour lire leur rôle.', aide: 'Leur présentation s’affiche dans le panneau Réglages.', fait: (s) => ['plante-panachee', 'lampe-eclairage', 'cache-aluminium', 'bain-alcool', 'eau-iodee'].every((x) => s.vus.includes(x)) },
    { id: 'obscurite', titre: 'Mets la plante à l’obscurité', consigne: 'Place la plante 48 h dans un placard noir : ses feuilles épuisent l’amidon qu’elles contenaient.', aide: 'Bouton « 48 h à l’obscurité » de la paillasse.', fait: (s) => s.montage.plante.obscurite48h },
    { id: 'cache', titre: 'Pose le cache', consigne: 'Pose le cache en aluminium sur la feuille F1 (sur les deux faces).', aide: 'Touche F1, puis « Poser le cache ».', fait: (s) => s.montage.feuilles.some((f) => f.cache) },
    { id: 'eclairer', titre: 'Éclaire la plante', consigne: 'Allume la lampe et laisse passer au moins 4 h.', aide: 'Allume la lampe puis touche « + 1 h » ou « + 4 h ».', fait: (s) => s.montage.feuilles.some((f) => f.cache && f.heuresLumiere >= 4) },
    { id: 'prelever', titre: 'Prélève la feuille', consigne: 'Cueille la feuille qui porte le cache et retire le cache.', aide: 'Touche la feuille F1 puis « Prélever ».', fait: (s) => s.montage.feuilles.some((f) => f.prelevee && f.cache) },
    { id: 'decolorer', titre: 'Décolore la feuille', consigne: 'Plonge-la dans l’eau bouillante, puis dans l’alcool chaud : elle devient blanchâtre.', aide: 'Boutons « Eau bouillante » puis « Alcool chaud ».', fait: (s) => !!feuilleEnTest(s)?.test.includes('alcool') && !!feuilleEnTest(s)?.test.includes('eau-bouillante') },
    { id: 'iode', titre: 'Fais le test à l’eau iodée', consigne: 'Rince la feuille et recouvre-la d’eau iodée. Observe chaque partie.', aide: 'Boutons « Rincer » puis « Eau iodée ».', fait: (s) => !!feuilleEnTest(s)?.test.includes('eau-iodee') },
    { id: 'noter', titre: 'Note ton observation', consigne: 'Enregistre l’observation : la couleur de chaque partie de la feuille est notée dans le tableau.', aide: 'Bouton « Enregistrer la mesure ».', fait: (s) => obsCache(s) !== null },
  ],
  questions: [
    { id: 'eclairee', question: 'Quelle couleur prend la partie verte éclairée ?', type: 'choix', options: ['bleu-noir', 'brun-jaune', 'verte'], correct: 0, explication: 'Bleu-noir : elle contient de l’amidon, fabriqué à la lumière.' },
    { id: 'cachee', question: 'Quelle couleur prend la partie verte qui était sous le cache ?', type: 'choix', options: ['bleu-noir', 'brun-jaune', 'verte'], correct: 1, explication: 'Brun-jaune, la couleur de l’eau iodée : sans lumière, pas d’amidon. C’est le témoin de l’expérience.' },
    { id: 'blanche', question: 'Et la partie blanche de la feuille ?', type: 'choix', options: ['bleu-noir', 'brun-jaune'], correct: 1, explication: 'Brun-jaune : sans chlorophylle, la feuille ne fabrique pas d’amidon, même éclairée.' },
    { id: 'obscurite', question: 'Pourquoi met-on la plante 48 h à l’obscurité au début ?', type: 'choix', options: ['Pour qu’elle pousse mieux', 'Pour que ses feuilles n’aient plus d’amidon avant l’expérience', 'Pour tuer les cellules'], correct: 1, explication: 'Sans cette étape, on trouverait aussi l’amidon fabriqué les jours précédents, même sous le cache.' },
  ],
  conclusionAttendue: 'Une feuille ne fabrique de l’amidon que dans ses parties vertes (chlorophylle) et à la lumière. Les végétaux chlorophylliens fabriquent leur propre matière : ils sont autotrophes.',
  defis: [
    {
      id: 'sans-obscurite',
      titre: 'Et sans placard ?',
      enonce: 'Refais l’expérience du cache SANS mettre la plante à l’obscurité, puis enregistre ton observation. Explique pourquoi la partie cachée devient bleu-noire.',
      reussi: (s) => {
        const o = obs(s).find((d) => !d.obscuritePrealable && d.cache);
        return o ? { ok: o.zones['verte-cachee'] === 'bleu-noir', message: o.zones['verte-cachee'] === 'bleu-noir' ? 'Exact : la partie cachée contient l’amidon fabriqué avant l’expérience. C’est pourquoi on commence par 48 h d’obscurité.' : '' } : { ok: false, message: 'Il faut une observation lisible d’une feuille avec cache, sans obscurité préalable.' };
      },
    },
    {
      id: 'duree',
      titre: 'Combien de temps de lumière ?',
      enonce: 'Après 48 h d’obscurité, compare une feuille éclairée 2 h et une feuille éclairée au moins 4 h (prélève la première, puis continue d’éclairer).',
      reussi: (s) => {
        const o = obs(s).filter((d) => d.obscuritePrealable);
        const court = o.find((d) => d.heuresLumiere < 4 && d.zones['verte-eclairee'] === 'brun-jaune');
        const long = o.find((d) => d.heuresLumiere >= 4 && d.zones['verte-eclairee'] === 'bleu-noir');
        return court && long ? { ok: true, message: `Bien vu : après ${court.heuresLumiere} h, pas encore d’amidon décelable ; après ${long.heuresLumiere} h, la partie verte est bleu-noire.` } : { ok: false, message: 'Il faut deux observations lisibles : une feuille éclairée moins de 4 h, une autre au moins 4 h.' };
      },
    },
  ],
  limites: [
    'Modèle qualitatif : l’amidon est « présent » ou « absent » ; dans la réalité, la coloration s’intensifie progressivement.',
    'Durées indicatives (48 h d’obscurité, 4 h d’éclairement), qui varient selon la plante et la lumière.',
    'La paillasse ne montre pas le rôle du dioxyde de carbone, étudié plus tard.',
  ],
  pistesLibres: ['Teste une feuille sans cache.', 'Teste une feuille sans la décolorer : que vois-tu ?', 'Éclaire moins de 4 h après l’obscurité.'],
  exercicesComplementaires: [
    { titre: 'Interpréter', enonce: 'Un élève trouve une feuille entièrement brun-jaune après l’eau iodée, alors qu’elle a été éclairée 6 h. Propose deux explications.', reponse: 'La feuille était peut-être entièrement blanche (sans chlorophylle), ou elle était restée sous un cache / à l’obscurité.' },
    { titre: 'Le témoin', enonce: 'À quoi sert la partie de feuille placée sous le cache ?', reponse: 'C’est le témoin : elle ne diffère de la partie éclairée que par la lumière, ce qui permet de conclure sur le rôle de la lumière.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', 'aucune feuille en test', '—', '—', '—'];
      const cond = `${d.obscuritePrealable ? '48 h d’obscurité' : 'sans obscurité'} ; ${d.cache ? 'cache' : 'sans cache'} ; ${d.heuresLumiere} h de lumière`;
      const z = (k: Zone) => (d.lisible ? texteCouleur(d.zones[k]) : 'illisible (non décolorée)');
      return [String(m.n), d.feuille, cond, z('verte-eclairee'), d.cache ? z('verte-cachee') : 'pas de cache', z('blanche')];
    });
    const o = obsCache(s);
    const interpretation = o
      ? [
          `Partie verte éclairée : ${texteCouleur(o.zones['verte-eclairee'])} → ${o.zones['verte-eclairee'] === 'bleu-noir' ? 'amidon présent' : 'pas d’amidon'}.`,
          `Partie verte sous le cache : ${texteCouleur(o.zones['verte-cachee'])} → ${o.zones['verte-cachee'] === 'bleu-noir' ? 'amidon présent' : 'pas d’amidon : la lumière est nécessaire'}.`,
          `Partie blanche : ${texteCouleur(o.zones.blanche)} → pas d’amidon : la chlorophylle est nécessaire.`,
        ]
      : [];
    return { colonnes: ['n°', 'Feuille', 'Conditions', 'Partie verte éclairée', 'Partie verte cachée', 'Partie blanche'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  montageInitial: () => paillasseDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};

export const zonesAttendues = { eclairee: zone('verte-eclairee'), cachee: zone('verte-cachee') };
