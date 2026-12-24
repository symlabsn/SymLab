/**
 * Modèle « nerveux » : trajet du message nerveux chez un élève, expériences historiques sur la grenouille, aires du cerveau.
 * Distances en m, vitesse en m/s, temps en ms.
 */
export const VERSION_MODELE_NERVEUX = '1.0.0';
export type Poste = 'trajet' | 'grenouille' | 'cerveau';

/* ---------- Trajet du message nerveux ---------- */
export type Situation = 'epine' | 'ballon';
export type Element = 'peau' | 'oeil' | 'nerf-sensitif' | 'nerf-optique' | 'moelle' | 'cerveau' | 'nerf-moteur' | 'muscle';
export const ELEMENTS: Record<Element, { nom: string; role: string }> = {
  peau: { nom: 'Peau du pied', role: 'récepteur' },
  oeil: { nom: 'Rétine de l’œil', role: 'récepteur' },
  'nerf-sensitif': { nom: 'Nerf : fibres sensitives', role: 'conducteur sensitif' },
  'nerf-optique': { nom: 'Nerf optique', role: 'conducteur sensitif' },
  moelle: { nom: 'Moelle épinière', role: 'centre nerveux' },
  cerveau: { nom: 'Cerveau', role: 'centre nerveux' },
  'nerf-moteur': { nom: 'Nerf : fibres motrices', role: 'conducteur moteur' },
  muscle: { nom: 'Muscles de la cuisse', role: 'effecteur' },
};
export const ORDRE_ELEMENTS = Object.keys(ELEMENTS) as Element[];
export const VITESSE = 50;
/** Longueur des nerfs d'un élève de 1,60 m. */
export const LONGUEURS = { piedMoelle: 1, moelleCerveau: 0.5, moelleCuisse: 0.5, oeilCerveau: 0.1 };
export const duree = (l: number) => (l / VITESSE) * 1000;
/** Temps passé dans chaque organe (ordres de grandeur). */
export const DELAIS = { peau: 0, oeil: 30, moelle: 10, passageMoelle: 0, decision: 158, muscle: 40, conscience: 190 };
export interface Etape { id: Element; de: number; a: number; quoi: string }
/** Étapes du trajet utile (récepteur → effecteur) ; `conscience` : instant où l'élève sent ou décide. */
export function trajet(s: Situation): { etapes: Etape[]; fin: number; conscience: number; volontaire: boolean; centre: Element } {
  const L = LONGUEURS;
  const l: [Element, number, string][] =
    s === 'epine'
      ? [
          ['peau', DELAIS.peau, 'La pointe excite les récepteurs de la peau : un message nerveux naît.'],
          ['nerf-sensitif', duree(L.piedMoelle), 'Le message sensitif monte dans le nerf, du pied vers la moelle épinière.'],
          ['moelle', DELAIS.moelle, 'La moelle épinière reçoit le message et commande la réponse, sans attendre le cerveau.'],
          ['nerf-moteur', duree(L.moelleCuisse), 'Le message moteur descend dans le nerf, de la moelle vers la cuisse.'],
          ['muscle', DELAIS.muscle, 'Les muscles se contractent : la jambe se plie, le pied quitte l’épine.'],
        ]
      : [
          ['oeil', DELAIS.oeil, 'La lumière venue du ballon excite la rétine : un message nerveux naît.'],
          ['nerf-optique', duree(L.oeilCerveau), 'Le message sensitif suit le nerf optique jusqu’au cerveau.'],
          ['cerveau', DELAIS.decision, 'Le cerveau analyse le message, décide de tirer et prépare l’ordre.'],
          ['moelle', duree(L.moelleCerveau), 'L’ordre descend dans la moelle épinière, qui sert ici de conducteur.'],
          ['nerf-moteur', duree(L.moelleCuisse), 'Le message moteur sort par le nerf vers la cuisse.'],
          ['muscle', DELAIS.muscle, 'Les muscles se contractent : la jambe se tend, le pied frappe le ballon.'],
        ];
  let t = 0;
  const etapes = l.map(([id, d, quoi]) => ({ id, de: t, a: (t += d), quoi }));
  const conscience = s === 'epine' ? duree(L.piedMoelle) + duree(L.moelleCerveau) + DELAIS.conscience : DELAIS.oeil + duree(L.oeilCerveau) + DELAIS.decision;
  return { etapes, fin: t, conscience, volontaire: s === 'ballon', centre: s === 'epine' ? 'moelle' : 'cerveau' };
}
export const DUREE_FILM = 300;
export const etapeA = (s: Situation, t: number): Etape => {
  const { etapes } = trajet(s);
  return etapes.find((e) => t < e.a) ?? etapes[etapes.length - 1];
};
/** Une suite tracée est juste si elle commence comme le trajet ; complète si elle le contient en entier. */
export function verifierSuite(s: Situation, suite: Element[]) {
  const bon = trajet(s).etapes.map((e) => e.id);
  const i = suite.findIndex((e, k) => e !== bon[k]);
  return { bon, juste: i < 0, complet: i < 0 && suite.length === bon.length, suivant: i < 0 ? bon[suite.length] : undefined, erreur: i < 0 ? undefined : suite[i] };
}

