/** Moteur « VIH et défenses immunitaires ». */
import { definirMoteur, fr } from '../../core/atelier';
import { BARRIERES, CELLULES, DUREE, FIN_CYCLE, INDETECTABLE, LECTURES, LISTE_SITUATIONS, MINUTES, PERSONNES, RISQUEES, SITUATIONS, VOIES, abimee, anneeSida, anticorpsVisibles, etat, lisible, phase, recepteur, statut, statuts, traite, transmet, utilisees, type Suivi, type Vih } from './modele';

export interface MesureVih {
  poste: string;
  essais: string[];
  cycles: number;
  suivis: Suivi[];
  statuts: string[];
  cassettes: number;
  classes: number;
  barrieres: number;
  rates: number;
  texte: string;
}
const brut = (m: Vih) => {
  const e = etat(m.debut, m.arret, m.t); const deja = m.cassettes[m.personne];
  return {
    fixe: recepteur(m.cellule), etape: Math.min(FIN_CYCLE, Math.floor(m.x + 1e-6)),
    ...e, phase: phase(m.t, e.T), traite: traite(m.t, m.debut, m.arret), transmet: transmet(e.V, m.t), sida: anneeSida(m.debut, m.arret), positif: e.A >= 5,
    lisible: lisible(m), bandeC: lisible(m) && !abimee(m.personne, deja), bandeT: lisible(m) && !abimee(m.personne, deja) && anticorpsVisibles(m.personne, m.rdv), statuts: statuts(m), statut: statut(m, m.personne), cassettes: utilisees(m),
    abimee: abimee(m.personne, deja), anticorps: anticorpsVisibles(m.personne, m.rdv), classes: LISTE_SITUATIONS.filter((s) => m.classes[s]).length, barrieres: RISQUEES.filter((s) => m.barrieres[s]).length,
  };
};
type Brut = ReturnType<typeof brut>;
export type ResultatVih = Brut & { message: string };
const calculer = (m: Vih): ResultatVih => { const o = brut(m); return { ...o, message: message(m, o) }; };
const s = (n: number) => (n > 1 ? 's' : '');
/** Charge virale écrite simplement. */
export const charge = (V: number) => (V < INDETECTABLE ? `moins de ${INDETECTABLE}` : fr(Math.round(V / 10 ** Math.floor(Math.log10(V) - 1)) * 10 ** Math.floor(Math.log10(V) - 1), 0));
/** Date écrite en semaines, mois ou années. */
export const quand = (t: number) => { if (t < 0.23) { const n = Math.round(t * 52); return `semaine ${n}`; } if (t < 1) return `mois ${Math.round(t * 12)}`; return `année ${fr(t, 1)}`; };

