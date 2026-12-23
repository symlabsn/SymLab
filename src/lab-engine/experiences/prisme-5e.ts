/**
 * Mathématiques 5e, chapitre G9 « Géométrie dans l'espace » (référentiel `maths-5e`). Atelier :
 * prisme droit en carton à déplier, à mesurer et à remplir, puis à concevoir comme emballage.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { nf } from '../models/figures/modele';
import * as P from '../models/prisme/modele';
import type { MesurePrisme, ResultatPrisme } from '../models/prisme/moteur';

type Etat = EtatSession<P.Prisme, ResultatPrisme, MesurePrisme>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesurePrisme => !!d);
const derniere = (s: Etat) => mesures(s).at(-1) ?? null;
const egal = (x: number, y: number) => Math.abs(x - y) < 1e-6;
const paireDouble = (s: Etat) => {
  const l = mesures(s);
  for (const p of l) for (const q of l) if (p.base === q.base && p.a === q.a && p.b === q.b && egal(q.h, 2 * p.h)) return [p, q];
  return null;
};

export const prisme5e: DefinitionExperience<P.Prisme, ResultatPrisme, MesurePrisme> = {
  id: 'prisme-droit-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'prisme-droit',
  modele: { id: 'prisme-droit', version: P.VERSION_MODELE_PRISME, documentation: 'docs/lab/modeles/prisme-droit.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:G9',
  chapitreTitre: 'G9 · Géométrie dans l’espace',
  chapitreUrl: '/bibliotheque/5e/mathematiques/g9-geometrie-dans-l-espace',
  titre: 'Le prisme droit, du carton à l’emballage',
  dureeMinutes: 50,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Une vendeuse d’arachides veut des boîtes en carton solides, assez grandes et peu coûteuses. Quelle forme et quelles dimensions lui proposer ?',
  objectifs: ['Reconnaître les bases, les faces latérales et la hauteur d’un prisme droit.', 'Relier le solide et son patron.', 'Calculer l’aire latérale, l’aire totale et le volume.', 'Concevoir un contenant en carton.'],
  competences: ['Se repérer dans l’espace', 'Calculer des aires et des volumes', 'Modéliser'],
  prerequis: ['Pavé droit et cube (6e)', 'Aires du triangle, du rectangle et du trapèze'],
  materiel: [
    { equipement: 'prisme-carton', quantite: 1, role: 'Solide à tourner, à poser et à déplier.' },
    { equipement: 'patron-carton', quantite: 1, role: 'Voir toutes les faces à plat sur la feuille de carton.' },
    { equipement: 'couches-cm3', quantite: 1, role: 'Remplir le solide par couches de 1 cm.' },
    { equipement: 'etal-arachides', quantite: 1, role: 'Voir l’emballage terminé, chez la vendeuse.' },
  ],
  securite: ['Pour découper un vrai patron, on pose le carton sur une planche et on coupe en s’éloignant des doigts.'],
  hypothese: { question: 'Si on double la hauteur d’un prisme droit sans changer sa base, son volume…', propositions: ['ne change pas', 'double', 'est multiplié par 4'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche chaque élément de la boîte. Fais tourner la scène pour voir le solide de tous les côtés.', aide: 'Un doigt ou la souris fait tourner la vue.', fait: (s) => ['prisme-carton', 'patron-carton', 'couches-cm3'].every((x) => s.vus.includes(x)) },
    { id: 'faces', titre: 'Bases ou faces latérales ?', consigne: 'Touche chaque face du solide et dis si c’est une base ou une face latérale.', aide: 'Les deux bases sont superposables et parallèles. Les faces latérales sont des rectangles. Déplie le patron si une face est cachée.', fait: (s) => s.montage.facesReconnues },
    { id: 'patron', titre: 'Ouvre le patron', consigne: 'Déplie complètement le solide, puis enregistre.', aide: 'Compare la longueur du grand rectangle avec le périmètre de la base.', fait: (s) => mesures(s).some((d) => d.patronOuvert) },
    { id: 'remplir', titre: 'Remplis par couches', consigne: 'Referme le solide et ajoute des couches de 1 cm jusqu’en haut. Enregistre.', aide: 'Chaque couche contient autant de cm³ que la base a de cm².', fait: (s) => mesures(s).some((d) => d.couches > 0 && d.couches === Math.floor(d.h)) },
    { id: 'autre-base', titre: 'Change de base', consigne: 'Choisis une autre forme de base, règle les dimensions, puis enregistre.', aide: 'L’hexagone n’a qu’une dimension à régler : son côté.', fait: (s) => new Set(mesures(s).map((d) => d.base)).size >= 2 },
    { id: 'objet', titre: 'Chez la vendeuse', consigne: 'Va voir ta boîte sur l’étal. Quelle masse d’arachides contient-elle ?', aide: 'La boîte prend les dimensions de ton solide.', fait: (s) => s.vus.includes('etal-arachides') },
  ],
  questions: [
    { id: 'laterale', question: 'Un prisme droit a une base de périmètre 18 cm et une hauteur de 7 cm. Quelle est son aire latérale ?', type: 'nombre', unite: 'cm²', tolerance: 0, attendu: () => 126, explication: 'Aire latérale = périmètre de la base × hauteur : 18 × 7 = 126.' },
    { id: 'volume', question: 'Avec ta dernière mesure, calcule le volume : aire de la base × hauteur.', type: 'nombre', unite: 'cm³', tolerance: 0.02, attendu: (s) => derniere(s)?.volume ?? null, explication: 'Le volume est le nombre de cm³ d’une couche multiplié par le nombre de couches.' },
    { id: 'faces', question: 'Combien de faces a un prisme droit dont la base est un hexagone ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 8, explication: 'Six faces latérales et deux bases.' },
    { id: 'pose', question: 'Le prisme est couché sur une face latérale. Sa hauteur est…', type: 'choix', options: ['sa taille verticale, comme toujours', 'la distance entre ses deux bases', 'la longueur du plus grand côté'], correct: 1, explication: 'La hauteur est la distance entre les deux bases, quelle que soit la façon dont le solide est posé.' },
    { id: 'patron', question: 'Dans le patron, la longueur du grand rectangle formé par les faces latérales est…', type: 'choix', options: ['l’aire de la base', 'le périmètre de la base', 'la hauteur du prisme'], correct: 1, explication: 'Les côtés de la base se mettent bout à bout.' },
  ],
  conclusionAttendue: 'Un prisme droit a deux bases superposables et parallèles, et des faces latérales rectangulaires. Sur le patron, les faces latérales forment un rectangle : aire latérale = périmètre de la base × hauteur. L’aire totale ajoute les deux bases. Le volume est égal à l’aire de la base multipliée par la hauteur. Pour un emballage, on cherche un grand volume avec peu de carton.',
  defis: [
    { id: 'contenant', titre: 'La boîte de la vendeuse', enonce: 'Conçois une boîte d’au moins 360 cm³, avec au plus 330 cm² de carton, dont le patron tient sur la feuille de 40 cm sur 28 cm. Enregistre.', reussi: (s) => { const d = mesures(s).find((x) => x.volume >= 360 - 1e-6 && x.aireTotale <= 330 + 1e-6 && x.patron.tient); return d ? { ok: true, message: `Bravo : ${nf(d.volume)} cm³ avec ${nf(d.aireTotale)} cm² de carton. Une forme ramassée économise le carton.` } : { ok: false, message: 'Vérifie le volume, puis l’aire totale. Une boîte très plate ou très haute demande beaucoup de carton.' }; } },
    { id: 'mystere', titre: 'Le prisme mystère', enonce: 'Retrouve un prisme à base triangulaire dont l’aire latérale est 120 cm² et le volume 60 cm³. Enregistre.', reussi: (s) => (mesures(s).some((x) => x.base.startsWith('triangle') && egal(x.aireLaterale, 120) && egal(x.volume, 60)) ? { ok: true, message: 'Bravo : périmètre 12 cm, aire de la base 6 cm² et hauteur 10 cm conviennent.' } : { ok: false, message: 'Pense à un triangle rectangle de côtés 3 cm, 4 cm et 5 cm : quel est son périmètre ?' }) },
    { id: 'double', titre: 'Deux fois plus haut', enonce: 'Enregistre deux prismes de même base, le second deux fois plus haut que le premier. Compare les volumes et les aires totales.', reussi: (s) => { const p = paireDouble(s); return p ? { ok: true, message: `Bravo : le volume double (${nf(p[0].volume)} puis ${nf(p[1].volume)} cm³), mais pas l’aire totale (${nf(p[0].aireTotale)} puis ${nf(p[1].aireTotale)} cm²), car les bases ne changent pas.` } : { ok: false, message: 'Garde la même base et les mêmes dimensions a et b. Change seulement la hauteur.' }; } },
  ],
  limites: ['Les dimensions vont par demi-centimètre, de 3 à 10 cm pour la base et de 3 à 14 cm pour la hauteur.', 'Le patron est sans languettes de collage et l’épaisseur du carton est négligée.', 'La masse d’arachides est une estimation : environ 0,6 g par cm³ en vrac.'],
  pistesLibres: ['Le cube est-il un prisme droit ? Construis-le.', 'À volume égal, quelle base demande le moins de carton ?', 'Quelle base fait un patron qui ne tient pas sur la feuille ?'],
  exercicesComplementaires: [
    { titre: 'La tente', enonce: 'Une tente a la forme d’un prisme droit. Sa base est un triangle de base 2 m et de hauteur 1,5 m. Sa longueur est 3 m. Quel est son volume ?', reponse: 'Aire de la base : 2 × 1,5 : 2 = 1,5. Volume : 1,5 × 3 = 4,5, soit 4,5 m³.' },
    { titre: 'Le carton de la boîte', enonce: 'Une boîte est un prisme droit de hauteur 12 cm. Sa base est un carré de côté 5 cm. Quelle surface de carton faut-il, sans les languettes ?', reponse: 'Aire latérale : 20 × 12 = 240. Deux bases : 2 × 25 = 50. Au total : 240 + 50 = 290, soit 290 cm².' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Base', 'Périmètre (cm)', 'Aire de la base (cm²)', 'Hauteur (cm)', 'Aire latérale (cm²)', 'Aire totale (cm²)', 'Volume (cm³)'],
    lignes: s.mesures.map((m) => { const d = m.donnees; return [String(m.n), d ? P.NOM_BASE[d.base] : '—', ...(d ? [d.perimetre, d.aireBase, d.h, d.aireLaterale, d.aireTotale, d.volume].map((v) => nf(v)) : ['—', '—', '—', '—', '—', '—'])]; }),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: mesures(s).map((d) => `${nf(d.volume)} cm³ pour ${nf(d.aireTotale)} cm² de carton : ${nf(d.volume / d.aireTotale, 2)} cm³ par cm² de carton.`),
  }),
  montageInitial: (mode, defi) => ({ ...P.prismeDepart(), ...(mode === 'defi' ? (defi === 'mystere' ? { base: 'triangle' as const, a: 6, b: 6, h: 5 } : { base: 'rectangle' as const, a: 6, b: 4, h: 5 }) : {}) }),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
