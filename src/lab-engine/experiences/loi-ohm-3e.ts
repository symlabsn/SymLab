/**
 * Expérience de référence du SymLab Virtual Lab Engine : physique-chimie 3e, chapitre P6
 * « Résistance électrique » (programme vérifié sur le fascicule ADEM de 3e et le référentiel
 * `pc-3e`). Montage en série, voltmètre et ampèremètre, caractéristique U = f(I), loi d'Ohm.
 * Contenu original SymLab, à relire par un professeur de physique-chimie de 3e.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Circuit, Composant } from '../models/circuit/modele';
import { RESISTANCES, resistanceReelle } from '../models/circuit/modele';
import type { Resultat } from '../models/circuit/solveur';
import type { MesureCircuit } from '../models/circuit/mesure';
import { auxBornes, boucleSerie } from '../models/circuit/topologie';
import { droiteOrigine, tendance } from '../core/graphes';
import { decimalesPour, lireNombre, nombreFr } from '../core/unites';
import type { QuestionAnalyse } from '../core/types';

export type EtatCircuit = EtatSession<Circuit, Resultat, MesureCircuit>;

const comp = (id: string, type: Composant['type'], x: number, z: number, p: Partial<Composant> = {}): Composant => ({ id, type, etiquette: id, x, z, rot: 0, ...p });

/** Résistances possibles pour le défi « anneaux effacés » (valeur tirée à la création de la session). */
export const VALEURS_INCONNUES = [150, 330, 680];

function montageInitial(mode: string, defiId: string | null, graine: number): Circuit {
  if (mode === 'defi' && defiId === 'resistance-effacee') {
    return {
      composants: [
        comp('G1', 'generateur', -2.6, -0.9, { E: 0 }),
        comp('K1', 'interrupteur', -0.6, -1.5, { ferme: false }),
        comp('X', 'resistor', 1.3, -1.5, { R: VALEURS_INCONNUES[Math.abs(Math.floor(graine)) % 3], cache: true }),
        comp('M1', 'multimetre', -0.6, 0.9, { mode: 'OFF' }),
        comp('M2', 'multimetre', 1.9, 0.9, { mode: 'OFF' }),
      ],
      fils: [],
    };
  }
  if (mode === 'defi' && defiId === 'lampe-9v') {
    return {
      composants: [
        comp('G1', 'generateur', -2.6, -0.9, { E: 9, verrouille: true }),
        comp('K1', 'interrupteur', -0.6, -1.5, { ferme: false }),
        comp('R1', 'resistor', 1.3, -1.5, { R: 100 }),
        comp('L1', 'lampe', 2.9, -0.4),
        comp('M1', 'multimetre', 0.6, 0.9, { mode: 'OFF' }),
      ],
      fils: [],
    };
  }
  if (mode === 'defi' && defiId === 'diviseur') {
    return {
      composants: [
        comp('G1', 'generateur', -2.6, -0.9, { E: 12, verrouille: true }),
        comp('K1', 'interrupteur', -0.6, -1.5, { ferme: false }),
        comp('R1', 'resistor', 1.1, -1.5, { R: 100 }),
        comp('R2', 'resistor', 2.6, -0.5, { R: 100 }),
        comp('M1', 'multimetre', 0.8, 0.9, { mode: 'OFF' }),
      ],
      fils: [],
    };
  }
  if (mode === 'libre') {
    return { composants: [comp('G1', 'generateur', -2.6, -0.9, { E: 6 }), comp('K1', 'interrupteur', -0.6, -1.5, { ferme: false })], fils: [] };
  }
  return {
    composants: [
      comp('G1', 'generateur', -2.6, -0.9, { E: 0 }),
      comp('K1', 'interrupteur', -0.6, -1.5, { ferme: false }),
      comp('R1', 'resistor', 1.3, -1.5, { R: 100 }),
      comp('M1', 'multimetre', -0.6, 0.9, { mode: 'OFF' }),
      comp('M2', 'multimetre', 1.9, 0.9, { mode: 'OFF' }),
    ],
    fils: [],
  };
}

const nomDipole = (d: NonNullable<MesureCircuit['dipole']>) =>
  d.type === 'lampe' ? `${d.etiquette} (lampe 6 V)` : d.cache ? `${d.etiquette} (valeur inconnue)` : `${d.etiquette} (${d.R} Ω)`;

