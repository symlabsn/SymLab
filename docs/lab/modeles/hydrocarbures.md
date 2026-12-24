## Ce que calcule le modèle

- **Molécules** : squelette de 1 à 6 carbones, liaison simple, double ou triple entre les deux premiers, chaîne droite ou ramifiée (méthyle sur le carbone 2). Nombre d’hydrogènes 2n + 4 − 2l (l = ordre de la liaison). Géométrie : angles de 109,5° à 111°, 120° à 123° et 180° ; longueurs C–C 0,154 nm, C=C 0,134 nm, C≡C 0,120 nm, C–H 0,109 nm. Masse molaire avec C = 12 et H = 1, densité d = M ÷ 29.
- **Combustion** : 0,01 mol de gaz par minute (0,24 L/min), air à 20 % de dioxygène, 24 L/mol. Le dioxygène disponible forme d’abord H₂O, puis CO, puis CO₂ ; le carbone restant est compté en suie. Air nécessaire : méthane 2,4 L/min, acétylène 3, propane 6, butane 7,8.
- **Cuisine** : pièce de 22,5 m³, fuite de 300 g/h, gaz rangé dans une couche de 30 cm au sol (butane, d = 2) ou au plafond (méthane, d = 0,55). La couche se vide de façon exponentielle : 6 min environ avec la bonne ouverture, 40 min avec la mauvaise pour le butane. Domaine d’inflammabilité : butane 1,8 à 8,4 %, méthane 5 à 15 %.

## Limites

- L’ordre H₂O, CO, CO₂ est une simplification : dans une flamme réelle, les produits se forment ensemble, et la flamme prend de l’air sur ses bords.
- Les teneurs en CO affichées supposent une hotte qui renouvelle 1 200 L d’air par minute.
- Les durées d’aération et le rangement du gaz en couche sont des ordres de grandeur, pas une étude de sécurité.
- L’explosion est réduite à un éclair ; ses effets réels sont rappelés dans la fiche.

## Vérifications

- `tests/unit/labo-hydrocarbures.test.ts` : formules et noms des trois familles, quatre liaisons par carbone et atomes sans recouvrement pour toutes les molécules, conservation de C, H et O dans la combustion, position du gaz dans la cuisine, protocole et défis.
