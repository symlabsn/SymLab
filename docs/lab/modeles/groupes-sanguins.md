Atelier « Le bon sang pour le bon malade » : mélanges de Landsteiner, globule rouge géant à construire, test de groupe, transfusion sur un mannequin d’entraînement.

## Ce que calcule le modèle

- **Règle unique** : des amas se forment si un anticorps du plasma (ou du sérum test) rencontre son antigène à la surface d’un globule rouge. Tous les résultats de l’atelier viennent de cette règle, rien n’est écrit à l’avance.
- **Groupes ABO** : antigènes portés et anticorps du plasma. A : A et anti-B ; B : B et anti-A ; AB : A et B, aucun anticorps ; O : aucun antigène, anti-A et anti-B.
- **Landsteiner** : cinq personnes inventées (A, B, O, A, AB), 25 mélanges sérum × globules rouges.
- **Globule géant** : 16 combinaisons d’antigènes et d’anticorps. Quatre seulement existent : aucun anticorps contre ses propres antigènes, et tous les anticorps des antigènes absents.
- **Test de groupe** : quatre malades (Fatou A+, Modou O−, Khady AB+, Samba B+), trois sérums tests et un témoin. L’avance de l’agglutination suit une courbe en S entre 8 et 35 s après le début du balancement.
- **Transfusion** : globules rouges de huit poches vers quatre malades, soit 32 couples. Trois verdicts : compatible, amas (ABO), interdit (globules rhésus positif pour un malade rhésus négatif).

## Limites

- Globules, antigènes et anticorps ne sont pas à la même échelle. Un globule rouge porte environ un million d’antigènes A ou B, bien trop petits pour être vus. Les formes (pointe, bouton, carré) sont symboliques.
- Les anticorps anti-A et anti-B sont surtout des IgM, en étoile à cinq branches doubles. Ils sont dessinés en Y, comme à la leçon 7.
- La loupe de la veine ne montre pas les globules du malade, seulement ceux de la poche.
- On ne transfuse que des globules rouges. Pour le plasma, les règles ABO sont inversées.
- Un malade rhésus négatif est supposé n’avoir encore jamais rencontré l’antigène D : pas d’amas la première fois.
- Le contrôle ultime au lit du malade, la recherche d’autres anticorps et les autres systèmes de groupes ne sont pas simulés.
- Les cinq savants sont inventés. En 1901, Landsteiner a décrit trois groupes ; AB a été décrit en 1902.

## Vérifications

- `tests/unit/labo-groupes.test.ts` : tableau des 25 mélanges, profils avec deux sérums, 16 globules construits, 32 transfusions, protocole du test, messages, étapes et défis.
- Sources : article de Landsteiner de novembre 1901 (Wiener klinische Wochenschrift), description du quatrième groupe par Decastello et Sturli en 1902, règles usuelles de compatibilité des concentrés de globules rouges.
