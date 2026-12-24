/** Moteur « rein ». */
import { definirMoteur, fr } from '../../core/atelier';
import { AVIS, EAU_CORPS, ORGANES, PATIENTS, PROFILS, TRAJET, UREE_JOUR, avisJuste, bilanEau, lieu, teinteUrine, traceur, trajetJuste, tube, type Reinal } from './modele';

export interface MesureRein {
  poste: string;
  t: number;
  calcul: boolean;
  vessie: number;
  trajetJuste: boolean;
  profil: string;
  s: number;
  V: number;
  glucose: number;
  patients: string[];
  rates: number;
  boisson: number;
  sueur: number;
  reins: string;
  jours: number;
  urine: number;
  uree: number;
  eau: number;
  texte: string;
}
const brut = (m: Reinal) => {
  const b = bilanEau(m);
  const justes = (Object.keys(PATIENTS) as (keyof typeof PATIENTS)[]).filter((p) => avisJuste(m, p));
  return { x: traceur(m.t, m.calcul), juste: trajetJuste(m), tube: tube(m.profil, m.s), lieu: lieu(m.s), justes, b, teinte: teinteUrine(b.cUree) };
};
type Brut = ReturnType<typeof brut>;
export type ResultatRein = Brut & { message: string };
const calculer = (m: Reinal): ResultatRein => { const o = brut(m); return { ...o, message: message(m, o) }; };
/** Volume en litres, avec une précision adaptée. */
export const direV = (V: number) => (V >= 10 ? `${fr(V, 0)} L` : `${fr(V, 1)} L`);

function message(m: Reinal, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'appareil') {
    if (m.trajetVu) return r.juste ? 'Juste ! L’urine passe du rein à l’uretère, puis à la vessie, puis à l’urètre.' : 'Pas encore : où l’urine est-elle fabriquée ? Suis le traceur, puis touche un organe pour le retirer de ta liste.';
    if (m.organe) return `${ORGANES[m.organe].nom} : ${ORGANES[m.organe].dit}.`;
    if (m.trajet.length) return `Ta liste : ${m.trajet.map((o) => ORGANES[o].nom.toLowerCase()).join(', ')}.${m.trajet.length === TRAJET.length ? ' Vérifie-la.' : ''}`;
    if (m.t < 0) return m.calcul ? 'Un petit caillou, le calcul, bouche l’uretère gauche. Injecte le traceur : que va devenir l’urine ?' : 'Où passe l’urine ? Injecte dans le sang un traceur que la caméra voit en vert, et suis-le.';
    if (m.t < 1) return 'Le traceur arrive par l’artère rénale, avec le sang.';
    if (m.t < 3.5) return `${fr(m.t, 0)} min : les reins retirent le traceur du sang.`;
    if (m.t < 7) return `${fr(m.t, 0)} min : le traceur est dans le bassinet et descend dans ${m.calcul ? 'l’uretère droit. À gauche, il est bloqué' : 'les uretères'}.`;
    if (m.calcul) return 'À gauche, l’urine s’accumule au-dessus du calcul : le rein gonfle. La vessie ne reçoit que l’urine du rein droit.';
    return m.t < 15 ? `${fr(m.t, 0)} min : la vessie se remplit.` : '15 min : le traceur a quitté le sang. Il est dans la vessie, avec l’urine.';
  }
  if (m.poste === 'nephron') {
    const c = r.tube;
    if (m.s < 0.03) return `Dans la capsule : ${direV(c.V)} filtrés par jour. ${m.profil === 'filtre' ? 'Le filtre abîmé laisse passer des protéines.' : 'Les cellules et les protéines sont restées dans le sang.'}`;
    if (m.s >= 0.99) return `À la sortie : ${direV(c.V)} d’urine par jour. ${m.profil === 'diabete' ? `Il reste ${fr(c.cGlucose, 0)} g/L de glucose : les tubes n’ont pas pu tout reprendre.` : m.profil === 'filtre' ? 'Il reste des protéines : elles ne peuvent pas être reprises.' : `Plus de glucose, mais beaucoup d’urée : ${fr(c.cUree, 0)} g/L.`}`;
    const g = c.glucose > 0.5 ? `encore ${fr(c.glucose, 0)} g de glucose` : 'plus de glucose';
    return `Dans ${r.lieu} : ${direV(c.V)}, ${g}. Le reste est retourné dans le sang.`;
  }
  if (m.poste === 'analyse') {
    const p = PATIENTS[m.patient]; const a = m.avis[m.patient];
    if (m.geste === 'tremper') return `${p.nom}, bandelette : ${p.urine[0] > 0.2 ? 'glucose présent' : 'pas de glucose'}, ${p.urine[1] > 0.3 ? 'protéines présentes' : 'pas de protéines'}.`;
    if (a && m.propose === a) return r.justes.includes(m.patient) ? `Juste. ${AVIS[a].dit}${m.patient === 'fatou' ? ' Après un repas, 1,5 g/L reste sous la limite de 1,8 g/L.' : ''}` : 'Ce n’est pas cohérent avec les mesures. Compare chaque valeur avec celles d’Awa, qui est en bonne santé.';
    if (m.dosages.includes(m.patient)) return `${p.nom} : compare le plasma et l’urine, puis choisis ta conclusion.`;
    return `${p.nom} : ${p.dit}. Trempe une bandelette dans l’urine, puis lance les dosages.`;
  }
  const b = r.b;
  if (m.reins === 'sains') {
    if (b.reste < b.urine - 0.001) return `Le corps perd plus d’eau qu’il n’en reçoit : il manque ${fr(b.urine - b.reste, 1)} L par jour. Même au minimum, les reins rejettent 0,7 L d’urine pour éliminer l’urée. Il faut boire.`;
    return `Urine : ${fr(b.urine, 1)} L par jour, ${r.teinte < 0.2 ? 'claire' : r.teinte < 0.55 ? 'jaune' : 'foncée'}. L’eau du corps reste à ${fr(b.eau, 0)} L : les reins rejettent juste ce qui est en trop.`;
  }
  if (m.reins === 'panne') return m.jours < 0.2 ? 'Les reins ne fonctionnent plus. Laisse passer les jours et surveille l’urée.' : `Jour ${fr(m.jours, 0)} : pas d’urine. L’urée atteint ${fr(b.uree, 1)} g/L dans le sang au lieu de 0,3. C’est une urgence.`;
  return m.jours < 0.2 ? 'Le rein artificiel nettoie le sang : trois séances de quatre heures par semaine. Laisse passer les jours.' : `Jour ${fr(m.jours, 0)} : urée ${fr(b.uree, 1)} g/L. Chaque séance la fait redescendre, mais elle remonte entre deux séances.`;
}

