/**
 * SVT 6e, leçon L4 « La production d'aliments par les végétaux chlorophylliens » (référentiel
 * `svt-6e`, fascicule ADEM SVT 6e, fiche SV6-04 des directives de 2026-12-17). Deux plantes sous
 * cloche : on fait varier la lumière, l'eau et le dioxyde de carbone, on suit les capteurs de CO₂
 * et on teste les feuilles à l'eau iodée (témoin et expérience). Contenu original SymLab, à relire
 * par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { paillasseDepart, type Paillasse, type Zone } from '../models/amidon/modele';
import type { ObservationAmidon, ObservationFeuille, ResultatAmidon } from '../models/amidon/moteur';
import { texteConditions, texteCouleur } from '../models/amidon/moteur';

export type EtatAmidon = EtatSession<Paillasse, ResultatAmidon, ObservationAmidon>;

/** Feuilles testées et lisibles (décolorées puis traitées à l'eau iodée). */
const obs = (s: EtatAmidon) => s.mesures.map((m) => m.donnees?.feuille).filter((d): d is ObservationFeuille => !!d && d.lisible);
const reference = (d: ObservationFeuille) => d.lumiere === 100 && d.arrosage === 'arrosee' && d.air === 'normal';
/** Feuille témoin de la cloche A : obscurité préalable, cache, conditions de référence, au moins 4 h de lumière. */
const obsTemoin = (s: EtatAmidon) => obs(s).find((d) => d.cloche === 'A' && d.obscuritePrealable && d.cache && reference(d) && d.heuresLumiere >= 4) ?? null;
/** Feuille de la cloche B privée de CO₂ par la potasse, éclairée au moins 4 h. */
const obsPotasse = (s: EtatAmidon) => obs(s).find((d) => d.cloche === 'B' && d.obscuritePrealable && d.air === 'potasse' && d.lumiere > 0 && d.heuresLumiere >= 4) ?? null;
const RANG = { 'brun-jaune': 0, 'bleu-pale': 1, 'bleu-noir': 2 } as Record<string, number>;
const rang = (d: ObservationFeuille) => RANG[d.zones['verte-eclairee']] ?? -1;
const zone = (z: Zone) => (s: EtatAmidon) => obsTemoin(s)?.zones[z] ?? null;

