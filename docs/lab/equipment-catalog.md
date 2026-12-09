# Catalogue du matériel virtuel (SVT 6e)

Chaque entrée donne le modèle utilisé, les grandeurs, les seuils et les limites. Les valeurs
sont des ordres de grandeur courants des manuels de SVT ; celles marquées **indicatif** sont
des choix de SymLab à faire confirmer par le relecteur scientifique. Version des modèles : 0.1
(9 décembre 2026), statut `interactive_draft`.

## Microscope optique (`microscope`)

- Modèle : `src/lib/svt/microscope.js`. Composant : `src/components/svt/Microscope.jsx`.
- Oculaire ×10 ; objectifs ×4, ×10, ×40 ; grossissement = 10 × objectif (40, 100, 400).
- Champ observé : indice de champ 18 mm (valeur courante des microscopes scolaires, **indicatif**)
  divisé par le grossissement de l’objectif : 4,5 mm, 1,8 mm, 0,45 mm.
- Netteté : la profondeur de champ diminue quand le grossissement augmente (tolérance du
  curseur de mise au point 14, 7 et 2,5 unités, **indicatif**, unités arbitraires).
- Lames (générées, reproductibles) :
  - épiderme d’oignon : cellules de 200 à 400 µm de long et 50 à 80 µm de large, paroi,
    cytoplasme, noyau visible surtout après coloration au bleu de méthylène ;
  - infusion de foin (« infusoires », type paramécie) : 170 à 260 µm, quelques divisions ;
  - levures : 5 à 8 µm, quelques bourgeonnements, visibles seulement au ×40.
- Limites : pas de lumière ni de diaphragme à régler ; pas de mouvement des êtres vivants.

## Test de l’amidon sur une feuille (`experience-amidon`)

- Modèle : `amidonDansZone` dans `src/lib/svt/experiences.js`.
- Règle : une zone contient de l’amidon (bleu-noir à l’eau iodée) si elle a de la chlorophylle
  et a été éclairée assez longtemps après une mise à l’obscurité de 48 heures. Sans mise à
  l’obscurité, l’amidon déjà présent colore aussi la zone cachée : c’est la raison de cette étape.
- Seuil d’éclairage : 4 heures (**indicatif** ; les manuels parlent de « plusieurs heures »).
- Sécurité (fiche) : décoloration dans l’alcool chauffé au bain-marie, jamais sur une flamme ;
  eau iodée irritante, ne pas la goûter.
- Limites : pas de quantité d’amidon, pas d’effet de l’intensité lumineuse.

## Germination (`germination`)

- Modèle : `stadeGermination`, `germe`, `couleurPlantule`, `differences` dans
  `src/lib/svt/experiences.js`. Graines de niébé sur coton.
- Règles : sans eau la graine reste sèche ; sans air (graines sous l’eau bouillie couverte
  d’huile) ou au froid (4 °C), elle gonfle mais ne germe pas ; la lumière n’est pas nécessaire
  à la germination du niébé, mais à l’obscurité la plantule est jaune pâle (étiolée).
- Étapes, jours **indicatifs** à environ 25 °C : radicule vers le 2e jour, tigelle vers le 4e,
  premières feuilles vers le 6e.
- Limites : certaines graines ont besoin de lumière ou d’obscurité pour germer ; le modèle ne
  vaut que pour le niébé et les graines semblables.

## Activités sans matériel

- `tri-categories` : classer des éléments dans des catégories ; vérification et explications.
- `ordre-etapes` : remettre des étapes ou un cycle dans l’ordre ; solution seulement après un essai.
- `cle-determination` : suivre une clé dichotomique (questions oui ou non) jusqu’à un groupe.
  La clé de démonstration classe les vertébrés par le revêtement du corps ; elle ne marche que
  pour les animaux pour lesquels elle a été écrite (le silure, poisson sans écailles, en sort).
- Modèle : `src/lib/svt/activites.js` (mélange reproductible, vérification, parcours de clé).
