/**
 * VIH et défenses immunitaires (SVT 3e, L11). Quatre postes : cycle du virus dans un lymphocyte T4, évolution sur douze ans,
 * test de dépistage, situations à risque et prévention. Hypothèses : docs/lab/modeles/vih-immunite.md. Contenu original SymLab.
 */
export const VERSION_VIH = '1.0.0';
export type Poste = 'cellule' | 'evolution' | 'depistage' | 'situations';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Le virus et les cellules
export type Cellule = 'rouge' | 'peau' | 'B' | 'T4';
export const CELLULES: Record<Cellule, string> = { rouge: 'globule rouge', peau: 'cellule de la peau', B: 'lymphocyte B', T4: 'lymphocyte T4' };
export const LISTE_CELLULES: Cellule[] = ['rouge', 'peau', 'B', 'T4'];
/** Le virus ne se fixe que sur une cellule qui porte le bon récepteur. */
export const recepteur = (c: Cellule) => c === 'T4';
export const ETAPES = ['Approche', 'Fixation', 'Entrée', 'Copie', 'Sortie', 'Destruction'];
export const FIN_CYCLE = ETAPES.length - 1;
/** Virus produits par une cellule dans la scène. */
export const COPIES = 12;

// ——— Évolution : temps en années
export const DUREE = 12;
const PAS = 0.02;
export const T4_NORMAL = 1000;
/** Sous ce nombre de T4 par millimètre cube, des maladies opportunistes apparaissent : c'est le sida. */
export const SEUIL_SIDA = 200;
/** Sous ce nombre de copies par millilitre, le virus est indétectable et ne se transmet plus. */
export const INDETECTABLE = 50;
export interface Etat { T: number; V: number; A: number }
/** Traitement : pris de `debut` à `arret` ; null si jamais pris ou jamais arrêté. */
export const traite = (t: number, debut: number | null, arret: number | null) => debut !== null && t >= debut && (arret === null || t < arret);
const cache = new Map<string, Etat[]>();
export function evolution(debut: number | null, arret: number | null = null): Etat[] {
  const cle = `${debut}|${arret}`; const deja = cache.get(cle);
  if (deja) return deja;
  const l: Etat[] = []; let [T, L, A] = [T4_NORMAL, 0, 0];
  for (let i = 0; i <= Math.round(DUREE / PAS); i++) {
    const t = i * PAS; const u = traite(t, debut, arret);
    l.push({ T, V: L <= 0 ? 0 : 10 ** L, A });
    // Le virus se multiplie seul pendant six semaines, puis la réponse immunitaire le freine sans l'éliminer.
    const cible = u ? 1.2 : t < 0.12 ? 6.4 : 4.3 + 1.7 * (1 - Math.min(1, T / 700));
    L += PAS * (u ? 6 : t < 0.12 ? 22 : 5) * (cible - L);
    const perte = L > 2 ? 0.236 * Math.exp(1.5 * (Math.min(L, 6) - 4.4)) : 0;
    T += PAS * (0.33 * (T4_NORMAL - T) * (0.3 + 0.7 * Math.min(1, T / 550)) - perte * T);
    // Anticorps : ils apparaissent vers la quatrième semaine et baissent quand les T4 ne sont plus là pour aider les lymphocytes B.
    A += PAS * (t < 0.07 ? 0 : 5 * (100 * Math.min(1, T / 420) - A));
  }
  cache.set(cle, l);
  return l;
}
export const etat = (debut: number | null, arret: number | null, t: number) => { const l = evolution(debut, arret); return l[borne(Math.round(t / PAS), 0, l.length - 1)]; };
/** Année où les T4 passent sous le seuil pour la première fois ; null si cela n'arrive pas en douze ans. */
export function anneeSida(debut: number | null, arret: number | null): number | null { const l = evolution(debut, arret); const i = l.findIndex((e) => e.T < SEUIL_SIDA); return i < 0 ? null : Math.round(i * PAS * 10) / 10; }
export const minimumT4 = (debut: number | null, arret: number | null) => Math.min(...evolution(debut, arret).map((e) => e.T));
export const FIN_PRIMO = 0.25;
export type Phase = 'primo' | 'muette' | 'sida';
export const PHASES: Record<Phase, string> = { primo: 'primo-infection', muette: 'aucun signe visible', sida: 'sida' };
export const phase = (t: number, T: number): Phase => (T < SEUIL_SIDA ? 'sida' : t < FIN_PRIMO ? 'primo' : 'muette');
/** Le virus peut-il être transmis ? Non quand il est indétectable. */
export const transmet = (V: number, t: number) => t > 0 && V >= INDETECTABLE;

