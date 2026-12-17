/**
 * SVT 6e, leçon L5 « Amélioration de la production d'aliments par les animaux et les végétaux
 * chlorophylliens ».
 * Atelier : mini-ferme de l'école. Quatre parcelles de mil (un témoin, trois parcelles qui ne
 * diffèrent que par une pratique) et deux enclos d'embouche ovine ; on suit la croissance et la
 * prise de poids sur une ligne du temps de 12 semaines, puis on récolte, on pèse et on compare les
 * rendements. Valeurs simulées (ordres de grandeur). Contenu original SymLab, à relire par un
 * professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import {
  NOM_FACTEUR,
  RENDEMENT_REF,
  SEMAINES,
  differencesEnclos,
  differencesParcelles,
  fermeDepart,
  texteCm,
  texteEnclos,
  texteKg,
  texteParcelle,
  texteRendement,
  type Ferme,
} from '../models/culture/modele';
import type { MesureCulture, MesureEnclos, MesureParcelle, ResultatCulture } from '../models/culture/moteur';

type Etat = EtatSession<Ferme, ResultatCulture, MesureCulture>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCulture => !!d);
const recoltes = (s: Etat) => toutes(s).filter((d) => d.recolte);
const ecartTemoin = (p: MesureParcelle, t: MesureParcelle) => differencesParcelles(p, t);
/** B, C et D diffèrent chacune du témoin A par une seule pratique, et pas la même. */
const planParcelles = (f: Ferme) => {
  const d = (['B', 'C', 'D'] as const).map((p) => differencesParcelles(f.parcelles[p], f.parcelles.A));
  return d.every((x) => x.length === 1) && new Set(d.map((x) => x[0])).size === 3;
};
const pct = (x: number, ref: number) => `${x >= ref ? '+' : '−'}${Math.round(Math.abs(x / ref - 1) * 100)} %`;

