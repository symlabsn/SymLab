# Modèle « travail-puissance » (1.0.0)

Atelier « Le sel, la charrette et le puits » (`travail-puissance-3e`, PC 3e, chapitre P4).

## Ce que calcule le modèle
- g arrondi à 10 N/kg.
- Wagonnet de 200 kg lancé à 2 m/s, sans frottement, soumis à une force constante faisant un angle de 0, 60, 90 ou 180° avec le déplacement. W = F l cos a ; vitesse d’arrivée par le théorème de l’énergie cinétique ; durée du mouvement uniformément varié ; arrêt avant la fin si le travail résistant atteint 400 J.
- Charrette de 200 kg chargée de 0 à 1 000 kg, à vitesse constante : F = c m g avec c = 0,02 (goudron), 0,04 (latérite), 0,15 (sable) ; W = F l ; P = F v. Essai refusé au-delà de 900 N ou de 1 500 W.
- Puits de 5 à 30 m, 5 à 40 kg d’eau, vitesse de 0,2 à 2 m/s : F = m g, W = F h, P = F v. Montée refusée au-delà de 120 W (à la main), 800 W (treuil), 3 000 W (pompe).

## Limites
Coefficients de roulement et puissances : ordres de grandeur. Pas de démarrage ni d’arrêt pour la charrette et le seau. Profondeur dessinée à l’échelle 0,13 ; film des longs trajets accéléré, l’afficheur donne les valeurs du modèle.

## Vérifications
`tests/unit/labo-travail.test.ts` : égalité entre travail et variation d’énergie cinétique, distance d’arrêt, W = F l et P = W / t, limites, protocole joué en entier, défis.
