/**
 * Physique-chimie 3e, chapitre C1 « Solutions aqueuses ». Atelier : préparer une solution par dissolution dans une
 * fiole jaugée, la diluer à la pipette, puis chercher la saturation. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { MYSTERE, solutionsDepart, type Poste, type Solutions } from '../models/solutions/modele';
import { moteurSolutions, type MesureSolutions } from '../models/solutions/moteur';

type S = { montage: Solutions; mesures: { n: number; donnees: MesureSolutions }[]; vus: string[] };
const faits = (s: S) => s.mesures.map((m) => m.donnees).filter(Boolean);
const note = (s: S, f: (d: MesureSolutions) => boolean) => faits(s).some(f);
/** Deux relevés enregistrés qui vérifient ensemble une condition. */
const deux = (s: S, f: (a: MesureSolutions, b: MesureSolutions) => boolean) => faits(s).some((a) => faits(s).some((b) => a !== b && f(a, b)));
const proche = (a: number, b: number, e: number) => Math.abs(a - b) <= e;
const pesee = (d: MesureSolutions, solute: string, V: number) => d.poste === 'dissoudre' && d.pret && d.solute === solute && proche(d.volume, V, 0.3);

export const solutions3e = atelier3e({
  id: 'solutions-aqueuses-3e',
  moteur: moteurSolutions,
  dossier: 'solutions',
  chapitre: 'pc-3e:C1',
  titre: 'Préparer, diluer, saturer',
  duree: 60,
  problematique: 'Comment préparer un volume précis de solution qui contient exactement la quantité de soluté voulue ?',
  objectifs: ['Préparer une solution par dissolution d’un solide dans une fiole jaugée.', 'Calculer une concentration massique et une concentration molaire.', 'Préparer une solution moins concentrée par dilution.', 'Reconnaître une solution saturée et mesurer une solubilité.'],
  competences: ['Peser avec une tare', 'Lire un niveau au bas du ménisque', 'Suivre un mode opératoire dans le bon ordre'],
  prerequis: ['Mole, masse molaire (4e, C3).', 'Mélanges homogènes et hétérogènes (4e, C1).', 'Masse et volume (4e, P3).'],
  materiel: [
    ['balance-solutions', 'Balance au dixième de gramme, avec la touche « Tare ».'],
    ['flacons-solutes', 'Sulfate de cuivre, sel, sucre et une solution mère de sulfate de cuivre à 0,5 mol/L.'],
    ['spatule-coupelle', 'La spatule prend le solide, la coupelle le porte sur la balance.'],
    ['entonnoir-solutions', 'Il conduit le solide dans le col étroit sans en perdre.'],
    ['fiole-jaugee', 'Fioles de 50, 100 et 250 mL : un seul trait, mais un volume très précis.'],
    ['pissette-eau', 'Eau distillée, en jet ou goutte à goutte.'],
    ['pipette-jaugee', 'Pipettes de 5, 10 et 20 mL, avec une poire pour aspirer.'],
    ['echelle-teintes', 'Tubes de concentrations connues : on compare les couleurs.'],
    ['becher-agitateur', 'Le barreau aimanté tourne et brasse l’eau du bécher.'],
  ],
  securite: ['Le sulfate de cuivre est nocif et irritant : blouse, lunettes et gants. Ne le verse pas à l’évier.', 'N’aspire jamais une solution à la bouche : utilise la poire.', 'On ne goûte rien au laboratoire, même le sel et le sucre.'],
  hypothese: ['On met 2,5 g de sulfate de cuivre dans 100 mL, puis 2,5 g dans 250 mL. À ton avis, quelle solution est la plus foncée ?', ['celle de 100 mL', 'celle de 250 mL', 'les deux ont la même couleur']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('balance-solutions', 'flacons-solutes', 'spatule-coupelle', 'entonnoir-solutions', 'fiole-jaugee', 'pissette-eau', 'pipette-jaugee', 'echelle-teintes', 'becher-agitateur')],
    ['dissoudre', 'Prépare une solution bleue', 'Prépare 100 mL de solution avec 2,5 g de sulfate de cuivre, puis enregistre.', 'Tare, spatule, verse, eau aux trois quarts, agite, complète au trait, agite encore.', (s) => note(s, (d) => pesee(d, 'cuivre', 100) && proche(d.masse, 2.5, 0.05))],
    ['volume', 'Même masse, plus d’eau', 'Refais une solution avec 2,5 g dans la fiole de 250 mL et enregistre.', 'Compare la couleur et la concentration avec la première.', (s) => note(s, (d) => pesee(d, 'cuivre', 250) && proche(d.masse, 2.5, 0.05))],
    ['sel', 'De l’eau salée à 9 g/L', 'Prépare 100 mL d’eau salée à 9 g/L : trouve la masse, puis enregistre.', 'm = Cm × V, avec V = 0,1 L.', (s) => note(s, (d) => pesee(d, 'sel', 100) && proche(d.Cm, 9, 0.15))],
    ['diluer', 'Dilue dix fois', 'Au poste « Diluer », prélève 10 mL de solution mère et complète à 100 mL. Enregistre.', 'Remplis la pipette, vide-la dans la fiole, complète au trait, agite.', (s) => note(s, (d) => d.poste === 'diluer' && d.pret && proche(d.facteur, 10, 0.1))],
    ['facteur', 'Un autre facteur', 'Prépare une solution diluée d’un autre facteur et enregistre.', 'Change la pipette ou la fiole. Place la solution sur l’échelle de teintes.', (s) => deux(s, (a, b) => a.poste === 'diluer' && b.poste === 'diluer' && a.pret && b.pret && Math.abs(a.facteur - b.facteur) > 0.5)],
    ['saturer', 'Jusqu’à la saturation', 'Au poste « Saturer », ajoute du soluté et agite jusqu’à garder un dépôt. Enregistre.', 'Tant que tout disparaît, la solution n’est pas saturée.', (s) => note(s, (d) => d.poste === 'saturer' && d.pret && d.sature)],
  ],
  questions: [
    qNombre('q1', 'On dissout 5 g de sucre dans une fiole de 250 mL. Calcule la concentration massique, en g/L.', 20, 'g/L', '250 mL = 0,25 L ; 5 ÷ 0,25 = 20.', 0.1),
    qNombre('q2', 'Une eau salée contient 11,7 g/L de NaCl (M = 58,5 g/mol). Calcule sa concentration molaire, en mol/L.', 0.2, 'mol/L', 'C = Cm ÷ M = 11,7 ÷ 58,5 = 0,2.', 0.005),
    qNombre('q3', 'On prélève 10 mL d’une solution à 0,5 mol/L et on complète à 100 mL. Quelle est la nouvelle concentration, en mol/L ?', 0.05, 'mol/L', 'Le volume est multiplié par 10 : 0,5 ÷ 10 = 0,05.', 0.001),
    qChoix('q4', 'Du sel reste au fond après une longue agitation. La solution est…', ['diluée', 'saturée', 'pure'], 1, 'Elle ne peut plus dissoudre de sel à cette température : elle est saturée.'),
    qChoix('q5', 'Quand arrête-t-on d’ajouter l’eau dans la fiole jaugée ?', ['quand le bas du ménisque touche le trait', 'quand le haut du ménisque touche le trait', 'quand le col est plein'], 0, 'On lit au bas du ménisque, l’œil à la hauteur du trait.'),
  ],
  conclusion: 'Une solution aqueuse est un mélange homogène : le soluté est dissous dans l’eau, qui est le solvant. La concentration massique est la masse de soluté dissous par litre de solution, Cm = m ÷ V, en g/L ; la concentration molaire est la quantité de matière par litre, C = n ÷ V, en mol/L ; elles sont liées par Cm = C × M. Pour préparer une solution précise, on pèse le solide, on le dissout, puis on complète jusqu’au trait d’une fiole jaugée. Diluer, c’est ajouter de l’eau : la quantité de soluté ne change pas, la concentration diminue, C₁ × V₁ = C₂ × V₂. Quand l’eau ne peut plus dissoudre le solide, la solution est saturée : à 20 °C, un litre d’eau dissout environ 360 g de sel.',
  defis: [
    defi<S>('mole', 'Un dixième de mole par litre', 'Prépare une solution d’eau salée à 0,10 mol/L, dans la fiole de ton choix, et enregistre-la.', (s) => note(s, (d) => d.poste === 'dissoudre' && d.pret && d.solute === 'sel' && proche(d.C, 0.1, 0.003)), 'Bravo : m = C × V × M. Pour 250 mL, 0,1 × 0,25 × 58,5 donne environ 1,5 g.', 'Calcule d’abord n = C × V, puis m = n × M, avec M = 58,5 g/mol.'),
    defi<S>('teinte', 'Le tube mystère', 'Un tube sans étiquette est posé sur l’échelle. Prépare par dilution une solution de la même couleur et enregistre-la.', (s) => note(s, (d) => d.poste === 'diluer' && d.pret && proche(d.C, MYSTERE, 0.001)), 'Bravo : le tube mystère contient une solution à 0,05 mol/L. Tu as dosé avec tes yeux.', 'Compare le tube « ? » aux tubes voisins, puis cherche le facteur de dilution : 0,5 divisé par la valeur trouvée.'),
    defi<S>('saturation', 'La limite du sel', 'Trouve la solubilité du sel : sature 100 mL d’eau en laissant moins de 2 g de dépôt. Enregistre.', (s) => note(s, (d) => d.poste === 'saturer' && d.pret && d.solute === 'sel' && d.volume === 100 && d.sature && d.depot < 2), 'Bravo : 100 mL d’eau dissolvent environ 36 g de sel à 20 °C, soit 360 g par litre d’eau.', 'Ajoute d’abord 20 g, puis 5 g, puis 1 g à la fois, en agitant à chaque ajout.'),
  ],
  limites: ['Les solubilités sont données à 20 °C ; elles changent avec la température.', 'Pour la saturation, on compte la masse dissoute dans un volume d’eau ; le volume de la solution est un peu plus grand.', 'La dissolution complète prend souvent plusieurs minutes ; elle est montrée en quelques secondes.', 'Les couleurs sont calculées pour ressembler à celles du sulfate de cuivre ; elles dépendent aussi de l’écran.', 'Une vraie balance de lycée a une incertitude d’environ 0,1 g.'],
  pistes: ['Lis l’étiquette d’une eau en bouteille : classe les ions du plus concentré au moins concentré.', 'Prépare une boisson au bissap avec 100 g de sucre pour 1 L, puis dilue-la deux fois : compare le goût et la couleur.', 'Cherche la composition d’un sachet de sels de réhydratation orale.'],
  exercices: [
    ['L’eau de mer', 'On évapore 200 mL d’eau de mer : il reste 7 g de sels. Calcule la concentration massique.', '200 mL = 0,2 L ; 7 ÷ 0,2 = 35 : la concentration est de 35 g/L.'],
    ['Préparer du sulfate de cuivre', 'Quelle masse de CuSO₄·5H₂O (M = 249,5 g/mol) faut-il pour 250 mL à 0,2 mol/L ?', 'n = 0,2 × 0,25 = 0,05 mol ; m = 0,05 × 249,5 = 12,475, soit environ 12,5 g.'],
    ['Diluer', 'On veut 100 mL de solution à 0,1 mol/L à partir d’une solution à 0,5 mol/L. Quel volume prélever ?', 'V₁ = 0,1 × 100 ÷ 0,5 = 20 : on prélève 20 mL avec une pipette jaugée.'],
  ],
  analyse: (s) => {
    const f = faits(s);
    const ligne = ({ n, donnees: d }: S['mesures'][number]) => [
      n,
      d.texte.split(' : ')[0],
      d.poste === 'diluer' ? `${fr(d.pipette)} mL prélevés` : `${fr(d.masse, 1)} g`,
      `${fr(d.volume, 1)} mL`,
      d.pret ? `${fr(d.Cm, 1)} g/L` : 'pas prête',
      d.pret ? `${fr(d.C, 3)} mol/L` : '-',
    ];
    const conclusions: string[] = [];
    if (deux(s, (a, b) => a.pret && b.pret && a.poste === 'dissoudre' && b.poste === 'dissoudre' && a.solute === b.solute && a.masse === b.masse && b.volume > a.volume * 1.5)) conclusions.push('Pour une même masse de soluté, la solution de plus grand volume est la moins concentrée.');
    if (note(s, (d) => d.poste === 'diluer' && d.pret)) conclusions.push('Après une dilution, la concentration est divisée par le quotient du volume final par le volume prélevé.');
    if (note(s, (d) => d.poste === 'saturer' && d.sature)) conclusions.push('Dans une solution saturée, le soluté ajouté reste au fond : la concentration n’augmente plus.');
    return tableau(['n°', 'Solution', 'Soluté', 'Volume', 'Cm', 'C'], f.length ? s.mesures.map(ligne) : [], conclusions);
  },
  montage: (mode, d) => (d === 'mole' ? solutionsDepart('dissoudre', { solute: 'sel', fiole: 250 }) : d === 'teinte' ? solutionsDepart('diluer', { mystere: true }) : d === 'saturation' ? solutionsDepart('saturer', { solute: 'sel' }) : solutionsDepart((['dissoudre', 'diluer', 'saturer'].includes(mode as string) ? mode : 'dissoudre') as Poste)),
});
