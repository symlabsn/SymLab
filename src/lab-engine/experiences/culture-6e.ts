/**
 * SVT 6e, leçon L5 « Amélioration de la production d'aliments par les animaux et les végétaux
 * chlorophylliens ».
 * Atelier : quatre bacs de mil ; comparer un bac témoin à des bacs qui ne diffèrent que par
 * l'arrosage ou par le compost, mesurer les plants semaine après semaine. Croissance simulée
 * (ordres de grandeur). Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { NOM_ARROSAGE, NOM_SOL, cultureDepart, texteBac, texteCm, type Culture } from '../models/culture/modele';
import type { MesureBac, MesureCulture, ResultatCulture } from '../models/culture/moteur';

type Etat = EtatSession<Culture, ResultatCulture, MesureCulture>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCulture => !!d);
/** Deux bacs d'une même mesure qui ne diffèrent que par ce facteur. */
const paire = (d: MesureCulture, f: 'arrosage' | 'sol') => {
  const autre = f === 'arrosage' ? 'sol' : 'arrosage';
  for (const a of d.bacs) for (const b of d.bacs) if (a !== b && a[f] !== b[f] && a[autre] === b[autre]) return [a, b] as [MesureBac, MesureBac];
  return null;
};
const cle = (b: MesureBac) => `${b.arrosage}|${b.sol}`;

