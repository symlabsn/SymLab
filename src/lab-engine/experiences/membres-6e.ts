/**
 * SVT 6e, leçon L6 « Déplacement chez les animaux ».
 * Atelier : modèles articulés de quatre animaux ; mesurer les membres antérieur et postérieur,
 * comparer leurs longueurs, observer le mode d'appui, lever une patte pour voir les articulations.
 * Longueurs de modèles schématiques (ordres de grandeur). Contenu original SymLab, à relire par un
 * professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { NOM_APPUI, animal, atelierDepart, texteCm, type Atelier } from '../models/membres/modele';
import type { MesureMembres, ResultatMembres } from '../models/membres/moteur';

type Etat = EtatSession<Atelier, ResultatMembres, MesureMembres>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureMembres => !!d);
const complets = (s: Etat) => new Set(toutes(s).filter((d) => d.rapport != null).map((d) => d.animal));
const appuisJustes = (s: Etat) => new Set(toutes(s).filter((d) => d.appui && d.appui === animal(d.animal).appui).map((d) => d.animal));
const virgule = (x: number | null) => (x == null ? '—' : String(x).replace('.', ','));

export const membres6e: DefinitionExperience<Atelier, ResultatMembres, MesureMembres> = {
  id: 'membres-deplacement-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'membres-animaux',
  modele: { id: 'membres-animaux', version: '1.0.0', documentation: 'docs/lab/modeles/membres-animaux.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L6',
  chapitreTitre: 'L6 · Déplacement chez les animaux',
  chapitreUrl: '/bibliotheque/6e/svt/l6-deplacement-chez-les-animaux',
  titre: 'Membres et déplacement',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment la forme des membres d’un animal est-elle en rapport avec sa façon de se déplacer ?',
  objectifs: ['Décrire un membre locomoteur : trois segments articulés.', 'Comparer les membres antérieurs et postérieurs d’un coureur, d’un marcheur et d’un sauteur.', 'Reconnaître les modes d’appui plantigrade, digitigrade et onguligrade.'],
  competences: ['Observer', 'Mesurer', 'Calculer un rapport', 'Comparer et conclure'],
  prerequis: ['Groupes de vertébrés (L2)'],
  materiel: [
    { equipement: 'modeles-animaux', quantite: 4, role: 'Modèles articulés : cheval, chien, Homme, grenouille.' },
    { equipement: 'metre-ruban', quantite: 1, role: 'Mesure chaque segment d’un membre.' },
    { equipement: 'loupe', quantite: 1, role: 'Observe la partie du membre qui touche le sol.' },
  ],
  securite: ['Sur un animal vivant, on observe sans le gêner ni le blesser ; on ne manipule pas un animal inconnu.'],
  hypothese: { question: 'Un animal qui se déplace en sautant a…', propositions: ['des membres postérieurs beaucoup plus longs que les antérieurs', 'quatre membres de même longueur', 'des membres antérieurs plus longs que les postérieurs'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les modèles, le mètre ruban et la loupe.', aide: 'Dans la boîte à matériel.', fait: (s) => ['modeles-animaux', 'metre-ruban', 'loupe'].every((x) => s.vus.includes(x)) },
    { id: 'mesures', titre: 'Mesure les membres', consigne: 'Pour au moins trois animaux, mesure le membre antérieur et le membre postérieur, puis enregistre.', aide: 'Choisis l’animal dans les réglages, puis « Mesurer l’antérieur » et « Mesurer le postérieur ».', fait: (s) => complets(s).size >= 3 },
    { id: 'appuis', titre: 'Observe les appuis', consigne: 'Pour le cheval, le chien et l’Homme, regarde la partie orange au contact du sol, choisis le mode d’appui et enregistre.', aide: 'Toute la plante, les doigts, ou un sabot ?', fait: (s) => toutes(s).filter((d) => d.appui).map((d) => d.animal).filter((v, i, t) => t.indexOf(v) === i).length >= 3 },
    { id: 'articulations', titre: 'Fais jouer les articulations', consigne: 'Lève une patte : quels segments bougent les uns par rapport aux autres ?', aide: 'Bouton « Lever une patte ».', fait: (s) => s.montage.articulationVue },
  ],
  questions: [
    { id: 'rapport', question: 'Pour la grenouille, combien vaut « longueur du postérieur ÷ longueur de l’antérieur » (au centième) ?', type: 'nombre', unite: '', tolerance: 0.02, attendu: () => 3.22, explication: '11,6 cm ÷ 3,6 cm ≈ 3,22 : le membre postérieur est plus de trois fois plus long.' },
    { id: 'cheval', question: 'Quel est le mode d’appui du cheval ?', type: 'choix', options: ['plantigrade', 'digitigrade', 'onguligrade'], correct: 2, explication: 'Le cheval marche sur l’extrémité d’un doigt protégée par un sabot.' },
    { id: 'segments', question: 'Combien de segments articulés compte un membre ?', type: 'choix', options: ['deux', 'trois', 'cinq'], correct: 1, explication: 'Bras, avant-bras, main ; cuisse, jambe, pied.' },
  ],
  conclusionAttendue: 'Un membre est formé de trois segments articulés. Chez le sauteur (grenouille), les membres postérieurs sont beaucoup plus longs que les antérieurs ; le coureur (cheval) a des membres longs et ne touche le sol que par un sabot. La forme des membres est en rapport avec le mode de déplacement : c’est une adaptation.',
  defis: [
    {
      id: 'sauteur',
      titre: 'Trouve le sauteur',
      enonce: 'Par la mesure, trouve l’animal dont le membre postérieur est plus de deux fois plus long que l’antérieur, et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => (x.rapport ?? 0) > 2);
        return d ? { ok: true, message: `Bravo : ${d.nom}, rapport ${virgule(d.rapport)}. Les longs membres postérieurs propulsent le saut.` } : { ok: false, message: 'Mesure les deux membres de chaque animal et compare.' };
      },
    },
    {
      id: 'appuis',
      titre: 'Trois appuis',
      enonce: 'Enregistre le bon mode d’appui pour le cheval, le chien et l’Homme.',
      reussi: (s) => {
        const ok = appuisJustes(s);
        const manquants = ['cheval', 'chien', 'homme'].filter((x) => !ok.has(x));
        return manquants.length === 0 ? { ok: true, message: 'Bravo : onguligrade, digitigrade, plantigrade.' } : { ok: false, message: `Encore à trouver : ${manquants.map((x) => animal(x).nom).join(', ')}.` };
      },
    },
  ],
  limites: ['Longueurs de modèles schématiques (adulte de taille moyenne) : des ordres de grandeur supposés, à vérifier sur de vrais squelettes.', 'Les modèles ne marchent pas : seules la forme et les articulations sont représentées.'],
  pistesLibres: ['Compare le rapport postérieur ÷ antérieur du cheval et du chien : les coureurs se ressemblent-ils ?', 'Pourquoi le rapport de l’Homme est-il plus grand que celui du chien ?'],
  exercicesComplementaires: [
    { titre: 'Rapport', enonce: 'Un lièvre a un membre antérieur de 15 cm et un postérieur de 30 cm. Calcule le rapport. Est-il plutôt sauteur ?', reponse: '30 ÷ 15 = 2 : oui, ses membres postérieurs sont deux fois plus longs.' },
    { titre: 'Appui', enonce: 'Le chat marche sur ses doigts. Quel est son mode d’appui ?', reponse: 'Digitigrade.' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const dernier = ms.filter((d) => d.rapport != null).at(-1);
    return {
      colonnes: ['n°', 'Animal', 'Antérieur', 'Postérieur', 'Post. ÷ ant.', 'Appui noté'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
        return [String(m.n), d.nom, d.anterieur != null ? texteCm(d.anterieur) : '—', d.posterieur != null ? texteCm(d.posterieur) : '—', virgule(d.rapport), d.appui ? NOM_APPUI[d.appui].split(' (')[0] : '—'];
      }),
      axes: { x: { nom: 'antérieur', unite: 'cm' }, y: { nom: 'postérieur', unite: 'cm' } },
      series: [],
      interpretation: dernier ? [`${dernier.nom} : postérieur ÷ antérieur = ${virgule(dernier.rapport)}.`, (dernier.rapport ?? 0) > 2 ? 'Membres postérieurs bien plus longs : adaptation au saut.' : 'Membres de longueurs voisines.'] : [],
    };
  },
  montageInitial: () => atelierDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
