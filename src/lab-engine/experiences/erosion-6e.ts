/**
 * SVT 6e, leçon L12 « Les éléments du paysage et la diversité des paysages ».
 * Atelier : maquette d'érosion ; comparer des bandes de roche dure, d'argile et de sable, avec ou
 * sans végétation, sous la pluie et le vent ; expliquer reliefs et creux, dunes et dépôts.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { maquetteDepart, texteBande, texteCm, type Maquette } from '../models/erosion/modele';
import type { MesureErosion, ResultatErosion } from '../models/erosion/moteur';

type Etat = EtatSession<Maquette, ResultatErosion, MesureErosion>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureErosion => !!d);
const virgule = (x: number) => String(Math.round(x * 10) / 10).replace('.', ',');

export const erosion6e: DefinitionExperience<Maquette, ResultatErosion, MesureErosion> = {
  id: 'erosion-paysage-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'maquette-erosion',
  modele: { id: 'maquette-erosion', version: '1.0.0', documentation: 'docs/lab/modeles/maquette-erosion.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L12',
  chapitreTitre: 'L12 · Éléments et diversité des paysages',
  chapitreUrl: '/bibliotheque/6e/svt/l12-les-elements-du-paysage-et-la-diversite-des-paysages',
  titre: 'Pluie, vent et roches : la fabrique des paysages',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Pourquoi certaines roches forment-elles des reliefs et d’autres des creux, et pourquoi le sable forme-t-il des dunes ?',
  objectifs: ['Relier l’aspect d’un paysage aux propriétés des roches (dures, tendres, meubles).', 'Identifier l’eau et le vent comme agents d’érosion, et le rôle protecteur de la végétation.', 'Mesurer et comparer des hauteurs.'],
  competences: ['Formuler une hypothèse', 'Comparer avec un témoin', 'Mesurer', 'Expliquer'],
  prerequis: ['Composantes de l’environnement (L1)'],
  materiel: [
    { equipement: 'bac-erosion', quantite: 1, role: 'Bac incliné à quatre bandes de 10 cm.' },
    { equipement: 'arrosoir', quantite: 1, role: 'Fait tomber les averses.' },
    { equipement: 'ventilateur', quantite: 1, role: 'Fait souffler le vent.' },
    { equipement: 'regle-plants', quantite: 1, role: 'Mesure la hauteur des bandes (cm).' },
  ],
  securite: ['Éloigne le ventilateur de l’eau ; branche-le avec des mains sèches.', 'Lunettes : le vent projette du sable.'],
  hypothese: { question: 'Après de nombreuses averses, la bande qui sera la plus haute est…', propositions: ['celle de roche dure', 'celle d’argile', 'celle de sable nu'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche le bac, l’arrosoir, le ventilateur et la règle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['bac-erosion', 'arrosoir', 'ventilateur', 'regle-plants'].every((x) => s.vus.includes(x)) },
    { id: 'roches', titre: 'Roches sous la pluie', consigne: 'Bandes sans végétation de roche dure, d’argile et de sable : fais tomber au moins 5 averses et enregistre.', aide: 'Mesure les hauteurs dans « Mesures ».', fait: (s) => toutes(s).some((d) => d.averses >= 5 && new Set(d.bandes.filter((b) => !b.vegetation).map((b) => b.roche)).size >= 2) },
    { id: 'vegetation', titre: 'La végétation protège-t-elle ?', consigne: 'Deux bandes de même roche, l’une avec végétation et l’autre sans : au moins 5 averses, puis enregistre.', aide: 'C’est le cas de C et D au départ.', fait: (s) => toutes(s).some((d) => d.averses >= 5 && d.bandes.some((a) => a.vegetation && d.bandes.some((b) => !b.vegetation && b.roche === a.roche))) },
    { id: 'vent', titre: 'Le vent', consigne: 'Recommence ; fais souffler le vent au moins 3 fois et enregistre : où va le sable ?', aide: '« Recommencer » puis « Coup de vent ».', fait: (s) => toutes(s).some((d) => d.coupsDeVent >= 3 && d.dune > 0) },
  ],
  questions: [
    { id: 'relief', question: 'Après les averses, quelle roche forme le relief ?', type: 'choix', options: ['la roche dure', 'l’argile', 'le sable'], correct: 0, explication: 'Elle résiste à l’érosion : comme le basalte des Mamelles, à Dakar.' },
    { id: 'vegetation', question: 'Pourquoi replanter des arbres sur une pente ?', type: 'choix', options: ['pour retenir le sol contre l’érosion', 'pour faire pleuvoir'], correct: 0, explication: 'Les racines et les feuilles protègent le sol de l’eau et du vent.' },
    { id: 'dune', question: 'Quel agent d’érosion forme les dunes ?', type: 'choix', options: ['le vent', 'la pluie', 'les racines'], correct: 0, explication: 'Le vent déplace le sable et l’accumule.' },
  ],
  conclusionAttendue: 'Les agents d’érosion (eau, vent) usent les roches et déposent ailleurs ce qu’ils emportent. Les roches dures résistent et forment les reliefs ; les roches tendres et meubles s’usent et forment les creux ; le vent accumule le sable en dunes ; la végétation protège le sol. Ces actions façonnent les paysages.',
  defis: [
    {
      id: 'relief',
      titre: 'Fabrique un relief',
      enonce: 'Après au moins 10 averses, obtiens une bande d’au moins 9 cm à côté d’une bande d’au plus 5 cm, et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.averses >= 10 && x.bandes.some((b) => b.hauteur >= 9) && x.bandes.some((b) => b.hauteur <= 5));
        if (!d) return { ok: false, message: 'Une roche très résistante à côté d’une roche meuble sans protection.' };
        const h = [...d.bandes].sort((a, b) => b.hauteur - a.hauteur);
        return { ok: true, message: `Bravo : ${h[0].nom} (${texteBande(h[0])}) ${texteCm(h[0].hauteur)}, ${h.at(-1)!.nom} (${texteBande(h.at(-1)!)}) ${texteCm(h.at(-1)!.hauteur)}.` };
      },
    },
    {
      id: 'dune',
      titre: 'Une dune de 3 cm',
      enonce: 'Avec le vent seulement, forme une dune d’au moins 3 cm et enregistre.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.dune >= 3 && x.averses === 0);
        return d ? { ok: true, message: `Bravo : dune de ${texteCm(d.dune)} après ${d.coupsDeVent} coups de vent.` } : { ok: false, message: 'Plus de bandes de sable nu, et du vent.' };
      },
    },
  ],
  limites: ['Maquette : les épaisseurs enlevées par averse ou par coup de vent sont des hypothèses ; dans la nature, l’érosion d’un paysage prend des années à des millions d’années.', 'Ni les variations de température ni l’action de l’Homme ne sont modélisées.'],
  pistesLibres: ['Pluie forte sur le sable nu : que reste-t-il ?', 'L’argile avec végétation résiste-t-elle autant que la roche dure ?'],
  exercicesComplementaires: [
    { titre: 'Dépôts', enonce: 'Où vont les matériaux enlevés par la pluie ?', reponse: 'Ils sont transportés par le ruissellement et déposés plus bas (ici dans le bassin).' },
    { titre: 'Paysage', enonce: 'Cite un relief du Sénégal formé d’une roche dure.', reponse: 'Les Mamelles de Dakar (basalte).' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
    for (const d of ms)
      if (d.coupsDeVent === 0)
        for (const b of d.bandes) {
          const k = `${b.nom}|${texteBande(b)}|${d.pluieForte}`;
          if (!series.has(k)) series.set(k, { nom: `${b.nom} : ${texteBande(b)}${d.pluieForte ? ' (pluie forte)' : ''}`, points: [{ x: 0, y: 10 }] });
          const sr = series.get(k)!;
          if (!sr.points.some((p) => p.x === d.averses)) sr.points.push({ x: d.averses, y: b.hauteur });
        }
    const dernier = ms.at(-1);
    return {
      colonnes: ['n°', 'Averses', 'Vent', 'A', 'B', 'C', 'D', 'Bassin', 'Dune'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—', '—', '—', '—'];
        return [String(m.n), String(d.averses), String(d.coupsDeVent), ...d.bandes.map((b) => virgule(b.hauteur)), virgule(d.bassin), virgule(d.dune)];
      }),
      axes: { x: { nom: 'averses', unite: '' }, y: { nom: 'hauteur de la bande', unite: 'cm' } },
      series: [...series.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.x - b.x) })),
      interpretation: dernier ? [`${dernier.bandes.map((b) => `${b.nom} (${texteBande(b)}) ${texteCm(b.hauteur)}`).join(' ; ')}.`] : [],
    };
  },
  montageInitial: () => maquetteDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
