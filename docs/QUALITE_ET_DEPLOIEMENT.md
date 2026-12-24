# Qualité, tests et mise en production

Ce document décrit comment une modification de SymLab arrive jusqu'aux élèves, et ce qui est
vérifié à chaque étape. Il complète [`docs/LABO_INVESTIGATION.md`](LABO_INVESTIGATION.md).

## 1. Le chemin d'une modification

| Étape | Où | Ce qui se passe |
| --- | --- | --- |
| 1. Développement | branche dédiée | Une branche par sujet, jamais de travail direct sur `main`. |
| 2. Environnement de test | Vercel, déploiement de prévisualisation | Chaque push sur une branche crée une adresse de test propre (lien affiché dans la pull request). Pas de base de données pour l'instant : aucune migration à jouer. |
| 3. Validation QA | GitHub Actions, workflow **Qualité** | Lint, tests unitaires et scientifiques, compilation, tests de bout en bout, audit et scan de sécurité (détail ci-dessous). |
| 4. Approbation humaine | pull request vers `main` | Une personne relit le code, ouvre l'adresse de test, regarde les captures d'écran du rapport Playwright et coche la liste du modèle de pull request. |
| 5. Production | Vercel, branche `main` | La fusion déclenche la version de production. Elle n'est mise en ligne qu'une fois les vérifications passées (voir § 4). |
| 6. Surveillance et retour arrière | Vercel | Suivi des erreurs et des visites ; retour instantané à la version précédente si besoin. |

La CI tourne sous Node 24, la même version que Vercel. Le site utilise React 19.2, la version
que Next.js 15.5 embarque déjà pour les pages : les tests et les outils voient donc le même React
que les élèves. Les dépendances s'installent sans `legacy-peer-deps` : un conflit de versions
fait échouer `npm ci` au lieu d'être masqué.

## 2. Les tests

| Type (cahier des charges) | Outil | Où | Commande |
| --- | --- | --- | --- |
| Unitaires | Vitest | `tests/unit/` | `npm test` |
| Validation scientifique | Vitest | `tests/science/` | `npm test` |
| Bout en bout (parcours complets) | Playwright | `tests/e2e/parcours.spec.js` | `npm run test:e2e` |
| Mobile Android et iOS | Playwright (Chrome Android, WebKit iPhone) | projets `android` et `iphone` | `npm run test:e2e` |
| Hors connexion | Playwright + service worker | `tests/e2e/hors-ligne.spec.js` | `npm run test:e2e` |
| Visuels et accessibilité | Playwright + axe | `tests/e2e/accessibilite.spec.js` | `npm run test:e2e` |
| Performance | Playwright (réseau et processeur bridés) | `tests/e2e/performance.spec.js` | `npm run test:e2e` |
| Sécurité | Playwright, `npm audit`, OWASP ZAP | `tests/e2e/securite.spec.js`, CI | voir § 3 |
| Intégration (API, base, paiement) | — | — | à créer avec les services (voir § 6) |
| Paiements en bac à sable | — | — | à créer avec la passerelle de paiement (voir § 6) |

Les tests de bout en bout s'exécutent sur la **version de production** :

```bash
npm run build
npm run test:e2e
```

Pour voir le navigateur pendant un test : `npx playwright test --headed --project=android`.
WebKit (iPhone) n'est lancé que si `CI` ou `PW_WEBKIT=1` est défini, après
`npx playwright install webkit`.

### Validation scientifique

