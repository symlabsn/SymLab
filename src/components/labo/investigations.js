// Catalogue des investigations du Labo SymLab.
// Chaque investigation suit la démarche scientifique complète :
// question → hypothèse → expérience (virtuelle ou réelle) → analyse → conclusion → compte rendu.
//
// Principe clé : la conclusion de l'élève est confrontée à SES PROPRES mesures,
// jamais à une « bonne réponse » plaquée. Une hypothèse réfutée n'est pas une erreur.
//
// Ce module ne dépend pas de React : il est lisible côté serveur (métadonnées)
// comme côté client (calculs).

import { factorEffects, fmt, fmtSig, isNum, linearFit, maxOf, mean, minOf, sd } from './stats';

export const G_DAKAR = 9.78; // m/s², intensité de la pesanteur à Dakar (latitude 14,7° N)
export const G_SCOLAIRE = 9.8; // N/kg, valeur utilisée en classe

export const SUBJECTS = {
  pc: { label: 'Physique-Chimie', short: 'PC' },
  svt: { label: 'SVT', short: 'SVT' },
  ma: { label: 'Mathématiques', short: 'Maths' },
};

export const STEPS = [
  { id: 'question', label: 'Question', short: 'Question' },
  { id: 'hypothese', label: 'Hypothèse', short: 'Hypothèse' },
  { id: 'experience', label: 'Expérience', short: 'Expérience' },
  { id: 'analyse', label: 'Analyse', short: 'Analyse' },
  { id: 'conclusion', label: 'Conclusion', short: 'Conclusion' },
  { id: 'rapport', label: 'Compte rendu', short: 'Rapport' },
];

export const SKILLS = {
  hypo: 'Formuler une hypothèse avant d’expérimenter',
  vars: 'Ne faire varier qu’un seul paramètre à la fois',
  mesure: 'Mesurer avec soin et répéter les mesures',
  graph: 'Tracer et exploiter un graphique',
  concl: 'Conclure en s’appuyant sur ses propres mesures',
  comm: 'Communiquer ses résultats dans un compte rendu',
};

const UPDOWN = [
  { id: 'up', label: 'augmente' },
  { id: 'down', label: 'diminue' },
  { id: 'none', label: 'ne change pas' },
];

const val = (v, d, unit) => `${fmt(v, d)}${unit ? ` ${unit}` : ''}`;

/** Évaluation générique : « quand le facteur F augmente, la grandeur Y… ». */
function effectEval(factor, { name, unit, dec = 0, yName, yUnit, yDec = 2, untested }) {
  return (ctx) => {
    const e = ctx.effects[factor];
    if (!e || !e.tested) return { status: 'untested', detail: untested };
    const range = `Entre ${name} = ${val(e.from, dec, unit)} et ${name} = ${val(e.to, dec, unit)} (autres réglages identiques), ${yName} passe de ${val(e.yFrom, yDec, yUnit)} à ${val(e.yTo, yDec, yUnit)}`;
    const pct = Math.round(Math.abs(e.rel) * 100);
    const detail =
      e.effect === 'none'
        ? `${range} : un écart de ${pct} % seulement, du même ordre que les erreurs de mesure.`
        : `${range} (écart de ${pct} %).`;
    return { status: 'ok', answer: e.effect, detail };
  };
}

/** Pente d'une droite passant par l'origine pour un sous-ensemble de mesures. */
function slope(rows, x, y) {
  const f = linearFit(
    rows.map((r) => ({ x: r[x], y: r[y] })),
    { origin: true }
  );
  return f ? f.a : NaN;
}

// ---------------------------------------------------------------------------
// 1. PENDULE SIMPLE
// ---------------------------------------------------------------------------
const pendule = {
  id: 'pendule',
  title: 'Le pendule simple',
  subj: 'pc',
  cycle: 'both',
  levels: ['3e', '2nde', '1ère', 'Tle'],
  duration: 35,
  icon: 'Timer',
  summary: 'Chronomètre un pendule et découvre de quoi dépend la durée d’une oscillation. Bonus : mesure g, la pesanteur à Dakar.',
  hook:
    'Sous un manguier, une balançoire faite d’une corde et d’un vieux pneu va et vient. Certains disent qu’en raccourcissant la corde, elle va plus vite. D’autres pensent que c’est le poids de l’enfant qui compte, ou la force de la poussée.',
  question:
    'De quoi dépend la durée d’une oscillation d’un pendule : de la longueur du fil, de la masse accrochée, ou de l’angle de lâcher ?',
  minRows: 5,
  modes: {
    virtual: {
      label: 'Paillasse virtuelle',
      desc: 'Un pendule réglable et un chronomètre que tu déclenches toi-même, comme au labo.',
    },
    real: {
      label: 'Pour de vrai, chez toi',
      desc: 'Une ficelle, un objet un peu lourd et ton téléphone suffisent.',
      materials: [
        'Une ficelle ou du fil de pêche (environ 1 m)',
        'Un petit objet lourd : écrou, clé, caillou, pile…',
        'Un point d’accroche : poignée de porte, branche, dossier de chaise',
        'Un mètre ruban ou une règle',
        'Ton téléphone : le chronomètre SymLab est sur cette page',
      ],
      steps: [
        'Accroche l’objet au bout de la ficelle et fixe l’autre bout : l’objet doit pendre librement.',
        'Mesure la longueur L, du point d’accroche jusqu’au centre de l’objet.',
        'Écarte l’objet d’un petit angle (15 à 20°) et lâche-le sans le pousser.',
        'Démarre le chronomètre quand l’objet est à une extrémité, compte 10 allers-retours, puis arrête-le.',
        'Recommence avec au moins 5 longueurs différentes (par exemple 20, 40, 60, 80 et 100 cm).',
        'Pour tester la masse : même longueur, autre objet. Pour tester l’angle : même longueur, même objet, autre angle.',
      ],
      safety: ['Choisis un endroit dégagé : l’objet ne doit heurter personne.'],
    },
  },
  columns: [
    { key: 'L', label: 'Longueur', sym: 'L', unit: 'cm', kind: 'factor', decimals: 0, input: { min: 5, max: 400, placeholder: '50' } },
    { key: 'm', label: 'Masse', sym: 'm', unit: 'g', kind: 'factor', decimals: 0, input: { min: 1, max: 5000, placeholder: '100', optional: true } },
    { key: 'theta', label: 'Angle de lâcher', sym: 'θ', unit: '°', kind: 'factor', decimals: 0, input: { min: 1, max: 80, placeholder: '15', optional: true } },
    { key: 'n', label: 'Oscillations', sym: 'n', unit: '', kind: 'measure', decimals: 0, input: { min: 1, max: 100, placeholder: '10', default: 10 } },
    { key: 't', label: 'Durée mesurée', sym: 't', unit: 's', kind: 'measure', decimals: 2, input: { min: 0.1, max: 600, placeholder: '14,2', fromStopwatch: true } },
    { key: 'T', label: 'Période', sym: 'T = t/n', unit: 's', kind: 'derived', decimals: 3, fn: (r) => (isNum(r.t) && r.n > 0 ? r.t / r.n : null) },
    { key: 'T2', label: 'Période au carré', sym: 'T²', unit: 's²', kind: 'derived', decimals: 3, fn: (r) => (isNum(r.t) && r.n > 0 ? (r.t / r.n) ** 2 : null) },
  ],
  factors: ['L', 'm', 'theta'],
  response: 'T',
  effectThreshold: 0.05,
  predictions: [
    {
      id: 'L',
      text: 'Quand la longueur L du fil augmente, la période T…',
      options: UPDOWN,
      evaluate: effectEval('L', {
        name: 'L', unit: 'cm', yName: 'T', yUnit: 's',
        untested: 'Tu n’as pas encore comparé deux longueurs avec la même masse et le même angle.',
      }),
    },
    {
      id: 'm',
      text: 'Quand la masse m accrochée augmente, la période T…',
      options: UPDOWN,
      evaluate: effectEval('m', {
        name: 'm', unit: 'g', yName: 'T', yUnit: 's',
        untested: 'Tu n’as pas encore testé la masse : garde la même longueur et le même angle, et change uniquement la masse.',
      }),
    },
    {
      id: 'theta',
      text: 'Quand l’angle de lâcher θ augmente (jusqu’à 30°), la période T…',
      options: UPDOWN,
      evaluate: effectEval('theta', {
        name: 'θ', unit: '°', yName: 'T', yUnit: 's',
        untested: 'Tu n’as pas encore testé l’angle : garde la même longueur et la même masse, et change uniquement l’angle de lâcher.',
      }),
    },
  ],
  analysis: {
    type: 'xy',
    axes: ['L', 'm', 'theta', 'T', 'T2'],
    suggested: { x: 'L', y: 'T2', fit: 'origin' },
    hint: 'Les points de T en fonction de L forment une courbe. Essaie de tracer T² en fonction de L : que remarques-tu ?',
    interpret: (sel, f) => {
      if (!f) return [];
      if (sel.x === 'L' && sel.y === 'T2') {
        const g = (4 * Math.PI ** 2) / (f.a * 100);
        return [
          { label: 'Pente de la droite', value: f.a * 100, unit: 's²/m', decimals: 3, note: 'Pente en s²/cm × 100 = pente en s²/m.' },
          { label: 'g = 4π² ÷ pente', value: g, unit: 'm/s²', decimals: 2, note: `Valeur de référence à Dakar : ${fmt(G_DAKAR, 2)} m/s².`, key: true },
        ];
      }
      if (sel.x === 'L' && sel.y === 'T') {
        return [{ label: 'Remarque', text: 'Si les points ne sont pas bien alignés sur une droite passant par l’origine, T n’est pas proportionnelle à L. Essaie T².' }];
      }
      return [];
    },
  },
  results: [
    {
      id: 'g',
      name: 'Intensité de la pesanteur g',
      label: 'D’après ton graphique T² = f(L), quelle valeur de g obtiens-tu ?',
      unit: 'm/s²',
      tol: 0.05,
      ref: G_DAKAR,
      refLabel: 'g à Dakar',
      expected: (ctx) => {
        const ls = new Set(ctx.rows.map((r) => r.L).filter(isNum));
        if (ls.size < 3) return null;
        const a = slope(ctx.rows, 'L', 'T2');
        return isNum(a) && a > 0 ? (4 * Math.PI ** 2) / (a * 100) : null;
      },
      missing: 'Il te faut des mesures pour au moins 3 longueurs différentes.',
    },
  ],
  science: [
    {
      title: 'La loi du pendule simple',
      text: 'Pour de petites oscillations, la période ne dépend que de la longueur L et de l’intensité de la pesanteur g : T = 2π √(L / g). Elle ne dépend ni de la masse, ni de l’angle de lâcher tant qu’il reste petit. Galilée l’a remarqué vers 1600 en observant un lustre qui se balançait : c’est l’isochronisme des petites oscillations.',
    },
    {
      title: 'Pourquoi tracer T² en fonction de L',
      text: 'En élevant au carré : T² = (4π² / g) × L. Le graphique T² = f(L) est une droite passant par l’origine, de pente 4π²/g. Avec une ficelle et un chronomètre, on peut donc mesurer g.',
    },
    {
      title: 'Et à Dakar ?',
      text: 'g ≈ 9,78 m/s² à Dakar, un peu moins qu’à Paris (9,81 m/s²) : la Terre tourne et elle est légèrement aplatie, donc on « pèse » un peu moins près de l’équateur.',
    },
  ],
  errors: [
    'Le temps de réaction au déclenchement et à l’arrêt du chronomètre (environ 0,1 à 0,2 s) : c’est pour ça qu’on chronomètre 10 oscillations et non une seule.',
    'Une erreur de comptage des oscillations.',
    'La longueur mesurée jusqu’au centre de l’objet, pas facile à repérer.',
  ],
  further: 'Défi : quelle longueur faut-il pour un pendule qui « bat la seconde » (un aller en 1 s, donc T = 2 s) ? Calcule-la, puis vérifie sur la paillasse.',
};

