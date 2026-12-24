/** Moteur « cycle des roches ». */
import { definirMoteur, fr } from '../../core/atelier';
import { FAMILLES, FLECHES, FORMES, MATIERES, MOLLE, PROCESSUS, familleDe, familles, justes, temperatureDe, tourComplet, type Cycle } from './modele';

export interface MesureCycle {
  poste: string;
  matiere: string;
  famille: string;
  lieu: string;
  etapes: number;
  ma: number;
  familles: string[];
  processus: string[];
  tour: boolean;
  forme: string;
  T: number;
  justes: number;
  posees: number;
  essais: number;
  texte: string;
}
const brut = (m: Cycle) => ({ fiche: MATIERES[m.matiere], famille: familleDe(m.matiere), T: temperatureDe(m.matiere, m.lieu), familles: familles(m), tour: tourComplet(m), justes: justes(m), posees: Object.keys(m.pose).length, cire: FORMES[m.forme] });
type Brut = ReturnType<typeof brut>;
export type ResultatCycle = Brut & { message: string };
const calculer = (m: Cycle): ResultatCycle => { const o = brut(m); return { ...o, message: message(m, o) }; };

function message(m: Cycle, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'voyage') {
    const d = m.trajet.at(-1);
    if (!d) return 'Ta matière est un magma, à 26 km de profondeur. Comment peut-il devenir une roche ?';
    const f = r.fiche;
    if (r.tour) return `Fusion : la matière est redevenue du magma après ${fr(m.ma, 0)} millions d’années. Le tour est complet, et tout peut recommencer.`;
    const phrases: Record<string, string> = {
      refroidir: 'Refroidi lentement en profondeur, le magma a eu le temps de former de gros cristaux : un granite.',
      jaillir: 'Le magma a jailli et refroidi en quelques jours. Ses cristaux sont minuscules : un basalte.',
      soulever: `${f.nom} : ${m.matiere === 'argile' || m.matiere === 'amphibolite' ? 'soulevée avec la montagne, puis dégagée par l’érosion, elle' : 'soulevé avec la montagne, puis dégagé par l’érosion, il'} affleure à la surface.`,
      eroder: `La pluie et le vent usent la roche, la rivière emporte les débris : ${d.vers === 'sable' ? 'du sable' : 'de la boue argileuse'} se dépose au fond de la mer.`,
      enfouir: `D’autres dépôts recouvrent les grains, les tassent, et l’eau y laisse un ciment : ${d.vers === 'gres' ? 'un grès' : 'une argile compacte'}.`,
      serrer: `Entraînée à 20 km de profondeur, la roche est écrasée et chauffée sans fondre : ${{ gneiss: 'un gneiss', quartzite: 'un quartzite', micaschiste: 'un micaschiste', amphibolite: 'une amphibolite' }[d.vers as string]}.`,
      fondre: `Il fait de plus en plus chaud : la roche fond. Retour au magma, après ${fr(m.ma, 0)} millions d’années.`,
    };
    return phrases[d.p];
  }
  if (m.poste === 'cire') {
    const T = `${fr(m.Tc, 0)} °C`;
    const p = { crayons: 'Des crayons de couleur en cire. Râpe-les : les copeaux jouent le rôle des sédiments.', copeaux: 'Les copeaux ne tiennent pas ensemble, comme du sable. Serre-les dans la presse.', presse: 'Les copeaux sont collés, mais on les reconnaît encore un par un : c’est une « roche sédimentaire ».', feuillets: 'Tiède et écrasée, la cire s’est étalée en feuillets sans fondre : c’est une « roche métamorphique ».', fondue: `À ${T}, la cire est liquide et les couleurs se mélangent : c’est le « magma ». Baisse la température.`, refroidie: 'La cire a durci d’un seul bloc, sans copeaux ni feuillets : c’est une « roche magmatique ».' }[m.forme];
    return m.marche && m.forme !== 'fondue' ? `${T}. ${m.Tc >= MOLLE ? 'La cire est molle : c’est le moment de la presser.' : p}` : p;
  }
  if (m.verifie) return r.justes === FLECHES.length ? 'Les huit flèches sont justes. Ton schéma montre qu’il n’y a pas un seul chemin, mais plusieurs.' : `${r.justes} flèche${r.justes > 1 ? 's' : ''} juste${r.justes > 1 ? 's' : ''} sur ${FLECHES.length}. ${r.posees < FLECHES.length ? 'Complète les flèches vides.' : 'Corrige les flèches rouges : que faut-il pour passer d’une boîte à l’autre ?'}`;
  const [, de, vers] = FLECHES.find((f) => f[0] === m.fleche) as (typeof FLECHES)[number];
  return `Flèche ${m.fleche} : comment passe-t-on de « ${FAMILLES[de]} » à « ${FAMILLES[vers]} » ?${r.posees ? ` ${r.posees} carte${r.posees > 1 ? 's' : ''} sur ${FLECHES.length}.` : ''}`;
}
export const moteurCycle = definirMoteur<Cycle, ResultatCycle, MesureCycle>({
  id: 'cycle-roches',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, matiere: m.matiere, famille: r.famille, lieu: m.lieu, etapes: m.trajet.length, ma: m.ma, familles: r.familles, processus: m.trajet.map((e) => e.p), tour: r.tour,
    forme: m.forme, T: Math.round(m.poste === 'cire' ? m.Tc : r.T), justes: r.justes, posees: r.posees, essais: m.essais,
    texte: m.poste === 'voyage'
      ? `${r.fiche.nom}, ${FAMILLES[r.famille]} : ${m.trajet.length ? m.trajet.slice(-4).map((e) => PROCESSUS[e.p].court).join(' → ') : 'départ'} (${fr(m.ma, 0)} Ma)`
      : m.poste === 'cire'
        ? `Cire, ${r.cire.nom} : comme ${{ crayons: 'une roche de départ', copeaux: 'des sédiments', presse: 'une roche sédimentaire', feuillets: 'une roche métamorphique', fondue: 'un magma', refroidie: 'une roche magmatique' }[m.forme]}, ${fr(m.Tc, 0)} °C`
        : `Schéma du cycle : ${r.justes} flèches justes sur ${FLECHES.length}${m.verifie ? '' : ', non vérifié'}`,
  }),
});
