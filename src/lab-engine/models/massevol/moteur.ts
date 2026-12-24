/** Moteur « masse volumique ». */
import { definirMoteur, fr } from '../../core/atelier';
import { LACHERS, SOLIDES, V_EAU, VERSION_MODELE_MASSEVOL, affichageBalance, niveau, nomLiquide, solideDe, type MasseVol, type Solide } from './modele';

export interface ResultatMasseVol {
  solide: Solide;
  /** valeur affichée par la balance (g) et volume lu sur l'éprouvette (mL) */
  balance: number;
  niveau: number;
  identifies: number;
  previsionsJustes: number;
}
export interface MesureMasseVol {
  poste: MasseVol['poste'];
  objet: string;
  liquide: string;
  masse: number | null;
  niveau: number | null;
  solides: MasseVol['solides'];
  liquides: MasseVol['liquides'];
  nomX: MasseVol['nomX'];
  colonne: string[];
  previsions: MasseVol['previsions'];
  laches: string[];
  texte: string;
}
export const moteurMasseVol = definirMoteur<MasseVol, ResultatMasseVol, MesureMasseVol>({
  id: 'masse-volumique',
  version: VERSION_MODELE_MASSEVOL,
  calculer: (m) => ({
    solide: solideDe(m.objet),
    balance: affichageBalance(m),
    niveau: niveau(m),
    identifies: SOLIDES.filter((s) => m.solides[s.id]?.juste && m.solides[s.id].matiereJuste).length,
    previsionsJustes: LACHERS.filter((l) => m.previsions[l.id]?.juste && m.laches.includes(l.id)).length,
  }),
  mesurer: (m, r) => ({
    poste: m.poste,
    objet: m.objet,
    liquide: m.liquide,
    masse: m.poste === 'solides' ? (m.ou === 'balance' ? r.balance : null) : r.balance,
    niveau: m.poste === 'solides' && m.ou === 'eprouvette' ? r.niveau : null,
    solides: m.solides,
    liquides: m.liquides,
    nomX: m.nomX,
    colonne: m.colonne,
    previsions: m.previsions,
    laches: m.laches,
    texte:
      m.poste === 'colonne'
        ? `${m.colonne.length} liquides superposés, ${r.previsionsJustes} prévisions justes`
        : m.poste === 'liquides'
          ? `${nomLiquide(m.liquide)}, balance ${fr(r.balance, 1)} g${m.liquides[m.liquide]?.juste ? `, ρ = ${fr(m.liquides[m.liquide].rho)} g/cm³` : ''}`
          : `${r.solide.nom}, ${m.ou === 'balance' ? `${fr(r.balance, 1)} g` : m.ou === 'eprouvette' ? `niveau ${fr(r.niveau)} mL (départ ${V_EAU} mL)` : 'sur la table'}${m.solides[m.objet]?.juste ? `, ρ = ${fr(m.solides[m.objet].rho)} g/cm³` : ''}`,
  }),
});
