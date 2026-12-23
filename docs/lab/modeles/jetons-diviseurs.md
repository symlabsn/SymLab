# Modèle « multiples et diviseurs » (`jetons-diviseurs` v2.0.0)

Expérience reliée : `diviseurs-5e` (Mathématiques 5e, A2 Multiples et diviseurs).
Statut : brouillon, **à relire par un professeur de mathématiques**.

## Cinq ateliers
- **Oranges** (`jetons`) : n oranges en lignes de c, `n = c × q + r` avec r < c. Le reste va dans la bassine ; rectangle
  quand r = 0, donc quand c divise n.
- **Grille** : nombres de 1 à 100. Multiples de trois tables au plus, multiples communs en vert ; crible d'Ératosthène par
  2, 3, 5 et 7 (1 est barré d'office, il n'a qu'un diviseur) : il reste 25 nombres premiers. Critères par 2, 3, 4, 5, 9, 10.
- **Arbre de facteurs** : on coupe un nombre (2 à 400) par un facteur premier de 2 à 19 ; ces facteurs suffisent, car
  23² = 529 dépasse 400. Le produit des bouts reste toujours égal au nombre de départ.
- **Banc à carreler** : plateau L × l (cm), carreaux carrés de côté c. Juste quand c divise L et l ; le plus grand a pour
  côté le PGCD.
- **Gare routière** : lignes A et B toutes les a et b minutes, départ commun à 6 h. Départs communs aux multiples du PPCM.

## Valeurs de contrôle
59 = 7 × 8 + 3 ; PGCD(84 ; 36) = 12 et 21 carreaux ; 84 = 2² × 3 × 7 ; 36 = 2² × 3² ; PPCM(12 ; 18) = 36 min, soit 6 h 36.

## Limites
Oranges toutes identiques ; joints entre carreaux négligés ; cars toujours à l'heure (horaires imaginés, pas ceux d'une
vraie gare).

## Fichiers
`src/lab-engine/models/diviseurs/*`, `src/lab-engine/experiences/diviseurs-5e.ts`, `src/lab-engine/web/diviseurs/*`,
`src/lab-engine/web/kits/diviseurs.jsx` ; pièces réutilisables `web/svt3d/vehicules.jsx` et `web/figures/tableau.jsx`.
Tests : `tests/unit/labo-diviseurs.test.ts`, `tests/e2e/labo-diviseurs.spec.js`.