export const moteurRein = definirMoteur<Reinal, ResultatRein, MesureRein>({
  id: 'epuration-rein',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, t: Math.round(Math.max(0, m.t) * 10) / 10, calcul: m.calcul, vessie: Math.round(r.x.vessie * 100) / 100, trajetJuste: r.juste, profil: m.profil, s: Math.round(m.s * 100) / 100, V: Math.round(r.tube.V * 10) / 10, glucose: Math.round(r.tube.glucose), patients: r.justes, rates: m.rates, boisson: m.boisson, sueur: m.sueur, reins: m.reins, jours: Math.round(m.jours * 10) / 10, urine: Math.round(r.b.urine * 10) / 10, uree: Math.round(r.b.uree * 100) / 100, eau: Math.round(r.b.eau * 10) / 10,
    texte: m.poste === 'appareil'
      ? `${m.calcul ? 'Uretère gauche bouché' : 'Appareil urinaire'} : ${m.t < 0 ? 'traceur non injecté' : `${fr(m.t, 0)} min, ${r.x.vessie > 0.9 ? 'vessie remplie de traceur' : r.x.vessie > 0.4 ? 'vessie à moitié remplie de traceur' : r.x.vessie > 0 ? 'traceur dans la vessie' : 'traceur pas encore dans la vessie'}`}${r.juste ? ', trajet juste' : ''}`
      : m.poste === 'nephron'
        ? `${PROFILS[m.profil].nom}, ${r.lieu} : ${direV(r.tube.V)} par jour, glucose ${fr(r.tube.cGlucose, 1)} g/L, urée ${fr(r.tube.cUree, 1)} g/L, protéines ${fr(r.tube.cProteines, 1)} g/L`
        : m.poste === 'analyse'
          ? `Analyses : ${r.justes.length ? r.justes.map((p) => `${PATIENTS[p].nom} (${AVIS[PATIENTS[p].avis].nom.toLowerCase()})`).join(', ') : 'aucune conclusion juste'}`
          : `Bilan de l’eau : ${m.reins === 'sains' ? `${fr(m.boisson, 1)} L bus, ${fr(m.sueur, 1)} L de sueur, ${fr(r.b.urine, 1)} L d’urine` : `${m.reins === 'panne' ? 'reins en panne' : 'rein artificiel'}, jour ${fr(m.jours, 0)}, urée ${fr(r.b.uree, 1)} g/L`}`,
  }),
});
export { EAU_CORPS, UREE_JOUR };
