/** Moteur « aide à l'immunité ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ETAPES_SERUM, INCUBATION, LISTE_ANTIBIO, LISTE_SOUCHES, NOM_EFFET, SEUIL, SOINS, SOUCHES, actif, choixJuste, choixJustes, effet, etat, gueri, joursMalade, memoires, nbPrises, passif, protege, tauxContact, tauxSoin, tauxVaccin, temperature, total, toxineLibre, zone, type Aide, type Contact, type Cure } from './modele';

export interface MesureAide {
  poste: string;
  contacts: Contact[];
  soins: string[];
  mesures: Record<string, number>;
  choix: Record<string, string>;
  justes: string[];
  rates: number;
  cures: Cure[];
  texte: string;
}
const brut = (m: Aide) => {
  const e = etat(m.germe, m.prises, m.d);
  return {
    taux: tauxContact(m.doses, m.contact, m.t), avant: tauxVaccin(m.doses, m.t), memoires: memoires(m.doses, m.t), jours: m.contact === null ? joursMalade(m.doses, m.t) : m.contacts.at(-1)?.jours ?? 0,
    passif: passif(m.soin, m.j), actif: actif(m.soin, m.j), somme: tauxSoin(m.soin, m.j), toxine: toxineLibre(m.soin, m.j), p1: protege(m.soin, 1), p2: protege(m.soin, 2), serumPret: m.prep >= ETAPES_SERUM.length,
    zone: zone(m.souche, m.disque), mesure: m.mesures[m.souche].includes(m.disque), faites: m.mesures[m.souche].length, justes: choixJustes(m),
    e, n: total(e), T: temperature(total(e)), prises: nbPrises(m.prises), prend: m.d < m.prises.length && !!m.prises[Math.floor(m.d)], gueri: gueri(m.germe, m.prises), part: e.S + e.R > 0 ? (100 * e.R) / (e.S + e.R) : 0,
  };
};
type Brut = ReturnType<typeof brut>;
export type ResultatAide = Brut & { message: string };
const calculer = (m: Aide): ResultatAide => { const o = brut(m); return { ...o, message: message(m, o) }; };

const s = (n: number) => (n > 1 ? 's' : '');
/** Grand nombre de microbes, écrit simplement. */
export const foule = (n: number) => { if (n < 1) return '0'; const p = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); const x = Math.round(n / p) * p; return x < 1e6 ? fr(x, 0) : `${fr(x / 1e6, 1)} million${x >= 2e6 ? 's' : ''}`; };

