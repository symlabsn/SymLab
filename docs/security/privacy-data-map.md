# Carte des données personnelles

État du code au 9 décembre 2026. SymLab s'adresse à des mineurs : minimiser, garder sur
l'appareil tant qu'il n'y a pas de comptes, et ne tirer aucune conclusion juridique sans
juriste (formalités auprès de la Commission de protection des données personnelles, la
CDP, à faire avant l'ouverture des comptes).

## 1. Données gardées dans le navigateur (localStorage)

| Clé | Écrite par | Contenu | Personnelle ? |
|---|---|---|---|
| `symlab-labo-v1` | `src/components/labo/useLabStore.js` | prénom et classe si l'élève les écrit ; enquêtes, mesures, comptes rendus ; travaux des années précédentes | oui (prénom, travaux) |
| `symlab-college-v1` | `src/components/college/CollegeModule.jsx` | points, badges, chapitres terminés, simulations ouvertes | travaux de l'élève |
| `symlab_gamification` | `src/components/Gamification.jsx` | points et badges des défis | travaux de l'élève |
| `symlab-bibliotheque-v1` | `src/components/chapitre/useProgressionChapitre.js` | pour chaque chapitre V2 : date d'ouverture, exercices réussis, meilleur score au quiz, chapitre terminé ; réponses écrites dans la fiche d'activité (`fiche.champs`), réponses attendues consultées (`fiche.vus`), indices ouverts (`fiche.indices`) | travaux de l'élève ; oui si l'élève écrit des informations personnelles dans une réponse libre |
| `notes_<simulation>` | `src/app/simulations/[id]/page.js` | notes libres de l'élève | oui si l'élève y écrit des informations personnelles |
| `symlab_user_data` | ancienne fenêtre d'accueil (retirée en décembre 2026) ; lue par `useLabStore` | prénom, nom, classe | oui ; n'est plus écrite |

Les fiches d'activité imprimées portent une ligne « Nom et prénom, classe, date » à remplir à la
main sur le papier : ce n'est pas un champ du site, rien n'est enregistré.

Rien de tout cela n'est envoyé à un serveur SymLab. Effacement : bouton de la page
`/confidentialite` (`src/app/confidentialite/EffacerDonnees.jsx`), qui supprime les clés
`symlab-*`, `symlab_*` et `notes_*`.

## 2. Données envoyées à des tiers

| Service | Données | Base documentaire |
|---|---|---|
| Vercel (hébergement) | journaux techniques des requêtes (adresse IP, page, navigateur) | contrat d'hébergement Vercel ; région d'hébergement à vérifier |
| Vercel Web Analytics | pages vues, sans cookie, empreinte quotidienne, chiffres agrégés | https://vercel.com/docs/analytics/privacy-policy |

Aucune police, aucun script ni aucune image n'est chargé depuis un autre domaine pour
l'interface (polices auto-hébergées). Exception connue : la police des textes 3D (troika,
cdn.jsdelivr.net) dans certaines simulations ; à auto-héberger.

## 3. Quand les comptes existeront (à concevoir)

- Collecter le minimum : prénom ou pseudonyme, classe, établissement si l'élève passe par
  lui ; pas de date de naissance complète si l'âge suffit.
- Contrôler les droits côté serveur (`docs/product/role-matrices.md`), isoler les données
  de chaque établissement.
- Journaliser les accès sensibles (résultats, comptes rendus).
- Fixer les durées de conservation et l'effacement à la fin de la scolarité.
- Faire valider par un juriste : consentement des parents, formalités auprès de la CDP,
  hébergement hors du Sénégal.