// ---------------------------------------------------------------------------
// 2. LOI D'OHM
// ---------------------------------------------------------------------------
export const OHM_DIPOLES = [
  { id: 'R1', label: 'Résistance R₁', R: 100 },
  { id: 'R2', label: 'Résistance R₂', R: 220 },
  { id: 'R3', label: 'Résistance R₃', R: 470 },
  { id: 'X', label: 'Résistance inconnue X' },
  { id: 'lampe', label: 'Lampe 6 V' },
];

const ohm = {
  id: 'ohm',
  title: 'La loi d’Ohm',
  subj: 'pc',
  cycle: 'both',
  levels: ['3e', '2nde'],
  duration: 35,
  icon: 'Zap',
  summary: 'Branche voltmètre et ampèremètre, trace la caractéristique U = f(I) et démasque une résistance inconnue.',
  hook:
    'Dans un atelier de réparation de téléphones à Colobane, un réparateur doit remplacer une résistance dont les anneaux de couleur sont effacés. Sans connaître sa valeur, impossible de la remplacer.',
  question: 'Quelle relation existe-t-il entre la tension U aux bornes d’un dipôle et l’intensité I du courant qui le traverse ?',
  minRows: 6,
  modes: {
    virtual: {
      label: 'Paillasse virtuelle',
      desc: 'Générateur réglable, voltmètre, ampèremètre avec calibres, résistances et lampe.',
    },
    real: {
      label: 'Au labo de ton établissement',
      desc: 'Si ta salle de sciences a des multimètres : à faire avec ton professeur ou ton club scientifique.',
      materials: [
        'Des piles de 1,5 V (ou un générateur de TP réglable)',
        'Deux ou trois résistances (par exemple 100 Ω et 220 Ω) et une petite lampe',
        'Deux multimètres : un en voltmètre, un en ampèremètre',
        'Des fils de connexion et un interrupteur',
      ],
      steps: [
        'Réalise le circuit en série : générateur, interrupteur, ampèremètre, résistance.',
        'Branche le voltmètre en dérivation, aux bornes de la résistance (borne COM côté « − »).',
        'Commence par le plus grand calibre de l’ampèremètre, puis descends si la valeur est petite.',
        'Fais varier la tension (1, 2 puis 3 piles en série, ou le bouton du générateur) et note U et I à chaque fois.',
        'Recommence avec une autre résistance, puis avec la lampe.',
      ],
      safety: [
        'Ne branche JAMAIS un montage sur une prise électrique (220 V) : danger de mort.',
        'Ouvre l’interrupteur entre deux mesures pour que les composants ne chauffent pas.',
      ],
    },
  },
  columns: [
    { key: 'dipole', label: 'Dipôle', kind: 'factor', type: 'text', options: OHM_DIPOLES.map(({ id, label }) => ({ id, label })), input: { type: 'choice', default: 'R1' } },
    { key: 'U', label: 'Tension', sym: 'U', unit: 'V', kind: 'measure', decimals: 2, input: { min: 0, max: 30, placeholder: '4,50' } },
    { key: 'I', label: 'Intensité', sym: 'I', unit: 'mA', kind: 'measure', decimals: 2, input: { min: 0, max: 5000, placeholder: '20,5' } },
    { key: 'R', label: 'Rapport', sym: 'U/I', unit: 'Ω', kind: 'derived', decimals: 0, fn: (r) => (isNum(r.U) && r.I > 0 ? r.U / (r.I / 1000) : null) },
  ],
  factors: ['dipole', 'U'],
  response: 'I',
  effectThreshold: 0.05,
  predictions: [
    {
      id: 'UI',
      text: 'Pour une résistance, quand la tension U augmente, l’intensité I…',
      options: UPDOWN,
      evaluate: (ctx) => {
        const res = ctx.rows.filter((r) => r.dipole !== 'lampe');
        const e = factorEffects(res, ['dipole', 'U'], (r) => r.I, 0.05).U;
        if (!e || !e.tested) return { status: 'untested', detail: 'Mesure I pour au moins deux tensions différentes avec la même résistance.' };
        return {
          status: 'ok',
          answer: e.effect,
          detail: `Avec la même résistance, quand U passe de ${val(e.from, 2, 'V')} à ${val(e.to, 2, 'V')}, I passe de ${val(e.yFrom, 1, 'mA')} à ${val(e.yTo, 1, 'mA')}.`,
        };
      },
    },
    {
      id: 'shape',
      text: 'Pour une résistance, le graphique U = f(I) est…',
      options: [
        { id: 'origin', label: 'une droite qui passe par l’origine' },
        { id: 'line', label: 'une droite qui ne passe pas par l’origine' },
        { id: 'curve', label: 'une courbe' },
      ],
      evaluate: (ctx) => {
        const groups = ['R1', 'R2', 'R3', 'X']
          .map((id) => ({ id, rows: ctx.rows.filter((r) => r.dipole === id) }))
          .filter((g) => g.rows.length >= 3)
          .sort((a, b) => b.rows.length - a.rows.length);
        if (!groups.length) return { status: 'untested', detail: 'Fais au moins 3 mesures avec une même résistance.' };
        const g = groups[0];
        const f = linearFit(g.rows.map((r) => ({ x: r.I, y: r.U })));
        const umax = maxOf(g.rows.map((r) => r.U));
        const label = OHM_DIPOLES.find((d) => d.id === g.id)?.label;
        if (!f) return { status: 'untested', detail: 'Fais varier la tension pour obtenir plusieurs points différents.' };
        const answer = f.r2 >= 0.995 ? (Math.abs(f.b) <= 0.05 * umax ? 'origin' : 'line') : f.r2 >= 0.98 ? 'line' : 'curve';
        return {
          status: 'ok',
          answer,
          detail: `${label} : coefficient de corrélation r² = ${fmt(f.r2, 4)} (1 = alignement parfait), ordonnée à l’origine ≈ ${val(f.b, 2, 'V')}.`,
        };
      },
    },
    {
      id: 'compare',
      text: 'Sous la même tension, une résistance de plus grande valeur laisse passer un courant…',
      options: [
        { id: 'more', label: 'plus intense' },
        { id: 'less', label: 'moins intense' },
        { id: 'same', label: 'de même intensité' },
      ],
      evaluate: (ctx) => {
        const known = ['R1', 'R2', 'R3']
          .map((id) => ({ id, R: slope(ctx.rows.filter((r) => r.dipole === id), 'I', 'U') * 1000 }))
          .filter((g) => isNum(g.R) && g.R > 0);
        if (known.length < 2) return { status: 'untested', detail: 'Compare au moins deux résistances différentes (R₁, R₂ ou R₃).' };
        known.sort((a, b) => a.R - b.R);
        const lo = known[0];
        const hi = known[known.length - 1];
        const u = 6;
        const same = hi.R / lo.R < 1.1;
        return {
          status: 'ok',
          answer: same ? 'same' : 'less',
          detail: `Sous ${u} V, avec ${OHM_DIPOLES.find((d) => d.id === lo.id).label} (${fmtSig(lo.R, 3)} Ω mesurés) I ≈ ${fmt((u / lo.R) * 1000, 1)} mA ; avec ${OHM_DIPOLES.find((d) => d.id === hi.id).label} (${fmtSig(hi.R, 3)} Ω) I ≈ ${fmt((u / hi.R) * 1000, 1)} mA.`,
        };
      },
    },
    {
      id: 'lampe',
      text: 'La lampe se comporte-t-elle comme une résistance (rapport U/I constant) ?',
      options: [
        { id: 'yes', label: 'oui' },
        { id: 'no', label: 'non' },
      ],
      evaluate: (ctx) => {
        const lr = ctx.rows.filter((r) => r.dipole === 'lampe' && r.I > 0 && r.U > 0).sort((a, b) => a.U - b.U);
        if (lr.length < 3 || lr[lr.length - 1].U < 2 * lr[0].U) {
          return { status: 'untested', detail: 'Fais au moins 3 mesures avec la lampe, sur une large plage de tension (de 1 V à 6 V par exemple).' };
        }
        const a = lr[0];
        const b = lr[lr.length - 1];
        const ra = a.U / (a.I / 1000);
        const rb = b.U / (b.I / 1000);
        return {
          status: 'ok',
          answer: rb > 1.15 * ra || rb < 0.85 * ra ? 'no' : 'yes',
          detail: `Le rapport U/I passe de ${fmtSig(ra, 3)} Ω (à ${val(a.U, 2, 'V')}) à ${fmtSig(rb, 3)} Ω (à ${val(b.U, 2, 'V')}).`,
        };
      },
    },
  ],
  analysis: {
    type: 'xy',
    groupBy: 'dipole',
    axes: ['I', 'U', 'R'],
    suggested: { x: 'I', y: 'U', fit: 'origin' },
    hint: 'Choisis un seul dipôle à la fois. Trace U en fonction de I : la pente de la droite te donne la résistance.',
    interpret: (sel, f) => {
      if (!f || sel.x !== 'I' || sel.y !== 'U') return [];
      return [
        { label: 'Pente de la droite', value: f.a, unit: 'V/mA', decimals: 4 },
        { label: 'R = pente × 1000', value: f.a * 1000, unit: 'Ω', decimals: 0, note: 'Une pente en V/mA, multipliée par 1000, donne des V/A, c’est-à-dire des ohms.', key: true },
      ];
    },
  },
  results: [
    {
      id: 'RX',
      name: 'Résistance inconnue X',
      modes: ['virtual'],
      label: 'Quelle est la valeur de la résistance inconnue X ?',
      unit: 'Ω',
      tol: 0.05,
      expected: (ctx) => {
        const rows = ctx.rows.filter((r) => r.dipole === 'X');
        if (rows.length < 2) return null;
        const a = slope(rows, 'I', 'U');
        return isNum(a) && a > 0 ? a * 1000 : null;
      },
      ref: (ctx) => ctx.state?.bench?.xR || null,
      refLabel: 'valeur du fabricant',
      missing: 'Fais au moins 2 mesures avec la résistance inconnue X.',
    },
    {
      id: 'R',
      name: 'Résistance R₁',
      modes: ['real'],
      label: 'Quelle est la valeur de ta première résistance (R₁) ?',
      unit: 'Ω',
      tol: 0.05,
      expected: (ctx) => {
        const rows = ctx.rows.filter((r) => r.dipole === 'R1');
        if (rows.length < 2) return null;
        const a = slope(rows, 'I', 'U');
        return isNum(a) && a > 0 ? a * 1000 : null;
      },
      missing: 'Fais au moins 2 mesures avec R₁.',
    },
  ],
  science: [
    {
      title: 'La loi d’Ohm',
      text: 'Pour un conducteur ohmique (une résistance), la tension U à ses bornes est proportionnelle à l’intensité I qui le traverse : U = R × I, avec U en volts (V), I en ampères (A) et R en ohms (Ω). Sa caractéristique U = f(I) est une droite qui passe par l’origine, et sa pente est R.',
    },
    {
      title: 'Attention aux unités',
      text: 'Avec I en milliampères, la pente est en V/mA : on la multiplie par 1000 pour obtenir des ohms. Par exemple 0,22 V/mA = 220 Ω.',
    },
    {
      title: 'La lampe n’est pas une résistance comme les autres',
      text: 'Quand le filament chauffe, sa résistance augmente : la caractéristique de la lampe est une courbe. La loi d’Ohm ne s’applique pas à elle.',
    },
  ],
  errors: [
    'La précision des appareils (le dernier chiffre affiché peut varier).',
    'Le calibre de l’ampèremètre : un calibre trop grand donne moins de chiffres significatifs.',
    'L’échauffement des composants si le courant passe longtemps.',
  ],
  further: 'Défi : avec ta valeur de X, retrouve son code couleur (anneaux) dans le tableau du cours. Puis prédis l’intensité sous 9 V et vérifie sur la paillasse.',
};

