/** Moteur « acides et bases ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ACIDES, SOLUTIONS, attaque, bilanClassement, dosage, essai, type Acides } from './modele';

export interface MesureAcides {
  poste: string;
  solution: string;
  /** Couleur du BBT, pH lu (papier ou pH-mètre), nature choisie par l'élève. */
  couleur: string;
  pH: number | null;
  classe: string;
  justes: number;
  v: number;
  etat: string;
  C: number;
  reponse: number;
  acide: string;
  dissous: number;
  co2: number;
  fini: boolean;
  texte: string;
}
const calculer = (m: Acides) => {
  const e = essai(m);
  const b = bilanClassement(m);
  const d = dosage(m);
  const a = attaque(m);
  return { essai: e, bilan: b, dosage: d, attaque: a, message: message(m, e, b, d, a) };
};
export type ResultatAcides = ReturnType<typeof calculer>;

function message(m: Acides, e: ReturnType<typeof essai>, b: ReturnType<typeof bilanClassement>, d: ReturnType<typeof dosage>, a: ReturnType<typeof attaque>): string {
  if (m.poste === 'classer') {
    const nom = SOLUTIONS[m.solution].nom;
    if (b.classees === 9) return `${b.justes} solution${b.justes > 1 ? 's' : ''} sur 9 bien classée${b.justes > 1 ? 's' : ''}.`;
    if (!e.faits.length) return `${nom} : choisis un test, le BBT, le papier pH ou le pH-mètre.`;
    if (e.faits.length === 1 && e.teinte === 'masquee') return `${nom} : sa couleur rouge cache celle du BBT. Essaie le papier pH.`;
    const lu = [e.teinte && e.teinte !== 'masquee' && `BBT ${e.teinte}`, e.papier && `papier : pH ${e.papier}`, e.phmetre !== null && `pH-mètre : ${fr(e.phmetre, 1)}`].filter(Boolean).join(', ');
    return `${nom} : ${lu}. ${e.classe ? `Tu l’as classée « ${e.classe} ».` : 'Acide, neutre ou basique ?'}`;
  }
  if (m.poste === 'doser') {
    const [dedans, verse] = m.becher === 'acide' ? ['acide', 'soude'] : ['base', 'acide'];
    if (!m.v) return `Le bécher contient ${m.V} mL ${m.becher === 'acide' ? 'd’acide chlorhydrique' : 'de soude'} et du BBT. Ouvre le robinet.`;
    if (d.etat === 'equivalence') return `Équivalence à ${fr(m.v, 1)} mL : la solution est verte, pH = 7. Il ne reste ni H⁺ ni OH⁻ en excès.`;
    return d.etat === 'avant' ? `${fr(m.v, 1)} mL versés : il reste ${dedans === 'acide' ? 'de l’acide' : 'de la base'}, pH = ${fr(d.pH, 1)}.` : `${fr(m.v, 1)} mL versés : ${verse === 'soude' ? 'la soude' : 'l’acide'} est en excès, pH = ${fr(d.pH, 1)}.`;
  }
  if (!m.plonge) return 'Plonge le morceau de calcaire dans l’acide, puis bouche le flacon.';
  if (!m.t) return 'Le calcaire est dans l’acide. Laisse passer du temps.';
  if (m.acide === 'pluie') return `En ${m.t} min, on ne voit rien : ${fr(a.dissous * 1000, 1)} mg seulement. Sur une façade, l’attaque dure des dizaines d’années.`;
  if (a.reste <= 0.01) return 'Tout le calcaire a disparu : il ne reste que des ions dans l’eau.';
  return a.fini ? `L’effervescence s’arrête : tout l’acide a réagi. ${fr(a.dissous, 2)} g de calcaire ont disparu.` : `Effervescence : ${fr(a.co2, 2)} L de gaz après ${m.t} min. ${a.trouble > 0.4 ? 'L’eau de chaux se trouble : c’est du dioxyde de carbone.' : ''}`;
}
export const moteurAcides = definirMoteur<Acides, ResultatAcides, MesureAcides>({
  id: 'acides-bases',
  version: '1.0.0',
  calculer,
  mesurer(m, r) {
    const { essai: e, dosage: d, attaque: a, bilan: b } = r;
    const base: MesureAcides = { poste: m.poste, solution: '', couleur: '', pH: null, classe: '', justes: 0, v: 0, etat: '', C: 0, reponse: 0, acide: '', dissous: 0, co2: 0, fini: false, texte: '' };
    if (m.poste === 'classer') {
      const pH = e.phmetre ?? e.papier;
      return { ...base, solution: m.solution, couleur: e.teinte ?? '', pH, classe: e.classe ?? '', justes: b.justes, texte: `${SOLUTIONS[m.solution].nom} : ${[e.teinte === 'masquee' ? 'BBT illisible' : e.teinte && `BBT ${e.teinte}`, pH !== null && `pH ${fr(pH, 1)}`, e.classe].filter(Boolean).join(', ') || 'pas encore testée'}` };
    }
    if (m.poste === 'doser') return { ...base, couleur: d.teinte, pH: d.pH, v: m.v, etat: d.etat, C: m.C, reponse: m.reponse, texte: `Dosage, ${fr(m.v, 1)} mL versés : pH ${fr(d.pH, 1)}, ${d.teinte}` };
    return { ...base, acide: m.acide, v: m.Va, C: m.acide === 'chlorhydrique' ? m.Ca : 0, dissous: a.dissous, co2: a.co2, fini: a.fini, texte: `Calcaire, ${ACIDES[m.acide].nom.toLowerCase()}, ${m.t} min : ${fr(a.dissous, 2)} g dissous, ${fr(a.co2, 2)} L de gaz` };
  },
});
