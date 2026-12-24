# Systèmes d'équations : les deux commandes du marché (Maths 3e, A3)

- Moteur `commandes-marche` 1.0.0 : `src/lab-engine/models/systeme/` ; expérience `commandes-marche-3e` ; vues `src/lab-engine/web/systeme/`.
- Question de départ : deux commandes, deux totaux ; quel est le prix de chaque produit ?

## Opérations

Chaque plateau porte une équation `a·x + b·y = c` (a bouteilles, b mangues, c francs).

| Geste | Équation | Condition |
| --- | --- | --- |
| Multiplier | `k·a·x + k·b·y = k·c` | au plus 12 objets de chaque sorte |
| Retrancher | ligne − autre ligne | l'autre commande est contenue dans la première |
| Partager | division par le PGCD de `a` et `b` | PGCD supérieur à 1 |
| Payer à part | remplacement d'une inconnue par sa valeur | l'autre ligne est « 1 objet » |

Les tests vérifient que la solution reste la même après chaque opération. Sur le tableau, une commande transformée apparaît en orange :
elle passe toujours par le point commun.

## Conclusions

`0 = 0` : une infinité de couples (droites confondues). `0 = c`, `c ≠ 0` : aucun couple (droites parallèles).

## Limites

Prix inventés, de 0 à 1 000 F par pas de 50 F. On ne retire que des objets présents ; sur le papier, la combinaison accepte des nombres négatifs.
