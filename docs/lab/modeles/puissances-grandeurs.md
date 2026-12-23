# Modèle « puissances et grandeurs » (`puissances-grandeurs` v1.0.0)

Expérience reliée : `puissances-grandeurs-5e` (Mathématiques 5e, A1 Puissances dans D, atelier principal). L'atelier
`puissances-5e` (moteur `arbre-calcul`) le complète avec les priorités de calcul.
Statut : brouillon, **à relire par un professeur de mathématiques**.

## Stations
- **Arbre** : base a de 2 à 5, exposant n ; aⁿ bouts, au plus 1 024. Le tronc représente a⁰ = 1.
- **Dalle et cuve** : côté a de 0,1 à 2,5 m (pas de 0,1) ; a² en m², a³ en m³ et en litres. Calcul exact en entiers, puis
  décalage de la virgule. Un petit carreau mesure 10 cm.
- **Papier plié** : 0,1 mm × 2ⁿ, n de 0 à 42. La vue 2D place l'épaisseur sur une échelle de puissances de 10.

## Repères (valeurs arrondies, à vérifier)
Grain de mil 2 mm, livre 3 cm, poule 40 cm, élève 1,5 m, baobab 20 m, grand minaret de Touba 87 m, Kilimandjaro 5 895 m,
avion de ligne 11 km (altitude), Station spatiale 400 km (altitude), Lune 384 400 km (distance moyenne).

## Limites
Le pliage réel s'arrête vers 7 ou 8 plis à la main ; au-delà, on imagine qu'on empile. La pile est dessinée plus large que
la réalité quand la vue s'éloigne ; l'avion, la station et le minaret sont des formes simplifiées.

## Fichiers
`src/lab-engine/models/puissances/*`, `src/lab-engine/experiences/puissances-grandeurs-5e.ts`,
`src/lab-engine/web/puissances/*`, `src/lab-engine/web/kits/puissances.jsx`.
Tests : `tests/unit/labo-puissances-grandeurs.test.ts`, `tests/e2e/labo-puissances-grandeurs.spec.js`.
