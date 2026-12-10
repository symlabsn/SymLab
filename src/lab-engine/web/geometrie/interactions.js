// Gestes de l'élève sur la feuille de géométrie. Chaque instrument attend des objets dans un
// ordre libre (une droite et un point pour l'équerre, deux droites pour le rapporteur…) ; dès
// que tout est choisi, le modèle construit ou mesure. Toucher la feuille vide crée un point
// quand l'instrument attend un point.
import * as G from '@/lab-engine/models/geometrie/actions';

export const OUTILS_GEO = {
  point: { nom: 'Point', attend: ['point-libre'], equipement: null, aide: 'Touche la feuille pour placer un point. Près d’une droite ou d’un croisement, il s’y accroche.' },
  regle: { nom: 'Règle', attend: ['point', 'point'], equipement: 'regle', aide: 'Touche deux points : la droite qui passe par eux est tracée.' },
  equerre: { nom: 'Équerre', attend: ['droite', 'point'], equipement: 'equerre', aide: 'Touche une droite puis un point : la perpendiculaire passant par ce point est tracée.' },
  parallele: { nom: 'Parallèle', attend: ['droite', 'point'], equipement: 'equerre', aide: 'Règle et équerre : touche une droite puis un point, la parallèle passant par ce point est tracée.' },
  compas: { nom: 'Compas', attend: ['point', 'point'], equipement: 'compas', aide: 'Touche le centre, puis le point qui donne l’ouverture : le cercle est tracé. Touche deux fois un centre pour garder l’ouverture précédente.' },
  longueur: { nom: 'Mesurer', attend: ['point', 'point'], equipement: 'regle', aide: 'Règle graduée : touche deux points pour lire leur distance au millimètre.' },
  rapporteur: { nom: 'Rapporteur', attend: ['droite', 'droite'], equipement: 'rapporteur', aide: 'Touche deux droites sécantes pour lire leur angle au degré.' },
  compasMesure: { nom: 'Compas réglé', attend: ['point'], equipement: 'compas', aide: 'Règle l’écartement du compas dans Réglages (sur la règle graduée), puis touche le centre du cercle.' },
  angle3: { nom: 'Mesurer un angle', attend: ['point', 'point', 'point'], equipement: 'rapporteur', aide: 'Rapporteur : touche un point du premier côté, puis le sommet, puis un point du second côté.' },
  construireAngle: { nom: 'Construire un angle', attend: ['point', 'point'], equipement: 'rapporteur', aide: 'Rapporteur : touche le sommet, puis un point du premier côté. Le second côté est tracé à la mesure choisie dans Réglages.' },
  distance: { nom: 'Distance', attend: ['point', 'droite'], equipement: 'equerre', aide: 'Équerre et règle : touche un point puis une droite pour lire la distance du point à la droite.' },
  gomme: { nom: 'Gomme', attend: ['objet'], equipement: null, aide: 'Touche un point, une droite ou un cercle tracé par toi pour l’effacer.' },
};

const VUS = { regle: ['regle'], equerre: ['equerre'], parallele: ['regle', 'equerre'], compas: ['compas'], longueur: ['regle'], rapporteur: ['rapporteur'], angle3: ['rapporteur'], compasMesure: ['compas', 'regle'], construireAngle: ['rapporteur'], distance: ['equerre', 'regle'] };

