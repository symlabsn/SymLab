# Modèle « genèse d'un sol » (genese-sol 1.0.0)

Atelier : `genese-sol-5e` (SVT 5e, L10). Statut : brouillon, à relire par un professeur de SVT.

## Cinq postes

1. **La roche** : un bloc de granite, trois agents (chaud et froid, eau, racines), de 0 à 2 000 ans.
2. **Les feuilles** : trois sacs de 20 g (grosses mailles, mailles très fines, terre stérilisée), 0 à 24 semaines, humidité réglable.
3. **Le sol se forme** : un bloc suivi sur 20 000 ans, dans le milieu témoin (800 mm, 80 % de végétation, pente 2 %).
4. **Le milieu** : témoin et essai côte à côte ; pluie 100 à 1 600 mm, végétation 0 à 100 %, pente 0 à 30 %.
5. **Le champ** : 60 cm de sol sur une pente de 8 %, quatre pratiques, 0 à 100 ans.

## Règles

| Grandeur | Règle |
|---|---|
| Roche en blocs (%) | 100 × exp(−F × t / 4200) ; F : somme des forces (1 ; 1,6 ; 1,2), × 1,35 à deux agents, × 1,7 à trois |
| Argile | seulement avec l'eau : au plus 45 % de la roche altérée, de plus en plus avec le temps |
| Feuilles (g) | 20 × exp(−k × h × semaines) ; k = 0,115 ; 0,052 ; 0,004 ; h maximal à 60 % d'eau |
| Terre produite (cm/an) | 0,021 × P/(P + 550) × (0,5 + 0,5 V) × exp(−S/60) |
| Terre emportée (cm/an) | 0,014 × (pente/30) × (1 − 0,94 V) × P/800 |
| Humus de la couche sombre | jusqu'à 6 % environ, selon les plantes, la pluie et le temps |
| Accumulation (rouge-ocre) | commence après 1 200 ans, plus vite avec la pluie, moins sur forte pente |
| Champ | 0,3 cm perdu par an sur sol nu, multiplié par 0,35 (paille), 0,45 (cordons), 0,6 (arbres), 0,85 (compost) |

P : pluie (mm/an). V : part du sol couverte de plantes. S : épaisseur du sol (cm).

## Ordres de grandeur obtenus

Témoin : 62 cm en 10 000 ans (1 cm en 1 à 2 siècles), 91 cm en 20 000 ans. Pluie de 200 mm : 36 cm. Sans plantes :
36 cm, sans horizon humifère. Pente de 30 % : 41 cm. Pour le champ, la leçon retient 2 siècles par centimètre.

## Limites

Formules choisies pour respecter le sens des effets, pas des mesures. Climat et végétation constants. Le vent n'est pas
représenté. Un vrai granite s'altère bien plus lentement que le bloc de l'atelier.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/genese/*`, `src/lab-engine/experiences/genese-sol-5e.ts`, `src/lab-engine/web/genese/*`,
`src/lab-engine/web/kits/genese.jsx` ; bloc coupé partagé avec la leçon 9 (`web/sols/monolithe.jsx`). Tests :
`tests/unit/labo-genese.test.ts`, `tests/e2e/labo-genese.spec.js`.
