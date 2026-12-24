Quatre postes : un bloc de peau blessé par une écharde, un globule blanc qui mange des bactéries, une plaque de mélanges entre sérums et microbes, une souris suivie pendant 90 jours.

## Ce que calcule le modèle

- **Plaie.** Pas de temps de 0,1 h, sur 48 h. Départ : 5 000 microbes. Leur nombre augmente de 55 % par heure au plus (croissance logistique), moins ceux que mangent les globules blancs venus du sang et ceux qui vivent dans la peau. Laver laisse 5 % des microbes.
- **Inflammation.** L’alerte vient de la peau blessée et des microbes. Les vaisseaux s’élargissent en 2 h environ, le gonflement suit en 3 h, puis les globules blancs arrivent. Peau : 33 °C au repos, 37 °C au plus.
- **Issue.** Défenses normales, sans lavage : maximum d’environ 95 000 microbes vers 14 h, plus aucun microbe vers 36 h. Défenses faibles, sans lavage : l’infection s’étend.
- **Phagocytose.** Film continu de 0 à 1 : approche, adhésion (à partir de 0,16), ingestion (0,36), digestion (0,60), rejet (0,84).
- **Sérums.** Un amas se forme seulement si le sérum contient l’anticorps du microbe présent. Le sérum mystère est un anti-Y.
- **Courbe.** Premier contact : rien pendant 5 jours, maximum de 12 UA au jour 14, puis baisse. Deuxième contact, au moins 21 jours plus tard : rien pendant 2 jours, maximum de 120 UA 8 jours après l’injection, baisse lente. Entre 5 et 21 jours d’écart, la mémoire augmente de façon linéaire. Un antigène nouveau donne toujours une réponse primaire.

## Limites

- Les constantes de la plaie sont réglées pour donner des durées vraisemblables. Elles ne viennent pas d’une mesure.
- Un point représente mille microbes. Le bloc de peau est agrandi environ 200 fois, le globule blanc environ 20 000 fois.
- Les antigènes X et Y sont inventés. Leurs formes et leurs couleurs sont symboliques ; un vrai anticorps est environ cent fois plus petit qu’une bactérie.
- Les taux d’anticorps sont en unités arbitraires. Le rapport de 10 entre les deux réponses est un ordre de grandeur scolaire.
- Les lymphocytes T, le rôle des macrophages qui présentent l’antigène et les différentes classes d’anticorps ne sont pas simulés.
- L’atelier ne remplace pas un avis médical.

## Vérifications

`tests/unit/labo-immunite.test.ts` : évolution de la plaie avec et sans lavage, ordre des signes, phases de la phagocytose, spécificité des sérums, réponses primaire et secondaire, garde-fous, protocole complet et trois défis.
