/** Moteur « L'énergie pendant l'effort ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ACTIVITES, ALTITUDES, CONTENUS, DUREE_GRAINES, KJ_PAR_GRAMME, O2_PAR_GLUCOSE, PART_MOUVEMENT, TEMPERATURE_SALLE, VAISSEAUX, bonTemoin, comparees, echanges, effort, reactions, sang, temperature, type Activite, type Energie, type Essai, type Releve } from './modele';

export interface MesureEffort {
  poste: string;
  releves: Releve[];
  comparees: Activite[];
  brulees: number;
  gaspille: boolean;
  essais: Essai[];
  chaux: boolean;
  texte: string;
}
const brut = (m: Energie) => ({
  ...effort(m.v, m.alt), air: ALTITUDES[m.alt].air, echanges: echanges(m.activite), debit: ACTIVITES[m.activite].debit, flexions: ACTIVITES[m.activite].flexions, dose: m.dose ? sang(m.dose.a, m.dose.v) : null, comparees: comparees(m), complet: comparees(m).includes(m.activite),
  reactions: reactions(m.g, m.o), kJ: m.brulees * KJ_PAR_GRAMME, mouvementF: m.brulees * KJ_PAR_GRAMME * PART_MOUVEMENT, chaleurF: m.brulees * KJ_PAR_GRAMME * (1 - PART_MOUVEMENT), eau: m.brulees * 6, CO2f: m.brulees * 6,
  TA: temperature(m.A, m.h), TB: temperature(m.B, m.h), temoin: bonTemoin(m.A, m.B), trouble: { A: m.chaux && m.A === 'germees', B: m.chaux && m.B === 'germees' },
});
type Brut = ReturnType<typeof brut>;
export type ResultatEffort = Brut & { message: string };
const calculer = (m: Energie): ResultatEffort => { const o = brut(m); return { ...o, message: message(m, o) }; };
const s = (n: number) => (n > 1 ? 's' : '');
const allure = (v: number) => (v === 0 ? 'au repos' : v < 7 ? 'marche' : 'course');

function message(m: Energie, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'effort') {
    if (!r.possible) return `À ${m.v} km/h${m.alt ? ` et à ${ALTITUDES[m.alt].nom}` : ''}, le cœur est au maximum et le dioxygène ne suffit plus : le coureur s’essouffle et ralentit.`;
    if (m.v === 0) return m.alt ? `Au repos à ${ALTITUDES[m.alt].nom} : l’air contient moins de dioxygène, le cœur et la respiration s’accélèrent déjà.` : 'Au repos, le corps consomme déjà du dioxygène : il faut de l’énergie pour vivre.';
    return `${m.v} km/h, ${allure(m.v)} : ${fr(r.O2, 1)} L de dioxygène par minute, soit ${fr(r.O2 / 0.3, 0)} fois plus qu’au repos.`.replace('soit 1 fois plus qu’au repos', 'un peu plus qu’au repos');
  }
  if (m.poste === 'muscle') {
    if (r.complet) return `En une minute, le muscle prend ${fr(r.echanges.O2, 1)} mL de dioxygène et ${fr(r.echanges.glucose, 1)} mg de glucose. Il rejette ${fr(r.echanges.CO2, 1)} mL de dioxyde de carbone.`;
    if (m.dose && m.dose.a === m.activite) return `Sang prélevé dans l’${VAISSEAUX[m.dose.v]}. Prélève maintenant dans l’autre vaisseau pour comparer.`.replace('dans l’veine', 'dans la veine');
    return `Muscle : ${ACTIVITES[m.activite].nom}. Prélève du sang avant le muscle, dans l’artère, puis après, dans la veine.`;
  }
  if (m.poste === 'fibre') {
    if (m.marche) return m.u < 0.35 ? 'Le glucose et le dioxygène entrent dans une mitochondrie.' : m.u < 0.7 ? 'Oxydation : le glucose est transformé, l’énergie est libérée. La fibre se raccourcit et chauffe.' : 'Le dioxyde de carbone et l’eau quittent la fibre et passent dans le sang.';
    if (m.brulees && !m.g && !m.o) return `Énergie libérée : ${fr(r.kJ, 0)} kJ pour ${m.brulees} g de glucose. Un quart devient mouvement, trois quarts deviennent chaleur.`;
    if (!m.g && !m.o) return 'Le sang arrive près de la fibre. Apporte-lui du glucose et du dioxygène.';
    if (r.reactions) return `Dans la fibre : ${molecules(m.g)} de glucose et ${m.o} de dioxygène. Tout est prêt pour l’oxydation.`;
    return m.g ? `Dans la fibre : ${molecules(m.g)} de glucose et ${m.o} de dioxygène. Il manque du dioxygène.` : `Dans la fibre : ${molecules(m.o)} de dioxygène, mais pas de glucose.`;
  }
  if (!m.A || !m.B) return 'Remplis les deux flacons isolants. Lequel servira de témoin ?';
  if (m.h === 0) return `Flacon A : ${CONTENUS[m.A].nom}. Flacon B : ${CONTENUS[m.B].nom}. Laisse passer 48 heures.`;
  if (m.h < DUREE_GRAINES) return `Après ${fr(m.h, 0)} h : ${fr(r.TA, 1)} °C dans le flacon A et ${fr(r.TB, 1)} °C dans le flacon B.`;
  return r.temoin ? `Seules les graines vivantes ont chauffé : ${fr(Math.max(r.TA, r.TB), 1)} °C contre ${fr(TEMPERATURE_SALLE, 0)} °C. La chaleur vient de leur respiration.` : m.A === m.B ? 'Les deux flacons sont identiques : cette expérience ne permet pas de comparer.' : 'Regarde bien : avec ces deux flacons, est-on sûr que la chaleur vient de la vie des graines ?';
}
const molecules = (n: number) => `${n} molécule${n > 1 ? 's' : ''}`;
export const moteurEffort = definirMoteur<Energie, ResultatEffort, MesureEffort>({
  id: 'energie-effort',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, releves: m.releves, comparees: r.comparees, brulees: m.brulees, gaspille: m.gaspille || m.g > 0 || m.o > 0, essais: m.essais, chaux: m.chaux,
    texte: m.poste === 'effort'
      ? `Épreuve d’effort : ${m.releves.length ? m.releves.map((x) => { const e = effort(x.v, x.alt); return `${x.v} km/h${x.alt ? ` à ${ALTITUDES[x.alt].nom}` : ''}, ${fr(e.O2, 2)} L/min, ${e.coeur} battements/min`; }).join(' ; ') : 'aucun relevé'}`
      : m.poste === 'muscle'
        ? `Sang du muscle : ${r.comparees.length ? r.comparees.map((a) => `${ACTIVITES[a].nom}, ${fr(echanges(a).O2, 1)} mL de dioxygène et ${fr(echanges(a).glucose, 1)} mg de glucose par minute`).join(' ; ') : 'comparaison incomplète'}`
        : m.poste === 'fibre'
          ? `Fibre musculaire : ${m.brulees} glucose oxydé${s(m.brulees)} avec ${m.brulees * O2_PAR_GLUCOSE} dioxygène, ${fr(r.kJ, 0)} kJ libérés, ${m.g} glucose et ${m.o} dioxygène en réserve`
          : `Graines : ${m.essais.length ? m.essais.map((e) => `${CONTENUS[e.A].nom} ${fr(temperature(e.A, DUREE_GRAINES), 1)} °C, ${CONTENUS[e.B].nom} ${fr(temperature(e.B, DUREE_GRAINES), 1)} °C`).join(' ; ') : 'expérience en cours'}`,
  }),
});
