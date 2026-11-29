export const math4eData = {
    id: 'math-4e',
    title: 'Mathématiques 4ème',
    chapters: [
        // ==========================================
        // PARTIE 1 : ACTIVITES NUMERIQUES
        // ==========================================

        {
            id: 'alg-4e-01',
            part: 'Première Partie : Activités Numériques',
            title: '1. Nombres Rationnels',
            story: "Imaginez que vous deviez partager 3 pizzas entre 4 personnes. Ce n'est pas un nombre entier (0, 1, 2...), c'est une fraction (3/4). Les nombres rationnels sont tous les nombres qui peuvent s'écrire sous forme de fraction. C'est l'extension de votre univers numérique !",
            content: `
### 1. Définition et Opérations
Un nombre rationnel est un quotient de deux entiers relatifs. $\\mathbb{Q}$ est l'ensemble de ces nombres.

- **Addition/Soustraction** : Il faut mettre au même dénominateur !
- **Multiplication** : On multiplie les numérateurs entre eux et les dénominateurs entre eux.
- **Division** : Diviser par une fraction, c'est multiplier par son inverse.

### 2. Puissances de 10 et Notation Scientifique
Pour écrire des nombres très grands (l'univers) ou très petits (l'atome).  
Exemple : $3~000 = 3 \\times 10^3$.

> **🍰 Analogie : Les Parts de Gâteau**  
> Multiplier deux fractions (1/2 x 1/2), c'est prendre la moitié d'une moitié. Il reste un quart (1/4).
            `,
            summary: [
                "Addition/Soustraction = Dénominateur commun obligatoire.",
                "Multiplication = Directe (haut x haut, bas x bas).",
                "Division = Multiplication par l'inverse.",
                "Priorité des calculs : Parenthèses > Puissances > Multiplications > Additions."
            ],
            exercises: [
                {
                    id: 'ex-rat-1',
                    question: "Quel est le résultat de $\\frac{2}{3} \\times \\frac{4}{5}$ ?",
                    options: ["8/15", "6/8", "10/12", "2/15"],
                    correctAnswer: 0,
                    explanation: "On multiplie les numérateurs (2x4=8) et les dénominateurs (3x5=15)."
                },
                {
                    id: 'ex-rat-2',
                    question: "Quel est le résultat de $\\frac{2}{3} \\div \\frac{4}{5}$ ?",
                    options: ["$\\frac{8}{15}$", "$\\frac{5}{6}$", "$\\frac{6}{5}$", "$\\frac{1}{2}$"],
                    correctAnswer: 1,
                    explanation: "Diviser par $\\frac{4}{5}$ revient à multiplier par son inverse $\\frac{5}{4}$ : $\\frac{2 \\times 5}{3 \\times 4} = \\frac{10}{12} = \\frac{5}{6}$."
                }
            ]
        },
        {
            id: 'alg-4e-02',
            part: 'Première Partie : Activités Numériques',
            title: '2. Calcul Algébrique',
            story: "L'algèbre, c'est comme apprendre une nouvelle langue où les mots sont remplacés par des lettres (x, y). Ces lettres sont des 'boîtes' qui peuvent contenir n'importe quel nombre. C'est l'outil suprême pour résoudre des problèmes généraux.",
            content: `
### 1. Développement
Transformer un produit en somme. C'est 'distribuer' la multiplication.

- $k(a+b) = ka + kb$
- $(a+b)(c+d) = ac + ad + bc + bd$

### 2. Identités Remarquables (Les Formules Magiques)
A connaître par cœur :

1. $(a+b)^2 = a^2 + 2ab + b^2$
2. $(a-b)^2 = a^2 - 2ab + b^2$
3. $(a+b)(a-b) = a^2 - b^2$

### 3. Factorisation
Le contraire du développement. Transformer une somme en produit (trouver le facteur commun).
            `,
            summary: [
                "Développer = Enlever les parenthèses.",
                "Factoriser = Mettre des parenthèses (créer un produit).",
                "Les 3 identités remarquables sont indispensables pour la suite."
            ],
            exercises: [
                {
                    id: 'ex-alg-1',
                    question: "Que vaut $(x+3)^2$ ?",
                    options: ["$x^2 + 9$", "$x^2 + 3x + 9$", "$x^2 + 6x + 9$", "$2x + 6$"],
                    correctAnswer: 2,
                    explanation: "C'est la 1ère identité remarquable $(a+b)^2$ avec a=x et b=3. Le terme du milieu est $2ab = 2 \\times x \\times 3 = 6x$."
                },
                {
                    id: 'ex-alg-2',
                    question: "Quelle est la forme factorisée de $x^2 - 16$ ?",
                    options: ["$(x - 4)^2$", "$(x + 4)^2$", "$(x - 4)(x + 4)$", "$x(x - 16)$"],
                    correctAnswer: 2,
                    explanation: "On reconnaît la 3ème identité remarquable $a^2 - b^2 = (a - b)(a + b)$ avec $a = x$ et $b = 4$."
                }
            ]
        },
        {
            id: 'alg-4e-03',
            part: 'Première Partie : Activités Numériques',
            title: '3. Équations à une inconnue',
            simulation: { id: 'linear-equations', title: 'Résolution graphique d\'équations' },
            story: "Une équation est une balance à l'équilibre. Il y a un mystère d'un côté (x) et des poids connus de l'autre. Le but est d'isoler le mystère pour découvrir sa valeur. C'est une enquête policière mathématique.",
            content: `
### 1. Résolution d'équations du premier degré
But : trouver $x$.

Règle d'Or : On peut ajouter, soustraire, multiplier ou diviser **des deux côtés** par un même nombre (non nul) sans déséquilibrer la balance.

### 2. Équation Produit-Nul
$(ax+b)(cx+d) = 0$

Si un produit de facteurs est nul, alors l'un au moins de ses facteurs est nul. Soit $ax+b=0$, soit $cx+d=0$.

> **⚖️ Analogie : La Balance**  
> Si vous avez $x + 2 = 5$, c'est comme si votre sac inconnu + 2kg pèse 5kg. Si vous retirez 2kg de chaque côté, il reste le sac seul qui pèse 3kg.
            `,
            summary: [
                "Le but est d'avoir $x = ...$ à la fin.",
                "Ce qui change de côté change de signe (+ devient -).",
                "Un produit est nul si un des facteurs est nul."
            ],
            exercises: [
                {
                    id: 'ex-equ-1',
                    question: "Quelle est la solution de $3x - 5 = 10$ ?",
                    options: ["$x = 5$", "$x = 15$", "$x = \\frac{5}{3}$", "$x = 3$"],
                    correctAnswer: 0,
                    explanation: "$3x = 10 + 5 \\Rightarrow 3x = 15 \\Rightarrow x = 15/3 \\Rightarrow x = 5$."
                },
                {
                    id: 'ex-equ-2',
                    question: "Quelles sont les solutions de l'équation produit $(x - 2)(x + 7) = 0$ ?",
                    options: ["$2$ et $7$", "$-2$ et $7$", "$2$ et $-7$", "$0$ et $2$"],
                    correctAnswer: 2,
                    explanation: "Un produit est nul si l'un des facteurs est nul : $x - 2 = 0 \\Rightarrow x = 2$, ou $x + 7 = 0 \\Rightarrow x = -7$."
                }
            ]
        },
        {
            id: 'alg-4e-04',
            part: 'Première Partie : Activités Numériques',
            title: '4. Inéquations et Systèmes',
            story: "Parfois il n'y a pas une seule réponse précise, mais une zone de vérité. 'Tu dois avoir PLUS de 18 ans'. Ce n'est pas égal (=) à 18, c'est supérieur ou égal ($\\ge$). C'est le monde des inégalités.",
            content: `
### 1. Inéquations
On utilise les symboles $<, >, \\le, \\ge$.

**Attention Danger !** Quand on multiplie ou divise par un nombre **négatif**, on doit **inverser** le sens de l'inégalité (le crocodile change de sens).

### 2. Systèmes d'inéquations
C'est quand on doit respecter deux règles en même temps. La solution est l'intersection des deux zones (là où les coloriages se superposent sur la droite graduée).
            `,
            summary: [
                "On résout comme une équation classique.",
                "Seule différence : division par un négatif inverse le symbole.",
                "On représente souvent les solutions sur une droite graduée."
            ],
            exercises: [
                {
                    id: 'ex-ineq-1',
                    question: "Si $-2x > 10$, alors...",
                    options: ["$x > -5$", "$x < -5$", "$x > 5$", "$x < 5$"],
                    correctAnswer: 1,
                    explanation: "On divise par -2 (négatif), donc on inverse le signe $>$ qui devient $<$. Le résultat est $10 / -2 = -5$."
                },
                {
                    id: 'ex-ineq-2',
                    question: "Si $3x + 1 \\le 10$, alors :",
                    options: ["$x \\le 3$", "$x \\ge 3$", "$x \\le 9$", "$x \\le 11/3$"],
                    correctAnswer: 0,
                    explanation: "$3x \\le 10 - 1 \\Rightarrow 3x \\le 9 \\Rightarrow x \\le 3$ (on divise par $3 > 0$, le sens ne change pas)."
                }
            ]
        },
        {
            id: 'alg-4e-05',
            part: 'Première Partie : Activités Numériques',
            title: '5. Applications Linéaires',
            story: "C'est la version mathématique de la proportionnalité. Une machine qui multiplie tout ce qu'on lui donne par le même nombre 'a'. Si vous lui donnez 2, elle rend 2a. Si vous lui donnez 10, elle rend 10a.",
            content: `
### 1. Définition
Une application linéaire est une fonction de la forme $f(x) = ax$.

- $a$ est le coefficient directeur (ou coefficient de proportionnalité).
- Elle traduit une situation de proportionnalité.

### 2. Représentation Graphique
C'est toujours une **droite qui passe par l'origine** (0,0).

> **📈 Analogie : Le Prix au Kilo**  
> Si les mangues coûtent 500F le kg, $f(x) = 500x$. Pour 0 kg, on paie 0F (passe par l'origine). Pour 2 kg, 1 000F. C'est linéaire.
            `,
            summary: [
                "$f(x) = ax$.",
                "Le graphique est une droite passant par l'origine.",
                "L'image de 0 est toujours 0."
            ],
            exercises: [
                {
                    id: 'ex-lin-1',
                    question: "Quelle fonction est linéaire ?",
                    options: ["$f(x) = 2x + 1$", "$f(x) = x^2$", "$f(x) = -3x$", "$f(x) = 5$"],
                    correctAnswer: 2,
                    explanation: "Seule $f(x) = -3x$ est de la forme $ax$. La première est affine (ne passe pas par 0)."
                },
                {
                    id: 'ex-lin-2',
                    question: "Soit l'application linéaire $f(x) = 4x$. Quel nombre a pour image $20$ ?",
                    options: ["$80$", "$5$", "$16$", "$4$"],
                    correctAnswer: 1,
                    explanation: "On cherche $x$ tel que $4x = 20$, soit $x = 20 \\div 4 = 5$."
                }
            ]
        },
        {
            id: 'alg-4e-06',
            part: 'Première Partie : Activités Numériques',
            title: '6. Statistique',
            story: "Pour comprendre une population (élèves, habitants, voitures...), on ne peut pas regarder chaque individu un par un. On utilise des statistiques pour résumer l'information : la moyenne, les effectifs, les fréquences.",
            content: `
### 1. Vocabulaire
- **Effectif** : Nombre d'individus.
- **Fréquence** : Proportion (souvent en %). Fréquence = Effectif / Effectif Total.

### 2. Moyenne Pondérée
C'est la moyenne où chaque note compte différemment (coefficients).

### 3. Diagrammes
Bâtons, circulaire (camembert), histogramme. Pour visualiser les données.
            `,
            summary: [
                "Fréquence = Part de la population (entre 0 et 1).",
                "Moyenne = Somme des (valeurs x effectifs) / Effectif Total.",
                "Le diagramme circulaire représente bien les proportions (360° = 100%)."
            ],
            exercises: [
                {
                    id: 'ex-stat-1',
                    question: "Si j'ai deux 20/20 et trois 0/20, quelle est ma moyenne ?",
                    options: ["10/20", "8/20", "12/20", "6/20"],
                    correctAnswer: 1,
                    explanation: "Somme des points : (2x20 + 3x0) = 40. Nombre de notes : 2+3=5. Moyenne = 40/5 = 8."
                },
                {
                    id: 'ex-stat-2',
                    question: "Dans une classe de 40 élèves, 10 font partie du club scientifique. Quelle est leur fréquence en pourcentage ?",
                    options: ["10 %", "25 %", "40 %", "50 %"],
                    correctAnswer: 1,
                    explanation: "Fréquence = $\\frac{10}{40} = 0{,}25 = 25\\%$."
                }
            ]
        },

        // ==========================================
        // PARTIE 2 : ACTIVITES GEOMETRIQUES
        // ==========================================

        {
            id: 'geo-4e-07',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '7. Distance',
            story: "La ligne droite est le chemin le plus court. La distance d'un point à une droite, c'est le chemin 'tout droit' (perpendiculaire). C'est crucial pour construire des routes ou des ponts optimisés.",
            content: `
### 1. Distance Point-Droite
La distance d'un point A à une droite (d) est la longueur du segment [AH] où H est le pied de la perpendiculaire. C'est la plus courte distance possible.

### 2. Tangente à un cercle
Une droite est tangente à un cercle si elle le touche en un seul point. Elle est perpendiculaire au rayon en ce point.

### 3. Bissectrice (Rappel)
Tout point sur la bissectrice d'un angle est à égale distance des deux côtés de cet angle.
            `,
            summary: [
                "Distance = Perpendiculaire (chemin le plus court).",
                "Tangente = Droite perpendiculaire au rayon.",
                "La médiatrice est l'ensemble des points à égale distance des extrémités d'un segment."
            ],
            exercises: [
                {
                    id: 'ex-dist-1',
                    question: "La tangente à un cercle de centre O en un point A est...",
                    options: ["Parallèle au rayon [OA]", "Perpendiculaire au rayon [OA]", "Passe par le centre O", "Coupe le cercle en deux points"],
                    correctAnswer: 1,
                    explanation: "C'est la définition même de la tangente : elle 'frôle' le cercle à angle droit avec le rayon."
                },
                {
                    id: 'ex-dist-2',
                    question: "Si H est le pied de la perpendiculaire menée de A à (d), et M est un autre point de (d), alors :",
                    options: ["AM < AH", "AH < AM", "AM = AH", "On ne peut pas comparer"],
                    correctAnswer: 1,
                    explanation: "Le chemin le plus court d'un point à une droite est le segment perpendiculaire [AH], donc $AH < AM$."
                }
            ]
        },
        {
            id: 'geo-4e-08',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '8. Droites des milieux',
            story: "C'est l'un des théorèmes les plus utiles ! Imaginez une échelle. Si vous montez au barreau du milieu d'un côté, le barreau qui traverse est parallèle au sol et arrive pile au milieu de l'autre montant.",
            content: `
### 1. Théorème direct
Dans un triangle, si une droite passe par les **milieux** de deux côtés, alors elle est **parallèle** au troisième côté.

### 2. Théorème sur les longueurs
La longueur du segment joignant les milieux est égale à la **moitié** de la longueur du troisième côté.

### 3. Réciproque
Si une droite passe par le milieu d'un côté et est parallèle à un deuxième côté, alors elle coupe le troisième en son milieu.

> **🪜 Analogie : L'Échelle**  
> Le barreau central est deux fois plus petit que la base de l'échelle (si c'est un triangle) et parfaitement parallèle.
            `,
            summary: [
                "Milieu + Milieu $\\rightarrow$ Parallèle.",
                "Longueur = Moitié du 3ème côté.",
                "Milieu + Parallèle $\\rightarrow$ Milieu (Réciproque)."
            ],
            exercises: [
                {
                    id: 'ex-mil-1',
                    question: "Dans un triangle ABC, si I et J sont les milieux de [AB] et [AC], et que BC = 10cm, combien mesure [IJ] ?",
                    options: ["10cm", "20cm", "5cm", "Impossible à savoir"],
                    correctAnswer: 2,
                    explanation: "D'après le théorème des milieux, la longueur du segment des milieux vaut la moitié du 3ème côté. 10 / 2 = 5."
                },
                {
                    id: 'ex-mil-2',
                    question: "Dans un triangle EFG, M est le milieu de [EF] et la parallèle à (FG) passant par M coupe [EG] en N. Que représente N ?",
                    options: ["Le pied de la hauteur", "Le milieu de [EG]", "Le centre de gravité", "Le tiers de [EG]"],
                    correctAnswer: 1,
                    explanation: "D'après la réciproque du théorème des milieux, N est le milieu du troisième côté [EG]."
                }
            ]
        },
        {
            id: 'geo-4e-09',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '9. Droites remarquables dans un triangle',
            story: "Un triangle a 4 types de lignes magiques. Elles ont toutes un super-pouvoir : elles se rencontrent toujours en un seul point (concourantes). C'est rare que 3 routes se croisent pile au même carrefour !",
            content: `
### 1. Les 4 Fantastiques
- **Médiatrices** : Perpendiculaires aux milieux des côtés. $\\rightarrow$ Centre du cercle circonscrit (passe par les 3 sommets).
- **Médianes** : Relient un sommet au milieu opposé. $\\rightarrow$ Centre de gravité (point d'équilibre).
- **Hauteurs** : Passent par un sommet et sont perpendiculaires au côté opposé. $\\rightarrow$ Orthocentre.
- **Bissectrices** : Coupent les angles en deux. $\\rightarrow$ Centre du cercle inscrit.
            `,
            summary: [
                "Médiatrices $\\rightarrow$ Cercle Circonscrit.",
                "Médianes $\\rightarrow$ Centre de Gravité.",
                "Bissectrices $\\rightarrow$ Cercle Inscrit.",
                "Hauteurs $\\rightarrow$ Orthocentre."
            ],
            exercises: [
                {
                    id: 'ex-rem-1',
                    question: "Le point de concours des médianes s'appelle...",
                    options: ["L'Orthocentre", "Le Centre de Gravité", "Le Centre du cercle inscrit", "Le Milieu"],
                    correctAnswer: 1,
                    explanation: "C'est le point d'équilibre du triangle. Il est situé aux 2/3 de chaque médiane."
                },
                {
                    id: 'ex-rem-2',
                    question: "Quelles droites permettent de trouver le centre du cercle circonscrit à un triangle ?",
                    options: ["Les hauteurs", "Les médianes", "Les médiatrices", "Les bissectrices"],
                    correctAnswer: 2,
                    explanation: "Le point de concours des médiatrices est équidistant des 3 sommets : c'est le centre du cercle circonscrit."
                }
            ]
        },
        {
            id: 'geo-4e-10',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '10. Triangle Rectangle (Pythagore)',
            simulation: { id: 'pythagoras-theorem', title: 'Théorème de Pythagore en 3D' },
            story: "Pythagore, c'est la star des mathématiques. Son théorème permet aux maçons de construire des murs droits et aux architectes de calculer des distances impossibles à mesurer directement. C'est le lien magique entre les côtés d'un triangle droit.",
            content: `
### 1. Théorème de Pythagore
Dans un triangle rectangle, le carré de l'hypoténuse (le grand côté) est égal à la somme des carrés des deux autres côtés.
Si ABC est rectangle en A : $BC^2 = AB^2 + AC^2$

### 2. Réciproque de Pythagore
Sert à prouver qu'un triangle est rectangle. Si les carrés collent, l'angle est droit !

### 3. Cercle circonscrit
Le milieu de l'hypoténuse est le centre du cercle circonscrit.
            `,
            summary: [
                "Pythagore sert à calculer une longueur manquante.",
                "La réciproque sert à prouver qu'un angle est droit.",
                "Hypoténuse = Côté le plus long (face à l'angle droit)."
            ],
            exercises: [
                {
                    id: 'ex-pyth-1',
                    question: "Si un triangle a des côtés de 3, 4 et 5 cm, est-il rectangle ?",
                    options: ["Oui", "Non", "On ne peut pas savoir"],
                    correctAnswer: 0,
                    explanation: "$3^2 + 4^2 = 9 + 16 = 25$. Et $5^2 = 25$. Comme $3^2 + 4^2 = 5^2$, il est rectangle (Réciproque de Pythagore)."
                },
                {
                    id: 'ex-pyth-2',
                    question: "Un triangle ABC est rectangle en A avec $AB = 6$ cm et $AC = 8$ cm. Combien mesure l'hypoténuse $BC$ ?",
                    options: ["$10$ cm", "$14$ cm", "$48$ cm", "$100$ cm"],
                    correctAnswer: 0,
                    explanation: "$BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100$, donc $BC = \\sqrt{100} = 10$ cm."
                }
            ]
        },
        {
            id: 'geo-4e-11',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '11. Translations et Vecteurs',
            story: "Jusqu'ici, on déplaçait des objets. Maintenant, on étudie 'le déplacement' lui-même. Un vecteur, c'est une flèche qui dit : 'Va là-bas, à cette distance, dans cette direction'. C'est le langage du GPS et des jeux vidéo.",
            content: `
### 1. La Translation
C'est faire glisser une figure sans la tourner. Tous les points se déplacent de la même façon (même direction, même sens, même longueur).

### 2. Le Vecteur $\\vec{AB}$
Il est défini par 3 choses :

- **Direction** : La droite (AB).
- **Sens** : De A vers B (la flèche).
- **Norme** : La longueur AB.

### 3. Égalité
$\\vec{AB} = \\vec{CD}$ signifie que ABDC est un parallélogramme.
            `,
            summary: [
                "Vecteur = Déplacement (Direction + Sens + Longueur).",
                "Translation = Glissement selon un vecteur.",
                "Deux vecteurs égaux forment un parallélogramme."
            ],
            exercises: [
                {
                    id: 'ex-vec-1',
                    question: "Si $\\vec{AB} = \\vec{CD}$, quelle figure est un parallélogramme ?",
                    options: ["ABCD", "ABDC", "ADBC", "ACBD"],
                    correctAnswer: 1,
                    explanation: "Attention à l'ordre des lettres ! Si on va de A vers B comme on va de C vers D, alors ABDC (en tournant) est le parallélogramme."
                },
                {
                    id: 'ex-vec-2',
                    question: "Quelle propriété la translation ne change-t-elle PAS ?",
                    options: ["Seulement les longueurs", "Seulement les angles", "Ni les longueurs, ni les angles, ni les aires", "La position reste fixe"],
                    correctAnswer: 2,
                    explanation: "La translation conserve toutes les mesures (longueurs, angles, aires, parallélisme)."
                }
            ]
        },
        {
            id: 'geo-4e-12',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '12. Projection Orthogonale',
            story: "Imaginez que le soleil est tout en haut, à midi pile (au zénith). L'ombre d'un bâton au sol est sa 'projection orthogonale'. On 'écrase' l'objet sur une droite avec un angle droit. C'est très utile pour calculer des hauteurs.",
            content: `
### 1. Définition
Le projeté orthogonal d'un point M sur une droite (d) est le point H de (d) tel que (MH) soit perpendiculaire à (d).

### 2. Conservation (non)
La projection ne conserve pas les longueurs (l'ombre est plus petite que le bâton penché).
Mais elle conserve le milieu et le parallélisme. (L'ombre du milieu du bâton est au milieu de l'ombre du bâton).

> **☀️ Analogie : L'Ombre de Midi**  
> Le projeté, c'est l'ombre 'verticale'. C'est le chemin le plus direct pour rejoindre la droite.
            `,
            summary: [
                "Projection = 'Tomber à pic' (perpendiculairement).",
                "Conserve le milieu et le coefficient $k$ (Thalès).",
                "Ne conserve pas les longueurs ni les angles."
            ],
            exercises: [
                {
                    id: 'ex-proj-1',
                    question: "Si M appartient déjà à la droite (d), quel est son projeté orthogonal sur (d) ?",
                    options: ["Le point M lui-même", "Un autre point H", "L'infini", "Le point d'origine"],
                    correctAnswer: 0,
                    explanation: "Si vous êtes déjà sur la route, la distance qui vous sépare de la route est 0. Votre projection est vous-même."
                },
                {
                    id: 'ex-proj-2',
                    question: "La projection orthogonale sur une droite conserve :",
                    options: ["Les longueurs", "Le milieu d'un segment", "Les aires", "Tous les angles"],
                    correctAnswer: 1,
                    explanation: "Le projeté du milieu d'un segment est toujours le milieu du segment projeté."
                }
            ]
        },
        {
            id: 'geo-4e-13',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '13. Rotations - Polygones réguliers',
            story: "La rotation, c'est faire tourner une figure autour d'un clou. C'est ce qui crée les rosaces, les flocons de neige et les roues. Les polygones réguliers (carré, hexagone...) sont les maîtres de la rotation.",
            content: `
### 1. La Rotation
Tourner autour d'un centre O, d'un angle $\\alpha$, dans un sens donné.

### 2. Polygones Réguliers
Des figures qui ont tous les côtés égaux et tous les angles égaux et sont inscriptibles dans un cercle.

- Triangle Équilatéral (3 côtés, angles au centre 120°)
- Carré (4 côtés, angles au centre 90°)
- Hexagone (6 côtés, angles au centre 60°)
            `,
            summary: [
                "Rotation conserve longueurs et angles (comme la symétrie).",
                "Angle au centre d'un polygone régulier à $n$ côtés = $360° / n$.",
                "L'hexagone régulier est composé de 6 triangles équilatéraux."
            ],
            exercises: [
                {
                    id: 'ex-rot-1',
                    question: "Quel est l'angle au centre d'un hexagone régulier (6 côtés) ?",
                    options: ["90°", "60°", "45°", "120°"],
                    correctAnswer: 1,
                    explanation: "Un tour complet fait 360°. On divise par 6 côtés : $360 / 6 = 60°$."
                },
                {
                    id: 'ex-rot-2',
                    question: "Quel est l'angle au centre d'un octogone régulier (8 côtés) ?",
                    options: ["45°", "60°", "36°", "90°"],
                    correctAnswer: 0,
                    explanation: "$360° \\div 8 = 45°$."
                }
            ]
        },
        {
            id: 'geo-4e-14',
            part: 'Deuxième Partie : Activités Géométriques',
            title: '14. Géométrie dans l’espace',
            simulation: { id: 'geometric-shapes', title: 'Pyramides et Cônes en 3D' },
            story: "Retour à la 3D avec des formes pointues ! Les pyramides d'Égypte et les cornets de glace (cônes). On apprend à calculer leur volume pour savoir combien de sable ou de glace on peut mettre dedans.",
            content: `
### 1. Pyramide
Une base (polygone) et un sommet pointu. Les faces latérales sont des triangles.

### 2. Cône de révolution
Une base ronde (cercle) et un sommet pointu.

### 3. Le Volume (Formule Magique)
C'est presque comme les prismes, mais comme c'est pointu, il y en a moins.
$Volume = \\frac{\\text{Aire de la Base} \\times \\text{Hauteur}}{3}$

> **🍦 Analogie : Le Tiers**  
> 3 cônes remplissent exactement 1 cylindre de même hauteur et même base. C'est pour ça qu'on divise par 3.
            `,
            summary: [
                "Pyramide et Cône : Tout se rejoint en un sommet S.",
                "Volume = (Base x Hauteur) / 3.",
                "Savoir reconnaître la hauteur (perpendiculaire à la base)."
            ],
            exercises: [
                {
                    id: 'ex-pyr-1',
                    question: "Quelle est la formule du volume d'une pyramide ?",
                    options: ["Base x Hauteur", "(Base x Hauteur) / 2", "(Base x Hauteur) / 3", "Base + Hauteur"],
                    correctAnswer: 2,
                    explanation: "C'est la règle du 1/3 pour les solides pointus."
                },
                {
                    id: 'ex-pyr-2',
                    question: "Une pyramide a une base carrée de côté 3 cm et une hauteur de 10 cm. Quel est son volume ?",
                    options: ["$90\\text{ cm}^3$", "$30\\text{ cm}^3$", "$10\\text{ cm}^3$", "$45\\text{ cm}^3$"],
                    correctAnswer: 1,
                    explanation: "Aire de la base $= 3 \\times 3 = 9\\text{ cm}^2$. Volume $= \\frac{9 \\times 10}{3} = 30\\text{ cm}^3$."
                }
            ]
        }
    ]
};
