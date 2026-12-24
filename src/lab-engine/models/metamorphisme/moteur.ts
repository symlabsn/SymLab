/** Moteur « métamorphisme ». */
import { definirMoteur, fr } from '../../core/atelier';
import { DEPARTS, ESSAIS, FAMILLES, P_ORIENTE, ROCHES, SERIE, ZONES, carotte, finie, transformer, vraie, type Metamorphisme, type Roche } from './modele';

export interface MesureMetamorphisme {
  poste: string;
  roche: string;
  famille: string;
  feuillets: string;
  essais: string[];
  avis: string;
  depart: string;
  T: number;
  P: number;
  duree: number;
  terrain: string;
  profondeur: number;
  erosion: number;
  distance: number;
  zone: string;
  texte: string;
}
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
export const FEUILLETS: Record<string, string> = { aucun: 'pas de feuillets', lits: 'lits de dépôt', schistosite: 'schistosité', foliation: 'foliation' };
const brut = (m: Metamorphisme) => {
  const r = vraie(m.roche);
  return { sortie: transformer(m.depart, m.tMax, m.pMax) as Roche, prevue: transformer(m.depart, Math.max(m.T, m.tMax), Math.max(m.P, m.pMax)) as Roche, finie: finie(m), carotte: carotte(m), fiche: ROCHES[r], vraie: r, faits: m.faits[m.roche] ?? [] };
};
type Brut = ReturnType<typeof brut>;
export type ResultatMetamorphisme = Brut & { message: string };
const calculer = (m: Metamorphisme): ResultatMetamorphisme => { const o = brut(m); return { ...o, message: message(m, o) }; };

