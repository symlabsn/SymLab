/** Moteur « réponse immunitaire ». */
import { definirMoteur, fr } from '../../core/atelier';
import { DUREE_COURBE, ETAPES, NOM_PHASE, PHASES, SERUMS, SEUIL_PROTECTION, agglutine, anticorps, avisJuste, douleur, issue, melange, nomsJustes, ordreJuste, phaseDe, plaie, temperaturePeau, type Immunite } from './modele';

export interface MesureImmunite {
  poste: string;
  t: number;
  lave: number | null;
  defenses: string;
  microbes: number;
  globules: number;
  temperature: number;
  issue: string;
  ordreJuste: boolean;
  phase: string;
  noms: number;
  serum: string;
  microbe: string;
  amas: boolean | null;
  melanges: string[];
  avisJuste: boolean;
  j: number;
  jour2: number | null;
  rappel: string;
  releves: { j: number; x: number; y: number }[];
  texte: string;
}
const dix = (v: number) => Math.round(v * 10) / 10;
const brut = (m: Immunite) => {
  const p = plaie(m.defenses, m.lave, m.t);
  return {
    p, temperature: temperaturePeau(p.rougeur), douleur: douleur(p), issue: issue(m.defenses, p, m.t), juste: ordreJuste(m),
    phase: phaseDe(m.s), noms: nomsJustes(m).length,
    amas: melange(m) ? agglutine(m.serum, m.microbe) : null, avis: avisJuste(m),
    ac: m.injecte ? anticorps(m.j, m.jour2, m.rappel) : { x: 0, y: 0 },
    releves: m.releves.map((j) => { const a = anticorps(j, m.jour2, m.rappel); return { j, x: dix(a.x), y: dix(a.y) }; }),
  };
};
type Brut = ReturnType<typeof brut>;
export type ResultatImmunite = Brut & { message: string };
const calculer = (m: Immunite): ResultatImmunite => { const o = brut(m); return { ...o, message: message(m, o) }; };
/** Milliers de microbes, avec une précision adaptée. */
export const direMilliers = (v: number) => (v < 0.05 ? '0' : v < 10 ? fr(v, 1) : fr(v, 0));

function message(m: Immunite, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'plaie') {
    if (m.ordreVu) return r.juste ? 'Juste ! Microbes, alerte, vaisseaux élargis, sortie des globules blancs, puis phagocytose : c’est la réaction inflammatoire.' : 'Pas encore : repasse le film depuis le début. Touche une étape pour la retirer de ta liste.';
    if (m.geste === 'ranger' || m.geste === 'retirer') return `${m.ordre.length} étape${m.ordre.length > 1 ? 's' : ''} sur ${ETAPES.length} dans ta liste.${m.ordre.length === ETAPES.length ? ' Vérifie l’ordre.' : ''}`;
    if (m.geste === 'laver') return `Plaie lavée et désinfectée à ${fr(m.t, 0)} h : 95 % des microbes sont éliminés.`;
    if (m.t === 0) return m.defenses === 'normales' ? 'Une écharde sale a traversé la peau : environ 5 000 microbes sont entrés. Lance le temps.' : 'Cette personne a très peu de globules blancs. Lance le temps et compare.';
    if (r.issue === 'depasse') return `${fr(m.t, 0)} h : les globules blancs manquent. Les microbes se multiplient et peuvent passer dans le sang. Il faut voir un médecin sans attendre.`;
    if (r.issue === 'gueri') return `${fr(m.t, 0)} h : plus de microbes. La rougeur et le gonflement disparaissent peu à peu.`;
    if (m.t < 1) return 'Les microbes entrent avec l’écharde. La peau blessée libère des substances d’alerte.';
    if (r.p.globules < 0.05) return `${fr(m.t, 0)} h : les petits vaisseaux s’élargissent. Plus de sang arrive : la peau rougit et chauffe.`;
    if (r.p.globules < 0.3) return `${fr(m.t, 0)} h : du plasma sort du sang, la peau gonfle. Des globules blancs traversent la paroi du vaisseau.`;
    return `${fr(m.t, 0)} h : les globules blancs mangent les microbes. Microbes et globules blancs morts forment le pus.`;
  }
  if (m.poste === 'phago') {
    const p = r.phase;
    if (r.noms === PHASES.length) return 'Bravo : adhésion, ingestion, digestion, rejet. Tu connais les quatre étapes de la phagocytose.';
    if (p === 'approche') return 'Un globule blanc, le polynucléaire, repère un microbe et s’en approche. Avance le film.';
    if (m.noms[p] === p) return `${NOM_PHASE[p].nom} : ${NOM_PHASE[p].dit}.`;
    if (m.noms[p]) return 'Ce n’est pas le bon nom. Que fait la membrane ? Où est le microbe ?';
    return 'Que se passe-t-il ici ? Choisis le nom de cette étape.';
  }
  if (m.poste === 'serums') {
    if (m.avis) return r.avis ? 'Juste : le sérum mystère ne regroupe que le microbe Y. La souris avait donc rencontré l’antigène Y.' : 'Regarde les deux mélanges du sérum mystère : lequel forme des amas ?';
    if (r.amas === null) return `${SERUMS[m.serum].nom} : il vient ${SERUMS[m.serum].dit}. Mélange-le avec le microbe ${m.microbe}.`;
    return r.amas ? `Des amas : les anticorps ${m.serum === 'inconnu' ? '' : `anti-${m.microbe} `}se fixent sur l’antigène ${m.microbe} et attachent les microbes entre eux. C’est l’agglutination.` : `Pas d’amas : aucun anticorps de ce sérum ne correspond à l’antigène ${m.microbe}.`;
  }
  if (!m.injecte) return 'Injecte l’antigène X à la souris. Il est rendu inoffensif : il ne rend pas malade.';
  const j = Math.round(m.j);
  if (m.jour2 !== null && m.j - m.jour2 < 2.5) return `Jour ${j} : deuxième injection, ${{ X: 'encore l’antigène X', Y: 'l’antigène Y cette fois', XY: 'les antigènes X et Y ensemble' }[m.rappel]}. Surveille la courbe.`;
  if (m.jour2 === null) {
    if (m.j < 5) return `Jour ${j} : aucun anticorps dans le sang. L’organisme se prépare.`;
    if (m.j < 14) return `Jour ${j} : les anticorps anti-X apparaissent. C’est la réponse primaire : lente et faible.`;
    return `Jour ${j} : le taux d’anticorps baisse. Fais une deuxième injection quand tu veux.`;
  }
  if (m.rappel === 'X') return `Jour ${j} : ${fr(r.ac.x, 0)} UA d’anticorps anti-X. La réponse secondaire est plus rapide et plus forte : l’organisme se souvenait de X.`;
  if (m.rappel === 'Y') return `Jour ${j} : ${fr(r.ac.y, 1)} UA d’anticorps anti-Y. Pour Y, c’est un premier contact : la mémoire de X n’aide pas.`;
  return `Jour ${j} : anti-X ${fr(r.ac.x, 0)} UA, anti-Y ${fr(r.ac.y, 1)} UA. La mémoire ne sert que pour l’antigène déjà rencontré.`;
}