/* ---------- Grenouille ---------- */
export type Essai = 'pince-g' | 'pince-d' | 'choc-pied' | 'choc-moelle';
export interface EtatGrenouille { ether: boolean; coupe: boolean; detruite: boolean }
/** Réponse des pattes d'une grenouille dont on a mis le cerveau hors service. */
export function reponse(e: EtatGrenouille, essai: Essai): { gauche: boolean; droite: boolean; pourquoi: string } {
  if (essai === 'pince-d') return e.detruite ? { gauche: false, droite: false, pourquoi: 'La moelle épinière est détruite : le message n’est plus traité.' } : { gauche: false, droite: true, pourquoi: 'Peau, nerf, moelle et muscles de la patte droite sont intacts : la patte se plie.' };
  if (essai === 'pince-g') {
    if (e.ether) return { gauche: false, droite: false, pourquoi: 'L’éther endort les récepteurs de la peau : aucun message ne naît.' };
    if (e.coupe) return { gauche: false, droite: false, pourquoi: 'Le nerf est coupé : le message n’atteint plus la moelle.' };
    if (e.detruite) return { gauche: false, droite: false, pourquoi: 'La moelle épinière est détruite : le message n’est plus traité.' };
    return { gauche: true, droite: false, pourquoi: 'La patte pincée se plie, alors que le cerveau est hors service : c’est un réflexe.' };
  }
  if (essai === 'choc-pied') return { gauche: true, droite: false, pourquoi: 'Le message moteur va du nerf vers les muscles : la patte gauche se contracte, même sans moelle.' };
  return e.detruite ? { gauche: false, droite: false, pourquoi: 'Le message arrive à une moelle détruite : aucune réponse.' } : { gauche: false, droite: true, pourquoi: 'Le message sensitif remonte à la moelle, qui commande l’autre patte ; la gauche n’est plus reliée.' };
}
export const NOMS_ESSAI: Record<Essai, string> = { 'pince-g': 'pincer la patte gauche', 'pince-d': 'pincer la patte droite', 'choc-pied': 'exciter le bout du nerf côté patte', 'choc-moelle': 'exciter le bout du nerf côté moelle' };

/* ---------- Cerveau ---------- */
export type Aire = 'moteur-pied' | 'moteur-main' | 'moteur-visage' | 'sensible-pied' | 'sensible-main' | 'sensible-visage' | 'vue' | 'ouie' | 'parole' | 'comprehension';
export const AIRES: Record<Aire, { nom: string; type: 'motrice' | 'sensitive' | 'langage'; choc: string; lesion: string }> = {
  'moteur-pied': { nom: 'Aire motrice : jambe et pied', type: 'motrice', choc: 'Le pied droit se lève tout seul.', lesion: 'Le malade ne peut plus bouger le pied droit : il est paralysé. Le muscle et le nerf sont pourtant intacts.' },
  'moteur-main': { nom: 'Aire motrice : main', type: 'motrice', choc: 'La main droite se lève toute seule.', lesion: 'Le malade ne peut plus bouger la main droite. Il sent pourtant qu’on la touche.' },
  'moteur-visage': { nom: 'Aire motrice : visage', type: 'motrice', choc: 'Le côté droit de la bouche se crispe.', lesion: 'Le côté droit du visage ne bouge plus.' },
  'sensible-pied': { nom: 'Aire de la sensibilité : jambe et pied', type: 'sensitive', choc: '« Ça picote dans mon pied droit. »', lesion: 'Le malade ne sent plus qu’on touche son pied droit, mais il peut le bouger.' },
  'sensible-main': { nom: 'Aire de la sensibilité : main', type: 'sensitive', choc: '« Ça picote dans ma main droite. »', lesion: 'Le malade ne sent plus qu’on touche sa main droite, mais il peut la bouger.' },
  'sensible-visage': { nom: 'Aire de la sensibilité : visage', type: 'sensitive', choc: '« On dirait qu’on me touche la joue droite. »', lesion: 'Le malade ne sent plus qu’on touche sa joue droite.' },
  vue: { nom: 'Aire de la vue', type: 'sensitive', choc: '« Je vois des éclairs. »', lesion: 'Le malade ne voit plus la moitié droite des images, alors que ses yeux sont sains.' },
  ouie: { nom: 'Aire de l’audition', type: 'sensitive', choc: '« J’entends un bourdonnement. »', lesion: 'Le malade distingue mal les sons, alors que ses oreilles sont saines.' },
  parole: { nom: 'Aire de la parole', type: 'langage', choc: 'L’élève s’arrête de parler au milieu d’un mot.', lesion: 'Le malade comprend tout, mais il n’arrive presque plus à parler.' },
  comprehension: { nom: 'Aire de la compréhension des mots', type: 'langage', choc: '« J’entends ta voix, mais je ne comprends plus les mots. »', lesion: 'Le malade entend les mots, mais il ne les comprend plus.' },
};
export const ORDRE_AIRES = Object.keys(AIRES) as Aire[];
export type Activite = 'repos' | 'regarder' | 'lire' | 'ecouter' | 'parler' | 'lever' | 'toucher';
export const ACTIVITES: Record<Activite, { nom: string; aires: Aire[] }> = {
  repos: { nom: 'Se reposer, yeux fermés', aires: [] },
  regarder: { nom: 'Regarder un dessin', aires: ['vue'] },
  lire: { nom: 'Lire un mot dans sa tête', aires: ['vue', 'comprehension'] },
  ecouter: { nom: 'Écouter une histoire', aires: ['ouie', 'comprehension'] },
  parler: { nom: 'Parler', aires: ['parole', 'moteur-visage', 'ouie'] },
  lever: { nom: 'Lever la main droite', aires: ['moteur-main', 'sensible-main'] },
  toucher: { nom: 'Sentir un tissu, main immobile', aires: ['sensible-main'] },
};
export type Outil = 'electrode' | 'imagerie' | 'lesion';
export const PATIENTS: { texte: string; aire: Aire }[] = [
  { texte: 'Mme Ndiaye comprend tout ce qu’on lui dit, mais elle ne trouve plus ses mots pour répondre.', aire: 'parole' },
  { texte: 'M. Sarr ne peut plus lever la main droite, mais il sent bien qu’on la touche.', aire: 'moteur-main' },
  { texte: 'M. Ba ne voit plus la moitié droite des images. L’examen montre deux yeux sains.', aire: 'vue' },
];

