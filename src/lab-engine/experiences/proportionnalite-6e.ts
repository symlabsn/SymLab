/**
 * Mathématiques 6e, chapitre A8 « Proportionnalité ».
 * Atelier : un robinet au débit constant remplit un bidon gradué ; l'élève chronomètre, lit le
 * niveau, remplit le tableau temps-volume et trace le graphique. Avec de l'eau au départ, la
 * situation n'est plus proportionnelle. Contenu original SymLab, à relire par un professeur de
 * mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { droiteOrigine, tendance } from '../core/graphes';
import { lireNombre, nombreFr } from '../core/unites';
import { remplissageDepart, texteLitres, texteTemps, type Remplissage } from '../models/remplissage/modele';
import type { MesureRemplissage, ResultatRemplissage } from '../models/remplissage/moteur';

type Etat = EtatSession<Remplissage, ResultatRemplissage, MesureRemplissage>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureRemplissage => !!d && !d.deborde);
const litresMin = (debit: number) => nombreFr(debit / 10, 1).replace(/,0$/, '');

/** Mesures regroupées par réglage (débit, eau au départ). */
function series(s: Etat) {
  const g = new Map<string, { debit: number; initial: number; points: MesureRemplissage[] }>();
  for (const d of toutes(s)) {
    const k = `${d.debit}|${d.initial}`;
    if (!g.has(k)) g.set(k, { debit: d.debit, initial: d.initial, points: [] });
    const x = g.get(k)!;
    if (!x.points.some((p) => p.t === d.t)) x.points.push(d);
  }
  return [...g.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.t - b.t) }));
}
const nomSerie = (x: { debit: number; initial: number }) => `${litresMin(x.debit)} L/min, ${x.initial ? `${texteLitres(x.initial)} au départ` : 'bidon vide'}`;
/** Série proportionnelle principale : bidon vide au départ, la plus fournie. */
const principale = (s: Etat) =>
  series(s)
    .filter((x) => x.initial === 0 && x.points.some((p) => p.t > 0))
    .sort((a, b) => b.points.length - a.points.length)[0];
const debitRef = (s: Etat) => principale(s)?.debit ?? s.montage.debit;