Les modèles des paillasses virtuelles sont réunis dans
[`src/modules/lab/models.js`](../src/modules/lab/models.js), avec leurs constantes
commentées, pour qu'un spécialiste les relise sans lire l'interface. Les tests de
`tests/science/` font travailler des « élèves virtuels » : ils prennent des mesures bruitées
(générateur aléatoire à graine, donc reproductible), et l'analyse de la plateforme doit
retrouver la bonne loi (g à Dakar ≈ 9,78 m/s², loi de Hooke, loi d'Ohm, pH du bissap…), dans
au moins 95 % des essais quand c'est statistique.

### Ce que vérifient les tests visuels

Plutôt que de comparer des images pixel par pixel (fragile d'une machine à l'autre), les
tests vérifient des règles qui ne doivent jamais être enfreintes : aucun obstacle
d'accessibilité grave (WCAG 2.1 AA, thèmes clair et sombre), aucun débordement horizontal
jusqu'à 360 px de large. Une capture de chaque page est jointe au rapport Playwright
(artefacts `rapport-playwright-…` de la CI) pour la relecture humaine.

### Budgets de performance

Mesurés sur un téléphone simulé (réseau ~1,6 Mbit/s, 150 ms de latence, processeur 4 fois
plus lent) :

| Page | Affichage du contenu principal (LCP) | JavaScript compressé |
| --- | --- | --- |
| `/labo` | < 4 s (mesuré : ~1,8 s) | < 260 Ko (mesuré : ~187 Ko) |
| `/labo/pendule` | < 4 s (mesuré : ~1,3 s) | < 280 Ko (mesuré : ~206 Ko) |
| `/labo/cahier` | < 4 s (mesuré : ~1,3 s) | < 260 Ko (mesuré : ~189 Ko) |

## 3. Sécurité

- **En-têtes** envoyés avec chaque page (`next.config.mjs`) : `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` ; pas d'en-tête `X-Powered-By`.
- **Vie privée** : un test vérifie que le nom saisi par l'élève ne part dans aucune requête
  (le cahier de labo reste dans le navigateur).
- **Dépendances** : `npm audit` à chaque passage de la CI, bloquant à partir du niveau
  « critique ». Failles connues et acceptées à ce jour :
  - PostCSS embarqué par Next.js (élevée) : sert uniquement à compiler nos propres feuilles de
    style ; la correction n'existe que dans Next.js 16 (montée de version majeure à planifier) ;
  - KaTeX et ses extensions (faible) : correction dans des versions majeures, à planifier ;
  - outils de lint (`minimatch`, `@typescript-eslint`, modérées) : utilisés seulement en
    développement.
- **Scan OWASP ZAP** (passif) de la version compilée à chaque passage de la CI : le rapport est
  l'artefact `rapport-zap`. Il ne bloque pas encore ; une fois les premières alertes traitées
  (notamment l'absence de `Content-Security-Policy`), on pourra rendre certaines règles
  bloquantes avec un fichier de règles (`-c`).
- **Pas de mot de passe dans le code** : l'ancien espace « root » des statistiques et la page de
  maintenance, protégés par des mots de passe écrits dans le code envoyé au navigateur, ont été
  retirés (décembre 2026). Un accès administrateur viendra avec l'authentification côté serveur
  (module « Identity and Access Management »). Ces mots de passe restent lisibles dans l'historique
  Git du dépôt public : ils ne doivent plus servir nulle part.

## 4. Mise en production, surveillance et retour arrière (Vercel)

Réglages recommandés (à faire une fois, dans GitHub et Vercel) :

1. **GitHub → Settings → Branches → `main`** : exiger une pull request avec au moins une
   approbation, et exiger les vérifications « Vérifications et compilation », « Tests de bout
   en bout » et « Sécurité ». C'est l'**approbation humaine**.
2. **Vercel → Settings → Build and Deployment → Deployment Checks** : ajouter les mêmes
   vérifications GitHub. La version de production est construite dès la fusion, mais les
   domaines de production ne lui sont attribués qu'une fois les vérifications réussies.
   (Le bouton *Force Promote* contourne ce contrôle : à réserver aux urgences.)
3. **Publication progressive** : si l'offre Vercel du projet le permet, activer les
   *Rolling Releases* pour envoyer la nouvelle version à une petite part des visiteurs, puis
   l'étendre après contrôle.
4. **Surveillance** : Vercel Analytics est déjà intégré au site. Après chaque mise en
   production, vérifier les erreurs : `vercel logs -q level:error --since 1h`.
   Sentry (prévu au cahier des charges) pourra s'ajouter pour le suivi des erreurs côté
   navigateur.
5. **Retour arrière** : dans Vercel (*Instant Rollback*) ou en ligne de commande :

   ```bash
   vercel rollback <adresse-ou-id-de-la-version-saine>
   ```

   Après un retour arrière, Vercel n'attribue plus automatiquement les nouvelles versions à la
   production : une fois le problème corrigé, rétablir avec `vercel promote <version>`.

### Retirer immédiatement un contenu scientifique erroné

Pour une investigation du labo : passer son `status` à `'retiree'` (avec un `statusNote`
expliquant pourquoi) dans `src/modules/lab/investigations.js`, puis publier en urgence.
Elle disparaît aussitôt des listes, sa page explique qu'elle est en correction, et le travail
des élèves est conservé. Une fois corrigée : nouvelle `version`, entrée dans le `changelog`,
`status: 'publiee'`. Les élèves qui l'avaient commencée sont prévenus des corrections.

## 5. Circuit éditorial des contenus scientifiques

Chaque contenu passe par les étapes du cahier des charges, matérialisées par la pull request
(voir le modèle `.github/pull_request_template.md`) :

1. création ou modification (auteur) ;
2. relecture par l'équipe pédagogique ;
3. validation scientifique par un spécialiste (modèles, valeurs, unités, sources) ;
4. validation pédagogique par niveau scolaire (programme sénégalais, vocabulaire de la classe) ;
5. tests des résultats et de l'affichage (CI verte + relecture de l'adresse de test) ;
6. publication par un administrateur habilité (fusion dans `main`) ;
7. suivi des versions et corrections (`version` et `changelog` de chaque investigation).

**Droits d'auteur** : les textes, protocoles, illustrations et simulations du labo sont des
créations originales de SymLab (mention affichée en bas de chaque investigation et de chaque
compte rendu). Toute ressource extérieure (image, vidéo, modèle) doit avoir une licence
compatible, notée dans les `credits` de l'investigation et dans la pull request.

## 6. Ce qui viendra avec les services en ligne

Le site est aujourd'hui statique, sans base de données ni paiement. Quand ces services
arriveront (voir l'architecture modulaire), la chaîne s'enrichira :

- **tests d'intégration** des API et de la base (base de test jetable à chaque passage) ;
- **paiements en bac à sable** : paiement réussi, mais aussi notifications répétées (le même
  avis de paiement reçu deux fois ne doit créditer qu'une fois), notifications en retard ou
  dans le désordre, échecs, abandons, remboursements partiels et totaux ;
- **migrations compatibles** : toute modification de la base doit fonctionner avec la
  version en ligne et la suivante, pour permettre le retour arrière ;
- **tests de vrais appareils** (Android d'entrée de gamme, iPhone) sur une ferme d'appareils,
  ou avec Maestro si une application native voit le jour.

## 7. Dette connue

- `npx eslint .` signale 31 erreurs dans du code antérieur au labo. La CI ne lint pour
  l'instant que le labo et les tests ; à résorber progressivement, puis étendre le lint de la
  CI à tout le dépôt.
- Les textes des scènes 3D (`<Text>` de drei) téléchargent leur police depuis un CDN : hors
  connexion, ces étiquettes restent vides (la page, elle, s'affiche ; voir `tests/e2e/fumee.spec.js`).
- 33 cartes du catalogue `/simulations` mènent à « Simulation non trouvée » : la carte existe
  mais pas la fiche de la simulation. Le test de fumée tient la liste (`SANS_FICHE`) ; il échoue
  si une fiche est ajoutée sans retirer l'identifiant de la liste, ou si une nouvelle carte arrive
  sans fiche. À trancher : écrire ces fiches ou retirer les cartes.
