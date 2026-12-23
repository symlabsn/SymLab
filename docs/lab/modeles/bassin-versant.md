# Modèle « bassin versant » (bassin-versant 1.0.0)

Atelier : `bassin-versant-5e` (SVT 5e, L2). Statut : brouillon.

Une rivière inventée de 20 km. L'eau avance à vitesse constante : 1 km/h en saison sèche, 2 km/h sous la pluie. À une station située à `d` km en aval d'une source, on lit ce que la source rejetait il y a `d / vitesse` heures : le front de pollution descend, et l'eau polluée continue de couler après l'arrêt d'un rejet.

Valeur = eau propre + somme des apports × rejet (0 arrêté, 1 sans protection) × atténuation. La moitié des microbes disparaît tous les 5 km, le déficit en dioxygène se réduit de moitié tous les 8 km ; nitrates, plomb et plastiques ne diminuent pas.

| Source (km) | Apport en saison sèche | Apport sous la pluie | Protection : part qui passe encore |
|---|---|---|---|
| Engrais au champ (3) | nitrates +8 mg/L | nitrates +66 mg/L | bande de roseaux : 25 % |
| Eaux usées du quartier (7) | microbes +40 000 /100 mL, dioxygène −4,6 mg/L, nitrates +16, plastiques +2 | +16 000, −1,8, +6, +4 | station d'épuration : 2 % |
| Atelier de batteries (9) | plomb +60 µg/L, dioxygène −1 ; fumées +45 | plomb +24 ; fumées +45 | bassin et filtre : 10 % |
| Dépôt sauvage (13) | plastiques +4 ; fumées +30 | plastiques +26, plomb +6 ; fumées +30 | collecte et tri : 0 % |

Lagune (km 20) : les écarts sont multipliés par 0,7 (nitrates, dioxygène), 0,4 (microbes), 0,6 (plomb), 1,4 (plastiques, qui s'accumulent).

Limites affichées : nitrates 50 mg/L et plomb 10 µg/L pour l'eau de boisson ; 1 000 *E. coli* pour 100 mL pour la baignade ; dioxygène 5 mg/L pour les poissons ; 5 déchets pour 100 m de berge et fumées 40 sur 100 : repères de l'exercice.

Témoins : eaux usées seules, saison sèche, 23 000 microbes et 4,2 mg/L de dioxygène au pont à partir de 4 h ; lagune atteinte en 13 h, 2 700 microbes ; champ seul sous la pluie, 70 mg/L de nitrates au puisage après 1 h.

Limites du modèle : concentrations plausibles mais inventées ; mélange immédiat ; pas de dépôt dans la vase ni de passage dans les chaînes alimentaires ; la boîte de Petri se lit sans attendre les 24 heures d'étuve. Les points colorés sont des traceurs pédagogiques, annoncés comme tels.

Fichiers : `src/lab-engine/models/bassin/*`, `src/lab-engine/experiences/bassin-5e.ts`, `src/lab-engine/web/bassin/*`, `src/lab-engine/web/kits/bassin.jsx`. Tests : `tests/unit/labo-bassin.test.ts`, `tests/e2e/labo-bassin.spec.js`.
