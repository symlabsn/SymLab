/** Moteur « solutions aqueuses ». */
import { definirMoteur, fr } from '../../core/atelier';
import { SOLUTES, dilution, dissolution, saturation, type Solutions } from './modele';

export interface MesureSolutions {
  poste: string;
  solute: string;
  pret: boolean;
  masse: number;
  volume: number;
  Cm: number;
  C: number;
  pipette: number;
  facteur: number;
  sature: boolean;
  depot: number;
  texte: string;
}
const calculer = (m: Solutions) => {
  const f = dissolution(m);
  const d = dilution(m);
  const s = saturation(m);
  return { fiole: f, dilution: d, saturation: s, message: message(m, f, d, s) };
};
export type ResultatSolutions = ReturnType<typeof calculer>;

function message(m: Solutions, f: ReturnType<typeof dissolution>, d: ReturnType<typeof dilution>, s: ReturnType<typeof saturation>): string {
  const nom = SOLUTES[m.solute].nom.split(' (')[0].toLowerCase();
  if (m.poste === 'dissoudre') {
    if (f.pret) return `Solution prête : ${fr(f.Cm, 1)} g/L, soit ${fr(f.C, 3)} mol/L.`;
    if (!m.verse) return m.coupelle ? (m.tare ? 'Quand la masse est bonne, verse le solide dans la fiole.' : 'La balance pèse aussi la coupelle : appuie sur « Tare ».') : m.eau ? 'Il n’y a que de l’eau dans la fiole : pèse le soluté.' : 'Pose la coupelle, fais la tare, puis ajoute le solide à la spatule.';
    if (f.etat === 'dessus') return 'Le trait de jauge est dépassé : le volume est faux, il faut recommencer.';
    if (!m.eau) return 'Le solide est au fond : ajoute de l’eau, aux trois quarts environ.';
    if (!m.dissous) return 'Bouche et agite : le solide doit se dissoudre entièrement.';
    if (f.sature) return `Il reste ${fr(f.reste, 1)} g de solide : la solution est saturée.`;
    if (f.etat === 'sous') return 'Tout est dissous. Complète jusqu’au trait de jauge, goutte à goutte à la fin.';
    return 'Le bas du ménisque touche le trait. Bouche et retourne la fiole pour bien mélanger.';
  }
  if (m.poste === 'diluer') {
    if (d.pret) return `Solution fille prête : ${fr(d.C, 4)} mol/L, ${fr(d.facteur)} fois moins concentrée que la solution mère.`;
    if (m.pleine) return `La pipette contient ${m.pipette} mL de solution mère : vide-la dans la fiole.`;
    if (!m.preleve) return 'Prélève un volume précis de solution mère avec la pipette.';
    if (d.etat === 'dessus') return 'Le trait de jauge est dépassé : la solution est trop diluée, recommence.';
    if (d.etat === 'juste') return 'Le niveau est au trait. Bouche et retourne la fiole pour bien mélanger.';
    return 'Ajoute de l’eau distillée jusqu’au trait de jauge.';
  }
  if (!m.ajout) return `Ajoute du ${nom} dans l’eau, puis agite.`;
  if (!m.remue) return 'Agite pour dissoudre le solide.';
  if (s.sature) return `La solution est saturée : ${fr(s.depot, 1)} g de solide restent au fond.`;
  return `Tout est dissous : la solution contient ${fr(s.Cm)} g/L.`;
}
export const moteurSolutions = definirMoteur<Solutions, ResultatSolutions, MesureSolutions>({
  id: 'solutions-aqueuses',
  version: '1.0.0',
  calculer,
  mesurer(m, r) {
    const { fiole: f, dilution: d, saturation: s } = r;
    const base = { poste: m.poste, solute: m.poste === 'diluer' ? 'cuivre' : m.solute, pipette: 0, facteur: 0, sature: false, depot: 0 };
    const nom = SOLUTES[base.solute as keyof typeof SOLUTES].nom.split(' (')[0];
    if (m.poste === 'dissoudre')
      return { ...base, pret: f.pret, masse: m.verse, volume: m.eau, Cm: f.Cm, C: f.C, sature: f.sature, depot: f.reste, texte: `${nom}, fiole de ${m.fiole} mL : ${f.pret ? `${fr(m.verse, 1)} g, ${fr(f.Cm, 1)} g/L` : 'solution pas prête'}` };
    if (m.poste === 'diluer')
      return { ...base, pret: d.pret, masse: 0, volume: m.niveau, Cm: d.Cm, C: d.C, pipette: m.preleve, facteur: d.facteur, texte: `Dilution, ${fr(m.preleve)} mL dans ${m.fille} mL : ${d.pret ? `${fr(d.C, 4)} mol/L` : 'solution pas prête'}` };
    return { ...base, pret: m.remue, masse: m.ajout, volume: m.becher, Cm: s.Cm, C: s.C, sature: s.sature, depot: s.depot, texte: `${nom}, ${fr(m.ajout)} g dans ${m.becher} mL : ${!m.remue ? 'pas agité' : s.sature ? `saturée, dépôt de ${fr(s.depot, 1)} g` : 'tout est dissous'}` };
  },
});
