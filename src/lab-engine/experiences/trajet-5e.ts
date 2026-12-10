/**
 * Mathématiques 5e, chapitre A4 « Proportionnalité ».
 * Atelier : mesurer un trajet sur le plan d'un quartier FICTIF, le convertir avec l'échelle, puis
 * suivre une moto à vitesse constante (tableau temps-distance, coefficient = vitesse, pourcentage
 * du trajet). Les distances parcourues sont calculées par le modèle à partir des réglages.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { droiteOrigine, tendance } from '../core/graphes';
import { nombreFr } from '../core/unites';
import { LIEUX, trajetDepart, type Trajet } from '../models/trajet/modele';
import type { MesureTrajet, ResultatTrajet } from '../models/trajet/moteur';

type Etat = EtatSession<Trajet, ResultatTrajet, MesureTrajet>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureTrajet => !!d);
const est = (d: MesureTrajet, a: string, b: string) => (d.depart === a && d.arrivee === b) || (d.depart === b && d.arrivee === a);

function series(s: Etat) {
  const g = new Map<string, { cle: string; d: MesureTrajet; points: MesureTrajet[] }>();
  for (const d of toutes(s)) {
    if (d.depart === d.arrivee) continue;
    const cle = `${d.depart}|${d.arrivee}|${d.echelle}|${d.vitesse}`;
    if (!g.has(cle)) g.set(cle, { cle, d, points: [] });
    const x = g.get(cle)!;
    if (!x.points.some((p) => p.t === d.t)) x.points.push(d);
  }
  return [...g.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.t - b.t) }));
}
const nomSerie = (d: MesureTrajet) => `${LIEUX[d.depart].nom} → ${LIEUX[d.arrivee].nom}, 1/${d.echelle}, ${d.vitesse} km/h`;
/** Points avant l'arrivée : la moto s'arrête ensuite. */
const roulants = (pts: MesureTrajet[]) => pts.filter((p) => !p.arrive || p.parcourue >= (p.vitesse * 1000 * p.t) / 60 - 0.5);

