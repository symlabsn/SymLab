/** Moteur « carrière de calcaire » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { AVENIRS, CRITERES, MESURES, VERSION_MODELE_CARRIERE, exploiter, noter, raisonne, remettre, site, usagesJustes, type Avenir, type Bilan, type Carriere, type Critere, type IdSite, type Mesure, type Poste, type Remise } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatCarriere {
  bilan: Bilan;
  remise: Remise;
  notes: Record<Critere, number>;
  raisonne: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureCarriere {
  poste: Poste;
  usages: number;
  site: IdSite;
  extraction: number;
  profondeur: number;
  mesures: Mesure[];
  ans: number;
  avenir: Avenir;
  apres: number;
  bilan: Bilan;
  remise: Remise;
  notes: Record<Critere, number>;
  raisonne: boolean;
  texte: string;
}
const fr = (x: number) => x.toLocaleString('fr-FR');
const arrondi = (x: number, n = 1) => Math.round(x * 10 ** n) / 10 ** n;
/** Sur la carte, on compare les sites pour un même plan mené 20 ans. */
export const resoudreCarriere = (s: Carriere): ResultatCarriere => {
  const n = noter(s, s.avenir);
  return { bilan: exploiter(s, s.poste === 'carte' ? 20 : s.ans), remise: remettre(s, s.ans, s.avenir, s.apres), notes: n, raisonne: raisonne(n), diagnostics: [] };
};
const chiffres = <T extends object>(o: T): T => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? arrondi(v) : v])) as T;
export const moteurCarriere: MoteurSimulation<Carriere, ResultatCarriere, MesureCarriere> = {
  id: 'carriere-calcaire',
  version: VERSION_MODELE_CARRIERE,
  resoudre: (montage) => ({ montage, resultat: resoudreCarriere(montage), evenements: [] }),
  mesurer: (s, r) => {
    const { bilan: b, remise: m } = r;
    const lieu = `site ${site(s.site).lettre}`;
    const mes = s.mesures.map((x) => MESURES.find((q) => q.id === x)!.nom.toLowerCase()).join(', ') || 'sans précaution';
    const texte = {
      usages: `${usagesJustes(s)} roche${usagesJustes(s) > 1 ? 's' : ''} sur 5 bien associée${usagesJustes(s) > 1 ? 's' : ''}`,
      carte: `${lieu}, 20 ans prévus : ${fr(arrondi(b.champsPerdus))} ha de champs perdus, carrière à ${fr(Math.round(b.distance))} m du village`,
      carriere: `${lieu}, ${s.ans} an${s.ans > 1 ? 's' : ''} : ${fr(Math.round(b.extrait))} milliers de tonnes, ${fr(arrondi(b.hectares))} ha creusés, ${mes}`,
      apres: `${lieu}, ${AVENIRS.find((x) => x.id === s.avenir)!.nom.toLowerCase()}, ${s.apres} ans après : ${Math.round(m.vegetation)} % de plantes ; ${CRITERES.filter((c) => r.notes[c.id] >= 3).length} critères sur 6 à 3 ou plus`,
    }[s.poste];
    return { poste: s.poste, usages: usagesJustes(s), site: s.site, extraction: s.extraction, profondeur: s.profondeur, mesures: s.mesures, ans: s.ans, avenir: s.avenir, apres: s.apres, bilan: chiffres(b), remise: chiffres(m), notes: r.notes, raisonne: r.raisonne, texte };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
