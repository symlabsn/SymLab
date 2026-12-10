/**
 * SVT 6e, leçon L7 « Introduction aux notions de cellule et de division cellulaire ».
 * Atelier : microscope optique ; épiderme d'oignon (cellules, noyau après coloration, taille
 * réelle), levures qui bourgeonnent, paramécies qui se divisent en deux. Contenu original SymLab,
 * à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { NOM_PREPARATION, microscopeDepart, texteUm, type Microscope } from '../models/cellules/modele';
import type { MesureCellules, ResultatCellules } from '../models/cellules/moteur';

type Etat = EtatSession<Microscope, ResultatCellules, MesureCellules>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCellules => !!d);
const nettes = (s: Etat, p: MesureCellules['prep']) => toutes(s).filter((d) => d.prep === p && d.nette);

export const cellules6e: DefinitionExperience<Microscope, ResultatCellules, MesureCellules> = {
  id: 'cellules-microscope-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'microscope-optique',
  modele: { id: 'microscope-optique', version: '1.0.0', documentation: 'docs/lab/modeles/microscope-optique.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L7',
  chapitreTitre: 'L7 · Cellule et division cellulaire',
  chapitreUrl: '/bibliotheque/6e/svt/l7-introduction-aux-notions-de-cellule-et-de-division-cellulaire',
  titre: 'Au microscope : cellules et divisions',
  dureeMinutes: 45,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De quoi est formé l’épiderme d’oignon, quelle taille ont ses cellules, et comment des êtres unicellulaires se multiplient-ils ?',
  objectifs: ['Utiliser le microscope : du plus faible grossissement au plus fort, mise au point.', 'Observer des cellules et leur noyau ; calculer la taille réelle d’une cellule.', 'Reconnaître le bourgeonnement (levure) et la division en deux (paramécie).'],
  competences: ['Utiliser un instrument', 'Observer', 'Calculer une taille réelle', 'Compter'],
  prerequis: ['Multiplier et diviser ; 1 mm = 1 000 µm'],
  materiel: [
    { equipement: 'microscope', quantite: 1, role: 'Oculaire ×10, objectifs ×4, ×10 et ×40.' },
    { equipement: 'lames', quantite: 3, role: 'Épiderme d’oignon, levures, infusion de paramécies.' },
    { equipement: 'bleu-methylene', quantite: 1, role: 'Colorant qui rend les noyaux visibles.' },
  ],
  securite: ['Le bleu de méthylène tache : blouse, et une goutte suffit.', 'Au ×40, n’utilise que la vis micrométrique : l’objectif pourrait écraser la lame.', 'Ne regarde jamais le soleil dans un microscope à miroir.'],
  hypothese: { question: 'Au microscope, l’épiderme d’oignon apparaîtra…', propositions: ['comme une pellicule lisse et uniforme', 'formé de petites unités serrées les unes contre les autres', 'formé de fibres comme un tissu'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le microscope, les lames et le colorant.', aide: 'Dans la boîte à matériel.', fait: (s) => ['microscope', 'lames', 'bleu-methylene'].every((x) => s.vus.includes(x)) },
    { id: 'net', titre: 'Une image nette', consigne: 'Pose la lame d’épiderme d’oignon ; à l’objectif ×4, tourne la vis macrométrique jusqu’à une image nette, puis enregistre.', aide: 'Macro + ou Macro − ; regarde dans l’oculaire.', fait: (s) => nettes(s, 'oignon').length >= 1 },
    { id: 'noyau', titre: 'Colore et grossis', consigne: 'Colore, passe au ×10 puis au ×40 (vis micrométrique seulement) et enregistre une image nette.', aide: 'Les noyaux apparaissent en bleu foncé.', fait: (s) => nettes(s, 'oignon').some((d) => d.colorant && d.objectif === 40) },
    { id: 'taille', titre: 'Mesure une cellule', consigne: 'Au ×10, compte les cellules alignées sur le trait rouge (le diamètre du champ), note ce nombre et enregistre.', aide: 'Taille réelle = diamètre du champ ÷ nombre de cellules.', fait: (s) => nettes(s, 'oignon').some((d) => d.taille != null) },
    { id: 'division', titre: 'Des cellules qui se multiplient', consigne: 'Observe les levures au ×40 (compte dans le cadre) ou les paramécies au ×10 : note combien tu en vois et combien se divisent, puis enregistre.', aide: 'Levure : un petit bourgeon collé ; paramécie : étranglée en son milieu.', fait: (s) => toutes(s).some((d) => d.nette && (d.prep === 'levure' || d.prep === 'paramecie') && d.compteIndividus != null && d.compteDivision != null) },
  ],
  questions: [
    { id: 'gross', question: 'Oculaire ×10 et objectif ×40 : quel est le grossissement total ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 400, explication: '10 × 40 = 400.' },
    { id: 'taille', question: 'Champ de 1,8 mm et 6 cellules sur le diamètre : longueur d’une cellule, en µm ?', type: 'nombre', unite: 'µm', tolerance: 1, attendu: () => 300, explication: '1,8 mm = 1 800 µm ; 1 800 ÷ 6 = 300 µm.' },
    { id: 'noyau', question: 'Pourquoi colore-t-on la préparation ?', type: 'choix', options: ['pour que les noyaux deviennent visibles', 'pour grossir les cellules', 'pour tuer les cellules'], correct: 0, explication: 'Le colorant se fixe sur le noyau, presque invisible sans lui.' },
    { id: 'levure', question: 'Comment se multiplie la levure ?', type: 'choix', options: ['par division en deux', 'par bourgeonnement', 'par graines'], correct: 1, explication: 'Un petit bourgeon pousse sur la cellule, grossit puis se détache.' },
  ],
  conclusionAttendue: 'L’épiderme d’oignon est formé de cellules (paroi, cytoplasme, noyau visible après coloration) d’environ 300 µm de long. Les êtres unicellulaires se multiplient par division cellulaire : la levure par bourgeonnement, la paramécie par division en deux.',
  defis: [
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
  ],
  limites: ['Images dessinées à partir d’ordres de grandeur du cours (oignon 300 × 60 µm, levure 6 µm, paramécie 200 µm) ; les proportions de levures qui bourgeonnent et de paramécies en division sont des hypothèses.', 'Pas de vraie optique : le flou est imité.'],
  pistesLibres: ['Au ×4, combien de cellules d’oignon sur le diamètre ? Trouves-tu la même taille ?', 'Déplace la lame : la proportion de levures qui bourgeonnent change-t-elle beaucoup ?'],
  exercicesComplementaires: [
    { titre: 'Taille réelle', enonce: 'Sur une photo au grossissement ×400, une levure mesure 2,4 mm. Taille réelle ?', reponse: '2,4 mm ÷ 400 = 0,006 mm = 6 µm.' },
    { titre: 'Champ', enonce: 'Au ×10 le champ mesure 1,8 mm. Combien au ×40 ?', reponse: '4 fois plus petit : 0,45 mm.' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const d = [...ms].reverse().find((x) => x.taille != null || x.compteDivision != null);
    return {
      colonnes: ['n°', 'Lame', 'Gross.', 'Image', 'Taille', 'Comptés', 'En division'],
      lignes: s.mesures.map((m) => {
        const x = m.donnees;
        if (!x) return [String(m.n), '—', '—', '—', '—', '—', '—'];
        return [String(m.n), x.prep ? NOM_PREPARATION[x.prep] : '—', `×${x.grossissement}`, `${x.nette ? 'nette' : 'floue'}${x.colorant ? ', colorée' : ''}`, x.taille != null ? texteUm(x.taille) : '—', x.compteIndividus != null ? String(x.compteIndividus) : '—', x.compteDivision != null ? String(x.compteDivision) : '—'];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: d ? [d.taille != null ? `Cellule d’oignon : environ ${texteUm(d.taille)} de long.` : `${d.compteDivision} sur ${d.compteIndividus} en train de se multiplier.`] : [],
    };
  },
  montageInitial: () => microscopeDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
