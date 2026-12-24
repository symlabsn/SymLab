Atelier « Le VIH et nos défenses » : entrée du virus dans un lymphocyte T4, suivi d’une personne pendant douze ans avec ou sans traitement, test de dépistage, tri de neuf situations de la vie courante.

## Ce que calcule le modèle

- **Cycle du virus** : six étapes, approche, fixation, entrée, copie, sortie, destruction. Le virus se fixe seulement sur une cellule qui porte le récepteur T4. Sur un globule rouge, une cellule de la peau ou un lymphocyte B, il glisse et repart. Un virus en produit douze.
- **Suivi** (années, sur douze ans) : trois grandeurs calculées pas à pas, les lymphocytes T4 (par mm³, 1 000 au départ), le virus (par mL) et les anticorps (en pourcentage du maximum). Sans traitement : 621 T4 par mm³ après un an, 440 après cinq ans, 194 après huit ans. Le seuil du sida est à 200 T4 par mm³.
- **Traitement** : il bloque la copie du virus. Commencé à deux ans, il rend le virus indétectable (moins de 50 par mL) en six mois environ et les T4 remontent à 985 par mm³ à douze ans. Arrêté, le virus revient.
- **Dépistage** : le test cherche les anticorps, détectables à partir de 28 jours. Quinze minutes d’attente. La bande C contrôle le test, la bande T indique des anticorps. Une cassette abîmée ne montre pas de bande C : le test n’est pas valable. Un second rendez-vous est possible trois mois plus tard.
- **Situations** : neuf situations, trois voies de transmission (sang, voie sexuelle, de la mère à l’enfant) et l’absence de risque. Chaque situation à risque reçoit sa protection.

## Limites

- Les courbes montrent une évolution typique sur douze ans. La durée réelle change beaucoup d’une personne à l’autre.
- Le nombre de virus produits par cellule est réduit à douze pour rester lisible.
- Le virus, les anticorps et les cellules ne sont pas à la même échelle.
- Le test simulé cherche les anticorps. Certains tests repèrent le virus plus tôt. Un test positif est toujours confirmé par un second test.
- Les quatre personnes sont inventées. Un résultat est confidentiel et se lit avec un soignant.
- L’atelier ne remplace pas l’avis d’un centre de dépistage ou d’un professionnel de santé.

## Vérifications

- `tests/unit/labo-vih.test.ts` : ordre du cycle, cellules reconnues ou non, évolution avec et sans traitement, arrêt du traitement, seuil du sida, test avant et après 28 jours, cassette non valable, tri des neuf situations, messages, étapes et défis.
- Repères vérifiés auprès de l’OMS : lymphocytes T4 sous 200 par mm³ au stade du sida, anticorps détectables pour la plupart des personnes en 28 jours, pas de transmission sexuelle quand le virus est indétectable sous traitement. Chiffres mondiaux de 2024 : ONUSIDA.
- À relire par un enseignant de SVT : les repères sénégalais cités dans le cours (loi de 2010, gratuité du dépistage et du traitement, délai de 72 heures après un risque).