export const trajet5e: DefinitionExperience<Trajet, ResultatTrajet, MesureTrajet> = {
  id: 'trajet-echelle-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'trajet-echelle',
  modele: { id: 'trajet-echelle', version: '1.0.0', documentation: 'docs/lab/modeles/trajet-echelle.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A4',
  chapitreTitre: 'A4 · Proportionnalité',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a4-proportionnalite',
  titre: 'Plan à l’échelle et moto à vitesse constante',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Sur un plan, comment trouver une distance réelle ? Et la distance parcourue par une moto est-elle proportionnelle au temps ?',
  objectifs: ['Utiliser une échelle pour calculer une distance réelle.', 'Reconnaître une situation de proportionnalité dans un tableau et un graphique.', 'Relier distance, vitesse et durée.', 'Exprimer une part du trajet en pourcentage.'],
  competences: ['Utiliser une échelle', 'Compléter un tableau de proportionnalité', 'Calculer une vitesse moyenne', 'Calculer un pourcentage'],
  prerequis: ['Proportionnalité de 6e (tableau, coefficient).', 'Conversions de longueurs et de durées.'],
  materiel: [
    { equipement: 'plan-quartier', quantite: 1, role: 'Le plan du quartier imaginaire, à une échelle réglable.' },
    { equipement: 'regle-plan', quantite: 1, role: 'Pour mesurer le trajet sur le plan.' },
    { equipement: 'moto-compteur', quantite: 1, role: 'Roule à vitesse constante ; son compteur donne la distance parcourue.' },
    { equipement: 'chrono-trajet', quantite: 1, role: 'Compte les minutes depuis le départ.' },
  ],
  securite: [],
  hypothese: { question: 'Si la moto roule deux fois plus longtemps à la même vitesse, la distance parcourue est…', propositions: ['la même', 'deux fois plus grande', 'quatre fois plus grande'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le plan, la règle, la moto et le chronomètre pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['plan-quartier', 'regle-plan', 'moto-compteur', 'chrono-trajet'].every((x) => s.vus.includes(x)) },
    { id: 'echelle', titre: 'Du plan à la réalité', consigne: 'Trajet École → Marché, échelle 1/10 000 : pose la règle et enregistre. Calcule la distance réelle.', aide: '1 cm sur le plan représente 10 000 cm, soit 100 m.', fait: (s) => toutes(s).some((d) => est(d, 'ecole', 'marche') && d.echelle === 10000) },
    { id: 'tableau', titre: 'Tableau temps-distance', consigne: 'Trajet École → Dispensaire à 1/10 000, moto à 30 km/h : fais-la rouler minute par minute et enregistre à 1, 2 et 3 minutes.', aide: 'Note aussi le pourcentage du trajet parcouru.', fait: (s) => series(s).some((x) => est(x.d, 'ecole', 'dispensaire') && x.d.echelle === 10000 && x.d.vitesse === 30 && [1, 2, 3].every((t) => x.points.some((p) => p.t === t))) },
    { id: 'vitesse', titre: 'Plus vite', consigne: 'Même trajet à 45 km/h : fais rouler la moto jusqu’à l’arrivée et enregistre.', aide: 'Changer la vitesse remet le chronomètre à zéro.', fait: (s) => toutes(s).some((d) => est(d, 'ecole', 'dispensaire') && d.echelle === 10000 && d.vitesse === 45 && d.arrive) },
  ],
  questions: [
    { id: 'q1', question: 'Quelle est la distance réelle École → Marché (12 cm sur le plan à 1/10 000), en m ?', type: 'nombre', unite: 'm', tolerance: 0, attendu: () => 1200, explication: '12 × 10 000 = 120 000 cm = 1 200 m.' },
    { id: 'q2', question: 'À 30 km/h, combien de mètres la moto parcourt-elle en une minute ?', type: 'nombre', unite: 'm', tolerance: 0, attendu: () => 500, explication: '30 km = 30 000 m en 60 min, donc 500 m par minute : c’est le coefficient de proportionnalité.' },
    { id: 'q3', question: 'Au bout d’1 min à 30 km/h, quel pourcentage des 1 500 m École → Dispensaire est parcouru (arrondi à l’unité) ?', type: 'nombre', unite: '%', tolerance: 0.5, attendu: () => 33, explication: '500 / 1 500 = 1/3 ≈ 33 %.' },
    { id: 'q4', question: 'À 45 km/h, combien de minutes dure le trajet de 1 500 m ?', type: 'nombre', unite: 'min', tolerance: 0, attendu: () => 2, explication: '45 km/h = 750 m/min ; 1 500 : 750 = 2 min.' },
  ],
  conclusionAttendue: 'À l’échelle 1/E, la distance réelle est E fois la longueur mesurée sur le plan : les distances réelles sont proportionnelles aux longueurs du plan. À vitesse constante, la distance parcourue est proportionnelle à la durée ; le coefficient est la vitesse (500 m/min pour 30 km/h). Le graphique distance-temps est une droite qui passe par l’origine. Une part du trajet s’exprime en pourcentage : distance parcourue / distance totale × 100.',
  defis: [
    {
      id: 'echelle-2km',
      titre: 'Trouver l’échelle',
      enonce: 'Choisis l’échelle pour laquelle le trajet Marché → Puits mesure 2 km en réalité, pose la règle et enregistre.',
      reussi: (s) => (toutes(s).some((d) => est(d, 'marche', 'puits') && d.distance === 2000) ? { ok: true, message: 'Bravo : 10 cm à 1/20 000 = 200 000 cm = 2 km.' } : { ok: false, message: 'Il faut le trajet Marché → Puits enregistré avec une distance réelle de 2 km.' }),
    },
    {
      id: 'six-minutes',
      titre: '3 km en 6 minutes',
      enonce: 'Trouve un trajet et une échelle qui font 3 km, puis la vitesse pour arriver en exactement 6 minutes. Enregistre l’arrivée.',
      reussi: (s) => (toutes(s).some((d) => d.distance === 3000 && d.arrive && d.t === 6 && d.vitesse === 30) ? { ok: true, message: 'Bravo : 3 000 m en 6 min, soit 500 m/min = 30 km/h.' } : { ok: false, message: 'Il faut un trajet de 3 000 m, une arrivée enregistrée à 6 min.' }),
    },
  ],
  limites: ['Quartier fictif : ses distances ne correspondent à aucun lieu réel.', 'Trajets en ligne droite ; vitesse constante, sans arrêt ni freinage.', 'Le partage proportionnel et les pourcentages d’évolution se travaillent dans le cours.'],
  pistesLibres: ['Compare les tableaux à 20, 30 et 40 km/h : que devient le coefficient ?', 'Le même trajet à 1/5 000 et à 1/20 000 : quel rapport entre les distances réelles ?'],
  exercicesComplementaires: [
    { titre: 'Échelle', enonce: 'Sur une carte à 1/50 000, deux villages sont à 7 cm. Quelle distance réelle ?', reponse: '350 000 cm = 3,5 km.' },
    { titre: 'Vitesse', enonce: 'Un cycliste parcourt 18 km en 1 h 30 min. Quelle est sa vitesse moyenne ?', reponse: '18 : 1,5 = 12 km/h.' },
  ],
  analyse: (s) => {
    const ss = series(s).filter((x) => x.points.length);
    return {
      colonnes: ['n°', 'Trajet', 'Plan', 'Distance réelle', 'Vitesse', 'Temps', 'Parcouru', 'Part'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—', '—'];
        return [String(m.n), `${LIEUX[d.depart].nom} → ${LIEUX[d.arrivee].nom}`, `${nombreFr(d.planCm, 1)} cm à 1/${d.echelle}`, `${d.distance} m`, `${d.vitesse} km/h`, `${d.t} min`, `${nombreFr(d.parcourue, 1)} m`, `${nombreFr(d.pourcentage, 1)} %`];
      }),
      axes: { x: { nom: 'temps', unite: 'min' }, y: { nom: 'distance parcourue', unite: 'm' } },
      series: ss.map((x) => {
        const pts = roulants(x.points).map((p) => ({ x: p.t, y: p.parcourue }));
        const t = tendance(pts);
        const a = droiteOrigine(pts)?.a;
        return { nom: nomSerie(x.d), points: pts, modele: t.tendance === 'proportionnelle' && a ? { pente: a, etiquette: `d = ${nombreFr(a, 0)} × t` } : undefined };
      }),
      interpretation: ss.map((x) => {
        const pts = roulants(x.points).map((p) => ({ x: p.t, y: p.parcourue }));
        const t = tendance(pts);
        if (t.tendance === 'insuffisant') return `${nomSerie(x.d)} : il faut au moins trois mesures avant l’arrivée pour lire une tendance.`;
        if (t.tendance === 'proportionnelle') return `${nomSerie(x.d)} : points alignés avec l’origine, la distance est proportionnelle au temps (coefficient ${nombreFr(t.ajustement?.a ?? 0, 0)} m/min).`;
        return `${nomSerie(x.d)} : les points ne sont pas alignés avec l’origine.`;
      }),
    };
  },
  montageInitial: () => trajetDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
