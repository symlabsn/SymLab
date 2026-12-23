/**
 * SVT 6e, leçon L7 « Introduction aux notions de cellule et de division cellulaire » (fiche SV6-07).
 * Atelier : microscope optique en 3D (×40 à ×1000) et neuf lames : épiderme d'oignon, élodée,
 * racine, joue, sang, muscle, levures, paramécies, bactéries du yaourt ; mise au point, lumière,
 * structures à reconnaître, photos légendées jointes au compte rendu ; maquettes 3D de cellules végétale et animale à
 * annoter ; séquence simplifiée de la division d'une cellule, étape par étape. Contenu original
 * SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { ETAPES_DIVISION, NOM_PREPARATION, STRUCTURES, annotationsJustes, microscopeDepart, nette, texteUm, toutIdentifie, type Microscope } from '../models/cellules/modele';
import type { MesureCellules, ResultatCellules } from '../models/cellules/moteur';

type Etat = EtatSession<Microscope, ResultatCellules, MesureCellules>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCellules => !!d);
const nettes = (s: Etat, p: MesureCellules['prep']) => toutes(s).filter((d) => d.prep === p && d.nette);

export const cellules6e: DefinitionExperience<Microscope, ResultatCellules, MesureCellules> = {
  id: 'cellules-microscope-6e',
  version: '3.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'microscope-optique',
  modele: { id: 'microscope-optique', version: '3.0.0', documentation: 'docs/lab/modeles/microscope-optique.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L7',
  chapitreTitre: 'L7 · Cellule et division cellulaire',
  chapitreUrl: '/bibliotheque/6e/svt/l7-introduction-aux-notions-de-cellule-et-de-division-cellulaire',
  titre: 'Au microscope : cellules et divisions',
  dureeMinutes: 80,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De quoi sont formés les êtres vivants, quelle taille ont leurs cellules, et comment une cellule en donne-t-elle deux ?',
  objectifs: [
    'Utiliser le microscope : du plus faible grossissement au plus fort, mise au point, lumière.',
    'Observer des cellules végétales et animales ; calculer la taille réelle d’une cellule.',
    'Nommer les parties d’une cellule : membrane, cytoplasme, noyau ; paroi et vacuole chez les végétaux.',
    'Reconnaître des structures dans l’image, les photographier et les légender.',
    'Décrire simplement la division : une cellule mère donne deux cellules filles identiques.',
  ],
  competences: ['Utiliser un instrument', 'Observer', 'Calculer une taille réelle', 'Annoter un modèle et une photo', 'Compter', 'Rendre compte'],
  prerequis: ['Multiplier et diviser ; 1 mm = 1 000 µm'],
  materiel: [
    { equipement: 'microscope', quantite: 1, role: 'Oculaire ×10, objectifs ×4, ×10, ×40 et ×100 (celui-ci avec une goutte d’huile).' },
    { equipement: 'lames', quantite: 9, role: 'Végétaux : épiderme d’oignon, élodée, pointe de racine. Animaux : joue, sang, muscle. Micro-organismes : levures, paramécies, bactéries du yaourt.' },
    { equipement: 'bleu-methylene', quantite: 1, role: 'Colorant qui rend les noyaux visibles.' },
    { equipement: 'maquette-cellule', quantite: 1, role: 'Maquettes 3D d’une cellule végétale et d’une cellule animale ; séquence de division.' },
  ],
  securite: ['Le bleu de méthylène tache : blouse, et une goutte suffit.', 'Au ×40, n’utilise que la vis micrométrique : l’objectif pourrait écraser la lame.', 'On ne prélève jamais de sang en classe : le frottis de sang est une lame du commerce, préparée et fixée.', 'Ne regarde jamais le soleil dans un microscope à miroir.'],
  hypothese: { question: 'Au microscope, l’épiderme d’oignon apparaîtra…', propositions: ['comme une pellicule lisse et uniforme', 'formé de petites unités serrées les unes contre les autres', 'formé de fibres comme un tissu'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le microscope, les lames, le colorant et la maquette de cellule.', aide: 'Dans la boîte à matériel.', fait: (s) => ['microscope', 'lames', 'bleu-methylene', 'maquette-cellule'].every((x) => s.vus.includes(x)) },
    { id: 'net', titre: 'Une image nette', consigne: 'Pose la lame d’épiderme d’oignon ; à l’objectif ×4, tourne la vis macrométrique jusqu’à une image nette, puis enregistre.', aide: 'Curseur « Mise au point » ou gestes Macro + et Macro − ; règle aussi la lumière.', fait: (s) => nettes(s, 'oignon').length >= 1 },
    { id: 'noyau', titre: 'Colore et grossis', consigne: 'Colore, passe au ×10 puis au ×40 (vis micrométrique seulement) et enregistre une image nette.', aide: 'Les noyaux apparaissent en bleu foncé.', fait: (s) => nettes(s, 'oignon').some((d) => d.colorant && d.objectif === 40) },
    { id: 'taille', titre: 'Mesure une cellule', consigne: 'Au ×10, compte les cellules alignées sur le trait rouge (le diamètre du champ), note ce nombre et enregistre.', aide: 'Taille réelle = diamètre du champ ÷ nombre de cellules.', fait: (s) => nettes(s, 'oignon').some((d) => d.taille != null) },
    { id: 'identifier', titre: 'Reconnais les structures', consigne: 'Dans l’onglet « Identifier » de l’oculaire, trouve toutes les structures de l’épiderme d’oignon : touche-les dans l’image.', aide: 'Coloré, au ×40 ; fais glisser l’image pour chercher un noyau.', fait: (s) => toutIdentifie(s.montage, 'oignon') },
    { id: 'photo', titre: 'Photographie et légende', consigne: 'Prends une photo nette d’une cellule, puis pose au moins deux légendes. Elle ira dans ta fiche de TP.', aide: '« Capturer l’image », puis touche la photo à l’endroit à légender.', fait: (s) => s.montage.captures.some((c) => nette(c) && c.legendes.length >= 2) },
    { id: 'annoter', titre: 'Annote les maquettes', consigne: 'Sur la maquette de cellule végétale puis sur celle de cellule animale, pose la bonne étiquette sur chaque structure numérotée.', aide: 'Réglages : maquette, puis une étiquette par numéro. Une étiquette est de trop.', fait: (s) => annotationsJustes(s.montage, 'vegetale') === STRUCTURES.vegetale.length && annotationsJustes(s.montage, 'animale') === STRUCTURES.animale.length },
    {
      id: 'division',
      titre: 'Une cellule en donne deux',
      consigne: 'Fais avancer la division de la maquette jusqu’aux deux cellules filles ; puis observe une préparation où des cellules se divisent (racine au ×40, levures au ×40 ou paramécies au ×10), compte et enregistre.',
      aide: 'Gestes « Étape suivante ». Racine : chromosomes sombres ; levure : un bourgeon ; paramécie : étranglée en son milieu.',
      fait: (s) => s.montage.etapeMax >= ETAPES_DIVISION.length - 1 && toutes(s).some((d) => d.nette && (d.prep === 'levure' || d.prep === 'paramecie' || d.prep === 'racine') && d.compteIndividus != null && d.compteDivision != null),
    },
  ],
  questions: [
    { id: 'gross', question: 'Oculaire ×10 et objectif ×40 : quel est le grossissement total ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 400, explication: '10 × 40 = 400.' },
    { id: 'taille', question: 'Champ de 1,8 mm et 6 cellules sur le diamètre : longueur d’une cellule, en µm ?', type: 'nombre', unite: 'µm', tolerance: 1, attendu: () => 300, explication: '1,8 mm = 1 800 µm ; 1 800 ÷ 6 = 300 µm.' },
    { id: 'noyau', question: 'Pourquoi colore-t-on la préparation ?', type: 'choix', options: ['pour que les noyaux deviennent visibles', 'pour grossir les cellules', 'pour tuer les cellules'], correct: 0, explication: 'Le colorant se fixe sur le noyau, presque invisible sans lui.' },
    { id: 'levure', question: 'Comment se multiplie la levure ?', type: 'choix', options: ['par division en deux', 'par bourgeonnement', 'par graines'], correct: 1, explication: 'Un petit bourgeon pousse sur la cellule, grossit puis se détache.' },
    { id: 'paroi', question: 'Quelle structure possède la cellule d’oignon mais pas la cellule de la joue ?', type: 'choix', options: ['le noyau', 'la paroi', 'la membrane'], correct: 1, explication: 'Les cellules végétales ont une paroi rigide autour de la membrane ; les cellules animales n’ont qu’une membrane.' },
    { id: 'bacterie', question: 'Pourquoi faut-il l’objectif ×100 pour bien voir les bactéries du yaourt ?', type: 'choix', options: ['elles mesurent environ 1 µm', 'elles sont cachées dans les cellules', 'elles nagent trop vite'], correct: 0, explication: 'Une bactérie mesure environ un millième de millimètre, bien moins qu’une cellule d’oignon ou de joue.' },
    { id: 'filles', question: 'Après la division, les deux cellules filles…', type: 'choix', options: ['ont les mêmes chromosomes que la cellule mère', 'ont chacune la moitié des chromosomes', 'n’ont pas de noyau'], correct: 0, explication: 'Chaque chromosome s’est séparé en deux moitiés identiques : chaque cellule fille reçoit un lot complet.' },
  ],
  conclusionAttendue:
    'Les êtres vivants sont formés de cellules. Toute cellule a une membrane, un cytoplasme et un noyau ; la cellule végétale a en plus une paroi et une grande vacuole. La cellule d’épiderme d’oignon mesure environ 300 µm de long. Par la division cellulaire, une cellule mère donne deux cellules filles identiques : c’est ainsi qu’une racine grandit et que les êtres unicellulaires se multiplient (bourgeonnement de la levure, division en deux de la paramécie).',
  defis: [
    {
      id: 'bacteries',
      titre: 'Chasseur de bactéries',
      enonce: 'Obtiens une image nette des bactéries du yaourt au grossissement ×1000, et reconnais les deux sortes de bactéries.',
      reussi: (s) => {
        const vues = s.montage.identifiees.bacteries?.length ?? 0;
        return vues >= 2 ? { ok: true, message: 'Bravo : streptocoques en chaînes et lactobacilles en bâtonnets, à peine plus d’un millième de millimètre.' } : { ok: false, message: `${vues} sur 2. Il faut le ×100, une goutte d’huile, assez de lumière et une mise au point très fine.` };
      },
    },
    {
      id: 'taille',
      titre: 'Taille exacte',
      enonce: 'Obtiens par le comptage une longueur de cellule d’oignon à 10 % près de la valeur du modèle, et enregistre.',
      reussi: (s) => {
        const d = nettes(s, 'oignon').find((x) => x.taille != null && Math.abs(x.taille - 300) <= 30);
        return d ? { ok: true, message: `Bravo : ${d.compteDiametre} cellules sur ${texteUm(d.champ)}, soit ${texteUm(d.taille!)} par cellule.` } : { ok: false, message: 'Compte avec soin les cellules sur le trait rouge, image nette.' };
      },
    },
    {
      id: 'compteur',
      titre: 'Compteur de levures',
      enonce: 'Au ×40, compte exactement les levures du cadre et celles qui bourgeonnent, et enregistre.',
      reussi: (s) => {
        const d = nettes(s, 'levure').find((x) => x.objectif === 40 && x.vrai && x.compteIndividus === x.vrai.individus && x.compteDivision === x.vrai.division);
        return d ? { ok: true, message: `Bravo : ${d.compteDivision} levures sur ${d.compteIndividus} bourgeonnent.` } : { ok: false, message: 'Image nette au ×40 ; compte seulement à l’intérieur du cadre rouge.' };
      },
    },
    {
      id: 'racine',
      titre: 'Chasseur de divisions',
      enonce: 'Dans la pointe de racine au ×40, compte exactement les cellules du cadre et celles qui sont en train de se diviser, et enregistre.',
      reussi: (s) => {
        const d = nettes(s, 'racine').find((x) => x.objectif === 40 && x.vrai && x.compteIndividus === x.vrai.individus && x.compteDivision === x.vrai.division);
        return d ? { ok: true, message: `Bravo : ${d.compteDivision} cellules sur ${d.compteIndividus} se divisent. C’est dans la pointe de la racine que les cellules se multiplient : la racine grandit.` } : { ok: false, message: 'Image nette au ×40 ; une cellule en division a des chromosomes sombres et pas de noyau rond.' };
      },
    },
  ],
  limites: [
    'Les images de l’oculaire ne sont pas des photographies : elles sont calculées à l’échelle, à partir des tailles et des formes connues.',
    'Images dessinées à partir d’ordres de grandeur du cours (oignon 300 × 60 µm, élodée 130 × 42 µm, joue 60 µm, globule rouge 7,5 µm, levure 6 µm, bactérie 1 µm, paramécie 200 µm, racine 18 µm) ; les proportions de levures, de paramécies et de cellules de racine en division sont des hypothèses.',
    'L’optique est simplifiée : le flou, la lumière et l’effet de l’huile sont imités.',
    'La maquette de division ne montre que 4 chromosomes (16 chez l’oignon, 46 chez l’Homme) et des étapes simplifiées.',
  ],
  pistesLibres: ['Du ×40 au ×1000, observe le sang : que gagnes-tu, que perds-tu ?', 'Regarde l’élodée au ×400 : que font les chloroplastes ?', 'Au ×4, combien de cellules d’oignon sur le diamètre ? Trouves-tu la même taille ?', 'Déplace la lame : la proportion de levures qui bourgeonnent change-t-elle beaucoup ?', 'Compare la cellule de la joue et la cellule d’oignon : qu’ont-elles en commun, qu’est-ce qui les distingue ?'],
  exercicesComplementaires: [
    { titre: 'Taille réelle', enonce: 'Sur une photo au grossissement ×400, une levure mesure 2,4 mm. Taille réelle ?', reponse: '2,4 mm ÷ 400 = 0,006 mm = 6 µm.' },
    { titre: 'Champ', enonce: 'Au ×10 le champ mesure 1,8 mm. Combien au ×40 ?', reponse: '4 fois plus petit : 0,45 mm.' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const t = [...ms].reverse().find((x) => x.taille != null);
    const d = [...ms].reverse().find((x) => x.compteDivision != null && x.compteIndividus);
    const interpretation: string[] = [];
    if (t) interpretation.push(`Cellule d’oignon : ${t.compteDiametre} cellules sur ${texteUm(t.champ)}, soit environ ${texteUm(t.taille!)} de long.`);
    if (d && d.prep) interpretation.push(`${NOM_PREPARATION[d.prep]} : ${d.compteDivision} sur ${d.compteIndividus} en train de se multiplier (${Math.round((100 * d.compteDivision!) / d.compteIndividus!)} %).`);
    return {
      colonnes: ['n°', 'Lame', 'Gross.', 'Image', 'Taille', 'Comptés', 'En division'],
      lignes: s.mesures.map((m) => {
        const x = m.donnees;
        if (!x) return [String(m.n), '—', '—', '—', '—', '—', '—'];
        return [String(m.n), x.prep ? NOM_PREPARATION[x.prep] : '—', `×${x.grossissement}`, `${x.nette ? 'nette' : 'floue'}${x.colorant ? ', colorée' : ''}`, x.taille != null ? texteUm(x.taille) : '—', x.compteIndividus != null ? String(x.compteIndividus) : '—', x.compteDivision != null ? String(x.compteDivision) : '—'];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation,
    };
  },
  photos: (s) => s.montage.captures,
  montageInitial: () => microscopeDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
