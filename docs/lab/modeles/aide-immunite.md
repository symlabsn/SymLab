Atelier « Vaccin, sérum ou antibiotique ? » : calendrier de vaccination, sérum contre vaccin après une blessure, antibiogramme, traitement antibiotique jour par jour.

## Ce que calcule le modèle

- **Vaccination** (mois, sur cinq ans) : chaque dose donne une réponse avec un délai, une montée, un maximum et une baisse exponentielle. Maximum de 14, 90 puis 180 unités arbitraires (UA). La troisième dose n’est durable que si elle est faite au moins 5 mois après la deuxième. Seuil de protection : 20 UA.
- **Maladie** : 12 jours sans mémoire, 5 jours avec une dose, 2 jours avec deux ou trois doses si le taux est passé sous le seuil, 0 jour au-dessus du seuil.
- **Sérum ou vaccin** (jours, sur soixante jours) : anticorps reçus, 100 UA au départ, divisés par *e* tous les 9 jours ; anticorps fabriqués après le vaccin (délai de 5 jours) puis après un rappel au jour 28. La toxine agit de 3 à 10 jours après chaque blessure (jours 0 et 45) : la personne est protégée si le taux total reste au-dessus de 20 UA pendant toute cette période.
- **Antibiogramme** : trois bactéries, cinq antibiotiques désignés par des lettres, un témoin. Diamètres fixés, en millimètres. Boîte de 90 mm, disques de 6 mm placés à 28 mm du centre. Classement : sensible à partir de 20 mm, résistante sous 15 mm.
- **Traitement** (jours, sur quatorze jours) : deux populations de bactéries, sensibles (un million par mL au départ) et peu sensibles (20 par mL). Multiplication limitée, défenses de l’organisme, action de l’antibiotique seulement les jours de prise. La fièvre dépend du logarithme du nombre de microbes. Pour un virus, l’antibiotique n’entre pas dans le calcul.

## Limites

- Les taux, le seuil et les durées sont choisis pour l’exercice. Ils ne décrivent aucun vaccin précis et ne remplacent pas le carnet de santé.
- Dans le modèle, seuls les sept jours complets guérissent l’angine. En réalité, la durée dépend du médicament et de la maladie, et beaucoup d’angines sont dues à des virus.
- Un vrai laboratoire ne compare pas seulement les diamètres : chaque antibiotique a ses propres valeurs limites, et le médecin tient compte de l’organe malade, de l’âge et des allergies.
- Les antibiotiques n’ont pas de vrais noms, pour ne pas inciter à en choisir un soi-même.
- Le tétanos est réduit à une période d’action de la toxine. Le nettoyage de la plaie et les soins à l’hôpital ne sont pas simulés.
- Anticorps, toxines, cellules et microbes ne sont pas à la même échelle dans les loupes. Leur nombre à l’écran suit le nombre de chiffres du vrai nombre, et non le nombre lui-même.
- Le sérum de cheval est montré pour son intérêt historique. On utilise de plus en plus des anticorps humains.

## Vérifications

- `tests/unit/labo-aide.test.ts` : réponses aux doses, durées de maladie, protection avec les quatre soins, ordre de l’antibiogramme, zones claires qui ne se touchent pas, 128 façons de prendre sept doses, rhume avec et sans antibiotique, messages, étapes et défis.
- Repères historiques vérifiés : Jenner (14 mai 1796), Pasteur (1885), Roux et Yersin (1888), Behring et Kitasato (1890), Roux (1894), Ramon (1923), Fleming (1928), prix Nobel de 1945, fin de la variole (1980).
