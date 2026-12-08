# Labos 3D en temps réel — parcours par niveau

Refonte UX/UI menée niveau par niveau, en commençant par la **6e** (collège).
Principe : l'élève règle un paramètre et voit **immédiatement** la scène 3D, les
mesures et ses missions changer. Mobile d'abord : un téléphone Android d'entrée de
gamme est l'appareil de référence.

## Où se trouve quoi

| Élément | Emplacement |
| --- | --- |
| Hub 6e (maths / SVT, chapitres du programme) | `src/app/college/6e/` → `/college/6e` |
| Page d'un labo | `src/app/college/6e/[sim]/` → `/college/6e/<id>` |
| Coque commune (en-tête, scène, onglets Réglages / Missions / Retenir) | `src/components/sim3d/Sim3DShell.js` |
| Commandes tactiles (curseur, choix, interrupteur, pastille de mesure) | `src/components/sim3d/Controls.js` |
| Scène 3D légère (react-three-fiber) | `src/components/sim3d/Stage3D.js` |
| Scènes et labos | `src/components/sim3d/scenes/*`, `src/components/sim3d/*.js` |
| Styles (jetons de `theme.css`, clair et sombre) | `src/components/sim3d/sim3d.css`, `src/app/college/college.css` |
| Modèles scientifiques, fiches, missions | `src/modules/simulations/` (`modeles/*.js`, `catalogue6e.js`) |
| Tests | `tests/unit/simulations-6e.test.js`, `tests/e2e/college-6e.spec.js` |

## Les labos de 6e

| Labo | Chapitres | Ce qui change en direct |
| --- | --- | --- |
| Solides de l'espace | maths-6e G7, G6 | Cube, pavé, cylindre : dimensions, patron qui se déplie, volume, aires, faces/arêtes/sommets |
| Repérage sur la sphère | maths-6e G8 | Latitude, longitude, parallèle et méridien du point, arcs des angles, distance à Dakar |
| La cellule en 3D | svt-6e L7 | Cellule animale/végétale en coupe, éléments à toucher, division animée, 2ⁿ cellules |
| La plante fabrique sa matière | svt-6e L4 | Lumière, CO₂, eau, chlorophylle → facteur limitant, bulles d'O₂, amidon, test à l'eau iodée |

Les autres simulations de 6e déjà présentes sont rattachées à leur chapitre dans le
hub (tous les chapitres de SVT 6e en ont une ; c'est vérifié par un test). La
physique-chimie n'apparaît pas en 6e : elle commence en 4e.

## Règles de conception

- **Modèle séparé de la scène.** Tout calcul (volume, coordonnées, facteur limitant,
  étapes de la division) est une fonction pure du module `simulations`, recalculée
  indépendamment dans les tests. La scène ne fait qu'afficher.
- **Missions vérifiées en direct.** Chaque mission est une fonction de l'état des
  réglages ; elle doit être réalisable avec les pas et bornes des curseurs (testé)
  et ne pas être réussie au départ. Les réussites restent sur l'appareil.
- **Mobile d'abord.** Scène collée en haut (≈ la moitié de l'écran), onglets collés
  dessous, cibles tactiles de 44 px au moins, pas de débordement horizontal (testé).
  Sur ordinateur : scène à gauche, panneau à droite. La barre du site est masquée
  dans un labo, qui a son propre bouton retour.
- **Léger et hors connexion.** Densité de pixels plafonnée, pas d'ombres, aucune
  texture ni image téléchargée ; une scène statique ne se redessine que si quelque
  chose change. Chaque labo est chargé à part. Sans WebGL, la page affiche un
  message et les réglages, mesures et missions restent utilisables.
- **Accessibilité.** Curseurs natifs étiquetés (`aria-valuetext` lisible), onglets
  ARIA, chaque élément à toucher dans la scène est aussi proposé en liste.

## Ajouter un labo (5e, 4e, 3e…)

1. Écrire le modèle dans `src/modules/simulations/modeles/` et ses tests.
2. Ajouter la fiche (id, `refs` vers le référentiel, `version`, `status`, missions)
   au catalogue du niveau ; `ficheProblems` doit renvoyer une liste vide.
3. Écrire la scène (`scenes/`) et le labo (réglages, mesures, « Retenir ») avec
   `Sim3DShell`, puis l'enregistrer dans `Labo3D.js`.
4. Ajouter un parcours de bout en bout dans `tests/e2e/`.

## Correctifs de site faits au passage

- Titres illisibles sur les pages sombres : la couleur par défaut des titres de
  `theme.css` est passée dans `@layer base`, une classe utilitaire (`text-white`…)
  l'emporte désormais.
- Toutes les simulations de `/simulations/<id>` plantaient hors connexion : la scène
  commune téléchargeait une image HDR (`<Environment preset>`). Remplacée par un
  éclairage local.
