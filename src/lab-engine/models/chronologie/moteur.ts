/** Moteur « chronologie en géologie ». */
import { definirMoteur, fr } from '../../core/atelier';
import { COUPES, ECHANTILLONS, ERES, FAITS, FALAISES, FOSSILES, ISOTOPES, LIENS_JUSTES, MA_PAR_M, N_ATOMES, PRINCIPES, ageEstime, ageJuste, bienPlace, complet, contredite, coucheDe, ereDe, isotopeDe, juste, liensJustes, longueurFilm, memeAge, partDe, piquetsJustes, restants, reste, type Chronologie } from './modele';

export interface MesureChronologie {
  poste: string;
  coupe: string;
  juste: boolean;
  essais: number;
  liens: number;
  faux: number;
  vues: number;
  echantillon: string;
  temps: number;
  restants: number;
  age: number;
  ageJuste: boolean;
  piquets: string[];
  poses: number;
  texte: string;
}
/** Âge en toutes lettres. */
export function direAge(a: number): string {
  if (a >= 1e9) return `${fr(a / 1e9, 2)} milliard${a >= 2e9 ? 's' : ''} d’années`;
  if (a >= 1e6) return `${fr(a / 1e6, a < 1e7 ? 1 : 0)} million${a >= 2e6 ? 's' : ''} d’années`;
  return `${fr(Math.round(a / 10) * 10, 0)} ans`;
}
const brut = (m: Chronologie) => {
  const iso = ISOTOPES[isotopeDe(m)];
  const ma = m.metre * MA_PAR_M;
  return { coupe: COUPES[m.coupe], juste: juste(m), erreur: contredite(m.coupe, m.ordre), n: longueurFilm(m.coupe), liens: liensJustes(m), restants: restants(m.temps), theorie: reste(m.temps), iso, part: partDe(m.echantillon), age: ageEstime(m), ageJuste: ageJuste(m), ma, ere: ereDe(ma), piquets: piquetsJustes(m) };
};
type Brut = ReturnType<typeof brut>;
export type ResultatChronologie = Brut & { message: string };
const calculer = (m: Chronologie): ResultatChronologie => { const o = brut(m); return { ...o, message: message(m, o) }; };
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

