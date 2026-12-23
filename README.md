# SymLab

Une plateforme E-learning pour l'expérimentation mathématiques, ingénierie et physique pour la promotion des STEM au Sénégal.

## Symlabsn  MVP

Plateforme STEM interactive : Maths, Physique, Python, QCM, TPs.

## Labo d’investigation (`/labo`)

L’élève fait lui-même la démarche scientifique : hypothèse écrite avant de mesurer, mesures sur une
paillasse virtuelle ou avec du matériel de la maison, tableau, graphique, conclusion confrontée à ses
données, compte rendu imprimable ou partagé par WhatsApp. Sans compte, et utilisable hors connexion
après une première visite (service worker, application installable). Expérience libre : `/labo/libre`,
cahier de labo : `/labo/cahier`.

Documentation pour les mainteneurs : [docs/LABO_INVESTIGATION.md](docs/LABO_INVESTIGATION.md).

## Lancer en local

Il faut [Node.js](https://nodejs.org) 22 ou plus récent, et Internet pour la première installation. Dans un terminal ouvert
dans le dossier SymLab :

```
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Aucun compte, aucune clé et aucune base de données ne sont nécessaires. La première
ouverture d'une page prend quelques secondes, car elle est préparée à ce moment-là.

Pour un site plus rapide (version de production, avec le mode hors connexion) :

```
npm run build
npm start
```

## Tester

```
npm test                          # tests unitaires et validation scientifique (Vitest)
npm run build && npm run test:e2e # parcours, mobile, hors connexion, accessibilité, performance (Playwright)
```

Chaîne qualité, sécurité et mise en production : [docs/QUALITE_ET_DEPLOIEMENT.md](docs/QUALITE_ET_DEPLOIEMENT.md).

## Déployer sur Vercel

- Importer ce repo GitHub
- Vercel détecte Next.js automatiquement