function message(m: Vih, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'cellule') {
    const c = CELLULES[m.cellule];
    if (m.x === 0 && !m.marche) return `Cible choisie : ${c}. Fais approcher le virus et regarde s’il se fixe.`;
    if (!r.fixe) return m.marche ? 'Le virus s’approche…' : `Le virus glisse sur la ${m.cellule === 'peau' ? 'cellule de la peau' : 'surface'} et repart : aucun récepteur n’a la bonne forme.`.replace('sur la surface', `sur le ${c}`);
    return ['Le virus s’approche du lymphocyte T4.', 'Fixation : les boutons du virus s’emboîtent dans les récepteurs du T4, comme une clé dans une serrure.', 'Entrée : l’enveloppe fusionne avec la cellule. Le virus est caché, hors d’atteinte des anticorps.', 'Copie : les informations du virus s’installent dans le noyau. La cellule fabrique des virus à sa place.', 'Sortie : les nouveaux virus quittent la cellule et cherchent d’autres T4.', 'Destruction : le T4 épuisé meurt. Un seul virus en a produit douze dans ce modèle.'][r.etape];
  }
  if (m.poste === 'evolution') {
    if (m.t === 0) return 'Une personne vient d’être contaminée. Laisse passer le temps et suis les trois courbes.';
    const base = `${quand(m.t)[0].toUpperCase()}${quand(m.t).slice(1)}`;
    if (m.t >= DUREE) return m.debut === null ? `Sans traitement, le sida est apparu vers l’année ${fr(r.sida ?? 0, 0)}. Recommence avec un traitement.` : m.arret !== null ? 'Après l’arrêt du traitement, le virus est revenu : il était resté caché dans des cellules.' : r.sida !== null ? 'Le traitement, commencé tard, a fait remonter les T4. Plus tôt, le sida aurait été évité.' : `Douze ans plus tard : ${fr(r.T, 0)} T4 par mm³ et un virus indétectable. La personne vit normalement.`;
    if (r.traite) return r.V < INDETECTABLE ? `${base} : virus indétectable, les T4 remontent. La personne ne transmet plus le virus.` : `${base} : le traitement bloque la copie du virus. La charge virale chute.`;
    if (m.arret !== null) return `${base} : traitement arrêté. Le virus se multiplie de nouveau.`;
    return r.phase === 'primo' ? `${base} : ${r.positif ? 'les anticorps apparaissent, la personne devient séropositive.' : 'le virus se multiplie très vite. Le test ne montre encore rien.'}` : r.phase === 'sida' ? `${base} : moins de 200 T4 par mm³. Des maladies opportunistes apparaissent, c’est le sida.` : `${base} : aucun signe visible, mais les T4 baissent. La personne peut transmettre le virus.`;
  }
  if (m.poste === 'depistage') {
    const p = PERSONNES[m.personne];
    if (m.geste === 'lire') { const f = m.fiches.at(-1)!; return f.lu === 'nul' ? 'Exact : sans la bande C, on ne peut rien conclure. Prends une nouvelle cassette.' : f.lu === 'positif' ? 'Séropositif : son sang contient des anticorps anti-VIH. Un second test doit le confirmer, puis le traitement commence.' : r.statut ? 'Séronégatif : aucun anticorps anti-VIH, et aucun risque récent. Le résultat est sûr.' : 'Séronégatif aujourd’hui, mais le risque est trop récent : il faut refaire le test trois mois plus tard.'; }
    if (!m.sang) return `${p.nom} ${p.dit}. ${m.rdv ? 'Trois mois ont passé. ' : ''}Dépose une goutte de sang dans le puits de la cassette.`;
    if (!m.tampon) return 'Ajoute le liquide : il entraîne le sang le long de la bandelette.';
    return r.lisible ? 'Quinze minutes ont passé. Lis les bandes, puis choisis le résultat.' : `Le liquide monte dans la bandelette : ${fr(m.mn, 0)} min sur ${MINUTES}.`;
  }
  const x = SITUATIONS[m.vue]; const v = m.classes[m.vue];
  if (r.classes === LISTE_SITUATIONS.length && r.barrieres === RISQUEES.length) return `Tout est trouvé, avec ${m.rates} erreur${s(m.rates)}. Hors de ces situations, on peut vivre, manger et jouer avec une personne séropositive sans aucun risque.`;
  if (!v) return `À classer : ${x.nom}. Y a-t-il un risque de transmission ?`;
  if (v === 'aucun') return `Aucun risque : ${x.nom}. ${x.pourquoi}`;
  return m.barrieres[m.vue] ? `Protection trouvée : ${BARRIERES[m.barrieres[m.vue]!]}.` : `Risque ${VOIES[v]}. ${x.pourquoi} Quelle protection choisir ?`;
}
export const moteurVih = definirMoteur<Vih, ResultatVih, MesureVih>({
  id: 'vih-immunite',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, essais: m.essais, cycles: m.cycles, suivis: m.suivis, statuts: r.statuts, cassettes: r.cassettes, classes: r.classes, barrieres: r.barrieres, rates: m.rates,
    texte: m.poste === 'cellule'
      ? `Virus et cellules : ${m.essais.length ? m.essais.map((c) => `${CELLULES[c]} ${recepteur(c) ? 'infecté' : 'non infecté'}`.replace('peau non infecté', 'peau non infectée')).join(', ') : 'aucun essai'}`
      : m.poste === 'evolution'
        ? `Évolution : ${m.suivis.length ? m.suivis.map((x) => `${x.debut === null ? 'sans traitement' : `traitement à l’année ${fr(x.debut, 1)}${x.arret === null ? '' : `, arrêté à l’année ${fr(x.arret, 1)}`}`}, ${x.sida === null ? 'pas de sida' : `sida à l’année ${fr(x.sida, 0)}`}`).join(' ; ') : `${quand(m.t)}, ${fr(r.T, 0)} T4 par mm³`}`
        : m.poste === 'depistage'
          ? `Dépistage : ${r.statuts.length ? r.statuts.map((p) => `${PERSONNES[p].nom.toLowerCase()} ${LECTURES[statut(m, p)!]}`).join(', ') : 'aucun résultat sûr'} (${r.cassettes} cassette${s(r.cassettes)})`
          : `Situations : ${r.classes} classée${s(r.classes)} sur ${LISTE_SITUATIONS.length}, ${r.barrieres} protection${s(r.barrieres)} sur ${RISQUEES.length}, ${m.rates} erreur${s(m.rates)}`,
  }),
});