export const amidon6e: DefinitionExperience<Paillasse, ResultatAmidon, ObservationAmidon> = {
  id: 'amidon-feuille-6e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'amidon-feuille',
  modele: { id: 'amidon-feuille', version: '2.0.0', documentation: 'docs/lab/modeles/amidon-feuille.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L4',
  chapitreTitre: 'L4 · La production d’aliments par les végétaux chlorophylliens',
  chapitreUrl: '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens',
  titre: 'Plantes sous cloche : de quoi une feuille a-t-elle besoin pour fabriquer de l’amidon ?',
  dureeMinutes: 45,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De quoi une plante verte a-t-elle besoin pour fabriquer sa propre matière (l’amidon) ?',
  objectifs: [
    'Mettre en évidence l’amidon dans une feuille avec l’eau iodée.',
    'Montrer que la lumière, le dioxyde de carbone, l’eau et la chlorophylle sont nécessaires à la fabrication de l’amidon.',
    'Lire un capteur de CO₂ : la plante éclairée absorbe le dioxyde de carbone de l’air.',
    'Comparer un témoin et une expérience qui ne diffèrent que par un seul facteur.',
  ],
  competences: ['Suivre un protocole expérimental', 'Ne changer qu’un facteur à la fois', 'Lire un capteur et une courbe', 'Comparer avec un témoin', 'Conclure'],
  prerequis: ['Un être vivant se nourrit', 'L’eau iodée colore l’amidon en bleu-noir'],
  materiel: [
    { equipement: 'plante-panachee', quantite: 2, role: 'Deux plantes identiques : feuilles à centre vert et bordure blanche.' },
    { equipement: 'cloche-verre', quantite: 2, role: 'Enferme chaque plante avec un air dont on choisit la composition.' },
    { equipement: 'lampe-eclairage', quantite: 2, role: 'Éclaire chaque plante (0, 25, 50 ou 100 %).' },
    { equipement: 'potasse', quantite: 1, role: 'Absorbe le dioxyde de carbone de l’air de la cloche.' },
    { equipement: 'bicarbonate-co2', quantite: 1, role: 'Enrichit l’air de la cloche en dioxyde de carbone.' },
    { equipement: 'capteur-co2', quantite: 2, role: 'Mesure le dioxyde de carbone dans chaque cloche (ppm).' },
    { equipement: 'cache-aluminium', quantite: 1, role: 'Prive de lumière une partie d’une feuille (témoin).' },
    { equipement: 'bain-alcool', quantite: 1, role: 'Décolore la feuille pour lire le test.' },
    { equipement: 'eau-iodee', quantite: 1, role: 'Révèle l’amidon (bleu-noir).' },
  ],
  securite: [
    'La potasse est corrosive : elle est placée sous la cloche par l’enseignant, avec des gants.',
    'En classe, l’alcool est chauffé au bain-marie par l’enseignant, loin de toute flamme.',
    'L’eau iodée tache : blouse et gants.',
  ],
  hypothese: {
    question: 'De quoi la feuille a-t-elle besoin pour fabriquer de l’amidon ?',
    propositions: ['De lumière seulement.', 'De lumière, de dioxyde de carbone et d’eau, dans ses parties vertes.', 'De rien : elle en contient toujours.'],
  },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la plante, la cloche, la potasse et le capteur de CO₂ pour lire leur rôle.', aide: 'Leur présentation s’affiche dans le panneau Réglages.', fait: (s) => ['plante-panachee', 'cloche-verre', 'potasse', 'capteur-co2'].every((x) => s.vus.includes(x)) },
    { id: 'obscurite', titre: 'Mets les plantes à l’obscurité', consigne: 'Place les deux plantes 48 h dans un placard noir : leurs feuilles épuisent l’amidon qu’elles contenaient.', aide: 'Bouton « 48 h à l’obscurité ».', fait: (s) => s.montage.obscurite48h },
    { id: 'cache', titre: 'Pose un cache dans la cloche A', consigne: 'Pose le cache en aluminium sur une feuille de la plante A (sur les deux faces).', aide: 'Touche la feuille A1, puis « Poser le cache ».', fait: (s) => s.montage.feuilles.some((f) => f.cloche === 'A' && f.cache) },
    {
      id: 'potasse',
      titre: 'Prive la cloche B de CO₂',
      consigne: 'Place la coupelle de potasse sous la cloche B. La cloche A garde l’air normal : c’est le témoin. Rien d’autre ne doit différer.',
      aide: 'Réglages de la cloche B : Air → Potasse.',
      fait: (s) => (s.montage.cloches.B.air === 'potasse' && s.montage.cloches.A.air === 'normal' && s.resultat.differences.length === 1) || obsPotasse(s) !== null,
    },
    {
      id: 'eclairer',
      titre: 'Éclaire les deux cloches',
      consigne: 'Allume les deux lampes à 100 % et laisse passer au moins 4 h. Regarde les capteurs de CO₂.',
      aide: 'Bouton « Allumer les lampes », puis « + 1 h » ou « Lancer l’horloge ».',
      fait: (s) => s.montage.feuilles.some((f) => f.cloche === 'A' && f.cache && f.heuresLumiere >= 4) && s.montage.feuilles.some((f) => f.cloche === 'B' && f.heuresLumiere >= 4),
    },
    { id: 'tester-a', titre: 'Teste la feuille témoin', consigne: 'Prélève la feuille de la cloche A qui porte le cache, décolore-la, fais le test à l’eau iodée et enregistre l’observation.', aide: 'Prélever, puis Eau bouillante, Alcool chaud, Rincer, Eau iodée, puis « Enregistrer la mesure ».', fait: (s) => obsTemoin(s) !== null },
    { id: 'tester-b', titre: 'Teste une feuille de la cloche B', consigne: 'Range la feuille A, prélève une feuille de la cloche B, fais le même test et enregistre l’observation.', aide: '« Ranger la feuille », touche B1, puis le même test.', fait: (s) => obsPotasse(s) !== null },
  ],
  questions: [
    { id: 'eclairee', question: 'Cloche A : quelle couleur prend la partie verte éclairée ?', type: 'choix', options: ['bleu-noir', 'brun-jaune', 'verte'], correct: 0, explication: 'Bleu-noir : elle contient de l’amidon, fabriqué à la lumière.' },
    { id: 'cachee', question: 'Cloche A : et la partie verte qui était sous le cache ?', type: 'choix', options: ['bleu-noir', 'brun-jaune', 'verte'], correct: 1, explication: 'Brun-jaune, la couleur de l’eau iodée : sans lumière, pas d’amidon.' },
    { id: 'blanche', question: 'Et la partie blanche de la feuille ?', type: 'choix', options: ['bleu-noir', 'brun-jaune'], correct: 1, explication: 'Brun-jaune : sans chlorophylle, la feuille ne fabrique pas d’amidon, même éclairée.' },
    { id: 'potasse', question: 'Cloche B (potasse) : la partie verte éclairée devient…', type: 'choix', options: ['bleu-noir', 'brun-jaune'], correct: 1, explication: 'Brun-jaune : la potasse a retiré le dioxyde de carbone de l’air. Sans CO₂, la feuille ne fabrique pas d’amidon, même éclairée.' },
    { id: 'co2', question: 'Dans la cloche A éclairée, le capteur montre que le CO₂…', type: 'choix', options: ['diminue', 'augmente', 'ne change pas'], correct: 0, explication: 'Il diminue : la plante éclairée absorbe le dioxyde de carbone de l’air pour fabriquer sa matière. La nuit, il remonte (respiration).' },
    { id: 'obscurite', question: 'Pourquoi met-on les plantes 48 h à l’obscurité au début ?', type: 'choix', options: ['Pour qu’elles poussent mieux', 'Pour que leurs feuilles n’aient plus d’amidon avant l’expérience', 'Pour tuer les cellules'], correct: 1, explication: 'Sans cette étape, on trouverait aussi l’amidon fabriqué les jours précédents.' },
  ],
  conclusionAttendue:
    'Une feuille ne fabrique de l’amidon que dans ses parties vertes (chlorophylle), à la lumière, avec le dioxyde de carbone de l’air et l’eau puisée par les racines. Elle absorbe alors du CO₂ et rejette du dioxygène. Les végétaux chlorophylliens fabriquent leur propre matière : ils sont autotrophes.',
  defis: [
    {
      id: 'sans-obscurite',
      titre: 'Et sans placard ?',
      enonce: 'Refais l’expérience du cache SANS mettre les plantes à l’obscurité, puis enregistre ton observation. Explique pourquoi la partie cachée devient bleu-noire.',
      reussi: (s) => {
        const o = obs(s).find((d) => !d.obscuritePrealable && d.cache);
        return o ? { ok: o.zones['verte-cachee'] === 'bleu-noir', message: o.zones['verte-cachee'] === 'bleu-noir' ? 'Exact : la partie cachée contient l’amidon fabriqué avant l’expérience. C’est pourquoi on commence par 48 h d’obscurité.' : '' } : { ok: false, message: 'Il faut une observation lisible d’une feuille avec cache, sans obscurité préalable.' };
      },
    },
    {
      id: 'duree',
      titre: 'Combien de temps de lumière ?',
      enonce: 'Après 48 h d’obscurité, avec la lampe à 100 %, la plante arrosée et l’air normal, compare une feuille éclairée 2 h et une feuille éclairée au moins 4 h.',
      reussi: (s) => {
        const o = obs(s).filter((d) => d.obscuritePrealable && reference(d));
        const court = o.find((d) => d.heuresLumiere < 4 && d.zones['verte-eclairee'] !== 'bleu-noir');
        const long = o.find((d) => d.heuresLumiere >= 4 && d.zones['verte-eclairee'] === 'bleu-noir');
        return court && long ? { ok: true, message: `Bien vu : après ${court.heuresLumiere} h, la feuille est ${texteCouleur(court.zones['verte-eclairee'])} ; après ${long.heuresLumiere} h, elle est bleu-noire. L’amidon s’accumule peu à peu.` } : { ok: false, message: 'Il faut deux observations lisibles en conditions de référence : une feuille éclairée moins de 4 h, une autre au moins 4 h.' };
      },
    },
    {
      id: 'eau',
      titre: 'Une plante sans eau',
      enonce: 'Après l’obscurité, laisse la plante B au sol sec (non arrosée), tout le reste identique au témoin A. Éclaire au moins 4 h et teste une feuille de chaque cloche.',
      reussi: (s) => {
        const o = obs(s).filter((d) => d.obscuritePrealable && d.lumiere === 100 && d.air === 'normal' && d.heuresLumiere >= 4);
        const seche = o.find((d) => d.arrosage === 'seche');
        const arrosee = o.find((d) => d.arrosage === 'arrosee');
        return seche && arrosee && rang(seche) < rang(arrosee) ? { ok: true, message: `Oui : la plante non arrosée reste ${texteCouleur(seche.zones['verte-eclairee'])}. Flétrie, elle ferme ses stomates : le CO₂ n’entre plus, la production s’arrête. L’eau est nécessaire.` } : { ok: false, message: 'Il faut une feuille testée de la plante arrosée et une de la plante au sol sec, mêmes conditions, au moins 4 h de lumière.' };
      },
    },
    {
      id: 'lumiere',
      titre: 'Plus ou moins de lumière',
      enonce: 'Éclaire la cloche A à 100 % et la cloche B à 25 % pendant la même durée (au moins 4 h), puis teste une feuille de chaque.',
      reussi: (s) => {
        const o = obs(s).filter((d) => d.obscuritePrealable && d.lumiere > 0 && d.arrosage === 'arrosee' && d.air === 'normal' && d.heuresLumiere >= 4);
        const fort = o.find((d) => d.lumiere === 100);
        const faible = o.find((d) => d.lumiere < 100 && fort && d.heuresLumiere === fort.heuresLumiere);
        return fort && faible && rang(faible) < rang(fort) ? { ok: true, message: `À ${faible.lumiere} %, la feuille est ${texteCouleur(faible.zones['verte-eclairee'])} ; à 100 %, bleu-noire : plus la lumière est forte, plus la feuille fabrique d’amidon (jusqu’à un maximum).` } : { ok: false, message: 'Il faut deux feuilles éclairées pendant la même durée (au moins 4 h), l’une à 100 %, l’autre moins, toutes deux arrosées et à l’air normal.' };
      },
    },
    {
      id: 'enrichi',
      titre: 'Une serre enrichie en CO₂',
      enonce: 'Enrichis l’air de la cloche B en dioxyde de carbone. Montre qu’après seulement 3 h de lumière, sa feuille est déjà bleu-noire alors que celle du témoin A ne l’est pas encore.',
      reussi: (s) => {
        const o = obs(s).filter((d) => d.obscuritePrealable && d.lumiere === 100 && d.arrosage === 'arrosee' && d.heuresLumiere <= 3);
        const enrichi = o.find((d) => d.air === 'enrichi' && d.zones['verte-eclairee'] === 'bleu-noir');
        const normal = o.find((d) => d.air === 'normal' && d.zones['verte-eclairee'] !== 'bleu-noir');
        return enrichi && normal ? { ok: true, message: 'Bravo : avec plus de CO₂, la feuille fabrique son amidon plus vite. Certains maraîchers enrichissent ainsi l’air de leurs serres.' } : { ok: false, message: 'Il faut, après 3 h de lumière au plus, une feuille bleu-noire de la cloche enrichie et une feuille pas encore bleu-noire de la cloche à l’air normal.' };
      },
    },
  ],
  limites: [
    'Modèle semi-quantitatif : l’amidon est en unités arbitraires ; la couleur passe de brun-jaune à bleu pâle puis bleu-noir.',
    'Durées indicatives (48 h d’obscurité, environ 4 h d’éclairement), qui varient selon la plante, la lumière et la température (ici 25 °C constants).',
    'Valeurs de CO₂ indicatives pour une cloche d’environ 20 L : la plante et le sol du pot rejettent aussi du CO₂ (respiration).',
    'Les sels minéraux du sol, l’ouverture réelle des stomates et la température ne sont pas modélisés en détail.',
  ],
  pistesLibres: ['Teste une feuille sans cache.', 'Teste une feuille sans la décolorer : que vois-tu ?', 'Éteins les lampes une nuit (+ 12 h) : que fait le capteur de CO₂ ?', 'Observe les racines d’une plante arrosée et d’une plante au sol sec.'],
  exercicesComplementaires: [
    { titre: 'Interpréter', enonce: 'Un élève trouve une feuille entièrement brun-jaune après l’eau iodée, alors qu’elle a été éclairée 6 h. Propose trois explications.', reponse: 'La feuille était peut-être sans chlorophylle (blanche), ou privée de CO₂ (potasse), ou la plante manquait d’eau ; elle pouvait aussi être restée sous un cache.' },
    { titre: 'Le témoin', enonce: 'Dans l’expérience de la potasse, à quoi sert la cloche A ?', reponse: 'C’est le témoin : elle ne diffère de la cloche B que par le dioxyde de carbone, ce qui permet de conclure sur son rôle.' },
    { titre: 'Lire une courbe', enonce: 'La nuit, le CO₂ remonte dans la cloche A. Pourquoi ?', reponse: 'Sans lumière, la plante ne fabrique plus de matière : elle n’absorbe plus de CO₂, mais elle respire toujours et en rejette.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => {
      const d = m.donnees;
      const heure = d ? `${String(d.heure).replace('.', ',')} h` : '—';
      const capteurs = d ? [`${d.co2.A} ppm`, `${d.co2.B} ppm`] : ['—', '—'];
      const f = d?.feuille;
      if (!f) return [String(m.n), heure, ...capteurs, '—', 'aucune feuille en test', '—', '—', '—'];
      const z = (k: Zone) => (f.lisible ? texteCouleur(f.zones[k]) : 'illisible (non décolorée)');
      return [String(m.n), heure, ...capteurs, f.id, texteConditions(f), z('verte-eclairee'), f.cache ? z('verte-cachee') : 'pas de cache', z('blanche')];
    });
    const t = obsTemoin(s);
    const k = obsPotasse(s);
    const interpretation = [
      ...(t
        ? [
            `Témoin A, partie verte éclairée : ${texteCouleur(t.zones['verte-eclairee'])} → ${t.zones['verte-eclairee'] === 'bleu-noir' ? 'amidon présent' : 'peu ou pas d’amidon'}.`,
            `Témoin A, partie sous le cache : ${texteCouleur(t.zones['verte-cachee'])} → ${t.zones['verte-cachee'] === 'brun-jaune' ? 'pas d’amidon : la lumière est nécessaire' : 'amidon présent'}.`,
            `Partie blanche : ${texteCouleur(t.zones.blanche)} → pas d’amidon : la chlorophylle est nécessaire.`,
          ]
        : []),
      ...(k ? [`Cloche B (potasse), partie verte éclairée : ${texteCouleur(k.zones['verte-eclairee'])} → ${k.zones['verte-eclairee'] === 'brun-jaune' ? 'pas d’amidon : le dioxyde de carbone est nécessaire' : 'de l’amidon malgré tout'}.`] : []),
    ];
    return { colonnes: ['n°', 'Heure', 'CO₂ cloche A', 'CO₂ cloche B', 'Feuille', 'Conditions', 'Partie verte éclairée', 'Partie verte cachée', 'Partie blanche'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  montageInitial: () => paillasseDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};

export const zonesAttendues = { eclairee: zone('verte-eclairee'), cachee: zone('verte-cachee') };
