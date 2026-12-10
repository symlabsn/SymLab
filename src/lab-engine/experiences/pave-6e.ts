/**
 * Mathématiques 6e, chapitre G8 « Géométrie dans l'espace » (référentiel `maths-6e`, fascicule
 * ADEM 6e v10.17). Atelier 3D : faces, arêtes et sommets du pavé droit, patron, volume mesuré en
 * cubes unité. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { paveDepart, type Pave } from '../models/pave/modele';
import type { MesurePave, ResultatPave } from '../models/pave/moteur';

type Etat = EtatSession<Pave, ResultatPave, MesurePave>;

const pleines = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesurePave => !!d && d.pleine);
const premiere = (s: Etat) => pleines(s)[0] ?? null;
/** Seconde boîte pleine : mêmes longueur et largeur que la première, autre hauteur. */
const autreHauteur = (s: Etat) => {
  const a = premiere(s);
  return a ? (pleines(s).find((d) => d.L === a.L && d.l === a.l && d.h !== a.h) ?? null) : null;
};

export const pave6e: DefinitionExperience<Pave, ResultatPave, MesurePave> = {
  id: 'pave-droit-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'pave-droit',
  modele: { id: 'pave-droit', version: '1.0.0', documentation: 'docs/lab/modeles/pave-droit.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G8',
  chapitreTitre: 'G8 · Géométrie dans l’espace',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g8-geometrie-dans-l-espace',
  titre: 'Le pavé droit : patron et volume',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment est fait un pavé droit, et combien de cubes de 1 cm³ peut-il contenir ?',
  objectifs: ['Compter les faces, les arêtes et les sommets d’un pavé droit.', 'Reconnaître le patron d’un pavé droit et calculer son aire.', 'Mesurer un volume en cubes unité et découvrir V = L × l × h.'],
  competences: ['Se représenter un solide', 'Passer de l’espace au plan (patron)', 'Mesurer un volume en cm³'],
  prerequis: ['Rectangle, aire du rectangle (G7)', 'Multiplication (A5)'],
  materiel: [
    { equipement: 'pave-carton', quantite: 1, role: 'Boîte à observer, déplier et remplir.' },
    { equipement: 'cubes-unite', quantite: 1, role: 'Mesurer le volume en cm³.' },
  ],
  securite: [],
  hypothese: { question: 'Si on double la hauteur de la boîte, son volume…', propositions: ['reste le même', 'double', 'quadruple'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la boîte et les cubes unité pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['pave-carton', 'cubes-unite'].every((x) => s.vus.includes(x)) },
    { id: 'faces', titre: 'Compte les faces', consigne: 'Touche chacune des faces de la boîte (tourne la vue en 3D ou utilise le patron en 2D).', aide: 'Il y en a de chaque côté, dessus et dessous.', fait: (s) => s.montage.facesVues.length === 6 },
    { id: 'patron', titre: 'Déplie la boîte', consigne: 'Déplie complètement la boîte : tu obtiens son patron.', aide: 'Bouton « Déplier en patron » ou curseur dans Réglages.', fait: (s) => s.montage.patronVu },
    { id: 'remplir', titre: 'Remplis la boîte', consigne: 'Replie la boîte, puis remplis-la de cubes unité : un cube, une rangée, puis des couches entières.', aide: 'Observe combien de cubes il faut par couche.', fait: (s) => s.resultat.pleine && s.montage.cubes > 0 },
    { id: 'noter', titre: 'Note le nombre de cubes', consigne: 'Quand la boîte est pleine, enregistre la mesure.', aide: 'Bouton « Enregistrer la mesure ».', fait: (s) => premiere(s) !== null },
    { id: 'hauteur', titre: 'Change la hauteur', consigne: 'Garde la longueur et la largeur, change la hauteur, remplis de nouveau et enregistre.', aide: 'Réglages : hauteur.', fait: (s) => autreHauteur(s) !== null },
  ],
  questions: [
    { id: 'aretes', question: 'Combien d’arêtes a un pavé droit ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 12, explication: '4 arêtes en haut, 4 en bas et 4 verticales : 12.' },
    { id: 'volume', question: 'Combien de cubes de 1 cm³ contenait ta première boîte pleine ?', type: 'nombre', unite: 'cm³', tolerance: 0, attendu: (s) => premiere(s)?.cubes ?? null, explication: 'C’est son volume : L × l × h.' },
    { id: 'aire', question: 'Quelle est l’aire du patron de ta première boîte ?', type: 'nombre', unite: 'cm²', tolerance: 0, attendu: (s) => premiere(s)?.airePatron ?? null, explication: 'Somme des aires des six rectangles : 2 × (L×l + L×h + l×h).' },
    { id: 'hauteur', question: 'Quand la hauteur change, le nombre de cubes…', type: 'choix', options: ['ne change pas', 'est multiplié par le même nombre que la hauteur', 'augmente de 1'], correct: 1, explication: 'Chaque couche contient L × l cubes ; il y a autant de couches que de centimètres de hauteur.' },
  ],
  conclusionAttendue: 'Un pavé droit a 6 faces rectangulaires, 12 arêtes et 8 sommets. Son patron est formé de six rectangles égaux deux à deux. Son volume est le nombre de cubes de 1 cm³ qui le remplissent : une couche contient L × l cubes et il y a h couches, donc V = L × l × h.',
  defis: [
    {
      id: 'cube-27',
      titre: 'Un cube de 27 cm³',
      enonce: 'Règle la boîte pour obtenir un cube qui contient exactement 27 cubes unité. Remplis-le et enregistre la mesure.',
      reussi: (s) => {
        const ok = pleines(s).some((d) => d.L === 3 && d.l === 3 && d.h === 3);
        return ok ? { ok: true, message: 'Bravo : 3 × 3 × 3 = 27. Le cube a ses trois dimensions égales.' } : { ok: false, message: 'Il faut une boîte cubique pleine de 27 cubes, enregistrée.' };
      },
    },
    {
      id: 'meme-volume',
      titre: 'Même volume, autre forme',
      enonce: 'Trouve un pavé de 24 cm³ qui n’est pas le 4 × 3 × 2 (dans aucun ordre). Remplis-le et enregistre.',
      reussi: (s) => {
        const d = pleines(s).find((x) => x.cubes === 24 && [x.L, x.l, x.h].sort().join() !== '2,3,4');
        return d ? { ok: true, message: `Bravo : ${d.L} × ${d.l} × ${d.h} = 24. Des pavés différents peuvent avoir le même volume.` } : { ok: false, message: 'Il faut une boîte pleine de 24 cubes, de dimensions différentes de 4, 3 et 2.' };
      },
    },
  ],
  limites: ['Dimensions entières de 1 à 6 cm : les cubes unité remplissent la boîte exactement.', 'Le patron montré est la croix ; il existe d’autres patrons du pavé droit.'],
  pistesLibres: ['Double la longueur, puis la largeur : que devient le volume ?', 'Construis le cube de 64 cm³ (4 × 4 × 4).'],
  exercicesComplementaires: [
    { titre: 'Volume', enonce: 'Une boîte mesure 5 cm × 4 cm × 3 cm. Quel est son volume ?', reponse: '5 × 4 × 3 = 60 cm³.' },
    { titre: 'Unités', enonce: 'Combien de cm³ y a-t-il dans 1 dm³ ?', reponse: '1 dm³ = 10 × 10 × 10 = 1 000 cm³ (soit 1 litre).' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees ? `${m.donnees.L} × ${m.donnees.l} × ${m.donnees.h} cm` : '—', m.donnees ? String(m.donnees.cubes) : '—', m.donnees?.pleine ? 'oui' : 'non']);
    const interpretation = pleines(s).map((d) => `${d.L} × ${d.l} = ${d.L * d.l} cubes par couche, ${d.h} couche(s) : ${d.cubes} cubes, soit ${d.cubes} cm³.`);
    return { colonnes: ['n°', 'Dimensions', 'Cubes comptés', 'Boîte pleine'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  montageInitial: () => paveDepart(4, 3, 2),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
