Quatre postes : un corps transparent avec ses organes de défense et le voyage des globules blancs, le comptage des globules blancs de quatre patients, une souris dont on détruit et greffe la moelle rouge, un ganglion pendant une angine.

## Ce que calcule le modèle

- **Voyages.** Un trajet de 0 à 1 par globule blanc. Lymphocyte B : moelle rouge, sang, ganglion. Lymphocyte T : moelle rouge, sang, thymus, sang, ganglion. Phagocyte : moelle rouge, sang, tissu.
- **Comptage.** Dix cases de 0,001 mm³ : une cellule vue vaut 100 cellules par mm³. Les nombres de chaque case sont fixés. Aïda : 1 900 lymphocytes et 5 100 phagocytes par mm³. Cheikh, qui a une angine : 2 100 et 13 200. Ndèye, virus : 9 800 et 4 200. Pape, moelle malade : 400 et 800.
- **Valeurs normales retenues.** Lymphocytes : 1 500 à 4 000 par mm³. Phagocytes : 2 000 à 7 500. Total : 4 000 à 10 000.
- **Greffe.** Pourcentages d’une souris normale, sur 40 jours. Après les rayons, chaque population diminue de moitié en 1 à 1,5 jour. Après une greffe, elle revient par une courbe douce : phagocytes du jour 7 au jour 20, lymphocytes B du jour 10 au jour 30, lymphocytes T du jour 14 au jour 36. Sans thymus, il reste 4 % des lymphocytes T.
- **Défense.** Le microbe affaibli est mangé si les phagocytes dépassent 50 %. Des anticorps sont fabriqués si les lymphocytes B et T dépassent tous deux 50 %.
- **Ganglion.** Diamètre de 0,8 cm au repos. Il augmente surtout avec les lymphocytes : environ 2,6 cm au jour 7. Microbes au plus haut le jour 3, anticorps le jour 9.

## Limites

- Les patients sont inventés. Un laboratoire compte beaucoup plus de cellules et distingue cinq sortes de globules blancs.
- Les seuils « bactérie » et « virus » sont des tendances. Seul un médecin peut conclure.
- Les durées des greffes sont des ordres de grandeur. L’irradiation touche d’autres organes, ce que l’atelier ne montre pas.
- Le corps est celui d’un enfant de 1,26 m. Environ soixante ganglions grossis et colorés en vert représentent plusieurs centaines de ganglions réels.
- Le ganglion géant grossit moins que le vrai : seule la mesure au pied à coulisse est à l’échelle.
- Les cellules du ganglion sont agrandies : un vrai ganglion contient des millions de lymphocytes.
- La maturation des lymphocytes est résumée par « devenir actif ».

## Vérifications

`tests/unit/labo-defense.test.ts` : trajets, familles d’organes, comptages comparés aux valeurs normales, image du microscope sans recouvrement, effets des greffes, taille du ganglion, zones de la coupe, protocole complet et trois défis.
