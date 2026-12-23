/**
 * SVT 6e, leçon L6 « Déplacement chez les animaux », atelier d'anatomie (complément « qualité des
 * simulations 3D » du 23/12/2026). Cinq vertébrés en 3D : l'élève passe du corps entier au
 * squelette, aux muscles et aux organes, touche chaque partie pour lire son rôle, compte les
 * battements du cœur au repos puis en mouvement, et reconnaît les parties dans un quiz.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { ANIMAUX_IDS, animal, atelierDepart, vu, type Atelier, type IdAnimal } from '../models/anatomie/modele';
import type { MesureAnatomie, ResultatAnatomie } from '../models/anatomie/moteur';

type Etat = EtatSession<Atelier, ResultatAnatomie, MesureAnatomie>;
const comptes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureAnatomie => !!d && d.parMinute != null);
const mesure = (s: Etat, id: IdAnimal, etat: 'repos' | 'mouvement') => comptes(s).filter((d) => d.animal === id && d.etat === etat).at(-1) ?? null;
const dehors = (s: Etat) => s.montage.vues.filter((v) => v.split('|')[1] === 'entier').length;
/** Un animal est ouvert en entier quand ses trois couches (squelette, muscles, organes) ont été vues. */
const ouverts = (s: Etat) => ANIMAUX_IDS.filter((id) => ['squelette', 'muscles', 'organes'].every((c) => s.montage.couches.includes(`${id}|${c}`)));
const RESPIRE: [IdAnimal, string][] = [['cheval', 'poumons'], ['tilapia', 'branchies'], ['grenouille', 'poumons']];
const respirations = (s: Etat) => RESPIRE.filter(([id, p]) => vu(s.montage, id, 'organes', p));