// ---------------------------------------------------------------------------
// 3. RESSORT (LOI DE HOOKE)
// ---------------------------------------------------------------------------
export const SPRINGS = {
  A: { label: 'Ressort A', k: 10, l0: 10.0, limit: 250 },
  B: { label: 'Ressort B', k: 25, l0: 8.0, limit: 600 },
};

const ressort = {
  id: 'ressort',
  title: 'L’allongement d’un ressort',
  subj: 'pc',
  cycle: 'both',
  levels: ['4e', '2nde'],
  duration: 30,
  icon: 'Ruler',
  summary: 'Accroche des masses, lis la règle et découvre comment fonctionne le peson du marché.',
  hook:
    'Au marché, la vendeuse de poisson pèse ses capitaines avec un peson : un simple ressort dans un tube, avec une aiguille devant des graduations. Comment un ressort peut-il « peser » ?',
  question: 'Comment l’allongement d’un ressort varie-t-il avec la masse qu’on y accroche ?',
  minRows: 5,
  modes: {
    virtual: {
      label: 'Paillasse virtuelle',
      desc: 'Deux ressorts, des masses marquées et une règle graduée à lire toi-même.',
    },
    real: {
      label: 'Pour de vrai, chez toi',
      desc: 'Un ressort ou un élastique, un sachet et de l’eau : 100 mL d’eau ont une masse de 100 g.',
      materials: [
        'Un ressort (de stylo, de lit…) ou un élastique solide',
        'Un petit sachet plastique solide et une ficelle',
        'Une bouteille ou un verre doseur gradué',
        'De l’eau : 100 mL d’eau ont une masse d’environ 100 g',
        'Une règle graduée',
      ],
      steps: [
        'Accroche le ressort par le haut, et le sachet vide en bas.',
        'Mesure la longueur à vide ℓ₀ du ressort (sachet vide : note m = 0).',
        'Verse 50 mL d’eau dans le sachet (m = 50 g), attends que ça ne bouge plus et mesure ℓ.',
        'Recommence en ajoutant 50 mL à chaque fois, jusqu’à environ 300 g.',
        'Si tu as un deuxième ressort ou un élastique, refais les mêmes mesures et compare.',
      ],
      safety: ['Ne tire pas trop fort sur le ressort : il pourrait se déformer pour toujours ou te pincer les doigts.'],
    },
  },
  columns: [
    { key: 'ressort', label: 'Ressort', kind: 'factor', type: 'text', options: [{ id: 'A', label: 'Ressort A' }, { id: 'B', label: 'Ressort B' }], input: { type: 'choice', default: 'A' } },
    { key: 'm', label: 'Masse accrochée', sym: 'm', unit: 'g', kind: 'factor', decimals: 0, input: { min: 0, max: 5000, placeholder: '100' } },
    { key: 'l', label: 'Longueur', sym: 'ℓ', unit: 'cm', kind: 'measure', decimals: 1, input: { min: 0.1, max: 300, placeholder: '14,5' } },
    {
      key: 'dl',
      label: 'Allongement',
      sym: 'Δℓ',
      unit: 'cm',
      kind: 'derived',
      decimals: 1,
      fn: (r, rows) => {
        const zero = rows.filter((x) => x.ressort === r.ressort && x.m === 0 && isNum(x.l));
        if (!zero.length || !isNum(r.l)) return null;
        return r.l - mean(zero.map((x) => x.l));
      },
    },
    { key: 'P', label: 'Poids accroché', sym: 'P = m·g', unit: 'N', kind: 'derived', decimals: 2, fn: (r) => (isNum(r.m) ? (r.m / 1000) * G_SCOLAIRE : null) },
  ],
  factors: ['ressort', 'm'],
  response: 'dl',
  effectThreshold: 0.05,
  predictions: [
    {
      id: 'prop',
      text: 'Quand on double la masse accrochée, l’allongement…',
      options: [
        { id: 'double', label: 'double aussi' },
        { id: 'more', label: 'augmente, mais pas du double' },
        { id: 'same', label: 'ne change pas' },
      ],
      evaluate: (ctx) => {
        const groups = ['A', 'B']
          .map((id) => ({ id, rows: ctx.rows.filter((r) => r.ressort === id && r.m > 0 && isNum(r.dl)) }))
          .filter((g) => g.rows.length >= 3)
          .sort((a, b) => b.rows.length - a.rows.length);
        if (!groups.length) {
          return { status: 'untested', detail: 'Mesure la longueur à vide (m = 0), puis au moins 3 masses différentes avec le même ressort.' };
        }
        const g = groups[0];
        const f = linearFit(g.rows.map((r) => ({ x: r.m, y: r.dl })), { origin: true });
        const pair = g.rows.flatMap((a) => g.rows.filter((b) => Math.abs(b.m - 2 * a.m) < 0.5).map((b) => [a, b]))[0];
        const pairText = pair
          ? ` Par exemple : m = ${val(pair[0].m, 0, 'g')} → Δℓ = ${val(pair[0].dl, 1, 'cm')} ; m = ${val(pair[1].m, 0, 'g')} → Δℓ = ${val(pair[1].dl, 1, 'cm')}.`
          : '';
        const ups = maxOf(g.rows.map((r) => r.dl)) > minOf(g.rows.map((r) => r.dl)) * 1.05;
        const answer = f && f.r2 >= 0.98 ? 'double' : ups ? 'more' : 'same';
        return {
          status: 'ok',
          answer,
          detail: `${SPRINGS[g.id]?.label || g.id} : les points (m ; Δℓ) ${answer === 'double' ? 'sont alignés sur une droite passant par l’origine' : 'ne sont pas alignés sur une droite passant par l’origine'} (r² = ${fmt(f ? f.r2 : NaN, 3)}).${pairText}`,
        };
      },
    },
    {
      id: 'springs',
      text: 'Avec la même masse, deux ressorts différents s’allongent…',
      options: [
        { id: 'same', label: 'de la même façon' },
        { id: 'diff', label: 'différemment : l’un est plus raide' },
      ],
      evaluate: (ctx) => {
        const ks = ['A', 'B'].map((id) => {
          const rows = ctx.rows.filter((r) => r.ressort === id && r.m > 0 && isNum(r.dl));
          return { id, n: rows.length, k: rows.length >= 2 ? slope(rows, 'dl', 'P') * 100 : NaN };
        });
        if (ks.some((k) => !isNum(k.k) || k.k <= 0)) {
          return { status: 'untested', detail: 'Fais au moins 2 mesures (en plus de la longueur à vide) avec chacun des deux ressorts.' };
        }
        const [a, b] = ks;
        const ratio = Math.max(a.k, b.k) / Math.min(a.k, b.k);
        return {
          status: 'ok',
          answer: ratio > 1.15 ? 'diff' : 'same',
          detail: `Raideur calculée : ressort A ≈ ${fmtSig(a.k, 3)} N/m, ressort B ≈ ${fmtSig(b.k, 3)} N/m.`,
        };
      },
    },
    {
      id: 'limite',
      text: 'Si on accroche une masse beaucoup trop lourde, puis qu’on l’enlève, le ressort…',
      options: [
        { id: 'back', label: 'reprend toujours sa longueur à vide' },
        { id: 'deformed', label: 'peut rester déformé pour toujours' },
      ],
      evaluate: (ctx) => {
        const deformed = ctx.state?.bench?.deformedOnce;
        if (deformed) {
          return {
            status: 'ok',
            answer: 'deformed',
            detail: `Tu as dépassé la limite d’élasticité du ${SPRINGS[deformed]?.label || 'ressort'} : une fois la masse retirée, il est resté plus long qu’au départ.`,
          };
        }
        return {
          status: 'untested',
          detail: 'Tu ne l’as pas testé, et c’est prudent avec un vrai ressort ! Sur la paillasse virtuelle, tu peux essayer sans rien casser.',
        };
      },
    },
  ],
  analysis: {
    type: 'xy',
    groupBy: 'ressort',
    axes: ['m', 'l', 'dl', 'P'],
    suggested: { x: 'dl', y: 'P', fit: 'origin' },
    hint: 'Trace le poids P en fonction de l’allongement Δℓ, pour un ressort à la fois. La pente donne la raideur k.',
    interpret: (sel, f) => {
      if (!f) return [];
      if (sel.x === 'dl' && sel.y === 'P') {
        return [
          { label: 'Pente de la droite', value: f.a, unit: 'N/cm', decimals: 3 },
          { label: 'Raideur k = pente × 100', value: f.a * 100, unit: 'N/m', decimals: 1, note: '1 N/cm = 100 N/m.', key: true },
        ];
      }
      if (sel.x === 'm' && sel.y === 'dl') {
        return [{ label: 'Allongement par gramme', value: f.a, unit: 'cm/g', decimals: 3 }];
      }
      return [];
    },
  },
  results: [
    {
      id: 'kA',
      name: 'Raideur k du ressort A',
      label: 'Quelle est la raideur k du ressort A ?',
      unit: 'N/m',
      tol: 0.06,
      expected: (ctx) => {
        const rows = ctx.rows.filter((r) => r.ressort === 'A' && r.m > 0 && isNum(r.dl));
        if (rows.length < 2) return null;
        const a = slope(rows, 'dl', 'P');
        return isNum(a) && a > 0 ? a * 100 : null;
      },
      ref: (ctx) => (ctx.mode === 'virtual' ? SPRINGS.A.k : null),
      refLabel: 'valeur du fabricant',
      missing: 'Mesure la longueur à vide du ressort A, puis au moins 2 masses.',
    },
  ],
  science: [
    {
      title: 'La loi de Hooke',
      text: 'Tant qu’on reste dans son domaine d’élasticité, un ressort s’allonge proportionnellement à la force qui le tire : T = k × Δℓ. Ici, cette force est le poids de la masse accrochée, P = m × g (g = 9,8 N/kg). Le coefficient k, en newtons par mètre (N/m), est la raideur : plus k est grand, plus le ressort est raide.',
    },
    {
      title: 'Le peson du marché',
      text: 'Puisque l’allongement est proportionnel au poids, il suffit de graduer le tube directement en kilogrammes. C’est le principe du peson et du dynamomètre.',
    },
    {
      title: 'La limite d’élasticité',
      text: 'Au-delà d’une certaine force, le ressort se déforme pour toujours : il ne reprend plus sa longueur à vide. C’est pourquoi chaque peson indique une charge maximale à ne pas dépasser.',
    },
  ],
  errors: [
    'La lecture de la règle : il faut placer l’œil bien en face de l’index (erreur de parallaxe).',
    'Le ressort qui oscille encore au moment de la lecture.',
    'Un élastique n’est pas un ressort : il ne suit pas toujours la loi de Hooke.',
  ],
  further: 'Défi : calcule la masse qui allongerait le ressort A de 12 cm, puis vérifie-la sur la paillasse virtuelle.',
};

