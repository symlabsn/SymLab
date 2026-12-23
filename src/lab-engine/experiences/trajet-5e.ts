/**
 * Mathématiques 5e, chapitre A4 « Proportionnalité ».
 * Atelier : quatre situations. Un plan à l'échelle avec une moto à vitesse constante, le prix au
 * kilogramme sur une balance, deux tarifs de livraison dont un avec forfait (non proportionnel) et
 * le dosage du bissap. Les valeurs sont calculées par le modèle à partir des réglages.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { droiteOrigine, tendance } from '../core/graphes';
import { nombreFr } from '../core/unites';
import { LIEUX, PRODUITS, TARIFS, concentration, trajetDepart, type Produit, type Trajet } from '../models/trajet/modele';
import type { MesureTrajet, ResultatTrajet } from '../models/trajet/moteur';

type Etat = EtatSession<Trajet, ResultatTrajet, MesureTrajet>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureTrajet => !!d);
const est = (d: MesureTrajet, a: string, b: string) => d.scene === 'quartier' && ((d.depart === a && d.arrivee === b) || (d.depart === b && d.arrivee === a));

function series(s: Etat) {
  const g = new Map<string, { cle: string; d: MesureTrajet; points: MesureTrajet[] }>();
  for (const d of toutes(s)) {
    if (d.scene !== 'quartier' || d.depart === d.arrivee) continue;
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
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'trajet-echelle',
  modele: { id: 'trajet-echelle', version: '2.0.0', documentation: 'docs/lab/modeles/trajet-echelle.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:A4',
  chapitreTitre: 'A4 · Proportionnalité',
  chapitreUrl: '/bibliotheque/5e/mathematiques/a4-proportionnalite',
  titre: 'Moto, marché, livraison et bissap : proportionnel ou pas ?',
  dureeMinutes: 50,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Le prix dépend de la masse, la distance dépend du temps, le prix d’une course dépend des kilomètres : comment savoir si deux grandeurs sont proportionnelles ?',
  objectifs: ['Utiliser une échelle pour calculer une distance réelle.', 'Reconnaître une situation de proportionnalité dans un tableau et un graphique.', 'Repérer une situation qui n’est pas proportionnelle.', 'Relier distance, vitesse et durée.', 'Calculer une quatrième proportionnelle.', 'Exprimer une part du trajet en pourcentage.'],
  competences: ['Utiliser une échelle', 'Compléter un tableau de proportionnalité', 'Calculer une vitesse moyenne', 'Calculer un pourcentage'],
  prerequis: ['Proportionnalité de 6e (tableau, coefficient).', 'Conversions de longueurs et de durées.'],
  materiel: [
    { equipement: 'plan-quartier', quantite: 1, role: 'Le plan du quartier imaginaire, à une échelle réglable.' },
    { equipement: 'regle-plan', quantite: 1, role: 'Pour mesurer le trajet sur le plan.' },
    { equipement: 'moto-compteur', quantite: 1, role: 'Roule à vitesse constante ; son compteur donne la distance parcourue.' },
    { equipement: 'chrono-trajet', quantite: 1, role: 'Compte les minutes depuis le départ.' },
    { equipement: 'balance-cadran', quantite: 1, role: 'Pèse les produits du marché, de 0 à 5 kg.' },
    { equipement: 'motos-livreurs', quantite: 2, role: 'Deux livreurs, deux tarifs, une route bornée de 10 km.' },
    { equipement: 'carafes-bissap', quantite: 2, role: 'Une carafe modèle et la tienne, à doser en eau et en fleurs.' },
  ],
  securite: [],
  hypothese: { question: 'Si la moto roule deux fois plus longtemps à la même vitesse, la distance parcourue est…', propositions: ['la même', 'deux fois plus grande', 'quatre fois plus grande'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre les quatre lieux', consigne: 'Touche chaque objet de la boîte : le quartier et sa moto, la balance du marché, les deux livreurs, les carafes.', aide: 'Un objet touché t’emmène dans son lieu.', fait: (s) => ['plan-quartier', 'regle-plan', 'moto-compteur', 'chrono-trajet', 'balance-cadran', 'motos-livreurs', 'carafes-bissap'].every((x) => s.vus.includes(x)) },
    { id: 'echelle', titre: 'Du plan à la réalité', consigne: 'Au quartier, trajet École → Marché au 1/10 000 : pose la règle et enregistre. Calcule la distance réelle.', aide: '1 cm sur le plan représente 10 000 cm, soit 100 m.', fait: (s) => toutes(s).some((d) => est(d, 'ecole', 'marche') && d.echelle === 10000) },
    { id: 'tableau', titre: 'Temps et distance', consigne: 'Trajet École → Dispensaire au 1/10 000, moto à 30 km/h : enregistre à 1, 2 et 3 minutes. Que remarques-tu sur les quotients de l’ardoise ?', aide: 'Appuie sur « Rouler 1 min », enregistre, puis recommence.', fait: (s) => series(s).some((x) => est(x.d, 'ecole', 'dispensaire') && x.d.echelle === 10000 && x.d.vitesse === 30 && [1, 2, 3].every((t) => x.points.some((p) => p.t === t))) },
    { id: 'prix', titre: 'Le prix au marché', consigne: 'Au marché, pèse trois masses différentes du même produit et enregistre à chaque fois.', aide: 'Les points de l’ardoise doivent s’aligner avec l’origine.', fait: (s) => (Object.keys(PRODUITS) as Produit[]).some((k) => new Set(toutes(s).filter((d) => d.scene === 'marche' && d.produit === k && d.masse > 0).map((d) => d.masse)).size >= 3) },
    { id: 'livraison', titre: 'Deux tarifs', consigne: 'Envoie les livreurs à 2, 4 et 8 km et enregistre. Pour lequel le prix double-t-il quand la distance double ?', aide: 'Compare les deux lignes de quotients.', fait: (s) => [2, 4, 8].every((k) => toutes(s).some((d) => d.scene === 'livraison' && d.km === k)) },
    { id: 'bissap', titre: 'Le même goût', consigne: 'Mets 2,5 L d’eau dans ta carafe et trouve la masse de fleurs qui donne le même goût que le modèle. Enregistre.', aide: 'Il faut 40 g pour 1 L. Combien pour 2,5 L ?', fait: (s) => toutes(s).some((d) => d.scene === 'bissap' && d.eau === 2.5 && d.gout === 'même goût') },
  ],
  questions: [
    { id: 'q1', question: 'Quelle est la distance réelle École → Marché (12 cm sur le plan à 1/10 000), en m ?', type: 'nombre', unite: 'm', tolerance: 0, attendu: () => 1200, explication: '12 × 10 000 = 120 000 cm = 1 200 m.' },
    { id: 'q2', question: 'À 30 km/h, combien de mètres la moto parcourt-elle en une minute ?', type: 'nombre', unite: 'm', tolerance: 0, attendu: () => 500, explication: '30 km = 30 000 m en 60 min, donc 500 m par minute : c’est le coefficient de proportionnalité.' },
    { id: 'q3', question: 'Au bout d’1 min à 30 km/h, quel pourcentage des 1 500 m École → Dispensaire est parcouru (arrondi à l’unité) ?', type: 'nombre', unite: '%', tolerance: 0.5, attendu: () => 33, explication: '500 / 1 500 = 1/3 ≈ 33 %.' },
    { id: 'q4', question: 'À 45 km/h, combien de minutes dure le trajet de 1 500 m ?', type: 'nombre', unite: 'min', tolerance: 0, attendu: () => 2, explication: '45 km/h = 750 m/min ; 1 500 : 750 = 2 min.' },
    { id: 'q5', question: 'Le prix du livreur A est-il proportionnel à la distance ?', type: 'choix', options: ['Oui, car il augmente toujours de 100 F par km', 'Non, car à 0 km on paie déjà 500 F', 'On ne peut pas savoir'], correct: 1, explication: '2 km coûtent 700 F et 4 km coûtent 900 F : la distance double, pas le prix. La droite ne passe pas par l’origine.' },
    { id: 'q6', question: 'Il faut 40 g de fleurs pour 1 L. Combien de grammes pour 3,5 L ?', type: 'nombre', unite: 'g', tolerance: 0, attendu: () => 140, explication: '40 × 3,5 = 140 g.' },
  ],
  conclusionAttendue: 'À l’échelle 1/E, la distance réelle est E fois la longueur mesurée sur le plan : les distances réelles sont proportionnelles aux longueurs du plan. À vitesse constante, la distance parcourue est proportionnelle à la durée ; le coefficient est la vitesse (500 m/min pour 30 km/h). Le graphique distance-temps est une droite qui passe par l’origine. Le prix du marché, le tarif du livreur B et le dosage du bissap sont aussi proportionnels. Le tarif du livreur A ne l’est pas : à cause des 500 F de départ, ses quotients changent et sa droite ne passe pas par l’origine. Une part du trajet s’exprime en pourcentage : distance parcourue / distance totale × 100.',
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
    {
      id: 'meme-prix',
      titre: 'Quand A et B coûtent pareil',
      enonce: 'Trouve la distance pour laquelle les deux livreurs demandent le même prix, et enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.scene === 'livraison' && d.courseA === d.courseB) ? { ok: true, message: 'Bravo : à 5 km, 500 + 100 × 5 = 1 000 F et 200 × 5 = 1 000 F. Au-delà, le livreur A est moins cher.' } : { ok: false, message: 'Cherche le point où les deux droites de l’ardoise se croisent.' }),
    },
    {
      id: 'deux-mille',
      titre: '2 000 F de mangues',
      enonce: 'Avec 2 000 F au plus, pèse la plus grande masse de mangues possible au demi-kilogramme près et enregistre.',
      reussi: (s) => (toutes(s).some((d) => d.scene === 'marche' && d.produit === 'mangue' && d.masse === 3) ? { ok: true, message: 'Bravo : 3 kg coûtent 1 800 F, et 3,5 kg coûteraient 2 100 F.' } : { ok: false, message: 'Le kilogramme de mangues coûte 600 F : cherche la plus grande masse qui ne dépasse pas 2 000 F.' }),
    },
  ],
  limites: ['Prix, tarifs et dosage inventés pour l’atelier.', 'Sur la maquette, les bâtiments et la moto sont plus grands que l’échelle.', 'Quartier fictif : ses distances ne correspondent à aucun lieu réel.', 'Trajets en ligne droite ; vitesse constante, sans arrêt ni freinage.', 'Le partage proportionnel et les pourcentages d’évolution se travaillent dans le cours.'],
  pistesLibres: ['Au marché, compare les droites des trois produits : laquelle monte le plus vite ?', 'Compare les tableaux à 20, 30 et 40 km/h : que devient le coefficient ?', 'Le même trajet à 1/5 000 et à 1/20 000 : quel rapport entre les distances réelles ?'],
  exercicesComplementaires: [
    { titre: 'Échelle', enonce: 'Sur une carte à 1/50 000, deux villages sont à 7 cm. Quelle distance réelle ?', reponse: '350 000 cm = 3,5 km.' },
    { titre: 'Vitesse', enonce: 'Un cycliste parcourt 18 km en 1 h 30 min. Quelle est sa vitesse moyenne ?', reponse: '18 : 1,5 = 12 km/h.' },
  ],
  analyse: (s) => {
    const scene = s.montage.scene;
    const lignes = s.mesures.map((m) => {
      const d = m.donnees;
      if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
      if (d.scene === 'marche') return [String(m.n), PRODUITS[d.produit].nom, `${nombreFr(d.masse, 1)} kg`, `${d.prix} F`, d.masse ? `${nombreFr(d.prix / d.masse, 0)} F/kg` : '—', ''];
      if (d.scene === 'livraison') return [String(m.n), 'Livreurs A et B', `${d.km} km`, `A ${d.courseA} F, B ${d.courseB} F`, d.km ? `A ${nombreFr(d.courseA / d.km, 0)}, B ${nombreFr(d.courseB / d.km, 0)} F/km` : '—', d.courseA === d.courseB ? 'même prix' : ''];
      if (d.scene === 'bissap') return [String(m.n), 'Bissap', `${nombreFr(d.eau, 1)} L`, `${d.fleurs} g`, `${nombreFr(concentration(d), 1)} g/L`, d.gout];
      return [String(m.n), `${LIEUX[d.depart].nom} → ${LIEUX[d.arrivee].nom}, ${nombreFr(d.planCm, 1)} cm à 1/${d.echelle}, soit ${d.distance} m`, `${d.t} min`, `${nombreFr(d.parcourue, 1)} m`, `${d.vitesse} km/h`, `${nombreFr(d.pourcentage, 1)} % du trajet`];
    });
    const colonnes = ['n°', 'Situation', '1re grandeur', '2e grandeur', 'Coefficient', 'Remarque'];
    const ici = toutes(s).filter((d) => d.scene === scene);
    const uniques = (l: { x: number; y: number }[]) => [...new Map(l.map((q) => [`${q.x}|${q.y}`, q])).values()].sort((a, b) => a.x - b.x || a.y - b.y);
    /** Une série, sa droite et la phrase qui la lit. */
    const lire = (nom: string, points: { x: number; y: number }[], unite: string, lettre: string) => {
      const t = tendance(points);
      const a = t.ajustement;
      const modele = t.tendance === 'proportionnelle' && a ? { pente: a.a, etiquette: `${lettre} = ${nombreFr(a.a, 0)} × ${unite}` } : t.tendance === 'affine' && a ? { pente: a.a, ordonnee: a.b, etiquette: `${lettre} = ${nombreFr(a.b, 0)} + ${nombreFr(a.a, 0)} × ${unite}` } : undefined;
      const phrase =
        t.tendance === 'insuffisant'
          ? `${nom} : il faut au moins trois mesures différentes pour lire une tendance.`
          : t.tendance === 'proportionnelle'
            ? `${nom} : points alignés avec l’origine, les grandeurs sont proportionnelles (coefficient ${nombreFr(a?.a ?? 0, 0)}).`
            : t.tendance === 'affine'
              ? `${nom} : points alignés, mais la droite ne passe pas par l’origine. Ce n’est pas proportionnel.`
              : `${nom} : les points ne sont pas alignés, ce n’est pas proportionnel.`;
      return { serie: { nom, points, modele }, phrase };
    };
    if (scene !== 'quartier') {
      const l =
        scene === 'marche'
          ? (Object.keys(PRODUITS) as Produit[]).map((k) => lire(PRODUITS[k].nom, uniques(ici.filter((d) => d.produit === k).map((d) => ({ x: d.masse, y: d.prix }))), 'm', 'prix'))
          : scene === 'livraison'
            ? (Object.keys(TARIFS) as ('A' | 'B')[]).map((k) => lire(`Livreur ${k}`, uniques(ici.map((d) => ({ x: d.km, y: k === 'A' ? d.courseA : d.courseB }))), 'd', 'prix'))
            : [lire('Ma carafe', uniques(ici.map((d) => ({ x: d.eau, y: d.fleurs }))), 'eau', 'fleurs')];
      const pleines = l.filter((x) => x.serie.points.length);
      return {
        colonnes,
        lignes,
        axes: scene === 'marche' ? { x: { nom: 'masse', unite: 'kg' }, y: { nom: 'prix', unite: 'F' } } : scene === 'livraison' ? { x: { nom: 'distance', unite: 'km' }, y: { nom: 'prix', unite: 'F' } } : { x: { nom: 'eau', unite: 'L' }, y: { nom: 'fleurs', unite: 'g' } },
        series: pleines.map((x) => x.serie),
        interpretation: pleines.map((x) => x.phrase),
      };
    }
    const ss = series(s).filter((x) => x.points.length);
    return {
      colonnes,
      lignes,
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
