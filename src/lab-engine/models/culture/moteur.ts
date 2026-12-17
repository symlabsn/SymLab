/** Moteur « mini-ferme » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import {
  ENCLOS,
  PARCELLES,
  SEMAINES,
  VERSION_MODELE_CULTURE,
  differencesEnclos,
  differencesParcelles,
  eauApportee,
  gmqMesure,
  grainsParcelle,
  hauteurs,
  moyenne,
  poids,
  poidsDepart,
  rendement,
  stade,
  texteCm,
  texteKg,
  texteRendement,
  type Enclos,
  type Ferme,
  type NomEnclos,
  type NomParcelle,
  type Parcelle,
} from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatCulture {
  semaine: number;
  stade: string;
  recolte: boolean;
  hauteurs: Record<NomParcelle, number>;
  rendements: Record<NomParcelle, number | null>;
  poids: Record<NomEnclos, number>;
  gmq: Record<NomEnclos, number | null>;
  diagnostics: Diagnostic[];
}

export interface MesureParcelle extends Parcelle {
  nom: NomParcelle;
  hauteur: number;
  rendement: number | null;
  grains: number | null;
  eau: Parcelle['eau'];
  litres: number;
}
export interface MesureEnclos extends Enclos {
  nom: NomEnclos;
  poids: number;
  gain: number;
  gmq: number | null;
}
export interface MesureCulture {
  semaine: number;
  saison: number;
  stade: string;
  recolte: boolean;
  parcelles: MesureParcelle[];
  enclos: MesureEnclos[];
  texte: string;
}

export function resoudreCulture(f: Ferme): ResultatCulture {
  const diagnostics: Diagnostic[] = [];
  const temoin = f.parcelles.A;
  if (f.semaine === 0 && PARCELLES.every((p) => differencesParcelles(f.parcelles[p], temoin).length === 0))
    diagnostics.push({ code: 'identiques', niveau: 'info', message: 'Les quatre parcelles sont identiques : garde A comme témoin et change une seule pratique dans chacune des autres.', composants: ['parcelles-mil'] });
  for (const p of PARCELLES.slice(1)) {
    const d = differencesParcelles(f.parcelles[p], temoin);
    if (d.length > 1)
      diagnostics.push({ code: `plusieurs-${p}`, niveau: 'attention', message: `La parcelle ${p} diffère du témoin A par ${d.length} pratiques : on ne saura pas laquelle explique la différence.`, composants: ['parcelles-mil'] });
  }
  if (differencesEnclos(f.enclos['1'], f.enclos['2']).length > 1)
    diagnostics.push({ code: 'plusieurs-enclos', niveau: 'attention', message: 'Les deux enclos diffèrent par plusieurs conditions : compare-les sur une seule.', composants: ['moutons-embouche'] });
  if (f.semaine >= SEMAINES && !f.recolte) diagnostics.push({ code: 'recolte', niveau: 'info', message: 'Les chandelles sont mûres : récolte et pèse les grains.', composants: ['balance-recolte'] });
  return {
    semaine: f.semaine,
    stade: stade(f.semaine),
    recolte: f.recolte,
    hauteurs: Object.fromEntries(PARCELLES.map((p) => [p, moyenne(hauteurs(f, p))])) as Record<NomParcelle, number>,
    rendements: Object.fromEntries(PARCELLES.map((p) => [p, rendement(f, p)])) as Record<NomParcelle, number | null>,
    poids: Object.fromEntries(ENCLOS.map((e) => [e, moyenne(poids(f, e))])) as Record<NomEnclos, number>,
    gmq: Object.fromEntries(ENCLOS.map((e) => [e, gmqMesure(f, e)])) as Record<NomEnclos, number | null>,
    diagnostics,
  };
}

export const moteurCulture: MoteurSimulation<Ferme, ResultatCulture, MesureCulture> = {
  id: 'bacs-culture',
  version: VERSION_MODELE_CULTURE,
  resoudre: (montage) => ({ montage, resultat: resoudreCulture(montage), evenements: [] }),
  mesurer: (f, r) => {
    const parcelles = PARCELLES.map((p) => {
      const rd = r.rendements[p];
      return { nom: p, ...f.parcelles[p], hauteur: r.hauteurs[p], rendement: rd, grains: rd == null ? null : grainsParcelle(rd), litres: eauApportee(f, p) };
    });
    const enclos = ENCLOS.map((e) => ({ nom: e, ...f.enclos[e], poids: r.poids[e], gain: Math.round((r.poids[e] - moyenne(poidsDepart(f, e))) * 10) / 10, gmq: r.gmq[e] }));
    const mil = f.recolte ? parcelles.map((p) => `${p.nom} ${texteRendement(p.rendement ?? 0)}`).join(', ') : parcelles.map((p) => `${p.nom} ${texteCm(p.hauteur)}`).join(', ');
    return {
      semaine: f.semaine,
      saison: f.saison,
      stade: r.stade,
      recolte: f.recolte,
      parcelles,
      enclos,
      texte: `semaine ${f.semaine}${f.recolte ? ' (récolte)' : ''} : mil ${mil} ; moutons ${enclos.map((e) => `enclos ${e.nom} ${texteKg(e.poids)}`).join(', ')}`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