export const anatomie6e: DefinitionExperience<Atelier, ResultatAnatomie, MesureAnatomie> = {
  id: 'anatomie-animale-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'anatomie-animale',
  modele: { id: 'anatomie-animale', version: '1.0.0', documentation: 'docs/lab/modeles/anatomie-animale.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L6',
  chapitreTitre: 'L6 · Déplacement chez les animaux',
  chapitreUrl: '/bibliotheque/6e/svt/l6-deplacement-chez-les-animaux',
  titre: 'Atelier d’anatomie : à l’intérieur des animaux',
  dureeMinutes: 50,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Qu’y a-t-il sous la peau du cheval, de la poule, du pigeon, du tilapia et de la grenouille, et à quoi sert chaque partie ?',
  objectifs: [
    'Nommer les parties visibles du corps d’un animal et dire à quoi elles servent.',
    'Reconnaître les principaux os, muscles et organes d’un vertébré.',
    'Comparer les organes qui prennent le dioxygène dans l’air et dans l’eau.',
    'Mesurer une fréquence cardiaque et la comparer entre animaux, au repos et en mouvement.',
  ],
  competences: ['Observer', 'Nommer et légender', 'Compter et calculer', 'Comparer', 'Conclure'],
  prerequis: ['Groupes de vertébrés (L2)', 'Multiplier un nombre entier par 2 ou par 4'],
  materiel: [
    { equipement: 'modeles-anatomie', quantite: 5, role: 'Cheval, poule, pigeon, tilapia et grenouille en 3D.' },
    { equipement: 'calques-anatomie', quantite: 1, role: 'Couches : corps, transparent, squelette, muscles, organes.' },
    { equipement: 'stethoscope', quantite: 1, role: 'Écouter le cœur et compter ses battements pendant 15, 30 ou 60 s.' },
    { equipement: 'quiz-anatomie', quantite: 1, role: 'Reconnaître une partie éclairée sur le modèle.' },
  ],
  securite: ['Ces modèles remplacent la dissection : aucun animal n’est utilisé.', 'Devant un animal vivant, on observe sans le gêner et on se lave les mains après l’avoir touché.'],
  hypothese: {
    question: 'Au repos, quel cœur bat le plus vite : celui du cheval (450 kg) ou celui de la poule (2 kg) ?',
    propositions: ['Celui de la poule', 'Celui du cheval', 'Les deux battent à la même vitesse'],
  },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les modèles, les calques d’anatomie, le stéthoscope et le quiz.', aide: 'Dans la boîte à matériel.', fait: (s) => ['modeles-anatomie', 'calques-anatomie', 'stethoscope', 'quiz-anatomie'].every((x) => s.vus.includes(x)) },
    { id: 'dehors', titre: 'Le corps vu de l’extérieur', consigne: 'Dans la couche « Corps », touche au moins quatre parties et lis leur rôle.', aide: 'Touche le modèle, une légende ou la liste « Anatomie » des réglages.', fait: (s) => dehors(s) >= 4 },
    { id: 'couches', titre: 'Sous la peau', consigne: 'Pour un même animal, affiche le squelette, puis les muscles, puis les organes. Fais-le bouger.', aide: 'Boutons « Squelette », « Muscles », « Organes » sous la scène.', fait: (s) => ouverts(s).length >= 1 },
    { id: 'respirer', titre: 'Trouve l’organe qui respire', consigne: 'Dans la couche « Organes », touche les poumons du cheval, les branchies du tilapia et les poumons de la grenouille.', aide: 'L’onglet « Fonctions » des réglages range les organes par rôle.', fait: (s) => respirations(s).length === 3 },
    { id: 'coeur', titre: 'Compte les battements du cœur', consigne: 'Compte le cœur de trois animaux au repos, calcule les battements par minute et enregistre chaque mesure.', aide: '« Compter le cœur », puis « Enregistrer la mesure ». En 15 s, multiplie par 4.', fait: (s) => new Set(comptes(s).filter((d) => d.etat === 'repos').map((d) => d.animal)).size >= 3 },
    { id: 'quiz', titre: 'Reconnais les parties', consigne: 'Lance le quiz et reconnais six parties.', aide: 'Réglages, onglet « Quiz ». Change de couche ou d’animal entre deux questions.', fait: (s) => s.montage.quiz.justes.length >= 6 },
  ],
  questions: [
    { id: 'minute', question: 'On compte 9 battements en 15 secondes chez le cheval. Combien cela fait-il par minute ?', type: 'nombre', unite: 'battements par minute', tolerance: 0, attendu: () => 36, explication: 'Une minute contient 4 fois 15 secondes : 9 × 4 = 36.' },
    { id: 'eau', question: 'Quel organe permet au tilapia de prendre le dioxygène de l’eau ?', type: 'choix', options: ['Les branchies', 'La vessie gazeuse', 'Les poumons'], correct: 0, explication: 'L’eau passe entre les filaments rouges des branchies et leur donne son dioxygène. La vessie gazeuse sert à flotter.' },
    { id: 'commun', question: 'Qu’est-ce que ces cinq animaux ont en commun ?', type: 'choix', options: ['Une colonne vertébrale', 'Des poumons', 'Des poils'], correct: 0, explication: 'Tous ont une colonne vertébrale : ce sont des vertébrés. Le tilapia n’a pas de poumons et seul le cheval a des poils.' },
    { id: 'gesier', question: 'La poule n’a pas de dents. Quel organe broie les graines ?', type: 'choix', options: ['Le jabot', 'Le gésier', 'Le foie'], correct: 1, explication: 'Le gésier est un estomac très musclé où de petits cailloux écrasent les graines. Le jabot ne fait que les garder.' },
    { id: 'bouger', question: 'Comment un muscle fait-il bouger un os ?', type: 'choix', options: ['Il le tire en se raccourcissant', 'Il le pousse en s’allongeant', 'Il le gonfle d’air'], correct: 0, explication: 'Un muscle ne fait que tirer : il se raccourcit et entraîne l’os par un tendon. Un autre muscle le ramène.' },
  ],
  conclusionAttendue:
    'Le cheval, la poule, le pigeon, le tilapia et la grenouille sont des vertébrés : ils ont un squelette avec une colonne vertébrale, des muscles qui tirent sur les os, un cœur et un tube digestif. Certains organes changent avec le milieu et le mode de vie : le tilapia prend le dioxygène de l’eau avec ses branchies, les autres prennent celui de l’air avec leurs poumons, et la grenouille respire aussi par la peau. Le cœur d’un petit oiseau bat plus vite que celui d’un grand cheval, et il accélère quand l’animal se déplace.',
  defis: [
    {
      id: 'effort',
      titre: 'Le cœur à l’effort',
      enonce: 'Mesure le cœur du pigeon au repos puis en vol. Par combien sa fréquence est-elle multipliée ? Réponds avec un nombre entier.',
      reponse: { label: 'Multipliée par', unite: 'fois' },
      reussi: (s) => {
        const r = mesure(s, 'pigeon', 'repos');
        const v = mesure(s, 'pigeon', 'mouvement');
        if (!r || !v) return { ok: false, message: `Il manque une mesure : ${[!r && 'pigeon au repos', !v && 'pigeon en vol'].filter(Boolean).join(' et ')}.` };
        const k = Number(String(s.reponseDefi).replace(',', '.'));
        const juste = Math.round((v.parMinute ?? 0) / (r.parMinute ?? 1));
        return k === juste ? { ok: true, message: `Bravo : ${v.parMinute} ÷ ${r.parMinute} ≈ ${juste}. En vol, les muscles des ailes demandent beaucoup de dioxygène : le sang doit circuler plus vite.` } : { ok: false, message: `Divise la fréquence en vol (${v.parMinute}) par la fréquence au repos (${r.parMinute}), puis arrondis.` };
      },
    },
    {
      id: 'intestin',
      titre: 'Mangeurs de végétaux',
      enonce: 'Trouve dans chaque corps la partie qui permet au cheval et au tilapia de digérer des végétaux : touche le cæcum du cheval et l’intestin du tilapia.',
      reussi: (s) => {
        const c = vu(s.montage, 'cheval', 'organes', 'caecum');
        const t = vu(s.montage, 'tilapia', 'organes', 'intestin');
        return c && t ? { ok: true, message: 'Bravo : les végétaux sont longs à digérer. Le cheval a un énorme cæcum plein de microbes, le tilapia un intestin très long enroulé en spirale.' } : { ok: false, message: `Encore à trouver : ${[!c && 'le cæcum du cheval', !t && 'l’intestin du tilapia'].filter(Boolean).join(' et ')}.` };
      },
    },
    {
      id: 'saut',
      titre: 'Le ressort de la grenouille',
      enonce: 'Fais sauter la grenouille, puis trouve les trois longs segments osseux qui se déplient : fémur, os de la jambe, os de la cheville.',
      reussi: (s) => {
        const reste = ([['femur', 'le fémur'], ['tibia', 'l’os de la jambe'], ['tarse', 'l’os de la cheville']] as [string, string][]).filter(([p]) => !vu(s.montage, 'grenouille', 'squelette', p)).map(([, n]) => n);
        return reste.length ? { ok: false, message: `Couche « Squelette » de la grenouille, encore à toucher : ${reste.join(', ')}.` } : { ok: true, message: 'Bravo : pliée en Z, la patte arrière se déplie d’un coup comme un ressort. Un segment de plus, c’est un saut plus long.' };
      },
    },
  ],
  limites: [
    'Fréquences cardiaques moyennes d’animaux adultes au calme : elles changent avec l’âge, la peur, la température et l’effort.',
    'Le tilapia et la grenouille ont la température de leur milieu : les valeurs données sont celles d’un milieu à 25 °C environ.',
    'Les petits animaux sont agrandis sur le podium pour que l’on voie bien leurs organes ; l’agrandissement est indiqué.',
    'Les organes sont simplifiés et leurs couleurs renforcées ; les veines sont en bleu par convention de schéma.',
  ],
  pistesLibres: [
    'Cherche le même os chez les cinq animaux : l’humérus existe-t-il chez le tilapia ?',
    'Compare le cœur du cheval au repos et au galop : par combien sa fréquence est-elle multipliée ?',
    'Compare le bréchet de la poule et celui du pigeon : lequel vole le mieux ?',
  ],
  exercicesComplementaires: [
    { titre: 'Compter vite', enonce: 'Chez une poule au calme, on compte environ 69 battements en 15 s. Combien cela fait-il par minute ?', reponse: '69 × 4 = 276 battements par minute.' },
    { titre: 'Hors de l’eau', enonce: 'Pourquoi un tilapia sorti de l’eau étouffe-t-il, alors que l’air contient beaucoup de dioxygène ?', reponse: 'Hors de l’eau, les filaments des branchies se collent entre eux et sèchent : ils ne peuvent plus prendre le dioxygène.' },
    { titre: 'Un sac d’air utile', enonce: 'La vessie gazeuse du tilapia est pleine de gaz. Sert-elle à respirer ?', reponse: 'Non : elle l’aide à flotter à la profondeur voulue. Il respire avec ses branchies.' },
  ],
  analyse: (s) => {
    const l = comptes(s);
    const interpretation: string[] = [];
    const repos = ANIMAUX_IDS.map((id) => mesure(s, id, 'repos')).filter((d): d is MesureAnatomie => !!d);
    if (repos.length >= 2) {
      const t = [...repos].sort((a, b) => (a.parMinute ?? 0) - (b.parMinute ?? 0));
      interpretation.push(`Au repos, le cœur le plus lent est celui de ${animal(t[0].animal).article} (${t[0].parMinute} par minute), le plus rapide celui de ${animal(t.at(-1)!.animal).article} (${t.at(-1)!.parMinute} par minute).`);
    }
    for (const id of ['cheval', 'pigeon'] as IdAnimal[]) {
      const [r, m] = [mesure(s, id, 'repos'), mesure(s, id, 'mouvement')];
      if (r && m) interpretation.push(`${animal(id).nom} : la fréquence passe de ${r.parMinute} à ${m.parMinute} ${animal(id).coeur.quand}, environ ${Math.round((m.parMinute ?? 0) / (r.parMinute ?? 1))} fois plus.`);
    }
    if (!l.length) interpretation.push('Compte les battements du cœur d’un animal et enregistre la mesure.');
    return {
      colonnes: ['n°', 'Animal', 'Groupe', 'État', 'Durée', 'Battements', 'Par minute'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—'];
        return [String(m.n), d.nom, d.groupe, d.etat === 'repos' ? 'au repos' : (animal(d.animal).coeur.quand ?? 'en mouvement'), d.duree != null ? `${d.duree} s` : '—', d.battements != null ? String(d.battements) : '—', d.parMinute != null ? String(d.parMinute) : '—'];
      }),
      axes: { x: { nom: 'durée', unite: 's' }, y: { nom: 'battements', unite: '' } },
      series: [],
      interpretation,
    };
  },
  montageInitial: (_mode, _defi, graine) => atelierDepart(graine),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
