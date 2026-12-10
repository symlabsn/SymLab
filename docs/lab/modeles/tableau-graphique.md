# Modèle « du tableau au graphique » (tableau-graphique 1.0.0)

Atelier : `graphique-carre-5e` (Maths 5e, A6). Statut : brouillon.

- Plaque carrée de côté c (0,5 à 6 cm, pas 0,5) : périmètre 4 × c, aire c × c.
- Repère orthogonal : abscisses 0 à 6 (1 par trait), 10 carreaux en ordonnée dont l'élève choisit la valeur (1, 2, 5 ou 10).
- L'élève place lui-même chaque point (x ; y) ; un point hors du repère est refusé (« choisis un carreau qui vaut plus »), un point qui ne correspond pas au tableau est montré en rouge.
- Alignement avec l'origine testé sur les points justes (au moins 3).
- Témoins : aires 1, 4, 9, 16, 25 ; périmètres 4, 8, 12, 16, 20 ; (3,5 ; 12,25).

Fichiers : `src/lab-engine/models/graphique/*`, `src/lab-engine/experiences/graphique-5e.ts`, `src/lab-engine/web/graphique/*`, `src/lab-engine/web/kits/graphique.jsx`. Tests : `tests/unit/labo-graphique.test.ts`, `tests/e2e/labo-graphique.spec.js`.
