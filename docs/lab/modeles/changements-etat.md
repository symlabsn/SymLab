# Modèle « changements d'état » (`changements-etat`)

Fichiers : `src/lab-engine/models/etats/modele.ts`, `moteur.ts`. Atelier : `changements-etat-4e` (PC 4e, P1).

- Grandeur de calcul : l'enthalpie massique h (J/g), nulle pour le solide au point de fusion.
  - h < 0 : solide, T = T_f + h / c_s ;
  - 0 ≤ h ≤ L_f : palier, part de liquide h / L_f ;
  - h > L_f : liquide, T = T_f + (h − L_f) / c_l ; au point d'ébullition, l'énergie reçue sert à vaporiser dm = P·dt / L_v.
- Plaque et bain froid : puissance constante de 200 W, pas de calcul de 1 s. Coupure à 110 °C ou quand il reste 35 g d'eau.
- Couvercle froid : toute la vapeur produite est recueillie sous forme liquide.
- Valeurs : eau c_s = 2,1, c_l = 4,18 J/(g·°C), L_f = 334 J/g, L_v = 2 257 J/g ; acide stéarique T_f = 69 °C, L_f = 240 J/g ; naphtalène T_f = 80 °C, L_f = 148 J/g. Les capacités thermiques des deux cires sont arrondies.
- Limites : pertes thermiques négligées, température uniforme, pression atmosphérique normale.
- Second poste : huit phénomènes (quatre physiques, quatre chimiques), chacun avec un essai de contrôle.
