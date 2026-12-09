# Lancer SymLab en local

## Adresse et commande

| Élément | Valeur |
|---|---|
| URL locale | http://localhost:3000 |
| Commande | `npm run dev -- -p 3000` (soit `next dev -p 3000`, rechargement à chaud actif) |
| Journal du serveur (environnement de travail) | `/tmp/symlab-dev/next-dev.log` |
| Première installation | `npm ci` (Node 22 ou 24) |

Après un `npm run build` (compilation de production), supprimer le dossier `.next`
avant de relancer `npm run dev` : sinon le serveur de développement peut servir des
fichiers périmés.

## Sur ton ordinateur

```bash
git clone https://github.com/symlabsn/SymLab.git   # ou git pull dans ton dossier
cd SymLab
git checkout claude/project-thread-au10cc          # une fois la branche poussée, après ton accord
npm ci
npm run dev -- -p 3000
```

Puis ouvrir http://localhost:3000 : chaque fichier enregistré se recharge tout seul dans
le navigateur.

## Dans l'environnement de travail de Claude

Le développement se fait dans un conteneur infonuagique éphémère :

- `http://localhost:3000` y tourne, mais ton navigateur ne peut pas l'ouvrir ;
- le serveur est relancé au début de chaque séance de travail et peut s'arrêter entre
  deux séances ;
- les captures d'écran de chaque lot (ordinateur, tablette, téléphone) sont déposées
  dans les fichiers du projet : `symlab-v2/captures/<lot>/` ;
- une copie du travail local (paquet git des commits ajoutés depuis `main`, sans push)
  est déposée dans `symlab-v2/sauvegarde/symlab-v2.bundle`. Pour la récupérer dans un
  clone à jour du dépôt :
  `git fetch /chemin/vers/symlab-v2.bundle claude/project-thread-au10cc:symlab-v2 && git checkout symlab-v2`.

## Vérifications

| Vérification | Commande |
|---|---|
| Tests unitaires | `npx vitest run` |
| Parcours de fumée (sur une compilation de production, port 3100) | `npx playwright test --project=android --trace off` |
| Lint vérifié par la CI | `npx eslint src/modules src/components/labo src/app/labo src/app/exams tests playwright.config.mjs vitest.config.mjs` |
| Compilation de production | `npm run build` |
