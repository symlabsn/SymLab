# SymLab

**Faire des sciences, pas seulement des cours.**

SymLab est une plateforme web d'apprentissage des sciences (mathématiques, physique-chimie, SVT, Python) pour les collégiens et lycéens du Sénégal. L'élève formule une hypothèse, mesure sur une paillasse virtuelle, trace son graphique et conclut à partir de ses propres données, même sans salle de TP, sans compte et hors connexion après une première visite.

**Démo en ligne : [symlab-seven.vercel.app](https://symlab-seven.vercel.app/)**

- 1er prix Éducation, finale nationale du Force-N Innovation Challenge 2026
- Prix de l'innovation scientifique de l'AIMS, 2025
- En incubation à Force-N (UNCHK)

## Le problème

Beaucoup d'élèves apprennent les sciences sans jamais manipuler. SymLab leur donne un laboratoire dans le navigateur, pensé pour un téléphone Android et un réseau lent, et aligné sur les programmes sénégalais.

## Ce que fait la plateforme

| Espace | Contenu |
| --- | --- |
| **Labo d'investigation** (`/labo`) | Démarche en 6 étapes : question, hypothèse, expérience, analyse, conclusion, compte rendu. Expérience libre et cahier de labo. |
| **Laboratoire virtuel** (`/laboratoire`) | 138 expériences interactives, de la 6e à la 3e, en maths, physique-chimie et SVT. |
| **Bibliothèque** (`/bibliotheque`) | Environ 240 chapitres, de la 6e à la 1ère S, avec exercices corrigés. |
| **Examens** (`/exams`) | Épreuves blanches au format du BFEM et du BAC. |
| **Python** (`/programming`) | Leçons de Python orientées vers les sciences. |

## Choix techniques

- **Le labo ne donne jamais la réponse.** Les instruments ont une imprécision réaliste, et la conclusion est comparée aux mesures de l'élève.
- **Modèles scientifiques testés.** Des « élèves virtuels » prennent des mesures bruitées, et l'analyse doit retrouver la bonne loi (loi d'Ohm, loi de Hooke, *g* à Dakar…).
- **Local d'abord.** Un service worker rend le labo utilisable hors connexion. Le cahier de l'élève reste dans son navigateur.
- **Architecture modulaire.** 20 modules métier et un noyau partagé, avec des frontières et des dépendances contrôlées par un test automatique.
- **Performance mesurée.** Les pages du labo ont un budget de temps d'affichage et de poids JavaScript, vérifié sur un téléphone et un réseau simulés.

## Technologies

| Domaine | Outils |
| --- | --- |
| Interface | Next.js 15, React 19, Tailwind CSS 4, Framer Motion |
| 3D et graphiques | Three.js, React Three Fiber, ECharts |
| Mathématiques | KaTeX |
| État | Zustand |
| Langages | JavaScript, TypeScript |
| Tests | Vitest, Playwright, axe (accessibilité) |
| Qualité et déploiement | GitHub Actions, OWASP ZAP, Vercel |

## Lancer en local

Il faut [Node.js](https://nodejs.org) 22 ou plus récent. Aucun compte, aucune clé et aucune base de données ne sont nécessaires.

```bash
git clone https://github.com/symlabsn/SymLab.git
cd SymLab
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

Version de production, avec le mode hors connexion :

```bash
npm run build
npm start
```

## Tester

```bash
npm test                            # plus de 2 600 tests unitaires et scientifiques
npm run build && npm run test:e2e   # parcours, mobile, hors connexion, accessibilité, performance
```

## Organisation du code

```
src/
  app/          pages et routes (Next.js)
  components/   composants d'interface
  contenus/     chapitres, par matière et par classe
  lab-engine/   moteur du laboratoire virtuel : modèles, équipement, expériences
  lib/          outils communs par matière
  modules/      logique métier, sans React
tests/          unit, science, e2e
docs/           documentation
```

## État du projet

- **En service :** labo, laboratoire virtuel, bibliothèque, examens, mode hors connexion.
- **Contenus en relecture :** les chapitres sont des brouillons, dont une partie a été rédigée avec l'aide d'une IA. Ils doivent encore être relus par des enseignants.
- **Règles codées, service à brancher :** comptes, abonnements, paiements, licences d'établissement.
- **En préparation :** l'espace « IA & Sciences ».

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Labo d'investigation](docs/LABO_INVESTIGATION.md)
- [Programmes du Sénégal](docs/PROGRAMMES_SENEGAL.md)
- [Exercices](docs/EXERCICES.md)
- [Qualité et déploiement](docs/QUALITE_ET_DEPLOIEMENT.md)

## Auteur

**El Hadji Momar FAYE**, fondateur de SymLab, Rufisque (Sénégal)
Contact : fayemomar33@gmail.com

## Licence

[GPL-3.0](LICENSE)
