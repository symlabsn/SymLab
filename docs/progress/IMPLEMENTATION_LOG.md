# Journal d'implémentation de SymLab V2

Chaque entrée dit ce qui a changé, dans quels fichiers, et quels tests ont été lancés.
Les heures sont celles de Dakar (UTC).

## 9 décembre 2026

### Lot 0 : reprise et lancement local

- Branche locale `claude/project-thread-au10cc` replacée sur `origin/main` (`8b6a998`) ;
  contenu identique à son ancien sommet `befac82`, déjà fusionné par la PR #6.
- Références visuelles copiées : `docs/design/reference/symlab-homepage-concept.png`,
  `docs/design/reference/symlab-site-map.png`.
- Serveur de développement lancé : `next dev -p 3000`, prêt en 3,2 s. Les 16 routes
  principales répondent 200 (`/`, `/bibliotheque`, `/laboratoire`, `/maths`, `/espace`,
  `/enseignant`, `/etablissements`, `/tarifs`, `/aide`, `/courses`, `/simulations`,
  `/programming`, `/exams`, `/labo`, `/about`, `/recherche`).
- Documents de suivi créés : `docs/progress/STARTING-STATE.md`, `LOCAL-DEV.md`,
  `BOARD.md`, `IMPLEMENTATION_LOG.md`, `NEXT-STEP.md`.
- Tests : `npx vitest run` : 381 sur 381 verts.
