/** Moteur « digestion et absorption ». */
import { definirMoteur, fr } from '../../core/atelier';
import { ETAPES, NIVEAUX, SERIES, VERSION_MODELE_DIGESTION, aspect, concentration, coupe, partAbsorbee, surfaceA, surfaceUtile, type Digestion, type Nutriment } from './modele';

export interface ResultatDigestion {
  coupes: { amidon: number; protides: number; lipides: number };
  aspects: string[];
  digeres: number;
  surface: number;
  utile: number;
  absorbe: number;
  sang: Record<Nutriment, number>;
}
export type MesureDigestion = Digestion & ResultatDigestion & { texte: string; valeur: string };
export const moteurDigestion = definirMoteur<Digestion, ResultatDigestion, MesureDigestion>({
  id: 'digestion-absorption',
  version: VERSION_MODELE_DIGESTION,
  calculer: (m) => ({
    coupes: { amidon: coupe('amidon', m.etape, m.mache), protides: coupe('protides', m.etape, m.mache), lipides: coupe('lipides', m.etape, m.mache) },
    aspects: m.tubes.map(aspect),
    digeres: m.tubes.filter((t) => t.x > 0.9).length,
    surface: surfaceA(m.niveau),
    utile: surfaceUtile(m.aplaties),
    absorbe: partAbsorbee(m.aplaties) * 100,
    sang: { glucose: concentration('glucose', m.apres, m.aplaties), aa: concentration('aa', m.apres, m.aplaties), graisses: concentration('graisses', m.apres, m.aplaties) },
  }),
  mesurer(m, r) {
    const pc = (x: number) => `${fr(x * 100, 0)} %`;
    const [texte, valeur] = {
      voyage: () => [`${ETAPES[m.etape].nom}, repas ${m.mache ? 'bien mâché' : 'avalé sans mâcher'}`, `amidon coupé ${pc(r.coupes.amidon)}, protides ${pc(r.coupes.protides)}, lipides ${pc(r.coupes.lipides)}`],
      tubes: () => [`${SERIES[m.serie].nom}, ${fr(m.minutes, 0)} min`, `tubes digérés : ${m.tubes.map((t, i) => (t.x > 0.9 ? i + 1 : 0)).filter(Boolean).join(', ') || 'aucun'}`],
      paroi: () => (m.apres > 0 ? [`Sang, ${fr(m.apres, 0)} min après le repas${m.aplaties ? ', villosités aplaties' : ''}`, `glucose ${fr(r.sang.glucose, 2)} g/L`] : [`Paroi avec ${NIVEAUX[m.niveau].nom}`, `${fr(r.surface, r.surface < 2 ? 2 : 0)} m²`]),
    }[m.poste]();
    return { ...m, ...r, texte, valeur };
  },
});