export function creerInteractions(store) {
  const get = () => store.getState();
  const extra = () => get().extra;
  const outil = () => extra().outilGeo ?? 'point';
  const attente = () => extra().attente ?? [];
  const setAttente = (a) => get().ui({ extra: { ...extra(), attente: a } });

  /** Range l'objet touché dans la sélection de l'instrument ; agit quand elle est complète. */
  function choisir(type, id) {
    const o = outil();
    const def = OUTILS_GEO[o];
    if (o === 'gomme') {
      get().modifier((f) => G.gommer(f, id));
      return;
    }
    if (o === 'point') return;
    const a = attente();
    // Compas : toucher deux fois le même centre garde l'ouverture du cercle précédent.
    if (o === 'compas' && a.length === 1 && a[0].id === id && extra().ouverture) {
      const r = extra().ouverture;
      setAttente([]);
      get().modifier((f) => G.tracerCercleRayon(f, id, r).figure);
      return;
    }
    if (a.some((x) => x.id === id)) {
      setAttente(a.filter((x) => x.id !== id));
      return;
    }
    // Place libre pour ce type d'objet ?
    const besoin = [...def.attend];
    for (const x of a) besoin.splice(besoin.indexOf(x.type), 1);
    if (!besoin.includes(type)) {
      get().annoncer('info', `${def.nom} : ${def.aide}`);
      return;
    }
    const sel = [...a, { type, id }];
    if (sel.length < def.attend.length) {
      setAttente(sel);
      return;
    }
    setAttente([]);
    const pts = sel.filter((x) => x.type === 'point').map((x) => x.id);
    const drs = sel.filter((x) => x.type === 'droite').map((x) => x.id);
    const s = get();
    if (o === 'regle') s.modifier((f) => G.tracerRegle(f, pts[0], pts[1]).figure);
    else if (o === 'equerre') s.modifier((f) => G.tracerPerpendiculaire(f, drs[0], pts[0]).figure);
    else if (o === 'parallele') s.modifier((f) => G.tracerParallele(f, drs[0], pts[0]).figure);
    else if (o === 'compas') {
      const c = s.montage.points.find((p) => p.id === pts[0]);
      const q = s.montage.points.find((p) => p.id === pts[1]);
      s.modifier((f) => G.tracerCercle(f, pts[0], pts[1]).figure);
      if (c && q) get().ui({ extra: { ...extra(), ouverture: Math.hypot(q.x - c.x, q.y - c.y) } });
    }
    else if (o === 'longueur') s.modifier((f) => G.poserInstrument(f, { type: 'longueur', a: pts[0], b: pts[1] }));
    else if (o === 'rapporteur') s.modifier((f) => G.poserInstrument(f, { type: 'angle', d1: drs[0], d2: drs[1] }));
    else if (o === 'compasMesure') s.modifier((f) => G.tracerCercleRayon(f, pts[0], Math.max(0.1, Number(String(extra().rayonCible ?? 3).replace(',', '.')) || 0)).figure);
    else if (o === 'angle3') s.modifier((f) => G.poserInstrument(f, { type: 'angle3', a: pts[0], o: pts[1], b: pts[2] }));
    else if (o === 'construireAngle') s.modifier((f) => G.tracerAngle(f, pts[0], pts[1], Number(extra().angleCible ?? 40)).figure);
    else if (o === 'distance') s.modifier((f) => G.poserInstrument(f, { type: 'distance', p: pts[0], d: drs[0] }));
  }

  return {
    outil(o) {
      get().ui({ extra: { ...extra(), outilGeo: o, attente: [] } });
      for (const v of VUS[o] ?? []) get().voir(v);
    },
    annuler() {
      setAttente([]);
    },
    toucherFeuille(x, y) {
      const o = outil();
      const def = OUTILS_GEO[o];
      if (o === 'point' || def.attend.includes('point')) {
        let nouveau = null;
        get().modifier((f) => {
          const r = G.ajouterPoint(f, x, y);
          nouveau = r.id;
          return r.figure;
        });
        if (o !== 'point' && nouveau) choisir('point', nouveau);
        return;
      }
      if (attente().length) setAttente([]);
    },
    toucherPoint(id) {
      if (outil() === 'point') return;
      choisir('point', id);
    },
    toucherDroite(id, x, y) {
      const o = outil();
      if (o === 'point' && x !== undefined) {
        get().modifier((f) => G.ajouterPoint(f, x, y).figure);
        return;
      }
      choisir(OUTILS_GEO[o].attend.includes('objet') ? 'objet' : 'droite', id);
    },
    toucherCercle(id, x, y) {
      const o = outil();
      if (o === 'gomme') {
        choisir('objet', id);
        return;
      }
      if ((o === 'point' || OUTILS_GEO[o].attend.includes('point')) && x !== undefined) this.toucherFeuille(x, y);
    },
    retirerInstrument() {
      get().modifier((f) => G.poserInstrument(f, null));
    },
  };
}
