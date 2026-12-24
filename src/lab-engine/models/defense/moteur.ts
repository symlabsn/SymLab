/** Moteur « système immunitaire ». */
import { definirMoteur, fr } from '../../core/atelier';
import { LISTE_ORGANES, NOM_BILAN, NORMES, ORGANES, PARTIES, PATIENTS, VOYAGES, bilansJustes, cleLot, comptes, ganglion, lieuDe, moelleVive, reponse, sang, triJuste, type Famille, type Patient, type Systeme } from './modele';

export interface MesureDefense {
  poste: string;
  triJuste: boolean;
  organesJustes: number;
  voyageur: string;
  voyages: string[];
  patient: string;
  comptes: { lymphocytes: number; phagocytes: number; total: number } | null;
  bilan: string;
  bilanJuste: boolean;
  bilansJustes: string[];
  rates: number;
  lot: string;
  jour: number;
  phagocytes: number;
  B: number;
  T: number;
  teste: boolean;
  defense: string;
  malade: boolean;
  t: number;
  diametre: number;
  releves: { t: number; d: number }[];
  texte: string;
}
const dix = (v: number) => Math.round(v * 10) / 10;
const cent = (v: number) => Math.round(v * 100) / 100;
export const nombre = (v: number) => fr(v, 0);
const brut = (m: Systeme) => {
  const s = sang(m.lot, m.j);
  const bilan = m.bilans[m.patient];
  return {
    justes: LISTE_ORGANES.filter((o) => m.tri[o] === ORGANES[o].famille).length, tri: triJuste(m),
    lieu: lieuDe(m.voyageur, m.u),
    total: m.cases >= 10 ? comptes(m.patient) : null,
    /** Cellules comptées jusqu'ici, case par case. */
    vus: PATIENTS[m.patient].cases.slice(0, Math.floor(m.cases)).reduce((a, c) => [a[0] + c[0], a[1] + c[1]], [0, 0]),
    bilan: bilan ?? '', bilanJuste: bilan === PATIENTS[m.patient].bilan, justesP: bilansJustes(m),
    sang: s, moelle: moelleVive(m.lot, m.j), reponse: reponse(s),
    g: ganglion(m.malade, m.t),
    releves: m.mesuresG.map((t) => ({ t, d: cent(ganglion(m.malade, t).diametre) })),
  };
};
type Brut = ReturnType<typeof brut>;
export type ResultatDefense = Brut & { message: string };
const calculer = (m: Systeme): ResultatDefense => { const o = brut(m); return { ...o, message: message(m, o) }; };