function message(m: Aide, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'vaccin') {
    if (m.contact !== null) return r.jours === 0 ? 'Le microbe est arrivé, mais les anticorps étaient déjà assez nombreux : l’enfant n’a pas été malade.' : m.contacts.at(-1)!.doses ? `Malade ${r.jours} jours : il n’y avait plus assez d’anticorps, mais la mémoire en a refait très vite.` : `Malade ${r.jours} jours : l’organisme rencontrait ce microbe pour la première fois.`;
    if (!m.doses.length) return 'Aucun vaccin pour l’instant. Fais une première dose, ou laisse arriver le microbe pour voir.';
    if (m.geste === 'vacciner') return `Dose ${m.doses.length} faite au mois ${fr(m.t, 1)}. Laisse passer le temps et suis la courbe.`;
    return r.avant >= SEUIL ? `Mois ${fr(m.t, 1)} : ${fr(r.avant, 0)} UA. L’enfant est protégé.` : `Mois ${fr(m.t, 1)} : ${fr(r.avant, 0)} UA. C’est sous le seuil de ${SEUIL} UA : la protection ne suffit pas.`;
  }
  if (m.poste === 'serum') {
    if (m.geste.startsWith('prep')) return ['Le cheval reçoit une toxine rendue inoffensive, l’anatoxine. Il ne tombe pas malade.', 'Après plusieurs rappels, son sang est très riche en anticorps.', 'On prélève un peu de son sang. Il en refait vite.', 'Le sérum est prêt : un liquide jaune plein d’anticorps contre la toxine du tétanos.'][m.prep - 1];
    if (m.j === 0) return `Malick s’est blessé avec un clou rouillé. Soin choisi : ${SOINS[m.soin]}. Suis les soixante jours.`;
    if (m.j < 11) return r.p1 ? `Jour ${fr(m.j, 0)} : les anticorps neutralisent la toxine. Malick va bien.` : `Jour ${fr(m.j, 0)} : pas assez d’anticorps, la toxine circule. Malick doit aller vite à l’hôpital.`;
    if (m.j < 47) return `Jour ${fr(m.j, 0)} : ${fr(r.passif, 0)} UA reçues, ${fr(r.actif, 0)} UA fabriquées. Une autre blessure est prévue au jour 45.`;
    return r.p1 && r.p2 ? 'Protégé les deux fois : le sérum agit tout de suite, le vaccin prend le relais.' : r.p1 ? 'Protégé la première fois seulement : les anticorps du sérum ont disparu.' : r.p2 ? 'Protégé la deuxième fois seulement : le vaccin agit trop tard pour la première blessure.' : 'Aucune protection, même la deuxième fois : le tétanos ne laisse pas d’immunité.';
  }
  if (m.poste === 'antibiogramme') {
    const p = SOUCHES[m.souche]; const c = m.choix[m.souche];
    if (m.geste === 'prescrire' && c) return choixJuste(m, m.souche) ? `Exact : l’antibiotique ${c} donne la plus grande zone claire contre la bactérie de ${p.nom}.` : `${c} ne donne pas la plus grande zone. Compare les diamètres mesurés.`;
    if (m.poses.length < 6) return `Bactérie de ${p.nom} (${p.signe}). Pose les disques sur la gelée : ${m.poses.length} sur 6.`;
    if (m.h < INCUBATION) return m.h === 0 ? 'Tout est prêt. Place la boîte à l’étuve, à 37 °C, pendant 24 heures.' : `À l’étuve depuis ${fr(m.h, 0)} h. Les bactéries poussent, sauf près de certains disques.`;
    if (m.geste === 'mesurer') return m.disque === 'T' ? 'Disque témoin : aucune zone claire. Le papier seul n’arrête pas les bactéries.' : `Antibiotique ${m.disque} : ${r.zone} mm. Bactérie ${NOM_EFFET[effet(r.zone)]}.`;
    return r.faites >= LISTE_ANTIBIO.length && LISTE_ANTIBIO.every((a) => m.mesures[m.souche].includes(a)) ? 'Toutes les zones sont mesurées. Quel antibiotique est le plus efficace ?' : `Règle le diamètre sur la zone claire du disque ${m.disque === 'T' ? 'témoin' : m.disque}, puis mesure.`;
  }
  const quoi = m.germe === 'virus' ? 'virus' : 'bactéries';
  if (m.d === 0) return m.germe === 'virus' ? 'Un rhume, dû à un virus. L’antibiotique sert-il à quelque chose ? Compare avec et sans.' : `Angine due à une bactérie. Le médecin a prescrit 7 jours. Prises prévues : ${r.prises}. Suis les 14 jours.`;
  if (m.d < 14) return r.T < 37.3 && r.n > 0 ? `Jour ${fr(m.d, 0)} : plus de fièvre, mais il reste ${foule(r.n)} ${quoi} par mL.` : r.n === 0 ? `Jour ${fr(m.d, 0)} : plus aucun microbe.` : `Jour ${fr(m.d, 0)} : ${fr(r.T, 1)} °C, ${foule(r.n)} ${quoi} par mL.`;
  if (m.germe === 'virus') return `Guéri avec ${r.prises} prise${s(r.prises)} : les défenses ont éliminé le virus. L’antibiotique n’a rien changé.`;
  return r.gueri ? 'Guéri : toutes les bactéries sont éliminées, même les moins sensibles.' : r.prises === 0 ? 'Sans traitement, les bactéries se sont multipliées.' : r.T > 37.3 ? 'Rechute ! Les bactéries restées vivantes se sont multipliées, et les moins sensibles sont plus nombreuses qu’avant.' : 'La fièvre est tombée, mais des bactéries sont encore là : le traitement est incomplet.';
}
export const moteurAide = definirMoteur<Aide, ResultatAide, MesureAide>({
  id: 'aide-immunite',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, contacts: m.contacts, soins: m.soins, mesures: Object.fromEntries(LISTE_SOUCHES.map((x) => [x, m.mesures[x].length])), choix: m.choix as Record<string, string>, justes: r.justes, rates: m.rates, cures: m.cures,
    texte: m.poste === 'vaccin'
      ? m.contacts.length ? `Vaccin : ${m.contacts.map((c) => `${c.doses} dose${s(c.doses)}, microbe au mois ${fr(c.mois, 1)}, ${c.jours} jour${s(c.jours)} de maladie`).join(' ; ')}` : `Vaccin : ${m.doses.length} dose${s(m.doses.length)}, ${fr(r.avant, 0)} UA au mois ${fr(m.t, 1)}`
      : m.poste === 'serum'
        ? `Sérum ou vaccin : ${m.soins.length ? m.soins.map((x) => `${SOINS[x]} (${protege(x, 1) ? 'oui' : 'non'}, ${protege(x, 2) ? 'oui' : 'non'})`).join(' ; ') : 'aucun suivi complet'}`
        : m.poste === 'antibiogramme'
          ? `Antibiogramme de ${SOUCHES[m.souche].nom} : ${m.mesures[m.souche].length ? m.mesures[m.souche].map((d) => `${d === 'T' ? 'témoin' : d} ${zone(m.souche, d)} mm`).join(', ') : 'aucune mesure'}${m.choix[m.souche] ? `, choix ${m.choix[m.souche]}` : ''}`
          : `Traitement : ${m.cures.length ? m.cures.map((c) => `${c.germe === 'virus' ? 'virus' : 'bactérie'}, ${c.prises} prise${s(c.prises)}, ${c.gueri ? 'guéri' : 'non guéri'}`).join(' ; ') : 'aucun suivi complet'}`,
  }),
});

