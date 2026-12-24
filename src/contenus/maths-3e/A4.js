// Mathématiques 3e, A4 : Inéquations et systèmes d'inéquations à deux inconnues. Contenu original
// SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const A4 = {
  ref: 'maths-3e:A4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Vérifier si un couple est solution d’une inéquation ou d’un système d’inéquations à deux inconnues.',
    'Représenter les solutions d’une inéquation par un demi-plan et reconnaître sa frontière.',
    'Résoudre graphiquement un système d’inéquations à deux inconnues.',
    'Traduire et résoudre un problème simple avec des contraintes.',
  ],
  prerequis: ['Équation à deux inconnues et droite (chapitre précédent).', 'Inégalités et opérations (4e).', 'Repérage dans le plan.'],
  cours: [
    {
      titre: '1. Inéquation à deux inconnues',
      texte: `Une inéquation du premier degré à deux inconnues peut s’écrire $ax + by < c$, ou avec l’un des signes $\\leq$, $>$, $\\geq$.

Une **solution** est un **couple** $(x\\,;\\,y)$ qui rend l’inégalité vraie.

Exemple : $2x - y \\leq 3$.
- $(1\\,;\\,4)$ est solution : $2 \\times 1 - 4 = -2$, et $-2 \\leq 3$.
- $(4\\,;\\,1)$ n’est pas solution : $2 \\times 4 - 1 = 7$, qui est supérieur à 3.
- $(2\\,;\\,1)$ est solution : $2 \\times 2 - 1 = 3$, et le signe $\\leq$ accepte l’égalité.`,
    },
    {
      titre: '2. Une droite, deux demi-plans',
      texte: `La droite d’équation $ax + by = c$ partage le plan en **deux demi-plans**. Elle s’appelle la **frontière**.

- Tous les points d’un **même côté** donnent la même réponse : l’inéquation y est toujours vraie, ou toujours fausse.
- Il suffit donc d’essayer **un seul point**, qui n’est pas sur la frontière. Quand la droite ne passe pas par l’origine, le point $O(0\\,;\\,0)$ est le plus commode.

L’ensemble des solutions est **un demi-plan**.`,
    },
    {
      titre: '3. La frontière est-elle comprise ?',
      texte: `Sur la frontière, $ax + by$ est **égal** à $c$.

| Signe | La frontière | Tracé habituel |
|---|---|---|
| $\\leq$ ou $\\geq$ | fait partie des solutions | trait plein |
| $<$ ou $>$ | n’en fait pas partie | pointillés |

On indique toujours par une phrase, ou par une légende, quelle zone représente les solutions : la partie coloriée ou la partie non hachurée.`,
    },
    {
      titre: '4. Résoudre graphiquement une inéquation',
      texte: `Résolvons $x + 2y < 6$.

- **Frontière** : la droite $x + 2y = 6$ passe par $(0\\,;\\,3)$ et $(6\\,;\\,0)$. Le signe est strict : on la trace en pointillés.
- **Essai** : pour $O(0\\,;\\,0)$, $0 + 2 \\times 0 = 0$ et $0 < 6$ : l’inéquation est vraie.
- **Conclusion** : les solutions sont les couples de coordonnées des points du demi-plan qui **contient l’origine**, sans la frontière.

**Cas particuliers.** Pour $x \\geq 1$, la frontière est la droite verticale formée des points d’abscisse 1 ; les solutions sont à droite, frontière comprise. Pour $y < 0$, la frontière est l’axe des abscisses ; les solutions sont au-dessous.`,
    },
    {
      titre: '5. Une autre façon de choisir le côté',
      texte: `Si $b$ n’est pas nul, on peut isoler $y$.

$3x - 2y \\leq 8$ donne $-2y \\leq 8 - 3x$. On divise par $-2$, un nombre négatif, et on **change le sens** : $y \\geq 1{,}5x - 4$. Les solutions sont les points situés **au-dessus** de la droite $y = 1{,}5x - 4$, ou sur la droite.

- $y > ax + b$ : au-dessus de la droite ;
- $y < ax + b$ : au-dessous de la droite.`,
    },
    {
      titre: '6. Système d’inéquations',
      texte: `Les solutions d’un **système** sont les couples qui vérifient **toutes** les inéquations. Sur le graphique, c’est la **partie commune** aux demi-plans.

$$\\begin{cases} x + y > 3 \\\\ x - y > 0 \\end{cases}$$

- On trace les deux frontières $x + y = 3$ et $x - y = 0$, en pointillés.
- Pour la première, l’origine donne 0, qui n’est pas supérieur à 3 : on garde l’autre côté.
- Pour la seconde, la droite passe par l’origine. On essaie $(2\\,;\\,0)$ : $2 - 0 = 2$, qui est positif. On garde le côté de ce point.
- La partie commune est la région située à droite du point d’intersection $(1{,}5\\,;\\,1{,}5)$, entre les deux droites.

Le couple $(4\\,;\\,1)$ est une solution : $4 + 1 = 5$ et $4 - 1 = 3$.

Un système peut n’avoir **aucune** solution, si les demi-plans n’ont rien en commun : c’est le cas de $x + y < 1$ et $x + y > 4$.`,
    },
    {
      titre: '7. Problème avec des contraintes',
      texte: `Un maraîcher veut $x$ planches de tomates et $y$ planches d’oignons. Une planche de tomates demande 3 m³ d’eau par semaine, une planche d’oignons 2 m³. Il dispose de 24 m³ et de 10 planches.

- Eau : $3x + 2y \\leq 24$.
- Place : $x + y \\leq 10$.
- Les nombres de planches sont positifs : $x \\geq 0$ et $y \\geq 0$.

Les plantations possibles sont les points à **coordonnées entières** de la partie commune. Avec 5 planches de chaque, il faudrait $3 \\times 5 + 2 \\times 5 = 25$ m³ : c’est impossible. Avec 4 et 6, il faut $3 \\times 4 + 2 \\times 6 = 24$ m³ et 10 planches : c’est possible, tout juste.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode** :
- écrire l’équation de la frontière et trouver deux de ses points ;
- tracer un trait plein pour ≤ ou ≥, des pointillés pour < ou > ;
- essayer un point hors de la frontière ;
- colorier le bon demi-plan et écrire une légende ;
- pour un système, recommencer avec chaque inéquation puis garder la partie commune.

**Erreurs fréquentes** :
- croire que « < » veut toujours dire « au-dessous de la droite » : cela n’est vrai que si y est isolé ;
- essayer un point de la frontière : il ne dit pas quel côté choisir ;
- oublier de changer le sens en divisant par un nombre négatif ;
- réunir les deux demi-plans au lieu de garder leur partie commune ;
- oublier que x et y doivent parfois être des entiers positifs.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Solution', texte: 'C’est un couple (x ; y) qui rend l’inéquation vraie. Pour un système, il doit rendre toutes les inéquations vraies.' },
    { type: 'propriete', titre: 'Demi-plan', texte: 'La droite ax + by = c partage le plan en deux demi-plans ; l’un contient toutes les solutions qui ne sont pas sur la frontière.' },
    { type: 'methode', titre: 'Le point test', texte: 'On essaie un point hors de la frontière, souvent l’origine. S’il convient, on garde son côté ; sinon, on garde l’autre.' },
    { type: 'regle', titre: 'Frontière', texte: 'Elle est comprise avec ≤ ou ≥ (trait plein), exclue avec < ou > (pointillés).' },
    { type: 'propriete', titre: 'Système', texte: 'Les solutions sont les points de la partie commune à tous les demi-plans.' },
  ],
  visualisations: [
    {
      widget: 'droites-plan',
      titre: 'Un demi-plan et un point test',
      consigne: 'Déplace le point : dans quel demi-plan l’inéquation est-elle vraie ? Change ensuite le signe et regarde la frontière.',
      props: { mode: 'demi-plans', droites: [{ a: -0.5, b: 3, signe: '<' }], cadre: [-4, 8, -4, 7], point: { x: 0, y: 0 } },
    },
    {
      widget: 'droites-plan',
      titre: 'La partie commune à deux demi-plans',
      consigne: 'Cherche un point qui vérifie les deux inéquations, puis modifie les coefficients pour que le système n’ait plus de solution.',
      props: { mode: 'demi-plans', droites: [{ a: -1, b: 3, signe: '>' }, { a: 1, b: 0, signe: '<' }], cadre: [-3, 8, -4, 7], point: { x: 4, y: 1 } },
    },
  ],
  exemples: [
    {
      titre: 'Résoudre graphiquement une inéquation',
      enonce: 'Résous graphiquement 4x − 3y ≥ 12.',
      etapes: ['Frontière 4x − 3y = 12 : pour x = 0, y = −4 ; pour y = 0, x = 3. La droite passe par (0 ; −4) et (3 ; 0).', 'Le signe est ≥ : la frontière est comprise, on trace un trait plein.', 'Essai avec l’origine : 4 × 0 − 3 × 0 = 0, qui est inférieur à 12. L’origine ne convient pas.', 'On colorie le demi-plan qui ne contient pas l’origine.'],
      conclusion: 'Les solutions sont les couples des points du demi-plan qui ne contient pas l’origine, frontière comprise.',
    },
    {
      titre: 'Un point est-il dans la zone ?',
      enonce: 'On donne le système x + 2y ≤ 8 et 3x − y > 1. Les points A(2 ; 3), B(1 ; 1) et C(3 ; 3) représentent-ils des solutions ?',
      etapes: ['A : 2 + 2 × 3 = 8, la première est vraie. 3 × 2 − 3 = 3, qui est supérieur à 1 : la seconde aussi.', 'B : 1 + 2 × 1 = 3, la première est vraie. 3 × 1 − 1 = 2, qui est supérieur à 1 : la seconde aussi.', 'C : 3 + 2 × 3 = 9, qui dépasse 8 : la première est fausse.'],
      conclusion: 'A et B représentent des solutions, C n’en représente pas. A est sur la frontière de la première inéquation.',
    },
    {
      titre: 'La sortie de classe',
      enonce: 'Une classe loue des minibus de 15 places et des taxis de 5 places pour transporter au moins 60 personnes, avec au plus 6 véhicules. Écris le système et donne deux solutions.',
      etapes: ['Soit x le nombre de minibus et y le nombre de taxis.', 'Places : 15x + 5y ≥ 60, soit 3x + y ≥ 12 en divisant par 5.', 'Véhicules : x + y ≤ 6, avec x et y entiers positifs ou nuls.', 'x = 4, y = 0 : 3 × 4 + 0 = 12 et 4 véhicules : possible.', 'x = 3, y = 3 : 3 × 3 + 3 = 12 et 6 véhicules : possible.'],
      conclusion: '4 minibus sans taxi, ou 3 minibus et 3 taxis, conviennent.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quel couple est solution de x + 3y < 7 ?', reponse: { type: 'choix', options: ['(1 ; 2)', '(2 ; 1)', '(4 ; 1)', '(0 ; 3)'], correct: 1 }, corrige: ['(2 ; 1) donne 2 + 3 × 1 = 5, qui est inférieur à 7 : **(2 ; 1)** convient.', '(1 ; 2) et (4 ; 1) donnent 7, (0 ; 3) donne 9 : ils ne conviennent pas.'] },
    { niveau: 1, enonce: 'La frontière de 2x − 5y > 1 fait-elle partie des solutions ?', reponse: { type: 'choix', options: ['oui', 'non'], correct: 1 }, corrige: ['Le signe est strict : sur la frontière, 2x − 5y est égal à 1, qui n’est pas supérieur à 1. **Non**.'] },
    { niveau: 1, enonce: 'La droite 5x + 2y = 10 coupe l’axe des ordonnées au point (0 ; y). Combien vaut y ?', reponse: { type: 'nombre', valeur: 5 }, corrige: ['Pour x = 0 : 2y = 10, donc y = **5**.'] },
    { niveau: 2, enonce: 'Pour x − 4y ≤ 8, quel demi-plan faut-il colorier ?', reponse: { type: 'choix', options: ['celui qui contient l’origine, frontière comprise', 'celui qui contient l’origine, frontière exclue', 'celui qui ne contient pas l’origine, frontière comprise', 'celui qui ne contient pas l’origine, frontière exclue'], correct: 0 }, corrige: ['Pour l’origine, x − 4y vaut 0, et 0 ≤ 8 est vrai.', 'Le signe ≤ accepte l’égalité : **le demi-plan qui contient l’origine, frontière comprise**.'] },
    { niveau: 2, enonce: 'En isolant y dans 6x − 3y < 9, on obtient :', reponse: { type: 'choix', options: ['y < 2x − 3', 'y > 2x − 3', 'y > −2x + 3', 'y < −2x + 3'], correct: 1 }, corrige: ['−3y < 9 − 6x. On divise par −3 et on change le sens.', '**y > 2x − 3** : les solutions sont au-dessus de la droite.'] },
    { niveau: 2, enonce: 'Quel point représente une solution du système x + y ≤ 5 et 2x − y ≥ 1 ?', reponse: { type: 'choix', options: ['(1 ; 3)', '(4 ; 2)', '(2 ; 2)', '(0 ; 0)'], correct: 2 }, corrige: ['(2 ; 2) : 2 + 2 = 4 et 2 × 2 − 2 = 2. Les deux inéquations sont vraies : **(2 ; 2)**.', '(4 ; 2) donne une somme de 6 ; (1 ; 3) donne −1 et (0 ; 0) donne 0 dans la seconde : ils ne conviennent pas.'] },
    { niveau: 2, enonce: 'Le couple (a ; 2) est sur la frontière de 3x + 4y ≥ 20. Combien vaut a ?', reponse: { type: 'nombre', valeur: 4 }, corrige: ['3a + 8 = 20 donne 3a = 12, donc a = **4**.'] },
    { niveau: 2, enonce: 'Une boutique vend des sachets d’arachide à 100 F et de cajou à 250 F. Aïda a 1 000 F. Avec x sachets d’arachide et y de cajou, quelle inéquation traduit la situation ?', reponse: { type: 'choix', options: ['x + y ≤ 1 000', '100x + 250y ≤ 1 000', '100x + 250y ≥ 1 000', '350xy ≤ 1 000'], correct: 1 }, corrige: ['La dépense est 100x + 250y et elle ne peut pas dépasser 1 000 F : **100x + 250y ≤ 1 000**.'] },
    { niveau: 3, enonce: 'Avec les données précédentes, Aïda achète 3 sachets de cajou. Combien de sachets d’arachide peut-elle acheter au maximum ?', reponse: { type: 'nombre', valeur: 2 }, corrige: ['100x + 750 ≤ 1 000, donc 100x ≤ 250 et x ≤ 2,5.', 'x est un entier : au maximum **2** sachets.'] },
    { niveau: 3, enonce: 'Combien de couples d’entiers positifs ou nuls vérifient x + y ≤ 3 ?', reponse: { type: 'nombre', valeur: 10 }, indice: 'Compte pour x = 0, puis 1, 2 et 3.', corrige: ['x = 0 : 4 valeurs de y ; x = 1 : 3 ; x = 2 : 2 ; x = 3 : 1.', '4 + 3 + 2 + 1 = **10** couples.'] },
    { niveau: 3, enonce: 'Le système x + y > 6, x < 2 et y < 3 a-t-il des solutions ?', reponse: { type: 'choix', options: ['oui, une infinité', 'oui, une seule', 'non, aucune'], correct: 2 }, corrige: ['Si x < 2 et y < 3, alors la somme x + y est inférieure à 5.', 'Elle ne peut pas dépasser 6 : **aucune solution**, les trois demi-plans n’ont pas de partie commune.'] },
  ],
  questions: [
    { question: 'Pourquoi un seul point test suffit-il ?', reponse: 'En passant d’un point à un autre du même côté, on ne traverse pas la frontière : ax + by ne devient jamais égal à c, donc il reste toujours plus petit, ou toujours plus grand que c.' },
    { question: 'Que faire si la frontière passe par l’origine ?', reponse: 'Le point (0 ; 0) est sur la frontière, il ne renseigne pas. On choisit un autre point, par exemple (1 ; 0) ou (0 ; 1), s’il n’est pas sur la droite.' },
    { question: 'Pourquoi les solutions d’un problème concret sont-elles parfois en nombre fini, alors que la zone contient une infinité de points ?', reponse: 'Parce que les inconnues sont souvent des nombres d’objets : seuls les points à coordonnées entières et positives ont un sens.' },
    { question: 'Comment écrire un système dont les solutions sont les points d’un rectangle ?', reponse: 'Avec quatre inéquations, par exemple x ≥ 1, x ≤ 5, y ≥ 2 et y ≤ 4.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Dessiner une région',
    objectif: 'Trouver un système d’inéquations à partir d’une région choisie.',
    consignes: ['Règle deux demi-plans pour que leur partie commune contienne (2 ; 1) mais pas l’origine.', 'Écris les deux inéquations obtenues.', 'Vérifie par le calcul avec les deux points.'],
    visualisation: { widget: 'droites-plan', titre: 'Ta région', props: { mode: 'demi-plans', droites: [{ a: -1, b: 1, signe: '>' }, { a: 1, b: 1, signe: '<' }], cadre: [-4, 7, -4, 7], point: { x: 2, y: 1 } } },
    questions: [
      { question: 'Y a-t-il une seule réponse possible ?', reponse: 'Non : beaucoup de paires de droites conviennent. Il faut seulement que le point (2 ; 1) soit du bon côté des deux, et que l’origine soit du mauvais côté d’au moins une.' },
      { question: 'Que se passe-t-il quand les deux droites sont parallèles ?', reponse: 'La partie commune est une bande, un demi-plan, ou elle est vide.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Les solutions de 2x + y ≤ 4 forment :', options: ['une droite', 'un demi-plan avec sa frontière', 'un demi-plan sans sa frontière', 'un point'], correct: 1, explication: 'Le signe ≤ accepte l’égalité : la frontière est comprise.' },
    { question: '(0 ; 0) vérifie-t-il x − 3y > 2 ?', options: ['oui', 'non'], correct: 1, explication: '0 n’est pas supérieur à 2 : on garde le demi-plan qui ne contient pas l’origine.' },
    { question: 'Les solutions de y > 3 sont situées :', options: ['à droite d’une droite verticale', 'au-dessus d’une droite horizontale', 'au-dessous d’une droite horizontale', 'sur une droite'], correct: 1, explication: 'La frontière est formée des points d’ordonnée 3 ; elle est horizontale.' },
    { question: 'Pour un système, on garde :', options: ['la réunion des demi-plans', 'la partie commune aux demi-plans', 'les frontières seulement', 'le plus grand demi-plan'], correct: 1, explication: 'Toutes les inéquations doivent être vraies en même temps.' },
    { question: 'La droite x + y = 6 passe par :', options: ['(0 ; 0)', '(3 ; 4)', '(6 ; 0)', '(6 ; 6)'], correct: 2, explication: '6 + 0 = 6.' },
  ],
  references: references('Inéquations et systèmes d’inéquations à deux inconnues'),
};

export default A4;
