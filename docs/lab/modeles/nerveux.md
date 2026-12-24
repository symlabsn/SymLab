Atelier de la leçon « Le fonctionnement du système nerveux » (SVT 3e, L1). Trois postes : le trajet du message chez un élève, des expériences historiques sur la grenouille, les aires du cerveau.

## Ce que calcule le modèle

- **Trajet.** Chaque étape a une durée : longueur du nerf divisée par 50 m/s, ou délai de l’organe. Longueurs pour un élève de 1,60 m : pied vers moelle 1 m, moelle vers cerveau 0,5 m, moelle vers cuisse 0,5 m, œil vers cerveau 0,1 m.
- Épine : 20 ms (nerf sensitif) + 10 ms (moelle) + 10 ms (nerf moteur) + 40 ms (muscle) = 80 ms. La douleur est sentie à 220 ms.
- Ballon : 30 ms (rétine) + 2 ms + 158 ms (décision) + 10 ms + 10 ms + 40 ms = 250 ms.
- **Tracé.** L’élève touche les organes dans l’ordre ; le modèle refuse un élément mal placé et dit pourquoi.
- **Grenouille.** La réponse dépend de quatre conditions : peau endormie, nerf gauche coupé, moelle détruite, endroit de l’excitation. Le cerveau est toujours hors service.
- **Cerveau.** Dix aires de l’hémisphère gauche ; pour chacune, l’effet d’une stimulation et d’une lésion, et les aires actives pendant sept activités.

## Limites

- Les durées sont des ordres de grandeur, avec une seule vitesse pour toutes les fibres.
- Deux fibres représentent les milliers de fibres d’un nerf.
- Les aires ont des bords nets et une place fixe ; en réalité elles varient et travaillent en réseau.
- La réponse croisée de la grenouille dépend en réalité de l’intensité de l’excitation.
- L’effet d’une stimulation du cortex est simplifié : il change d’une personne à l’autre.

## Vérifications

- Tests unitaires : durées et ordre des étapes, tracé juste ou faux, table des réponses de la grenouille, protocole complet et trois défis (`tests/unit/labo-nerveux.test.ts`).
- À relire par un enseignant de SVT : délais, vitesse, effets des stimulations et des lésions.
