// Gestes de l'élève dans l'atelier d'anatomie : choisir un animal, une couche, toucher une partie,
// isoler, mettre en mouvement, compter les battements du cœur (en temps réel), passer le quiz.
import * as M from '@/lab-engine/models/anatomie/modele';

const moinsDeMouvement = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Bruit du cœur au stéthoscope : deux chocs sourds (« toum-ta »), sans fichier son. */
let audio = null;
function toumTa(pas) {
  try {
    audio ??= new (window.AudioContext ?? window.webkitAudioContext)();
    const coup = (t, f, force) => {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(force, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.15);
    };
    const t = audio.currentTime + 0.01;
    coup(t, 85, 0.5);
    if (pas > 0.35) coup(t + Math.min(0.3, pas * 0.35), 120, 0.3);
  } catch {
    // Pas de son sur cet appareil : le compteur et le cœur animé suffisent.
  }
}

export function creerInteractions(store) {
  const get = () => store.getState();
  const extra = () => get().extra ?? {};
  const majExtra = (x) => get().ui({ extra: { ...extra(), ...x } });
  let minuterie = null;
  const arreter = () => {
    if (minuterie) clearInterval(minuterie);
    minuterie = null;
  };
  /** Change l'atelier ; un comptage en cours est abandonné. */
  const changer = (f) => {
    arreter();
    get().modifier(f);
    if (extra().compte) majExtra({ compte: null });
  };
  return {
    voir(id) {
      get().voir(id);
      get().ui({ extra: extra(), selection: id });
    },
    animal(id) {
      get().voir('modeles-anatomie');
      changer((s) => M.choisirAnimal(s, id));
    },
    couche(c) {
      get().voir('calques-anatomie');
      changer((s) => M.choisirCouche(s, c));
    },
    toucher(id) {
      if (get().montage.quiz.question || !id) return;
      get().voir('modeles-anatomie');
      get().modifier((s) => M.choisirPartie(s, id));
    },
    isoler() {
      majExtra({ isoler: !extra().isoler });
    },
    son() {
      majExtra({ muet: !extra().muet });
    },
    tourner() {
      majExtra({ tourne: !extra().tourne });
    },
    mouvement() {
      changer((s) => M.choisirEtat(s, s.etat === 'repos' ? 'mouvement' : 'repos'));
    },
    etat(e) {
      changer((s) => M.choisirEtat(s, e));
    },
    duree(d) {
      get().voir('stethoscope');
      changer((s) => M.choisirDuree(s, Number(d)));
    },
    onglet(o) {
      majExtra({ onglet: o });
    },
    compter() {
      arreter();
      get().voir('stethoscope');
      // On regarde le cœur battre : la couche des organes s'ouvre si elle n'est pas affichée.
      get().modifier((s) => {
        const o = s.couche === 'organes' || s.couche === 'transparent' ? M.arreterQuiz(s) : M.choisirCouche(s, 'organes');
        return o.selection === 'coeur' ? { ...o, comptage: null } : M.choisirPartie({ ...o, comptage: null }, 'coeur');
      });
      const s = get().montage;
      const a = M.animal(s.animal);
      const f = M.frequence(a, s.etat);
      if (f == null) {
        get().annoncer('attention', `Aucune mesure fiable n’est publiée pour ${a.article} en mouvement. Compte ses battements au repos.`);
        return;
      }
      const total = M.battements(f, s.duree);
      const fin = () => {
        arreter();
        get().modifier(M.compter);
        majExtra({ compte: { t: s.duree, duree: s.duree, n: total, fini: true } });
      };
      majExtra({ compte: { t: 0, duree: s.duree, n: 0, fini: false } });
      if (moinsDeMouvement()) {
        fin();
        return;
      }
      const debut = performance.now();
      let n = 0;
      minuterie = setInterval(() => {
        const t = (performance.now() - debut) / 1000;
        if (t >= s.duree) {
          fin();
          return;
        }
        const k = Math.min(total, Math.floor((t * f) / 60));
        if (k > n && !extra().muet) toumTa(60 / f);
        n = k;
        majExtra({ compte: { t: Math.round(t * 10) / 10, duree: s.duree, n, fini: false } });
      }, 50);
    },
    arreterCompte() {
      arreter();
      majExtra({ compte: null });
    },
    question() {
      get().voir('quiz-anatomie');
      changer((s) => M.questionSuivante(s));
    },
    repondre(id) {
      get().modifier((s) => M.repondreQuiz(s, id));
    },
    finQuiz() {
      get().modifier(M.arreterQuiz);
    },
  };
}