export const culture6e: DefinitionExperience<Ferme, ResultatCulture, MesureCulture> = {
  id: 'bacs-culture-6e',
  version: '2.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'bacs-culture',
  modele: { id: 'bacs-culture', version: '2.0.0', documentation: 'docs/lab/modeles/bacs-culture.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L5',
  chapitreTitre: 'L5 · Amélioration de la production d’aliments',
  chapitreUrl: '/bibliotheque/6e/svt/l5-amelioration-de-la-production-d-aliments-par-les-animaux-et-les-vegetaux-chlo',
  titre: 'Mini-ferme de l’école : récoltes de mil et embouche des moutons',
  dureeMinutes: 50,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Quelles pratiques permettent de récolter plus de mil et d’obtenir des moutons plus lourds ? Lesquelles réduisent la production ?',
  objectifs: [
    'Identifier les conditions favorables à la production végétale (eau, sels minéraux du sol, lumière, semence) et animale (alimentation, eau, soins, abri).',
    'Comparer chaque pratique à un témoin, en ne changeant qu’un seul facteur à la fois.',
    'Suivre une croissance sur une ligne du temps, peser une récolte, calculer et comparer des rendements.',
  ],
  competences: ['Concevoir une expérience avec témoin', 'Mesurer et peser', 'Calculer une moyenne et un rendement', 'Lire un tableau comparatif'],
  prerequis: ['Les végétaux verts fabriquent leur matière avec l’eau, les sels minéraux, le CO₂ et la lumière (L4).'],
  materiel: [
    { equipement: 'parcelles-mil', quantite: 4, role: 'Quatre parcelles de 1,8 m × 1,8 m semées de mil souna (9 poquets).' },
    { equipement: 'goutte-a-goutte', quantite: 1, role: 'Réservoir surélevé et gaines percées : l’eau arrive au pied des plants.' },
    { equipement: 'compost', quantite: 1, role: 'Fumure organique (compost et fumier) mélangée au sol.' },
    { equipement: 'engrais-microdose', quantite: 1, role: 'Une pincée d’engrais minéral dans chaque poquet.' },
    { equipement: 'semences-ameliorees', quantite: 1, role: 'Semence de mil sélectionnée par la recherche agricole.' },
    { equipement: 'ombriere', quantite: 1, role: 'Filet d’ombrage qui arrête environ la moitié de la lumière.' },
    { equipement: 'jalon-gradue', quantite: 4, role: 'Mesure la hauteur des pieds (cm).' },
    { equipement: 'moutons-embouche', quantite: 6, role: 'Deux enclos de trois jeunes béliers (environ 25 kg).' },
    { equipement: 'ration-embouche', quantite: 1, role: 'Fane d’arachide, tourteau, son de mil et pierre à lécher.' },
    { equipement: 'bascule-betail', quantite: 1, role: 'Pèse les moutons chaque semaine (kg).' },
    { equipement: 'balance-recolte', quantite: 1, role: 'Pèse les grains récoltés (g).' },
  ],
  securite: [
    'Se laver les mains après avoir manipulé le compost, le fumier ou les animaux.',
    'L’engrais minéral, les produits de traitement et les vaccins sont manipulés par des adultes (agent d’agriculture, vétérinaire), avec gants.',
    'Approcher les moutons calmement, sans courir ni crier.',
  ],
  hypothese: {
    question: 'Pour produire plus de mil…',
    propositions: ['il faut arroser le plus possible', 'il faut assez d’eau, un sol enrichi, du soleil et une bonne semence', 'le mil n’a besoin de rien : il pousse partout'],
  },
  protocole: [
    {
      id: 'materiel',
      titre: 'Découvre la mini-ferme',
      consigne: 'Touche les parcelles, le goutte-à-goutte, le compost, les moutons et la bascule.',
      aide: 'Dans la boîte à matériel, ou directement dans la scène.',
      fait: (s) => ['parcelles-mil', 'goutte-a-goutte', 'compost', 'moutons-embouche', 'bascule-betail'].every((x) => s.vus.includes(x)),
    },
    {
      id: 'parcelles',
      titre: 'Prépare les parcelles',
      consigne: 'Garde A comme témoin (arrosoir chaque jour, sans fumure, plein soleil, semence locale). Change une seule pratique dans B, une autre dans C, une autre dans D.',
      aide: 'Par exemple : compost dans B, goutte-à-goutte dans C, ombrière sur D.',
      fait: (s) => planParcelles(s.montage) || toutes(s).some((d) => d.parcelles.slice(1).every((p) => ecartTemoin(p, d.parcelles[0]).length === 1) && new Set(d.parcelles.slice(1).map((p) => ecartTemoin(p, d.parcelles[0])[0])).size === 3),
    },
    {
      id: 'enclos',
      titre: 'Prépare l’embouche',
      consigne: 'L’enclos 1 est le témoin (pâturage seul). Donne la ration d’embouche à l’enclos 2, sans rien changer d’autre.',
      aide: 'Réglages → Enclos 2 → Alimentation.',
      fait: (s) => {
        const ok = (a: { alimentation: string }, b: { alimentation: string }, d: string[]) => d.length === 1 && d[0] === 'alimentation' && a.alimentation === 'paturage' && b.alimentation === 'ration';
        const e = s.montage.enclos;
        return ok(e['1'], e['2'], differencesEnclos(e['1'], e['2'])) || toutes(s).some((d) => ok(d.enclos[0], d.enclos[1], differencesEnclos(d.enclos[0], d.enclos[1])));
      },
    },
    {
      id: 'suivi',
      titre: 'Suis la saison',
      consigne: 'Lance la saison et enregistre une mesure aux semaines 4 et 8 : hauteur des pieds, masse des moutons.',
      aide: '« +1 semaine » ou « Lancer la saison », puis « Enregistrer ».',
      fait: (s) => [4, 8].every((w) => toutes(s).some((d) => d.semaine === w)),
    },
    {
      id: 'recolte',
      titre: 'Récolte et compare',
      consigne: 'À la semaine 12, récolte les chandelles, pèse les grains et enregistre : compare les rendements au témoin.',
      aide: 'Bouton « Récolter et peser », puis « Enregistrer ».',
      fait: (s) => recoltes(s).length > 0,
    },
  ],
  questions: [
    { id: 'compost', question: 'Le compost (ou l’engrais en microdose) augmente-t-il le rendement par rapport au témoin ?', type: 'choix', options: ['oui', 'non'], correct: 0, explication: 'Il apporte au sol des sels minéraux que les racines absorbent : les pieds sont plus vigoureux et les chandelles plus lourdes.' },
    { id: 'exces', question: 'Un sol inondé donne-t-il plus de grains qu’un arrosage suffisant ?', type: 'choix', options: ['oui, plus d’eau donne toujours plus', 'non, moins : les racines manquent d’air'], correct: 1, explication: 'L’eau est indispensable, mais en excès elle chasse l’air du sol et asphyxie les racines.' },
    { id: 'goutte', question: 'Le goutte-à-goutte utilise moins d’eau que l’arrosoir. Pourquoi le rendement reste-t-il bon ?', type: 'choix', options: ['parce que l’eau arrive au pied de chaque plant, avec peu de pertes', 'parce que le mil n’a pas besoin d’eau'], correct: 0, explication: 'L’eau est apportée goutte à goutte au niveau des racines : moins d’évaporation et de ruissellement. Une technique utile là où l’eau est rare.' },
    { id: 'ombre', question: 'Que devient le rendement sous l’ombrière ?', type: 'choix', options: ['il augmente', 'il diminue : la plante fabrique moins de matière avec moins de lumière'], correct: 1, explication: 'La lumière est nécessaire à la fabrication de la matière (L4) : à l’ombre, les pieds s’allongent mais les chandelles sont petites.' },
    { id: 'ration', question: 'Quel enclos donne les moutons les plus lourds ?', type: 'choix', options: ['celui du pâturage seul', 'celui de la ration d’embouche'], correct: 1, explication: 'L’animal est hétérotrophe : il grossit grâce à la matière qu’il mange. Une ration riche (fane, tourteau, son) fait gagner plus de poids.' },
    { id: 'temoin', question: 'Pourquoi garder une parcelle et un enclos témoins ?', type: 'choix', options: ['pour comparer : sans témoin on ne sait pas si la pratique a un effet', 'pour avoir moins de travail'], correct: 0, explication: 'Le témoin est identique en tout, sauf la pratique testée.' },
  ],
  conclusionAttendue:
    'La production du mil augmente avec un apport d’eau suffisant (le goutte-à-goutte économise l’eau), un sol enrichi en sels minéraux (compost, fumier, engrais en microdose), la pleine lumière et une semence améliorée ; le manque d’eau, l’excès d’eau et l’ombre la réduisent. Les moutons grossissent plus avec une ration riche, de l’eau à volonté, des soins (vaccins, déparasitage) et un abri. Pour le montrer, on compare chaque pratique à un témoin en ne changeant qu’un seul facteur.',
  defis: [
    {
      id: 'record',
      titre: 'Le grenier plein',
      enonce: 'Obtiens une parcelle qui dépasse 1 500 kg/ha à la récolte, et enregistre la pesée.',
      reussi: (s) => {
        const p = recoltes(s).flatMap((d) => d.parcelles).find((x) => (x.rendement ?? 0) > 1500);
        return p ? { ok: true, message: `Bravo : parcelle ${p.nom} (${texteParcelle(p)}), ${texteRendement(p.rendement!)}, soit ${pct(p.rendement!, RENDEMENT_REF)} par rapport à 750 kg/ha.` } : { ok: false, message: 'Une seule pratique ne suffit pas : combine les plus favorables dans une même parcelle (en mode libre).' };
      },
    },
    {
      id: 'secheresse',
      titre: 'Sans eau',
      enonce: 'Compare, jusqu’à la récolte, une parcelle jamais arrosée à une parcelle arrosée, toutes les autres pratiques identiques.',
      reussi: (s) => {
        for (const d of recoltes(s))
          for (const a of d.parcelles)
            for (const b of d.parcelles) {
              const ecart = differencesParcelles(a, b);
              if (a.eau === 'aucun' && b.eau !== 'aucun' && ecart.length === 1)
                return { ok: true, message: `Sans eau : ${texteRendement(a.rendement ?? 0)} contre ${texteRendement(b.rendement ?? 0)}. L’eau est indispensable à la production.` };
            }
        return { ok: false, message: 'Règle une parcelle sur « aucun arrosage » et une autre identique mais arrosée, puis va jusqu’à la récolte.' };
      },
    },
    {
      id: 'tabaski',
      titre: 'Prêt pour la Tabaski',
      enonce: 'Obtiens un enclos dont les moutons pèsent en moyenne plus de 35 kg à la semaine 12, et enregistre.',
      reussi: (s) => {
        const e = toutes(s).filter((d) => d.semaine === SEMAINES).flatMap((d) => d.enclos).find((x) => x.poids > 35);
        return e ? { ok: true, message: `Bravo : enclos ${e.nom} (${texteEnclos(e)}), ${texteKg(e.poids)} en moyenne, gain moyen ${e.gmq} g par jour.` } : { ok: false, message: 'La ration seule ne suffit pas toujours : l’eau, les soins et l’abri comptent aussi.' };
      },
    },
    {
      id: 'soins',
      titre: 'Des moutons soignés',
      enonce: 'Montre, à la semaine 8 au moins, l’effet des soins (vaccin, déparasitage) : deux enclos qui ne diffèrent que par les soins.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.semaine >= 8 && differencesEnclos(x.enclos[0], x.enclos[1]).join() === 'soins');
        if (!d) return { ok: false, message: 'Règle les deux enclos à l’identique, sauf les soins.' };
        const [a, b] = [...d.enclos].sort((x, y) => (x.soins === 'oui' ? -1 : 1) - (y.soins === 'oui' ? -1 : 1)) as MesureEnclos[];
        return { ok: true, message: `Soignés : +${texteKg(a.gain)} ; sans soins : +${texteKg(b.gain)} (semaine ${d.semaine}). Les animaux malades ou parasités grossissent moins.` };
      },
    },
  ],
  limites: [
    'Rendements et prises de poids simulés : le témoin est fixé à 750 kg/ha (ordre de grandeur du rendement moyen du mil au Sénégal) et chaque pratique multiplie ce rendement par un coefficient supposé.',
    'Essai de contre-saison : toute l’eau vient de l’arrosage. Ni la pluie, ni les ravageurs (oiseaux, chenilles), ni les maladies des plantes ne sont modélisés.',
    'Embouche : gains moyens quotidiens d’ordre de grandeur (30 à 150 g par jour) ; ration, soins et abri sont des choix simplifiés.',
  ],
  pistesLibres: [
    'Combine compost, goutte-à-goutte et semence améliorée : jusqu’où monte le rendement ?',
    'Goutte-à-goutte ou arrosoir : combien de litres pour 1 g de grains ?',
    'Ration d’embouche mais eau limitée : que devient le gain de poids ?',
  ],
  exercicesComplementaires: [
    { titre: 'Rendement', enonce: 'Une parcelle de 3,24 m² donne 243 g de grains. Quel est le rendement en kg/ha (1 ha = 10 000 m²) ?', reponse: '243 g × (10 000 ÷ 3,24) ≈ 750 000 g, soit 750 kg/ha.' },
    { titre: 'Gain moyen quotidien', enonce: 'Un mouton passe de 25 kg à 37,6 kg en 84 jours. Quel est son gain moyen quotidien ?', reponse: '12,6 kg ÷ 84 j = 0,15 kg, soit 150 g par jour.' },
    { titre: 'Témoin', enonce: 'Une parcelle avec compost et goutte-à-goutte donne plus que le témoin. Peut-on dire que c’est grâce au compost ?', reponse: 'Non : deux pratiques ont changé, on ne sait pas laquelle explique la différence.' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
    for (const d of ms)
      for (const p of d.parcelles) {
        const k = `${d.saison}|${p.nom}|${texteParcelle(p)}`;
        if (!series.has(k)) series.set(k, { nom: `${p.nom} : ${texteParcelle(p)}`, points: [{ x: 0, y: 0 }] });
        const sr = series.get(k)!;
        if (!sr.points.some((q) => q.x === d.semaine)) sr.points.push({ x: d.semaine, y: p.hauteur });
      }
    const derniere = recoltes(s).at(-1);
    const derniere12 = ms.filter((d) => d.semaine > 0).at(-1);
    const interpretation: string[] = [];
    if (derniere) {
      const t = derniere.parcelles[0];
      interpretation.push(
        `Récolte (saison ${derniere.saison}) : ${derniere.parcelles.map((p) => `parcelle ${p.nom} (${texteParcelle(p)}) ${texteRendement(p.rendement ?? 0)}${p === t ? ', témoin' : `, ${pct(p.rendement ?? 0, t.rendement ?? 1)}`}`).join(' ; ')}.`,
      );
      const meilleure = [...derniere.parcelles].sort((a, b) => (b.rendement ?? 0) - (a.rendement ?? 0))[0];
      const ecart = differencesParcelles(meilleure, t);
      interpretation.push(`Meilleur rendement : parcelle ${meilleure.nom}${ecart.length === 1 ? `, qui ne diffère du témoin que par ${NOM_FACTEUR[ecart[0]]}` : ''}.`);
    }
    if (derniere12) interpretation.push(`Semaine ${derniere12.semaine} : moutons ${derniere12.enclos.map((e) => `enclos ${e.nom} (${texteEnclos(e)}) ${texteKg(e.poids)}, ${e.gmq ?? 0} g/j`).join(' ; ')}.`);
    return {
      colonnes: ['n°', 'Semaine', 'Stade du mil', 'Parcelle A', 'Parcelle B', 'Parcelle C', 'Parcelle D', 'Moutons 1', 'Moutons 2'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—', '—', '—'];
        return [
          String(m.n),
          String(d.semaine),
          d.recolte ? 'récolte' : d.stade,
          ...d.parcelles.map((p) => (d.recolte ? texteRendement(p.rendement ?? 0) : texteCm(p.hauteur))),
          ...d.enclos.map((e) => texteKg(e.poids)),
        ];
      }),
      axes: { x: { nom: 'semaine', unite: 'sem.' }, y: { nom: 'hauteur moyenne du mil', unite: 'cm' } },
      series: [...series.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.x - b.x) })),
      interpretation,
    };
  },
  montageInitial: () => fermeDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};