export const culture6e: DefinitionExperience<Culture, ResultatCulture, MesureCulture> = {
  id: 'bacs-culture-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'bacs-culture',
  modele: { id: 'bacs-culture', version: '1.0.0', documentation: 'docs/lab/modeles/bacs-culture.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L5',
  chapitreTitre: 'L5 · Amélioration de la production d’aliments',
  chapitreUrl: '/bibliotheque/6e/svt/l5-amelioration-de-la-production-d-aliments-par-les-animaux-et-les-vegetaux-chlo',
  titre: 'Mieux faire pousser le mil',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'L’eau et le compost permettent-ils de mieux faire pousser le mil ? Peut-on trop arroser ?',
  objectifs: ['Identifier des conditions qui améliorent la production des végétaux.', 'Concevoir une comparaison avec un témoin et un seul facteur.', 'Mesurer, calculer une moyenne, tracer une courbe de croissance.'],
  competences: ['Concevoir une expérience', 'Mesurer', 'Calculer une moyenne', 'Lire un graphique'],
  prerequis: ['Production de matière par les végétaux (L4)'],
  materiel: [
    { equipement: 'bacs-culture', quantite: 4, role: 'Quatre bacs semés de 5 plants de mil.' },
    { equipement: 'arrosoir', quantite: 1, role: 'Règle l’arrosage de chaque bac.' },
    { equipement: 'compost', quantite: 1, role: 'Engrais organique mélangé au sable.' },
    { equipement: 'regle-plants', quantite: 1, role: 'Mesure la hauteur des plants (cm).' },
  ],
  securite: ['Se laver les mains après avoir manipulé le compost.', 'Les engrais chimiques et les pesticides ne sont manipulés que par des adultes, avec gants.'],
  hypothese: { question: 'Le mil pousse le mieux…', propositions: ['avec beaucoup d’eau, le plus possible', 'avec un arrosage suffisant et du compost', 'sans arrosage : il est habitué à la sécheresse'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les bacs, l’arrosoir, le compost et la règle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['bacs-culture', 'arrosoir', 'compost', 'regle-plants'].every((x) => s.vus.includes(x)) },
    { id: 'plan', titre: 'Prépare les bacs', consigne: 'A est le témoin (arrosage suffisant, sable). Mets du compost dans B, peu d’eau dans C, trop d’eau dans D. Fais passer 2 semaines et enregistre.', aide: 'Chaque bac ne diffère du témoin que par un seul facteur.', fait: (s) => toutes(s).some((d) => d.semaine >= 2 && !!paire(d, 'sol') && !!paire(d, 'arrosage')) },
    { id: 'suivi', titre: 'Suis la croissance', consigne: 'Enregistre une mesure aux semaines 4, 6 et 8.', aide: '« +2 semaines » puis « Enregistrer ».', fait: (s) => [4, 6, 8].every((w) => toutes(s).some((d) => d.semaine === w)) },
    { id: 'graphique', titre: 'Lis le graphique', consigne: 'Ouvre le graphique : une courbe par bac. Quel bac pousse le mieux ?', aide: 'La courbe la plus haute.', fait: (s) => toutes(s).filter((d) => d.semaine > 0).length >= 4 },
  ],
  questions: [
    { id: 'compost', question: 'Le compost améliore-t-il la croissance (compare A et B) ?', type: 'choix', options: ['oui', 'non'], correct: 0, explication: 'B (compost) est plus haut que le témoin A : le compost enrichit le sol en éléments minéraux.' },
    { id: 'trop', question: 'Trop d’eau (bac D) donne-t-il de plus grands plants que le témoin ?', type: 'choix', options: ['oui, toujours plus', 'non, moins grands que le témoin'], correct: 1, explication: 'Dans un sol détrempé, les racines manquent d’air : il faut arroser suffisamment, sans excès.' },
    { id: 'pourquoi5', question: 'Pourquoi mesure-t-on 5 plants par bac et pas un seul ?', type: 'choix', options: ['pour aller plus vite', 'parce que les plants ne sont pas tous pareils : la moyenne est plus fiable', 'parce que c’est joli'], correct: 1, explication: 'Deux plants d’un même bac n’ont pas exactement la même taille.' },
  ],
  conclusionAttendue: 'La production du mil dépend des conditions : un arrosage suffisant et un sol enrichi en compost donnent les plus grands plants ; le manque d’eau, mais aussi l’excès d’eau, la réduisent. Pour le montrer, on compare des bacs qui ne diffèrent que par un seul facteur à un bac témoin, et on mesure plusieurs plants.',
  defis: [
    {
      id: 'record',
      titre: 'Le meilleur bac',
      enonce: 'Obtiens, à la semaine 8, un bac dont la hauteur moyenne dépasse 70 cm, et enregistre.',
      reussi: (s) => {
        const b = toutes(s).filter((d) => d.semaine === 8).flatMap((d) => d.bacs).find((x) => x.moyenne > 70);
        return b ? { ok: true, message: `Bravo : bac ${b.nom} (${texteBac(b)}), ${texteCm(b.moyenne)}.` } : { ok: false, message: 'Combine les deux réglages les plus favorables et attends la semaine 8.' };
      },
    },
    {
      id: 'secheresse',
      titre: 'Sans arrosage',
      enonce: 'Montre ce que deviennent des plants jamais arrosés, comparés au témoin, à la semaine 4 au moins.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.semaine >= 4 && x.bacs.some((b) => b.arrosage === 0) && x.bacs.some((b) => b.arrosage === 2));
        if (!d) return { ok: false, message: 'Mets un bac sans arrosage à côté d’un bac arrosé normalement, même sol.' };
        const sec = d.bacs.find((b) => b.arrosage === 0)!;
        return { ok: true, message: `Sans eau : ${texteCm(sec.moyenne)} seulement à la semaine ${d.semaine}. L’eau est indispensable.` };
      },
    },
  ],
  limites: ['Croissance simulée : la taille maximale (80 cm à 8 semaines) et les effets de l’eau et du compost sont des ordres de grandeur supposés, à vérifier par une vraie culture.', 'Ni les engrais minéraux, ni la lumière, ni les ravageurs ne sont modélisés.'],
  pistesLibres: ['Peu d’eau mais du compost : le compost compense-t-il le manque d’eau ?', 'Refais la même culture : les moyennes changent-elles beaucoup ?'],
  exercicesComplementaires: [
    { titre: 'Moyenne', enonce: 'Cinq plants mesurent 40, 42, 38, 41 et 39 cm. Hauteur moyenne ?', reponse: '200 ÷ 5 = 40 cm.' },
    { titre: 'Témoin', enonce: 'Un élève compare un bac avec compost et peu d’eau à un bac sans compost bien arrosé. Que lui reprocher ?', reponse: 'Deux facteurs changent : on ne sait pas lequel explique la différence.' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
    for (const d of ms)
      for (const b of d.bacs) {
        const k = `${d.graine}|${b.nom}|${cle(b)}`;
        if (!series.has(k)) series.set(k, { nom: `${b.nom} : ${texteBac(b)}`, points: [{ x: 0, y: 0 }] });
        const sr = series.get(k)!;
        if (!sr.points.some((p) => p.x === d.semaine)) sr.points.push({ x: d.semaine, y: b.moyenne });
      }
    const dernier = ms.filter((d) => d.semaine > 0).at(-1);
    return {
      colonnes: ['n°', 'Semaine', 'A (cm)', 'B (cm)', 'C (cm)', 'D (cm)'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
        return [String(m.n), String(d.semaine), ...d.bacs.map((b) => String(b.moyenne).replace('.', ','))];
      }),
      axes: { x: { nom: 'semaine', unite: 'sem.' }, y: { nom: 'hauteur moyenne', unite: 'cm' } },
      series: [...series.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.x - b.x) })),
      interpretation: dernier
        ? [
            `Semaine ${dernier.semaine} : ${dernier.bacs.map((b) => `bac ${b.nom} (${NOM_ARROSAGE[b.arrosage]}, ${NOM_SOL[b.sol]}) ${texteCm(b.moyenne)}`).join(' ; ')}.`,
            `Le plus grand : bac ${[...dernier.bacs].sort((a, b) => b.moyenne - a.moyenne)[0].nom}.`,
          ]
        : [],
    };
  },
  montageInitial: () => cultureDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
