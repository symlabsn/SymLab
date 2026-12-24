/**
 * Physique-chimie 4e, chapitre C1 « Mélanges et corps purs ». Atelier : filtration, ampoule à décanter,
 * distillation, tests et électrolyse de l'eau.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { separationDepart, type Separation } from '../models/separation/modele';
import { moteurSeparation, type MesureSeparation } from '../models/separation/moteur';

type S = { montage: Separation; mesures: { n: number; donnees: MesureSeparation }[]; vus: string[] };
const releve = (s: S, f: (d: MesureSeparation) => boolean) => donnees(s).some(f);
const essai = (d: MesureSeparation, e: string, t: string) => d.essais.some((x) => x.ech === e && x.test === t);
/** Deux relevés pendant l'ébullition d'un même liquide, avec au moins 15 mL de distillat d'écart. */
const pendantEbullition = (s: S, contenu: string) => {
  const l = donnees(s).filter((d) => d.poste === 'distillation' && d.bout && d.contenu === contenu);
  return l.some((a) => l.some((b) => a.ballon - b.ballon >= 15));
};

export const separation4e = atelier4e({
  id: 'separation-melanges-4e',
  moteur: moteurSeparation,
  dossier: 'separation',
  chapitre: 'pc-4e:C1',
  titre: 'De l’eau boueuse à l’eau pure',
  duree: 75,
  problematique: 'Une eau contient de la terre et du sel. Comment en retirer la terre, puis le sel, et comment être sûr que l’eau obtenue est pure ?',
  objectifs: ['Séparer un mélange par décantation, filtration, ampoule à décanter et distillation.', 'Reconnaître l’eau avec le sulfate de cuivre anhydre.', 'Distinguer un corps pur d’un mélange.', 'Décomposer l’eau et reconnaître les deux gaz obtenus.'],
  competences: ['Manipuler', 'Choisir une méthode', 'Lire une courbe', 'Justifier'],
  prerequis: ['Changements d’état.', 'Masse volumique.'],
  materiel: [
    ['becher-boueux', '200 mL d’eau avec de la terre et du sel.'],
    ['entonnoir-filtre', 'Retient les grains de solide.'],
    ['ampoule-decanter', '60 mL d’eau colorée et 40 mL d’huile.'],
    ['ballon-chauffe', 'Fait bouillir le liquide du ballon.'],
    ['refrigerant-eau', 'Refroidit et liquéfie la vapeur.'],
    ['eprouvette-distillat', 'Recueille et mesure le distillat.'],
    ['sulfate-cuivre', 'Poudre blanche qui bleuit avec l’eau.'],
    ['coupelles-evaporation', 'Montrent ce qui reste après évaporation.'],
    ['cuve-electrolyse', 'Décompose l’eau avec un courant électrique.'],
    ['tubes-gaz', 'Recueillent les deux gaz.'],
  ],
  securite: ['Porte des lunettes : la soude et les liquides chauds blessent les yeux.', 'Ne chauffe jamais un ballon à sec.', 'Le dihydrogène peut exploser : on ne teste que de très petites quantités, avec le professeur.', 'Ne goûte jamais un produit pour savoir s’il est salé.'],
  hypothese: ['On filtre une eau boueuse et salée. Le liquide obtenu est…', ['encore salé', 'de l’eau pure', 'encore boueux']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('becher-boueux', 'entonnoir-filtre', 'ampoule-decanter', 'ballon-chauffe', 'refrigerant-eau', 'eprouvette-distillat', 'sulfate-cuivre', 'coupelles-evaporation', 'cuve-electrolyse', 'tubes-gaz')],
    ['filtrer', 'Décanter, puis filtrer', 'Au poste « Filtration », laisse la boue tomber au fond, verse l’eau dans le filtre, attends la fin, puis enregistre.', 'Si tu verses trop tôt, la boue bouche le filtre.', (s) => releve(s, (d) => !d.colmate && d.filtrat >= 170)],
    ['ampoule', 'Deux liquides, un robinet', 'À l’ampoule à décanter, recueille l’eau colorée sans l’huile, ferme le robinet, puis enregistre.', 'Attends que les deux couches soient nettes et finis goutte à goutte.', (s) => releve(s, (d) => d.poste === 'ampoule' && d.separe)],
    ['distiller', 'Distiller l’eau salée', 'Ouvre l’eau froide, chauffe le filtrat et recueille au moins 40 mL de distillat, puis enregistre.', 'Sans eau froide, la vapeur part dans la salle.', (s) => releve(s, (d) => d.contenu === 'salee' && d.distillat >= 40)],
    ['tests', 'Où est l’eau pure ?', 'Au poste « Tests », fais les deux tests sur le filtrat et sur le distillat, puis indique dans les réglages quel échantillon est un corps pur. Enregistre.', 'Un corps pur ne laisse pas de résidu d’une autre substance.', (s) => releve(s, (d) => d.pur === 'distillat' && essai(d, 'filtrat', 'sulfate') && essai(d, 'filtrat', 'coupelle') && essai(d, 'distillat', 'sulfate') && essai(d, 'distillat', 'coupelle'))],
    ['electrolyse', 'Décomposer l’eau', 'Ferme l’interrupteur, recueille au moins 10 mL de gaz à la borne −, coupe le courant et enregistre.', 'Compare les volumes dans les deux tubes.', (s) => releve(s, (d) => d.h2 >= 10)],
    ['gaz', 'Quels sont ces gaz ?', 'Reconnais les deux gaz avec le bon test, puis enregistre.', 'Une flamme pour l’un, une bûchette à peine rouge pour l’autre.', (s) => releve(s, (d) => d.gaz.length === 2)],
  ],
  questions: [
    qChoix('q1', 'Le papier filtre retient…', ['le sel dissous', 'les grains de terre', 'l’eau'], 1, 'Le sel dissous passe avec l’eau : le filtrat est encore salé.'),
    qChoix('q2', 'Dans l’ampoule à décanter, l’huile est au-dessus parce que…', ['elle est plus légère à volume égal', 'on l’a versée en dernier', 'elle est jaune'], 0, 'Sa masse volumique est plus petite que celle de l’eau.'),
    qChoix('q3', 'Le sulfate de cuivre anhydre bleuit avec le filtrat. Cela prouve que le filtrat…', ['contient de l’eau', 'est de l’eau pure', 'contient du sel'], 0, 'Le test montre l’eau, pas la pureté.'),
    qChoix('q4', 'Pendant l’ébullition de l’eau salée, la température…', ['reste à 100 °C', 'dépasse 100 °C et monte encore', 'baisse'], 1, 'L’eau salée est un mélange : pas de palier.'),
    qNombre('q5', 'On recueille 14 mL de dihydrogène. Quel volume de dioxygène obtient-on ?', 7, 'mL', '14 : 2 = 7.'),
    qChoix('q6', 'L’eau est un corps pur composé parce qu’on peut…', ['la faire bouillir', 'la décomposer en deux corps purs', 'la filtrer'], 1, 'L’électrolyse donne du dihydrogène et du dioxygène.'),
  ],
  conclusion: 'La décantation et la filtration retirent les solides non dissous, mais le filtrat reste salé. L’ampoule à décanter sépare deux liquides non miscibles. La distillation donne de l’eau pure : la vapeur se liquéfie dans le réfrigérant et le sel reste dans le ballon. Le sulfate de cuivre anhydre bleuit avec l’eau, pure ou non. L’eau pure bout à température constante, l’eau salée non. L’électrolyse décompose l’eau en deux corps purs simples, le dihydrogène et le dioxygène, avec deux fois plus de dihydrogène en volume : l’eau est un corps pur composé.',
  defis: [
    defi<S>('goutte', 'À la goutte près', 'Recueille au moins 59 mL d’eau colorée avec moins de 0,5 mL d’huile, ferme le robinet et enregistre.', (s) => releve(s, (d) => d.poste === 'ampoule' && d.robinet === 0 && d.recuEau >= 59 && d.recuHuile < 0.5), 'Bravo : une belle séparation, sans perdre d’eau ni laisser passer l’huile.', 'Ouvre en grand au début, puis termine goutte à goutte.'),
    defi<S>('palier', 'Le palier de l’eau pure', 'Mets de l’eau pure dans le ballon. Enregistre deux mesures pendant l’ébullition, avec au moins 15 mL de distillat entre les deux.', (s) => pendantEbullition(s, 'pure'), 'Bravo : 100 °C les deux fois. Un corps pur bout à température constante.', 'Attends que le liquide bouille avant la première mesure.'),
    defi<S>('huit', 'Huit millilitres de dioxygène', 'Coupe le courant quand il y a exactement 8 mL de dioxygène, à 0,3 mL près, puis enregistre.', (s) => releve(s, (d) => d.poste === 'electrolyse' && !d.courant && Math.abs(d.o2 - 8) <= 0.3), 'Bravo : il y a alors 16 mL de dihydrogène dans l’autre tube.', 'Quel volume dois-tu lire dans le tube de la borne − ?'),
  ],
  limites: ['Les durées sont accélérées : une vraie décantation dure de quelques minutes à plusieurs heures.', 'Le filtre arrête ici toute la terre ; l’argile très fine peut traverser un vrai papier filtre.', 'Une eau potable n’est pas une eau pure, et un filtrat limpide n’est pas une eau potable.', 'La température d’ébullition de l’eau salée est calculée par une loi simplifiée.', 'On admet que l’huile alimentaire ne s’évapore pas ; trop chauffée, elle se dégrade.'],
  pistes: ['Verse l’eau boueuse sans attendre : combien de temps dure la filtration ?', 'Chauffe sans eau froide : que devient la vapeur ?', 'Compare les courbes de l’eau pure et de l’eau salée.', 'Teste aussi l’huile avec le sulfate de cuivre.'],
  exercices: [
    ['Sel et sable', 'On a un mélange de sable et de sel. Propose trois étapes pour obtenir le sable d’un côté et le sel de l’autre.', 'On ajoute de l’eau pour dissoudre le sel, on filtre pour retenir le sable, puis on fait évaporer l’eau du filtrat : le sel reste.'],
    ['Électrolyse', 'Dans un tube, on lit 6 mL de dioxygène. Quel volume lit-on dans l’autre tube, et quel gaz contient-il ?', '6 × 2 = 12. L’autre tube contient 12 mL de dihydrogène.'],
    ['Pure ou pas ?', 'Un liquide incolore bleuit le sulfate de cuivre anhydre et sa température passe de 101 °C à 103 °C pendant l’ébullition. Est-ce de l’eau pure ?', 'Non. Il contient de l’eau, mais sa température d’ébullition n’est pas constante : c’est un mélange.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, `${fr(d.filtrat, 0)} mL`, `${fr(d.distillat, 0)} mL`, `${d.essais.length}`, `${fr(d.h2, 1)} et ${fr(d.o2, 1)} mL`]);
    const d = donnees(s).at(-1);
    const notes = [];
    if (d && d.o2 >= 1) notes.push(`Rapport des volumes de gaz : ${fr(d.h2, 1)} : ${fr(d.o2, 1)} = ${fr(d.h2 / d.o2, 1)}.`);
    const bout = donnees(s).filter((x) => x.poste === 'distillation' && x.bout);
    if (bout.length >= 2) notes.push(`Pendant l’ébullition : ${bout.slice(0, 4).map((x) => `${fr(x.T, 1)} °C (${x.contenu === 'pure' ? 'eau pure' : 'eau salée'})`).join(', ')}.`);
    return tableau(['n°', 'Situation', 'Filtrat', 'Distillat', 'Tests faits', 'Gaz − et +'], lignes, notes);
  },
  montage: (_m, d) => (d === 'goutte' ? separationDepart({ poste: 'ampoule' }) : d === 'palier' ? separationDepart({ poste: 'distillation' }) : d === 'huit' ? separationDepart({ poste: 'electrolyse' }) : separationDepart()),
});
