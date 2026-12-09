// Mathématiques 4e, A1 : Nombres rationnels.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A1 = {
  ref: 'maths-4e:A1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un nombre rationnel et situer ℕ, ℤ, 𝔻 et ℚ les uns par rapport aux autres.',
    'Simplifier, comparer et ranger des nombres rationnels ; calculer une somme, un produit, un quotient.',
    'Calculer avec des puissances d’exposant entier relatif et écrire un nombre en notation scientifique.',
    'Utiliser la valeur absolue et encadrer un nombre.',
  ],
  prerequis: ['Fractions de 5e : simplifier, comparer, additionner, multiplier.', 'Nombres relatifs et puissances d’exposant entier naturel (5e).'],
  cours: [
    {
      titre: '1. L’ensemble ℚ des nombres rationnels',
      texte: `Un **nombre rationnel** est un nombre qui peut s’écrire $\\frac{a}{b}$ avec $a$ entier relatif et $b$ entier relatif **non nul**. L’ensemble des nombres rationnels se note **ℚ**.

- Tout entier relatif est rationnel : $-3 = \\frac{-3}{1}$.
- Tout nombre décimal est rationnel : $0{,}25 = \\frac{25}{100} = \\frac{1}{4}$.
- Certains rationnels ne sont pas décimaux : $\\frac{2}{3} = 0{,}666…$ a une écriture décimale illimitée.

On a les inclusions ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ.`,
    },
    {
      titre: '2. Égalité, signe et simplification',
      texte: `Pour $b \\neq 0$ et $d \\neq 0$ : $\\frac{a}{b} = \\frac{c}{d}$ **si et seulement si** $a \\times d = b \\times c$ (les « produits en croix » sont égaux).

Signe : $\\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b}$ et $\\frac{-a}{-b} = \\frac{a}{b}$. On écrit en général le dénominateur positif.

Pour **simplifier**, on divise le numérateur et le dénominateur par un même diviseur commun. Avec leur PGCD, on obtient la **forme irréductible** : $\\frac{-42}{60} = -\\frac{42 : 6}{60 : 6} = -\\frac{7}{10}$.`,
    },
    {
      titre: '3. Comparer et ranger',
      texte: `- Un rationnel négatif est plus petit qu’un rationnel positif.
- Avec le **même dénominateur positif**, le plus grand est celui qui a le plus grand numérateur. Sinon, on réduit d’abord au même dénominateur : pour comparer $\\frac{5}{6}$ et $\\frac{7}{9}$, on écrit $\\frac{15}{18}$ et $\\frac{14}{18}$, donc $\\frac{5}{6} > \\frac{7}{9}$.
- Deux négatifs sont rangés dans l’ordre inverse de leurs distances à zéro : $-\\frac{5}{6} < -\\frac{7}{9}$.

Ordre et opérations : si $x < y$, alors $x + z < y + z$ pour tout $z$ ; si $z > 0$, alors $x \\times z < y \\times z$ ; si $z < 0$, alors $x \\times z > y \\times z$ (**le sens change**).`,
    },
    {
      titre: '4. Opérations dans ℚ',
      texte: `- **Somme** : avec le même dénominateur, $\\frac{a}{b} + \\frac{c}{b} = \\frac{a + c}{b}$ ; sinon, on réduit au même dénominateur.
- **Produit** : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ ; on simplifie avant de multiplier quand c’est possible.
- L’**opposé** de $\\frac{a}{b}$ est $-\\frac{a}{b}$ ; leur somme est 0.
- L’**inverse** de $\\frac{a}{b}$ (avec $a \\neq 0$) est $\\frac{b}{a}$ ; leur produit est 1. Zéro n’a pas d’inverse.
- **Quotient** : diviser par un rationnel non nul, c’est multiplier par son inverse : $\\frac{3}{4} : \\frac{5}{2} = \\frac{3}{4} \\times \\frac{2}{5} = \\frac{6}{20} = \\frac{3}{10}$.

Les priorités sont celles de 5e : parenthèses, puissances, multiplications et divisions, puis additions et soustractions.`,
    },
    {
      titre: '5. Puissances d’exposant entier relatif',
      texte: `Pour un rationnel $a$ non nul et un entier naturel $n$ : $a^0 = 1$ et $a^{-n} = \\frac{1}{a^n}$. Par exemple $2^{-3} = \\frac{1}{8}$ et $10^{-2} = 0{,}01$.

Pour $a$ et $b$ non nuls et des entiers relatifs $m$ et $n$ :
- $a^m \\times a^n = a^{m+n}$ et $\\frac{a^m}{a^n} = a^{m-n}$ ;
- $(a^m)^n = a^{m \\times n}$ ;
- $(a \\times b)^n = a^n \\times b^n$.

**Notation scientifique** : un nombre décimal positif s’écrit $c \\times 10^p$ avec $1 \\le c < 10$ et $p$ entier relatif. Par exemple $45\\,000 = 4{,}5 \\times 10^4$ et $0{,}0032 = 3{,}2 \\times 10^{-3}$.`,
    },
    {
      titre: '6. Valeur absolue et encadrement',
      texte: `La **valeur absolue** d’un nombre est sa distance à zéro : $|x| = x$ si $x \\geq 0$ et $|x| = -x$ si $x < 0$. Par exemple $|-\\frac{3}{4}| = \\frac{3}{4}$ et $|2{,}5| = 2{,}5$. Deux nombres opposés ont la même valeur absolue.

**Encadrer** un nombre, c’est donner deux nombres entre lesquels il se trouve. Avec $\\frac{2}{3} = 0{,}666…$ : $0{,}6 < \\frac{2}{3} < 0{,}7$ est un encadrement d’**amplitude** 0,1 (on dit aussi d’ordre 1). Si $a < x < b$ et $c < y < d$, alors $a + c < x + y < b + d$.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Nombre rationnel', texte: 'Nombre qui s’écrit a/b avec a entier relatif et b entier relatif non nul. ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ.' },
    { type: 'propriete', titre: 'Égalité de deux rationnels', texte: 'a/b = c/d équivaut à a × d = b × c (b et d non nuls).' },
    { type: 'regle', titre: 'Ordre et multiplication', texte: 'Multiplier les deux membres d’une inégalité par un nombre négatif change son sens.' },
    { type: 'regle', titre: 'Inverse et quotient', texte: 'L’inverse de a/b (a ≠ 0) est b/a ; diviser par un rationnel non nul, c’est multiplier par son inverse.' },
    { type: 'formule', titre: 'Puissances', texte: 'a⁰ = 1 ; a⁻ⁿ = 1/aⁿ ; aᵐ × aⁿ = aᵐ⁺ⁿ ; (aᵐ)ⁿ = aᵐⁿ ; (ab)ⁿ = aⁿbⁿ.' },
    { type: 'definition', titre: 'Valeur absolue', texte: '|x| est la distance de x à zéro : |x| = x si x ≥ 0, |x| = −x si x < 0.' },
  ],
  visualisations: [
    {
      widget: 'droite-graduee',
      titre: 'Placer un rationnel négatif',
      consigne: 'Place le point en −1,75, c’est-à-dire −7/4. Zoome pour vérifier qu’il est entre −1,8 et −1,7.',
      props: { min: -3, max: 3, pas: 1, valeur: -2, zoomMax: 2, cibles: [-1.75] },
    },
    {
      widget: 'fractions',
      titre: 'Comparer et calculer avec des fractions',
      consigne: 'Compare 5/6 et 7/9 en les réduisant au même dénominateur, puis passe à l’addition et à la multiplication.',
      props: { mode: 'comparer', a: [5, 6], b: [7, 9] },
    },
  ],
  exemples: [
    {
      titre: 'Calculer avec des rationnels',
      enonce: 'Calcule A = 2/3 − 5/4 × 2/15 et donne le résultat sous forme irréductible.',
      etapes: [
        'La multiplication est prioritaire : $\\frac{5}{4} \\times \\frac{2}{15} = \\frac{10}{60} = \\frac{1}{6}$.',
        'On réduit au même dénominateur : $\\frac{2}{3} - \\frac{1}{6} = \\frac{4}{6} - \\frac{1}{6} = \\frac{3}{6}$.',
        'On simplifie par 3 : $\\frac{3}{6} = \\frac{1}{2}$.',
      ],
      conclusion: 'A = 1/2.',
    },
    {
      titre: 'Utiliser les règles des puissances',
      enonce: 'Écris B = 2⁵ × 2⁻⁸ et C = (10⁻²)³ × 10⁴ sous la forme d’une seule puissance, puis calcule B.',
      etapes: [
        'B : on additionne les exposants, 5 + (−8) = −3, donc $B = 2^{-3}$.',
        '$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$.',
        'C : $(10^{-2})^3 = 10^{-6}$, puis $10^{-6} \\times 10^4 = 10^{-2}$.',
      ],
      conclusion: 'B = 2⁻³ = 1/8 = 0,125 et C = 10⁻² = 0,01.',
    },
    {
      titre: 'Ranger des rationnels',
      enonce: 'Range dans l’ordre croissant : 3/4 ; −2/3 ; 5/8 ; −1/2.',
      etapes: [
        'Les négatifs sont avant les positifs.',
        'Négatifs : $\\frac{2}{3} > \\frac{1}{2}$, donc $-\\frac{2}{3} < -\\frac{1}{2}$.',
        'Positifs : $\\frac{3}{4} = \\frac{6}{8}$ et $\\frac{5}{8} < \\frac{6}{8}$.',
      ],
      conclusion: '−2/3 < −1/2 < 5/8 < 3/4.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Écris −36/48 sous forme irréductible (écris la fraction, par exemple −2/5).',
      reponse: { type: 'texte', attendu: ['-3/4', '−3/4', '-3 / 4', '−3 / 4'] },
      corrige: ['Le PGCD de 36 et 48 est 12.', '36 : 12 = 3 et 48 : 12 = 4, donc la forme irréductible est **−3/4**.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est l’inverse de −2/7 ? Donne-le sous forme décimale.',
      reponse: { type: 'nombre', valeur: -3.5 },
      corrige: ['L’inverse de −2/7 est −7/2 : leur produit vaut 1.', '−7/2 = **−3,5**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule |−4,2| + |1,8|.',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['|−4,2| = 4,2 et |1,8| = 1,8.', '4,2 + 1,8 = **6**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule 3/5 : 9/10 et donne le résultat sous forme irréductible.',
      reponse: { type: 'texte', attendu: ['2/3', '2 / 3'] },
      corrige: ['Diviser par 9/10, c’est multiplier par 10/9.', '$\\frac{3}{5} \\times \\frac{10}{9} = \\frac{30}{45}$, et en divisant par 15 : **2/3**.'],
    },
    {
      niveau: 2,
      enonce: 'Écris 0,000 72 en notation scientifique c × 10ᵖ. Quelle est la valeur de p ?',
      reponse: { type: 'nombre', valeur: -4 },
      corrige: ['On place la virgule après le premier chiffre non nul : c = 7,2.', 'On a déplacé la virgule de 4 rangs vers la droite : 0,000 72 = 7,2 × 10⁻⁴, donc **p = −4**.'],
    },
    {
      niveau: 2,
      enonce: 'On sait que x < y. Quelle inégalité est juste ?',
      reponse: { type: 'choix', options: ['−3x < −3y', '−3x > −3y', 'x − 3 > y − 3', '3x > 3y'], correct: 1 },
      corrige: ['Multiplier par −3, un nombre négatif, change le sens : **−3x > −3y**.', 'Retrancher 3 ou multiplier par 3 garde le sens : x − 3 < y − 3 et 3x < 3y.'],
    },
    {
      niveau: 3,
      enonce: 'On sait que 1,41 < a < 1,42 et 2,23 < b < 2,24. Donne la borne supérieure de l’encadrement de a + b obtenu en additionnant les encadrements.',
      reponse: { type: 'nombre', valeur: 3.66 },
      indice: 'On additionne membre à membre.',
      corrige: ['1,41 + 2,23 < a + b < 1,42 + 2,24.', 'Donc 3,64 < a + b < 3,66 : la borne supérieure est **3,66** (encadrement d’amplitude 0,02).'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 1/3 est-il rationnel mais pas décimal ?',
      reponse: '1/3 s’écrit bien a/b avec des entiers, donc il est rationnel. Mais il ne peut pas s’écrire avec une puissance de 10 au dénominateur : son écriture décimale 0,333… ne s’arrête jamais.',
    },
    {
      question: 'Le carré d’un nombre et la puissance −2 de ce nombre : quel lien ?',
      reponse: 'Pour a non nul, a⁻² = 1/a² : c’est l’inverse du carré. Par exemple 5⁻² = 1/25 = 0,04.',
    },
    {
      question: 'Deux nombres différents peuvent-ils avoir la même valeur absolue ?',
      reponse: 'Oui, s’ils sont opposés : |−7| = |7| = 7. Ce sont les deux nombres situés à la même distance de zéro.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Où se trouve −7/4 ?',
    objectif: 'Situer un rationnel négatif et l’encadrer.',
    consignes: [
      'Écris −7/4 sous forme décimale.',
      'Place-le sur la droite graduée, puis zoome pour lire un encadrement d’amplitude 0,1.',
      'Quelle est la distance de ce point à zéro ? Écris-la avec une valeur absolue.',
    ],
    visualisation: { widget: 'droite-graduee', titre: 'Ta droite graduée', props: { min: -3, max: 3, pas: 1, valeur: 0, zoomMax: 2, cibles: [-1.75] } },
    questions: [
      { question: 'Quel encadrement d’amplitude 0,1 obtiens-tu ?', reponse: '−1,8 < −7/4 < −1,7.' },
      { question: 'Combien vaut |−7/4| ?', reponse: '7/4, soit 1,75 : c’est la distance du point à zéro.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les rationnels se placent sur la droite graduée et se comparent avec les barres de fractions de la partie 6 : une scène 3D n’apporterait rien de plus.',
  quiz: [
    {
      question: 'Quelle écriture n’est PAS celle d’un nombre rationnel ?',
      options: ['−5', '0,125', '7/0', '−2/3'],
      correct: 2,
      explication: 'Le dénominateur d’un rationnel ne peut pas être nul : 7/0 n’a pas de sens.',
    },
    {
      question: '3/8 et 9/24 sont-ils égaux ?',
      options: ['Oui, car 3 × 24 = 8 × 9', 'Non, car 3 + 24 ≠ 8 + 9', 'Non, car 9 > 3', 'On ne peut pas savoir'],
      correct: 0,
      explication: 'Les produits en croix sont égaux : 3 × 24 = 72 et 8 × 9 = 72.',
    },
    {
      question: '10⁻³ est égal à :',
      options: ['−1 000', '0,001', '−0,001', '0,000 1'],
      correct: 1,
      explication: '10⁻³ = 1/10³ = 1/1 000 = 0,001.',
    },
    {
      question: 'Quel est le plus petit de ces nombres ?',
      options: ['−3/4', '−2/3', '1/2', '−1/2'],
      correct: 0,
      explication: '3/4 = 9/12 est plus grand que 2/3 = 8/12, donc −3/4 est plus petit que −2/3.',
    },
  ],
  references: references('Nombres rationnels', 'A1'),
};

export default A1;