// ---------------------------------------------------------------------------
// 4. CŒUR ET EFFORT PHYSIQUE
// ---------------------------------------------------------------------------
export const HEART_PROFILES = {
  sedentaire: { label: 'Élève peu sportif·ve', rest: 84, peak: 168, tau: 1.9, frRest: 18, frPeak: 40 },
  sportif: { label: 'Élève sportif·ve', rest: 66, peak: 150, tau: 0.9, frRest: 14, frPeak: 32 },
  moi: { label: 'Moi' },
};

const PHASES = [
  { id: 'repos', label: 'Repos' },
  { id: 'effort', label: 'Juste après l’effort' },
  { id: 'recup', label: 'Récupération' },
];

function heartSummary(rows) {
  const rest = rows.filter((r) => r.phase === 'repos' && isNum(r.fc));
  const effort = rows.filter((r) => r.phase === 'effort' && isNum(r.fc));
  if (!rest.length || !effort.length) return null;
  const fcRest = mean(rest.map((r) => r.fc));
  const fcMax = maxOf(rows.map((r) => r.fc));
  const tEnd = maxOf(effort.map((r) => r.t));
  const rec = rows.filter((r) => r.phase === 'recup' && isNum(r.fc) && r.t > tEnd).sort((a, b) => a.t - b.t);
  const back = rec.find((r) => r.fc <= fcRest * 1.1);
  return {
    fcRest,
    fcMax,
    tEnd,
    rec,
    recovery: back ? back.t - tEnd : null,
    lastDt: rec.length ? rec[rec.length - 1].t - tEnd : null,
  };
}

