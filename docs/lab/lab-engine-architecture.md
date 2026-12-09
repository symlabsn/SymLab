# Laboratoire virtuel : architecture (lot 3, SVT 6e)

Ce document décrit comment le matériel et les activités du laboratoire sont construits, pour
que chaque nouvelle classe (5e, 4e, …) suive le même chemin. Statut : brouillon technique,
modèles non relus par un enseignant.

## Les couches

| Couche | Où | Rôle | Testée par |
| --- | --- | --- | --- |
| Modèle | `src/lib/svt/*.js` | Règles et ordres de grandeur, sans affichage : `microscope.js`, `experiences.js`, `activites.js` | `tests/unit/svt-activites.test.js` |
| Matériel ou activité | `src/components/svt/*.jsx` | Interface manipulable (souris, doigt, clavier) qui appelle le modèle | e2e : `tests/e2e/fumee.spec.js`, `tests/e2e/chapitre.spec.js` |
| Registre | `src/components/svt/registre-svt.js` | `WIDGETS_SVT` (chargement à la demande) et `DEMOS_SVT` (démonstration) ; fusionné dans `src/components/maths/registre.js` | `tests/unit/chapitres.test.js` |
| Contenu | `src/contenus/svt-6e/L*.js` | Le chapitre place le matériel dans « Schémas et visualisations » ou dans l’activité ; il porte la fiche | `problemesContenu` dans `src/modules/content/chapitre.js` |
| Fiche | `src/components/chapitre/FicheEleve.jsx`, route `/bibliotheque/[classe]/[matiere]/[chapitre]/fiche` | Fiche à remplir, réponses gardées sur l’appareil, impression A4 ou PDF | e2e et `problemesFiche` |
| Démonstration | `/laboratoire/activites/[id]` | Le matériel seul, et la liste des chapitres qui l’utilisent | e2e |

## Règles (prompt maître, section 10)

- Un matériel a des propriétés, des actions, des états et des résultats calculés par un modèle
  documenté et testé. Une animation passive ou un GIF ne compte pas comme une expérience.
- L’élève agit : il choisit, règle, déplace, compare. Le résultat dépend de ce qu’il a fait,
  y compris quand il se trompe (une feuille non mise à l’obscurité donne un « faux positif »,
  deux pots qui diffèrent par deux facteurs ne permettent pas de conclure).
- Aides graduées : indices un par un, réponse attendue seulement après un essai écrit.
- Chaque composant expose `data-pret` après l’hydratation (les tests l’attendent), se manipule
  au clavier et a une description textuelle (`aria-label`, zones `aria-live`).
- Les nombres affichés suivent l’écriture française (`ecrireFr`).
- Ordres de grandeur et seuils marqués « indicatifs » dans `equipment-catalog.md` : le
  relecteur scientifique les confirme ou les corrige avant toute publication.

## Ajouter un matériel

1. Écrire le modèle dans `src/lib/<discipline>/` et ses tests (cas normal, cas limites,
   erreurs de manipulation).
2. Écrire le composant dans `src/components/<discipline>/` (états, actions, `data-pret`,
   clavier, styles dans `svt.css` avec les jetons du thème).
3. L’inscrire dans le registre avec une démonstration (titre, description, consigne, props).
4. Le décrire dans `equipment-catalog.md` (modèle, grandeurs, seuils, limites).
5. L’utiliser dans un chapitre et sa fiche ; ajouter la page de démonstration aux routes du
   test de fumée.

## Statut

Tout le matériel de ce lot est au statut `interactive_draft`. Aucun modèle n’est marqué
`scientific_review` ou `published` sans relecture humaine réelle.