// ——— Dépistage : les anticorps deviennent visibles au test 28 jours après la contamination
export const JOURS_ANTICORPS = 28;
export const ECART_RDV = 90;
export const MINUTES = 15;
export type Personne = 'p1' | 'p2' | 'p3' | 'p4';
export type Lecture = 'positif' | 'negatif' | 'nul';
export const PERSONNES: Record<Personne, { nom: string; dit: string; jours: number | null }> = {
  p1: { nom: 'Personne 1', dit: 'se sent en pleine forme', jours: 1800 },
  p2: { nom: 'Personne 2', dit: 'fait un contrôle, sans signe', jours: null },
  p3: { nom: 'Personne 3', dit: 'a pris un risque il y a 10 jours', jours: 10 },
  p4: { nom: 'Personne 4', dit: 'est fatiguée et a maigri', jours: null },
};
export const LISTE_PERSONNES: Personne[] = ['p1', 'p2', 'p3', 'p4'];
export const LECTURES: Record<Lecture, string> = { positif: 'séropositif', negatif: 'séronégatif', nul: 'test non valable' };
/** Jours écoulés depuis la contamination, au rendez-vous 0 (aujourd'hui) ou 1 (trois mois plus tard). */
export const joursAu = (p: Personne, rdv: number) => { const j = PERSONNES[p].jours; return j === null ? null : j + rdv * ECART_RDV; };
export const anticorpsVisibles = (p: Personne, rdv: number) => { const j = joursAu(p, rdv); return j !== null && j >= JOURS_ANTICORPS; };
/** La première cassette de la personne 4 est abîmée : la bande de contrôle C n'apparaît pas. */
export const abimee = (p: Personne, deja: number) => p === 'p4' && deja === 0;
export const attendu = (p: Personne, rdv: number, deja: number): Lecture => (abimee(p, deja) ? 'nul' : anticorpsVisibles(p, rdv) ? 'positif' : 'negatif');
export interface Fiche { p: Personne; rdv: number; lu: Lecture; juste: boolean }

