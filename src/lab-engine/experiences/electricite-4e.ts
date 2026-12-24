/**
 * Physique-chimie 4e, chapitre P5 « Introduction à l’électricité ». Atelier : montage à câbler,
 * conducteurs et isolants, sens et effets du courant, lampes en série et en dérivation, mesures.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { CABLAGES, NOMS_NATURE, elecDepart, lieux, type Elec } from '../models/electricite/modele';
import { moteurElectricite, type MesureElec } from '../models/electricite/moteur';

type S = { montage: Elec; mesures: { n: number; donnees: MesureElec }[]; vus: string[] };
const releve = (s: S, f: (d: MesureElec) => boolean) => donnees(s).some(f);

export const electricite4e = atelier4e({
  id: 'circuit-courant-4e',
  moteur: moteurElectricite,
  dossier: 'electricite',
  chapitre: 'pc-4e:P5',
  titre: 'Câbler, éclairer et mesurer un circuit',
  duree: 75,
  problematique: 'Dans une guirlande, une seule lampe dévissée suffit parfois à tout éteindre. À la maison, les autres pièces restent éclairées. Qu’est-ce qui change dans le montage ?',
  objectifs: ['Réaliser un circuit fermé et le reconnaître sur un schéma normalisé.', 'Distinguer conducteurs et isolants.', 'Montrer que le courant a un sens et citer ses effets.', 'Brancher un ampèremètre et un voltmètre, puis établir les lois en série et en dérivation.'],
  competences: ['Réaliser un montage', 'Mesurer', 'Schématiser', 'Établir une loi à partir de mesures'],
  prerequis: ['Allumer une lampe avec une pile.', 'Additionner des nombres décimaux.'],
  materiel: [
    ['pile-plate', 'Pile de 4,5 V, que l’on peut retourner.'],
    ['inter-couteau', 'Il ouvre ou ferme le circuit.'],
    ['fils-croco', 'Un fil relie deux bornes touchées l’une après l’autre.'],
    ['lampe-douille', 'Lampes de 4,5 V, que l’on peut dévisser.'],
    ['objets-pinces', 'Neuf objets à placer entre deux pinces.'],
    ['moteur-helice', 'Il tourne dans un sens ou dans l’autre.'],
    ['del-protegee', 'Diode électroluminescente et sa résistance de protection.'],
    ['boussole-fil', 'Placée sous un fil, elle révèle l’effet magnétique.'],
    ['ampere-serie', 'Multimètre utilisé en ampèremètre, trois calibres.'],
    ['volt-derivation', 'Multimètre utilisé en voltmètre, calibre 20 V.'],
    ['carnet-elec', 'Il garde les mesures notées.'],
  ],
  securite: ['Travaille avec une pile, jamais avec une prise du secteur : plus de 200 V, c’est mortel.', 'Ne relie jamais directement les deux bornes de la pile.', 'Ouvre l’interrupteur avant de modifier les fils.'],
  hypothese: ['Deux lampes sont en série. Après la première lampe, le courant…', ['est plus faible, car la lampe en a utilisé une partie', 'est le même qu’avant la lampe', 'change de sens']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les onze éléments.', 'Boîte à matériel ou scène.', vuTout('pile-plate', 'inter-couteau', 'fils-croco', 'lampe-douille', 'objets-pinces', 'moteur-helice', 'del-protegee', 'boussole-fil', 'ampere-serie', 'volt-derivation', 'carnet-elec')],
    ['boucle', 'Ta première boucle', 'Sur « Un circuit à câbler », pose les fils un par un, ferme l’interrupteur pour allumer la lampe, puis enregistre.', 'Il faut trois fils : pile, interrupteur, lampe, puis retour à la pile.', (s) => releve(s, (d) => d.banc === 'simple' && d.main && d.nature === 'simple' && d.allumees.includes('L1'))],
    ['objets', 'Conducteur ou isolant ?', 'Teste les objets entre les pinces, classe-les, puis enregistre avec au moins sept objets bien classés.', 'Pour l’eau salée, surveille l’ampèremètre.', (s) => releve(s, (d) => d.justes.length >= 7)],
    ['sens', 'Le courant a un sens', 'Fais fonctionner le moteur, la DEL et la boussole, retourne la pile, recommence, puis enregistre.', 'Compare le sens de l’hélice et le côté où dévie l’aiguille.', (s) => releve(s, (d) => d.sens.includes('normal') && d.sens.includes('inverse'))],
    ['guirlande', 'La guirlande', 'Câble deux lampes en série, ferme l’interrupteur, dévisse une lampe, puis enregistre.', 'Que devient l’autre lampe ?', (s) => releve(s, (d) => d.nature === 'serie' && d.ferme && d.devisse.length === 1 && !d.allumees.length)],
    ['intensite-serie', 'L’intensité en série', 'Revisse la lampe, place l’ampèremètre dans trois fils différents du circuit en série, note chaque fois, puis enregistre.', 'Note, déplace l’ampèremètre, note encore.', (s) => releve(s, (d) => lieux(d.carnet, 'I', 'serie').length >= 3)],
    ['tension-serie', 'Les tensions en série', 'Mesure et note la tension aux bornes de la pile, de L₁ et de L₂, puis enregistre.', 'Le voltmètre se branche sans ouvrir le circuit.', (s) => releve(s, (d) => ['P', 'L1', 'L2'].every((x) => lieux(d.carnet, 'U', 'serie').includes(x)))],
    ['derivation', 'Chacune sa branche', 'Câble en dérivation. Note l’intensité dans la branche principale et dans les deux branches, et la tension aux bornes de L₁ et de L₂, puis enregistre.', 'Choisis une lampe L₂ différente : les lois sont plus faciles à voir.', (s) => releve(s, (d) => ['principale', 'L1', 'L2'].every((x) => lieux(d.carnet, 'I', 'derivation').includes(x)) && ['L1', 'L2'].every((x) => lieux(d.carnet, 'U', 'derivation').includes(x)))],
  ],
  questions: [
    qChoix('q1', 'L’ampèremètre placé dans trois fils d’un circuit en série affiche…', ['trois valeurs différentes', 'trois fois la même valeur', 'une valeur de plus en plus petite'], 1, 'Le courant ne s’use pas : l’intensité est la même partout.'),
    qNombre('q2', 'En dérivation, I₁ = 0,30 A et I₂ = 0,15 A. Quelle est l’intensité dans la branche principale, en A ?', 0.45, 'A', '0,30 + 0,15 = 0,45.', 0.02),
    qNombre('q3', 'Deux lampes en série sur une pile de 4,5 V : U₁ vaut 1,5 V. Combien vaut U₂, en V ?', 3, 'V', '4,5 − 1,5 = 3.', 0.02),
    qChoix('q4', 'On retourne la pile. La DEL s’éteint parce que…', ['la pile est usée', 'une DEL ne laisse passer le courant que dans un sens', 'la tension devient nulle'], 1, 'La DEL montre que le courant a un sens.'),
    qChoix('q5', 'Dans quel montage une lampe continue-t-elle de briller quand on dévisse l’autre ?', ['En série', 'En dérivation', 'Dans les deux'], 1, 'Chaque branche forme sa propre boucle avec la pile.'),
    qChoix('q6', 'Le voltmètre se branche…', ['en série, dans un fil', 'en dérivation, aux bornes d’un dipôle', 'à la place de la pile'], 1, 'On ne coupe pas le circuit pour mesurer une tension.'),
    qNombre('q7', 'Convertis 0,15 A en milliampères.', 150, 'mA', '0,15 × 1 000 = 150.'),
  ],
  conclusion: 'Le courant ne circule que dans une boucle fermée de conducteurs ; à l’extérieur de la pile, il va de la borne + vers la borne −. Il produit des effets lumineux, thermiques, magnétiques et chimiques. En série, l’intensité est la même partout et les tensions des lampes s’ajoutent pour donner celle de la pile. En dérivation, chaque branche reçoit la tension de la pile et l’intensité de la branche principale est la somme des intensités des branches. Un fil qui relie directement les deux bornes de la pile provoque un court-circuit.',
  defis: [
    defi<S>('maison', 'Le câblage de la maison', 'Sans montage tout fait : pose toi-même les fils pour que l’interrupteur commande les deux lampes et que L₂ reste allumée quand L₁ est dévissée. Enregistre avec L₁ dévissée et L₂ allumée.', (s) => releve(s, (d) => d.banc === 'deux' && d.main && d.nature === 'derivation' && d.devisse.includes('L1') && d.allumees.includes('L2')), 'Bravo : deux branches indépendantes, comme dans une maison.', 'Chaque lampe doit former sa propre boucle avec la pile, après l’interrupteur.'),
    defi<S>('panne', 'La guirlande en panne', 'L’interrupteur est fermé, mais rien ne brille. Avec le voltmètre, trouve l’élément coupé, indique-le dans les réglages, puis enregistre.', (s) => releve(s, (d) => !!d.diagnostic?.juste), 'Bravo : 4,5 V aux bornes de L₂, tout le reste est à zéro. La lampe L₂ est grillée.', 'Déplace le voltmètre d’un élément à l’autre et cherche où se trouve toute la tension.'),
    defi<S>('effacee', 'La lampe au marquage effacé', 'La branche de L₂ est inaccessible à l’ampèremètre. Trouve quand même l’intensité dans L₂, écris-la dans les réglages, puis enregistre.', (s) => releve(s, (d) => !!d.branche2?.juste), 'Bravo : 0,50 − 0,30 = 0,20, soit 0,20 A dans L₂.', 'Mesure I dans la branche principale, puis I₁ dans la branche de L₁.'),
  ],
  limites: ['La pile est supposée parfaite : sa tension reste de 4,5 V tant qu’il n’y a pas de court-circuit. Celle d’une vraie pile baisse un peu quand elle débite.', 'La résistance des lampes est supposée constante ; celle d’un vrai filament augmente quand il chauffe.', 'Les flèches jaunes montrent le sens conventionnel. Leur vitesse suit l’intensité, elle n’est pas celle des électrons.', 'La déviation de la boussole est calculée pour un fil à 4 mm de l’aiguille et un champ terrestre d’environ 30 µT.', 'La résistance des objets testés est une valeur typique.'],
  pistes: ['Relie les deux bornes de L₁ par un fil dans le montage en série : que devient L₂ ?', 'Place l’ampèremètre au calibre 200 mA dans un circuit à une lampe.', 'Branche la pile à l’envers dans le montage en série : les lampes le remarquent-elles ?', 'Cherche l’interrupteur général et le disjoncteur chez toi, avec un adulte, sans rien ouvrir.'],
  exercices: [
    ['Guirlande', 'Une guirlande de 20 lampes identiques en série est branchée sur 240 V. Quelle est la tension aux bornes de chaque lampe ?', '240 : 20 = 12, soit 12 V par lampe. Si une lampe grille, toutes s’éteignent.'],
    ['Multiprise', 'Sur une multiprise, on branche un ventilateur (0,3 A), un téléviseur (0,5 A) et un fer à repasser (5 A). Quelle intensité traverse le cordon de la multiprise ?', 'Les appareils sont en dérivation : 0,3 + 0,5 + 5 = 5,8 A.'],
    ['Calibre', 'On veut mesurer une intensité d’environ 0,15 A. Dans quel ordre essayer les calibres 200 mA, 2 A et 10 A ?', 'On commence par 10 A, puis 2 A, enfin 200 mA : 150 mA est inférieur à 200 mA, et ce calibre est le plus précis.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, NOMS_NATURE[d.nature], d.I, d.U, d.allumees.join(', ') || 'rien', `${d.carnet.length}`]);
    const c = donnees(s).at(-1)?.carnet ?? [];
    const phrases = [
      ...(lieux(c, 'I', 'serie').length >= 3 ? ['En série, les intensités notées sont égales : c’est la loi d’unicité.'] : []),
      ...(['principale', 'L1', 'L2'].every((x) => lieux(c, 'I', 'derivation').includes(x)) ? ['En dérivation, l’intensité de la branche principale est la somme de celles des deux branches : c’est la loi des nœuds.'] : []),
    ];
    return tableau(['n°', 'Montage', 'I lue', 'U lue', 'Ce qui éclaire', 'Notes au carnet'], lignes, phrases);
  },
  montage: (_m, d) => {
    const vide = elecDepart().cables;
    if (d === 'maison') return elecDepart({ banc: 'deux', cables: { ...vide, deux: [] } });
    if (d === 'panne') return elecDepart({ banc: 'deux', ferme: true, panne: 'L2' });
    if (d === 'effacee') return elecDepart({ banc: 'deux', cables: { ...vide, deux: CABLAGES.derivation }, lampe2: 'mystere', verrou: true });
    return elecDepart();
  },
});