function message(m: Metamorphisme, r: Brut): string {
  const f = r.fiche;
  if (m.poste === 'echantillons') {
    const nom = m.roche === 'mystere' ? 'Roche mystère' : f.nom;
    if (m.geste === 'avis' && m.avis) return `Ton avis : cette roche vient ${{ calcaire: 'd’un calcaire', gres: 'd’un grès', argile: 'd’une argile', granite: 'd’un granite' }[m.avis as string] ?? 'd’ailleurs'}. Vérifie avec les essais, puis enregistre.`;
    if (m.essai === 'lame') return `${nom} au microscope : ${f.lame}${m.polarise ? ' Lumière polarisée.' : ''}`;
    if (m.essai === 'marteau') return `${nom}, coup de marteau : ${f.casse}`;
    if (m.essai === 'acide') return `${nom}, goutte d’acide : ${f.acide ? 'elle mousse. La roche contient du calcaire (calcite).' : 'rien ne se passe.'}`;
    if (m.essai === 'verre') return `${nom} sur la plaque de verre : ${f.raye ? 'une rayure nette. La roche contient du quartz ou des minéraux aussi durs.' : 'aucune rayure. La roche est plus tendre que le verre.'}`;
    if (m.roche === 'mystere') return 'Une roche blanche et cristallisée, trouvée sans étiquette. D’où vient-elle ? Fais les essais.';
    const i = SERIE.indexOf(r.vraie);
    return `${nom}, roche ${FAMILLES[f.famille]}. Minéraux : ${f.mineraux}.${i > 0 ? ' Compare-la avec la précédente de la série.' : ''}`;
  }
  if (m.poste === 'presse') {
    const s = ROCHES[r.sortie];
    if (m.duree === 0) return `Le bloc est ${{ argile: 'en argile', gres: 'en grès', calcaire: 'en calcaire', granite: 'en granite' }[m.depart]}. Règle la température et la pression, puis laisse agir : une seconde vaut 2 millions d’années.`;
    if (m.geste === 'inutile') return 'Rien ne change : le bloc a déjà connu ces conditions. Une roche refroidie garde ses nouveaux minéraux.';
    if (r.sortie === 'migmatite') return `À ${fr(m.tMax, 0)} °C, la roche commence à fondre : c’est la limite du métamorphisme, qui se fait toujours à l’état solide.`;
    if (r.sortie === m.depart) return `${s.nom} : ${m.pMax >= P_ORIENTE && m.depart !== 'granite' ? 'tassée, mais ses minéraux n’ont pas changé. Il manque de la chaleur.' : m.depart === 'granite' && m.tMax >= 400 ? 'ses minéraux supportent bien la chaleur. Il manque de la pression.' : 'les conditions sont trop douces pour changer ses minéraux.'}`;
    return `${fr(m.tMax, 0)} °C et ${fr(m.pMax, 0)} MPa pendant ${fr(m.duree, 0)} millions d’années : ${s.nom.toLowerCase()}. ${s.lame}`;
  }
  const c = r.carotte;
  const s = ROCHES[c.roche];
  if (m.terrain === 'intrusion') return `À ${fr(m.distance)} km du granite, la roche est montée à ${fr(c.T, 0)} °C, presque sans écrasement : ${s.nom.toLowerCase()}${s.famille === 'metamorphique' ? ', sans feuillets nouveaux' : ', intacte'}.`;
  if (m.erosion > 0) return `L’érosion a enlevé ${fr(m.erosion, 0)} km de roches. La carotte prise à ${fr(m.profondeur, 0)} km s’est formée à ${fr(c.z, 0)} km : ${s.nom.toLowerCase()}. Elle n’est plus qu’à ${fr(c.Tactuelle, 0)} °C, mais elle a gardé ses cristaux.`;
  return `À ${fr(m.profondeur, 0)} km de profondeur : ${fr(c.T, 0)} °C, ${fr(c.P, 0)} MPa. ${s.nom}${c.zone === 'aucune' ? '' : `, ${ZONES[c.zone]}`}.`;
}
export const moteurMetamorphisme = definirMoteur<Metamorphisme, ResultatMetamorphisme, MesureMetamorphisme>({
  id: 'metamorphisme',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => {
    const id = m.poste === 'echantillons' ? r.vraie : m.poste === 'presse' ? r.sortie : r.carotte.roche;
    const f = ROCHES[id];
    const nom = m.poste === 'echantillons' && m.roche === 'mystere' ? 'Roche mystère' : f.nom;
    const texte = m.poste === 'echantillons'
      ? `${nom} : ${FEUILLETS[f.feuillets]}, cristaux ${f.cristaux}${r.faits.includes('acide') ? `, acide ${f.acide ? '+' : '−'}` : ''}${r.faits.includes('verre') ? `, verre ${f.raye ? 'rayé' : 'intact'}` : ''}${m.roche === 'mystere' && m.avis ? `, avis : vient ${m.avis === 'calcaire' ? 'd’un calcaire' : m.avis === 'gres' ? 'd’un grès' : `de : ${m.avis}`}` : ''}`
      : m.poste === 'presse'
        ? `${DEPARTS[m.depart]}, ${fr(m.tMax, 0)} °C, ${fr(m.pMax, 0)} MPa : ${f.nom.toLowerCase()}`
        : m.terrain === 'montagne'
          ? `Montagne, ${m.erosion ? `érosion ${fr(m.erosion, 0)} km, ` : ''}carotte à ${fr(m.profondeur, 0)} km : ${f.nom.toLowerCase()}, ${fr(r.carotte.T, 0)} °C`
          : `Granite, ${fr(m.distance)} km : ${f.nom.toLowerCase()}, ${fr(r.carotte.T, 0)} °C`;
    return {
      poste: m.poste, roche: m.poste === 'echantillons' ? m.roche : id, famille: f.famille, feuillets: f.feuillets, essais: m.poste === 'echantillons' ? r.faits : [], avis: m.avis ?? '',
      depart: m.depart, T: m.poste === 'presse' ? Math.round(m.tMax) : r.carotte.T, P: m.poste === 'presse' ? Math.round(m.pMax) : r.carotte.P, duree: Math.round(m.duree * 10) / 10,
      terrain: m.terrain, profondeur: m.profondeur, erosion: m.erosion, distance: m.distance, zone: r.carotte.zone, texte: cap(texte),
    };
  },
});
export { ESSAIS };
