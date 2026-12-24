/** Moteur « vision ». */
import { definirMoteur, fr } from '../../core/atelier';
import { COUPS, DEFAUTS, DIT_OU, ENDROITS, LOIN, ORDRE_COUPS, PARTIES, PATIENTS, TESTS, TOLERANCE, VERRES, besoin, corrige, ou, plusProche, pupille, reserve, voir, type Vision } from './modele';

export interface MesureVision {
  poste: string;
  etape: number;
  partie: string;
  age: number;
  distance: number;
  effort: number;
  pupille: number;
  lumiere: number;
  ou: string;
  net: boolean;
  patient: string;
  test: string;
  verre: string;
  force: number;
  corrige: boolean;
  avis: string;
  juste: boolean;
  texte: string;
}
const dist = (d: number) => (d >= LOIN ? 'loin' : `${fr(d, 0)} cm`);
const brut = (m: Vision) => {
  const ecart = Math.round((besoin(m.distance) - m.effort) * 100) / 100;
  const p = pupille(m.lumiere);
  const vue = voir(m.patient, m.test, m.verre, m.force);
  const x = PATIENTS[m.patient];
  return { ecart, ou: ou(ecart), net: Math.abs(ecart) <= TOLERANCE, max: reserve(m.age), proche: plusProche(m.age), pupille: p, lumiereEntree: Math.round((p / 2) ** 2 * 10) / 10, vue, gueri: corrige(m.patient, m.verre, m.force), avisJuste: m.avis === null ? null : m.avis === x.defaut };
};
type Brut = ReturnType<typeof brut>;
const calculer = (m: Vision) => {
  const o = brut(m);
  return { ...o, message: message(m, o) };
};
export type ResultatVision = Brut & { message: string };

function message(m: Vision, r: Brut): string {
  if (m.poste === 'dissection') {
    if (m.geste === 'montrer' && m.partie) return `${PARTIES[m.partie].nom} : ${PARTIES[m.partie].role}`;
    if (m.etape === 0) return 'Un œil de bœuf frais, dans un bac. Commence par ôter la graisse et les muscles.';
    const suite = ORDRE_COUPS[m.etape];
    return `${COUPS[ORDRE_COUPS[m.etape - 1]].dit}${suite ? '' : ' La dissection est finie : touche chaque partie.'}`;
  }
  if (m.poste === 'accommodation') {
    if (m.geste === 'lumiere') return `${ENDROITS[Math.round(m.lumiere)][0].toUpperCase()}${ENDROITS[Math.round(m.lumiere)].slice(1)} : la pupille mesure ${fr(r.pupille)} mm. L’iris ${m.lumiere >= 6 ? 'se ferme et protège la rétine' : 'laisse entrer assez de lumière'}.`;
    if (r.net) return m.distance >= LOIN ? 'Objet lointain, cristallin aplati, muscles au repos : l’image est nette sur la rétine.' : `Objet à ${dist(m.distance)} : le cristallin bombé ramène l’image sur la rétine. C’est l’accommodation.`;
    if (r.ecart > 0) return m.effort >= r.max - 0.05 ? `Le cristallin est bombé au maximum pour ${m.age} ans : l’objet est trop près, il reste flou.` : 'L’image se forme derrière la rétine : le cristallin doit se bomber davantage.';
    return 'L’image se forme en avant de la rétine : le cristallin est trop bombé pour cette distance.';
  }
  const x = PATIENTS[m.patient];
  if (m.geste === 'patient') return x.plainte;
  if (m.geste === 'avis' && m.avis) return r.avisJuste ? `${DEFAUTS[m.avis].nom} : oui. ${DEFAUTS[m.avis].cause}` : `${DEFAUTS[m.avis].nom} : les tests ne correspondent pas. Compare la vision de loin, de près et le cadran.`;
  const v = r.vue;
  const quoi = v.deux ? 'les traits d’un seul sens sont flous : il y a deux images à deux distances' : v.net ? `vision nette${v.effort > 1.5 && m.test !== 'pres' ? ', mais l’œil force même de loin' : ''}` : `vision floue, l’image se forme ${DIT_OU[v.ou]}`;
  return `${TESTS[m.test].nom}, ${m.verre === 'aucun' ? 'sans verre' : `verre ${m.verre} de ${fr(m.force)} δ`} : ${quoi}.`;
}
export const moteurVision = definirMoteur<Vision, ResultatVision, MesureVision>({
  id: 'vision',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => {
    const d = m.poste === 'dissection';
    const a = m.poste === 'accommodation';
    const v = r.vue;
    return {
      poste: m.poste,
      etape: m.etape,
      partie: d ? (m.partie ?? '') : '',
      age: m.age,
      distance: m.distance,
      effort: m.effort,
      pupille: r.pupille,
      lumiere: m.lumiere,
      ou: a ? r.ou : v.ou,
      net: a ? r.net : v.net,
      patient: d || a ? '' : m.patient,
      test: m.test,
      verre: m.verre,
      force: m.force,
      corrige: !d && !a && r.gueri,
      avis: m.avis ?? '',
      juste: r.avisJuste === true,
      texte: d
        ? `${m.partie ? `${PARTIES[m.partie].nom} : ${PARTIES[m.partie].role}` : `étape ${m.etape} sur 7 : ${m.etape ? COUPS[ORDRE_COUPS[m.etape - 1]].nom.toLowerCase() : 'œil entier'}`}`
        : a
          ? `${m.age} ans, objet ${m.distance >= LOIN ? 'loin' : `à ${dist(m.distance)}`} : accommodation ${fr(m.effort)} δ, pupille ${fr(r.pupille)} mm, image ${DIT_OU[r.ou]}`
          : `${PATIENTS[m.patient].nom}, ${{ loin: 'de loin', pres: 'de près', cadran: 'cadran' }[m.test]}, ${m.verre === 'aucun' ? VERRES.aucun.toLowerCase() : `${m.verre} ${fr(m.force)} δ`} : ${v.net ? 'net' : `flou, ${v.deux ? 'un sens sur deux' : DIT_OU[v.ou]}`}${r.avisJuste ? `, ${DEFAUTS[PATIENTS[m.patient].defaut].nom.toLowerCase()}` : ''}`,
    };
  },
});
