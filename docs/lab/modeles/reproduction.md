# Modèle « reproduction animale » (reproduction-animale 1.0.0)

Atelier : `reproduction-animaux-5e` (SVT 5e, L6). Statut : brouillon, à relire par un professeur de SVT.

## Quatre postes

1. **Mâle ou femelle** : trois couples d'adultes. Un caractère utile n'existe que chez un sexe ; un caractère par couple est
   commun aux deux et ne compte pas. Un couple est reconnu avec les deux sexes justes et deux caractères utiles touchés.
2. **Fécondation** : reconnaître l'ovule et les spermatozoïdes, les réunir, puis diviser la cellule-œuf (2, 4, 8 cellules).
   L'accouplement et la mise bas ne sont pas montrés : le texte dit seulement que la fécondation a lieu dans la femelle.
3. **Développement** : œuf couvé (dehors, mirage, fenêtre), utérus transparent, sol du terrarium en coupe.
4. **Lignes du temps** : six maquettes à ranger par espèce, puis les trois cycles à la même échelle et un tableau.

## Développement

| Espèce | Règle |
|---|---|
| Poule | éclosion au jour 21 si la couveuse est entre 36,5 et 38,8 °C ; sinon l'embryon s'arrête au 3e jour (seuils simplifiés) |
| Vache | naissance au jour 285 ; longueur du fœtus de 14 cm à 3 mois à 95 cm à terme |
| Criquet | éclosion après 200 ÷ (température du sol − 15) jours : 20 jours à 25 °C, 10 jours à 35 °C ; rien à 15 °C ou moins |

Masse de l'embryon de poulet et longueur du fœtus : interpolation des logarithmes entre les valeurs lues.
Larves du criquet : cinq stades de 6, 6, 6, 7 et 10 jours ; tailles 10, 14, 20, 28, 40 mm, puis 55 mm pour l'adulte.
L'œuf 2 n'est jamais fécondé. Le mirage ne permet de le désigner qu'à partir du 4e jour.

## Durée des cycles

Poule 197 jours, vache 1 015 jours, criquet 110 jours, de la fécondation à l'adulte capable de se reproduire : moyennes arrondies.

## Limites

Gamètes et embryons très agrandis ; chaque scène a sa propre échelle ; le poussin et le veau à la naissance sont montrés déjà nés.
La gestation du zébu Gobra est un peu plus longue que la valeur retenue (289 jours contre 285).

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/reproduction/*`, `src/lab-engine/experiences/reproduction-animaux-5e.ts`,
`src/lab-engine/web/reproduction/*`, `src/lab-engine/web/kits/reproduction.jsx`. Tests : `tests/unit/labo-reproduction.test.ts`,
`tests/e2e/labo-reproduction.spec.js`.
