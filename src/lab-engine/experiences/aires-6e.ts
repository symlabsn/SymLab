/**
 * Mathématiques 6e, chapitre G7 « Aires » (référentiel `maths-6e`, fascicule ADEM 6e v10.17).
 * Atelier : formes en carton sur une plaque quadrillée en cm ; aire par comptage de carreaux,
 * triangle doublé, encadrement de l'aire du disque, aire et périmètre. Contenu original SymLab,
 * à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { airesDepart, type Aires, type Forme } from '../models/aires/modele';
import type { MesureAires, ResultatAires } from '../models/aires/moteur';

type Etat = EtatSession<Aires, ResultatAires, MesureAires>;

const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureAires => !!d);
const comptee = (s: Etat, f: Forme, double = false) => toutes(s).find((d) => d.forme === f && d.compte && d.double === double) ?? null;
const fr = (v: number) => String(Math.round(v * 100) / 100).replace('.', ',');

export const aires6e: DefinitionExperience<Aires, ResultatAires, MesureAires> = {
  id: 'aires-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'aires-quadrillage',
  modele: { id: 'aires-quadrillage', version: '1.0.0', documentation: 'docs/lab/modeles/aires-quadrillage.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G7',
  chapitreTitre: 'G7 · Aires',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g7-aires',
  titre: 'Mesurer des aires sur une plaque quadrillée',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment mesurer l’aire d’une surface, même quand elle n’est pas rectangulaire ?',
  objectifs: ['Mesurer une aire en comptant des carreaux de 1 cm².', 'Comprendre pourquoi l’aire d’un triangle est la moitié de celle d’un rectangle.', 'Encadrer l’aire d’un disque et la comparer à π × r × r.', 'Distinguer aire et périmètre.'],
  competences: ['Mesurer une aire', 'Justifier une formule', 'Distinguer deux grandeurs'],
  prerequis: ['Polygones (G6) et cercle (G2)', 'Multiplication des décimaux'],
  materiel: [
    { equipement: 'plaque-quadrillee', quantite: 1, role: 'Compter les carreaux de 1 cm² recouverts par une forme.' },
    { equipement: 'formes-carton', quantite: 1, role: 'Rectangle, triangle, losange, trapèze et disque aux dimensions réglables.' },
  ],
  securite: [],
  hypothese: { question: 'Un triangle rectangle de côtés 6 cm et 4 cm recouvre…', propositions: ['autant de carreaux que le rectangle 6 × 4', 'la moitié', 'le quart'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche la plaque quadrillée et les formes en carton pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['plaque-quadrillee', 'formes-carton'].every((x) => s.vus.includes(x)) },
    { id: 'rectangle', titre: 'Compte les carreaux du rectangle', consigne: 'Pose le rectangle, active « Compter les carreaux » puis enregistre la mesure.', aide: 'Un carreau vert est entièrement recouvert.', fait: (s) => comptee(s, 'rectangle') !== null },
    { id: 'triangle', titre: 'Compte ceux du triangle', consigne: 'Pose le triangle (décalage 0 : triangle rectangle), compte les carreaux et enregistre.', aide: 'Des carreaux sont coupés (jaunes) : l’aire est seulement encadrée.', fait: (s) => comptee(s, 'triangle') !== null },
    { id: 'double', titre: 'Double le triangle', consigne: 'Double le triangle : avec sa copie retournée, il forme un rectangle. Compte et enregistre.', aide: 'Bouton « Doubler la forme ».', fait: (s) => comptee(s, 'triangle', true) !== null },
    { id: 'disque', titre: 'Encadre l’aire d’un disque', consigne: 'Pose le disque, compte les carreaux entiers et coupés, et enregistre.', aide: 'L’aire est entre le nombre de carreaux verts et le nombre total de carreaux colorés.', fait: (s) => comptee(s, 'disque') !== null },
    { id: 'contour', titre: 'Mesure un périmètre', consigne: 'Reviens au rectangle, active « Suivre le contour » et enregistre.', aide: 'Le périmètre est la longueur du contour, en cm (et non en cm²).', fait: (s) => toutes(s).some((d) => d.forme === 'rectangle' && d.contour) },
  ],
  questions: [
    { id: 'rect', question: 'Quelle est l’aire du rectangle que tu as mesuré ?', type: 'nombre', unite: 'cm²', tolerance: 0, attendu: (s) => comptee(s, 'rectangle')?.aire ?? null, explication: 'Autant de carreaux que longueur × largeur.' },
    { id: 'tri', question: 'Quelle est l’aire du triangle que tu as mesuré ?', type: 'nombre', unite: 'cm²', tolerance: 0, attendu: (s) => (comptee(s, 'triangle') ?? comptee(s, 'triangle', true))?.aire ?? null, explication: 'Doublé, il forme un parallélogramme de même base et même hauteur : son aire est (base × hauteur) : 2.' },
    { id: 'moitie', question: 'Le triangle rectangle recouvre, par rapport au rectangle de mêmes côtés…', type: 'choix', options: ['le double', 'la moitié', 'le tiers'], correct: 1, explication: 'Deux triangles identiques forment le rectangle.' },
    { id: 'disque', question: 'Calcule l’aire de ton disque avec π ≈ 3,14 (au dixième près).', type: 'nombre', unite: 'cm²', tolerance: 0.2, attendu: (s) => comptee(s, 'disque')?.aire ?? null, explication: 'A = π × r × r ; cette valeur est bien entre les deux nombres de carreaux comptés.' },
  ],
  conclusionAttendue: 'L’aire d’une surface est le nombre de carreaux de 1 cm² qu’elle recouvre. Pour un rectangle on les compte exactement : L × l. Un triangle est la moitié d’un parallélogramme de même base et même hauteur : (b × h) : 2. Quand des carreaux sont coupés, le comptage encadre l’aire, comme pour le disque (π × r × r). Le périmètre, longueur du contour, est une autre grandeur : il se mesure en cm.',
  defis: [
    {
      id: 'meme-perimetre',
      titre: 'Même périmètre, aires différentes',
      enonce: 'Trouve deux rectangles qui ont le même périmètre mais pas la même aire. Enregistre-les avec « Suivre le contour » actif.',
      reussi: (s) => {
        const r = toutes(s).filter((d) => d.forme === 'rectangle' && d.contour);
        for (const x of r)
          for (const y of r)
            if (x.perimetre === y.perimetre && x.aire !== y.aire)
              return { ok: true, message: `Bravo : ${fr(x.perimetre)} cm de périmètre pour ${fr(x.aire)} cm² et ${fr(y.aire)} cm². Aire et périmètre sont deux grandeurs différentes.` };
        return { ok: false, message: 'Il faut deux rectangles enregistrés avec le même périmètre et des aires différentes.' };
      },
    },
    {
      id: 'losange-12',
      titre: 'Un losange de 12 cm²',
      enonce: 'Règle les diagonales d’un losange pour que son aire soit 12 cm², vérifie au comptage et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.forme === 'losange' && x.compte && x.aire === 12);
        return d ? { ok: true, message: `Bravo : (${d.dims.D} × ${d.dims.d}) : 2 = 12 cm².` } : { ok: false, message: 'Il faut un losange de 12 cm² enregistré avec le comptage des carreaux.' };
      },
    },
  ],
  limites: ['Longueurs en centimètres entiers ; la plaque mesure 14 cm sur 10 cm.', 'Le comptage ne donne qu’un encadrement quand des carreaux sont coupés.', 'Le trapèze proposé est un trapèze rectangle.'],
  pistesLibres: ['Compare un rectangle 6 × 4 et un carré de même périmètre : lequel a la plus grande aire ?', 'Que devient l’aire d’un rectangle quand on double sa longueur ?'],
  exercicesComplementaires: [
    { titre: 'Unités agraires', enonce: 'Un champ rectangulaire mesure 100 m sur 50 m. Quelle est son aire en ares ?', reponse: '100 × 50 = 5 000 m² = 50 a (car 1 a = 100 m²).' },
    { titre: 'Trapèze', enonce: 'Un trapèze a pour bases 7 cm et 3 cm et pour hauteur 4 cm. Calcule son aire.', reponse: '((7 + 3) × 4) : 2 = 20 cm².' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—']);
    const interpretation = toutes(s)
      .filter((d) => d.compte)
      .map((d) => (d.partiels === 0 ? `${d.texte.split(' :')[0]} : ${d.pleins} cm² exactement.` : `${d.texte.split(' :')[0]} : aire entre ${d.pleins} cm² et ${d.pleins + d.partiels} cm².`));
    return { colonnes: ['n°', 'Mesure'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  montageInitial: () => airesDepart('rectangle'),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
