# Modèle « réaction chimique »

Quatre postes : bouteille pesée, fer et soufre, équations et atomes, fourneau dans une chambre. Réactifs virtuels seulement.

- **Bouteille** : masse lue = 30 g (bouteille et bouchon) + 101 g (vinaigre) + bicarbonate − gaz sorti. Gaz formé : 44/84 de la masse de bicarbonate. Bouchon fermé, la masse ne change pas.
- **Fer et soufre** : Fe + S → FeS, 56 g pour 32 g (`ferEtSoufre`, `src/lib/pc/chimie.js`). Le réactif en défaut fixe la masse formée ; la somme des masses est constante pendant toute la réaction.
- **Atomes** : `bilanEquation` compte les atomes. La réaction ne se lance que si l'équation est équilibrée avec les plus petits entiers ; chaque atome dessiné à gauche rejoint une place du produit, sans apparition ni disparition.
- **Fourneau** : le dioxygène baisse fenêtre fermée et revient fenêtre ouverte. Au-dessous de 19 %, combustion incomplète et indice de monoxyde de carbone de 0 à 100. Modèle qualitatif : les durées ne sont pas des durées sûres.