function message(m: Chronologie, r: Brut): string {
  if (m.refus) return m.refus;
  if (m.poste === 'coupe') {
    if (m.verifie && !r.juste && r.erreur) return m.essais > 1 ? `Pas encore. ${r.erreur.dit}` : `Pas encore : regarde ${r.erreur.ancien} et ${r.erreur.recent}, et pense au ${PRINCIPES[r.erreur.principe]}.`;
    if (m.verifie && r.juste) {
      if (m.film < r.n && (m.marche === 'film' || m.geste === 'image' || m.geste === 'pause')) return `Étape ${Math.min(r.n, Math.floor(m.film) + 1)} sur ${r.n} : ${r.coupe.evenements[Math.min(r.n - 1, Math.floor(m.film))].nom.toLowerCase().replace(/ ([a-z])$/, (x) => x.toUpperCase())}.`;
      return `Juste ! Tu as remis les ${r.n} événements dans l’ordre. Lance le film pour voir cette histoire se dérouler.`;
    }
    if (!m.ordre.length) return `Quel est l’événement le plus ancien ? Touche les lettres du bloc, du plus ancien au plus récent (${r.n} événements).`;
    const e = r.coupe.evenements.find((x) => x.id === m.ordre.at(-1));
    return `${e?.nom} : numéro ${m.ordre.length} sur ${r.n}.${complet(m.coupe, m.ordre) ? ' Ta liste est complète : vérifie-la.' : ''}`;
  }
  if (m.poste === 'fossiles') {
    if (m.geste === 'relier') {
      const [a, b] = m.liens.at(-1) as [string, string]; const [x, y] = [coucheDe(a), coucheDe(b)];
      if (memeAge(a, b)) return r.liens === LIENS_JUSTES.length ? `${a} et ${b} ont le même âge. Les trois liens sont justes : tu as relié les deux falaises.` : `${a} et ${b} contiennent toutes deux ${art(x.fossile)} : elles ont le même âge, même si leurs roches sont différentes.`;
      return `${a} et ${b} n’ont pas le même âge : ${x.fossile ? FOSSILES[x.fossile].nom.toLowerCase() : 'rien'} d’un côté, ${y.fossile ? FOSSILES[y.fossile].nom.toLowerCase() : 'rien'} de l’autre.${x.roche === y.roche ? ' La même roche ne prouve rien.' : ''}`;
    }
    if (!m.couche) return 'Quelles couches des deux falaises ont le même âge ? Touche une couche pour la fouiller.';
    const c = coucheDe(m.couche); const f = c.fossile ? FOSSILES[c.fossile] : null;
    return f ? `Couche ${c.id} : ${f.nom.toLowerCase()}, ${f.dit}.${f.bon ? '' : ' Il ne permet pas de dater avec précision.'}` : `Couche ${c.id} : aucun fossile.`;
  }
  if (m.poste === 'atomes') {
    if (m.mesure && m.geste !== 'periode' && m.marche !== 'atomes') {
      if (r.ageJuste) return `${cap(ECHANTILLONS[m.echantillon].nom.toLowerCase())} : environ ${direAge(r.age)}. ${m.echantillon === 'charbon' ? 'Il reste un quart du carbone 14 : deux périodes ont passé.' : 'La part calculée est la même que la part mesurée.'}`;
      return `Il reste ${fr(r.part * 100, 1)} % de ${r.iso.nom}. Déplace l’âge jusqu’à ce que la courbe donne la même part (tu es à ${fr(reste(m.estime) * 100, 1)} %).`;
    }
    if (m.temps === 0) return `${N_ATOMES} atomes de ${r.iso.nom}. Personne ne sait lequel va se transformer le premier. Lance l’horloge.`;
    return `Après ${fr(m.temps, 2)} période${m.temps >= 2 ? 's' : ''} (${direAge(m.temps * r.iso.T)}), il reste ${r.restants} atomes sur ${N_ATOMES}. La moitié disparaît à chaque période.`;
  }
  if (m.geste === 'planter') {
    if (bienPlace(m.fait, m.metre)) return r.piquets.length === Object.keys(FAITS).length ? 'Les dix piquets sont à leur place. Regarde comme l’histoire humaine est courte.' : `${FAITS[m.fait].nom} : bien placé, à ${direMetre(m.metre)}.`;
    return `${FAITS[m.fait].nom} : ${r.ma > FAITS[m.fait].ma ? 'trop ancien, rapproche-toi d’aujourd’hui' : 'trop récent, éloigne-toi d’aujourd’hui'}. Rappel : 1 m vaut 100 millions d’années.`;
  }
  return `${FAITS[m.fait].nom}, ${FAITS[m.fait].dit}. À quelle distance d’aujourd’hui faut-il planter ce piquet ?`;
}
const art = (f: keyof typeof FOSSILES | null) => (f ? { trilobite: 'des trilobites', mesosaure: 'un mésosaure', ammonite: 'des ammonites', nummulite: 'des nummulites', coquille: 'des coquilles d’arche', coelacanthe: 'un cœlacanthe' }[f] : 'rien');
/** Distance sur la corde : en m, en cm ou en mm. */
export const direMetre = (x: number) => (x >= 1 ? `${fr(x, 2)} m` : x >= 0.01 ? `${fr(x * 100, 1)} cm` : `${fr(x * 1000, 0)} mm`);

export const moteurChronologie = definirMoteur<Chronologie, ResultatChronologie, MesureChronologie>({
  id: 'chronologie-roches',
  version: '1.0.0',
  calculer,
  mesurer: (m, r) => ({
    poste: m.poste, coupe: m.coupe, juste: m.verifie && r.juste, essais: m.essais, liens: r.liens, faux: m.liens.length - r.liens, vues: m.vues.length, echantillon: m.echantillon, temps: Math.round(m.temps * 100) / 100, restants: r.restants, age: r.ageJuste ? r.age : 0, ageJuste: r.ageJuste, piquets: r.piquets, poses: Object.keys(m.places).length,
    texte: m.poste === 'coupe'
      ? `${r.coupe.nom} : ${m.ordre.join(' → ') || 'liste vide'}${m.verifie ? (r.juste ? ', juste' : ', à corriger') : ''}`
      : m.poste === 'fossiles'
        ? `Falaises : ${m.liens.map((l) => l.join(' = ')).join(', ') || 'aucun lien'} (${r.liens} juste${r.liens > 1 ? 's' : ''})`
        : m.poste === 'atomes'
          ? m.mesure ? `${ECHANTILLONS[m.echantillon].nom} : ${fr(r.part * 100, 1)} % de ${r.iso.nom}, ${r.ageJuste ? `environ ${direAge(r.age)}` : 'âge à trouver'}` : `${cap(r.iso.nom)} : ${r.restants} atomes sur ${N_ATOMES} après ${fr(m.temps, 2)} période${m.temps >= 2 ? 's' : ''}`
          : `Corde du temps : ${r.piquets.length} piquet${r.piquets.length > 1 ? 's' : ''} bien placé${r.piquets.length > 1 ? 's' : ''} sur ${Object.keys(m.places).length}`,
  }),
});
export const nomFalaise = (id: string) => (id[0] === 'N' ? FALAISES.nord.nom : FALAISES.sud.nom);
export const nomEre = (ma: number) => ERES[ereDe(ma)].nom;
