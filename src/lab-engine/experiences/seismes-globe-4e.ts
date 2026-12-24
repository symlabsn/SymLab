/**
 * SVT 4e, leçon L13 « Les séismes et la structure du globe terrestre ». Atelier : faille, sismographe,
 * ondes, intensité, globe, carte du monde. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { DUREE_SISMO, LIEUX, rompu, seismeDepart, VILLES, type Seisme } from '../models/seisme/modele';
import { moteurSeisme, type MesureSeisme } from '../models/seisme/moteur';

type S = { montage: Seisme; mesures: { n: number; donnees: MesureSeisme }[]; vus: string[] };
const releve = (s: S, f: (d: MesureSeisme) => boolean) => donnees(s).some(f);
const casse = (d: MesureSeisme) => d.poste === 'faille' && rompu(d.secondes);

export const seismesGlobe4e = atelier4e({
  id: 'seismes-globe-4e',
  moteur: moteurSeisme,
  dossier: 'seisme',
  chapitre: 'svt-4e:L13',
  titre: 'D’où viennent les séismes, et que nous apprennent-ils ?',
  duree: 60,
  problematique: 'Personne n’est descendu au centre de la Terre. Comment les tremblements de terre permettent-ils de savoir ce qu’il y a dedans ?',
  objectifs: ['Expliquer un séisme par la rupture brutale d’une faille.', 'Lire un sismogramme et situer un épicentre.', 'Distinguer les ondes P et S.', 'Distinguer magnitude et intensité.', 'Retrouver les couches du globe avec la vitesse des ondes.', 'Situer les zones à risque et connaître les protections.'],
  competences: ['Lire un enregistrement et une courbe', 'Modéliser une onde', 'Utiliser une échelle', 'Lire une carte'],
  prerequis: ['Les plaques et les volcans (leçon 11).', 'Vitesse, distance et durée.', 'Solide et liquide.'],
  materiel: [
    ['bloc-faille', 'Roches coupées par une faille, sous un village.'],
    ['reperes-foyer', 'Point de rupture et point situé à sa verticale.'],
    ['sismographe', 'Masse suspendue, stylo et tambour qui tourne.'],
    ['sismogramme', 'Tracé des ondes reçues par une station.'],
    ['ressort-ondes', 'Montre les mouvements des ondes P et S.'],
    ['cuve-grains', 'Grains liés d’un solide ou libres d’un liquide.'],
    ['ville-secouee', 'Trois constructions dans la même ville.'],
    ['echelle-msk', 'Relie les dégâts et l’intensité.'],
    ['globe-ouvert', 'Coupe de la Terre avec le trajet des ondes.'],
    ['courbe-vitesses', 'Vitesse des ondes selon la profondeur.'],
    ['carte-seismes', 'Épicentres et limites des plaques.'],
  ],
  securite: ['Pendant un séisme, à l’intérieur : abrite-toi sous une table solide, loin des vitres.', 'Dehors : éloigne-toi des murs, des arbres et des fils électriques.', 'Après : sors sans courir, coupe le gaz et le courant, attends-toi à des répliques.', 'Au bord de la mer, après une forte secousse, monte tout de suite sur une hauteur.'],
  hypothese: ['Un séisme est dû…', ['à un vent très fort sous la terre', 'à la rupture brutale de roches sous tension', 'à la chaleur du soleil']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('bloc-faille', 'reperes-foyer', 'sismographe', 'sismogramme', 'ressort-ondes', 'cuve-grains', 'ville-secouee', 'echelle-msk', 'globe-ouvert', 'courbe-vitesses', 'carte-seismes')],
    ['faille', 'Provoque deux séismes', 'Pousse les roches jusqu’à la rupture avec deux magnitudes différentes. Enregistre chaque séisme.', 'Compare le décalage et l’énergie.', (s) => new Set(donnees(s).filter(casse).map((d) => d.magnitude)).size >= 2],
    ['sismographe', 'Trouve l’épicentre', 'Enregistre les ondes dans les trois stations, nomme les groupes P, S et L, puis enregistre la mesure.', 'Les ondes les plus rapides arrivent les premières.', (s) => releve(s, (d) => d.cercles.length === 3 && d.nomsJustes === 3)],
    ['ondes', 'Compare les ondes P et S', 'Envoie chaque onde dans un solide puis dans un liquide. Enregistre à la fin.', 'Quatre essais.', (s) => releve(s, (d) => d.essais.length === 4)],
    ['villes', 'Estime trois intensités', 'Lance la secousse dans chaque ville, compare avec l’échelle et enregistre.', 'Regarde la maison de briques, puis le béton.', (s) => releve(s, (d) => d.villesJustes === VILLES.length)],
    ['globe', 'Explore le globe', 'Lance les ondes, note deux limites avec la sonde, trouve les cinq couches et enregistre.', 'Une limite est un saut sur les courbes de vitesse.', (s) => releve(s, (d) => d.ondesVues && d.limites.length >= 2 && d.couches.length === 5)],
    ['monde', 'Classe huit lieux', 'Séismes fréquents ou rares ? Affiche les plaques et enregistre.', 'Regarde les points rouges.', (s) => releve(s, (d) => d.lieuxJustes === LIEUX.length)],
  ],
  questions: [
    qChoix('q1', 'L’épicentre est…', ['le lieu de la rupture en profondeur', 'le point de la surface à la verticale du foyer', 'le centre de la Terre'], 1, 'C’est là que les secousses sont en général les plus fortes.'),
    qChoix('q2', 'L’appareil qui enregistre les ondes sismiques est…', ['le sismographe', 'le sismogramme', 'l’épicentre'], 0, 'Le sismogramme est le tracé obtenu.'),
    qNombre('q3', 'Une onde P parcourt 6 km par seconde. Combien de secondes met-elle pour faire 240 km ?', 40, 's', '240 ÷ 6 = 40.'),
    qChoix('q4', 'Les ondes S disparaissent à 2 890 km de profondeur. Cela montre que le noyau externe est…', ['liquide', 'vide', 'très froid'], 0, 'Un liquide ne transmet pas les ondes S.'),
    qChoix('q5', 'Pour un même séisme, qu’est-ce qui change d’une ville à l’autre ?', ['la magnitude', 'l’intensité', 'le foyer'], 1, 'L’intensité dépend de la distance, du sol et des constructions.'),
    qChoix('q6', 'Une construction parasismique…', ['empêche le séisme', 'se déforme sans s’effondrer', 'est toujours en bois'], 1, 'Elle protège les habitants, même si elle est abîmée.'),
  ],
  conclusion: 'Un séisme est une secousse brutale du sol. Les plaques bougent, les roches se déforment et la tension augmente. Quand elle est trop forte, les roches cassent le long d’une faille : le point de rupture est le foyer, et l’épicentre est en surface, à sa verticale. La rupture envoie des ondes que le sismographe enregistre : les ondes P arrivent les premières, puis les ondes S, puis les ondes de surface L. L’écart entre P et S donne la distance de l’épicentre. La magnitude mesure l’énergie libérée ; l’intensité décrit les effets dans un lieu, de I à XII sur l’échelle MSK. La vitesse des ondes change avec la profondeur. Elle montre que la Terre est faite de couches : la croûte, le manteau, le noyau externe liquide, que les ondes S ne traversent pas, et le noyau interne solide. La croûte et le haut du manteau forment la lithosphère, rigide, posée sur l’asthénosphère, déformable. Les séismes sont fréquents au bord des plaques et rares au milieu, comme au Sénégal. On ne sait pas prévoir le jour d’un séisme : on se protège en construisant bien et en apprenant les bons gestes.',
  defis: [
    defi<S>('mille', 'Mille fois plus d’énergie', 'Provoque un séisme qui libère environ 1 000 fois l’énergie d’un séisme de magnitude 5, puis enregistre.', (s) => releve(s, (d) => casse(d) && d.energieComparee > 900 && d.energieComparee < 1100), 'Bravo : deux degrés de plus, c’est environ 32 × 32, soit près de 1 000 fois plus d’énergie.', 'Chaque degré multiplie l’énergie par 32 environ.'),
    defi<S>('profond', 'Fort mais discret', 'Provoque un séisme de magnitude 6 au moins dont l’intensité à l’épicentre ne dépasse pas VI. Enregistre.', (s) => releve(s, (d) => casse(d) && d.magnitude >= 6 && d.intensiteEpicentre <= 6), 'Bravo : plus le foyer est profond, plus les ondes s’affaiblissent avant la surface.', 'Garde la magnitude 6 et change la profondeur.'),
    defi<S>('limites', 'Trois limites', 'Avec la sonde, note les trois limites nettes du globe et enregistre.', (s) => releve(s, (d) => d.poste === 'globe' && d.limites.length === 3), 'Bravo : croûte et manteau, manteau et noyau, noyau externe et noyau interne.', 'La première est tout près de la surface, à quelques dizaines de kilomètres.'),
  ],
  limites: ['La faille bouge ici de plusieurs kilomètres à l’échelle du dessin : en vrai, de quelques centimètres à quelques mètres.', 'La tension monte en secondes ; en réalité, il faut des dizaines à des milliers d’années.', 'L’intensité vient d’une formule simple : le sol et les constructions la changent beaucoup.', 'Les vitesses et les profondeurs des couches sont arrondies. Dans la zone d’ombre, de très faibles ondes déviées par le noyau interne arrivent en réalité ; elles ne sont pas dessinées.', 'Les points rouges de la carte sont placés par calcul le long des plaques ; ce ne sont pas de vrais relevés.'],
  pistes: ['Fabrique un sismographe avec une boîte, une ficelle, un gobelet lesté et un feutre.', 'Pourquoi le même séisme fait-il plus de victimes dans une ville aux maisons fragiles ?', 'Cherche ce qu’est un tsunami et comment on alerte la population.', 'Cherche si un séisme a déjà été ressenti au Sénégal.'],
  exercices: [
    ['Témoignages', 'Awa : « Les verres ont tremblé et je me suis réveillée. » Moussa : « Le mur de la cour s’est fissuré. » Propose une intensité pour chacun. S’agit-il forcément de deux séismes ?', 'Awa : IV à V. Moussa : VI à VII. Non : un même séisme a des intensités différentes selon le lieu.'],
    ['Distance', 'Dans une station, les ondes S arrivent 25 s après les ondes P. On admet 8,4 km par seconde d’écart. À quelle distance est l’épicentre ?', '25 × 8,4 = 210. L’épicentre est à environ 210 km.'],
    ['De haut en bas', 'Range du centre vers la surface : asthénosphère ; noyau externe ; lithosphère ; noyau interne ; manteau inférieur.', 'Noyau interne, noyau externe, manteau inférieur, asthénosphère, lithosphère.'],
  ],
  analyse: (s) => {
    const notes: string[] = [];
    for (const d of donnees(s).filter(casse).slice(-3)) notes.push(`Magnitude ${fr(d.magnitude, 1)} : décalage ${fr(d.decalage, 2)} m, énergie ${d.energieComparee >= 1 ? fr(d.energieComparee, 0) : fr(d.energieComparee, 2)} (magnitude 5 = 1).`);
    for (const d of donnees(s).filter((x) => x.poste === 'sismographe' && x.temps >= DUREE_SISMO).slice(-1)) notes.push(`Dernière station : écart S − P de ${fr(d.ecart, 1)} s, épicentre à ${fr(d.distance, 0)} km.`);
    return tableau(['n°', 'Situation', 'Résultat'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.valeur]), notes);
  },
  montage: (_m, d) => (d === 'limites' ? seismeDepart({ poste: 'globe' }) : d ? seismeDepart({ magnitude: 6, profondeur: 10 }) : seismeDepart()),
});
