/**
 * SVT 6e, leçon L6 « Déplacement chez les animaux : adaptation aux déplacements en milieu
 * terrestre, aérien et aquatique » (fiche SV6-06).
 * Atelier : trois animaux modèles (cheval, pigeon biset, tilapia du Nil) dans trois décors (piste
 * de savane, ciel, fleuve en coupe). L'élève tourne les modèles, isole les organes locomoteurs et
 * le squelette, met chaque animal en mouvement dans son milieu puis dans un autre, chronomètre,
 * compare vitesses et distances par cycle, et remplit le tableau d'adaptation.
 * Valeurs : ordres de grandeur publiés (validation-log, SV6-06). Contenu original SymLab, à relire
 * par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { ANIMAUX_IDS, COURT_MILIEU, allureDe, animal, atelierDepart, casesJustes, temps, texteKmh, texteM, texteS, texteNombre, type Atelier, type IdAnimal } from '../models/membres/modele';
import type { MesureMembres, ResultatMembres } from '../models/membres/moteur';

type Etat = EtatSession<Atelier, ResultatMembres, MesureMembres>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureMembres => !!d);
const chronos = (s: Etat) => toutes(s).filter((d) => d.possible && d.temps != null);
const natifs = (s: Etat) => new Set(chronos(s).filter((d) => d.natif).map((d) => d.animal));
const echanges = (s: Etat) => toutes(s).filter((d) => !d.natif && (d.temps != null || !d.possible));
const meilleur = (s: Etat, id: IdAnimal, milieu: string) =>
  chronos(s)
    .filter((d) => d.animal === id && d.milieu === milieu)
    .reduce<MesureMembres | null>((m, d) => (!m || (d.kmh ?? 0) > (m.kmh ?? 0) ? d : m), null);
const GALOP = allureDe(animal('cheval'), 'terre', 'galop')!;

export const membres6e: DefinitionExperience<Atelier, ResultatMembres, MesureMembres> = {
  id: 'membres-deplacement-6e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'membres-animaux',
  modele: { id: 'membres-animaux', version: '2.0.0', documentation: 'docs/lab/modeles/membres-animaux.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L6',
  chapitreTitre: 'L6 · Déplacement chez les animaux',
  chapitreUrl: '/bibliotheque/6e/svt/l6-deplacement-chez-les-animaux',
  titre: 'Courir, voler, nager : trois animaux dans trois milieux',
  dureeMinutes: 50,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment le corps et les organes locomoteurs du cheval, du pigeon et du tilapia sont-ils adaptés à leur milieu de déplacement ?',
  objectifs: [
    'Nommer les organes locomoteurs d’un animal terrestre, d’un oiseau et d’un poisson.',
    'Reconnaître les trois segments du membre antérieur, de la patte du cheval à l’aile du pigeon.',
    'Mesurer une vitesse (distance ÷ temps) et comparer les performances dans chaque milieu.',
    'Relier la forme du corps et des organes locomoteurs au milieu : c’est une adaptation.',
  ],
  competences: ['Observer', 'Mesurer et calculer une vitesse', 'Comparer', 'Construire un tableau', 'Conclure'],
  prerequis: ['Groupes de vertébrés (L2)', 'Milieux de vie (L1)'],
  materiel: [
    { equipement: 'modele-cheval', quantite: 1, role: 'Cheval articulé : membres, sabots, squelette.' },
    { equipement: 'modele-pigeon', quantite: 1, role: 'Pigeon biset articulé : ailes, plumes, squelette.' },
    { equipement: 'modele-tilapia', quantite: 1, role: 'Tilapia du Nil articulé : nageoires, colonne vertébrale.' },
    { equipement: 'piste-essais', quantite: 3, role: 'Trois décors d’essai : piste de savane, ciel, fleuve en coupe.' },
    { equipement: 'chronometre-piste', quantite: 1, role: 'Chronomètre et compteur de cycles de l’essai.' },
    { equipement: 'calques-anatomie', quantite: 1, role: 'Couches « organes locomoteurs » et « squelette ».' },
  ],
  securite: ['Dans la nature, on observe les animaux sans les gêner ; on ne sort jamais un poisson de l’eau.'],
  hypothese: {
    question: 'Le tilapia avance facilement dans l’eau, mille fois plus dense que l’air, parce que…',
    propositions: ['son corps est fuselé et sa nageoire caudale pousse l’eau', 'il est plus lourd que le cheval', 'ses nageoires ont trois segments comme nos bras'],
  },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les trois modèles, la piste d’essais, le chronomètre et les calques d’anatomie.', aide: 'Dans la boîte à matériel.', fait: (s) => ['modele-cheval', 'modele-pigeon', 'modele-tilapia', 'piste-essais', 'chronometre-piste', 'calques-anatomie'].every((x) => s.vus.includes(x)) },
    { id: 'isoler', titre: 'Isole les organes locomoteurs', consigne: 'Pour chaque animal, affiche la couche « Organes locomoteurs » ou « Squelette » et tourne le modèle.', aide: 'Réglages : couche ; gestes : « Tourner ».', fait: (s) => ANIMAUX_IDS.every((id) => s.montage.observes[id].length > 0) },
    { id: 'essais', titre: 'Chacun dans son milieu', consigne: 'Mets chaque animal en mouvement dans son milieu (cheval sur terre, pigeon dans l’air, tilapia dans l’eau), chronomètre et enregistre.', aide: 'Choisis une allure, puis « Chronométrer », puis « Enregistrer la mesure ».', fait: (s) => natifs(s).size >= 3 },
    { id: 'echanges', titre: 'Change de milieu', consigne: 'Essaie au moins deux animaux dans un autre milieu que le leur et enregistre ce qui se passe.', aide: 'Réglages : milieu de l’essai. Certains déplacements sont impossibles : note-le aussi.', fait: (s) => echanges(s).length >= 2 },
    { id: 'tableau', titre: 'Tableau d’adaptation', consigne: 'Remplis les neuf cases du tableau d’adaptation : organes du déplacement, forme du corps, revêtement.', aide: 'Appuie-toi sur tes observations et tes mesures.', fait: (s) => casesJustes(s.montage) === 9 },
  ],
  questions: [
    { id: 'vitesse', question: `Au galop, le cheval parcourt 100 m en ${texteS(temps(100, GALOP))}. Quelle est sa vitesse en km/h (à l’unité près) ?`, type: 'nombre', unite: 'km/h', tolerance: 1, attendu: () => Math.round((100 / temps(100, GALOP)) * 3.6), explication: `100 m ÷ ${texteS(temps(100, GALOP))} ≈ ${texteNombre(100 / temps(100, GALOP), 1)} m/s ; × 3,6 ≈ ${texteNombre(Math.round((100 / temps(100, GALOP)) * 3.6), 0)} km/h.` },
    { id: 'homologie', question: 'L’aile du pigeon et le membre antérieur du cheval sont formés…', type: 'choix', options: ['des mêmes trois segments : bras, avant-bras, main', 'de deux segments seulement', 'de rayons, comme une nageoire'], correct: 0, explication: 'L’aile est un membre antérieur transformé : humérus, radius et cubitus, os de la main, comme chez le cheval.' },
    { id: 'eau', question: 'Dans l’eau, le tilapia (0,5 kg) va plus vite que le cheval (450 kg) parce que…', type: 'choix', options: ['son corps fuselé glisse et sa nageoire caudale pousse l’eau', 'il est plus lourd', 'il a des sabots'], correct: 0, explication: 'Corps fuselé sans cou, écailles couvertes de mucus, nageoires : le tilapia est adapté au milieu aquatique.' },
    { id: 'appui', question: 'Quel est le mode d’appui du cheval ?', type: 'choix', options: ['plantigrade', 'digitigrade', 'onguligrade'], correct: 2, explication: 'Le cheval ne touche le sol que par l’ongle d’un seul doigt : le sabot.' },
  ],
  conclusionAttendue:
    'Chaque animal se déplace surtout dans son milieu, grâce à des organes locomoteurs adaptés : le cheval court sur quatre membres longs terminés par un sabot, le pigeon vole avec des ailes couvertes de plumes, le tilapia nage grâce à son corps fuselé et à ses nageoires. L’aile du pigeon et la patte avant du cheval ont les mêmes trois segments (bras, avant-bras, main) ; leur forme diffère selon le milieu. Hors de son milieu, un animal se déplace mal ou pas du tout : ses caractères sont des adaptations à son milieu.',
  defis: [
    {
      id: 'foulee',
      titre: 'Une foulée de plus de 5 m',
      enonce: 'Trouve et enregistre l’allure du cheval où une seule foulée couvre plus de 5 m.',
      reussi: (s) => {
        const d = chronos(s).find((x) => x.animal === 'cheval' && (x.parCycle ?? 0) > 5);
        return d ? { ok: true, message: `Bravo : au ${d.nomAllure?.toLowerCase()}, ${texteM(d.parCycle ?? 0, 1)} par foulée. Le cheval allonge ses membres et quitte le sol à chaque foulée.` } : { ok: false, message: 'Chronomètre le cheval à plusieurs allures : divise la distance par le nombre de foulées.' };
      },
    },
    {
      id: 'eau',
      titre: 'Le plus rapide dans l’eau',
      enonce: 'Chronomètre le cheval et le tilapia dans l’eau, chacun à sa meilleure allure, et enregistre. Qui gagne ?',
      reussi: (s) => {
        const c = meilleur(s, 'cheval', 'eau');
        const t = meilleur(s, 'tilapia', 'eau');
        if (!c || !t) return { ok: false, message: `Encore à enregistrer dans l’eau : ${[!c && 'le cheval', !t && 'le tilapia'].filter(Boolean).join(' et ')}.` };
        if (t.allure !== 'rapide') return { ok: false, message: 'Essaie aussi la nage rapide du tilapia.' };
        return { ok: true, message: `Bravo : tilapia ${texteKmh(t.kmh ?? 0)}, cheval ${texteKmh(c.kmh ?? 0)}. Le petit poisson fuselé est plus rapide dans l’eau que le grand cheval.` };
      },
    },
    {
      id: 'aile',
      titre: 'L’aile est un bras',
      enonce: 'Affiche le squelette du cheval et celui du pigeon, et compare les segments du membre antérieur.',
      reussi: (s) => {
        const ok = ['cheval', 'pigeon'].every((id) => s.montage.observes[id as IdAnimal].includes('squelette'));
        return ok ? { ok: true, message: 'Bravo : bras (bleu), avant-bras (vert), main (orange) chez les deux. L’aile est un membre antérieur transformé.' } : { ok: false, message: 'Choisis la couche « Squelette » pour le cheval, puis pour le pigeon.' };
      },
    },
  ],
  limites: [
    'Vitesses et cadences moyennes d’animaux adultes (ordres de grandeur publiés) : un animal réel varie selon sa taille, sa forme et le terrain.',
    'Les trois animaux sont à la même échelle, comme dans la réalité : le pigeon et le tilapia paraissent petits à côté du cheval (barre d’échelle : 1 m ou 10 cm).',
    'Le chronomètre n’ajoute pas d’erreur de déclenchement ; les temps longs sont accélérés à l’écran.',
  ],
  pistesLibres: [
    'Au galop, la foulée est plus de trois fois plus longue qu’au pas : le cheval va plus vite en allongeant ses foulées et en les accélérant.',
    'Le vol plané est-il plus rapide que le vol battu ? Que fait le pigeon pour ne pas descendre ?',
    'Compare la distance parcourue par battement de queue du tilapia en nage lente et en nage rapide.',
  ],
  exercicesComplementaires: [
    { titre: 'Vitesse', enonce: 'Un pigeon parcourt 100 m en 5,9 s. Calcule sa vitesse en m/s puis en km/h.', reponse: '100 ÷ 5,9 ≈ 17 m/s ; 17 × 3,6 ≈ 61 km/h.' },
    { titre: 'Foulée', enonce: 'Au trot, un cheval fait 1,4 foulée par seconde à 3,9 m/s. Quelle distance parcourt-il à chaque foulée ?', reponse: '3,9 ÷ 1,4 ≈ 2,8 m.' },
    { titre: 'Adaptation', enonce: 'Le canard a des pattes palmées, des plumes et des ailes. Dans quels milieux peut-il se déplacer ?', reponse: 'Sur terre (il marche), dans l’eau (il nage avec ses pattes palmées) et dans l’air (il vole).' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const dernier = ms.filter((d) => d.temps != null).at(-1);
    const interpretation: string[] = [];
    if (dernier) interpretation.push(`${dernier.nom} (${dernier.nomAllure?.toLowerCase()}) : ${texteM(dernier.distance, 0)} ÷ ${texteS(dernier.temps ?? 0)} = ${texteNombre(dernier.vitesse ?? 0, 2)} m/s, soit ${texteKmh(dernier.kmh ?? 0)}.`);
    const bests = ANIMAUX_IDS.map((id) => meilleur(s, id, animal(id).milieu)).filter((d): d is MesureMembres => !!d);
    if (bests.length === 3) interpretation.push(`Dans leur milieu : ${bests.map((d) => `${d.nom.split(' ')[0].toLowerCase()} ${texteKmh(d.kmh ?? 0)}`).join(', ')}.`);
    const imp = ms.filter((d) => !d.possible);
    if (imp.length) interpretation.push(`Impossible : ${imp.map((d) => `${d.nom.split(' ')[0].toLowerCase()} (${COURT_MILIEU[d.milieu].toLowerCase()})`).filter((v, i, t) => t.indexOf(v) === i).join(', ')}.`);
    return {
      colonnes: ['n°', 'Animal', 'Milieu', 'Allure', 'Distance', 'Temps', 'Vitesse', 'Cycles', 'Par cycle'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—', '—', '—'];
        if (!d.possible) return [String(m.n), d.nom, COURT_MILIEU[d.milieu], 'impossible', '—', '—', '—', '—', '—'];
        return [
          String(m.n),
          d.nom,
          COURT_MILIEU[d.milieu],
          d.nomAllure ?? 'repos',
          d.temps != null ? texteM(d.distance, 0) : '—',
          d.temps != null ? texteS(d.temps) : '—',
          d.kmh != null ? texteKmh(d.kmh) : '—',
          d.cycles != null ? texteNombre(d.cycles) : '—',
          d.parCycle != null ? texteM(d.parCycle) : '—',
        ];
      }),
      axes: { x: { nom: 'cadence', unite: 'cycles/s' }, y: { nom: 'vitesse', unite: 'km/h' } },
      series: [],
      interpretation,
    };
  },
  montageInitial: () => atelierDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