/* ---------- État et gestes ---------- */
export interface Nerveux extends EtatGrenouille {
  poste: Poste;
  situation: Situation;
  /** Temps écoulé depuis le stimulus (ms) ; null avant le stimulus. */
  t: number | null;
  suite: Element[];
  essai: Essai | null;
  outil: Outil;
  aire: Aire | null;
  /** Aires déjà repérées avec l'électrode. */
  reperees: Aire[];
  activite: Activite;
  patient: number | null;
  geste: string;
  n: number;
  resolues: string[];
}
export function nerveuxDepart(poste: Poste = 'trajet', patch: Partial<Nerveux> = {}): Nerveux {
  return { poste, situation: 'epine', t: null, suite: [], ether: false, coupe: false, detruite: false, essai: null, outil: 'electrode', aire: null, reperees: [], activite: 'repos', patient: null, geste: '', n: 0, resolues: [], ...patch };
}
const geste = (m: Nerveux, g: string, p: Partial<Nerveux>): Nerveux => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Nerveux, poste: Poste): Nerveux => ({ ...m, poste, geste: '' });
export const choisirSituation = (m: Nerveux, situation: Situation): Nerveux => (situation === m.situation ? m : geste(m, 'situation', { situation, t: null, suite: [] }));
export const stimuler = (m: Nerveux): Nerveux => geste(m, 'stimuler', { t: 0 });
export const avancer = (m: Nerveux, dt: number): Nerveux => (m.t === null || m.t >= DUREE_FILM ? m : geste(m, 'avancer', { t: Math.min(DUREE_FILM, m.t + dt) }));
export const allerA = (m: Nerveux, t: number): Nerveux => ({ ...m, t, geste: 'avancer' });
/** Ajoute un élément au trajet tracé. Une erreur n'est pas gardée. */
export function tracer(m: Nerveux, id: Element): Nerveux {
  const v = verifierSuite(m.situation, [...m.suite, id]);
  return v.juste ? geste(m, 'tracer', { suite: [...m.suite, id] }) : m;
}
export const effacer = (m: Nerveux): Nerveux => (m.suite.length ? geste(m, 'effacer', { suite: [] }) : m);
export const preparer = (m: Nerveux, q: 'ether' | 'coupe' | 'detruite'): Nerveux => {
  if (q !== 'ether' && m[q]) return m;
  return geste(m, q, { [q]: !m[q], essai: null });
};
export const tester = (m: Nerveux, essai: Essai): Nerveux => ((essai === 'choc-pied' || essai === 'choc-moelle') && !m.coupe ? m : geste(m, essai, { essai }));
export const neuve = (m: Nerveux): Nerveux => geste(m, 'neuve', { ether: false, coupe: false, detruite: false, essai: null });
export const choisirOutil = (m: Nerveux, outil: Outil): Nerveux => (outil === m.outil ? m : geste(m, 'outil', { outil, aire: null, activite: 'repos' }));
export const toucherAire = (m: Nerveux, aire: Aire): Nerveux => geste(m, m.outil === 'lesion' ? 'leser' : 'exciter', { outil: m.outil === 'imagerie' ? 'electrode' : m.outil, aire, reperees: m.reperees.includes(aire) ? m.reperees : [...m.reperees, aire] });
export const faireActivite = (m: Nerveux, activite: Activite): Nerveux => geste(m, 'activite', { outil: 'imagerie', activite, aire: null });
/** Aires colorées sur le cerveau : excitée, abîmée ou au travail. */
export const actives = (m: Nerveux): Aire[] => (m.outil === 'imagerie' ? ACTIVITES[m.activite].aires : m.aire ? [m.aire] : []);
