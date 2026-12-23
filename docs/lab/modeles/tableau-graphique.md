# Modèle « du tableau au graphique » (tableau-graphique 2.0.0)

Atelier : `graphique-carre-5e` (Maths 5e, A6). Statut : brouillon.

Trois situations (`scene`), un même repère de 6 carreaux sur 10 :

- `carre` : plaque de côté c (0,5 à 6 cm, pas 0,5) : périmètre 4 × c, aire c × c.
- `bassin` : robinet de débit constant, 12 L/min, pendant 0 à 6 minutes. Hauteurs lues au demi-centimètre.
  - `fut` : bords droits, fond de 24 dm², soit 5 cm par minute (proportionnel) ;
  - `entame` : le même fût avec 10 cm d'eau au départ (points alignés, sans l'origine) ;
  - `bassine` : tronc de cône de rayon 12 cm au fond, + 0,8 cm par cm de hauteur. La hauteur vient du volume : V = π/(3p) × ((r₀ + p·h)³ − r₀³).
- `libre` : tableau saisi par l'élève (7 colonnes de valeurs positives), noms des grandeurs et valeur des carreaux au choix (0,5 à 100).

Points :

- l'élève place lui-même les points des deux premières situations ; un point hors du repère est refusé, un point qui ne correspond pas au tableau est montré en rouge (tolérance d'un demi-centimètre pour l'eau) ;
- `viser` arrondit un geste au demi-carreau en abscisse (dixième de carreau dans le tableau libre) et au dixième de carreau en ordonnée ;
- `deplacer` fait glisser un point sans prendre la place d'un autre ; dans la situation libre, la colonne du tableau suit le point ;
- `generer` transforme le tableau libre en points (une colonne, un point) ; `annoter` écrit une note de 16 caractères au plus ;
- `forme` classe un nuage d'au moins trois points : aligné avec l'origine, aligné sans l'origine, non aligné.

Témoins : aires 1, 4, 9, 16, 25 ; périmètres 4, 8, 12, 16, 20 ; (3,5 ; 12,25) ; fût 5, 10, 15, 20, 25, 30 cm ; bassine 12,5 ; 19 ; 23,5 ; 27 ; 30,5 ; 33 cm.

Limites : débit constant, parois sans épaisseur, valeurs positives seulement.

Fichiers : `src/lab-engine/models/graphique/*`, `src/lab-engine/experiences/graphique-5e.ts`, `src/lab-engine/web/graphique/*`, `src/lab-engine/web/kits/graphique.jsx`. Tests : `tests/unit/labo-graphique.test.ts`, `tests/e2e/labo-graphique.spec.js`.