// ——— Situations : risque de transmission, voie, moyen de prévention
export type Voie = 'sang' | 'sexe' | 'mere' | 'aucun';
export const VOIES: Record<Voie, string> = { sang: 'par le sang', sexe: 'par voie sexuelle', mere: 'de la mère à l’enfant', aucun: 'aucun risque' };
export const LISTE_VOIES: Voie[] = ['sang', 'sexe', 'mere', 'aucun'];
export type Barriere = 'neuf' | 'controle' | 'protege' | 'suivi';
export const BARRIERES: Record<Barriere, string> = { neuf: 'matériel neuf, à usage unique', controle: 'analyse de chaque don de sang', protege: 'abstinence, fidélité après dépistage, préservatif', suivi: 'dépistage et traitement de la mère' };
export const LISTE_BARRIERES: Barriere[] = ['neuf', 'controle', 'protege', 'suivi'];
export type Situation = 'aiguille' | 'lame' | 'don' | 'rapport' | 'mere' | 'main' | 'repas' | 'moustique' | 'habits';
export const SITUATIONS: Record<Situation, { nom: string; court: string; voie: Voie; barriere: Barriere | null; pourquoi: string }> = {
  aiguille: { nom: 'une aiguille qui a déjà servi', court: 'aiguille', voie: 'sang', barriere: 'neuf', pourquoi: 'Un peu de sang peut rester dans l’aiguille.' },
  main: { nom: 'se serrer la main', court: 'main', voie: 'aucun', barriere: null, pourquoi: 'Le virus ne traverse pas la peau.' },
  don: { nom: 'une poche de sang non analysée', court: 'poche de sang', voie: 'sang', barriere: 'controle', pourquoi: 'Le virus peut se trouver dans le sang donné.' },
  repas: { nom: 'manger dans le même plat', court: 'repas', voie: 'aucun', barriere: null, pourquoi: 'La salive ne transmet pas le virus.' },
  rapport: { nom: 'un rapport sexuel non protégé', court: 'rapport', voie: 'sexe', barriere: 'protege', pourquoi: 'Le virus est présent dans le sperme et les sécrétions vaginales.' },
  moustique: { nom: 'une piqûre de moustique', court: 'moustique', voie: 'aucun', barriere: null, pourquoi: 'Le virus ne se multiplie pas dans le moustique, qui n’injecte pas de sang.' },
  lame: { nom: 'une lame de rasoir partagée', court: 'lame', voie: 'sang', barriere: 'neuf', pourquoi: 'Une petite coupure suffit pour laisser du sang sur la lame.' },
  mere: { nom: 'une mère séropositive sans traitement et son bébé', court: 'mère et bébé', voie: 'mere', barriere: 'suivi', pourquoi: 'Le virus peut passer pendant la grossesse, l’accouchement ou l’allaitement.' },
  habits: { nom: 'porter les mêmes habits', court: 'habits', voie: 'aucun', barriere: null, pourquoi: 'Le virus ne survit pas sur un tissu et ne traverse pas la peau.' },
};
export const LISTE_SITUATIONS = Object.keys(SITUATIONS) as Situation[];
export const RISQUEES = LISTE_SITUATIONS.filter((s) => SITUATIONS[s].barriere);

export interface Suivi { debut: number | null; arret: number | null; sida: number | null; mini: number }
export interface Vih {
  poste: Poste;
  // Cellule
  cellule: Cellule;
  x: number;
  but: number;
  essais: Cellule[];
  cycles: number;
  // Évolution
  t: number;
  debut: number | null;
  arret: number | null;
  suivis: Suivi[];
  // Dépistage
  personne: Personne;
  rdv: number;
  sang: boolean;
  tampon: boolean;
  mn: number;
  cassettes: Record<Personne, number>;
  fiches: Fiche[];
  // Situations
  vue: Situation;
  classes: Partial<Record<Situation, Voie>>;
  barrieres: Partial<Record<Situation, Barriere>>;
  rates: number;
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
export const vihDepart = (poste: Poste = 'cellule', x: Partial<Vih> = {}): Vih => ({
  poste, cellule: 'rouge', x: 0, but: 0, essais: [], cycles: 0, t: 0, debut: null, arret: null, suivis: [], personne: 'p1', rdv: 0, sang: false, tampon: false, mn: 0, cassettes: { p1: 0, p2: 0, p3: 0, p4: 0 }, fiches: [],
  vue: 'aiguille', classes: {}, barrieres: {}, rates: 0, marche: false, geste: '', n: 0, refus: '', ...x,
});
const faire = (m: Vih, geste: string, x: Partial<Vih> = {}): Vih => ({ ...m, refus: '', geste, n: m.n + 1, ...x });
const refuser = (m: Vih, refus: string): Vih => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });
export const changerPoste = (m: Vih, poste: Poste): Vih => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', x: Math.round(m.x), but: Math.round(m.x), n: m.n + 1 });

