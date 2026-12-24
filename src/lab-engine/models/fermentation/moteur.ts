/** Moteur « fermentation ». */
import { definirMoteur, fr } from '../../core/atelier';
import { BAINS, CULTURES, ENERGIE, FIN, LEVURES, PATE_0, activite, compteJuste, dansRectangle, flacon, glucoseUtilise, heurePrise, lait, population, volumePate, T_LEVURE, type Fermentation } from './modele';

export interface MesureFermentation {
  poste: string;
  levures: string;
  glucose: boolean;
  air: boolean;
  T: number;
  t: number;
  co2: number;
  fini: boolean;
  testGlucose: string;
  testAlcool: string;
  volumes: number[];
  cuit: boolean;
  seme: boolean;
  Tl: number;
  pH: number;
  pris: boolean;
  penche: boolean;
  avecAir: number;
  sansAir: number;
  justes: number;
  texte: string;
}
/** Durée en heures et minutes. */
export function direHeure(h: number): string {
  const x = Math.round(h * 60);
  return x < 60 ? `${x} min` : `${Math.floor(x / 60)} h${x % 60 ? ` ${String(x % 60).padStart(2, '0')}` : ''}`;
}
const brut = (m: Fermentation) => {
  const f = flacon(m, m.tf);
  const temoin = lait(m.Tl, m.tl, false);
  const potA = lait(m.Tl, m.tl, m.seme);
  const air = { n: dansRectangle('air', m.tc), pop: population('air', m.tc), g: glucoseUtilise('air', m.tc), juste: compteJuste(m, 'air') };
  const sansAir = { n: dansRectangle('sansAir', m.tc), pop: population('sansAir', m.tc), g: glucoseUtilise('sansAir', m.tc), juste: compteJuste(m, 'sansAir') };
  return { f, activite: activite(m.T, T_LEVURE), pates: BAINS.map((T) => ({ T, v: volumePate(T, m.tp) })), potA, potB: temoin, prise: heurePrise(m.Tl), air, sansAir, eAir: air.g * ENERGIE.air, eSansAir: sansAir.g * ENERGIE.sansAir };
};
type Brut = ReturnType<typeof brut>;
export type ResultatFermentation = Brut & { message: string };
const calculer = (m: Fermentation): ResultatFermentation => { const o = brut(m); return { ...o, message: message(m, o) }; };

function message(m: Fermentation, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'flacon') {
    if (m.geste === 'test-alcool') return m.tests.alcool?.plus ? 'La bandelette passe du jaune au vert : il y a de l’alcool dans le flacon.' : 'La bandelette reste jaune : pas d’alcool dans le flacon.';
    if (m.geste === 'test-glucose') return m.tests.glucose?.plus ? 'La bandelette brunit : il y a encore du glucose.' : m.glucose ? 'La bandelette reste bleue : il n’y a plus de glucose. Les levures l’ont utilisé.' : 'La bandelette reste bleue : pas de glucose.';
    if (m.tf === 0) return `Flacon à ${m.T} °C : eau${m.glucose ? ', 2 g de glucose' : ''} et ${LEVURES[m.levures].dit}, ${m.air ? 'avec' : 'sans'} air. Lance l’horloge.`;
    if (r.f.co2 < 0.004) return `Après ${direHeure(m.tf)} : aucune bulle, l’eau de chaux reste limpide. ${m.levures !== 'vivantes' ? 'Sans levures vivantes, rien ne se passe.' : !m.glucose ? 'Les levures n’ont rien à consommer.' : m.T >= 47 ? 'Trop chaud : les levures sont mortes.' : 'Trop froid : les levures tournent au ralenti.'}`;
    if (r.f.fini) return `Tout le glucose est utilisé. ${m.air ? 'Avec de l’air, les levures ont respiré.' : 'Sans air, les levures ont fermenté.'} Fais les deux tests.`;
    return `Après ${direHeure(m.tf)} : ${fr(r.f.co2, 2)} L de gaz carbonique. L’eau de chaux ${r.f.trouble > 0.5 ? 'est trouble' : 'commence à se troubler'}. ${m.air ? 'Les levures respirent.' : 'Les levures fermentent.'}`;
  }
  if (m.poste === 'pate') {
    if (m.cuit) return 'La chaleur du four tue les levures, dilate le gaz et chasse l’alcool. Les trous de la mie sont les bulles de gaz carbonique.';
    if (m.tp === 0) return `Cinq morceaux de la même pâte (${PATE_0} mL), à cinq températures. Lequel va lever le plus ? Lance l’horloge.`;
    const h = r.pates[2].v;
    return `Après ${direHeure(m.tp / 60)} : ${fr(h, 0)} mL à 35 °C, ${fr(r.pates[1].v, 0)} mL à 20 °C, ${fr(r.pates[4].v, 0)} mL à 60 °C.${m.tp >= 45 ? ' À 60 °C, les levures sont mortes.' : ''}`;
  }
  if (m.poste === 'lait') {
    if (!m.seme) return m.tl > 0 ? `Après ${direHeure(m.tl)}, le lait des deux pots est toujours liquide : pH ${fr(r.potB.pH, 1)}. Il manque les ferments.` : 'Deux pots du même lait. Ajoute une cuillerée de yaourt dans le pot A seulement : elle apporte les ferments lactiques.';
    if (m.tl === 0) return `Pot A : lait et ferments. Pot B : lait seul, c’est le témoin. Étuve à ${m.Tl} °C. Lance l’horloge.`;
    if (m.penche) return r.potA.pris ? 'Pot A : le lait ne coule plus, il a caillé. C’est du yaourt. Pot B : le lait coule toujours.' : 'Les deux laits coulent encore. Attends un peu.';
    if (r.potA.pris) return `Pot A : pH ${fr(r.potA.pH, 1)}, le lait a caillé${r.prise ? ` au bout de ${direHeure(r.prise)}` : ''}. Penche les pots pour vérifier.`;
    if (r.prise === null) return `À ${m.Tl} °C, les ferments ${m.Tl >= 52 ? 'sont morts' : 'sont engourdis'} : le pH ne bouge pas.`;
    return `Après ${direHeure(m.tl)} : pH ${fr(r.potA.pH, 1)} dans le pot A, ${fr(r.potB.pH, 1)} dans le pot B. Le lait caille à pH 4,6.`;
  }
  const [a, b] = [r.air, r.sansAir];
  if (m.valide) {
    if (a.juste && b.juste) return `Avec air : ${a.n} × 2 = ${2 * a.n} millions de levures par mL. Sans air : ${b.n} × 2 = ${2 * b.n} millions. ${a.n > b.n * 1.5 ? 'Les levures qui respirent ont plus d’énergie pour se multiplier.' : 'Pour l’instant, la différence est faible.'}`;
    const c = a.juste ? 'sansAir' : 'air';
    return `Recompte la culture ${CULTURES[c].nom} : ${m.propose[c] > r[c].n ? 'il y en a moins' : 'il y en a plus'}. Avance rangée par rangée.`;
  }
  if (m.tc === 0) return 'Deux cultures identiques : 10 millions de levures par mL et 2 g de glucose chacune. L’une reçoit de l’air, l’autre non. Lance l’horloge.';
  return `Après ${direHeure(m.tc)} : ${m.propose.air || m.propose.sansAir ? `${m.propose.air} levures comptées avec air, ${m.propose.sansAir} sans air.` : 'compte les levures de chaque rectangle.'} Une levure et son bourgeon comptent pour une.`;
}
const signe = (x?: { plus: boolean }) => (x ? (x.plus ? '+' : '−') : '');

