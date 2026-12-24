/** Moteur « métaux usuels ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ACIDES, CLIMATS, DUREES, EPROUVETTE, METAUX, OXYDES, etatLame, flacon, masseLame, oxydation, tube, vraie, type Metaux } from './modele';

export interface MesureMetaux {
  poste: string;
  /** Métal choisi (ou X), climat, durée d'exposition en années. */
  metal: string;
  climat: string;
  ans: number;
  aimant: boolean | null;
  masse: number | null;
  couche: string;
  reponse: string;
  gaz: string;
  oxyde: number;
  fini: boolean;
  acide: string;
  h2: number;
  reagit: boolean;
  pop: boolean | null;
  texte: string;
}
const calculer = (m: Metaux) => {
  const l = etatLame(m);
  const o = oxydation(m);
  const t = tube(m);
  const f = flacon(m);
  return { lame: l, oxydation: o, tube: t, flacon: f, message: message(m, l, o, t, f) };
};
export type ResultatMetaux = ReturnType<typeof calculer>;

function message(m: Metaux, l: ReturnType<typeof etatLame>, o: ReturnType<typeof oxydation>, t: ReturnType<typeof tube>, f: ReturnType<typeof flacon>): string {
  const x = METAUX[m.metal];
  if (m.poste === 'lames') {
    const nom = m.lame === 'X' ? 'Lame X' : METAUX[m.lame].nom;
    if (l.essais.length) {
      const vrai = METAUX[vraie(m.lame)];
      const lu = [l.essais.includes('aimant') && (vrai.aimant ? 'attirée par l’aimant' : 'pas attirée par l’aimant'), l.essais.includes('peser') && `${fr(masseLame(m.lame), 0)} g pour 20 cm³`, l.essais.includes('gratter') && `sous la surface, métal ${vrai.aspect}`].filter(Boolean).join(', ');
      return `${nom} : ${lu}.`;
    }
    if (m.lame === 'X') return 'Lame X : elle est peinte en blanc. Essaie l’aimant, la balance et le grattoir.';
    if (!m.duree) return `${nom} : lame neuve et ${x.aspect.includes('mou') ? 'grise' : 'brillante'}. Fais passer du temps pour voir l’action de l’air.`;
    return `${nom}, après ${DUREES[m.duree][1]} : lame ${l.aspect}. ${l.protege ? 'La couche formée protège le métal.' : 'La rouille est poreuse : elle ne protège pas le fer.'}`;
  }
  if (m.poste === 'chauffer') {
    const e = OXYDES[m.metal];
    if (!m.tC) return `${fr(m.mC, 1)} g de ${x.nom.toLowerCase()} sur la balance. Allume le chalumeau.`;
    return o.fini ? `Réaction terminée : ${fr(o.oxyde, 2)} g d’${e.nom}, de couleur ${e.teinte}.` : `${e.vu} La masse augmente : ${fr(o.total, 2)} g.`;
  }
  if (m.poste === 'tubes') {
    if (!m.verse) return 'Cinq tubes, cinq métaux. Verse l’acide dans tous les tubes.';
    if (m.flamme[m.metal] === true) return `Une petite détonation, un « aboiement » : le gaz du tube de ${x.nom.toLowerCase()} est du dihydrogène, H₂.`;
    if (m.flamme[m.metal] === false) return t.reagit ? 'Rien : il y a encore trop peu de gaz dans le tube. Attends un peu.' : `Rien : il n’y a pas de dihydrogène dans le tube de ${x.nom.toLowerCase()}.`;
    if (!m.tT) return 'L’acide recouvre les métaux. Laisse passer du temps.';
    return t.reagit ? (t.h2 < 0.1 ? `${x.nom} : rien encore. ${m.metal === 'aluminium' ? 'Une couche d’alumine protège le métal.' : ''}` : `${x.nom} : ${fr(t.h2, 1)} mL de gaz après ${m.tT} min.`) : `${x.nom} : aucune bulle, même après ${m.tT} min.`;
  }
  if (!m.plonge) return `${fr(m.mV, 2)} g de ${x.nom.toLowerCase()} et ${m.V} mL d’acide à ${fr(m.C, 1)} mol/L. Fais tomber le métal dans l’acide.`;
  if (!f.reagit) return `${x.nom} : aucune bulle. L’acide chlorhydrique dilué ne l’attaque pas.`;
  if (f.fini) return `Réaction terminée : ${fr(f.h2, 0)} mL de dihydrogène. ${f.limitant === 'acide' ? `Il reste ${fr(f.reste, 2)} g de métal : l’acide a manqué.` : 'Tout le métal a disparu.'}${f.h2 > EPROUVETTE ? ' L’éprouvette a débordé.' : ''}`;
  return `${fr(f.h2, 0)} mL de gaz après ${m.tV} min : le métal disparaît peu à peu.`;
}
export const moteurMetaux = definirMoteur<Metaux, ResultatMetaux, MesureMetaux>({
  id: 'metaux-usuels',
  version: '1.0.0',
  calculer,
  mesurer(m, r) {
    const base: MesureMetaux = { poste: m.poste, metal: m.metal, climat: '', ans: 0, aimant: null, masse: null, couche: '', reponse: '', gaz: '', oxyde: 0, fini: false, acide: '', h2: 0, reagit: false, pop: null, texte: '' };
    const x = METAUX[m.metal];
    if (m.poste === 'lames') {
      const { lame: l } = r;
      const nom = m.lame === 'X' ? 'Lame X' : METAUX[m.lame].nom;
      const [aimant, masse] = [l.essais.includes('aimant') ? METAUX[vraie(m.lame)].aimant : null, l.essais.includes('peser') ? masseLame(m.lame) : null];
      const lu = [aimant !== null && (aimant ? 'magnétique' : 'non magnétique'), masse !== null && `${fr(masse, 0)} g`].filter(Boolean).join(', ');
      return { ...base, metal: m.lame, climat: m.climat, ans: m.lame === 'X' ? 0 : DUREES[m.duree][0], aimant, masse, couche: l.couche, reponse: m.reponse, texte: `${nom}, ${m.lame === 'X' ? 'peinte' : `${DUREES[m.duree][1]}, ${CLIMATS[m.climat].toLowerCase()}, ${l.aspect}`}${lu ? `, ${lu}` : ''}` };
    }
    if (m.poste === 'chauffer') return { ...base, gaz: m.gaz, masse: r.oxydation.total, oxyde: r.oxydation.oxyde, fini: r.oxydation.fini, texte: `${x.nom} chauffé ${fr(m.tC, 1)} min dans ${m.gaz === 'air' ? 'l’air' : 'le dioxygène'} : ${fr(m.mC, 1)} g de départ, ${fr(r.oxydation.total, 2)} g sur la balance` };
    if (m.poste === 'tubes') return { ...base, acide: m.verse ? m.acide : '', h2: r.tube.h2, reagit: r.tube.bulles > 0 || r.tube.h2 > 0, pop: m.flamme[m.metal] ?? null, texte: `${x.nom}, ${ACIDES[m.acide].nom.toLowerCase()}, ${m.tT} min : ${r.tube.h2 > 0 ? `${fr(r.tube.h2, 1)} mL de gaz` : 'aucune bulle'}` };
    return { ...base, masse: m.mV, h2: r.flacon.h2, reagit: r.flacon.h2 > 0, fini: r.flacon.fini, texte: `${fr(m.mV, 2)} g de ${x.nom.toLowerCase()}, ${m.V} mL à ${fr(m.C, 1)} mol/L, ${m.tV} min : ${fr(r.flacon.h2, 0)} mL de H₂` };
  },
});