// Cellule
export const choisirCellule = (m: Vih, cellule: Cellule): Vih => faire(m, 'cellule', { cellule, x: 0, but: 0, marche: false });
/** Étape suivante du cycle. Sans récepteur, le virus s'approche puis repart. */
export function avancer(m: Vih): Vih {
  if (m.marche) return m;
  if (!recepteur(m.cellule)) return m.x > 0 ? refuser(m, 'Le virus ne trouve aucun récepteur à sa forme sur cette cellule. Essaie une autre cellule.') : faire(m, 'avancer', { but: 1, marche: true });
  return m.x >= FIN_CYCLE ? refuser(m, 'Le cycle est terminé : la cellule est détruite. Recommence avec une nouvelle cellule.') : faire(m, 'avancer', { but: Math.round(m.x) + 1, marche: true });
}
export const cycleEntier = (m: Vih): Vih => (!recepteur(m.cellule) || m.x >= FIN_CYCLE ? avancer(m) : faire(m, 'cycle', { but: FIN_CYCLE, marche: true }));
const finCellule = (m: Vih, x: number) => ({ ...(m.essais.includes(m.cellule) || x < 1 ? {} : { essais: [...m.essais, m.cellule] }), ...(x >= FIN_CYCLE ? { cycles: m.cycles + 1 } : {}) });

// Évolution
export const suivre = (m: Vih): Vih => (m.marche ? faire(m, 'pause', { marche: false }) : m.t >= DUREE ? refuser(m, 'Les douze ans sont passés. Commence un nouveau suivi.') : faire(m, 'suivre', { marche: true }));
export const commencer = (m: Vih): Vih => (m.debut !== null ? refuser(m, m.arret === null ? 'Le traitement est déjà en cours.' : 'Le traitement a été arrêté. Commence un nouveau suivi pour essayer autre chose.') : m.t >= DUREE ? refuser(m, 'Les douze ans sont passés. Commence un nouveau suivi.') : m.t < 0.1 ? refuser(m, 'Le test ne montre encore rien : les anticorps apparaissent après quelques semaines.') : faire(m, 'commencer', { debut: Math.round(m.t * 50) / 50 }));
export const arreter = (m: Vih): Vih => (m.debut === null ? refuser(m, 'Aucun traitement n’est en cours.') : m.arret !== null ? refuser(m, 'Le traitement est déjà arrêté.') : m.t <= m.debut ? refuser(m, 'Le traitement vient de commencer. Laisse passer le temps.') : faire(m, 'arreter', { arret: Math.round(m.t * 50) / 50 }));
export const nouveauSuivi = (m: Vih): Vih => faire(m, 'nouveau', { t: 0, debut: null, arret: null, marche: false });
const finSuivi = (m: Vih, t: number) => (t < DUREE || m.suivis.some((s) => s.debut === m.debut && s.arret === m.arret) ? {} : { suivis: [...m.suivis, { debut: m.debut, arret: m.arret, sida: anneeSida(m.debut, m.arret), mini: Math.round(minimumT4(m.debut, m.arret)) }] });
/** On ne recule pas avant le début ou l'arrêt du traitement : ce qui est fait est fait. */
export function placerAn(m: Vih, t: number): Vih { const a = borne(Math.round(t * 4) / 4, Math.max(0, m.debut ?? 0, m.arret ?? 0), DUREE); return faire(m, 'an', { t: a, marche: false, ...finSuivi(m, a) }); }

