# Modèle « circuit électrique en courant continu » (version 1.0.0)

Code : `src/lab-engine/models/circuit/` (modele.ts, topologie.ts, solveur.ts, mesure.ts, actions.ts, moteur.ts).
Tests : `tests/unit/labo-circuit.test.ts`. Statut : **brouillon, à vérifier par un enseignant de physique-chimie**.

## Principe
Chaque valeur affichée est **calculée** à partir du montage réellement câblé par l'élève : aucune
mesure n'est écrite d'avance. Le solveur fait une analyse nodale (loi des nœuds aux bornes reliées
par les fils) : générateurs et piles en sources de Norton, conductance minimale (GMIN) pour les
nœuds isolés, itérations pour la lampe (résistance qui dépend de la tension).

## Composants et hypothèses
| Composant | Modèle | Limites |
|---|---|---|
| Générateur 0–12 V | source de tension, résistance interne 1 mΩ, limitation à 1 A | au-delà de 1 A la tension chute (mode « courant limité ») |
| Pile plate 4,5 V | E = 4,5 V, r = 1 Ω | pas d'usure |
| Conducteur ohmique | U = R·I, série E12 (10 Ω à 1 kΩ), tolérance figée par composant (anneaux) | pas d'échauffement |
| Lampe 6 V ; 0,3 A | R = 20 × (U/6)^0,45 Ω, 2 Ω à froid ; casse au-delà de 7,2 V | modèle empirique, à confronter à une lampe réelle |
| Interrupteur | ouvert : isolant ; fermé : 10 mΩ | — |
| Multimètre 2 000 points | voltmètre 10 MΩ ; ampèremètre shunt 1 Ω (mA, fusible 200 mA) ou 0,05 Ω (10 A) ; ohmmètre 1 mA d'essai | affichage tronqué au calibre, « 1 » si dépassement |

## Courant dans les fils
`courants.ts` déduit l'intensité de chaque fil des courants des appareils (loi des nœuds sur l'arbre des fils) :
les flèches de la paillasse 3D en donnent le sens conventionnel. Deux fils en double : un seul porte la flèche.

## Diagnostics pédagogiques
Court-circuit du générateur ou de la pile, ampèremètre branché en dérivation, fusible fondu,
lampe grillée, circuit ouvert, calibre dépassé, multimètre sur « Arrêt ». Chaque règle est testée.

## Valeurs de contrôle (tests)
Générateur 6 V, R1 = 100 Ω (101,3 Ω réels), ampèremètre calibre 200 mA en série, voltmètre aux
bornes de R1 : **5,94 V ; 58,7 mA ; U ÷ I ≈ 101 Ω**. À 4 V : 3,96 V ; 39,1 mA. Interrupteur ouvert : 0 mA.
