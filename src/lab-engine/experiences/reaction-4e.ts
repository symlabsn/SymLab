/**
 * Physique-chimie 4e, chapitre C4 « Réaction chimique ». Atelier : conservation de la masse, fer et soufre,
 * équations à équilibrer, fourneau à charbon.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { reactionDepart, type Reaction } from '../models/reaction/modele';
import { moteurReaction, type MesureReaction } from '../models/reaction/moteur';

type S = { montage: Reaction; mesures: { n: number; donnees: MesureReaction }[]; vus: string[] };
const releve = (s: S, f: (d: MesureReaction) => boolean) => donnees(s).some(f);
const fermee = (d: MesureReaction) => d.poste === 'bouteille' && d.bouchon && d.xb >= 1 && d.perdu === 0;
const avantApres = (s: S) => {
  const l = donnees(s).filter((d) => d.poste === 'bouteille');
  return l.some((a) => !a.melange && l.some((b) => fermee(b) && b.pincees === a.pincees));
};
const chauffe = (d: MesureReaction) => d.poste === 'fer' && d.xf >= 1 && d.mFeS > 0;

export const reactionChimique4e = atelier4e({
  id: 'reaction-chimique-4e',
  moteur: moteurReaction,
  dossier: 'reaction-chimique',
  chapitre: 'pc-4e:C4',
  titre: 'Le laboratoire des réactions',
  duree: 60,
  problematique: 'Quand le charbon a brûlé, il ne reste qu’un peu de cendre. Où est passée la matière ?',
  objectifs: ['Reconnaître une réaction chimique à ses indices.', 'Vérifier que la masse se conserve.', 'Équilibrer une équation-bilan avec des atomes.', 'Prévoir la masse formée et le réactif en excès.', 'Expliquer le danger d’un fourneau dans une pièce fermée.'],
  competences: ['Observer', 'Mesurer', 'Modéliser', 'Agir en sécurité'],
  prerequis: ['Formules chimiques.', 'Masse molaire.'],
  materiel: [
    ['bouteille-reaction', 'Bouteille, vinaigre et bouchon, sur une balance.'],
    ['dose-bicarbonate', 'Pincées de 0,5 g de bicarbonate.'],
    ['eau-de-chaux', 'Se trouble avec le dioxyde de carbone.'],
    ['poudres-fer-soufre', 'Fer gris et soufre jaune, à doser.'],
    ['coupelle-reaction', 'Coupelle résistant à la chaleur.'],
    ['bec-amorce', 'Chauffe un seul point du mélange.'],
    ['aimant-test', 'Attire le fer, pas le sulfure de fer.'],
    ['plateaux-atomes', 'Réactifs à gauche, produits à droite.'],
    ['fourneau-charbon', 'Fourneau allumé dans une chambre.'],
    ['detecteur-co', 'Détecteur de monoxyde de carbone.'],
  ],
  securite: ['Ici, tous les réactifs sont virtuels. Ne refais jamais ces réactions seul, sans ton professeur.', 'Fer et soufre : au laboratoire, sous hotte, avec lunettes et blouse, en petite quantité.', 'N’enferme jamais un gaz qui se forme en grande quantité : la bouteille pourrait éclater.', 'Jamais de fourneau allumé dans une pièce fermée.'],
  hypothese: ['On mélange du vinaigre et du bicarbonate dans une bouteille bien fermée. La masse lue sur la balance va…', ['augmenter', 'rester la même', 'diminuer']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('bouteille-reaction', 'dose-bicarbonate', 'eau-de-chaux', 'poudres-fer-soufre', 'coupelle-reaction', 'bec-amorce', 'aimant-test', 'plateaux-atomes', 'fourneau-charbon', 'detecteur-co')],
    ['fermee', 'Bouteille fermée', 'Au poste « Bouteille », enregistre la masse avant de mélanger, puis après la réaction, bouchon vissé.', 'Attends la fin des bulles avant la seconde mesure.', avantApres],
    ['gaz', 'Où va le gaz ?', 'Fais passer le gaz de la bouteille dans l’eau de chaux, puis enregistre la nouvelle masse.', 'Si le gaz est déjà parti, recommence avec le bouchon.', (s) => releve(s, (d) => d.poste === 'bouteille' && d.trouble && d.perdu > 0)],
    ['fer', 'Tout doit réagir', 'Dose le fer et le soufre pour qu’il ne reste ni l’un ni l’autre après chauffage. Enregistre.', '7 g de fer réagissent avec 4 g de soufre.', (s) => releve(s, (d) => chauffe(d) && d.limitant === 'aucun')],
    ['exces', 'Prévois avant de chauffer', 'Choisis un mélange où un réactif est en excès. Écris la masse de sulfure de fer attendue, chauffe, puis enregistre.', 'C’est le réactif qui manque qui décide.', (s) => releve(s, (d) => chauffe(d) && d.limitant !== 'aucun' && !!d.prevision?.juste)],
    ['equations', 'Trois équations équilibrées', 'Équilibre trois équations, dont celle du méthane, lance-les, puis enregistre.', 'Compte chaque sorte d’atome de chaque côté.', (s) => releve(s, (d) => d.faites.length >= 3 && d.faites.includes('methane'))],
    ['fourneau', 'Fourneau : le danger', 'Allume le fourneau, fenêtre fermée. Enregistre quand l’alarme sonne, puis ouvre et enregistre quand l’air est redevenu sain.', 'Le temps passe vite : deux minutes par seconde.', (s) => { const l = donnees(s).filter((d) => d.poste === 'fourneau' && d.allume); return l.some((d) => !d.fenetre && d.danger !== 'aucun') && l.some((d) => d.fenetre && d.danger === 'aucun' && d.t > 0); }],
  ],
  questions: [
    qChoix('q1', 'La masse de la bouteille ouverte a diminué. Pourquoi ?', ['de la matière a été détruite', 'le dioxyde de carbone est sorti', 'le vinaigre est devenu plus léger'], 1, 'Dans la bouteille fermée, la masse ne change pas.'),
    qNombre('q2', '12 g de carbone réagissent avec 32 g de dioxygène. Quelle masse de dioxyde de carbone se forme ?', 44, 'g', '12 + 32 = 44.'),
    qNombre('q3', 'Quel coefficient met-on devant O₂ dans CH₄ + … O₂ → CO₂ + 2 H₂O ?', 2, '', 'À droite, il y a 2 + 2 = 4 atomes d’oxygène, soit 2 molécules O₂.'),
    qChoix('q4', 'On chauffe 14 g de fer avec 10 g de soufre. Quel réactif est en excès ?', ['le fer', 'le soufre', 'aucun'], 1, '14 g de fer demandent 8 g de soufre : il en reste 2 g.'),
    qChoix('q5', 'Pour équilibrer une équation, on a le droit de changer…', ['les indices', 'les coefficients', 'les formules'], 1, 'Changer un indice, c’est changer de corps.'),
    qChoix('q6', 'Le monoxyde de carbone est dangereux car…', ['il sent très mauvais', 'il est invisible et sans odeur', 'il est rouge'], 1, 'On ne s’aperçoit de rien : il faut aérer.'),
  ],
  conclusion: 'Au cours d’une réaction chimique, des réactifs disparaissent et des produits apparaissent. Des indices la signalent : gaz, changement de couleur, chaleur, lumière. Les atomes ne sont ni créés ni détruits, ils se regroupent autrement : la masse se conserve. L’équation-bilan est équilibrée avec des coefficients. Les réactifs réagissent dans des proportions fixes, et ce qui est en trop reste. Un fourneau qui manque d’air produit du monoxyde de carbone, un gaz mortel.',
  defis: [
    defi<S>('quarante-quatre', '44 g de sulfure de fer', 'Obtiens exactement 44 g de sulfure de fer sans aucun reste, puis enregistre.', (s) => releve(s, (d) => chauffe(d) && d.limitant === 'aucun' && Math.abs(d.mFeS - 44) < 0.05), 'Bravo : 28 g de fer et 16 g de soufre, soit 0,5 mol de chaque.', '11 g de sulfure viennent de 7 g de fer et 4 g de soufre.'),
    defi<S>('aluminium', 'La plus difficile', 'Équilibre la combustion de l’aluminium, lance-la, puis enregistre.', (s) => releve(s, (d) => d.poste === 'atomes' && d.eq === 'aluminium' && d.lance), 'Bravo : 4 Al + 3 O₂ → 2 Al₂O₃.', 'Il faut un nombre d’atomes d’oxygène multiple de 2 et de 3.'),
    defi<S>('gaz-prisonnier', 'Un gramme de gaz prisonnier', 'Garde plus de 1 g de dioxyde de carbone dans la bouteille fermée, puis enregistre.', (s) => releve(s, (d) => fermee(d) && d.gaz > 1), 'Bravo : 2 g de bicarbonate donnent un peu plus de 1 g de gaz. Avec davantage, la bouteille risquerait d’éclater.', '84 g de bicarbonate donnent 44 g de gaz.'),
  ],
  limites: ['La réaction du vinaigre et du bicarbonate est supposée complète, et tout le gaz sort dès qu’on ouvre.', 'Les réactions durent quelques secondes ; en vrai le refroidissement est bien plus long.', 'Les solides ioniques sont dessinés comme de petits amas ; un vrai cristal en contient des milliards.', 'L’air de la chambre suit un modèle très simple : les durées sont indicatives et ne sont jamais des durées sûres.', 'Un vrai charbon dégage toujours un peu de monoxyde de carbone, même bien aéré.'],
  pistes: ['Recommence la bouteille sans bouchon : la masse baisse-t-elle pendant les bulles ?', 'Trouve trois mélanges fer et soufre sans aucun reste. Que remarques-tu ?', 'Compare les masses à gauche et à droite pour chaque équation équilibrée.', 'Ouvre la fenêtre pendant que le fourneau brûle depuis le début : l’alarme sonne-t-elle ?'],
  exercices: [
    ['Hydrogène et oxygène', '4 g de dihydrogène réagissent avec 32 g de dioxygène. Quelle masse d’eau se forme ? Écris l’équation.', '4 + 32 = 36. Il se forme 36 g d’eau : 2 H₂ + O₂ → 2 H₂O.'],
    ['Réactif en excès', 'On chauffe 21 g de fer et 10 g de soufre. Que reste-t-il ?', '10 g de soufre demandent 10 × 7 ÷ 4 = 17,5 g de fer. Il reste 21 − 17,5 = 3,5 g de fer. Il s’est formé 27,5 g de sulfure de fer.'],
    ['Nuit froide', 'Aïda veut garder le fourneau allumé dans la chambre fermée. Écris-lui un conseil en trois phrases.', 'Dans une pièce fermée, le dioxygène manque et le charbon produit du monoxyde de carbone. Ce gaz est invisible, sans odeur et mortel. Il faut laisser le fourneau dehors et l’éteindre avant de dormir.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.valeur]);
    const b = donnees(s).filter((d) => d.poste === 'bouteille');
    const [a, f, o] = [b.find((d) => !d.melange), b.find(fermee), b.find((d) => d.xb >= 1 && d.perdu > 0)];
    const g = (x: number) => x.toFixed(2).replace('.', ',');
    const notes: string[] = [];
    if (a && f && a.pincees === f.pincees) notes.push(`Bouteille fermée : ${g(a.masse)} g avant, ${g(f.masse)} g après. La masse se conserve.`);
    if (o) notes.push(`Bouteille ouverte : ${g(o.masse)} g, soit ${g(o.perdu)} g de dioxyde de carbone partis dans l’air.`);
    donnees(s).filter(chauffe).slice(0, 3).forEach((d) => notes.push(`${d.fe} g + ${d.s} g donnent ${g(d.mFeS)} g de sulfure de fer${d.limitant === 'aucun' ? ', sans reste' : ` et un reste de ${d.limitant === 'Fe' ? 'soufre' : 'fer'}`}.`));
    return tableau(['n°', 'Situation', 'Résultat'], lignes, notes);
  },
  montage: (_m, d) => (d === 'quarante-quatre' ? reactionDepart({ poste: 'fer' }) : d === 'aluminium' ? reactionDepart({ poste: 'atomes', eq: 'aluminium' }) : reactionDepart()),
});
