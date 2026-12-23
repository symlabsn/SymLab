# Modèle « projection orthogonale » (projection-orthogonale 1.0.0)

Atelier : `projection-orthogonale-4e` (Maths 4e, G6). Statut : brouillon.

- Plan vertical en mètres. Échelle de longueur fixe (5, 6 ou 8 m), définie par A et un angle au degré près ; aimants à 0° et 90°.
- Soleil au zénith : projeté de (x ; y) en (x ; 0). Soleil du matin : (x + 0,7 y ; 0), projection oblique, refusée à la vérification.
- Rampe de pente 5 pour 12 : le projeté de M est donné par le produit scalaire ; H est aimanté à 8 cm.
- Milieu et quart : positions exactes demandées, aimant de 8 cm.
- Mur : A(−4 ; 1), B(2 ; 4), milieu (−1 ; 2,5). Défi : A(−5 ; 4,5), M(−1 ; 3), B(3 ; 1,5).

Limites : rayons parallèles ; à Dakar, zénith deux jours par an seulement (vers le 30 avril et le 12 août).

Fichiers : `src/lab-engine/models/projection/*`, `src/lab-engine/web/projection/*`, `src/lab-engine/web/kits/projection.jsx`, `src/lab-engine/experiences/projection-4e.ts`. Tests : `tests/unit/labo-projection.test.ts`, `tests/e2e/labo-4e.spec.js`.