/** Couples (I en A ; U en V) relevés pour chaque dipôle. */
export function pointsParDipole(s: EtatCircuit) {
  const series = new Map<string, { nom: string; type: string; id: string; points: { I: number; U: number }[] }>();
  for (const m of s.mesures) {
    const d = m.donnees.dipole;
    if (!d || m.donnees.U === null || m.donnees.I === null) continue;
    const cle = `${d.id}|${d.R ?? ''}`;
    if (!series.has(cle)) series.set(cle, { nom: nomDipole(d), type: d.type, id: d.id, points: [] });
    series.get(cle)?.points.push({ I: m.donnees.I, U: m.donnees.U });
  }
  return [...series.values()];
}

/** Série d'un conducteur ohmique la plus fournie (celle que l'élève étudie). */
function serieResistor(s: EtatCircuit, id?: string) {
  return pointsParDipole(s)
    .filter((x) => x.type === 'resistor' && (!id || x.id === id))
    .sort((a, b) => b.points.length - a.points.length)[0];
}

const penteOhm = (pts: { I: number; U: number }[]) => droiteOrigine(pts.map((p) => ({ x: p.I, y: p.U })))?.a ?? null;

function mesureValideR(s: EtatCircuit) {
  return s.mesures.some((m) => m.donnees.dipole?.type === 'resistor' && (m.donnees.U ?? 0) > 0 && (m.donnees.I ?? 0) > 0);
}

function montageSerie(s: EtatCircuit) {
  const b = boucleSerie(s.montage);
  if (!b) return false;
  const types = new Set(b.map((id) => s.montage.composants.find((c) => c.id === id)?.type));
  return ['generateur', 'interrupteur', 'resistor', 'multimetre'].every((t) => types.has(t as Composant['type']));
}

function voltmetreAuxBornesR(s: EtatCircuit) {
  const R = s.montage.composants.filter((c) => c.type === 'resistor');
  return s.montage.composants.some((m) => m.type === 'multimetre' && m.mode === 'V' && R.some((r) => auxBornes(s.montage, m.id, r.id)));
}

const QUESTIONS: QuestionAnalyse<EtatCircuit>[] = [
  {
    id: 'alignement',
    question: 'Sur le graphique U = f(I), comment sont placés les points du conducteur ohmique ?',
    type: 'choix',
    options: ['Sur une droite qui passe par l’origine', 'Sur une droite qui ne passe pas par l’origine', 'Sur une courbe'],
    correct: 0,
    explication: 'Les points sont alignés avec l’origine du repère : U et I sont proportionnelles.',
  },
  {
    id: 'pente',
    question: 'Quel est le coefficient directeur de la droite modélisée, en ohms ?',
    type: 'nombre',
    unite: 'Ω',
    tolerance: 0.03,
    attendu: (s) => {
      const serie = serieResistor(s);
      return serie && serie.points.length >= 2 ? penteOhm(serie.points) : null;
    },
    explication: 'Coefficient directeur = U ÷ I pour un point de la droite (I en ampères). Il est à peu près égal à la valeur de la résistance.',
  },
  {
    id: 'sens',
    question: 'Que représente ce coefficient directeur ?',
    type: 'choix',
    options: ['La résistance R du conducteur ohmique', 'L’intensité du courant', 'La tension du générateur', 'La puissance du conducteur ohmique'],
    correct: 0,
    explication: 'Le rapport U ÷ I est constant : c’est la résistance R du conducteur ohmique, en ohms (Ω).',
  },
  {
    id: 'relation',
    question: 'Quelle relation lie U, R et I pour un conducteur ohmique ?',
    type: 'choix',
    options: ['U = R × I', 'U = R + I', 'U = I ÷ R', 'I = R × U'],
    correct: 0,
    explication: 'C’est la loi d’Ohm : U en volts (V), R en ohms (Ω), I en ampères (A).',
  },
  {
    id: 'calcul',
    question: 'Un conducteur ohmique de 100 Ω est soumis à une tension de 5 V. Quelle est l’intensité du courant, en mA ?',
    type: 'nombre',
    unite: 'mA',
    tolerance: 0.01,
    attendu: () => 50,
    explication: 'I = U ÷ R = 5 ÷ 100 = 0,05 A, soit 50 mA.',
  },
  {
    id: 'lampe',
    question: 'Une lampe à incandescence est-elle un conducteur ohmique ? (Fais l’essai en mode libre.)',
    type: 'choix',
    options: ['Oui : sa caractéristique est une droite qui passe par l’origine', 'Non : sa caractéristique n’est pas une droite, sa résistance augmente quand le filament chauffe'],
    correct: 1,
    explication: 'Le rapport U ÷ I de la lampe augmente avec la tension : ce n’est pas un conducteur ohmique.',
  },
];

