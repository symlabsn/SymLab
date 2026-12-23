/**
 * SVT 5e, leçon 6 « La reproduction chez les animaux : poule, vache, criquet ».
 * Atelier : reconnaître mâle et femelle, réunir les gamètes, suivre l'œuf, le veau et le criquet jour
 * après jour, ranger puis comparer les cycles à la même échelle de temps. Contenu original SymLab, à
 * relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { BILAN, CYCLES, DUREE_LARVE, ESPECES, GESTATION, bilanJuste, coupleReconnu, cycleComplet, dureeCycle, reproductionInitiale, type Espece, type Reproduction } from '../models/reproduction/modele';
import type { MesureReproduction, ResultatReproduction } from '../models/reproduction/moteur';

type Etat = EtatSession<Reproduction, ResultatReproduction, MesureReproduction>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureReproduction => !!d);
const suivi = (s: Etat, e: Espece) => mesures(s).filter((d) => d.poste === 'developpement' && d.espece === e);
const vues = (s: Etat, e: Espece, ...l: string[]) => l.every((x) => s.montage.structures.includes(`${e}:${x}`));
const NOM: Record<Espece, string> = { poule: 'Poule', vache: 'Vache', criquet: 'Criquet' };
const fr = (x: number) => String(x).replace('.', ',');

export const reproductionAnimaux5e: DefinitionExperience<Reproduction, ResultatReproduction, MesureReproduction> = {
  id: 'reproduction-animaux-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'reproduction-animale',
  modele: { id: 'reproduction-animale', version: '1.0.0', documentation: 'docs/lab/modeles/reproduction.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L6',
  chapitreTitre: 'Leçon 6 · La reproduction chez les animaux',
  chapitreUrl: '/bibliotheque/5e/svt/l6-la-reproduction-chez-les-animaux-poule-vache-criquet',
  titre: 'De la cellule-œuf à l’adulte : poule, vache, criquet',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'La poule, la vache et le criquet se reproduisent tous à partir d’un mâle et d’une femelle. Qu’est-ce qui est commun à leurs cycles, et qu’est-ce qui change ?',
  objectifs: ['Distinguer le mâle et la femelle par leurs caractères sexuels.', 'Expliquer la fécondation et la cellule-œuf.', 'Comparer l’embryon dans un œuf pondu et dans l’utérus : ovipare, vivipare.', 'Comparer un développement direct et un développement indirect.'],
  competences: ['Observer et choisir des indices utiles', 'Suivre une évolution dans le temps et relever des mesures', 'Ordonner les étapes d’un cycle', 'Comparer des durées à la même échelle'],
  prerequis: ['Les êtres vivants naissent, grandissent, se reproduisent et meurent (SVT 6e).', 'Le cycle de développement du moustique (SVT 6e).'],
  materiel: [
    { equipement: 'couples-animaux', quantite: 3, role: 'Coq et poule, taureau et vache, criquets mâle et femelle.' },
    { equipement: 'gametes-geants', quantite: 3, role: 'Ovule et spermatozoïdes, très agrandis.' },
    { equipement: 'couveuse-mirage', quantite: 1, role: 'Deux œufs, une couveuse réglable et des lampes à mirer.' },
    { equipement: 'vache-gestante', quantite: 1, role: 'Corps transparent : utérus, placenta et fœtus.' },
    { equipement: 'terrarium-criquets', quantite: 1, role: 'Ponte dans le sol, larves et mues.' },
    { equipement: 'cycles-maquettes', quantite: 3, role: 'Six maquettes par cycle, à ranger sur la roue du temps.' },
  ],
  securite: ['En classe, lave-toi les mains après avoir touché des œufs ou des animaux.', 'N’ouvre pas un œuf couvé : la fenêtre de la maquette suffit pour observer.', 'Un coq, un taureau ou une vache avec son veau peuvent charger : n’entre pas dans l’enclos sans un adulte.', 'Ne relâche pas de criquets d’élevage dans les champs.'],
  hypothese: { question: 'Tous les œufs de poule peuvent-ils donner un poussin ?', propositions: ['oui, s’ils sont gardés au chaud', 'non, seulement ceux qui ont été fécondés', 'non, seulement les plus gros'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les six objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => ['couples-animaux', 'gametes-geants', 'couveuse-mirage', 'vache-gestante', 'terrarium-criquets', 'cycles-maquettes'].every((x) => s.vus.includes(x)) },
    { id: 'couples', titre: 'Mâle ou femelle ?', consigne: 'Au poste « Mâle ou femelle », touche les caractères des animaux, puis note le sexe de chacun. Fais-le pour les trois espèces.', aide: 'Un caractère utile n’existe que chez un seul sexe. Il en faut au moins deux par couple.', fait: (s) => ESPECES.every((e) => coupleReconnu(s.montage, e)) },
    { id: 'fecondation', titre: 'La rencontre des gamètes', consigne: 'Au poste « Fécondation », reconnais l’ovule et les spermatozoïdes, puis laisse-les se rencontrer. Fais-le pour les trois espèces.', aide: 'L’ovule est gros et immobile ; les spermatozoïdes sont petits et nagent.', fait: (s) => ESPECES.every((e) => s.montage.etapes[e] >= 2) },
    { id: 'oeuf', titre: 'Vingt et un jours dans l’œuf', consigne: 'Au poste « Développement », couve les œufs vers 37,5 °C. Mire-les, trouve celui qui n’est pas fécondé, puis enregistre trois observations : avant le 6e jour, entre le 10e et le 14e, et à l’éclosion.', aide: 'Au mirage, les vaisseaux sont visibles à partir du 4e jour.', fait: (s) => s.montage.designe === 2 && suivi(s, 'poule').some((d) => d.jour >= 2 && d.jour <= 5 && d.stade !== 'arrete') && suivi(s, 'poule').some((d) => d.stade === 'membres' && d.jour >= 10) && suivi(s, 'poule').some((d) => d.stade === 'poussin') },
    { id: 'vache', titre: 'Neuf mois dans l’utérus', consigne: 'Choisis la vache et « Voir l’utérus ». Touche l’utérus, le placenta et le cordon. Enregistre le fœtus vers 3 mois, vers 6 mois, puis la naissance.', aide: '3 mois, c’est environ le jour 90 ; 6 mois, environ le jour 180.', fait: (s) => vues(s, 'vache', 'uterus', 'placenta', 'cordon') && suivi(s, 'vache').some((d) => d.jour >= 75 && d.jour <= 105) && suivi(s, 'vache').some((d) => d.jour >= 165 && d.jour <= 200) && suivi(s, 'vache').some((d) => d.jour >= GESTATION) },
    { id: 'criquet', titre: 'Le criquet se transforme', consigne: 'Choisis le criquet. Enregistre les œufs dans le sol, une larve qui a des moignons d’ailes, puis l’adulte.', aide: 'Les moignons d’ailes apparaissent au 4e stade. Touche les légendes pour voir les structures.', fait: (s) => ['oeuf', 'moignons', 'adulte'].every((x) => suivi(s, 'criquet').some((d) => d.stade === x)) },
    { id: 'frises', titre: 'Compare les trois cycles', consigne: 'Au poste « Lignes du temps », range les six étapes de chaque cycle. Touche « Même échelle », puis complète le tableau : ovipare ou vivipare, direct ou indirect.', aide: 'Le tableau est dans l’onglet Mesures et dans les réglages.', fait: (s) => ESPECES.every((e) => cycleComplet(s.montage, e) && bilanJuste(s.montage, e)) },
  ],
  questions: [
    { id: 'q1', question: 'Une poule vit sans coq et pond un œuf. Que devient cet œuf s’il est couvé ?', type: 'choix', options: ['il donne un poussin', 'il ne donne pas de poussin, car il n’est pas fécondé', 'il donne un poussin plus petit'], correct: 1, explication: 'Sans spermatozoïde, pas de cellule-œuf : l’œuf reste clair au mirage.' },
    { id: 'q2', question: 'Une poule commence à couver le 3 mars. À quelle date de mars les poussins doivent-ils éclore ?', type: 'nombre', unite: 'mars', tolerance: 1, attendu: () => 24, explication: '3 + 21 = 24. L’éclosion a lieu vers le 24 mars.' },
    { id: 'q3', question: 'Comment le fœtus de la vache reçoit-il sa nourriture ?', type: 'choix', options: ['il boit le liquide de la poche', 'par le placenta et le cordon ombilical', 'grâce au jaune d’un œuf'], correct: 1, explication: 'La nourriture et le dioxygène passent du sang de la mère à celui du fœtus dans le placenta.' },
    { id: 'q4', question: 'Quel animal a un développement indirect ?', type: 'choix', options: ['la poule', 'la vache', 'le criquet'], correct: 2, explication: 'La larve du criquet n’a pas d’ailes : elle se transforme par mues successives.' },
    { id: 'q5', question: 'Qu’est-ce qui est commun aux trois cycles ?', type: 'choix', options: ['le jeune grandit dans l’utérus', 'tout commence par la fusion d’un spermatozoïde et d’un ovule', 'le jeune ressemble à l’adulte'], correct: 1, explication: 'La fécondation donne une cellule-œuf, première cellule du nouvel être vivant.' },
  ],
  conclusionAttendue: 'Chez la poule, la vache et le criquet, il y a un mâle et une femelle, reconnaissables à leurs caractères sexuels. Le mâle produit des spermatozoïdes, petits et mobiles ; la femelle, des ovules, gros et immobiles. La fécondation, dans le corps de la femelle, réunit un spermatozoïde et un ovule en une cellule-œuf, qui se divise et devient un embryon. La poule et le criquet pondent des œufs : ils sont ovipares. Le veau se développe environ neuf mois dans l’utérus, nourri par le placenta : la vache est vivipare. Le poussin et le veau ressemblent à leurs parents, leur développement est direct. La larve du criquet, sans ailes, mue plusieurs fois avant l’adulte ailé : son développement est indirect. Un œuf non fécondé ne donne jamais de petit.',
  defis: [
    {
      id: 'cinquante',
      titre: 'Un fœtus de cinquante centimètres',
      enonce: 'Trouve un jour de la gestation où le fœtus de la vache mesure entre 48 et 52 cm. Enregistre-le, l’utérus visible.',
      reussi: (s) => (suivi(s, 'vache').some((d) => d.vue === 'dedans' && d.taille?.unite === 'cm' && d.taille.valeur >= 48 && d.taille.valeur <= 52) ? { ok: true, message: 'Bravo : c’est vers le 6e mois. Il lui reste trois mois pour doubler presque de longueur.' } : { ok: false, message: 'Avance mois par mois en lisant la longueur, puis ajuste avec le curseur « Jour ».' }),
    },
    {
      id: 'vingt',
      titre: 'Éclosion dans vingt jours',
      enonce: 'Règle la température du sol pour que les œufs du criquet éclosent au 20e jour. Enregistre les premières larves ce jour-là.',
      reussi: (s) => (suivi(s, 'criquet').some((d) => d.eclosion === 20 && d.jour === 20 && d.stade === 'larve') ? { ok: true, message: 'Bravo : à 25 °C, il faut 20 jours. Plus le sol est chaud, plus l’éclosion est rapide.' } : { ok: false, message: 'Regarde la carte « Éclosion des œufs » dans les mesures : un sol plus frais retarde l’éclosion.' }),
    },
    {
      id: 'sans-faute',
      titre: 'Le cycle sans faute',
      enonce: 'Range le cycle du criquet du premier coup, sans aucun essai à refaire, puis enregistre.',
      reussi: (s) => (mesures(s).some((d) => d.poste === 'frise' && d.espece === 'criquet' && d.cycles.includes('criquet') && d.erreurs === 0) ? { ok: true, message: 'Bravo : fécondation, ponte, éclosion, mues, dernière mue, adultes qui se reproduisent.' } : { ok: false, message: 'Pense à ce qui vient juste après chaque étape. « Mélanger » remet le compteur à zéro.' }),
    },
  ],
  limites: [
    'Les gamètes, les embryons et les petits animaux sont très agrandis, et chaque scène a sa propre échelle.',
    'Les tailles et les durées sont des moyennes arrondies : elles changent selon la race, la nourriture et la saison.',
    'Le corps transparent de la vache ne montre que l’utérus ; les autres organes sont retirés pour la clarté.',
    'La durée d’éclosion du criquet dépend ici seulement de la température d’un sol humide ; un sol sec la retarde ou l’empêche.',
    'La naissance et l’accouplement ne sont pas montrés ; seul le résultat est représenté.',
  ],
  pistesLibres: ['Que devient l’embryon de poulet si la couveuse reste à 30 °C ?', 'À partir de quel jour l’embryon de poulet pèse-t-il plus de 5 g ?', 'Combien de jours gagne-t-on à l’éclosion des criquets quand le sol passe de 25 à 35 °C ?'],
  exercicesComplementaires: [
    { titre: 'La vache d’Awa', enonce: 'La vache d’Awa a été saillie le 10 janvier. En comptant 285 jours, vers quelle période naîtra le veau ?', reponse: 'Vers le 22 octobre : 285 jours font un peu plus de neuf mois.' },
    { titre: 'Alerte aux criquets', enonce: `Des œufs de criquet sont pondus dans un sol à 35 °C où ils éclosent en 10 jours. Les larves ont besoin de ${DUREE_LARVE} jours pour devenir adultes. De combien de jours disposent les agents pour traiter la zone avant le premier vol ?`, reponse: `Environ ${10 + DUREE_LARVE} jours : 10 jours d’œufs et ${DUREE_LARVE} jours de larves sans ailes. C’est pendant cette période que les criquets ne peuvent pas s’envoler.` },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Animal', 'Moment', 'Observation', 'Mesure'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(5).fill('—')];
        if (d.poste === 'developpement') return [String(m.n), 'développement', NOM[d.espece], `jour ${d.jour}`, d.nomStade, d.taille ? `${d.taille.quoi} : ${fr(d.taille.valeur)} ${d.taille.unite}` : '—'];
        if (d.poste === 'couples') return [String(m.n), 'mâle ou femelle', NOM[d.espece], '—', d.couples.includes(d.espece) ? 'couple reconnu' : 'à terminer', `${d.couples.length} couple${d.couples.length > 1 ? 's' : ''} sur 3`];
        if (d.poste === 'fecondation') return [String(m.n), 'fécondation', NOM[d.espece], '—', d.cellules ? (d.cellules === 1 ? 'cellule-œuf' : 'cellule-œuf divisée') : 'gamètes séparés', d.cellules ? `${d.cellules} cellule${d.cellules > 1 ? 's' : ''}` : '—'];
        return [String(m.n), 'lignes du temps', NOM[d.espece], '—', d.cycles.includes(d.espece) ? 'cycle rangé' : 'à ranger', d.cycles.includes(d.espece) ? `${d.duree} jours environ` : '—'];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const v = l.filter((d) => d.poste === 'developpement' && d.espece === 'vache' && d.taille && d.jour < GESTATION).sort((a, b) => a.jour - b.jour);
        if (v.length >= 2) t.push(`Entre le jour ${v[0].jour} et le jour ${v.at(-1)!.jour}, le fœtus de la vache passe de ${fr(v[0].taille!.valeur)} à ${fr(v.at(-1)!.taille!.valeur)} cm.`);
        const c = l.filter((d) => d.poste === 'developpement' && d.espece === 'criquet' && d.stade !== 'oeuf' && d.stade !== 'ponte' && d.taille).sort((a, b) => a.jour - b.jour);
        if (c.length >= 2) t.push(`Le criquet passe de ${c[0].taille!.valeur} à ${c.at(-1)!.taille!.valeur} mm par mues successives.`);
        const r = ESPECES.filter((e) => bilanJuste(s.montage, e));
        if (r.length === 3) t.push(`${ESPECES.map((e) => `${NOM[e]} : ${BILAN[e].mode}, développement ${BILAN[e].developpement}, ${CYCLES[e].length} étapes, environ ${dureeCycle(e)} jours`).join(' ; ')}.`);
        return t;
      })(),
    };
  },
  montageInitial: () => reproductionInitiale(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
