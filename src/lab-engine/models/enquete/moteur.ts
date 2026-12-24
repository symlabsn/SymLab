/** Moteur « enquête et statistique ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_ENQUETE, comptes, depouille, modes, moyenne, serieDe, total, type Enquete, type Forme, type Reponse, type Serie } from './modele';

export interface ResultatEnquete {
  serie: Serie;
  total: number;
  comptes: number[];
  complet: boolean;
  modes: number[];
  moyenne: number | null;
}
export interface MesureEnquete {
  serie: string;
  nom: string;
  effectifs: number[];
  total: number;
  complet: boolean;
  forme: Forme;
  reponses: Enquete['reponses'];
  modes: number[];
  moyenne: number | null;
  texte: string;
}
export const juste = (r?: Reponse) => r?.juste === true;
export const moteurEnquete = definirMoteur<Enquete, ResultatEnquete, MesureEnquete>({
  id: 'enquete-statistique',
  version: VERSION_MODELE_ENQUETE,
  calculer(m) {
    const serie = serieDe(m);
    return { serie, total: total(m.effectifs), comptes: comptes(m), complet: depouille(m), modes: modes(m.effectifs), moyenne: moyenne(serie, m.effectifs) };
  },
  mesurer: (m, r) => ({
    serie: m.serie,
    nom: r.serie.nom,
    effectifs: r.comptes,
    total: r.comptes.reduce((a, b) => a + b, 0),
    complet: r.complet,
    forme: m.forme,
    reponses: m.reponses,
    modes: r.modes,
    moyenne: r.moyenne,
    texte: `${r.serie.nom} : ${r.serie.modalites.map((t, k) => `${t} ${r.comptes[k]}`).join(', ')}${juste(m.reponses.moyenne) ? ` ; moyenne ${fr(r.moyenne!)}` : ''}`,
  }),
});
