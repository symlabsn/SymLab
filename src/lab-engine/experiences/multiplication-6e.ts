/**
 * Mathématiques 6e, chapitre A5 « Multiplication de nombres décimaux arithmétiques ».
 * Atelier : un rectangle de côtés décimaux, découpé en plaques, barres et petits carrés, donne le
 * produit. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { produitDepart, texteDixiemes, type Produit } from '../models/produit/modele';
import type { MesureProduit, ResultatProduit } from '../models/produit/moteur';

type Etat = EtatSession<Produit, ResultatProduit, MesureProduit>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureProduit => !!d && d.decoupe);
const a = (s: Etat, L: number, l: number) => toutes(s).some((d) => (d.L === L && d.l === l) || (d.L === l && d.l === L));
const fr = (c: number) => {
  const e = Math.floor(c / 100);
  const r = c % 100;
  return r ? `${e},${String(r).padStart(2, '0').replace(/0$/, '')}` : String(e);
};

export const multiplication6e: DefinitionExperience<Produit, ResultatProduit, MesureProduit> = {
  id: 'multiplication-decimaux-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'rectangle-produit',
  modele: { id: 'rectangle-produit', version: '1.0.0', documentation: 'docs/lab/modeles/rectangle-produit.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A5',
  chapitreTitre: 'A5 · Multiplication de nombres décimaux',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a5-multiplication-de-nombres-decimaux-arithmetiques',
  titre: 'Multiplier des décimaux avec un rectangle découpé',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Combien fait 2,3 × 1,2, et pourquoi le produit a-t-il deux chiffres après la virgule ?',
  objectifs: ['Interpréter un produit de décimaux comme l’aire d’un rectangle.', 'Calculer un produit en comptant plaques, barres et petits carrés.', 'Constater qu’un produit par un nombre inférieur à 1 est plus petit que l’autre facteur.'],
  competences: ['Calculer un produit de décimaux', 'Placer la virgule', 'Contrôler un ordre de grandeur'],
  prerequis: ['Nombres décimaux (A1) et aires du rectangle (G7)'],
  materiel: [
    { equipement: 'cadre-multiplication', quantite: 1, role: 'Plateau quadrillé au dixième sur lequel on trace le rectangle L × l.' },
    { equipement: 'pieces-multiplication', quantite: 1, role: 'Plaques (1), barres (0,1) et petits carrés (0,01) qui pavent le rectangle.' },
  ],
  securite: [],
  hypothese: { question: '2,3 × 1,2 est égal à…', propositions: ['2,6', '27,6', '2,76'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le cadre et les pièces pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['cadre-multiplication', 'pieces-multiplication'].every((x) => s.vus.includes(x)) },
    { id: 'entier', titre: 'Un entier fois un décimal', consigne: 'Règle le rectangle sur 3 × 1,4, découpe-le et enregistre.', aide: 'Réglages : longueur 3, largeur 1,4.', fait: (s) => a(s, 30, 14) },
    { id: 'decimaux', titre: 'Deux décimaux', consigne: 'Règle 2,3 × 1,2, découpe et enregistre.', aide: 'Compte les plaques, les barres et les petits carrés.', fait: (s) => a(s, 23, 12) },
    { id: 'petit', titre: 'Plus petit que 1', consigne: 'Règle 0,5 × 0,4, découpe et enregistre : le produit est-il plus grand ou plus petit que 0,5 ?', aide: 'Il n’y a plus que des petits carrés.', fait: (s) => a(s, 5, 4) },
  ],
  questions: [
    { id: 'p1', question: 'Combien fait 3 × 1,4 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 4.2, explication: '3 plaques et 12 barres : 3 + 1,2 = 4,2.' },
    { id: 'p2', question: 'Combien fait 2,3 × 1,2 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2.76, explication: '2 plaques, 7 barres, 6 petits carrés : 2 + 0,7 + 0,06 = 2,76.' },
    { id: 'p3', question: 'Combien de petits carrés pour 0,5 × 0,4 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 20, explication: '5 × 4 = 20 petits carrés, soit 0,20 = 0,2.' },
    { id: 'virgule', question: 'Dans 2,3 × 1,2, combien de chiffres après la virgule a le produit ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2, explication: 'Un chiffre dans chaque facteur : 1 + 1 = 2 chiffres (23 × 12 = 276, donc 2,76).' },
  ],
  conclusionAttendue: 'Le produit de deux décimaux est l’aire du rectangle qui a ces côtés. On calcule le produit sans virgule (23 × 12 = 276), puis on place la virgule pour avoir autant de chiffres après la virgule que dans les deux facteurs réunis : 2,76. Multiplier par un nombre plus petit que 1 donne un résultat plus petit : 0,5 × 0,4 = 0,2.',
  defis: [
    {
      id: 'produit-6',
      titre: 'Un produit égal à 6',
      enonce: 'Trouve deux nombres décimaux non entiers dont le produit vaut exactement 6. Découpe et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.produit === 600 && x.L % 10 !== 0 && x.l % 10 !== 0);
        return d ? { ok: true, message: `Bravo : ${texteDixiemes(d.L)} × ${texteDixiemes(d.l)} = 6.` } : { ok: false, message: 'Il faut deux côtés non entiers et un produit de 6, enregistré découpé.' };
      },
    },
    {
      id: 'plus-petit',
      titre: 'Plus petit que les deux facteurs',
      enonce: 'Trouve un rectangle dont l’aire est plus petite que chacun de ses côtés. Découpe et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.produit < x.L * 10 && x.produit < x.l * 10);
        return d ? { ok: true, message: `Bravo : ${texteDixiemes(d.L)} × ${texteDixiemes(d.l)} = ${fr(d.produit)}, plus petit que chaque facteur : les deux sont inférieurs à 1.` } : { ok: false, message: 'Pas encore : essaie deux côtés plus petits que 1.' };
      },
    },
  ],
  limites: ['Côtés au dixième près, jusqu’à 4 sur 3.', 'Les produits de deux nombres ayant chacun deux décimales ne sont pas représentés.'],
  pistesLibres: ['Compare 2,5 × 0,4 et 0,25 × 4.', 'Multiplie par 0,1 : que remarques-tu ?'],
  exercicesComplementaires: [
    { titre: 'Placer la virgule', enonce: 'Sachant que 37 × 14 = 518, donne 3,7 × 1,4 et 0,37 × 14.', reponse: '5,18 et 5,18.' },
    { titre: 'Ordre de grandeur', enonce: 'Sans calculer, 4,9 × 2,1 est-il plus proche de 10 ou de 100 ?', reponse: 'De 10 (environ 5 × 2).' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Pièces comptées', 'Produit'],
    lignes: s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—', m.donnees?.decoupe ? `${m.donnees.plaques} + ${m.donnees.barres} × 0,1 + ${m.donnees.carres} × 0,01` : '—']),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s).map((d) => `${texteDixiemes(d.L)} × ${texteDixiemes(d.l)} = ${d.plaques} + ${d.barres} dixièmes + ${d.carres} centièmes = ${fr(d.produit)}.`),
  }),
  montageInitial: () => produitDepart(10, 10),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