const coeur = {
  id: 'coeur',
  title: 'Le cœur pendant l’effort',
  subj: 'svt',
  cycle: 'college',
  levels: ['5e', '4e', '3e'],
  duration: 25,
  icon: 'HeartPulse',
  summary: 'Mesure ton pouls et ta respiration au repos, après 30 flexions et pendant la récupération.',
  hook:
    'Après un match de navétanes ou une séance de lutte, on sent son cœur cogner et on respire vite. Combien de temps faut-il pour que tout redevienne calme ? Et est-ce pareil pour tout le monde ?',
  question: 'Comment les fréquences cardiaque et respiratoire varient-elles pendant et après un effort physique ?',
  minRows: 5,
  modes: {
    virtual: {
      label: 'Paillasse virtuelle',
      desc: 'Deux élèves virtuels équipés d’une montre cardio : choisis l’effort et mesure.',
    },
    real: {
      label: 'Sur toi, pour de vrai',
      desc: 'Ton corps, tes doigts sur ton poignet et le minuteur SymLab.',
      materials: ['Ton corps !', 'Le chronomètre et le minuteur 15 s de cette page', 'Un peu de place pour faire 30 flexions'],
      steps: [
        'Assieds-toi 2 minutes au calme, puis démarre le chronomètre de séance : c’est t = 0.',
        'Trouve ton pouls : deux doigts (pas le pouce) à l’intérieur du poignet, sous le pouce, ou sur le côté du cou.',
        'Lance le minuteur 15 s et compte tes battements. Puis compte tes respirations pendant 30 s.',
        'Fais 30 flexions (accroupi, debout) en une minute environ.',
        'Juste après, mesure à nouveau pouls et respiration, en notant le temps t du chronomètre.',
        'Reste assis et mesure encore toutes les minutes pendant 5 minutes.',
      ],
      safety: [
        'Si tu as un problème de santé (asthme, drépanocytose, problème cardiaque…), ne fais pas l’effort : utilise la paillasse virtuelle.',
        'Arrête-toi tout de suite si tu as des vertiges ou mal à la poitrine.',
      ],
    },
  },
  columns: [
    { key: 'profil', label: 'Élève', kind: 'factor', type: 'text', options: Object.entries(HEART_PROFILES).map(([id, p]) => ({ id, label: p.label })), modes: ['virtual'] },
    { key: 'phase', label: 'Moment', kind: 'factor', type: 'text', options: PHASES, input: { type: 'choice', default: 'repos' } },
    { key: 't', label: 'Temps', sym: 't', unit: 'min', kind: 'factor', decimals: 1, input: { min: 0, max: 120, placeholder: '0', fromClock: true } },
    { key: 'b15', label: 'Battements en 15 s', unit: '', kind: 'measure', decimals: 0, modes: ['real'], input: { min: 5, max: 70, placeholder: '20', fromCountdown: true } },
    { key: 'r30', label: 'Respirations en 30 s', unit: '', kind: 'measure', decimals: 0, modes: ['real'], input: { min: 1, max: 40, placeholder: '9', optional: true } },
    { key: 'fcm', kind: 'measure', hidden: true, label: 'FC montre', modes: ['virtual'] },
    { key: 'frm', kind: 'measure', hidden: true, label: 'FR montre', modes: ['virtual'] },
    { key: 'fc', label: 'Fréquence cardiaque', sym: 'FC', unit: 'batt./min', kind: 'derived', decimals: 0, fn: (r) => (isNum(r.fcm) ? r.fcm : isNum(r.b15) ? 4 * r.b15 : null) },
    { key: 'fr', label: 'Fréquence respiratoire', sym: 'FR', unit: 'resp./min', kind: 'derived', decimals: 0, fn: (r) => (isNum(r.frm) ? r.frm : isNum(r.r30) ? 2 * r.r30 : null) },
  ],
  factors: ['profil', 'phase'],
  response: 'fc',
  predictions: [
    {
      id: 'fc',
      text: 'Pendant l’effort, la fréquence cardiaque…',
      options: UPDOWN,
      evaluate: (ctx) => {
        const rest = ctx.rows.filter((r) => r.phase === 'repos' && isNum(r.fc));
        const eff = ctx.rows.filter((r) => r.phase === 'effort' && isNum(r.fc));
        if (!rest.length || !eff.length) return { status: 'untested', detail: 'Mesure ta fréquence cardiaque au repos ET juste après l’effort.' };
        const a = mean(rest.map((r) => r.fc));
        const b = mean(eff.map((r) => r.fc));
        const rel = (b - a) / a;
        return {
          status: 'ok',
          answer: rel > 0.1 ? 'up' : rel < -0.1 ? 'down' : 'none',
          detail: `Au repos : ${fmt(a, 0)} battements/min en moyenne ; juste après l’effort : ${fmt(b, 0)} battements/min (${rel >= 0 ? '+' : ''}${fmt(rel * 100, 0)} %).`,
        };
      },
    },
    {
      id: 'fr',
      text: 'Pendant l’effort, la fréquence respiratoire…',
      options: UPDOWN,
      evaluate: (ctx) => {
        const rest = ctx.rows.filter((r) => r.phase === 'repos' && isNum(r.fr));
        const eff = ctx.rows.filter((r) => r.phase === 'effort' && isNum(r.fr));
        if (!rest.length || !eff.length) return { status: 'untested', detail: 'Compte tes respirations au repos ET juste après l’effort.' };
        const a = mean(rest.map((r) => r.fr));
        const b = mean(eff.map((r) => r.fr));
        const rel = (b - a) / a;
        return {
          status: 'ok',
          answer: rel > 0.1 ? 'up' : rel < -0.1 ? 'down' : 'none',
          detail: `Au repos : ${fmt(a, 0)} respirations/min ; juste après l’effort : ${fmt(b, 0)} respirations/min.`,
        };
      },
    },
    {
      id: 'recup',
      text: 'Après l’effort, la fréquence cardiaque revient près de sa valeur de repos…',
      options: [
        { id: 'immediate', label: 'immédiatement (moins de 30 s)' },
        { id: 'minutes', label: 'progressivement, en quelques minutes' },
        { id: 'never', label: 'elle ne redescend pas' },
      ],
      evaluate: (ctx) => {
        const profiles = [...new Set(ctx.rows.map((r) => r.profil || 'moi'))];
        for (const p of profiles) {
          const s = heartSummary(ctx.rows.filter((r) => (r.profil || 'moi') === p));
          if (!s || !s.rec.length) continue;
          const name = HEART_PROFILES[p]?.label || 'Moi';
          if (isNum(s.recovery)) {
            return {
              status: 'ok',
              answer: s.recovery <= 0.5 ? 'immediate' : 'minutes',
              detail: `${name} : ${fmt(s.fcMax, 0)} battements/min au maximum, de retour près de la valeur de repos (${fmt(s.fcRest, 0)}) environ ${fmt(s.recovery, 1)} min après la fin de l’effort.`,
            };
          }
          if (s.lastDt >= 8) {
            return { status: 'ok', answer: 'never', detail: `${name} : toujours au-dessus de la valeur de repos ${fmt(s.lastDt, 0)} min après l’effort.` };
          }
          return { status: 'untested', detail: `${name} : la fréquence cardiaque n’est pas encore revenue au repos. Continue à mesurer quelques minutes de plus.` };
        }
        return { status: 'untested', detail: 'Mesure au repos, juste après l’effort, puis plusieurs fois pendant la récupération.' };
      },
    },
    {
      id: 'sport',
      text: 'Par rapport à une personne peu sportive, une personne sportive récupère…',
      options: [
        { id: 'faster', label: 'plus vite' },
        { id: 'slower', label: 'moins vite' },
        { id: 'same', label: 'à la même vitesse' },
      ],
      evaluate: (ctx) => {
        const a = heartSummary(ctx.rows.filter((r) => r.profil === 'sportif'));
        const b = heartSummary(ctx.rows.filter((r) => r.profil === 'sedentaire'));
        if (!a || !b || !a.rec.length || !b.rec.length || (!isNum(a.recovery) && !isNum(b.recovery))) {
          return {
            status: 'untested',
            detail:
              ctx.mode === 'real'
                ? 'Compare tes mesures avec celles d’un·e camarade sportif·ve, ou teste les deux élèves de la paillasse virtuelle.'
                : 'Fais l’expérience complète (repos, effort, récupération) avec les DEUX élèves virtuels.',
          };
        }
        const ra = isNum(a.recovery) ? a.recovery : Infinity;
        const rb = isNum(b.recovery) ? b.recovery : Infinity;
        const fmtR = (x) => (Number.isFinite(x) ? `${fmt(x, 1)} min` : 'pas encore revenu au repos');
        return {
          status: 'ok',
          answer: ra < rb - 0.25 ? 'faster' : rb < ra - 0.25 ? 'slower' : 'same',
          detail: `Retour au repos : élève sportif·ve ${fmtR(ra)} ; élève peu sportif·ve ${fmtR(rb)}.`,
        };
      },
    },
  ],
  analysis: {
    type: 'xy',
    groupBy: 'profil',
    compareGroups: true,
    axes: ['t', 'fc', 'fr'],
    suggested: { x: 't', y: 'fc', fit: 'none' },
    fits: ['none'],
    connect: true,
    hint: 'Trace la fréquence cardiaque en fonction du temps. Repère le repos, le pic après l’effort, puis la récupération.',
    refLine: (rows, sel) => {
      if (sel.y !== 'fc' && sel.y !== 'fr') return [];
      const rest = rows.filter((r) => r.phase === 'repos' && isNum(r[sel.y]));
      if (!rest.length) return [];
      return [{ y: mean(rest.map((r) => r[sel.y])), label: 'repos' }];
    },
    summarize: (rows) => {
      const s = heartSummary(rows);
      if (!s) return [];
      return [
        { label: 'FC au repos', value: s.fcRest, unit: 'batt./min', decimals: 0 },
        { label: 'FC maximale', value: s.fcMax, unit: 'batt./min', decimals: 0 },
        { label: 'Augmentation', value: ((s.fcMax - s.fcRest) / s.fcRest) * 100, unit: '%', decimals: 0, key: true },
        { label: 'Retour au repos', value: s.recovery, unit: 'min après l’effort', decimals: 1, text: isNum(s.recovery) ? null : 'pas encore atteint' },
      ];
    },
  },
  results: [
    {
      id: 'hausse',
      name: 'Hausse de la fréquence cardiaque',
      label: 'De combien de % la fréquence cardiaque a-t-elle augmenté entre le repos et son maximum ?',
      unit: '%',
      tol: 0.08,
      expected: (ctx) => {
        const profiles = [...new Set(ctx.rows.map((r) => r.profil || 'moi'))];
        const s = heartSummary(ctx.rows.filter((r) => (r.profil || 'moi') === profiles[0]));
        return s ? ((s.fcMax - s.fcRest) / s.fcRest) * 100 : null;
      },
      hint: (ctx) => {
        const first = ctx.rows[0]?.profil;
        return first && first !== 'moi' ? `Calcule-le pour : ${HEART_PROFILES[first].label} (le premier élève que tu as mesuré).` : 'Utilise ta fréquence au repos et ta fréquence maximale.';
      },
      missing: 'Il te faut une mesure au repos et une mesure juste après l’effort.',
    },
  ],
  science: [
    {
      title: 'Pourquoi le cœur s’accélère',
      text: 'Pendant un effort, les muscles travaillent plus : ils consomment davantage de dioxygène (O₂) et de nutriments (glucose), et rejettent plus de dioxyde de carbone (CO₂). Le cœur bat plus vite et plus fort pour augmenter le débit de sang qui les irrigue, et la respiration s’accélère pour faire entrer plus d’O₂ dans le sang au niveau des poumons.',
    },
    {
      title: 'La récupération',
      text: 'Après l’effort, les fréquences cardiaque et respiratoire diminuent progressivement et reviennent à leurs valeurs de repos en quelques minutes. Chez une personne entraînée, le cœur est plus efficace : sa fréquence de repos est plus basse et sa récupération plus rapide.',
    },
    {
      title: 'Repères',
      text: 'Au repos, la fréquence cardiaque d’un adolescent est en général comprise entre 60 et 100 battements par minute, et la fréquence respiratoire entre 12 et 20 respirations par minute.',
    },
  ],
  errors: [
    'Un battement oublié ou compté en trop sur 15 s fait une erreur de 4 battements par minute.',
    'Le temps perdu entre la fin de l’effort et le début du comptage : le cœur ralentit déjà.',
    'Une seule mesure par moment : la répéter rendrait le résultat plus sûr.',
  ],
  further: 'Défi : invente une expérience pour savoir si monter un escalier fatigue plus le cœur que 30 flexions. Quel paramètre dois-tu garder identique ?',
};

