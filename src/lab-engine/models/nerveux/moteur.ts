/** Moteur « nerveux ». */
import { definirMoteur } from '../../core/atelier';
import { ACTIVITES, AIRES, ELEMENTS, NOMS_ESSAI, PATIENTS, actives, etapeA, reponse, trajet, verifierSuite, type Nerveux } from './modele';

export interface MesureNerveux {
  poste: string;
  situation: string;
  t: number;
  fini: boolean;
  trace: boolean;
  volontaire: boolean;
  essai: string;
  ether: boolean;
  coupe: boolean;
  detruite: boolean;
  gauche: boolean;
  droite: boolean;
  outil: string;
  aire: string;
  type: string;
  activite: string;
  aires: number;
  texte: string;
}
const calculer = (m: Nerveux) => {
  const t = trajet(m.situation);
  const suite = verifierSuite(m.situation, m.suite);
  const etape = m.t === null ? null : etapeA(m.situation, m.t);
  const patte = m.essai ? reponse(m, m.essai) : null;
  return { trajet: t, suite, etape, bouge: m.t !== null && m.t >= t.fin, conscient: m.t !== null && m.t >= t.conscience, patte, aires: actives(m), message: message(m, t, suite, etape, patte) };
};
export type ResultatNerveux = ReturnType<typeof calculer>;

function message(m: Nerveux, t: ReturnType<typeof trajet>, s: ReturnType<typeof verifierSuite>, e: ReturnType<typeof etapeA> | null, p: ReturnType<typeof reponse> | null): string {
  if (m.poste === 'trajet') {
    if (m.geste === 'tracer') return s.complet ? `Trajet complet : ${s.bon.length} éléments, du récepteur à l’effecteur.` : `${ELEMENTS[m.suite[m.suite.length - 1]].nom} : ${ELEMENTS[m.suite[m.suite.length - 1]].role}. Quel est l’élément suivant ?`;
    if (m.t === null) return m.situation === 'epine' ? 'L’élève marche pieds nus : une épine l’attend. Lance la scène au ralenti.' : 'Un ballon arrive, l’élève veut tirer. Lance la scène au ralenti.';
    if (m.t >= t.fin) return m.situation === 'epine' ? (m.t >= t.conscience ? `« Aïe ! » : à ${t.conscience} ms, le cerveau est informé. Le pied était déjà levé depuis ${t.conscience - t.fin} ms.` : `${m.t} ms : le pied est levé, mais l’élève n’a encore rien senti.`) : `${m.t} ms : le pied a frappé le ballon. L’élève l’a voulu : c’est un acte volontaire.`;
    return `${m.t} ms : ${e!.quoi}`;
  }
  if (m.poste === 'grenouille') {
    if (p) return p.pourquoi;
    const l = [m.ether && 'peau du pied gauche endormie', m.coupe && 'nerf de la patte gauche coupé', m.detruite && 'moelle détruite'].filter(Boolean);
    return l.length ? `Grenouille sans cerveau, ${l.join(', ')}. Pince une patte.` : 'Le cerveau de cette grenouille est hors service, sa moelle est intacte. Pince une patte.';
  }
  if (m.patient !== null) return m.aire === PATIENTS[m.patient].aire ? `Oui : ${AIRES[m.aire].nom.toLowerCase()}.` : PATIENTS[m.patient].texte;
  if (m.outil === 'imagerie') return m.activite === 'repos' ? 'Au repos, aucune aire ne ressort sur l’image.' : `${ACTIVITES[m.activite].nom} : ${ACTIVITES[m.activite].aires.map((a) => AIRES[a].nom.toLowerCase()).join(' et ')}.`;
  if (!m.aire) return m.outil === 'electrode' ? 'Touche une zone du cerveau avec l’électrode.' : 'Choisis la zone abîmée par l’accident.';
  return m.outil === 'electrode' ? AIRES[m.aire].choc : AIRES[m.aire].lesion;
}
const oui = (b: boolean) => (b ? 'se plie' : 'immobile');
export const moteurNerveux = definirMoteur<Nerveux, ResultatNerveux, MesureNerveux>({
  id: 'nerveux',
  version: '1.0.0',
  calculer,
  mesurer(m, r) {
    const base: MesureNerveux = { poste: m.poste, situation: '', t: 0, fini: false, trace: false, volontaire: false, essai: '', ether: m.ether, coupe: m.coupe, detruite: m.detruite, gauche: false, droite: false, outil: '', aire: '', type: '', activite: '', aires: 0, texte: '' };
    if (m.poste === 'trajet') {
      const nom = m.situation === 'epine' ? 'Pied sur une épine' : 'Tir dans un ballon';
      return { ...base, situation: m.situation, t: m.t ?? 0, fini: r.bouge, trace: r.suite.complet, volontaire: r.trajet.volontaire, texte: `${nom} : ${m.t === null ? 'pas encore de stimulus' : r.bouge ? `mouvement fini à ${r.trajet.fin} ms, ${r.trajet.volontaire ? 'décidé par le cerveau' : `élève conscient à ${r.trajet.conscience} ms`}` : `${m.t} ms, message dans : ${ELEMENTS[r.etape!.id].nom.toLowerCase()}`}${r.suite.complet ? ', trajet tracé' : ''}` };
    }
    if (m.poste === 'grenouille') {
      const etat = [m.ether && 'éther sur la patte gauche', m.coupe && 'nerf gauche coupé', m.detruite && 'moelle détruite'].filter(Boolean).join(', ') || 'moelle et nerfs intacts';
      return { ...base, essai: m.essai ?? '', gauche: r.patte?.gauche ?? false, droite: r.patte?.droite ?? false, texte: `Grenouille, ${etat} ; ${m.essai ? `${NOMS_ESSAI[m.essai]} : patte gauche ${oui(r.patte!.gauche)}, patte droite ${oui(r.patte!.droite)}` : 'pas encore d’essai'}` };
    }
    return { ...base, outil: m.outil, aire: m.aire ?? '', type: m.aire ? AIRES[m.aire].type : '', activite: m.outil === 'imagerie' ? m.activite : '', aires: r.aires.length, texte: m.outil === 'imagerie' ? `Imagerie, ${ACTIVITES[m.activite].nom.toLowerCase()} : ${r.aires.map((a) => AIRES[a].nom.toLowerCase()).join(', ') || 'aucune aire'}` : m.aire ? `${m.outil === 'electrode' ? 'Électrode' : 'Lésion'}, ${AIRES[m.aire].nom.toLowerCase()} : ${m.outil === 'electrode' ? AIRES[m.aire].choc : AIRES[m.aire].lesion}` : 'Cerveau : aucune zone choisie' };
  },
});