export const NOM_FAMILLE: Record<Famille, string> = { primaire: 'organe primaire', secondaire: 'organe secondaire' };
/** Phrase courte qui décrit le lot de souris. */
export function direLot(l: Systeme['lot']): string {
  const t = [l.rayons ? 'moelle détruite par des rayons' : '', l.moelle ? 'puis greffée' : '', l.thymus ? '' : 'thymus ôté'].filter(Boolean).join(', ');
  return t || 'souris témoin';
}
const VOYAGE: Record<string, string> = {
  'B|moelle': 'Dans la moelle rouge, le lymphocyte B naît et devient actif : il apprend à reconnaître un antigène.',
  'B|sang': 'Il passe dans le sang.',
  'B|ganglion': 'Il s’installe dans les ganglions, la rate et les amygdales. Il y attend un microbe.',
  'T|moelle': 'Le lymphocyte T naît dans la moelle rouge. Il n’est pas encore actif.',
  'T|thymus': 'Dans le thymus, il devient actif : il apprend à reconnaître ce qui est étranger.',
  'T|sang': 'Il voyage dans le sang.',
  'T|ganglion': 'Il s’installe dans les ganglions, la rate et les amygdales. Il y attend un microbe.',
  'phagocyte|moelle': 'Le phagocyte naît dans la moelle rouge.',
  'phagocyte|sang': 'Il circule quelques heures ou quelques jours dans le sang.',
  'phagocyte|tissu': 'Il traverse la paroi d’un petit vaisseau et surveille la peau, les poumons, l’intestin.',
};
function message(m: Systeme, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'corps') {
    if (m.geste === 'verifier' && m.triVu) return r.tri ? 'Juste ! La moelle rouge et le thymus préparent les globules blancs. Les trois autres organes sont les lieux de rencontre avec les microbes.' : `${r.justes} organe${r.justes > 1 ? 's' : ''} sur 5 bien classé${r.justes > 1 ? 's' : ''}. Suis le voyage des lymphocytes : où deviennent-ils actifs ?`;
    if ((m.geste === 'montrer' || m.geste === 'trier') && m.organe) return `${ORGANES[m.organe].nom} : ${ORGANES[m.organe].dit}.`;
    if (m.u > 0 || m.marche) return VOYAGE[`${m.voyageur}|${r.lieu}`];
    return `Touche un organe pour le découvrir, ou lance le voyage d’un ${VOYAGES[m.voyageur].nom}.`;
  }
  if (m.poste === 'comptage') {
    const p = PATIENTS[m.patient];
    if (m.cases === 0) return `${p.nom} : ${p.signes}. Compte les globules blancs de la case encadrée, puis vérifie.`;
    if (m.cases < 10) return `Bien compté ! L’automate compte les autres cases : ${Math.floor(m.cases)} sur 10.`;
    if (r.bilan) return r.bilanJuste ? `Juste : ${NOM_BILAN[p.bilan]}.` : 'Compare chaque nombre avec les valeurs normales : lequel sort de l’intervalle ?';
    const c = r.total!;
    return `${p.nom} : ${nombre(c.lymphocytes)} lymphocytes et ${nombre(c.phagocytes)} phagocytes par mm³ de sang, soit ${nombre(c.total)} globules blancs. Que conclus-tu ?`;
  }
  if (m.poste === 'greffe') {
    const j = Math.round(m.j);
    if (m.teste) return r.reponse.defense === 'bonne' ? `Jour ${j} : la souris mange le microbe et fabrique des anticorps. Ses défenses sont bonnes.` : r.reponse.defense === 'nulle' ? `Jour ${j} : aucune défense. Sans globules blancs, l’organisme ne peut pas éliminer le microbe.` : r.reponse.phago ? `Jour ${j} : les phagocytes agissent, mais presque aucun anticorps n’est fabriqué. Il manque des lymphocytes.` : `Jour ${j} : des anticorps, mais trop peu de phagocytes.`;
    if (m.j === 0) return m.lot.rayons ? `Lot : ${direLot(m.lot)}. Laisse passer les jours et surveille le sang.` : m.lot.thymus ? 'Souris témoin : elle ne reçoit aucun traitement. Elle sert de comparaison.' : 'Souris sans thymus depuis la naissance. Compare son sang avec celui du témoin.';
    if (!m.lot.rayons) return m.lot.thymus ? `Jour ${j} : tous les globules blancs sont là. Injecte le microbe affaibli pour tester les défenses.` : `Jour ${j} : les lymphocytes T manquent presque tous. Les autres globules blancs sont là.`;
    if (!m.lot.moelle) return j < 8 ? `Jour ${j} : la moelle ne fabrique plus rien. Les globules blancs disparaissent du sang.` : `Jour ${j} : presque plus de globules blancs. La moelle rouge est donc le lieu où ils naissent.`;
    return r.sang.B > 90 && (r.sang.T > 90 || !m.lot.thymus) ? (m.lot.thymus ? `Jour ${j} : les globules blancs sont revenus. Les cellules greffées en fabriquent de nouveaux.` : `Jour ${j} : phagocytes et lymphocytes B sont revenus, mais pas les lymphocytes T : sans thymus, ils ne deviennent pas actifs.`) : j < 7 ? `Jour ${j} : la greffe s’installe dans les os. Le sang manque encore de globules blancs.` : `Jour ${j} : les phagocytes reviennent d’abord, puis les lymphocytes.`;
  }
  if (m.geste === 'partie' && m.partie) return `${PARTIES[m.partie].nom} : ${PARTIES[m.partie].dit}.`;
  const [t, d] = [fr(m.t, 0), fr(r.g.diametre, 1)];
  if (!m.malade) return `Gorge saine : le ganglion mesure ${d} cm. On le sent à peine sous la peau.`;
  if (m.t < 0.5) return `Début de l’angine : des bactéries se multiplient dans la gorge. Ganglion : ${d} cm.`;
  if (m.t < 2.5) return `Jour ${t} : la lymphe apporte des microbes. Les macrophages les retiennent. Ganglion : ${d} cm.`;
  if (m.t < 5) return `Jour ${t} : les lymphocytes se multiplient, le ganglion gonfle. Il mesure ${d} cm.`;
  if (m.t < 9.5) return `Jour ${t} : ganglion gros et sensible, ${d} cm. Des anticorps partent vers le sang.`;
  return `Jour ${t} : plus de microbes. Le ganglion diminue peu à peu : ${d} cm.`;
}

export const moteurDefense = definirMoteur<Systeme, ResultatDefense, MesureDefense>({
  id: 'systeme-immunitaire',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, triJuste: r.tri, organesJustes: r.justes, voyageur: m.voyageur, voyages: m.voyages, patient: m.patient, comptes: r.total, bilan: r.bilan, bilanJuste: r.bilanJuste, bilansJustes: r.justesP, rates: m.rates,
    lot: cleLot(m.lot), jour: Math.round(m.j), phagocytes: Math.round(r.sang.phagocytes), B: Math.round(r.sang.B), T: Math.round(r.sang.T), teste: m.teste, defense: m.teste ? r.reponse.defense : '',
    malade: m.malade, t: dix(m.t), diametre: cent(r.g.diametre), releves: r.releves,
    texte: m.poste === 'corps'
      ? `Organes : ${m.triVu ? `${r.justes} bien classés sur 5` : 'pas encore vérifiés'} ; voyages suivis : ${m.voyages.length ? m.voyages.map((v) => VOYAGES[v].nom).join(', ') : 'aucun'}`
      : m.poste === 'comptage'
        ? `Sang de ${PATIENTS[m.patient as Patient].nom} : ${r.total ? `${nombre(r.total.lymphocytes)} lymphocytes, ${nombre(r.total.phagocytes)} phagocytes, total ${nombre(r.total.total)} par mm³${r.bilan ? ` ; ${NOM_BILAN[r.bilan as keyof typeof NOM_BILAN]}` : ''}` : 'comptage non terminé'}`
        : m.poste === 'greffe'
          ? `Souris : ${direLot(m.lot)}, jour ${Math.round(m.j)}, phagocytes ${nombre(r.sang.phagocytes)} %, lymphocytes B ${nombre(r.sang.B)} %, T ${nombre(r.sang.T)} %${m.teste ? `, défense ${r.reponse.defense}` : ''}`
          : `Ganglion : ${m.malade ? 'angine' : 'gorge saine'}, jour ${fr(m.t, 0)}, ${fr(r.g.diametre, 1)} cm${r.releves.length ? `, ${r.releves.length} mesure${r.releves.length > 1 ? 's' : ''}` : ''}`,
  }),
});
export { NORMES };