// ---------------------------------------------------------------------------
// 5. INDICATEUR COLORÉ NATUREL : LE BISSAP
// ---------------------------------------------------------------------------
export const BISSAP_COLORS = [
  { id: 'rouge', label: 'Rouge', hex: '#C62839' },
  { id: 'rose', label: 'Rose', hex: '#C2457A' },
  { id: 'violet', label: 'Violet', hex: '#7B4B94' },
  { id: 'bleu', label: 'Bleu', hex: '#3E62A8' },
  { id: 'vert', label: 'Vert', hex: '#3E8E5A' },
  { id: 'jaune', label: 'Jaune', hex: '#C9A52E' },
];

export const BISSAP_SOLUTIONS = [
  { id: 'citron', label: 'Jus de citron', short: 'Citron', pH: 2.3 },
  { id: 'vinaigre', label: 'Vinaigre', pH: 2.9 },
  { id: 'bouye', label: 'Jus de bouye (pain de singe)', short: 'Bouye', pH: 3.4 },
  { id: 'soow', label: 'Lait caillé (soow)', short: 'Lait caillé', pH: 4.5 },
  { id: 'eau', label: 'Eau du robinet', short: 'Eau', pH: 7.0 },
  { id: 'bicarbonate', label: 'Eau + bicarbonate', short: 'Bicarbonate', pH: 8.3 },
  { id: 'savon', label: 'Eau savonneuse', short: 'Savon', pH: 9.8 },
  { id: 'cendre', label: 'Eau de cendre (lessive)', short: 'Cendre', pH: 11.8 },
  { id: 'mystere', label: 'Solution mystère', short: 'Mystère', pH: null },
];

export const MYSTERY_PH = [3.1, 7.0, 10.6];

// Teinte des anthocyanes du bissap selon le pH (approximation pédagogique).
const BISSAP_RAMP = [
  [1, [205, 30, 52]],
  [3, [196, 38, 62]],
  [4.5, [181, 58, 108]],
  [6, [128, 70, 140]],
  [7, [104, 76, 150]],
  [8.3, [70, 92, 168]],
  [9.8, [52, 128, 126]],
  [11, [74, 142, 78]],
  [12.5, [176, 160, 48]],
  [14, [196, 168, 46]],
];

