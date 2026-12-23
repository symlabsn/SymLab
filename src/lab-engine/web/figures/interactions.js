// Gestes de l'élève sur la planche à figures : déplacer un sommet (la figure garde sa nature),
// montrer les mesures et les droites remarquables, juger les propriétés, construire un triangle,
// placer un symétrique et jouer le demi-tour, aller voir l'objet réel qui a la même forme.
import * as F from '@/lab-engine/models/figures/modele';
import { OBJETS } from './objets-noms';

const INSTRUMENT = { regle: 'longueurs', rapporteur: 'angles', 'fils-laine': 'diagonales' };

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  const dire = (texte, niveau = 'info') => get().annoncer(niveau, texte);
  const changer = (f) => get().modifier(f);
  const montrer = (a, oui = true) => m().montrer.includes(a) !== oui && changer((x) => F.basculer(x, a));

  const api = {
    voir(id) {
      get().voir(id);
      if (id === 'calque-transparent') dire('Le calque porte la figure. Il tourne autour de O quand tu touches « Demi-tour ».');
      get().ui({ selection: id });
      if (id === 'objet-reel') return api.allerA('objet');
      api.allerA('planche');
      if (id === 'regle') majExtra({ cote: extra().cote ?? 0, sommet: null });
      if (id === 'rapporteur' && m().famille !== 'symetrie') majExtra({ sommet: extra().sommet ?? 0, cote: null });
      const a = INSTRUMENT[id];
      if (a && m().famille !== 'symetrie' && (a !== 'diagonales' || m().points.length === 4)) montrer(a);
      return undefined;
    },
    allerA(lieu) {
      if (m().lieu === lieu) return;
      changer((x) => ({ ...x, lieu }));
      if (lieu === 'objet') {
        get().voir('objet-reel');
        dire(OBJETS[m().famille]?.phrase ?? '');
      }
    },
    deplacer(i, p) {
      const avant = m();
      changer((x) => F.deplacer(x, i, p));
      if (extra().arcs) majExtra({ arcs: null, raison: null });
      return m() !== avant;
    },
    deplacerCentre: (p) => changer((x) => F.deplacerCentre(x, p)),
    deplacerEssai(p) {
      const avant = F.essaiJuste(m());
      changer((x) => F.deplacerEssai(x, p));
      if (!avant && F.essaiJuste(m())) dire('Bien placé : O est le milieu de [AA′]. Tu peux tracer l’image de toute la figure.', 'succes');
    },
    /** Flèches du clavier : un demi-centimètre. */
    pousser(quoi, dx, dy) {
      const x = m();
      const pas = x.aimant ? 0.5 : 0.1;
      const p = quoi === 'O' ? x.centre : quoi === 'essai' ? x.essai : x.points[quoi];
      const vers = { x: p.x + dx * pas, y: p.y + dy * pas };
      if (quoi === 'O') api.deplacerCentre(vers);
      else if (quoi === 'essai') api.deplacerEssai(vers);
      else api.deplacer(quoi, vers);
    },
    choisirSommet: (i) => majExtra({ sommet: extra().sommet === i ? null : i, cote: null }),
    choisirCote: (i) => majExtra({ cote: extra().cote === i ? null : i, sommet: null }),
    basculer(a) {
      changer((x) => F.basculer(x, a));
      if (a === 'longueurs' && m().montrer.includes(a)) get().voir('regle');
      if (a === 'angles' && m().montrer.includes(a)) get().voir('rapporteur');
      if (a === 'diagonales' && m().montrer.includes(a)) get().voir('fils-laine');
    },
    aimant: () => changer((x) => ({ ...x, aimant: !x.aimant })),
    rigide() {
      changer((x) => ({ ...x, rigide: !x.rigide }));
      if (m().rigide) dire('Barres rigides : les côtés gardent leur longueur, comme dans un cric.');
    },
    tourner: () => changer((x) => F.tourner(x, 15)),
    variante(v) {
      majExtra({ arcs: null, raison: null });
      changer((x) => F.choisirVariante(x, v));
    },
    famille(f) {
      majExtra({ sommet: null, cote: null, arcs: null, raison: null });
      changer((x) => F.choisirFamille(x, f));
    },
    figure: (f) => changer((x) => F.choisirFigure(x, f)),
    juger(id, avis) {
      changer((x) => F.juger(x, id, avis));
      const juste = F.avisJuste(m(), id);
      const vrai = F.PROPRIETES[id].verifie(m().points, m().centre);
      if (juste) dire(avis === 'toujours' ? 'Exact : déplace encore les sommets, elle reste vraie.' : 'Exact : on peut trouver une figure où elle est fausse.', 'succes');
      else if (avis === 'toujours') dire(vrai ? 'Elle est vraie ici, mais cherche un contre-exemple en déplaçant les sommets.' : 'Regarde ta figure : la propriété est fausse en ce moment.', 'attention');
      else dire('Cherche bien : tu ne trouveras pas de figure où elle est fausse.', 'attention');
    },
    construire(d) {
      const r = F.poserTriangle(m(), d);
      changer(() => r.planche);
      majExtra({ arcs: d.type === 'ccc' ? d : null, raison: r.raison || null, cote: null, sommet: null });
      if (r.raison) dire(r.raison, 'attention');
      else dire('Triangle construit. Vérifie-le avec la règle et le rapporteur.', 'succes');
    },
    tracerImage() {
      if (!F.essaiJuste(m())) {
        dire('Place d’abord A′ : il est sur la droite (OA), de l’autre côté de O, à la même distance.', 'attention');
        return;
      }
      changer((x) => ({ ...x, image: !x.image, tour: false }));
    },
    demiTour() {
      if (!m().image) {
        dire('Trace d’abord l’image de la figure.', 'attention');
        return;
      }
      changer((x) => ({ ...x, tour: !x.tour }));
      if (m().tour) dire('Le calque fait un demi-tour autour de O : la figure arrive exactement sur son image.');
    },
  };
  return api;
}
