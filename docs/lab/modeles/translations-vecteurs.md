# Modèle « translations et vecteurs » (translations-vecteurs 1.0.0)

Atelier : `translations-vecteurs-4e` (Maths 4e, G5). Statut : brouillon.

- Repère au sol en mètres, points au pas de 0,5 m. Conteneur de 20 pieds : 6,06 m sur 2,44 m (dimensions extérieures ISO usuelles).
- Portique : le conteneur est translaté du vecteur AB ; cible à 10 m (8 vers la droite, 6 vers le fond). Retour : vecteur opposé.
- Image d'un triangle : EE', FF', GG' et AB égaux.
- Chariot : AB puis BC donne AC pour toute position de B ; B au milieu quand AB et BC sont égaux.
- Six flèches, dont deux égales à AB ; les autres diffèrent par le sens, la longueur ou la direction.
- Pirogue : déplacement du moteur plus déplacement du courant (constant), règle du parallélogramme.

Limites : montée et descente du conteneur sans effet sur le vecteur, courant uniforme.

Fichiers : `src/lab-engine/models/translation/*`, `src/lab-engine/web/translation/*`, `src/lab-engine/web/kits/translation.jsx`, `src/lab-engine/experiences/translation-4e.ts`. Tests : `tests/unit/labo-translation.test.ts`, `tests/e2e/labo-4e.spec.js`.