/** Couleur (hex) que prend le bissap dans une solution de pH donné. */
export function bissapColor(pH) {
  if (!isNum(pH)) return '#7B4B94';
  const p = Math.max(1, Math.min(14, pH));
  let i = 0;
  while (i < BISSAP_RAMP.length - 2 && p > BISSAP_RAMP[i + 1][0]) i += 1;
  const [p0, c0] = BISSAP_RAMP[i];
  const [p1, c1] = BISSAP_RAMP[i + 1];
  const t = (p - p0) / (p1 - p0);
  const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** Noms de couleur acceptables pour la teinte d'un pH donné (perception tolérante). */
export function acceptableColors(pH) {
  if (pH < 3.8) return ['rouge', 'rose'];
  if (pH < 5.5) return ['rose', 'rouge', 'violet'];
  if (pH < 7.6) return ['violet', 'rose', 'bleu'];
  if (pH < 9) return ['bleu', 'violet'];
  if (pH < 11.6) return ['vert', 'bleu'];
  return ['vert', 'jaune'];
}

/** pH typique d'un liquide réel d'après son nom (pour vérifier un classement sans papier pH). */
export function typicalPH(name) {
  const n = String(name || '').toLowerCase();
  const table = [
    // Du plus précis au plus général : « eau savonneuse » doit trouver « savon » avant « eau ».
    ['citron', 2.3], ['vinaigre', 2.9], ['tamarin', 2.8], ['dakhar', 2.8], ['bouye', 3.4], ['pain de singe', 3.4],
    ['bissap', 3], ['coca', 2.5], ['soda', 3], ['orange', 3.5], ['tomate', 4.3], ['soow', 4.5], ['lait caillé', 4.5],
    ['bicarbonate', 8.3], ['dentifrice', 9], ['savon', 9.8], ['lessive', 11], ['cendre', 11.8], ['javel', 12.5],
    ['eau de pluie', 6], ['lait', 6.7], ['sucre', 7], ['sel', 7], ['eau', 7],
  ];
  const hit = table.find(([k]) => n.includes(k));
  return hit ? hit[1] : null;
}

export function phClass(pH) {
  if (!isNum(pH)) return null;
  if (pH < 6.5) return 'acide';
  if (pH <= 7.5) return 'neutre';
  return 'basique';
}

const ACID_IDS = ['citron', 'vinaigre', 'bouye', 'soow', 'tamarin'];
const BASE_IDS = ['savon', 'cendre', 'bicarbonate'];
const RED = ['rouge', 'rose'];
const GREEN = ['vert', 'bleu', 'jaune'];

function colorFamily(rows) {
  if (!rows.length) return null;
  const red = rows.filter((r) => RED.includes(r.couleur)).length;
  const green = rows.filter((r) => GREEN.includes(r.couleur)).length;
  const other = rows.length - red - green;
  if (red >= green && red >= other) return 'red';
  if (green >= red && green >= other) return 'green';
  return 'same';
}

const solutionKey = (r) => {
  if (r.solution && BISSAP_SOLUTIONS.some((s) => s.id === r.solution)) return r.solution;
  const name = String(r.solutionName || r.solution || '').toLowerCase();
  return [...ACID_IDS, ...BASE_IDS, 'eau'].find((k) => name.includes(k)) || name;
};

const colorList = (rows) =>
  rows.map((r) => `${r.solutionName || BISSAP_SOLUTIONS.find((s) => s.id === r.solution)?.label || r.solution} : ${BISSAP_COLORS.find((c) => c.id === r.couleur)?.label.toLowerCase() || '?'}`).join(' ; ');

const bissap = {
  id: 'bissap',
  title: 'Le bissap, indicateur coloré',
  subj: 'pc',
  cycle: 'both',
  levels: ['3e', '2nde'],
  duration: 30,
  icon: 'Droplets',
  summary: 'Fabrique un indicateur coloré avec des fleurs de bissap et classe les liquides de la cuisine.',
  hook:
    'Le jus de bissap est d’un rouge éclatant. Mais as-tu déjà vu sa couleur changer, par exemple au contact du savon de la vaisselle ? Et si cette boisson pouvait servir d’instrument de chimie ?',
  question: 'Le jus de bissap peut-il servir à savoir si un liquide est acide, neutre ou basique ?',
  minRows: 5,
  modes: {
    virtual: {
      label: 'Paillasse virtuelle',
      desc: 'Neuf liquides du quotidien, un compte-gouttes de bissap et du papier pH.',
    },
    real: {
      label: 'Pour de vrai, dans ta cuisine',
      desc: 'Des fleurs de bissap, des verres transparents et les liquides de la maison.',
      materials: [
        'Une poignée de fleurs de bissap séchées',
        'De l’eau chaude (avec un adulte) et une passoire',
        'Des verres ou flacons transparents (au moins 5)',
        'Des liquides de la maison : jus de citron, vinaigre, eau, eau savonneuse, bicarbonate… et du jus de bouye ou de tamarin si tu en as',
        'Une cuillère et une feuille blanche',
      ],
      steps: [
        'Fais infuser le bissap 10 minutes dans de l’eau chaude, filtre et laisse refroidir : c’est ton indicateur.',
        'Verse la même quantité de chaque liquide dans un verre différent et note son nom.',
        'Ajoute une cuillère de bissap dans chaque verre et mélange.',
        'Pose les verres devant la feuille blanche et note la couleur obtenue.',
        'Si tu as du papier pH, mesure aussi le pH de chaque liquide.',
      ],
      safety: [
        'Ne goûte aucun mélange.',
        'L’eau de cendre est très basique et irritante : seulement avec un adulte, sans la toucher. N’utilise pas d’eau de Javel.',
      ],
    },
  },
  columns: [
    { key: 'solution', label: 'Liquide testé', kind: 'factor', type: 'text', options: BISSAP_SOLUTIONS.map(({ id, label }) => ({ id, label })), modes: ['virtual'] },
    { key: 'solutionName', label: 'Liquide testé', kind: 'factor', type: 'text', modes: ['real'], input: { type: 'text', placeholder: 'Jus de citron', suggestions: BISSAP_SOLUTIONS.filter((s) => s.id !== 'mystere').map((s) => s.label) } },
    { key: 'couleur', label: 'Couleur avec le bissap', kind: 'measure', type: 'text', swatch: true, options: BISSAP_COLORS, input: { type: 'color' } },
    { key: 'pH', label: 'pH (papier pH)', sym: 'pH', unit: '', kind: 'measure', decimals: 1, input: { min: 0, max: 14, placeholder: '7', optional: true } },
  ],
  factors: ['solution'],
  response: 'couleur',
  predictions: [
    {
      id: 'acide',
      text: 'Avec un liquide acide (jus de citron, vinaigre), le bissap devient…',
      options: [
        { id: 'red', label: 'rouge vif ou rose' },
        { id: 'green', label: 'vert ou bleu' },
        { id: 'same', label: 'violet, comme dans l’eau' },
      ],
      evaluate: (ctx) => {
        const rows = ctx.rows.filter((r) => ACID_IDS.includes(solutionKey(r)) && r.couleur);
        if (!rows.length) return { status: 'untested', detail: 'Teste au moins un liquide acide connu : jus de citron, vinaigre ou jus de bouye.' };
        return { status: 'ok', answer: colorFamily(rows), detail: `Tes observations : ${colorList(rows)}.` };
      },
    },
    {
      id: 'base',
      text: 'Avec un liquide basique (eau savonneuse, eau de cendre), le bissap devient…',
      options: [
        { id: 'red', label: 'rouge vif ou rose' },
        { id: 'green', label: 'vert, bleu ou jaune' },
        { id: 'same', label: 'violet, comme dans l’eau' },
      ],
      evaluate: (ctx) => {
        const rows = ctx.rows.filter((r) => BASE_IDS.includes(solutionKey(r)) && r.couleur);
        if (!rows.length) return { status: 'untested', detail: 'Teste au moins un liquide basique connu : eau savonneuse, bicarbonate ou eau de cendre.' };
        return { status: 'ok', answer: colorFamily(rows), detail: `Tes observations : ${colorList(rows)}.` };
      },
    },
    {
      id: 'indic',
      text: 'Le bissap peut-il servir d’indicateur coloré acide / base ?',
      options: [
        { id: 'yes', label: 'oui' },
        { id: 'no', label: 'non' },
      ],
      evaluate: (ctx) => {
        const acid = colorFamily(ctx.rows.filter((r) => ACID_IDS.includes(solutionKey(r)) && r.couleur));
        const base = colorFamily(ctx.rows.filter((r) => BASE_IDS.includes(solutionKey(r)) && r.couleur));
        if (!acid || !base) return { status: 'untested', detail: 'Compare au moins un liquide acide et un liquide basique.' };
        return {
          status: 'ok',
          answer: acid !== base ? 'yes' : 'no',
          detail: acid !== base ? 'La couleur n’est pas la même en milieu acide et en milieu basique.' : 'Tu as noté la même famille de couleurs pour les acides et les bases.',
        };
      },
    },
  ],
  analysis: { type: 'custom', component: 'bissap' },
  results: [
    {
      id: 'mystere',
      name: 'Nature de la solution mystère',
      modes: ['virtual'],
      type: 'choice',
      label: 'D’après ton échelle de teintes, la solution mystère est…',
      options: [
        { id: 'acide', label: 'acide' },
        { id: 'neutre', label: 'neutre' },
        { id: 'basique', label: 'basique' },
      ],
      expected: (ctx) => {
        if (!ctx.rows.some((r) => r.solution === 'mystere' && r.couleur)) return null;
        return phClass(ctx.state?.bench?.mysteryPH);
      },
      missing: 'Teste d’abord la solution mystère avec le bissap.',
    },
  ],
  science: [
    {
      title: 'Un indicateur coloré naturel',
      text: 'Les fleurs d’hibiscus (bissap) contiennent des pigments, les anthocyanes, dont la couleur dépend du pH : rouge vif en milieu acide, violet près de la neutralité, puis bleu-vert et jaunâtre en milieu basique. C’est un indicateur coloré, comme le BBT ou la phénolphtaléine du laboratoire.',
    },
    {
      title: 'Le pH',
      text: 'Le pH mesure l’acidité d’une solution aqueuse, sur une échelle de 0 à 14 : pH < 7 acide, pH = 7 neutre, pH > 7 basique. Le jus de citron (pH ≈ 2) est très acide, l’eau de cendre (pH ≈ 12) est très basique.',
    },
    {
      title: 'Bon à savoir',
      text: 'La boisson bissap est elle-même acide (pH ≈ 3) : c’est pour ça qu’elle est rouge. Le chou rouge et l’oignon violet contiennent aussi des anthocyanes.',
    },
  ],
  errors: [
    'Les couleurs sont difficiles à nommer : deux personnes peuvent voir « rose » ou « violet » pour le même verre.',
    'La quantité de bissap ajoutée change l’intensité de la couleur : il faut la garder identique.',
    'La lumière (soleil, néon) modifie l’aspect des couleurs : observe toujours devant une feuille blanche.',
  ],
  further: 'Défi : avec ton échelle de teintes, teste d’autres liquides de la maison (jus de tamarin, lait, eau de pluie, dentifrice dilué…) et prédis leur pH avant de le mesurer.',
};

// ---------------------------------------------------------------------------
// 6. TEMPS DE RÉACTION
// ---------------------------------------------------------------------------
export const REACTION_CONDITIONS = [
  { id: 'dominante', label: 'Main dominante' },
  { id: 'autre', label: 'Autre main' },
  { id: 'distrait', label: 'Main dominante + calcul mental' },
];

function compareConditions(ctx, a, b, untested) {
  const ta = ctx.rows.filter((r) => r.condition === a && isNum(r.tr)).map((r) => r.tr);
  const tb = ctx.rows.filter((r) => r.condition === b && isNum(r.tr)).map((r) => r.tr);
  if (ta.length < 3 || tb.length < 3) return { status: 'untested', detail: untested };
  const ma = mean(ta);
  const mb = mean(tb);
  const spread = ((sd(ta) || 0) + (sd(tb) || 0)) / 2;
  const diff = mb - ma;
  const answer = Math.abs(diff) < Math.max(12, 0.5 * spread) ? 'same' : diff > 0 ? 'slower' : 'faster';
  const la = REACTION_CONDITIONS.find((c) => c.id === a).label.toLowerCase();
  const lb = REACTION_CONDITIONS.find((c) => c.id === b).label.toLowerCase();
  return {
    status: 'ok',
    answer,
    detail: `Moyenne ${la} : ${fmt(ma, 0)} ms (${ta.length} essais) ; ${lb} : ${fmt(mb, 0)} ms (${tb.length} essais). Écart : ${fmt(Math.abs(diff), 0)} ms, pour une dispersion typique de ±${fmt(spread, 0)} ms.`,
  };
}

const FASTER_SLOWER = [
  { id: 'faster', label: 'plus vite' },
  { id: 'slower', label: 'moins vite' },
  { id: 'same', label: 'aussi vite' },
];

const reaction = {
  id: 'reaction',
  title: 'Mon temps de réaction',
  subj: 'svt',
  cycle: 'both',
  levels: ['4e', '3e', '2nde'],
  duration: 20,
  icon: 'Gauge',
  summary: 'Ton téléphone mesure ton temps de réaction au millième de seconde. Main dominante, autre main, distraction : compare !',
  hook:
    'Un gardien face à un penalty, un chauffeur de car rapide qui voit un enfant traverser… Entre le moment où l’œil voit et celui où la main agit, il se passe un temps très court. Mais combien exactement ?',
  question: 'Combien de temps mets-tu pour réagir à un signal ? Et ce temps change-t-il selon la main ou quand tu es distrait·e ?',
  minRows: 9,
  modes: {
    virtual: {
      label: 'Test sur l’écran',
      desc: 'Touche l’écran dès que le signal apparaît : la mesure est réelle, c’est toi qui es testé·e.',
    },
    real: {
      label: 'Test de la règle, à deux',
      desc: 'Une règle de 30 cm qui tombe : sa chute te donne ton temps de réaction.',
      materials: ['Une règle de 30 cm (ou plus)', 'Un·e camarade'],
      steps: [
        'Ton/ta camarade tient la règle verticalement par le haut, le zéro en bas.',
        'Place ton pouce et ton index de part et d’autre du zéro, sans toucher la règle.',
        'Sans prévenir, il/elle lâche la règle : attrape-la le plus vite possible.',
        'Lis la distance d (en cm) au niveau du haut de tes doigts.',
        'Fais au moins 5 essais par condition : main dominante, autre main, puis en comptant à voix haute à rebours de 3 en 3 à partir de 100.',
      ],
      safety: [],
    },
  },
  columns: [
    { key: 'condition', label: 'Condition', kind: 'factor', type: 'text', options: REACTION_CONDITIONS, input: { type: 'choice', default: 'dominante' } },
    { key: 'd', label: 'Distance de chute', sym: 'd', unit: 'cm', kind: 'measure', decimals: 1, modes: ['real'], input: { min: 0.5, max: 100, placeholder: '18' } },
    { key: 'tm', kind: 'measure', hidden: true, label: 'Temps écran', modes: ['virtual'] },
    {
      key: 'tr',
      label: 'Temps de réaction',
      sym: 't',
      unit: 'ms',
      kind: 'derived',
      decimals: 0,
      fn: (r) => (isNum(r.tm) ? r.tm : isNum(r.d) && r.d > 0 ? Math.sqrt((2 * (r.d / 100)) / G_SCOLAIRE) * 1000 : null),
    },
  ],
  factors: ['condition'],
  response: 'tr',
  predictions: [
    {
      id: 'ordre',
      text: 'Mon temps de réaction est d’environ…',
      options: [
        { id: 'c2', label: '0,02 s (2 centièmes)' },
        { id: 'd2', label: '0,2 s (2 dixièmes)' },
        { id: 's2', label: '2 s' },
      ],
      evaluate: (ctx) => {
        const t = ctx.rows.map((r) => r.tr).filter(isNum);
        if (t.length < 3) return { status: 'untested', detail: 'Fais au moins 3 essais.' };
        const m = mean(t);
        return {
          status: 'ok',
          answer: m < 60 ? 'c2' : m < 800 ? 'd2' : 's2',
          detail: `Ta moyenne sur ${t.length} essais : ${fmt(m, 0)} ms, soit ${fmt(m / 1000, 2)} s.`,
        };
      },
    },
    {
      id: 'main',
      text: 'Avec mon autre main (non dominante), je réagis…',
      options: FASTER_SLOWER,
      evaluate: (ctx) => compareConditions(ctx, 'dominante', 'autre', 'Fais au moins 3 essais avec chaque main.'),
    },
    {
      id: 'distrait',
      text: 'Quand je fais du calcul mental en même temps, je réagis…',
      options: FASTER_SLOWER,
      evaluate: (ctx) => compareConditions(ctx, 'dominante', 'distrait', 'Fais au moins 3 essais sans distraction et 3 essais en comptant à rebours.'),
    },
  ],
  analysis: { type: 'custom', component: 'reaction' },
  results: [
    {
      id: 'moy',
      name: 'Temps de réaction moyen (main dominante)',
      label: 'Quel est ton temps de réaction moyen avec ta main dominante (sans distraction) ?',
      unit: 'ms',
      tol: 0.04,
      expected: (ctx) => {
        const t = ctx.rows.filter((r) => r.condition === 'dominante').map((r) => r.tr).filter(isNum);
        return t.length >= 3 ? mean(t) : null;
      },
      missing: 'Fais au moins 3 essais avec ta main dominante.',
    },
  ],
  science: [
    {
      title: 'Le trajet du message nerveux',
      text: 'L’œil (un récepteur) voit le signal et envoie un message nerveux au cerveau par le nerf optique. Le cerveau l’analyse et commande la main : le message descend par la moelle épinière puis par un nerf moteur jusqu’aux muscles. Tout ce trajet prend environ 0,2 à 0,3 s.',
    },
    {
      title: 'Distraction et sécurité routière',
      text: 'Faire autre chose en même temps (parler, téléphoner, calculer) allonge le temps de réaction. À 60 km/h, un véhicule parcourt environ 17 m en une seconde : quelques dixièmes de seconde de plus peuvent tout changer.',
    },
    {
      title: 'La physique de la règle',
      text: 'La règle tombe en chute libre : la distance parcourue est d = ½ × g × t². En mesurant d, on retrouve t = √(2d / g).',
    },
  ],
  errors: [
    'Sur un écran tactile, l’appareil ajoute quelques dizaines de millisecondes de retard.',
    'Les premiers essais sont souvent plus lents : on s’entraîne.',
    'Anticiper le signal (« faux départ ») fausse la mesure : c’est pour ça que le délai est aléatoire.',
  ],
  further: 'Défi : ton temps de réaction est-il le même le matin et le soir ? Après une nuit courte ? Prépare un protocole pour le tester.',
};

export const INVESTIGATIONS = [pendule, ohm, ressort, coeur, bissap, reaction];

export function getInvestigation(id) {
  return INVESTIGATIONS.find((i) => i.id === id) || null;
}

/** Colonnes visibles dans le mode courant (virtuel ou réel). */
export function columnsFor(def, mode) {
  return def.columns.filter((c) => !c.hidden && (!c.modes || c.modes.includes(mode)));
}

/** Ajoute aux mesures les grandeurs calculées (période, allongement…). */
export function enrichRows(def, rows) {
  const derived = def.columns.filter((c) => c.kind === 'derived' && c.fn);
  return rows.map((r) => {
    const out = { ...r };
    derived.forEach((c) => {
      const v = c.fn(r, rows);
      out[c.key] = isNum(v) ? v : null;
    });
    return out;
  });
}

/** Contexte de calcul partagé par les étapes Analyse et Conclusion. */
export function buildContext(def, rows, state, mode) {
  const effects = def.factors && def.response ? factorEffects(rows, def.factors, (r) => r[def.response], def.effectThreshold ?? 0.05) : {};
  return { def, rows, state, mode, effects };
}

/** Investigations recommandées pour une classe donnée (pour les liens depuis les cours). */
export function investigationsForLevel(level) {
  return INVESTIGATIONS.filter((i) => i.levels.includes(level));
}
