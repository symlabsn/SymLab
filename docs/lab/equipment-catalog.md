# Catalogue du matériel virtuel (SVT 6e et 5e)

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

## Dioxyde de carbone de la respiration (`test-co2`, SVT 5e)

- Modèle : `MONTAGES_RESPIRATION`, `avancement`, `etatReactif` dans `src/lib/svt/respiration.js`.
- Teneurs moyennes de l’air (manuels) : inspiré 21 % de dioxygène et 0,04 % de dioxyde de
  carbone ; expiré environ 16 % et 4 %.
- Règle : à débit égal, la durée avant le trouble de l’eau de chaux est inversement
  proportionnelle à la teneur en dioxyde de carbone. Air expiré : 30 s **indicatif** ; air de la
  salle : 100 fois plus (50 min). Bocal de criquets : 1 h **indicatif** ; poisson et BBT : 30 min
  **indicatif**. Les témoins (sans animal) ne changent jamais.
- États : eau de chaux limpide, légèrement troublée (à mi-parcours), troublée (précipité blanc
  de calcaire) ; BBT bleu-vert, vert, jaune (eau acidifiée par le dioxyde de carbone).
- Limites : les durées dépendent du débit, du nombre et de la taille des animaux et du volume
  de réactif ; le modèle ne mesure pas le dioxygène consommé.

## Sol : sédimentation et perméabilité (`sol-labo`, SVT 5e)

- Modèle : `vitesseStokes`, `tempsDeDepot`, `sedimentation`, `volumeRecueilli` dans
  `src/lib/svt/sol.js`.
- Sédimentation : loi de Stokes, v = (ρgrain − ρeau) g d² / (18 η), avec ρgrain = 2 650 kg/m³,
  ρeau = 1 000 kg/m³, η = 1,0 × 10⁻³ Pa·s (eau vers 20 °C), chute de 10 cm. Diamètres
  représentatifs : graviers 4 mm (dépôt en moins d’une seconde, Stokes ne s’applique pas),
  sables 0,2 mm (environ 3 s), limons 10 µm (environ 19 min), argiles 1 µm (environ 31 h).
  Les débris végétaux flottent.
- Compositions des trois sols : **exemples** (pas des analyses), en % de la masse.
- Perméabilité : 100 mL d’eau sur 100 g de sol sec ; V(t) = (100 − retenue) × (1 − e^(−t/τ)).
  Sable : retenue 20 mL, τ = 0,5 min ; terre de jardin : 45 mL, 4 min ; argile : 60 mL, 40 min.
  Valeurs **indicatives** choisies pour respecter le classement observé en classe.
- Limites : grains supposés sphériques et isolés (pas de floculation des argiles) ; la
  perméabilité réelle dépend du tassement et de l’humidité de départ.

## Roches sédimentaires et grains de sable (`roches-labo`, SVT 5e)

- Modèle : `ROCHES`, `resultatTest`, `TYPES_GRAINS`, `typeDeGrains` dans `src/lib/svt/roches.js`.
- Tests : acide chlorhydrique dilué (effervescence = dioxyde de carbone dégagé par le calcaire :
  vive pour le calcaire et la craie, faible pour la marne, aucune pour le grès à ciment
  siliceux, l’argile et le sel gemme) ; pointe en acier (raye les roches tendres, pas les grains
  de quartz du grès) ; goutte d’eau (le sel se dissout, l’argile devient plastique, la craie et
  le grès sont poreux) ; loupe (fossiles, grains soudés, cristaux cubiques, pâte fine).
- Grains de sable : non usés (peu transportés), émoussés-luisants (roulés par l’eau),
  ronds-mats (transportés par le vent).
- Limites : un même nom de roche recouvre des échantillons variés (un grès à ciment calcaire
  fait effervescence) ; le relecteur doit vérifier les échantillons réels de la classe.

## Aliments : tests et valeur énergétique (`aliments-labo`, SVT 5e)

- Modèle : `ALIMENTS`, `REACTIFS`, `testPositif`, `valeurEnergetique` dans `src/lib/svt/aliments.js`.
- Tests : eau iodée (amidon, bleu-noir) ; liqueur de Fehling chauffée (sucres réducteurs comme
  le glucose et le lactose, précipité rouge brique) ; papier (lipides, tache translucide après
  séchage) ; biuret (protides, violet) ; nitrate d’argent (chlorures, précipité blanc qui
  noircit à la lumière). Échantillons : eau distillée (témoin), lait entier, huile d’arachide,
  glucose, amidon, sel de cuisine. Le sucre de table (saccharose) n’est pas proposé, car il ne
  réagit pas avec la liqueur de Fehling.
- Énergie : 17 kJ par gramme de glucides ou de protides, 38 kJ par gramme de lipides ;
  1 kcal = 4,18 kJ. Les masses du repas de départ sont des **exemples** à remplacer par celles
  des étiquettes.
- Sécurité (fiche) : liqueur de Fehling, biuret et nitrate d’argent sont corrosifs ou
  tachants ; manipulation avec le professeur, lunettes et gants.

## Activités sans matériel

- `tri-categories` : classer des éléments dans des catégories ; vérification et explications.
- `ordre-etapes` : remettre des étapes ou un cycle dans l’ordre ; solution seulement après un essai.
- `cle-determination` : suivre une clé dichotomique (questions oui ou non) jusqu’à un groupe.
  La clé de démonstration classe les vertébrés par le revêtement du corps ; elle ne marche que
  pour les animaux pour lesquels elle a été écrite (le silure, poisson sans écailles, en sort).
- Modèle : `src/lib/svt/activites.js` (mélange reproductible, vérification, parcours de clé).