// Dépistage
const neuve = { sang: false, tampon: false, mn: 0, marche: false };
export const choisirPersonne = (m: Vih, personne: Personne): Vih => faire(m, 'personne', { personne, rdv: 0, ...neuve });
export const choisirRdv = (m: Vih, rdv: number): Vih => faire(m, 'rdv', { rdv: rdv ? 1 : 0, ...neuve });
export const deposerSang = (m: Vih): Vih => (m.sang ? refuser(m, 'La goutte de sang est déjà dans le puits.') : faire(m, 'sang', { sang: true }));
export const verserTampon = (m: Vih): Vih => (!m.sang ? refuser(m, 'Dépose d’abord une goutte de sang dans le puits.') : m.tampon ? refuser(m, 'Le liquide est déjà versé : attends quinze minutes.') : faire(m, 'tampon', { tampon: true, marche: true }));
export const lisible = (m: Vih) => m.mn >= MINUTES;
export function lire(m: Vih, lu: Lecture): Vih {
  if (!lisible(m)) return refuser(m, m.tampon ? 'Trop tôt : attends les quinze minutes avant de lire.' : 'Fais d’abord le test : goutte de sang, puis liquide.');
  const juste = lu === attendu(m.personne, m.rdv, m.cassettes[m.personne]);
  if (!juste) return refuser({ ...m, fiches: [...m.fiches, { p: m.personne, rdv: m.rdv, lu, juste }] }, 'Relis la cassette. La bande C doit toujours apparaître. La bande T apparaît si le sang contient des anticorps anti-VIH.');
  return faire(m, 'lire', { fiches: [...m.fiches, { p: m.personne, rdv: m.rdv, lu, juste }], cassettes: { ...m.cassettes, [m.personne]: m.cassettes[m.personne] + 1 }, ...neuve });
}
/** Statut établi : lecture juste, valable, et faite assez longtemps après la prise de risque. */
export const statut = (m: Vih, p: Personne): 'positif' | 'negatif' | null => { const f = m.fiches.filter((x) => x.p === p && x.juste && x.lu !== 'nul').at(-1); return !f || (f.lu === 'negatif' && PERSONNES[p].jours !== null) ? null : (f.lu as 'positif' | 'negatif'); };
export const statuts = (m: Vih) => LISTE_PERSONNES.filter((p) => statut(m, p));
export const utilisees = (m: Vih) => LISTE_PERSONNES.reduce((a, p) => a + m.cassettes[p], 0);

// Situations
export const regarder = (m: Vih, vue: Situation): Vih => faire(m, 'regarder', { vue });
const suivante = (m: Vih): Situation => LISTE_SITUATIONS[(LISTE_SITUATIONS.indexOf(m.vue) + 1) % LISTE_SITUATIONS.length];
export function classer(m: Vih, voie: Voie): Vih {
  const s = SITUATIONS[m.vue];
  if (m.classes[m.vue]) return refuser(m, 'Cette situation est déjà classée. Choisis-en une autre.');
  if (voie !== s.voie) return { ...refuser(m, voie === 'aucun' ? `Attention, il y a un risque. ${s.pourquoi}` : s.voie === 'aucun' ? `Aucun risque ici. ${s.pourquoi}` : `Il y a bien un risque, mais pas par cette voie. ${s.pourquoi}`), rates: m.rates + 1 };
  return faire(m, 'classer', { classes: { ...m.classes, [m.vue]: voie } });
}
export function proteger(m: Vih, b: Barriere): Vih {
  const s = SITUATIONS[m.vue];
  if (!m.classes[m.vue]) return refuser(m, 'Classe d’abord cette situation : y a-t-il un risque, et par quelle voie ?');
  if (!s.barriere) return refuser(m, 'Cette situation ne présente aucun risque : aucune protection n’est nécessaire.');
  if (m.barrieres[m.vue]) return refuser(m, 'La protection est déjà trouvée. Choisis une autre situation.');
  return b === s.barriere ? faire(m, 'proteger', { barrieres: { ...m.barrieres, [m.vue]: b } }) : { ...refuser(m, `Cette protection ne convient pas à cette situation. ${s.pourquoi}`), rates: m.rates + 1 };
}
export const situationSuivante = (m: Vih): Vih => regarder(m, suivante(m));
export const nouveauTri = (m: Vih): Vih => faire(m, 'nouveauTri', { classes: {}, barrieres: {}, rates: 0, vue: 'aiguille' });

export function tic(m: Vih, dt: number): Vih {
  if (!m.marche) return m;
  if (m.poste === 'cellule') { const x = Math.min(m.but, m.x + dt * 0.55); const fin = x >= m.but; return { ...m, x, marche: !fin, refus: '', ...(fin ? finCellule(m, x) : {}) }; }
  if (m.poste === 'evolution') { const t = Math.min(DUREE, m.t + dt * 0.6); return { ...m, t, marche: t < DUREE, refus: '', ...finSuivi(m, t) }; }
  if (m.poste === 'depistage') { const mn = Math.min(MINUTES, m.mn + dt * 3); return { ...m, mn, marche: mn < MINUTES, refus: '' }; }
  return { ...m, marche: false };
}