export const proportionnalite6e: DefinitionExperience<Remplissage, ResultatRemplissage, MesureRemplissage> = {
  id: 'proportionnalite-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'remplissage-bidon',
  modele: { id: 'remplissage-bidon', version: '1.0.0', documentation: 'docs/lab/modeles/remplissage-bidon.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A8',
  chapitreTitre: 'A8 · Proportionnalité',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a8-proportionnalite',
  titre: 'Remplir un bidon : temps et volume',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Le volume d’eau dans un bidon est-il proportionnel au temps pendant lequel le robinet coule ?',
  objectifs: ['Remplir un tableau de mesures et reconnaître un tableau de proportionnalité.', 'Trouver le coefficient de proportionnalité et l’utiliser.', 'Reconnaître le graphique d’une situation de proportionnalité.'],
  competences: ['Lire une graduation', 'Compléter un tableau de proportionnalité', 'Lire un graphique'],
  prerequis: ['Nombres décimaux (A1), multiplication (A5)'],
  materiel: [
    { equipement: 'robinet-debit', quantite: 1, role: 'Coule toujours au même débit, réglable.' },
    { equipement: 'bidon-gradue', quantite: 1, role: 'Bidon de 20 L gradué tous les 0,5 L ; le niveau se lit au décilitre.' },
    { equipement: 'chronometre', quantite: 1, role: 'Mesure le temps d’ouverture du robinet.' },
  ],
  securite: [],
  hypothese: { question: 'Si le robinet coule deux fois plus longtemps, le bidon contient…', propositions: ['deux fois plus d’eau', 'un peu plus d’eau', 'on ne peut pas savoir'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le robinet, le bidon et le chronomètre pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['robinet-debit', 'bidon-gradue', 'chronometre'].every((x) => s.vus.includes(x)) },
    { id: 'tableau', titre: 'Mesure à trois instants', consigne: 'Bidon vide au départ : ouvre le robinet, lis le niveau, enregistre. Recommence pour avoir au moins trois temps différents avec le même débit.', aide: '« Ouvrir 1 min » ajoute une minute au chronomètre ; « Enregistrer » note le temps et le niveau.', fait: (s) => series(s).some((x) => x.initial === 0 && x.points.filter((p) => p.t > 0).length >= 3) },
    { id: 'double', titre: 'Double le temps', consigne: 'Dans ton tableau (même débit, bidon vide au départ), il faut un temps et son double : par exemple 1 min et 2 min. Compare les volumes.', aide: 'Si tu as 1 min 30 s, mesure aussi à 3 min.', fait: (s) => series(s).some((x) => x.initial === 0 && x.points.some((p) => p.t > 0 && x.points.some((q) => q.t === 2 * p.t))) },
    { id: 'depart', titre: 'Avec 2 L au départ', consigne: 'Dans les réglages, mets 2 L d’eau au départ, puis fais trois mesures à des temps différents.', aide: 'Changer un réglage remet le chronomètre à zéro.', fait: (s) => series(s).some((x) => x.initial === 20 && x.points.filter((p) => p.t > 0).length >= 3) },
  ],
  questions: [
    { id: 'coef', question: 'Bidon vide au départ : combien de litres coulent en 1 minute (coefficient de proportionnalité) ?', type: 'nombre', unite: 'L/min', tolerance: 0.001, attendu: (s: Etat) => debitRef(s) / 10, explication: 'On divise un volume du tableau par le temps correspondant (en minutes) : on trouve toujours le même nombre.' },
    { id: 'cinq', question: 'Avec ce débit et le bidon vide au départ, quel volume obtient-on en 5 minutes ?', type: 'nombre', unite: 'L', tolerance: 0.001, attendu: (s: Etat) => (debitRef(s) * 5) / 10, explication: 'Volume = coefficient × temps : on multiplie le débit par 5.' },
    { id: 'non', question: 'Avec 2 L au départ, le volume est-il proportionnel au temps ?', type: 'choix', options: ['oui', 'non'], correct: 1, explication: 'Non : à 0 min il y a déjà 2 L, et en doublant le temps on ne double pas le volume. La droite ne passe pas par l’origine.' },
  ],
  conclusionAttendue: 'Quand le robinet coule à débit constant dans un bidon vide, le volume est proportionnel au temps : on passe du temps (en minutes) au volume en multipliant toujours par le même nombre, le débit. Si le temps double, le volume double. Les points du graphique sont alignés avec l’origine. S’il y a de l’eau au départ, ce n’est plus une situation de proportionnalité.',
  defis: [
    {
      id: 'dix-litres',
      titre: 'Exactement 10 L',
      enonce: 'Le chronomètre avance par demi-minutes. Choisis un débit qui permet d’obtenir exactement 10 L dans le bidon vide, puis enregistre la mesure.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.initial === 0 && x.niveau === 100);
        return d ? { ok: true, message: `Bravo : ${litresMin(d.debit)} L/min pendant ${texteTemps(d.t)} donne 10 L.` } : { ok: false, message: 'Il faut une mesure à 10 L avec le bidon vide au départ. Essaie 1 L/min ou 2 L/min.' };
      },
    },
    {
      id: 'plein',
      titre: 'Quand le bidon sera-t-il plein ?',
      enonce: 'Avec un débit de 1,6 L/min et le bidon vide, au bout de combien de minutes le bidon de 20 L est-il plein ? Calcule, saisis ta réponse, puis vérifie avec le robinet.',
      reponse: { label: 'Durée', unite: 'min' },
      reussi: (s) => {
        const v = lireNombre(s.reponseDefi);
        if (v === null) return { ok: false, message: 'Saisis ta réponse en minutes.' };
        return Math.abs(v - 12.5) < 0.01 ? { ok: true, message: 'Bravo : 20 ÷ 1,6 = 12,5 min, soit 12 min 30 s.' } : { ok: false, message: 'Pas encore : combien de fois 1,6 L dans 20 L ?' };
      },
    },
  ],
  limites: ['Débit constant, choisi dans une liste ; pas de pression ni de fuite.', 'Temps par demi-minutes ; niveau lu au décilitre près.', 'Au-delà de 20 L, le bidon déborde : ces mesures ne sont pas tracées.'],
  pistesLibres: ['Compare deux débits sur le même graphique : quelle droite monte le plus vite ?', 'Avec 5 L au départ, en combien de temps le bidon est-il plein ?'],
  exercicesComplementaires: [
    { titre: 'Quatrième proportionnelle', enonce: 'Un robinet remplit 6 L en 4 min. Combien en 10 min ?', reponse: '1,5 L par minute, donc 15 L.' },
    { titre: 'Reconnaître', enonce: 'Un taxi compte 500 F de prise en charge puis 200 F par km. Le prix est-il proportionnel à la distance ?', reponse: 'Non : 0 km coûte déjà 500 F.' },
  ],
  analyse: (s) => {
    const ss = series(s);
    return {
      colonnes: ['n°', 'Débit (L/min)', 'Au départ (L)', 'Temps (min)', 'Volume (L)', 'Volume ÷ temps'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
        const tm = d.t / 60;
        return [String(m.n), litresMin(d.debit), nombreFr(d.initial / 10, 1), nombreFr(tm, 1).replace(/,0$/, ''), d.deborde ? 'déborde' : nombreFr(d.niveau / 10, 1), tm > 0 && !d.deborde ? nombreFr(d.niveau / 10 / tm, 2) : '—'];
      }),
      axes: { x: { nom: 'temps', unite: 'min' }, y: { nom: 'volume', unite: 'L' } },
      series: ss.map((x) => {
        const pts = x.points.map((p) => ({ x: p.t / 60, y: p.niveau / 10 }));
        const t = tendance(pts);
        const a = droiteOrigine(pts)?.a;
        return { nom: nomSerie(x), points: pts, modele: t.tendance === 'proportionnelle' && a ? { pente: a, etiquette: `V = ${nombreFr(a, 2)} × t` } : undefined };
      }),
      interpretation: ss.map((x) => {
        const pts = x.points.map((p) => ({ x: p.t / 60, y: p.niveau / 10 }));
        const t = tendance(pts);
        if (t.tendance === 'insuffisant') return `${nomSerie(x)} : il faut au moins trois mesures pour lire une tendance.`;
        if (t.tendance === 'proportionnelle') return `${nomSerie(x)} : les points sont alignés avec l’origine, le volume est proportionnel au temps (coefficient ${nombreFr(t.ajustement?.a ?? 0, 2)} L/min).`;
        if (t.tendance === 'affine') return `${nomSerie(x)} : les points sont alignés mais la droite ne passe pas par l’origine : ce n’est pas une situation de proportionnalité.`;
        return `${nomSerie(x)} : les points ne sont pas alignés.`;
      }),
    };
  },
  montageInitial: () => remplissageDepart(12, 0),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