export const loiOhm3e: DefinitionExperience<Circuit, Resultat, MesureCircuit> = {
  id: 'loi-ohm-3e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'circuit-electrique',
  modele: { id: 'circuit-electrique', version: '1.0.0', documentation: 'docs/lab/modeles/circuit-electrique.md' },
  discipline: 'pc',
  disciplineLabel: 'Physique-chimie',
  classe: '3e',
  chapitre: 'pc-3e:P6',
  chapitreTitre: 'P6 · Résistance électrique',
  chapitreUrl: '/bibliotheque/3e/physique-chimie/p6-resistance-electrique',
  titre: 'Montage d’un circuit électrique : la loi d’Ohm',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Quelle relation existe-t-il entre la tension U aux bornes d’un conducteur ohmique et l’intensité I du courant qui le traverse ?',
  objectifs: [
    'Mesurer la tension aux bornes d’un conducteur ohmique et l’intensité du courant qui le traverse.',
    'Tracer et exploiter la caractéristique U = f(I) d’un conducteur ohmique.',
    'Établir la loi d’Ohm U = R × I.',
    'Distinguer un conducteur ohmique d’une lampe à incandescence.',
    'Partager une tension entre deux conducteurs ohmiques en série.',
  ],
  competences: [
    'Réaliser un montage électrique à partir d’un schéma.',
    'Utiliser un multimètre en voltmètre et en ampèremètre : branchement, calibre, lecture.',
    'Construire et exploiter un graphique.',
    'Formuler une hypothèse et la confronter aux mesures.',
    'Rédiger une conclusion scientifique.',
  ],
  prerequis: [
    'Circuits en série et en dérivation, mesure d’une intensité et d’une tension (4e, chapitre P5).',
    'Proportionnalité et coefficient directeur d’une droite (mathématiques).',
  ],
  materiel: [
    { equipement: 'generateur', quantite: 1, role: 'Alimenter le circuit sous une tension réglable de 0 à 12 V.' },
    { equipement: 'interrupteur', quantite: 1, role: 'Ouvrir et fermer le circuit.' },
    { equipement: 'resistor', quantite: 1, role: 'Dipôle étudié : 100 Ω (anneaux marron, noir, marron, or).' },
    { equipement: 'multimetre', quantite: 2, role: 'L’un en ampèremètre (en série), l’autre en voltmètre (aux bornes du conducteur ohmique).' },
    { equipement: 'fil', quantite: 6, role: 'Relier les bornes.' },
  ],
  securite: [
    'Ne branche jamais un montage sur une prise du secteur : danger de mort.',
    'Règle le générateur sur 0 V avant de fermer le circuit, puis augmente la tension progressivement.',
    'Ne branche jamais la douille A d’un multimètre en dérivation : c’est un court-circuit.',
    'Ouvre l’interrupteur entre deux séries de mesures.',
  ],
  hypothese: {
    question: 'Si l’on double la tension U aux bornes du conducteur ohmique, que devient l’intensité I du courant qui le traverse ?',
    propositions: ['Elle double aussi.', 'Elle ne change pas.', 'Elle est divisée par deux.', 'Elle augmente, mais pas forcément du double.'],
  },
  protocole: [
    {
      id: 'materiel',
      titre: 'Découvre le matériel',
      consigne: 'Touche chaque appareil de la paillasse pour lire sa présentation : générateur, interrupteur, conducteur ohmique et multimètre.',
      aide: 'La présentation s’affiche dans le panneau Réglages, avec le mode d’emploi et les précautions.',
      fait: (s) => ['generateur', 'interrupteur', 'resistor', 'multimetre'].every((t) => s.vus.includes(t)),
    },
    {
      id: 'serie',
      titre: 'Monte le circuit en série',
      consigne: 'Relie dans une même boucle le générateur, l’interrupteur, le conducteur ohmique R1 et le multimètre M1 branché par ses douilles A et COM (ampèremètre).',
      aide: 'Touche une borne puis une autre pour poser un fil. Pars de la borne + du générateur et reviens à sa borne −, sans dérivation.',
      fait: (s) => montageSerie(s) || mesureValideR(s),
    },
    {
      id: 'voltmetre',
      titre: 'Branche le voltmètre en dérivation',
      consigne: 'Relie la douille V du multimètre M2 à une borne de R1 et sa douille COM à l’autre borne. Tourne son sélecteur sur V⎓.',
      aide: 'Le voltmètre ne fait pas partie de la boucle : ses deux fils partent des deux bornes de R1.',
      fait: (s) => voltmetreAuxBornesR(s) || mesureValideR(s),
    },
    {
      id: 'premiere-mesure',
      titre: 'Ferme le circuit et fais une première mesure',
      consigne: 'Tourne M1 sur A⎓ (calibre 10 A d’abord), règle le générateur sur 2 V, ferme l’interrupteur, puis enregistre la mesure.',
      aide: 'Si l’intensité est petite, passe au calibre 200 mA : la mesure sera plus précise. Si l’écran affiche « 1 », le calibre est trop petit.',
      fait: (s) => mesureValideR(s),
    },
    {
      id: 'serie-mesures',
      titre: 'Enregistre au moins six mesures',
      consigne: 'Fais varier la tension du générateur (par exemple 2, 4, 6, 8, 10 et 12 V) et enregistre chaque couple (U ; I).',
      aide: 'Garde le même conducteur ohmique. Choisis pour chaque appareil le plus petit calibre qui convient.',
      fait: (s) => {
        const serie = serieResistor(s);
        if (!serie) return false;
        const U = [...new Set(serie.points.map((p) => p.U.toFixed(2)))].map(Number);
        return U.length >= 6 && Math.max(...U) - Math.min(...U) >= 4;
      },
    },
    {
      id: 'graphique',
      titre: 'Trace et modélise la caractéristique',
      consigne: 'Observe le graphique U = f(I), puis touche « Modéliser » pour tracer la droite qui passe au plus près des points.',
      aide: 'La droite modélisée passe par l’origine ; son coefficient directeur s’affiche en ohms.',
      fait: (s) => s.modelisation && (serieResistor(s)?.points.length ?? 0) >= 2,
    },
    {
      id: 'analyse',
      titre: 'Réponds aux questions d’analyse',
      consigne: 'Réponds aux six questions : chaque réponse est corrigée à partir de tes propres mesures.',
      aide: 'Pour le coefficient directeur, utilise la valeur affichée par la modélisation ou calcule U ÷ I.',
      fait: (s) => QUESTIONS.every((q) => (s.reponses[q.id] ?? '') !== ''),
    },
    {
      id: 'conclusion',
      titre: 'Conclus et ouvre ta fiche de TP',
      consigne: 'Rédige ta conclusion en répondant à la problématique, puis ouvre ta fiche de TP pour la relire, l’enregistrer ou l’imprimer.',
      aide: 'Une bonne conclusion cite la relation trouvée, la forme du graphique et le sens du coefficient.',
      fait: (s) => s.conclusion.trim().length >= 30,
    },
  ],
  questions: QUESTIONS,
  conclusionAttendue:
    'La tension U aux bornes d’un conducteur ohmique est proportionnelle à l’intensité I du courant qui le traverse : sa caractéristique U = f(I) est une droite qui passe par l’origine. Le coefficient de proportionnalité est la résistance R, en ohms : U = R × I (loi d’Ohm). Une lampe à incandescence ne suit pas cette loi.',
  defis: [
    {
      id: 'resistance-effacee',
      titre: 'La résistance aux anneaux effacés',
      enonce:
        'Dans un atelier de réparation de téléphones, une résistance X a perdu ses anneaux de couleur. Sans ohmmètre, détermine sa valeur à 5 % près à partir d’au moins trois mesures de U et de I, puis saisis-la.',
      reponse: { label: 'Valeur de X', unite: 'Ω' },
      reussi: (s) => {
        const X = s.montage.composants.find((c) => c.id === 'X');
        if (!X) return { ok: false, message: 'La résistance X n’est plus sur la paillasse : recommence le défi.' };
        const serie = serieResistor(s, 'X');
        if (!serie || serie.points.length < 3) return { ok: false, message: 'Fais au moins trois mesures de U et de I pour X.' };
        const v = lireNombre(s.reponseDefi);
        if (v === null) return { ok: false, message: 'Saisis la valeur que tu as trouvée.' };
        const vraie = resistanceReelle(X.R ?? 0);
        if (Math.abs(v - vraie) <= 0.05 * vraie) {
          return { ok: true, message: `Bravo : X vaut environ ${nombreFr(vraie, 0)} Ω. Sa valeur nominale, lue sur une résistance neuve, est ${X.R} Ω.` };
        }
        return { ok: false, message: 'Pas encore : calcule U ÷ I pour chacune de tes mesures (I en ampères) et compare.' };
      },
    },
    {
      id: 'lampe-9v',
      titre: 'Une lampe 6 V sur un générateur de 9 V',
      enonce:
        'Le générateur est bloqué sur 9 V. Choisis la résistance à placer en série pour que la lampe « 6 V ; 0,3 A » brille normalement sans griller, puis vérifie au voltmètre que la tension à ses bornes est comprise entre 5,7 V et 6,3 V.',
      reussi: (s) => {
        const L = s.montage.composants.find((c) => c.type === 'lampe');
        if (!L) return { ok: false, message: 'La lampe n’est plus sur la paillasse.' };
        if (L.grillee) return { ok: false, message: 'La lampe a grillé : remplace-la et ajoute une résistance en série avant de fermer le circuit.' };
        const v = s.montage.composants.find((m) => m.type === 'multimetre' && m.mode === 'V' && auxBornes(s.montage, m.id, L.id));
        if (!v) return { ok: false, message: 'Branche un voltmètre aux bornes de la lampe pour vérifier.' };
        const U = s.resultat.lectures[v.id]?.lue;
        if (U === null || U === undefined) return { ok: false, message: 'Le voltmètre n’affiche pas de valeur : vérifie son calibre.' };
        const a = Math.abs(U);
        if (a >= 5.7 && a <= 6.3) return { ok: true, message: `Réussi : la lampe est sous ${nombreFr(a, 2)} V, elle brille normalement.` };
        return { ok: false, message: a < 5.7 ? 'La lampe brille trop faiblement : la résistance est trop grande.' : 'La lampe est en surtension : la résistance est trop petite.' };
      },
    },
    {
      id: 'diviseur',
      titre: 'Fabriquer 4 V avec un générateur de 12 V',
      enonce:
        'Le générateur est bloqué sur 12 V. Monte R1 et R2 en série, choisis leurs valeurs, puis vérifie au voltmètre que la tension aux bornes de R2 est comprise entre 3,7 V et 4,3 V.',
      reussi: (s) => {
        const R2 = s.montage.composants.find((c) => c.id === 'R2');
        if (!R2) return { ok: false, message: 'R2 n’est plus sur la paillasse : recommence le défi.' };
        const v = s.montage.composants.find((m) => m.type === 'multimetre' && m.mode === 'V' && auxBornes(s.montage, m.id, 'R2'));
        if (!v) return { ok: false, message: 'Branche un voltmètre aux bornes de R2.' };
        const U = Math.abs(s.resultat.lectures[v.id]?.lue ?? 0);
        if (U < 0.01) return { ok: false, message: 'Aucune tension : ferme l’interrupteur et vérifie la boucle.' };
        if (U >= 3.7 && U <= 4.3) return { ok: true, message: `Réussi : R2 est sous ${nombreFr(U, 2)} V. R1 vaut environ le double de R2 et prend le double de la tension.` };
        return { ok: false, message: U > 4.3 ? 'Tension trop grande : R2 doit être plus petite devant R1.' : 'Tension trop petite : R2 doit être plus grande devant R1.' };
      },
    },
  ],
  limites: [
    'Générateur idéal (résistance interne négligeable), qui limite son courant à 1 A.',
    'Fils et interrupteur idéaux, sans résistance.',
    'Les conducteurs ohmiques ne chauffent pas dans le modèle ; leur valeur réelle est fixée dans la tolérance de 5 %.',
    'Lampe : modèle empirique I = 0,3 × (U/6)^0,55, qui reproduit la forme de la caractéristique d’une lampe 6 V, pas une lampe précise.',
    'Multimètre : valeur exacte du modèle arrondie à la résolution du calibre, sans l’incertitude d’un vrai appareil.',
    'Régime permanent : les valeurs sont celles obtenues une fois le courant établi.',
  ],
  pistesLibres: [
    'Trace la caractéristique U = f(I) d’une lampe 6 V et compare-la à celle d’un conducteur ohmique.',
    'Monte deux conducteurs ohmiques en série, puis mesure la résistance de l’ensemble à l’ohmmètre, circuit ouvert.',
    'Remplace le générateur par une pile 4,5 V : l’intensité change-t-elle avec la valeur de la résistance ?',
    'Place l’ampèremètre à différents endroits de la boucle : que remarques-tu ?',
  ],
  exercicesComplementaires: [
    {
      titre: 'Calculer une tension',
      enonce: 'Un conducteur ohmique de 220 Ω est traversé par un courant de 25 mA. Calcule la tension à ses bornes.',
      reponse: 'U = R × I = 220 × 0,025 = 5,5 V.',
    },
    {
      titre: 'Calculer une résistance',
      enonce: 'Sous une tension de 9 V, un courant de 0,15 A traverse un conducteur ohmique. Quelle est sa résistance ?',
      reponse: 'R = U ÷ I = 9 ÷ 0,15 = 60 Ω.',
    },
    {
      titre: 'Associer deux résistances',
      enonce: 'On monte en série deux conducteurs ohmiques de 47 Ω et de 100 Ω. Quelle est la résistance équivalente ? Vérifie-le en mode libre avec l’ohmmètre.',
      reponse: 'En série, les résistances s’ajoutent : 47 + 100 = 147 Ω.',
    },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => {
      const d = m.donnees;
      const U = d.U;
      const I = d.I;
      return [
        String(m.n),
        d.dipole ? nomDipole(d.dipole) : '—',
        d.E === null ? '—' : nombreFr(d.E, 1),
        U === null ? '—' : nombreFr(U, decimalesPour(U, 3)),
        I === null ? '—' : nombreFr(I * 1000, decimalesPour(I * 1000, 3)),
        U !== null && I ? nombreFr(U / I, 0) : '—',
        d.dipole ? m.note : m.note || 'Pas de couple (U ; I) : voltmètre aux bornes d’un dipôle et ampèremètre en série avec lui ?',
      ];
    });
    const series = pointsParDipole(s).map((x) => {
      const pente = penteOhm(x.points);
      const t = tendance(x.points.map((p) => ({ x: p.I, y: p.U })));
      return {
        nom: x.nom,
        points: x.points.map((p) => ({ x: p.I * 1000, y: p.U })),
        modele: t.tendance === 'proportionnelle' && pente !== null ? { pente: pente / 1000, etiquette: `U = ${nombreFr(pente, 0)} Ω × I` } : undefined,
      };
    });
    const interpretation = pointsParDipole(s).map((x) => {
      const t = tendance(x.points.map((p) => ({ x: p.I, y: p.U })));
      if (t.tendance === 'insuffisant') return `${x.nom} : il faut au moins trois mesures pour lire une tendance.`;
      if (t.tendance === 'proportionnelle') {
        return `${x.nom} : les points sont alignés avec l’origine, U est proportionnelle à I. Coefficient directeur : ${nombreFr(t.ajustement?.a ?? 0, 0)} Ω (r² = ${nombreFr(t.ajustement?.r2 ?? 0, 4)}).`;
      }
      if (t.tendance === 'affine') return `${x.nom} : les points sont alignés mais la droite ne passe pas par l’origine.`;
      return `${x.nom} : les points ne sont pas alignés ; le rapport U ÷ I change avec la tension, ce n’est pas un conducteur ohmique.`;
    });
    return {
      colonnes: ['N°', 'Dipôle', 'Générateur (V)', 'U (V)', 'I (mA)', 'U ÷ I (Ω)', 'Remarque'],
      lignes,
      axes: { x: { nom: 'I', unite: 'mA' }, y: { nom: 'U', unite: 'V' } },
      series,
      interpretation,
    };
  },
  montageInitial,
  boite: (mode, defiId) => {
    if (mode === 'defi' && defiId === 'resistance-effacee') return { ajoutables: ['multimetre', 'interrupteur'], restrictions: ['sans-ohmmetre'] };
    if (mode === 'defi') return { ajoutables: ['resistor', 'multimetre', 'interrupteur'], restrictions: [] };
    return { ajoutables: ['generateur', 'pile', 'lampe', 'interrupteur', 'resistor', 'multimetre'], restrictions: [] };
  },
};

/** Valeurs proposées dans le panneau de réglage d'un conducteur ohmique. */
export const VALEURS_RESISTANCES = RESISTANCES;
