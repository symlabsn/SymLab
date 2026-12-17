/** Moteur « collection naturaliste » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { CLE, NOM_GROUPE, NOM_MILIEU, VERSION_MODELE_CLASSIFICATION, bilan, bienClasse, bienPlace, estGroupe, etape, groupeTrouve, premiereErreur, specimen, type Collection, type Groupe, type Milieu } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatClassification {
  courant: string | null;
  /** Question en cours (id d'un nœud de la clé) ou groupe atteint pour le spécimen posé. */
  etape: string | null;
  /** Nœud où l'élève s'est trompé pour le spécimen posé (une fois la clé finie). */
  erreur: string | null;
  bilan: ReturnType<typeof bilan>;
  diagnostics: Diagnostic[];
}

export interface MesureClassification {
  specimen: string;
  nom: string;
  groupe: Groupe | null;
  juste: boolean;
  vertebre: boolean;
  milieu: Milieu | null;
  bienPlace: boolean;
  texte: string;
}

export function resoudreClassification(c: Collection): ResultatClassification {
  const s = c.courant ? specimen(c.courant) : null;
  const r = s ? (c.reponses[s.id] ?? []) : [];
  const e = s ? etape(r) : null;
  const err = s && e && estGroupe(e) ? premiereErreur(s, r) : null;
  const diagnostics: Diagnostic[] = [];
  if (s && err) diagnostics.push({ code: 'cle-erreur', niveau: 'attention', message: `Pour ${s.nom.toLowerCase()}, regarde de nouveau : « ${CLE[err.noeud].question} ». Utilise la loupe${err.noeud === 'colonne' ? ' et la radiographie' : ''}.`, composants: ['cle-determination'] });
  if (s && !c.loupe && !(c.reponses[s.id] ?? []).length) diagnostics.push({ code: 'loupe', niveau: 'info', message: 'Allume la loupe pour voir les caractères qui servent à classer.', composants: ['loupe-collection'] });
  return { courant: s?.id ?? null, etape: e, erreur: err?.noeud ?? null, bilan: bilan(c), diagnostics };
}

export const moteurClassification: MoteurSimulation<Collection, ResultatClassification, MesureClassification | null> = {
  id: 'cle-determination',
  version: VERSION_MODELE_CLASSIFICATION,
  resoudre: (montage) => ({ montage, resultat: resoudreClassification(montage), evenements: [] }),
  mesurer: (c) => {
    const s = c.courant ? specimen(c.courant) : null;
    if (!s) return null;
    const g = groupeTrouve(c, s.id);
    const m = c.milieux[s.id] ?? null;
    return {
      specimen: s.id,
      nom: s.nom,
      groupe: g,
      juste: bienClasse(c, s.id),
      vertebre: s.caracteres.colonne,
      milieu: m,
      bienPlace: bienPlace(c, s.id),
      texte: `${s.nom} : ${g ? NOM_GROUPE[g] : 'clé non terminée'}${m ? `, ${NOM_MILIEU[m].toLowerCase()}` : ''}`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};

export const questionDe = (id: string | null) => (id && CLE[id] ? CLE[id].question : null);
