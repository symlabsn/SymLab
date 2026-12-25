# Tableau de progression de SymLab V2

Mis à jour à chaque lot. Légende : ✅ terminé · 🔄 en cours · ⏳ prévu · ⛔ bloqué ·
➖ sans objet (matière non enseignée à ce niveau, selon le programme vérifié).

« Terminé » veut dire : construit, testé automatiquement et vérifié sur le site local.
Aucun contenu n'est « publié » au sens du circuit éditorial : la relecture scientifique
et pédagogique par une personne habilitée reste à faire (voir
`docs/curriculum/validation-log.md`).

## Lots

| Lot | Contenu | Statut | Notes |
|---|---|---|---|
| 0 | Reprise de l'état, lancement local, tableau de suivi | ✅ | voir `STARTING-STATE.md` et `LOCAL-DEV.md` |
| 1 | Cadre global : design system, navigation, accueil, responsive, espaces, permissions, états | ✅ | reste sombre : `/programming` (refait au lot 12) et les panneaux de `/simulations/[id]` (moteur de labo) |
| 2 | Bibliothèque et modèle de contenu, recherche, pages de chapitre, registre des sources, matrice de couverture | ✅ | gabarit en 14 parties ; premier chapitre (6e Maths A1) en brouillon interactif ; matrice générée par test |
| 3 | Collège 6e | ✅ | Maths : 19 chapitres, 11 visualisations ; PC : pas de programme, 6 simulations rattachées ailleurs ; SVT : 12 leçons, matériel virtuel (microscope, amidon, germination), fiches à remplir et imprimer |
| 4 | Collège 5e | ✅ | Maths : 15 chapitres, 3 nouvelles visualisations et 4 scènes de la planche ; PC : pas de programme ; SVT : 12 leçons avec fiches, 4 paillasses (dioxyde de carbone, sol, roches, aliments) |
| 5 | Collège 4e | ✅ | Un atelier 3D par chapitre : maths 14, PC 12 (premier niveau avec un programme de sciences physiques), SVT 13 leçons avec fiches |
| 6 | Collège 3e | 🔄 | Un atelier 3D par chapitre : maths 13, PC 11, SVT 14 leçons sur 15 avec fiches. Reste la leçon L3 de SVT (respiration chez l'espèce humaine) |
| 7 | Lycée Seconde S | ✅ | Cours, exemples, exercices corrigés et quiz des 46 chapitres : maths 11, PC 25, SVT 10. Simulations reportées (décision du 25 décembre 2026) |
| 8 | Lycée Première S1 | ✅ | Même modèle, sans simulation : maths 14, PC 21, SVT 12 leçons |
| 9 | Lycée Première S2 | ✅ | Même modèle, sans simulation : maths 14, PC 21, SVT 28 leçons |
| 10 | Lycée Terminale S1 | ⏳ | Reporté par le porteur du projet (25 décembre 2026) |
| 11 | Lycée Terminale S2 | ⏳ | Reporté par le porteur du projet (25 décembre 2026) |
| 12 | Atelier Python/SymPy | ⏳ | |
| 13 | Espaces et fonctions transversales | ⏳ | |
| 14 | Vérification globale locale et rapport final | ⏳ | |

## Classes et matières

| Classe | Mathématiques | Physique-Chimie | SVT |
|---|---|---|---|
| 6e | ✅ 19/19 (brouillons non relus) | ➖ à confirmer (6 simulations rattachées ailleurs) | ✅ 12/12 avec fiches (brouillons non relus) |
| 5e | ✅ 15/15 (brouillons non relus) | ➖ à confirmer | ✅ 12/12 avec fiches (brouillons non relus) |
| 4e | ✅ 14/14 | ✅ 12/12 avec fiches | ✅ 13/13 avec fiches |
| 3e | ✅ 13/13 | ✅ 11/11 avec fiches | 🔄 14/15 avec fiches (reste L3) |
| Seconde S | ✅ 11/11 (non relus) | ✅ 25/25 (non relus) | ✅ 10/10 (non relus) |
| Première S1 | ✅ 14/14 (non relus) | ✅ 21/21 (non relus) | ✅ 12/12 (non relus) |
| Première S2 | ✅ 14/14 (non relus) | ✅ 21/21 (non relus) | ✅ 28/28 (non relus) |
| Terminale S1 | ⏳ | ⏳ | ⏳ |
| Terminale S2 | ⏳ | ⏳ | ⏳ |

## Bloqué ou en attente d'une personne

| Sujet | Ce qu'il faut | Qui |
|---|---|---|
| Relecture scientifique et pédagogique des contenus | Une relecture par un enseignant ou un inspecteur de la matière | équipe pédagogique |
| Licence des fascicules ADEM | Confirmer la licence (CC BY 4.0 annoncée en 2026, absente des PDF fournis) ; en attendant, contenus originaux seulement (`docs/curriculum/source-register.md`) | porteur du projet |
| Programmes officiels de Seconde et de Première | Les textes officiels (voir `docs/PROGRAMMES_SENEGAL.md`, section 2) | porteur du projet |
| Protection de la branche `main` sur GitHub | Réglage du dépôt | porteur du projet |
| Aperçu en ligne du travail local | Exception accordée le 9 décembre 2026 à 11 h 15 : branche `claude/symlab-v2-apercu-17968149847003` poussée pour un aperçu Vercel (production inchangée). Toute autre mise en ligne attend la question finale | porteur du projet |
| Labos 3D de 6e retirés en décembre 2026 (commit `2c5d4e7`) | Non restaurés : le matériel virtuel testé du lot 3 couvre ces leçons ; à reconsidérer après relecture scientifique | équipe pédagogique |
