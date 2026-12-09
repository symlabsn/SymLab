# État de départ de SymLab V2 (reprise du 9 décembre 2026)

Synthèse de reprise demandée par le prompt maître « SymLab V2, développement local
continu » (section 2). L'audit complet a déjà été fait : ce document ne le refait pas,
il note ce qui a changé depuis et ce qui reste ouvert.

## 1. Dépôt et environnement

| Élément | État constaté le 9 décembre 2026 vers 02 h (heure de Dakar) |
|---|---|
| Dépôt | `symlabsn/SymLab`, public, licence GPL-3.0 |
| Commit de départ | `8b6a998` sur `main` : « Interface claire en bleu scientifique » (PR #6), en production depuis le 9 décembre 2026 à 01 h 47 |
| Branche de travail locale | `claude/project-thread-au10cc`, replacée sur `origin/main`. Son ancien sommet `befac82` avait exactement le même contenu (vérifié par `git diff`, vide) : rien n'a été perdu, et `befac82` reste sur GitHub |
| Modifications locales | aucune au départ (`git status` propre), aucun stash |
| Pile | Next.js 15.5.29 (App Router), React 19.2, Tailwind 4, three.js r181 avec React Three Fiber 9 et drei 10, KaTeX, lucide-react |
| Gestionnaire de paquets | npm (`package-lock.json`) ; Node 22 dans l'environnement de travail, Node 24 sur Vercel |
| Données | aucun serveur ni base de données : la progression de l'élève est dans le navigateur (`localStorage`) |
| Tests | `npx vitest run` : 17 fichiers, 381 tests, tous verts au départ. Playwright : parcours de fumée sur 3 profils d'appareil |

## 2. Documents d'audit et de référence consultés

- Rapport d'audit de la phase 0 (8 décembre 2026), document Claude :
  https://claude.ai/artifact/6LMSGJ25qxjC45rSVaCHb6 (validé par le porteur du projet le
  8 décembre à 14 h 43).
- `docs/ARCHITECTURE.md`, `docs/PROGRAMMES_SENEGAL.md`, `docs/QUALITE_ET_DEPLOIEMENT.md`,
  `docs/EXERCICES.md`, `docs/LABO_INVESTIGATION.md`.
- Références visuelles copiées dans `docs/design/reference/` :
  `symlab-homepage-concept.png` (1536 × 1024) et `symlab-site-map.png` (2000 × 3300).
  Ce sont des images générées : elles orientent le design, mais leurs textes ne font
  pas foi.
- Fascicules fournis le 9 décembre 2026 : « Fascicule Mathématiques 6ème v10.17 » et
  « Fascicule Sciences de la vie et de la Terre 6ème v10.17 » (projet ADEM Dakar).
  Voir `docs/curriculum/source-register.md`.

## 3. Points de l'audit : ce qui est corrigé, ce qui reste

| Constat de l'audit | État au 9 décembre | Preuve |
|---|---|---|
| Pages `/simulations/<id>` en « Application error » si l'image HDR distante ne charge pas | Corrigé (PR #4 puis #5) | `Environment preset` absent de `src/components/Simulation3D.js` ; test de fumée Playwright de chaque simulation |
| Deux mots de passe d'administration dans le code client | Retirés du code (PR #5) ; ils restent dans l'historique public : à considérer comme compromis | `tests/unit/secrets.test.js` |
| Zoom bloqué sur mobile | Corrigé | `src/app/layout.js`, `viewport` sans `maximumScale` |
| Fenêtre d'identification obligatoire à l'ouverture | Retirée (PR #6) | composants `Analytics` supprimés |
| Branche `main` sans protection | **Toujours ouvert** | API GitHub : « Branch not protected » (404) le 9 décembre |
| Pas de page de confidentialité | **Toujours ouvert** | aucune route de confidentialité ou de mentions légales |
| `npx eslint .` : 31 erreurs (la CI ne vérifie qu'une partie du code) | Non revérifié | à refaire au lot 14 |
| Poids JavaScript initial élevé (`/simulations/[id]` 744 ko) | Non revérifié | à mesurer au lot 14 |
| Variable Vercel `BLOB_READ_WRITE_TOKEN` inutilisée | Non vérifiable sans toucher à Vercel (interdit avant l'accord final) | — |
| Pages encore en thème sombre | **Ouvert** : `/simulations`, `/simulations/[id]`, `/exams`, `/programming`, `/about`, `/labo` | `data-theme="dark"` dans ces pages |

## 4. Contenus et programmes : premiers constats

- Le référentiel des programmes existe déjà (`src/modules/academic/referentiel/`) avec ses
  sources et un niveau de confiance (`officiel` ou `a-verifier`). Il ne faut pas en créer
  un deuxième.
- **Écart trouvé** : le programme `maths-6e` du référentiel compte 18 chapitres, alors que
  le sommaire du fascicule de mathématiques 6e v10.17 en compte 19. Le chapitre
  « Angles » (page 58 du fascicule) manque entre « Symétrie orthogonale » et
  « Polygones ». Le cours SymLab de 6e (`src/app/courses/data/math6e.js`) a bien ses
  19 chapitres. Correction prévue au lot 2.
- Le référentiel dit que les fascicules ADEM sont sous licence CC BY 4.0. Les deux PDF
  fournis ne contiennent aucune licence : ils portent « Fascicule GRATUIT offert par le
  projet ADEM Dakar, financé par l'AFD » et « INTERDIT A LA VENTE ». Le portail SENPROF
  n'est pas joignable depuis l'environnement de travail. La licence est donc notée
  « à vérifier » : SymLab ne recopie pas ces fascicules et écrit des contenus originaux.
- Les cours existants (6e à Terminale) n'ont jamais eu de relecture scientifique ou
  pédagogique formelle : leur statut honnête est « brouillon de contenu ».
- La physique-chimie n'est pas enseignée en 6e ni en 5e selon le référentiel (programme
  de sciences physiques d'août 2008, de la 4e à la Terminale). À confirmer par un
  enseignant, sans créer de cours artificiel.

## 5. Contraintes de travail

- Aucun push, aucun déploiement, aucune variable de production modifiée avant l'accord
  final explicite du porteur du projet (prompt maître, section 4).
- Les commits restent locaux. Comme l'environnement de travail est éphémère, une copie
  du travail (paquet git) est déposée dans les fichiers du projet, sans rien pousser.
- L'adresse `http://localhost:3000` tourne dans l'environnement de travail, pas sur
  l'ordinateur du porteur du projet : il suit l'avancement par des captures d'écran
  après chaque lot (voir `LOCAL-DEV.md`).
