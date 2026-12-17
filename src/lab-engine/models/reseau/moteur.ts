/** Moteur « réseau alimentaire » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import {
  ETRES,
  NOM_ACTION,
  PERTURBATIONS,
  RELATIONS_TOTALES,
  VERSION_MODELE_RESEAU,
  alimentaires,
  chaineMax,
  effectif,
  effetsAction,
  nom,
  recyclage,
  relation,
  texteChaine,
  trajectoire,
  variation,
  type Action,
  type Perturbation,
  type Reseau,
} from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatReseau {
  /** Relations « est mangé par » posées. */
  fleches: number;
  /** Relations de recyclage posées (restes → décomposeurs, décomposeurs → végétaux). */
  recyclage: number;
  mineraux: boolean;
  chaine: string[];
  retires: string[];
  prives: string[];
  /** Populations relatives (1 = départ) à la saison affichée. */
  populations: Record<string, number>;
  disparus: string[];
  diagnostics: Diagnostic[];
}

export interface MesureReseau {
  fleches: number;
  recyclage: number;
  mineraux: boolean;
  chaine: string[];
  perturbation: Perturbation | null;
  action: Action | null;
  saison: number;
  prives: string[];
  /** Effectifs à la saison mesurée (unité de chaque espèce). */
  populations: Record<string, number>;
  /** Variation depuis le départ, en %. */
  variations: Record<string, number>;
  texte: string;
}

export function resoudreReseau(r: Reseau): ResultatReseau {
  const e = effetsAction(r.action);
  const t = trajectoire(r.action, r.saison);
  const populations = t[t.length - 1];
  const rec = recyclage(r.fleches);
  const diagnostics: Diagnostic[] = [];
  const sansRecyclage = ETRES.filter((x) => x.role === 'producteur').every((p) => !r.fleches.some((f) => f.vers === p.id && relation(f.de, f.vers) === 'mineraux'));
  if (rec.length > 0 && sansRecyclage)
    diagnostics.push({ code: 'cycle-ouvert', niveau: 'info', message: 'Les décomposeurs rendent des sels minéraux au sol : relie-les à un végétal pour fermer le cycle de la matière.', composants: ['decomposeurs'] });
  return {
    fleches: alimentaires(r.fleches).length,
    recyclage: rec.length,
    mineraux: !sansRecyclage,
    chaine: chaineMax(r.fleches),
    retires: e.retires,
    prives: e.prives,
    populations,
    disparus: ETRES.filter((x) => populations[x.id] <= 0).map((x) => x.id),
    diagnostics,
  };
}

const texteAction = (a: Action) => `${NOM_ACTION[a.type].split(' (')[0]} : ${nom(a.cible).toLowerCase()}`;

export const moteurReseau: MoteurSimulation<Reseau, ResultatReseau, MesureReseau> = {
  id: 'reseau-alimentaire',
  version: VERSION_MODELE_RESEAU,
  resoudre: (montage) => ({ montage, resultat: resoudreReseau(montage), evenements: [] }),
  mesurer: (r, res) => {
    const populations = Object.fromEntries(ETRES.map((x) => [x.id, effectif(x.id, res.populations[x.id])]));
    const variations = Object.fromEntries(ETRES.map((x) => [x.id, variation(res.populations[x.id])]));
    const titre = r.perturbation ? PERTURBATIONS[r.perturbation].titre : r.action ? texteAction(r.action) : null;
    const changes = ETRES.filter((x) => x.id !== r.action?.cible && Math.abs(variations[x.id]) >= 10)
      .map((x) => `${x.nom.toLowerCase()} ${variations[x.id] > 0 ? '+' : ''}${variations[x.id]} %`)
      .join(', ');
    return {
      fleches: res.fleches,
      recyclage: res.recyclage,
      mineraux: res.mineraux,
      chaine: res.chaine,
      perturbation: r.perturbation,
      action: r.action,
      saison: r.saison,
      prives: res.prives,
      populations,
      variations,
      texte: titre
        ? `${titre}${r.saison ? `, après ${r.saison} saison(s)` : ''} : ${res.prives.length ? `privé(s) de nourriture : ${res.prives.map(nom).join(', ')}` : 'aucun animal privé de nourriture'}${r.saison && changes ? ` ; ${changes}` : ''}`
        : `${res.fleches} relation(s) alimentaire(s) sur ${RELATIONS_TOTALES}, ${res.recyclage} de recyclage ; plus longue chaîne : ${res.chaine.length ? texteChaine(res.chaine) : 'aucune'}`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
