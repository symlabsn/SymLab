# Modèle « angles et droites » (`angles-droites` v1.0.0)

Expérience reliée : `angles-5e` (Mathématiques 5e, G2 Angles).
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Trois demi-droites d'origine O (directions en degrés, dans l'ordre A, B, C) ; deux droites (d₁) et (d₂) distantes de 6 cm
sur l'axe vertical de la planche et une sécante (s) ; paire d'angles choisie ; relations déjà trouvées.

## Règles
- AOB, BOC et AOC sont des différences de directions, au degré ; AOB et BOC sont donc toujours adjacents.
- Angles 1 à 4 autour de A = (d₁) ∩ (s), 5 à 8 autour de B = (d₂) ∩ (s), numérotés dans le même ordre.
- Angle 1 = s − d₁, angle 5 = s − d₂ : l'écart entre deux angles correspondants est l'angle entre les deux droites.
- Droites parallèles si et seulement si d₁ = d₂. Bornes : −25° à 25° pour les droites, 45° à 135° pour la sécante.
- Relations reconnues : opposés par le sommet, correspondants, alternes-internes, alternes-externes, adjacents
  supplémentaires ; les autres paires sont annoncées sans nom au programme.

## Objet réel
Passage à niveau à l'échelle : l'écart des droites sur la planche vaut 1,435 m entre les rails (écartement normal). Le train
(12 m/s) ne passe, et les barrières ne se baissent, que si les rails sont parallèles.

## Fichiers
`src/lab-engine/models/angles/{modele,moteur}.ts`, `src/lab-engine/experiences/angles-5e.ts`, `src/lab-engine/web/angles/*`,
`src/lab-engine/web/kits/angles.jsx`. Tests : `tests/unit/labo-angles5.test.ts`, `tests/e2e/labo-angles5.spec.js`.
