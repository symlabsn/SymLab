/** Moteur « diversité des sols » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { EAU_VERSEE, HORIZONS, IDS_SOLS, INSTANTS_BOCAL, SOLS, TOUCHERS, VERSION_MODELE_SOLS, bocal, colonne, composition, minutes, nomTexture, retenue, tableauJuste, toucher, vusDuSol, type Bocal, type Colonne, type Composition, type IdEchantillon, type IdSol, type Poste, type Sols, type Toucher } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export const ECHANTILLONS: IdEchantillon[] = [...IDS_SOLS, 'melange'];
export interface ResultatSols {
  bocaux: Record<IdEchantillon, Bocal>;
  colonnes: Record<IdEchantillon, Colonne>;
  terre: Composition;
  toucher: Toucher;
  texture: string;
  diagnostics: Diagnostic[];
}
export interface MesureSols {
  poste: Poste;
  sol: IdSol;
  horizonsVus: number;
  tousVus: boolean;
  instant: number;
  /** Épaisseurs (mm) des dépôts dans les quatre bocaux. */
  bocaux: Record<IdEchantillon, Bocal>;
  echantillon: IdEchantillon;
  terre: Composition;
  toucher: Toucher;
  verse: boolean;
  minutes: number;
  /** Eau recueillie (mL) et eau que garde la terre (mL). */
  becher: Record<IdEchantillon, number>;
  retenue: Record<IdEchantillon, number>;
  finie: Record<IdEchantillon, boolean>;
  tableauJuste: boolean;
  texte: string;
}
const pour = <T>(f: (id: IdEchantillon) => T) => Object.fromEntries(ECHANTILLONS.map((id) => [id, f(id)])) as Record<IdEchantillon, T>;
const arrondi = (x: number) => Math.round(x * 10) / 10;
export const resoudreSols = (s: Sols): ResultatSols => {
  const terre = composition(s, s.echantillon);
  return {
    bocaux: pour((id) => bocal(composition(s, id), INSTANTS_BOCAL[s.instant].t)),
    colonnes: pour((id) => colonne(composition(s, id), minutes(s))),
    terre,
    toucher: toucher(terre),
    texture: nomTexture(terre),
    diagnostics: [],
  };
};
export const moteurSols: MoteurSimulation<Sols, ResultatSols, MesureSols> = {
  id: 'diversite-sols',
  version: VERSION_MODELE_SOLS,
  resoudre: (montage) => ({ montage, resultat: resoudreSols(montage), evenements: [] }),
  mesurer: (s, r) => {
    const n = vusDuSol(s, s.sol);
    const texte = {
      profil: `${SOLS[s.sol].nom} : ${n} couche${n > 1 ? 's' : ''} observée${n > 1 ? 's' : ''} sur ${SOLS[s.sol].horizons.length}`,
      bocal: `Bocaux, ${INSTANTS_BOCAL[s.instant].nom}`,
      texture: `Sable ${r.terre.sable} %, limon ${r.terre.limon} %, argile ${r.terre.argile} %, humus ${r.terre.humus} % : ${TOUCHERS[r.toucher].nom.toLowerCase()}`,
      eau: s.verse ? `${EAU_VERSEE} mL versés, après ${minutes(s)} min : ${IDS_SOLS.map((id) => `${Math.round(r.colonnes[id].becher)} mL`).join(', ')}` : 'Colonnes de terre sèche, eau non versée',
    }[s.poste];
    const arr = (b: Bocal): Bocal => ({ sable: arrondi(b.sable), limon: arrondi(b.limon), argile: arrondi(b.argile), trouble: arrondi(b.trouble) });
    return {
      poste: s.poste,
      sol: s.sol,
      horizonsVus: n,
      tousVus: HORIZONS.every((h) => s.vus.includes(h.id)),
      instant: s.instant,
      bocaux: pour((id) => arr(r.bocaux[id])),
      echantillon: s.echantillon,
      terre: r.terre,
      toucher: r.toucher,
      verse: s.verse,
      minutes: minutes(s),
      becher: pour((id) => arrondi(r.colonnes[id].becher)),
      retenue: pour((id) => arrondi(retenue(composition(s, id)))),
      finie: pour((id) => r.colonnes[id].finie),
      tableauJuste: tableauJuste(s),
      texte,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
