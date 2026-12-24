/** Moteur « groupes sanguins ». */
import { definirMoteur, fr } from '../../core/atelier';
import { GROUPES, LISTE_MALADES, LISTE_TESTS, MALADES, NUMEROS, POCHES, TESTS, accidents, avance, cartesJustes, construit, croise, estFait, lirePoche, lisible, nomsJustes, possibles, reaction, serumsUtilises, servis, verdict, type Groupe, type Malade, type Sanguin } from './modele';

export interface MesureGroupes {
  poste: string;
  puits: number;
  serums: number;
  nomsJustes: number;
  nomsVus: boolean;
  trouves: string[];
  malade: string;
  cartes: Record<string, string>;
  cartesJustes: string[];
  essais: { p: string; r: string; v: string }[];
  servis: string[];
  accidents: number;
  texte: string;
}
const et = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l.at(-1)}` : l[0] ?? '');
export const signe = (rh: string) => (rh === '-' ? '−' : rh);
export const direPoche = (p: string) => `${p.slice(0, -1)}${signe(p.slice(-1))}`;
export const direMalade = (r: Malade) => `${MALADES[r].groupe}${signe(MALADES[r].rh)}`;
/** Phrase qui décrit un groupe : antigènes et anticorps. */
export function direGroupe(g: Groupe): string {
  const { antigenes: a, anticorps: c } = GROUPES[g];
  return `${a.length ? `antigène${a.length > 1 ? 's' : ''} ${et(a)}` : 'ni antigène A ni antigène B'}, ${c.length ? `anticorps ${et(c.map((x) => `anti-${x}`))}` : 'aucun anticorps anti-A ou anti-B'}`;
}
const brut = (m: Sanguin) => ({
  fait: estFait(m), amas: estFait(m) ? croise(m.serum, m.hematies) : null,
  noms: nomsJustes(m), serums: serumsUtilises(m).length,
  c: construit(m),
  k: avance(m.s), lisible: lisible(m), positifs: LISTE_TESTS.filter((t) => m.verses.includes(t) && reaction(m.malade, t)),
  carte: m.cartes[m.malade], justes: cartesJustes(m),
  v: verdict(m.poche, m.receveur), servis: servis(m), accidents: accidents(m),
});
type Brut = ReturnType<typeof brut>;
export type ResultatGroupes = Brut & { message: string };
const calculer = (m: Sanguin): ResultatGroupes => { const o = brut(m); return { ...o, message: message(m, o) }; };

function message(m: Sanguin, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'landsteiner') {
    if (m.geste === 'verifier') return r.noms === 5 ? 'Bravo ! Quatre comportements différents : il existe quatre groupes, A, B, AB et O.' : `${r.noms} groupe${r.noms > 1 ? 's' : ''} juste${r.noms > 1 ? 's' : ''} sur 5. Relis les colonnes : quels sérums agglutinent ces globules ?`;
    if (!m.puits.length) return 'Vienne, 1901. Cinq savants donnent leur sang. Mélange le sérum de l’un avec les globules rouges de l’autre.';
    if (!r.fait) return `Sérum ${m.serum} avec globules ${m.hematies} : mélange pas encore fait.`;
    if (m.serum === m.hematies) return `Sérum ${m.serum} avec ses propres globules : pas d’amas. Le sérum d’une personne n’agglutine jamais ses globules.`;
    return r.amas ? `Sérum ${m.serum} avec globules ${m.hematies} : des amas. Le sérum contient un anticorps qui reconnaît ces globules.` : `Sérum ${m.serum} avec globules ${m.hematies} : pas d’amas. Rien, dans ce sérum, ne reconnaît ces globules.`;
  }
  if (m.poste === 'globule') {
    const { c } = r;
    if (m.geste === 'valider') return `Groupe ${c.groupe}, rhésus ${m.rhesus ? 'positif' : 'négatif'} : ${direGroupe(c.groupe)}.`;
    if (c.auto) return 'Les globules se collent entre eux ! Un anticorps du plasma reconnaît leur antigène : ce sang ne peut pas exister.';
    if (!c.ag.length && !c.ac.length) return 'Place des antigènes sur le globule et des anticorps dans le plasma, puis valide le groupe obtenu.';
    return `Sur le globule : ${c.ag.length ? `antigène ${et(c.ag)}` : 'ni A ni B'}. Dans le plasma : ${c.ac.length ? et(c.ac.map((x) => `anti-${x}`)) : 'aucun anticorps'}. Est-ce un vrai groupe ?`;
  }
  if (m.poste === 'test') {
    const p = MALADES[m.malade].nom;
    if (!m.sang) return `Sang de ${p}. Dépose une goutte dans chaque case de la carte.`;
    if (m.verses.length < 4) return `Verse les gouttes de test : il manque ${et(LISTE_TESTS.filter((t) => !m.verses.includes(t)).map((t) => TESTS[t].court))}.`;
    if (!r.lisible) return m.s === 0 ? 'Balance doucement la carte pour mélanger les gouttes.' : `Test en cours, ${fr(m.s, 0)} s. Les amas apparaissent peu à peu.`;
    const v = r.carte;
    const lu = `Amas avec ${r.positifs.length ? et(r.positifs.map((t) => TESTS[t].court)) : 'aucun sérum'}.`;
    if (!v.g || !v.rh) return `${lu} Note le groupe et le rhésus sur la carte de ${p}.`;
    return r.justes.includes(m.malade) ? `Exact : ${p} est du groupe ${direMalade(m.malade)}.` : `${lu} La carte ne correspond pas : un amas montre que l’antigène est présent.`;
  }
  const [d, p] = [direPoche(m.poche), MALADES[m.receveur].nom];
  if (m.u === 0 && !m.marche) return `${p} est du groupe ${direMalade(m.receveur)}. Tu as choisi une poche ${d}. Convient-elle ? Ouvre la perfusion du mannequin.`;
  if (m.u < 0.35) return `Les globules de la poche ${d} entrent dans la veine.`;
  if (r.v === 'amas') return `Arrêt immédiat ! Les anticorps ${et(GROUPES[MALADES[m.receveur].groupe].anticorps.filter((x) => GROUPES[lirePoche(m.poche).groupe].antigenes.includes(x)).map((x) => `anti-${x}`))} de ${p} agglutinent les globules ${d}. Les amas bouchent les petits vaisseaux.`;
  if (r.v === 'rhesus') return `Interdit : pas d’amas aujourd’hui, mais ${p}, rhésus négatif, fabriquera des anticorps anti-D. La fois suivante serait dangereuse.`;
  return `Pas d’amas : ${p} peut recevoir des globules ${d}. ${m.poche === 'O-' ? 'Les globules O− ne portent ni A, ni B, ni D.' : 'Son plasma ne contient aucun anticorps contre eux.'}`;
}

export const moteurGroupes = definirMoteur<Sanguin, ResultatGroupes, MesureGroupes>({
  id: 'groupes-sanguins',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, puits: m.puits.length, serums: r.serums, nomsJustes: r.noms, nomsVus: m.nomsVus, trouves: m.trouves,
    malade: m.malade, cartes: Object.fromEntries(LISTE_MALADES.map((p) => [p, `${m.cartes[p].g}${m.cartes[p].rh}`])), cartesJustes: r.justes,
    essais: m.essais.map((e) => ({ ...e, v: verdict(e.p, e.r) })), servis: r.servis, accidents: r.accidents,
    texte: m.poste === 'landsteiner'
      ? `Mélanges de Landsteiner : ${m.puits.length} godets, ${r.serums} sérum${r.serums > 1 ? 's' : ''} ; ${m.nomsVus ? `${r.noms} groupes justes sur 5 (${NUMEROS.map((n) => `${n} : ${m.noms[n]}`).join(', ')})` : 'groupes à vérifier'}`
      : m.poste === 'globule'
        ? `Globule géant : ${m.trouves.length ? `groupes construits ${m.trouves.join(', ')}` : 'aucun groupe construit'}`
        : m.poste === 'test'
          ? `Test de ${MALADES[m.malade].nom} : ${r.lisible ? `amas avec ${r.positifs.length ? r.positifs.map((t) => TESTS[t].court).join(', ') : 'aucun sérum'}, carte ${r.carte.g || '?'}${signe(r.carte.rh) || '?'}` : 'non terminé'}`
          : `Transfusions : ${m.essais.length ? m.essais.map((e) => `${direPoche(e.p)} à ${MALADES[e.r].nom} ${verdict(e.p, e.r) === 'ok' ? '(oui)' : '(non)'}`).join(', ') : 'aucune'}`,
  }),
});
export { POCHES, possibles };
