/**
 * Mathématiques 6e, chapitre G9 « Repérage sur la sphère » (référentiel `maths-6e`, fascicule
 * ADEM 6e v10.17). Atelier 3D : repères du globe, lecture de la latitude et de la longitude avec un
 * curseur, placement de points. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { REPERES, antipode, globeDepart, type Globe, type PointGlobe } from '../models/globe/modele';
import type { MesureGlobe, ResultatGlobe } from '../models/globe/moteur';

type Etat = EtatSession<Globe, ResultatGlobe, MesureGlobe>;

const ENONCE: PointGlobe[] = [
  { id: 'A', lat: 45, lon: 60, fixe: true },
  { id: 'B', lat: -30, lon: -75, fixe: true },
  { id: 'C', lat: 0, lon: 120, fixe: true },
];
const lus = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureGlobe => !!d && d.point !== null);
const aLu = (s: Etat, id: string) => lus(s).some((d) => d.point === id);
const point = (s: Etat, id: string) => s.montage.points.find((p) => p.id === id) ?? null;
const libres = (s: Etat) => s.montage.points.filter((p) => !p.fixe);
const existe = (s: Etat, lat: number, lon: number) => libres(s).some((p) => p.lat === lat && p.lon === lon);

export const globe6e: DefinitionExperience<Globe, ResultatGlobe, MesureGlobe> = {
  id: 'globe-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'globe-terrestre',
  modele: { id: 'globe-terrestre', version: '1.0.0', documentation: 'docs/lab/modeles/globe-terrestre.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G9',
  chapitreTitre: 'G9 · Repérage sur la sphère',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g9-reperage-sur-la-sphere',
  titre: 'Latitude et longitude sur le globe',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment donner, avec deux nombres seulement, la position exacte d’un point du globe ?',
  objectifs: ['Reconnaître l’équateur, le méridien d’origine, les pôles, les parallèles et les méridiens.', 'Lire la latitude et la longitude d’un point.', 'Placer un point de coordonnées données.'],
  competences: ['Se repérer sur une sphère', 'Utiliser un vocabulaire précis (Nord, Sud, Est, Ouest)', 'Passer du globe au planisphère'],
  prerequis: ['Cercle (G2) et angles (G5)', 'Repérage dans le plan (A10)'],
  materiel: [
    { equipement: 'globe-terrestre', quantite: 1, role: 'Sphère quadrillée tous les 15° : on la tourne pour voir tous ses points.' },
    { equipement: 'curseur-coordonnees', quantite: 1, role: 'Instrument qui mesure la latitude et la longitude du point visé.' },
  ],
  securite: [],
  hypothese: { question: 'Pour repérer un point sur un globe, combien de nombres faut-il ?', propositions: ['un seul', 'deux', 'trois'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le globe et le curseur de lecture pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['globe-terrestre', 'curseur-coordonnees'].every((x) => s.vus.includes(x)) },
    { id: 'reperes', titre: 'Repère les lignes du globe', consigne: 'Montre tour à tour l’équateur, le méridien d’origine, les pôles, les parallèles et les méridiens.', aide: 'Boutons au-dessous du globe ; tourne le globe avec le doigt.', fait: (s) => REPERES.every((r) => s.montage.reperesVus.includes(r)) },
    { id: 'lire-a', titre: 'Lis les coordonnées de A', consigne: 'Vise le point A avec le curseur, observe les deux arcs puis enregistre la mesure.', aide: 'Touche A sur le globe ou son bouton dans Mesures.', fait: (s) => aLu(s, 'A') },
    { id: 'lire-bc', titre: 'Lis les coordonnées de B et de C', consigne: 'Fais de même pour B puis pour C.', aide: 'Un point de l’équateur a une latitude de 0°.', fait: (s) => aLu(s, 'B') && aLu(s, 'C') },
    { id: 'placer', titre: 'Place un point', consigne: 'Place le point de latitude 30° S et de longitude 45° E.', aide: 'Réglages : latitude, longitude, puis « Placer ce point ». Tu peux aussi activer « Placer un point » et toucher le globe.', fait: (s) => existe(s, -30, 45) },
    { id: 'verifier', titre: 'Vérifie au curseur', consigne: 'Vise le point que tu as placé et enregistre ses coordonnées.', aide: 'Le curseur confirme ce que tu as placé.', fait: (s) => lus(s).some((d) => d.lat === -30 && d.lon === 45 && !point(s, d.point as string)?.fixe) },
  ],
  questions: [
    { id: 'lat-a', question: 'Quelle est la latitude de A (en degrés, vers le Nord) ?', type: 'nombre', unite: '°', tolerance: 0, attendu: (s) => point(s, 'A')?.lat ?? null, explication: 'L’arc orange va de l’équateur jusqu’à A, le long de son méridien.' },
    { id: 'lon-b', question: 'Quelle est la longitude de B (en degrés, vers l’Ouest) ?', type: 'nombre', unite: '°', tolerance: 0, attendu: (s) => { const b = point(s, 'B'); return b ? Math.abs(b.lon) : null; }, explication: 'L’arc vert va du méridien d’origine jusqu’au méridien de B, le long de l’équateur.' },
    { id: 'hemi-b', question: 'Dans quels hémisphères se trouve B ?', type: 'choix', options: ['Nord et Est', 'Nord et Ouest', 'Sud et Est', 'Sud et Ouest'], correct: 3, explication: 'Sa latitude est Sud (sous l’équateur) et sa longitude Ouest (à gauche de Greenwich sur le planisphère).' },
    { id: 'equateur', question: 'Quelle est la latitude de tous les points de l’équateur ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 0, explication: 'La latitude se compte à partir de l’équateur.' },
  ],
  conclusionAttendue: 'Un point du globe est repéré par deux angles : sa latitude, mesurée depuis l’équateur vers le Nord ou le Sud (de 0° à 90°), et sa longitude, mesurée depuis le méridien d’origine vers l’Est ou l’Ouest (de 0° à 180°). Les points d’un même parallèle ont la même latitude ; ceux d’un même méridien ont la même longitude.',
  defis: [
    {
      id: 'antipode-dakar',
      titre: 'De l’autre côté de la Terre',
      enonce: 'Place le point P(15° N ; 17° O), près de Dakar, puis le point du globe diamétralement opposé (son antipode).',
      reussi: (s) => {
        const o = antipode(15, -17);
        if (!existe(s, 15, -17)) return { ok: false, message: 'Place d’abord le point de latitude 15° N et de longitude 17° O.' };
        return existe(s, o.lat, o.lon)
          ? { ok: true, message: 'Bravo : l’antipode de (15° N ; 17° O) est (15° S ; 163° E). La latitude change de côté, et la longitude est 180° − 17°, de l’autre côté.' }
          : { ok: false, message: 'Pas encore : l’antipode est de l’autre côté de l’équateur et du méridien d’origine.' };
      },
    },
    {
      id: 'meme-parallele',
      titre: 'Trois points sur un même parallèle',
      enonce: 'Place trois points de latitude 45° S, de longitudes différentes. Observe le parallèle sur lequel ils se trouvent.',
      reussi: (s) => {
        const n = new Set(libres(s).filter((p) => p.lat === -45).map((p) => p.lon)).size;
        return n >= 3 ? { ok: true, message: 'Bravo : ils sont tous sur le parallèle 45° S. Même latitude, même parallèle.' } : { ok: false, message: `Il faut trois points de latitude 45° S (tu en as ${n}).` };
      },
    },
  ],
  limites: ['Le globe est une sphère parfaite ; la Terre est très légèrement aplatie aux pôles.', 'Les coordonnées sont des degrés entiers ; un toucher pose le point au multiple de 5° le plus proche.', 'Le globe est quadrillé sans continents : il sert à apprendre le repérage, pas à lire une carte.'],
  pistesLibres: ['Place quatre points, un dans chaque « quart » du globe (Nord-Est, Nord-Ouest, Sud-Est, Sud-Ouest).', 'Que se passe-t-il au pôle Nord pour la longitude ?'],
  exercicesComplementaires: [
    { titre: 'Lecture', enonce: 'Un point a pour coordonnées (60° N ; 30° E). Est-il plus près du pôle Nord ou de l’équateur ?', reponse: 'Du pôle Nord : sa latitude 60° est plus proche de 90° que de 0°.' },
    { titre: 'Méridien', enonce: 'Deux points ont la même longitude 20° O. Que peut-on dire d’eux ?', reponse: 'Ils sont sur le même méridien.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.point ?? '—', m.donnees?.texte ?? '—']);
    const interpretation = lus(s).map((d) => `Point ${d.point} : ${d.lat === 0 ? 'sur l’équateur' : `hémisphère ${(d.lat as number) > 0 ? 'Nord' : 'Sud'}`}, ${d.lon === 0 ? 'sur le méridien d’origine' : `à ${Math.abs(d.lon as number)}° ${(d.lon as number) > 0 ? 'à l’Est' : 'à l’Ouest'} de Greenwich`}.`);
    return { colonnes: ['n°', 'Point visé', 'Coordonnées lues'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  montageInitial: () => globeDepart(ENONCE.map((p) => ({ ...p }))),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