export const moteurImmunite = definirMoteur<Immunite, ResultatImmunite, MesureImmunite>({
  id: 'reponse-immunitaire',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, t: dix(m.t), lave: m.lave, defenses: m.defenses, microbes: dix(r.p.microbes), globules: Math.round(r.p.globules * 100), temperature: dix(r.temperature), issue: r.issue, ordreJuste: r.juste, phase: r.phase, noms: r.noms, serum: m.serum, microbe: m.microbe, amas: r.amas, melanges: m.melanges, avisJuste: r.avis, j: Math.round(m.j), jour2: m.jour2, rappel: m.rappel, releves: r.releves,
    texte: m.poste === 'plaie'
      ? `${m.defenses === 'faibles' ? 'Peu de globules blancs' : 'Écharde'}${m.lave !== null ? `, lavée à ${fr(m.lave, 0)} h` : ', non lavée'} : ${fr(m.t, 0)} h, ${direMilliers(r.p.microbes)} milliers de microbes, peau à ${fr(r.temperature, 1)} °C${r.juste ? ', étapes dans l’ordre' : ''}`
      : m.poste === 'phago'
        ? `Phagocytose : ${r.phase === 'approche' ? 'approche du microbe' : NOM_PHASE[r.phase].nom.toLowerCase()}, ${r.noms} étape${r.noms > 1 ? 's' : ''} bien nommée${r.noms > 1 ? 's' : ''} sur 4`
        : m.poste === 'serums'
          ? `${SERUMS[m.serum].nom} + microbe ${m.microbe} : ${r.amas === null ? 'pas encore mélangés' : r.amas ? 'amas (agglutination)' : 'pas d’amas'}${r.avis ? ', sérum mystère identifié' : ''}`
          : `Anticorps : ${m.jour2 === null ? 'une injection de X' : `X au jour 0, ${{ X: 'X', Y: 'Y', XY: 'X et Y' }[m.rappel]} au jour ${m.jour2}`} ; jour ${Math.round(m.j)}, anti-X ${fr(r.ac.x, 1)} UA, anti-Y ${fr(r.ac.y, 1)} UA`,
  }),
});
export { DUREE_COURBE, SEUIL_PROTECTION };
