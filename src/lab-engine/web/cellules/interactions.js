// Gestes de l'élève : placer une lame, choisir l'objectif, mettre au point, colorer, déplacer la
// lame, identifier, photographier et légender, noter ses comptages ; choisir et annoter une maquette de
// cellule ; faire avancer la division étape par étape (ou la lire en continu).
import * as C from '@/lab-engine/models/cellules/modele';

const moinsDeMouvement = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function creerInteractions(store) {
  const get = () => store.getState();
  const m = () => get().montage;
  const extra = () => get().extra ?? {};
  const majExtra = (x, selection) => get().ui(selection === undefined ? { extra: { ...extra(), ...x } } : { extra: { ...extra(), ...x }, selection });
  let lecture = null;
  const arreterLecture = () => {
    if (lecture) clearInterval(lecture);
    lecture = null;
    if (extra().lecture) majExtra({ lecture: false });
  };
  const gestes = {
    voir(id) {
      get().voir(id);
      get().ui({ extra: { ...extra(), station: id === 'maquette-cellule' ? 'maquette' : 'microscope' }, selection: id });
    },
    station(x) {
      get().voir(x === 'maquette' ? 'maquette-cellule' : 'microscope');
      get().ui({ extra: { ...extra(), station: x, oculaire: false }, selection: x === 'maquette' ? 'maquette-cellule' : 'microscope' });
    },
    placer(p) {
      get().voir('lames');
      get().ui({ extra: { ...extra(), station: 'microscope', touche: null, cible: null, onglet: extra().onglet === 'photos' ? 'observer' : extra().onglet }, selection: 'microscope' });
      get().modifier((x) => C.placer(x, p || null));
      if (p) get().annoncer('info', C.DEJA_COLOREE.includes(p) ? `Lame « ${C.NOM_PREPARATION[p]} » posée (lame du commerce, déjà colorée). On repart de l’objectif ×4.` : `Lame « ${C.NOM_PREPARATION[p]} » posée. On repart de l’objectif ×4.`);
    },
    objectif(o) {
      get().voir('microscope');
      const x = m();
      if (!C.objectifPermis(x, Number(o))) {
        get().annoncer('info', `Le ×${Number(o) * C.OCULAIRE} ne sert pas ici : il faut une préparation très mince et fixée (bactéries, sang, muscle, racine, levures).`);
        return;
      }
      get().ui({ extra: { ...extra(), station: 'microscope', touche: null }, selection: 'microscope' });
      get().modifier((y) => C.objectif(y, Number(o)));
    },
    grossir(sens) {
      const i = C.OBJECTIFS.indexOf(m().objectif) + sens;
      if (C.OBJECTIFS[i]) gestes.objectif(C.OBJECTIFS[i]);
    },
    reglerVis(v) {
      get().voir('microscope');
      get().modifier((x) => C.regler(x, v));
    },
    eclairer(l) {
      get().voir('microscope');
      get().modifier((x) => C.eclairer(x, l));
    },
    huiler() {
      const x = m();
      if (!x.prep || C.FICHE_PREPARATION[x.prep].max < 100) {
        get().annoncer('info', 'L’huile à immersion ne sert qu’avec l’objectif ×100, sur une préparation mince et fixée.');
        return;
      }
      get().voir('microscope');
      get().modifier(C.huiler);
      get().annoncer('info', 'Goutte d’huile posée : la lumière passe de la lame à l’objectif ×100 sans être déviée.');
    },
    centrer(cx, cy) {
      get().voir('lames');
      majExtra({ touche: null });
      get().modifier((x) => C.centrer(x, cx, cy));
    },
    ongletObs(id) {
      majExtra({ onglet: id, touche: null, brouillon: null });
    },
    chercher(id) {
      majExtra({ cible: id, touche: null });
    },
    /** L'élève touche un point du champ : nom de la structure, ou réponse à la recherche. */
    toucher({ x, y, structures }) {
      const mm = m();
      if (!mm.prep) return;
      if (!C.nette(mm)) {
        majExtra({ touche: { x, y, ok: false, message: 'Image à régler : impossible de reconnaître une structure.' } });
        return;
      }
      const visible = structures.filter((id) => {
        const s = C.structureLame(mm.prep, id);
        return s && mm.objectif >= s.des && (!s.colore || mm.colorant);
      });
      if (extra().onglet !== 'identifier') {
        majExtra({ touche: visible.length ? { x, y, id: visible[0] } : { x, y, message: 'Rien à nommer ici : touche une structure.' } });
        return;
      }
      const liste = C.STRUCTURES_LAME[mm.prep];
      const deja = mm.identifiees[mm.prep] ?? [];
      const voulue = extra().cible && !deja.includes(extra().cible) ? extra().cible : liste.find((s) => !deja.includes(s.id))?.id;
      if (!voulue) {
        majExtra({ touche: visible.length ? { x, y, id: visible[0] } : null });
        return;
      }
      if (visible.includes(voulue)) {
        get().modifier((z) => C.identifier(z, voulue));
        majExtra({ touche: { x, y, id: voulue, ok: true, message: 'Juste !' }, cible: null });
      } else {
        const autre = visible[0] ? C.structureLame(mm.prep, visible[0]).nom.toLowerCase() : null;
        majExtra({ touche: { x, y, ok: false, message: autre ? `Ici, c’est : ${autre}. Cherche encore.` : 'Il n’y a rien de tel ici. Cherche encore.' } });
      }
    },
    photographier() {
      if (!m().prep) {
        get().annoncer('info', 'Pose d’abord une lame.');
        return;
      }
      const pleine = m().captures.length >= C.CAPTURES_MAX;
      get().modifier(C.photographier);
      majExtra({ photo: m().captures.at(-1).n, onglet: 'photos', brouillon: null, touche: null });
      get().annoncer('info', pleine ? 'Photo prise. La plus ancienne a été effacée (huit au plus).' : 'Photo prise : elle ira dans ta fiche de TP. Touche-la pour poser des légendes.');
    },
    voirPhoto(n) {
      majExtra({ photo: n, brouillon: null });
    },
    pointerPhoto({ x, y }) {
      const c = m().captures.find((q) => q.n === extra().photo) ?? m().captures.at(-1);
      if (c && c.legendes.length < C.LEGENDES_MAX) majExtra({ brouillon: { x, y }, photo: c.n });
    },
    legender(n, x, y, texte) {
      get().modifier((z) => C.legender(z, n, x, y, texte));
      majExtra({ brouillon: null });
    },
    retirerLegende(n, i) {
      get().modifier((z) => C.retirerLegende(z, n, i));
    },
    commenter(n, texte) {
      get().modifier((z) => C.commenter(z, n, texte));
    },
    supprimerPhoto(n) {
      get().modifier((z) => C.supprimerCapture(z, n));
      majExtra({ photo: null, brouillon: null });
    },
    vis(d) {
      get().voir('microscope');
      if (Math.abs(d) > 1 && m().objectif >= 40) {
        get().annoncer('danger', 'Au ×40 et au ×100, n’utilise que la vis micrométrique : la vis macrométrique pourrait écraser la lame contre l’objectif.');
        return;
      }
      get().modifier((x) => C.tourner(x, d));
    },
    colorer() {
      get().voir('bleu-methylene');
      get().ui({ extra: { ...extra(), station: 'microscope' }, selection: 'bleu-methylene' });
      const x = m();
      if (!x.prep) {
        get().annoncer('attention', 'Place d’abord une lame.');
        return;
      }
      if (C.DEJA_COLOREE.includes(x.prep)) {
        get().annoncer('info', 'Cette lame du commerce est déjà colorée.');
        return;
      }
      if (x.prep === 'elodee') {
        get().annoncer('info', 'Inutile de colorer l’élodée : ses chloroplastes sont naturellement verts.');
        return;
      }
      get().modifier(C.colorer);
    },
    deplacer() {
      get().voir('lames');
      majExtra({ touche: null });
      get().modifier(C.deplacer);
    },
    noter(cle, n) {
      get().modifier((x) => C.noter(x, cle, n));
    },
    oculaire(forcer) {
      majExtra({ oculaire: forcer === undefined ? !extra().oculaire : !!forcer });
    },
    maquette(q) {
      arreterLecture();
      get().voir('maquette-cellule');
      get().modifier((x) => C.choisirMaquette(x, q));
      majExtra({ repere: null, station: 'maquette' }, 'maquette-cellule');
    },
    ouvrirRepere(cle) {
      get().voir('maquette-cellule');
      majExtra({ repere: cle });
    },
    annoter(q, s, e) {
      get().voir('maquette-cellule');
      get().modifier((x) => C.annoter(x, q, s, e || null));
      majExtra({ repere: null });
      const x = m();
      if (e && C.annotationJuste(x, q, s) === true && C.annotationsJustes(x, q) === C.STRUCTURES[q].length) get().annoncer('info', `Maquette ${q === 'vegetale' ? 'végétale' : 'animale'} entièrement annotée.`);
    },
    etape(d) {
      arreterLecture();
      get().voir('maquette-cellule');
      get().modifier((x) => C.etapeDivision(x, (x.maquette === 'division' ? x.etape : -1) + d));
      get().ui({ extra: { ...extra(), station: 'maquette' }, selection: 'maquette-cellule' });
    },
    lire() {
      if (lecture) {
        arreterLecture();
        return;
      }
      get().voir('maquette-cellule');
      get().modifier((x) => C.etapeDivision(x, 0));
      get().ui({ extra: { ...extra(), station: 'maquette', lecture: true }, selection: 'maquette-cellule' });
      const fin = C.ETAPES_DIVISION.length - 1;
      if (moinsDeMouvement()) {
        get().modifier((x) => C.etapeDivision(x, fin));
        majExtra({ lecture: false });
        return;
      }
      lecture = setInterval(() => {
        const e = m().etape;
        if (e >= fin) {
          arreterLecture();
          return;
        }
        get().modifier((x) => C.etapeDivision(x, e + 1));
      }, 2200);
    },
  };
  return gestes;
}