export const moteurFermentation = definirMoteur<Fermentation, ResultatFermentation, MesureFermentation>({
  id: 'fermentation-levures',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => {
    const t = { flacon: m.tf, pate: m.tp, lait: m.tl, comptage: m.tc }[m.poste];
    const [g, a] = [signe(m.tests.glucose), signe(m.tests.alcool)];
    return {
      poste: m.poste, levures: m.levures, glucose: m.glucose, air: m.air, T: m.T, t: Math.round(t * 100) / 100, co2: Math.round(r.f.co2 * 100) / 100, fini: r.f.fini, testGlucose: g, testAlcool: a,
      volumes: r.pates.map((p) => Math.round(p.v)), cuit: m.cuit, seme: m.seme, Tl: m.Tl, pH: Math.round(r.potA.pH * 10) / 10, pris: r.potA.pris, penche: m.penche, avecAir: r.air.juste ? 2 * r.air.n : 0, sansAir: r.sansAir.juste ? 2 * r.sansAir.n : 0, justes: Number(r.air.juste) + Number(r.sansAir.juste),
      texte: m.poste === 'flacon'
        ? `${LEVURES[m.levures].nom}, ${m.glucose ? 'glucose' : 'sans glucose'}, ${m.air ? 'avec' : 'sans'} air, ${m.T} °C : ${direHeure(m.tf)}, ${fr(r.f.co2, 2)} L de CO₂${g ? `, glucose ${g}` : ''}${a ? `, alcool ${a}` : ''}`
        : m.poste === 'pate'
          ? `Pâtes à pain : ${direHeure(m.tp / 60)}, ${r.pates.map((p) => `${fr(p.v, 0)} mL à ${p.T} °C`).join(', ')}`
          : m.poste === 'lait'
            ? `Lait à ${m.Tl} °C : ${direHeure(m.tl)}, pot A ${m.seme ? 'avec' : 'sans'} ferments pH ${fr(r.potA.pH, 1)}${r.potA.pris ? ' (caillé)' : ''}, pot B pH ${fr(r.potB.pH, 1)}`
            : `Comptage : ${direHeure(m.tc)}, ${r.air.juste ? `${2 * r.air.n} millions/mL avec air` : 'avec air à compter'}, ${r.sansAir.juste ? `${2 * r.sansAir.n} millions/mL sans air` : 'sans air à compter'}`,
    };
  },
});
export const FIN_POSTE = FIN;
